var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},u={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},d=`attached`,f=1e3,p=1001,m=1002,h=1003,g=1004,_=1005,v=1006,y=1007,b=1008,x=1009,S=1010,C=1011,w=1012,T=1013,E=1014,D=1015,O=1016,k=1017,A=1018,j=1020,M=35902,N=35899,P=1021,F=1022,ee=1023,te=1026,ne=1027,re=1028,ie=1029,I=1030,ae=1031,oe=1033,L=33776,se=33777,ce=33778,le=33779,ue=35840,de=35841,fe=35842,pe=35843,me=36196,he=37492,ge=37496,_e=37488,ve=37489,ye=37490,be=37491,xe=37808,Se=37809,Ce=37810,we=37811,Te=37812,Ee=37813,De=37814,Oe=37815,ke=37816,Ae=37817,je=37818,R=37819,Me=37820,Ne=37821,Pe=36492,z=36494,Fe=36495,B=36283,Ie=36284,Le=36285,Re=36286,ze=2300,Be=2301,Ve=2302,He=2303,Ue=2400,We=2401,Ge=2402,Ke=2500,qe=3200,Je=`srgb`,Ye=`srgb-linear`,Xe=`linear`,Ze=`srgb`,Qe=7680,$e=35044,et=2e3;function tt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function nt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function rt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function it(){let e=rt(`canvas`);return e.style.display=`block`,e}var at={};function ot(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function st(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=st(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=st(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ct(...e){let t=e.join(` `);t in at||(at[t]=!0,V(...e))}function lt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ut={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},dt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ft=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),pt=1234567,mt=Math.PI/180,ht=180/Math.PI;function gt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ft[e&255]+ft[e>>8&255]+ft[e>>16&255]+ft[e>>24&255]+`-`+ft[t&255]+ft[t>>8&255]+`-`+ft[t>>16&15|64]+ft[t>>24&255]+`-`+ft[n&63|128]+ft[n>>8&255]+`-`+ft[n>>16&255]+ft[n>>24&255]+ft[r&255]+ft[r>>8&255]+ft[r>>16&255]+ft[r>>24&255]).toLowerCase()}function U(e,t,n){return Math.max(t,Math.min(n,e))}function _t(e,t){return(e%t+t)%t}function vt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function yt(e,t,n){return e===t?0:(n-e)/(t-e)}function bt(e,t,n){return(1-n)*e+n*t}function xt(e,t,n,r){return bt(e,t,1-Math.exp(-n*r))}function St(e,t=1){return t-Math.abs(_t(e,t*2)-t)}function Ct(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function wt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Tt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Et(e,t){return e+Math.random()*(t-e)}function Dt(e){return e*(.5-Math.random())}function Ot(e){e!==void 0&&(pt=e);let t=pt+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kt(e){return e*mt}function At(e){return e*ht}function jt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Mt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Nt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Pt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:V(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Ft(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function It(e,t){if(t.constructor===Float32Array)return e;let n=Ft(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Lt(e,t){if(t.constructor===Float32Array)return e;let n=Ft(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Rt={DEG2RAD:mt,RAD2DEG:ht,generateUUID:gt,clamp:U,euclideanModulo:_t,mapLinear:vt,inverseLerp:yt,lerp:bt,damp:xt,pingpong:St,smoothstep:Ct,smootherstep:wt,randInt:Tt,randFloat:Et,randFloatSpread:Dt,seededRandom:Ot,degToRad:kt,radToDeg:At,isPowerOfTwo:jt,ceilPowerOfTwo:Mt,floorPowerOfTwo:Nt,setQuaternionFromProperEuler:Pt,normalize:Lt,denormalize:It},W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(U(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bt.copy(this).projectOnVector(e),this.sub(Bt)}reflect(e){return this.sub(Bt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bt=new G,Vt=new zt,K=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ct(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Ht.makeScale(e,t)),this}rotate(e){return ct(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Ht.makeRotation(-e)),this}translate(e,t){return ct(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Ht.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ht=new K,Ut=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wt=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gt(){let e={enabled:!0,workingColorSpace:Ye,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=qt(e.r),e.g=qt(e.g),e.b=qt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Jt(e.r),e.g=Jt(e.g),e.b=Jt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Xe:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ye]:{primaries:t,whitePoint:r,transfer:Xe,toXYZ:Ut,fromXYZ:Wt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:r,transfer:Ze,toXYZ:Ut,fromXYZ:Wt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),e}var Kt=Gt();function qt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Jt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Yt,Xt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Yt===void 0&&(Yt=rt(`canvas`)),Yt.width=e.width,Yt.height=e.height;let t=Yt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Yt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=rt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=qt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(qt(t[e]/255)*255):t[e]=qt(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Zt=0,Qt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zt++}),this.uuid=gt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push($t(r[t].image)):e.push($t(r[t]))}else e=$t(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function $t(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Xt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var en=0,tn=new G,nn=class e extends dt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=p,i=p,a=v,o=b,s=ee,c=x,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:en++}),this.uuid=gt(),this.name=``,this.source=new Qt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tn).x}get height(){return this.source.getSize(tn).y}get depth(){return this.source.getSize(tn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case f:e.x-=Math.floor(e.x);break;case p:e.x=e.x<0?0:1;break;case m:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case f:e.y-=Math.floor(e.y);break;case p:e.y=e.y<0?0:1;break;case m:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null,nn.DEFAULT_MAPPING=300,nn.DEFAULT_ANISOTROPY=1;var rn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this.w=U(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this.w=U(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},an=class extends dt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:v,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rn(0,0,e,t),this.scissorTest=!1,this.viewport=new rn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new nn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:v,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Qt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},on=class extends an{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sn=class extends nn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=h,this.minFilter=h,this.wrapR=p,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},cn=class extends nn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=h,this.minFilter=h,this.wrapR=p,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},q=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ln.setFromMatrixColumn(e,0).length(),i=1/ln.setFromMatrixColumn(e,1).length(),a=1/ln.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dn,e,fn)}lookAt(e,t,n){let r=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),pn.crossVectors(n,hn),pn.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),pn.crossVectors(n,hn)),pn.normalize(),mn.crossVectors(hn,pn),r[0]=pn.x,r[4]=mn.x,r[8]=hn.x,r[1]=pn.y,r[5]=mn.y,r[9]=hn.y,r[2]=pn.z,r[6]=mn.z,r[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ln.set(r[0],r[1],r[2]).length(),o=ln.set(r[4],r[5],r[6]).length(),s=ln.set(r[8],r[9],r[10]).length();i<0&&(a=-a),un.copy(this);let c=1/a,l=1/o,u=1/s;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=l,un.elements[5]*=l,un.elements[6]*=l,un.elements[8]*=u,un.elements[9]*=u,un.elements[10]*=u,t.setFromRotationMatrix(un),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=et,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=et,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ln=new G,un=new q,dn=new G(0,0,0),fn=new G(1,1,1),pn=new G,mn=new G,hn=new G,gn=new q,_n=new zt,vn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(U(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-U(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(U(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-U(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(U(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-U(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _n.setFromEuler(this),this.setFromQuaternion(_n,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER=`XYZ`;var yn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},bn=0,xn=new G,Sn=new zt,Cn=new q,wn=new G,Tn=new G,En=new G,Dn=new zt,On=new G(1,0,0),kn=new G(0,1,0),An=new G(0,0,1),jn={type:`added`},Mn={type:`removed`},Nn={type:`childadded`,child:null},Pn={type:`childremoved`,child:null},Fn=class e extends dt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bn++}),this.uuid=gt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new vn,r=new zt,i=new G(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new q},normalMatrix:{value:new K}}),this.matrix=new q,this.matrixWorld=new q,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sn.setFromAxisAngle(e,t),this.quaternion.multiply(Sn),this}rotateOnWorldAxis(e,t){return Sn.setFromAxisAngle(e,t),this.quaternion.premultiply(Sn),this}rotateX(e){return this.rotateOnAxis(On,e)}rotateY(e){return this.rotateOnAxis(kn,e)}rotateZ(e){return this.rotateOnAxis(An,e)}translateOnAxis(e,t){return xn.copy(e).applyQuaternion(this.quaternion),this.position.add(xn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(On,e)}translateY(e){return this.translateOnAxis(kn,e)}translateZ(e){return this.translateOnAxis(An,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wn.copy(e):wn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Tn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(Tn,wn,this.up):Cn.lookAt(wn,Tn,this.up),this.quaternion.setFromRotationMatrix(Cn),r&&(Cn.extractRotation(r.matrixWorld),Sn.setFromRotationMatrix(Cn),this.quaternion.premultiply(Sn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(H(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jn),Nn.child=e,this.dispatchEvent(Nn),Nn.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mn),Pn.child=e,this.dispatchEvent(Pn),Pn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jn),Nn.child=e,this.dispatchEvent(Nn),Nn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tn,e,En),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tn,Dn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Fn.DEFAULT_UP=new G(0,1,0),Fn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=class extends Fn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ln={type:`move`},Rn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ln)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new In;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},zn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Bn={h:0,s:0,l:0},Vn={h:0,s:0,l:0};function Hn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Je){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Kt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Kt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Kt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Kt.workingColorSpace){if(e=_t(e,1),t=U(t,0,1),n=U(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Hn(i,r,e+1/3),this.g=Hn(i,r,e),this.b=Hn(i,r,e-1/3)}return Kt.colorSpaceToWorking(this,r),this}setStyle(e,t=Je){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Je){let n=zn[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qt(e.r),this.g=qt(e.g),this.b=qt(e.b),this}copyLinearToSRGB(e){return this.r=Jt(e.r),this.g=Jt(e.g),this.b=Jt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Je){return Kt.workingToColorSpace(Un.copy(this),e),Math.round(U(Un.r*255,0,255))*65536+Math.round(U(Un.g*255,0,255))*256+Math.round(U(Un.b*255,0,255))}getHexString(e=Je){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Kt.workingColorSpace){Kt.workingToColorSpace(Un.copy(this),t);let n=Un.r,r=Un.g,i=Un.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Kt.workingColorSpace){return Kt.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=Je){Kt.workingToColorSpace(Un.copy(this),e);let t=Un.r,n=Un.g,r=Un.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Bn),this.setHSL(Bn.h+e,Bn.s+t,Bn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bn),e.getHSL(Vn);let n=bt(Bn.h,Vn.h,t),r=bt(Bn.s,Vn.s,t),i=bt(Bn.l,Vn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new J;J.NAMES=zn;var Wn=class extends Fn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gn=new G,Kn=new G,qn=new G,Jn=new G,Yn=new G,Xn=new G,Zn=new G,Qn=new G,$n=new G,er=new G,tr=new rn,nr=new rn,rr=new rn,ir=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Gn.subVectors(e,t),r.cross(Gn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Gn.subVectors(r,t),Kn.subVectors(n,t),qn.subVectors(e,t);let a=Gn.dot(Gn),o=Gn.dot(Kn),s=Gn.dot(qn),c=Kn.dot(Kn),l=Kn.dot(qn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Jn)!==null&&Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Jn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Jn.x),s.addScaledVector(a,Jn.y),s.addScaledVector(o,Jn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return tr.setScalar(0),nr.setScalar(0),rr.setScalar(0),tr.fromBufferAttribute(e,t),nr.fromBufferAttribute(e,n),rr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(tr,i.x),a.addScaledVector(nr,i.y),a.addScaledVector(rr,i.z),a}static isFrontFacing(e,t,n,r){return Gn.subVectors(n,t),Kn.subVectors(e,t),Gn.cross(Kn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Gn.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Yn.subVectors(r,n),Xn.subVectors(i,n),Qn.subVectors(e,n);let s=Yn.dot(Qn),c=Xn.dot(Qn);if(s<=0&&c<=0)return t.copy(n);$n.subVectors(e,r);let l=Yn.dot($n),u=Xn.dot($n);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Yn,a);er.subVectors(e,i);let f=Yn.dot(er),p=Xn.dot(er);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Xn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Zn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Zn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Yn,a).addScaledVector(Xn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ar=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(sr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(sr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=sr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,sr):sr.fromBufferAttribute(r,t),sr.applyMatrix4(e.matrixWorld),this.expandByPoint(sr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),cr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),cr.copy(e.boundingBox)),cr.applyMatrix4(e.matrixWorld),this.union(cr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,sr),sr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hr),gr.subVectors(this.max,hr),lr.subVectors(e.a,hr),ur.subVectors(e.b,hr),dr.subVectors(e.c,hr),fr.subVectors(ur,lr),pr.subVectors(dr,ur),mr.subVectors(lr,dr);let t=[0,-fr.z,fr.y,0,-pr.z,pr.y,0,-mr.z,mr.y,fr.z,0,-fr.x,pr.z,0,-pr.x,mr.z,0,-mr.x,-fr.y,fr.x,0,-pr.y,pr.x,0,-mr.y,mr.x,0];return!yr(t,lr,ur,dr,gr)||(t=[1,0,0,0,1,0,0,0,1],!yr(t,lr,ur,dr,gr))?!1:(_r.crossVectors(fr,pr),t=[_r.x,_r.y,_r.z],yr(t,lr,ur,dr,gr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,sr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(sr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(or[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),or[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),or[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),or[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),or[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),or[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),or[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),or[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(or)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},or=[new G,new G,new G,new G,new G,new G,new G,new G],sr=new G,cr=new ar,lr=new G,ur=new G,dr=new G,fr=new G,pr=new G,mr=new G,hr=new G,gr=new G,_r=new G,vr=new G;function yr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){vr.fromArray(e,a);let o=i.x*Math.abs(vr.x)+i.y*Math.abs(vr.y)+i.z*Math.abs(vr.z),s=t.dot(vr),c=n.dot(vr),l=r.dot(vr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var br=new G,xr=new W,Sr=0,Cr=class extends dt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=$e,this.updateRanges=[],this.gpuType=D,this.version=0,this._normalizationScale=e===void 0?void 0:Ft(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xr.fromBufferAttribute(this,t),xr.applyMatrix3(e),this.setXY(t,xr.x,xr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)br.fromBufferAttribute(this,t),br.applyMatrix3(e),this.setXYZ(t,br.x,br.y,br.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)br.fromBufferAttribute(this,t),br.applyMatrix4(e),this.setXYZ(t,br.x,br.y,br.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)br.fromBufferAttribute(this,t),br.applyNormalMatrix(e),this.setXYZ(t,br.x,br.y,br.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)br.fromBufferAttribute(this,t),br.transformDirection(e),this.setXYZ(t,br.x,br.y,br.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?It(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Lt(e,this.array):Math.round(e*t)}},wr=class extends Cr{constructor(e,t,n){super(new Int8Array(e),t,n)}},Tr=class extends Cr{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Er=class extends Cr{constructor(e,t,n){super(new Int16Array(e),t,n)}},Dr=class extends Cr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Or=class extends Cr{constructor(e,t,n){super(new Int32Array(e),t,n)}},kr=class extends Cr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ar=class extends Cr{constructor(e,t,n){super(new Float32Array(e),t,n)}},jr=new ar,Mr=new G,Nr=new G,Pr=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?jr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mr.subVectors(e,this.center);let t=Mr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Mr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mr.copy(e.center).add(Nr)),this.expandByPoint(Mr.copy(e.center).sub(Nr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fr=0,Ir=new q,Lr=new Fn,Rr=new G,zr=new ar,Br=new ar,Vr=new G,Hr=class e extends dt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fr++}),this.uuid=gt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(tt(e)?kr:Dr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ir.makeRotationFromQuaternion(e),this.applyMatrix4(Ir),this}rotateX(e){return Ir.makeRotationX(e),this.applyMatrix4(Ir),this}rotateY(e){return Ir.makeRotationY(e),this.applyMatrix4(Ir),this}rotateZ(e){return Ir.makeRotationZ(e),this.applyMatrix4(Ir),this}translate(e,t,n){return Ir.makeTranslation(e,t,n),this.applyMatrix4(Ir),this}scale(e,t,n){return Ir.makeScale(e,t,n),this.applyMatrix4(Ir),this}lookAt(e){return Lr.lookAt(e),Lr.updateMatrix(),this.applyMatrix4(Lr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Ar(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ar);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];zr.setFromBufferAttribute(n),this.morphTargetsRelative?(Vr.addVectors(this.boundingBox.min,zr.min),this.boundingBox.expandByPoint(Vr),Vr.addVectors(this.boundingBox.max,zr.max),this.boundingBox.expandByPoint(Vr)):(this.boundingBox.expandByPoint(zr.min),this.boundingBox.expandByPoint(zr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(zr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Br.setFromBufferAttribute(n),this.morphTargetsRelative?(Vr.addVectors(zr.min,Br.min),zr.expandByPoint(Vr),Vr.addVectors(zr.max,Br.max),zr.expandByPoint(Vr)):(zr.expandByPoint(Br.min),zr.expandByPoint(Br.max))}zr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Vr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Vr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Vr.fromBufferAttribute(a,t),o&&(Rr.fromBufferAttribute(e,t),Vr.add(Rr)),r=Math.max(r,n.distanceToSquared(Vr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Cr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Cr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vr.fromBufferAttribute(e,t),Vr.normalize(),e.setXYZ(t,Vr.x,Vr.y,Vr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Cr(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ur=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=$e,this.updateRanges=[],this.version=0,this.uuid=gt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Wr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Wr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Wr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=gt()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Gr=new G,Kr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Ft(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Gr.fromBufferAttribute(this,t),Gr.applyMatrix4(e),this.setXYZ(t,Gr.x,Gr.y,Gr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gr.fromBufferAttribute(this,t),Gr.applyNormalMatrix(e),this.setXYZ(t,Gr.x,Gr.y,Gr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gr.fromBufferAttribute(this,t),Gr.transformDirection(e),this.setXYZ(t,Gr.x,Gr.y,Gr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){ot(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Cr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ot(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?It(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Lt(e,this.data.array):Math.round(e*t)}},qr=new G,Jr=new G,Yr=new K,Xr=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=qr.subVectors(n,t).cross(Jr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(qr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Yr.getNormalMatrix(e),r=this.coplanarPoint(qr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Zr=0,Qr=class extends dt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zr++}),this.uuid=gt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qe,this.stencilZFail=Qe,this.stencilZPass=Qe,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Xr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},$r=new G,ei=new G,ti=new G,ni=new G,ri=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$r)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$r.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($r.copy(this.origin).addScaledVector(this.direction,t),$r.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ei.copy(e).add(t).multiplyScalar(.5),ti.copy(t).sub(e).normalize(),ni.copy(this.origin).sub(ei);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ti),o=ni.dot(this.direction),s=-ni.dot(ti),c=ni.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ei).addScaledVector(ti,d),f}intersectSphere(e,t){if(e.radius<0)return null;$r.subVectors(e.center,this.origin);let n=$r.dot(this.direction),r=$r.dot($r)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,$r)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,ee=1/w,te=T-P*D,ne=E-F*D,re=O-P*A,ie=k-F*A,I=j-P*N,ae=M-F*N,oe=I*ie-ae*re,L=te*ae-ne*I,se=re*ne-ie*te;if(r){if(oe<0||L<0||se<0)return null}else if((oe<0||L<0||se<0)&&(oe>0||L>0||se>0))return null;let ce=oe+L+se;if(ce===0)return null;let le=ee*(oe*D+L*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ii=class extends Qr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ai=new q,oi=new ri,si=new Pr,ci=new G,li=new G,ui=new G,di=new G,fi=new G,pi=new G,mi=new G,hi=new G,gi=class extends Fn{constructor(e=new Hr,t=new ii){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){pi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(fi.fromBufferAttribute(s,e),a?pi.addScaledVector(fi,r):pi.addScaledVector(fi.sub(t),r))}t.add(pi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),si.copy(n.boundingSphere),si.applyMatrix4(i),oi.copy(e.ray).recast(e.near),si.containsPoint(oi.origin)===!1&&(oi.intersectSphere(si,ci)===null||oi.origin.distanceToSquared(ci)>(e.far-e.near)**2)||(ai.copy(i).invert(),oi.copy(e.ray).applyMatrix4(ai),(n.boundingBox===null||oi.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,oi)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=vi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=vi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=vi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=vi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function _i(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;hi.copy(s),hi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(hi);return l<n.near||l>n.far?null:{distance:l,point:hi.clone(),object:e}}function vi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,li),e.getVertexPosition(c,ui),e.getVertexPosition(l,di);let u=_i(e,t,n,r,li,ui,di,mi);if(u){let e=new G;ir.getBarycoord(mi,li,ui,di,e),i&&(u.uv=ir.getInterpolatedAttribute(i,s,c,l,e,new W)),a&&(u.uv1=ir.getInterpolatedAttribute(a,s,c,l,e,new W)),o&&(u.normal=ir.getInterpolatedAttribute(o,s,c,l,e,new G),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new G,materialIndex:0};ir.getNormal(li,ui,di,t.normal),u.face=t,u.barycoord=e}return u}var yi=new rn,bi=new rn,xi=new rn,Si=new rn,Ci=new q,wi=new G,Ti=new Pr,Ei=new q,Di=new ri,Oi=class extends gi{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=d,this.bindMatrix=new q,this.bindMatrixInverse=new q,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ar),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,wi),this.boundingBox.expandByPoint(wi)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pr),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,wi),this.boundingSphere.expandByPoint(wi)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ti.copy(this.boundingSphere),Ti.applyMatrix4(r),e.ray.intersectsSphere(Ti)!==!1&&(Ei.copy(r).invert(),Di.copy(e.ray).applyMatrix4(Ei),(this.boundingBox===null||Di.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,Di)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rn,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():V(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;bi.fromBufferAttribute(r.attributes.skinIndex,e),xi.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(yi.copy(t),t.set(0,0,0,0)):(yi.set(t.x,t.y,t.z,1),t.set(0,0,0)),yi.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=xi.getComponent(e);if(r!==0){let i=bi.getComponent(e);Ci.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(Si.copy(yi).applyMatrix4(Ci),r)}}return t.isVector4&&(t.w=yi.w),t.applyMatrix4(this.bindMatrixInverse)}},ki=class extends Fn{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Ai=class extends nn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=h,l=h,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ji=new q,Mi=new q,Ni=class e{constructor(e=[],t=[]){this.uuid=gt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){V(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new q)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new q;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Mi;ji.multiplyMatrices(i,t[r]),ji.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ai(t,e,e,ee,D);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(V(`Skeleton: No bone found with UUID:`,r),i=new ki),this.bones.push(i),this.boneInverses.push(new q().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Pi=class extends Cr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fi=new q,Ii=new q,Li=[],Ri=new ar,zi=new q,Bi=new gi,Vi=new Pr,Hi=class extends gi{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,zi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ar),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fi),Ri.copy(e.boundingBox).applyMatrix4(Fi),this.boundingBox.union(Ri)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fi),Vi.copy(e.boundingSphere).applyMatrix4(Fi),this.boundingSphere.union(Vi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Bi.geometry=this.geometry,Bi.material=this.material,Bi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vi.copy(this.boundingSphere),Vi.applyMatrix4(n),e.ray.intersectsSphere(Vi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Fi),Ii.multiplyMatrices(n,Fi),Bi.matrixWorld=Ii,Bi.raycast(e,Li);for(let e=0,n=Li.length;e<n;e++){let n=Li[e];n.instanceId=i,n.object=this,t.push(n)}Li.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ai(new Float32Array(r*this.count),r,this.count,re,D));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ui=new Pr,Wi=new W(.5,.5),Gi=new G,Ki=class{constructor(e=new Xr,t=new Xr,n=new Xr,r=new Xr,i=new Xr,a=new Xr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=et,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(e){return Ui.center.set(0,0,0),Ui.radius=.7071067811865476+Wi.distanceTo(e.center),Ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Gi.x=r.normal.x>0?e.max.x:e.min.x,Gi.y=r.normal.y>0?e.max.y:e.min.y,Gi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Gi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qi=new q,Ji=class e{constructor(){this.coordinateSystem=et,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];qi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Ki),n[e].setFromProjectionMatrix(qi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ki),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Yi=class extends Qr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xi=new G,Zi=new G,Qi=new q,$i=new ri,ea=new Pr,ta=new G,na=new G,ra=class extends Fn{constructor(e=new Hr,t=new Yi){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Xi.fromBufferAttribute(t,e-1),Zi.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Xi.distanceTo(Zi);e.setAttribute(`lineDistance`,new Ar(n,1))}else V(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),ea.radius+=i,e.ray.intersectsSphere(ea)===!1)return;Qi.copy(r).invert(),$i.copy(e.ray).applyMatrix4(Qi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ia(this,e,$i,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ia(this,e,$i,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ia(this,e,$i,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ia(this,e,$i,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ia(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Xi.fromBufferAttribute(s,i),Zi.fromBufferAttribute(s,a),n.distanceSqToSegment(Xi,Zi,ta,na)>r)return;ta.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ta);if(!(c<t.near||c>t.far))return{distance:c,point:na.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var aa=new G,oa=new G,sa=class extends ra{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)aa.fromBufferAttribute(t,e),oa.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+aa.distanceTo(oa);e.setAttribute(`lineDistance`,new Ar(n,1))}else V(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},ca=class extends ra{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},la=class extends Qr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ua=new q,da=new ri,fa=new Pr,pa=new G,ma=class extends Fn{constructor(e=new Hr,t=new la){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(r),fa.radius+=i,e.ray.intersectsSphere(fa)===!1)return;ua.copy(r).invert(),da.copy(e.ray).applyMatrix4(ua);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);pa.fromBufferAttribute(l,n),ha(pa,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)pa.fromBufferAttribute(l,a),ha(pa,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ha(e,t,n,r,i,a,o){let s=da.distanceSqToPoint(e);if(s<n){let n=new G;da.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ga=class extends nn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_a=class extends nn{constructor(e,t,n=E,r,i,a,o=h,s=h,c,l=te,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},va=class extends _a{constructor(e,t=E,n=301,r,i,a=h,o=h,s,c=te){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ya=class extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ba=class e extends Hr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Ar(c,3)),this.setAttribute(`normal`,new Ar(l,3)),this.setAttribute(`uv`,new Ar(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},xa=class e extends Hr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Ar(u,3)),this.setAttribute(`normal`,new Ar(d,3)),this.setAttribute(`uv`,new Ar(f,2));function _(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new W,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sa=new G,Ca=new G,wa=new G,Ta=new ir,Ea=class extends Hr{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(mt*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u=new Map,d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=Ta;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),Ta.getNormal(wa),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=Ta[c[e]],o=Ta[c[t]],f=`${n}_${i}`,p=`${i}_${n}`,m=u.get(p);m?(wa.dot(m.normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u.set(p,null)):u.has(f)||u.set(f,{index0:s[e],index1:s[t],normal:wa.clone()})}}for(let e of u.values())if(e){let{index0:t,index1:n}=e;Sa.fromBufferAttribute(a,t),Ca.fromBufferAttribute(a,n),d.push(Sa.x,Sa.y,Sa.z),d.push(Ca.x,Ca.y,Ca.z)}this.setAttribute(`position`,new Ar(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Da=class e extends Hr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Ar(p,3)),this.setAttribute(`normal`,new Ar(m,3)),this.setAttribute(`uv`,new Ar(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Oa=class e extends Hr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Ar(p,3)),this.setAttribute(`normal`,new Ar(m,3)),this.setAttribute(`uv`,new Ar(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ka(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ja(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ja(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Aa(e){let t={};for(let n=0;n<e.length;n++){let r=ka(e[n]);for(let e in r)t[e]=r[e]}return t}function ja(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ma(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Na(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var Pa={clone:ka,merge:Aa},Fa=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ia=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,La=class extends Qr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fa,this.fragmentShader=Ia,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ka(e.uniforms),this.uniformsGroups=Ma(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new rn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new q().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ra=class extends La{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},za=class extends Qr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ba=class extends za{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new W(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return U(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new J(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new J(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new J(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ct(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ct(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Va=class extends Qr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new J(0xffffff),this.specular=new J(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ha=class extends Qr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=qe,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ua=class extends Qr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wa(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ga(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Ka(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function qa(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function Ja(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var Ya=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Xa=class extends Ya{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ue,endingEnd:Ue}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case We:i=e,o=2*t-n;break;case Ge:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case We:a=e,s=2*n-t;break;case Ge:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Za=class extends Ya{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Qa=class extends Ya{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},$a=class extends Ya{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=no(n,t,g,y,r);i[p]=eo(x,o,_,b,m)}return i}};function eo(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function to(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function no(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=eo(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=to(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ro=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Wa(t,this.TimeBufferType),this.values=Wa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wa(e.times,Array),values:Wa(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ga(e.settings)&&(n.settings={inTangents:Wa(e.settings.inTangents,Array),outTangents:Wa(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new $a(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ze:t=this.InterpolantFactoryMethodDiscrete;break;case Be:t=this.InterpolantFactoryMethodLinear;break;case Ve:t=this.InterpolantFactoryMethodSmooth;break;case He:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ze;case this.InterpolantFactoryMethodLinear:return Be;case this.InterpolantFactoryMethodSmooth:return Ve;case this.InterpolantFactoryMethodBezier:return He}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ga(this.settings)&&(io(this.settings.inTangents,e),io(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ga(this.settings)&&(ao(this.settings.inTangents,e),ao(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&nt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ve,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Ga(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function io(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ao(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ro.prototype.ValueTypeName=``,ro.prototype.TimeBufferType=Float32Array,ro.prototype.ValueBufferType=Float32Array,ro.prototype.DefaultInterpolation=Be;var oo=class extends ro{constructor(e,t,n){super(e,t,n)}};oo.prototype.ValueTypeName=`bool`,oo.prototype.ValueBufferType=Array,oo.prototype.DefaultInterpolation=ze,oo.prototype.InterpolantFactoryMethodLinear=void 0,oo.prototype.InterpolantFactoryMethodSmooth=void 0;var so=class extends ro{constructor(e,t,n,r){super(e,t,n,r)}};so.prototype.ValueTypeName=`color`;var co=class extends ro{constructor(e,t,n,r){super(e,t,n,r)}};co.prototype.ValueTypeName=`number`;var lo=class extends Ya{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)zt.slerpFlat(i,0,a,c-o,a,c,s);return i}},uo=class extends ro{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new lo(this.times,this.values,this.getValueSize(),e)}};uo.prototype.ValueTypeName=`quaternion`,uo.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends ro{constructor(e,t,n){super(e,t,n)}};fo.prototype.ValueTypeName=`string`,fo.prototype.ValueBufferType=Array,fo.prototype.DefaultInterpolation=ze,fo.prototype.InterpolantFactoryMethodLinear=void 0,fo.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends ro{constructor(e,t,n,r){super(e,t,n,r)}};po.prototype.ValueTypeName=`vector`;var mo=class{constructor(e=``,t=-1,n=[],r=Ke){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=gt(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(go(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(ro.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=Ka(o);o=qa(o,1,c),s=qa(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new co(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ho(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return co;case`vector`:case`vector2`:case`vector3`:case`vector4`:return po;case`color`:return so;case`quaternion`:return uo;case`bool`:case`boolean`:return oo;case`string`:return fo}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function go(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=ho(e.type);if(e.times===void 0){let t=[],n=[];Ja(e.keys,t,n,`value`),e.times=t,e.values=n}let n;return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),Ga(e.settings)&&(n.settings={inTangents:Wa(e.settings.inTangents,Float32Array),outTangents:Wa(e.settings.outTangents,Float32Array)}),n}var _o={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(vo(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!vo(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function vo(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var yo=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},bo=class{constructor(e){this.manager=e===void 0?yo:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};bo.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var xo={},So=class extends Error{constructor(e,t){super(e),this.response=t}},Co=class extends bo{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=_o.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(xo[e]!==void 0){xo[e].push({onLoad:t,onProgress:n,onError:r});return}xo[e]=[],xo[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&V(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=xo[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new So(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{_o.add(`file:${e}`,t);let n=xo[e];delete xo[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=xo[e];if(n===void 0)throw this.manager.itemError(e),t;delete xo[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},wo=new WeakMap,To=class extends bo{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=_o.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=wo.get(a);e===void 0&&(e=[],wo.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=rt(`img`);function s(){l(),t&&t(this);let n=wo.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}wo.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),_o.remove(`image:${e}`);let n=wo.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}wo.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),_o.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Eo=class extends bo{constructor(e){super(e)}load(e,t,n,r){let i=new nn,a=new To(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Do=class extends Fn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Oo=class extends Do{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ko=new q,Ao=new G,jo=new G,Mo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=x,this.map=null,this.mapPass=null,this.matrix=new q,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ki,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ao.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ao),jo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ko.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ko,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ko)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},No=new G,Po=new zt,Fo=new G,Io=class extends Fn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new q,this.projectionMatrix=new q,this.projectionMatrixInverse=new q,this.coordinateSystem=et,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(No,Po,Fo),Fo.x===1&&Fo.y===1&&Fo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,Po,Fo.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(No,Po,Fo),Fo.x===1&&Fo.y===1&&Fo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,Po,Fo.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Lo=new G,Ro=new W,zo=new W,Bo=class extends Io{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ht*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ht*2*Math.atan(Math.tan(mt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Lo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Lo.x,Lo.y).multiplyScalar(-e/Lo.z),Lo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Lo.x,Lo.y).multiplyScalar(-e/Lo.z)}getViewSize(e,t){return this.getViewBounds(e,Ro,zo),t.subVectors(zo,Ro)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vo=class extends Mo{constructor(){super(new Bo(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ht*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ho=class extends Do{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.target=new Fn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Vo}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Uo=class extends Mo{constructor(){super(new Bo(90,1,.5,500)),this.isPointLightShadow=!0}},Wo=class extends Do{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Uo}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Go=class extends Io{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ko=class extends Mo{constructor(){super(new Go(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qo=class extends Do{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.target=new Fn,this.shadow=new Ko}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Jo=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Yo=new WeakMap,Xo=class extends bo{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&V(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&V(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=_o.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{Yo.has(a)===!0?(r&&r(Yo.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return _o.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),Yo.set(s,t),_o.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});_o.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Zo=-90,Qo=1,$o=class extends Fn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Bo(Zo,Qo,e,t);r.layers=this.layers,this.add(r);let i=new Bo(Zo,Qo,e,t);i.layers=this.layers,this.add(i);let a=new Bo(Zo,Qo,e,t);a.layers=this.layers,this.add(a);let o=new Bo(Zo,Qo,e,t);o.layers=this.layers,this.add(o);let s=new Bo(Zo,Qo,e,t);s.layers=this.layers,this.add(s);let c=new Bo(Zo,Qo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},es=class extends Bo{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ts=`\\[\\]\\.:\\/`,ns=RegExp(`[\\[\\]\\.:\\/]`,`g`),rs=`[^\\[\\]\\.:\\/]`,is=`[^`+ts.replace(`\\.`,``)+`]`,as=`((?:WC+[\\/:])*)`.replace(`WC`,rs),os=`(WCOD+)?`.replace(`WCOD`,is),ss=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,rs),cs=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,rs),ls=RegExp(`^`+as+os+ss+cs+`$`),us=[`material`,`materials`,`bones`,`map`],ds=class{constructor(e,t,n){let r=n||fs.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},fs=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ns,``)}static parseTrackName(e){let t=ls.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);us.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fs.Composite=ds,fs.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},fs.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},fs.prototype.GetterByBindingType=[fs.prototype._getValue_direct,fs.prototype._getValue_array,fs.prototype._getValue_arrayElement,fs.prototype._getValue_toArray],fs.prototype.SetterByBindingTypeAndVersioning=[[fs.prototype._setValue_direct,fs.prototype._setValue_direct_setNeedsUpdate,fs.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fs.prototype._setValue_array,fs.prototype._setValue_array_setNeedsUpdate,fs.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fs.prototype._setValue_arrayElement,fs.prototype._setValue_arrayElement_setNeedsUpdate,fs.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fs.prototype._setValue_fromArray,fs.prototype._setValue_fromArray_setNeedsUpdate,fs.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ps=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=U(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(U(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var ms=class extends sa{constructor(e=10,t=10,n=4473924,r=8947848){n=new J(n),r=new J(r);let i=t/2,a=e/t,o=e/2,s=[],c=[];for(let e=0,l=0,u=-o;e<=t;e++,u+=a){s.push(-o,0,u,o,0,u),s.push(u,0,-o,u,0,o);let t=e===i?n:r;t.toArray(c,l),l+=3,t.toArray(c,l),l+=3,t.toArray(c,l),l+=3,t.toArray(c,l),l+=3}let l=new Hr;l.setAttribute(`position`,new Ar(s,3)),l.setAttribute(`color`,new Ar(c,3));let u=new Yi({vertexColors:!0,toneMapped:!1});super(l,u),this.type=`GridHelper`}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},hs=class extends dt{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function gs(e,t,n,r){let i=_s(r);switch(n){case P:return e*t;case re:case ie:return e*t/i.components*i.byteLength;case I:case ae:return e*t*2/i.components*i.byteLength;case F:return e*t*3/i.components*i.byteLength;case ee:case oe:return e*t*4/i.components*i.byteLength;case L:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:case pe:return Math.max(e,16)*Math.max(t,8)/4;case ue:case fe:return Math.max(e,8)*Math.max(t,8)/2;case me:case he:case _e:case ve:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ge:case ye:case be:case xe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Se:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ce:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ee:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case De:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Oe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ke:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ae:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case je:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case R:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Me:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ne:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Pe:case z:case Fe:return Math.ceil(e/4)*Math.ceil(t/4)*16;case B:case Ie:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Le:case Re:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function _s(e){switch(e){case x:case S:return{byteLength:1,components:1};case w:case C:case O:return{byteLength:2,components:1};case k:case A:return{byteLength:2,components:4};case E:case T:case D:return{byteLength:4,components:1};case M:case N:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function vs(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ys(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},X={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},bs={basic:{uniforms:Aa([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:Aa([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:Aa([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:Aa([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:Aa([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new J(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:Aa([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:Aa([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:Aa([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:Aa([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:Aa([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:Aa([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:Aa([X.common,X.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:Aa([X.lights,X.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};bs.physical={uniforms:Aa([bs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var xs={r:0,b:0,g:0},Ss=new q,Cs=new K;Cs.set(-1,0,0,0,1,0,0,0,1);function ws(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new gi(new ba(1,1,1),new La({name:`BackgroundCubeMaterial`,uniforms:ka(bs.backgroundCube.uniforms),vertexShader:bs.backgroundCube.vertexShader,fragmentShader:bs.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ss.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Cs),l.material.toneMapped=Kt.getTransfer(i.colorSpace)!==Ze,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new gi(new Da(2,2),new La({name:`BackgroundMaterial`,uniforms:ka(bs.background.uniforms),vertexShader:bs.background.vertexShader,fragmentShader:bs.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(i.colorSpace)!==Ze,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(xs,Na(e)),n.buffers.color.setClear(xs.r,xs.g,xs.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Ts(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Es(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Ds(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(V(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Os(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Xr,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ks=class extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ga(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ba(5,5,5),i=new La({name:`CubemapFromEquirect`,uniforms:ka(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new gi(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=v),new $o(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},As=256,js=3,Ms=20,Ns=256,Ps=16,Fs=3,Is=new G,Ls=new J,Rs=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $o(1,10,null),this._boxMesh=new gi(new ba(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Is}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Ls));let h=new $o(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gs(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ws(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(As,Nt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?As:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=zs(e,!1,!1),n=Math.log2(e)-js;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zs(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gs()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ws()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Vs(),this._integrationMaterial=Hs());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Ps);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Fs)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ns*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Us());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function zs(e,t,n){return new ks(e,{minFilter:b,generateMipmaps:t,type:O,colorSpace:Ye,depthBuffer:n})}function Bs(e,t,n){return new La({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Vs(){return Bs(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ns}u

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
	`)}function Hs(){return Bs(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ps}},`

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
	`)}function Us(){return Bs(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ms}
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
	`)}function Ws(){return Bs(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Gs(){return Bs(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ks(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ks(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Rs(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Rs(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function qs(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ct(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Js(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?kr:Dr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Ys(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Xs(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Zs(e,t,n){let r=new WeakMap,i=new rn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new sn(h,p,m,u);g.type=D,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new W(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Qs(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var $s={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ec(e,t,n,r,i,a){let o=new on(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Hr;u.setAttribute(`position`,new Ar([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Ar([0,2,0,0,2,0],2));let d=new Ra({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new gi(u,d),p=new Go(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new on(t,n,{type:O,depthBuffer:!1,stencilBuffer:!1}),c=new on(t,n,{type:O,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new _a(t,n),a===!0&&(l.format=ne,l.type=j)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Kt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=$s[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var tc=new nn,nc=new _a(1,1),rc=new va(1),ic=new sn,ac=new cn,oc=new ga,sc=[],cc=[],lc=new Float32Array(16),uc=new Float32Array(9),dc=new Float32Array(4);function fc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=sc[i];if(a===void 0&&(a=new Float32Array(i),sc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function pc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function mc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function hc(e,t){let n=cc[t];n===void 0&&(n=new Int32Array(t),cc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function gc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function _c(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pc(n,t))return;e.uniform2fv(this.addr,t),mc(n,t)}}function vc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(pc(n,t))return;e.uniform3fv(this.addr,t),mc(n,t)}}function yc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pc(n,t))return;e.uniform4fv(this.addr,t),mc(n,t)}}function bc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),mc(n,t)}else{if(pc(n,r))return;dc.set(r),e.uniformMatrix2fv(this.addr,!1,dc),mc(n,r)}}function xc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),mc(n,t)}else{if(pc(n,r))return;uc.set(r),e.uniformMatrix3fv(this.addr,!1,uc),mc(n,r)}}function Sc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(pc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),mc(n,t)}else{if(pc(n,r))return;lc.set(r),e.uniformMatrix4fv(this.addr,!1,lc),mc(n,r)}}function Cc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function wc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pc(n,t))return;e.uniform2iv(this.addr,t),mc(n,t)}}function Tc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(pc(n,t))return;e.uniform3iv(this.addr,t),mc(n,t)}}function Ec(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pc(n,t))return;e.uniform4iv(this.addr,t),mc(n,t)}}function Dc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Oc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(pc(n,t))return;e.uniform2uiv(this.addr,t),mc(n,t)}}function kc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(pc(n,t))return;e.uniform3uiv(this.addr,t),mc(n,t)}}function Ac(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(pc(n,t))return;e.uniform4uiv(this.addr,t),mc(n,t)}}function jc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Mc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?jc(nc):tc,n.setTexture2D(t||a,i)}function Nc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ac,i)}function Pc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?jc(rc):oc,n.setTextureCube(t||a,i)}function Fc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ic,i)}function Ic(e){switch(e){case 5126:return gc;case 35664:return _c;case 35665:return vc;case 35666:return yc;case 35674:return bc;case 35675:return xc;case 35676:return Sc;case 5124:case 35670:return Cc;case 35667:case 35671:return wc;case 35668:case 35672:return Tc;case 35669:case 35673:return Ec;case 5125:return Dc;case 36294:return Oc;case 36295:return kc;case 36296:return Ac;case 35678:case 36198:case 36298:case 36306:case 35682:return Mc;case 35679:case 36299:case 36307:return Nc;case 35680:case 36300:case 36308:case 36293:return Pc;case 36289:case 36303:case 36311:case 36292:return Fc}}function Lc(e,t){e.uniform1fv(this.addr,t)}function Rc(e,t){let n=fc(t,this.size,2);e.uniform2fv(this.addr,n)}function zc(e,t){let n=fc(t,this.size,3);e.uniform3fv(this.addr,n)}function Bc(e,t){let n=fc(t,this.size,4);e.uniform4fv(this.addr,n)}function Vc(e,t){let n=fc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Hc(e,t){let n=fc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Uc(e,t){let n=fc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Wc(e,t){e.uniform1iv(this.addr,t)}function Gc(e,t){e.uniform2iv(this.addr,t)}function Kc(e,t){e.uniform3iv(this.addr,t)}function qc(e,t){e.uniform4iv(this.addr,t)}function Jc(e,t){e.uniform1uiv(this.addr,t)}function Yc(e,t){e.uniform2uiv(this.addr,t)}function Xc(e,t){e.uniform3uiv(this.addr,t)}function Zc(e,t){e.uniform4uiv(this.addr,t)}function Qc(e,t,n){let r=this.cache,i=t.length,a=hc(n,i);pc(r,a)||(e.uniform1iv(this.addr,a),mc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?jc(nc):tc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function $c(e,t,n){let r=this.cache,i=t.length,a=hc(n,i);pc(r,a)||(e.uniform1iv(this.addr,a),mc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ac,a[e])}function el(e,t,n){let r=this.cache,i=t.length,a=hc(n,i);pc(r,a)||(e.uniform1iv(this.addr,a),mc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?jc(rc):oc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function tl(e,t,n){let r=this.cache,i=t.length,a=hc(n,i);pc(r,a)||(e.uniform1iv(this.addr,a),mc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ic,a[e])}function nl(e){switch(e){case 5126:return Lc;case 35664:return Rc;case 35665:return zc;case 35666:return Bc;case 35674:return Vc;case 35675:return Hc;case 35676:return Uc;case 5124:case 35670:return Wc;case 35667:case 35671:return Gc;case 35668:case 35672:return Kc;case 35669:case 35673:return qc;case 5125:return Jc;case 36294:return Yc;case 36295:return Xc;case 36296:return Zc;case 35678:case 36198:case 36298:case 36306:case 35682:return Qc;case 35679:case 36299:case 36307:return $c;case 35680:case 36300:case 36308:case 36293:return el;case 36289:case 36303:case 36311:case 36292:return tl}}var rl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ic(t.type)}},il=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nl(t.type)}},al=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ol=/(\w+)(\])?(\[|\.)?/g;function sl(e,t){e.seq.push(t),e.map[t.id]=t}function cl(e,t,n){let r=e.name,i=r.length;for(ol.lastIndex=0;;){let a=ol.exec(r),o=ol.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){sl(n,l===void 0?new rl(s,e,t):new il(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new al(s),sl(n,e)),n=e}}}var ll=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);cl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ul(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var dl=37297,fl=0;function pl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ml=new K;function hl(e){Kt._getMatrix(ml,Kt.workingColorSpace,e);let t=`mat3( ${ml.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(e)){case Xe:return[t,`LinearTransferOETF`];case Ze:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function gl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+pl(e.getShaderSource(t),r)}return i}function _l(e,t){let n=hl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var vl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function yl(e,t){let n=vl[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var bl=new G;function xl(){return Kt.getLuminanceCoefficients(bl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${bl.x.toFixed(4)}, ${bl.y.toFixed(4)}, ${bl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Sl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Tl).join(`
`)}function Cl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function wl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Tl(e){return e!==``}function El(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Dl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ol=/^[ \t]*#include +<([\w\d./]+)>/gm;function kl(e){return e.replace(Ol,Al)}function Al(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return kl(n)}var jl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ml(e){return e.replace(jl,Nl)}function Nl(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Pl(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Fl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Il(e){return Fl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Ll={302:`ENVMAP_MODE_REFRACTION`};function Rl(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Ll[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var zl={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Bl(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:zl[e.combine]||`ENVMAP_BLENDING_NONE`}function Vl(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Il(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Rl(n),d=Bl(n),f=Sl(n),p=Cl(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Tl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Tl).join(`
`),g.length>0&&(g+=`
`)):(h=[Pl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Tl).join(`
`),g=[Pl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:yl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,_l(`linearToOutputTexel`,n.outputColorSpace),xl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Tl).join(`
`)),o=kl(o),o=El(o,n),o=Dl(o,n),s=kl(s),s=El(s,n),s=Dl(s,n),o=Ml(o),s=Ml(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ul(i,i.VERTEX_SHADER,v),x=ul(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=gl(i,b,`vertex`),n=gl(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ll(i,m),w=wl(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,dl)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=fl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Hl=0,Ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wl(e),t.set(e,n)),n}},Wl=class{constructor(e){this.id=Hl++,this.code=e,this.usedTimes=0}};function Gl(e){return e===1030||e===37490||e===36285}function Kl(e,t,n,r,i,a){let o=new yn,s=new Ul,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=bs[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,ee=!!b,te=ee&&b.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,L=!!i.metalnessMap,se=!!i.roughnessMap,ce=i.anisotropy>0,le=i.clearcoat>0,ue=i.diffuseRoughness>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=ce&&!!i.anisotropyMap,_e=le&&!!i.clearcoatMap,ve=le&&!!i.clearcoatNormalMap,ye=le&&!!i.clearcoatRoughnessMap,be=ue&&!!i.diffuseRoughnessMap,xe=pe&&!!i.iridescenceMap,Se=pe&&!!i.iridescenceThicknessMap,Ce=me&&!!i.sheenColorMap,we=me&&!!i.sheenRoughnessMap,Te=!!i.specularMap,Ee=!!i.specularColorMap,De=!!i.specularIntensityMap,Oe=he&&!!i.transmissionMap,ke=he&&!!i.thicknessMap,Ae=!!i.gradientMap,je=!!i.alphaMap,R=i.alphaTest>0,Me=!!i.alphaHash,Ne=!!i.extensions,Pe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Pe=e.toneMapping);let z=te?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Fe={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:ee,envMapMode:ee&&b.mapping,envMapPMREM:te,envMapMaxLod:te?z.length-1:null,envMapSize:te?z[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:I,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&Gl(i.normalMap.format),metalnessMap:L,roughnessMap:se,anisotropy:ce,anisotropyMap:ge,clearcoat:le,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,diffuseRoughness:ue,diffuseRoughnessMap:be,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:me,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:Te,specularColorMap:Ee,specularIntensityMap:De,transmission:he,transmissionMap:Oe,thicknessMap:ke,gradientMap:Ae,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:je,alphaTest:R,alphaHash:Me,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:I&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:L&&p(i.metalnessMap.channel),roughnessMapUv:se&&p(i.roughnessMap.channel),anisotropyMapUv:ge&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:we&&p(i.sheenRoughnessMap.channel),specularMapUv:Te&&p(i.specularMap.channel),specularColorMapUv:Ee&&p(i.specularColorMap.channel),specularIntensityMapUv:De&&p(i.specularIntensityMap.channel),transmissionMapUv:Oe&&p(i.transmissionMap.channel),thicknessMapUv:ke&&p(i.thicknessMap.channel),alphaMapUv:je&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(I||ce),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||je),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pe,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Kt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ne&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ne&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=bs[t];n=Pa.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Vl(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function ql(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Jl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Yl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Xl(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Jl),r.length>1&&r.sort(t||Yl),i.length>1&&i.sort(t||Yl)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Zl(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Xl,e.set(t,[i])):n>=r.length?(i=new Xl,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ql(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new J};break;case`SpotLight`:n={position:new G,direction:new G,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function $l(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var eu=0;function tu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function nu(e){let t=new Ql,n=$l(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new G);let i=new G,a=new q,o=new q;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(tu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=eu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function ru(e){let t=new nu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function iu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ru(e),t.set(n,[a])):r>=i.length?(a=new ru(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var au=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ou=`uniform sampler2D shadow_pass;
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
}`,su=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],cu=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],lu=new q,uu=new G,du=new G;function fu(e,t,n){let r=new Ki,i=new W,a=new W,o=new rn,s=new Ha,c=new Ua,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new La({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:au,fragmentShader:ou}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Hr;m.setAttribute(`position`,new Cr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new gi(m,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=y!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){V(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let g=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=g,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new on(i.x,i.y,{format:I,type:O,minFilter:v,magFilter:v,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new _a(i.x,i.y,D),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=te,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=h,d.map.depthTexture.magFilter=h}else l.isPointLight?(d.map=new ks(i.x),d.map.depthTexture=new va(i.x,E)):(d.map=new on(i.x,i.y),d.map.depthTexture=new _a(i.x,i.y,E)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=te,this.type===1?(d.map.depthTexture.compareFunction=g?518:515,d.map.depthTexture.minFilter=v,d.map.depthTexture.magFilter=v):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=h,d.map.depthTexture.magFilter=h);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let _=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<_;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),uu.setFromMatrixPosition(l.matrixWorld),e.position.copy(uu),du.copy(e.position),du.add(su[t]),e.up.copy(cu[t]),e.lookAt(du),e.updateMatrixWorld(),n.makeTranslation(-uu.x,-uu.y,-uu.z),lu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(lu,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,_.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(g);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new on(i.x,i.y,{format:I,type:O}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,g,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,g,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function pu(e,t){function n(){let t=!1,n=new rn,r=null,i=new rn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ut[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new J(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let ee=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new rn().fromArray(ne),I=new rn().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),L(e.DEPTH_TEST),o.setFunc(3),he(!1),ge(1),L(e.CULL_FACE),pe(0);function L(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function se(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ce(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function le(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ue(t){return h!==t&&(e.useProgram(t),h=t,!0)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(se(e.BLEND),g=!1);else if(g===!1&&(L(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(de[n],de[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function me(t,n){t.side===2?se(e.CULL_FACE):L(e.CULL_FACE);let r=t.side===1;n&&(r=!r),he(r),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ve(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)}function he(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ge(t){t===0?se(e.CULL_FACE):(L(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function _e(t){t!==k&&(N&&e.lineWidth(t),k=t)}function ve(t,n,r){t?(L(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):se(e.POLYGON_OFFSET_FILL)}function ye(t){t?L(e.SCISSOR_TEST):se(e.SCISSOR_TEST)}function be(t){t===void 0&&(t=e.TEXTURE0+M-1),ee!==t&&(e.activeTexture(t),ee=t)}function xe(t,n,r){r===void 0&&(r=ee===null?e.TEXTURE0+M-1:ee);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(ee!==r&&(e.activeTexture(r),ee=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)}function Se(){let t=te[ee];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ce(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function we(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Te(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ee(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function ke(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ae(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function je(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function R(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Me(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ne(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Pe(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))}function z(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))}function Fe(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function B(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Ie(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ee=null,te={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new J(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ie.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:L,disable:se,bindFramebuffer:ce,drawBuffers:le,useProgram:ue,setBlending:pe,setMaterial:me,setFlipSided:he,setCullFace:ge,setLineWidth:_e,setPolygonOffset:ve,setScissorTest:ye,activeTexture:be,bindTexture:xe,unbindTexture:Se,compressedTexImage2D:Ce,compressedTexImage3D:we,texImage2D:je,texImage3D:R,pixelStorei:Ne,getParameter:Me,updateUBOMapping:Fe,uniformBlockBinding:B,texStorage2D:ke,texStorage3D:Ae,texSubImage2D:Te,texSubImage3D:Ee,compressedTexSubImage2D:De,compressedTexSubImage3D:Oe,scissor:Pe,viewport:z,reset:Ie}}function mu(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new W,u=new WeakMap,d=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):rt(`canvas`)}function D(e,t,n){let r=1,i=Oe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Xe:Kt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ee(e){re(e.target)}function te(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,ee),F(e),I(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function ie(e){e.removeEventListener(`dispose`,te),F(e),oe(e)}function I(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ae(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function ae(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function oe(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let L=0;function se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ce(t,i){let a=r.get(t);if(t.isVideoTexture&&Ee(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function le(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ve(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ue={[f]:e.REPEAT,[p]:e.CLAMP_TO_EDGE,[m]:e.MIRRORED_REPEAT},de={[h]:e.NEAREST,[g]:e.NEAREST_MIPMAP_NEAREST,[_]:e.NEAREST_MIPMAP_LINEAR,[v]:e.LINEAR,[y]:e.LINEAR_MIPMAP_NEAREST,[b]:e.LINEAR_MIPMAP_LINEAR},fe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function pe(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&V(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ue[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ue[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ue[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,de[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,de[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,fe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function me(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ee),P(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=se(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=he(n.start,r.width,4),c=he(t.start,r.width,4);n.start<=i+1&&a===c&&he(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function _e(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=me(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Kt.getPrimaries(Kt.workingColorSpace),r=o.colorSpace===``?null:Kt.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=D(o.image,!1,i.maxTextureSize);t=De(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=j(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);pe(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=f.__version===void 0||l===!0,y=u.dataReady,b=N(o,t);if(o.isDepthTexture)m=M(o.format===ne,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,b,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height),y&&ge(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(y){if(o.layerUpdates.size>0){let t=gs(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,b,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,b,m,t.width,t.height,t.depth),y){if(o.layerUpdates.size>0){let i=gs(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,b,m,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<b;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=Oe(g[0]);n.texStorage2D(e.TEXTURE_2D,b,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(v){let r=Oe(t);n.texStorage2D(e.TEXTURE_2D,b,m,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ve(t,o,s){if(o.image.length!==6)return;let c=me(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Kt.getPrimaries(Kt.workingColorSpace),r=o.colorSpace===``?null:Kt.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=De(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=N(o,h);pe(e.TEXTURE_CUBE_MAP,o);let C;if(o.isDepthTexture){if(v=M(o.format===ne,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Oe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ye(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Te(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,we(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function be(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Te(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);Te(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?le(i.depthTexture,0):ce(i.depthTexture,0);let u=c.__webglTexture,d=we(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Te(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Te(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Se(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)xe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?xe(i.__webglFramebuffer[0],t,0):xe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),be(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),be(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Ce=[];function we(e){return Math.min(i.maxSamples,e.samples)}function Te(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ee(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function De(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Kt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function Oe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=L;return e>=i.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),L+=1,e},this.resetTextureUnits=function(){L=0},this.getTextureUnits=function(){return L},this.setTextureUnits=function(e){L=e},this.setTexture2D=ce,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=le,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ye(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Se(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,te),P(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Te(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=we(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),be(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),pe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ye(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ye(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),pe(c,a),ye(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),pe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ye(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ye(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Se(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Te(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Ce.length=0,Ce.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ce.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ce))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Te,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}C.clear(),d.clear()}}function hu(e,t){function n(n,r=``){let i,a=Kt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var gu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_u=`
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

}`,vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ya(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new La({vertexShader:gu,fragmentShader:_u,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gi(new Da(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yu=class extends dt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new vu,g={},_=t.getContextAttributes(),v=null,y=null,b=[],S=[],C=new W,w=null,T=null,D=new Bo;D.viewport=new rn;let O=new Bo;O.viewport=new rn;let k=[D,O],A=new es,M=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Rn,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Rn,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Rn,b[e]=t),t.getHandSpace()};function P(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function F(){r.removeEventListener(`select`,P),r.removeEventListener(`selectstart`,P),r.removeEventListener(`selectend`,P),r.removeEventListener(`squeeze`,P),r.removeEventListener(`squeezestart`,P),r.removeEventListener(`squeezeend`,P),r.removeEventListener(`end`,F),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<b.length;e++){let t=S[e];t!==null&&(S[e]=null,b[e].disconnect(t))}M=null,N=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),T!==null){let e=T.camera;e.fov=T.fov,e.zoom=T.zoom,e.updateProjectionMatrix(),T=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,P),r.addEventListener(`selectstart`,P),r.addEventListener(`selectend`,P),r.addEventListener(`squeeze`,P),r.addEventListener(`squeezestart`,P),r.addEventListener(`squeezeend`,P),r.addEventListener(`end`,F),r.addEventListener(`inputsourceschange`,re),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ne:te,a=_.stencil?j:E);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new on(d.textureWidth,d.textureHeight,{format:ee,type:x,depthTexture:new _a(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new on(f.framebufferWidth,f.framebufferHeight,{format:ee,type:x,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),A.near=O.near=D.near=t,A.far=O.far=D.far=n,(M!==A.near||N!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),M=A.near,N=A.far),A.layers.mask=e.layers.mask|6,D.layers.mask=A.layers.mask&-5,O.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;ie(A,i);for(let e=0;e<a.length;e++)ie(a[e],i);A.projectionMatrix.copy(D.projectionMatrix),A.projectionMatrixInverse.copy(D.projectionMatrixInverse),T===null&&e.isPerspectiveCamera&&(T={camera:e,fov:e.fov,zoom:e.zoom}),I(e,A,i)};function I(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ht*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(A)},this.getCameraTexture=function(e){return g[e]};let ae=null;function oe(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=k[n];o===void 0&&(o=new Bo,o.layers.enable(n),o.viewport=new rn,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ya,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=S[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let L=new vs;L.setAnimationLoop(oe),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},bu=new q,xu=new K;xu.set(-1,0,0,0,1,0,0,0,1);function Su(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Na(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(bu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(xu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Cu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var wu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Tu=null;function Eu(){return Tu===null&&(Tu=new Ai(wu,16,16,I,O),Tu.name=`DFG_LUT`,Tu.minFilter=v,Tu.magFilter=v,Tu.wrapS=p,Tu.wrapT=p,Tu.generateMipmaps=!1,Tu.needsUpdate=!0),Tu}var Du=class{constructor(e={}){let{canvas:t=it(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=x}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([oe,ae,ie]),g=new Set([x,E,w,j,k,A]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},S=null,C=null,T=[],D=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,P=!1,F=null,ee=null,te=null,ne=null;this._outputColorSpace=Je;let re=0,I=0,L=null,se=-1,ce=null,le=new rn,ue=new rn,de=null,fe=new J(0),pe=0,me=t.width,he=t.height,ge=1,_e=null,ve=null,ye=new rn(0,0,me,he),be=new rn(0,0,me,he),xe=!1,Se=new Ki,Ce=new Ji,we=!1,Te=!1,Ee=new q,De=new G,Oe=new rn,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function je(){return L===null?ge:1}let R=n;function Me(e,n){return t.getContext(e,n)}let Ne,Pe,z,Fe,B,Ie,Le,Re,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Ye,Xe,Ze,Qe,$e,tt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,at,!1),t.addEventListener(`webglcontextrestored`,st,!1),t.addEventListener(`webglcontextcreationerror`,ct,!1),R===null){let t=`webgl2`;if(R=Me(t,e),R===null)throw Me(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}nt()}catch(e){throw t.removeEventListener(`webglcontextlost`,at,!1),t.removeEventListener(`webglcontextrestored`,st,!1),t.removeEventListener(`webglcontextcreationerror`,ct,!1),H(`WebGLRenderer: `+e.message),e}function nt(){Ne=new qs(R),Ne.init(),Qe=new hu(R,Ne),Pe=new Ds(R,Ne,e,Qe),z=new pu(R,Ne),Pe.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),ee=R.createFramebuffer(),te=R.createFramebuffer(),ne=R.createFramebuffer(),Fe=new Xs(R),B=new ql,Ie=new mu(R,Ne,z,B,Pe,Qe,Fe),Le=new Ks(N),Re=new ys(R),$e=new Ts(R,Re),ze=new Js(R,Re,Fe,$e),Be=new Qs(R,ze,Re,$e,Fe),Ye=new Zs(R,Pe,Ie),Ge=new Os(B),Ve=new Kl(N,Le,Ne,Pe,$e,Ge),He=new Su(N,B),Ue=new Zl,We=new iu(Ne),qe=new ws(N,Le,z,Be,p,s),Ke=new fu(N,Be,Pe),tt=new Cu(R,Fe,Pe,z),Xe=new Es(R,Ne,Fe),Ze=new Ys(R,Ne,Fe),Fe.programs=Ve.programs,N.capabilities=Pe,N.extensions=Ne,N.properties=B,N.renderLists=Ue,N.shadowMap=Ke,N.state=z,N.info=Fe}m!==1009&&(M=new ec(m,t.width,t.height,o,r,i));let rt=new yu(N,R);this.xr=rt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ne.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&(ge=e,this.setSize(me,he,!1))},this.getSize=function(e){return e.set(me,he)},this.setSize=function(e,n,r=!0){rt.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(me=e,he=n,t.width=Math.floor(e*ge),t.height=Math.floor(n*ge),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(me*ge,he*ge).floor()},this.setDrawingBufferSize=function(e,n,r){me=e,he=n,ge=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(le)},this.getViewport=function(e){return e.copy(ye)},this.setViewport=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),z.viewport(le.copy(ye).multiplyScalar(je()).round())},this.getScissor=function(e){return e.copy(be)},this.setScissor=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),z.scissor(ue.copy(be).multiplyScalar(je()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(e){z.setScissorTest(xe=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){ve=e},this.getClearColor=function(e){return e.copy(qe.getClearColor())},this.setClearColor=function(){qe.setClearColor(...arguments)},this.getClearAlpha=function(){return qe.getClearAlpha()},this.setClearAlpha=function(){qe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(L!==null){let t=L.texture.format;e=h.has(t)}if(e){let e=L.texture.type,t=g.has(e),n=qe.getClearColor(),r=qe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,at,!1),t.removeEventListener(`webglcontextrestored`,st,!1),t.removeEventListener(`webglcontextcreationerror`,ct,!1),qe.dispose(),Ue.dispose(),We.dispose(),Ie.dispose(),B.dispose(),Le.dispose(),Be.dispose(),ze.dispose(),$e.dispose(),tt.dispose(),Ve.dispose(),rt.dispose(),rt.removeEventListener(`sessionstart`,gt),rt.removeEventListener(`sessionend`,U),_t.stop()};function at(e){e.preventDefault(),ot(`WebGLRenderer: Context Lost.`),P=!0}function st(){ot(`WebGLRenderer: Context Restored.`),P=!1;let e=Fe.autoReset,t=Ke.enabled,n=Ke.autoUpdate,r=Ke.needsUpdate,i=Ke.type;nt(),Fe.autoReset=e,Ke.enabled=t,Ke.autoUpdate=n,Ke.needsUpdate=r,Ke.type=i}function ct(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ut(e){let t=e.target;t.removeEventListener(`dispose`,ut),dt(t)}function dt(e){ft(e),B.remove(e)}function ft(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){Ve.releaseProgram(e)}),e.isShaderMaterial&&Ve.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ke);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ot(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ze.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;$e.setup(i,r,s,n,c);let h,g=Xe;if(c!==null&&(h=Re.get(c),g=Ze,g.setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*je()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*je()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(Ne.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Re.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pt(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),we===!0&&Ge.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wt(e,t,r),e.side=0,e.needsUpdate=!0,wt(e,t,r),e.side=2):wt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),C=We.get(n),C.init(t),D.push(C),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),C.setupLights(),F!==null&&F.updateLights(C.state.lightsArray),Te=this.localClippingEnabled,we=Ge.init(this.clippingPlanes,Te),we===!0&&Ge.setGlobalState(this.clippingPlanes,t),F!==null&&Ke.render(C.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pt(o,n,t,e),r.add(o)}else pt(i,n,t,e),r.add(i)}}),C=D.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ne.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mt=null;function ht(e){mt&&mt(e)}function gt(){_t.stop()}function U(){_t.start()}let _t=new vs;_t.setAnimationLoop(ht),typeof self<`u`&&_t.setContext(self),this.setAnimationLoop=function(e){mt=e,rt.setAnimationLoop(e),e===null?_t.stop():_t.start()},rt.addEventListener(`sessionstart`,gt),rt.addEventListener(`sessionend`,U),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(P===!0)return;F!==null&&F.renderStart(e,t);let n=rt.enabled===!0&&rt.isPresenting===!0,r=M!==null&&(L===null||n)&&M.begin(N,L);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(t),t=rt.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,L),C=We.get(e,D.length),C.init(t),C.state.textureUnits=Ie.getTextureUnits(),D.push(C),Ee.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ce.setFromArrayCamera(t):Se.setFromProjectionMatrix(Ee,et,t.reversedDepth),Te=this.localClippingEnabled,we=Ge.init(this.clippingPlanes,Te),S=Ue.get(e,T.length),S.init(),T.push(S),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&vt(e,t,-1/0,N.sortObjects)}vt(e,t,0,N.sortObjects),S.finish(),F!==null&&F.updateLights(C.state.lightsArray),N.sortObjects===!0&&S.sort(_e,ve),Ae=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Ae&&qe.addToRenderList(S,e),this.info.autoReset===!0&&this.info.reset(),we===!0&&Ge.beginShadows();let i=C.state.shadowsArray;if(Ke.render(i,e,t),we===!0&&Ge.endShadows(),(r&&M.hasRenderPass())===!1){let n=S.opaque,r=S.transmissive;if(C.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bt(n,r,e,i[t]);Ae&&qe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yt(S,e,n,n.viewport)}}else r.length>0&&bt(n,r,e,t),Ae&&qe.render(e),yt(S,e,t)}L!==null&&I===0&&(Ie.updateMultisampleRenderTarget(L),Ie.updateRenderTargetMipmap(L)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),$e.resetDefaultState(),se=-1,ce=null,D.pop(),D.length>0?(C=D[D.length-1],Ie.setTextureUnits(C.state.textureUnits),we===!0&&Ge.setGlobalState(N.clippingPlanes,C.state.camera)):C=null,T.pop(),S=T.length>0?T[T.length-1]:null,F!==null&&F.renderEnd()};function vt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)C.pushLight(e),e.castShadow&&C.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Oe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ee);let i=Be.update(e),a=e.material;a.visible&&S.push(e,i,a,n,Oe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Be.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Oe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Oe.copy(e.boundingSphere.center)),Oe.applyMatrix4(e.matrixWorld).applyMatrix4(Ee)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&S.push(e,i,c,n,Oe.z,s,t)}}else a.visible&&S.push(e,i,a,n,Oe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vt(i[e],t,n,r)}function yt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;C.setupLightsView(n),we===!0&&Ge.setGlobalState(N.clippingPlanes,n),r&&z.viewport(le.copy(r)),i.length>0&&xt(i,t,n),a.length>0&&xt(a,t,n),o.length>0&&xt(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function bt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[r.id]===void 0){let e=Ne.has(`EXT_color_buffer_half_float`)||Ne.has(`EXT_color_buffer_float`);C.state.transmissionRenderTarget[r.id]=new on(1,1,{generateMipmaps:!0,type:e?O:x,minFilter:b,samples:Math.max(4,Pe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let a=C.state.transmissionRenderTarget[r.id],o=r.viewport||le;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(fe),pe=N.getClearAlpha(),pe<1&&N.setClearColor(0xffffff,.5),N.clear(),Ae&&qe.render(n);let u=N.toneMapping;N.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),C.setupLightsView(r),we===!0&&Ge.setGlobalState(N.clippingPlanes,r),xt(e,n,r),Ie.updateMultisampleRenderTarget(a),Ie.updateRenderTargetMipmap(a),Ne.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,St(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ie.updateMultisampleRenderTarget(a),Ie.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(fe,pe),d!==void 0&&(r.viewport=d),N.toneMapping=u}function xt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&St(o,t,n,s,l,c)}}function St(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Ct(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wt(e,t,n){t.isScene!==!0&&(t=ke);let r=B.get(e),i=C.state.lights,a=C.state.shadowsArray,o=i.state.version,s=Ve.getParameters(e,i.state,a,t,n,C.state.lightProbeGridArray),c=Ve.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Le.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ut),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Dt(e,s),d}else s.uniforms=Ve.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,N),d=Ve.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ge.uniform),Dt(e,s),r.needsLights=At(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Ct(C.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tt(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Et(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ll.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Dt(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ot(e,t,n,r,i){t.isScene!==!0&&(t=ke),Ie.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=L===null?N.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Kt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Le.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),b=C.state.lights;if(we===!0&&(Te===!0||e!==ce)){let t=e===ce&&r.id===se;Ge.setState(r,e,t)}let x=!1,S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?x=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ge.numPlanes||v.numIntersection!==Ge.numIntersection)?x=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Ct(C.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(S=!0):x=!0:x=!0:(x=!0,v.__version=r.version);let w=v.currentProgram;(x===!0||S===!0)&&(w=S===!0?Tt(r,t,i,s,h):wt(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,w,v));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=v.uniforms;if(z.useProgram(w.program)&&(T=!0,E=!0,D=!0),r.id!==se&&(se=r.id,E=!0),T||ce!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(R,`projectionMatrix`,e.projectionMatrix),O.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(R,De.setFromMatrixPosition(e.matrixWorld)),Pe.logarithmicDepthBuffer&&O.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ce!==e&&(ce=e,E=!0,D=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&O.setValue(R,`sunShadowMap`,b.state.sunShadowMap,Ie),b.state.directionalShadowMap.length>0&&O.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,Ie),b.state.spotShadowMap.length>0&&O.setValue(R,`spotShadowMap`,b.state.spotShadowMap,Ie),b.state.pointShadowMap.length>0&&O.setValue(R,`pointShadowMap`,b.state.pointShadowMap,Ie)),i.isSkinnedMesh){O.setOptional(R,i,`bindMatrix`),O.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(R,`boneTexture`,e.boneTexture,Ie))}i.isBatchedMesh&&(O.setOptional(R,i,`batchingTexture`),O.setValue(R,`batchingTexture`,i._matricesTexture,Ie),O.setOptional(R,i,`batchingIdTexture`),O.setValue(R,`batchingIdTexture`,i._indirectTexture,Ie),O.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(R,`batchingColorTexture`,i._colorsTexture,Ie));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Ye.update(i,n,w),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=Eu()),E){if(O.setValue(R,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&kt(k,D),a&&r.fog===!0&&He.refreshFogUniforms(k,a),He.refreshMaterialUniforms(k,r,ge,he,C.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of C.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}ll.upload(R,Et(v),k,Ie)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ll.upload(R,Et(v),k,Ie),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(R,`center`,i.center),O.setValue(R,`modelViewMatrix`,i.modelViewMatrix),O.setValue(R,`normalMatrix`,i.normalMatrix),O.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];tt.update(n,w),tt.bind(n,w)}}return w}function kt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function At(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){L=e,re=t,I=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest,z.viewport(le),z.scissor(ue),z.setScissorTest(de),se=-1;return}if(o.__webglFramebuffer===void 0)Ie.setupRenderTarget(e);else if(o.__hasExternalTextures)Ie.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ie.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ie.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest}else le.copy(ye).multiplyScalar(ge).floor(),ue.copy(be).multiplyScalar(ge).floor(),de=xe;if(n!==0&&(r=ee),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(le),z.scissor(ue),z.setScissorTest(de),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}se=-1};function jt(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Pe.textureFormatReadable(e.format),t.__typeReadable=Pe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){z.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=jt(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,Qe.convert(c),Qe.convert(l),a)}finally{let e=L===null?null:B.get(L).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=jt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,Qe.convert(l),Qe.convert(u),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let p=L===null?null:B.get(L).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,p);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await lt(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(f),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ie.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Qe.convert(t.format),_=Qe.convert(t.type),v;t.isData3DTexture?(Ie.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ie.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(Ie.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,te),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,ne);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&Ie.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ie.setTextureCube(e,0):e.isData3DTexture?Ie.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ie.setTexture2DArray(e,0):Ie.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){re=0,I=0,L=null,z.reset(),$e.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return et}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Kt._getUnpackColorSpace()}},Ou={type:`change`},ku={type:`start`},Au={type:`end`},ju=new ri,Mu=new Xr,Nu=Math.cos(70*Rt.DEG2RAD),Pu=new G,Fu=2*Math.PI,Iu={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Lu=1e-6,Ru=class extends hs{constructor(e,t=null){super(e,t),this.state=Iu.NONE,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:l.ROTATE,MIDDLE:l.DOLLY,RIGHT:l.PAN},this.touches={ONE:u.ROTATE,TWO:u.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new G,this._lastQuaternion=new zt,this._lastTargetPosition=new G,this._quat=new zt().setFromUnitVectors(e.up,new G(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ps,this._sphericalDelta=new ps,this._scale=1,this._panOffset=new G,this._rotateStart=new W,this._rotateEnd=new W,this._rotateDelta=new W,this._panStart=new W,this._panEnd=new W,this._panDelta=new W,this._dollyStart=new W,this._dollyEnd=new W,this._dollyDelta=new W,this._dollyDirection=new G,this._mouse=new W,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Bu.bind(this),this._onPointerDown=zu.bind(this),this._onPointerUp=Vu.bind(this),this._onContextMenu=Ju.bind(this),this._onMouseWheel=Wu.bind(this),this._onKeyDown=Gu.bind(this),this._onTouchStart=Ku.bind(this),this._onTouchMove=qu.bind(this),this._onMouseDown=Hu.bind(this),this._onMouseMove=Uu.bind(this),this._interceptControlDown=Yu.bind(this),this._interceptControlUp=Xu.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=Iu.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ou),this.update(),this.state=Iu.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Pu.copy(t).sub(this.target),Pu.applyQuaternion(this._quat),this._spherical.setFromVector3(Pu),this.autoRotate&&this.state===Iu.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Fu:n>Math.PI&&(n-=Fu),r<-Math.PI?r+=Fu:r>Math.PI&&(r-=Fu),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(Pu.setFromSpherical(this._spherical),Pu.applyQuaternion(this._quatInverse),t.copy(this.target).add(Pu),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=Pu.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new G(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new G(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=Pu.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(ju.origin.copy(this.object.position),ju.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ju.direction))<Nu?this.object.lookAt(this.target):(Mu.setFromNormalAndCoplanarPoint(this.object.up,this.target),ju.intersectPlane(Mu,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>Lu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Lu||this._lastTargetPosition.distanceToSquared(this.target)>Lu?(this.dispatchEvent(Ou),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?Fu/60/60*this.autoRotateSpeed:Fu/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Pu.setFromMatrixColumn(t,0),Pu.multiplyScalar(-e),this._panOffset.add(Pu)}_panUp(e,t){this.screenSpacePanning===!0?Pu.setFromMatrixColumn(t,1):(Pu.setFromMatrixColumn(t,0),Pu.crossVectors(this.object.up,Pu)),Pu.multiplyScalar(e),this._panOffset.add(Pu)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Pu.copy(r).sub(this.target);let i=Pu.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Fu*this._rotateDelta.x/t.clientHeight),this._rotateUp(Fu*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Fu*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Fu*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Fu*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Fu*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Fu*this._rotateDelta.x/t.clientHeight),this._rotateUp(Fu*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new W,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function zu(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function Bu(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function Vu(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(Au),this.state=Iu.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function Hu(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case l.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Iu.DOLLY;break;case l.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Iu.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Iu.ROTATE}break;case l.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Iu.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Iu.PAN}break;default:this.state=Iu.NONE}this.state!==Iu.NONE&&this.dispatchEvent(ku)}function Uu(e){switch(this.state){case Iu.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Iu.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Iu.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function Wu(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===Iu.NONE&&(e.preventDefault(),this.dispatchEvent(ku),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(Au))}function Gu(e){this.enabled!==!1&&this._handleKeyDown(e)}function Ku(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case u.ROTATE:if(this.enableRotate===!1){this.state=Iu.NONE;break}this._handleTouchStartRotate(e),this.state=Iu.TOUCH_ROTATE;break;case u.PAN:if(this.enablePan===!1){this.state=Iu.NONE;break}this._handleTouchStartPan(e),this.state=Iu.TOUCH_PAN;break;default:this.state=Iu.NONE}break;case 2:switch(this.touches.TWO){case u.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Iu.TOUCH_DOLLY_PAN;break;case u.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Iu.TOUCH_DOLLY_ROTATE;break;default:this.state=Iu.NONE}break;default:this.state=Iu.NONE}this.state!==Iu.NONE&&this.dispatchEvent(ku)}function qu(e){switch(this._trackPointer(e),this.state){case Iu.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Iu.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Iu.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Iu.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Iu.NONE}}function Ju(e){this.enabled!==!1&&e.preventDefault()}function Yu(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function Xu(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function Zu(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Hr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Qu(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Qu(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Qu(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Cr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function $u(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function ed(e,t=Math.PI/3){let n=e.index?e.toNonIndexed():e,r=n.attributes.position,i=r.count,a;if(r.isBufferAttribute===!0&&r.itemSize===3&&r.normalized===!1)a=r.array;else{a=new Float64Array(i*3);for(let e=0;e<i;e++)a[3*e+0]=r.getX(e),a[3*e+1]=r.getY(e),a[3*e+2]=r.getZ(e)}let o=Math.cos(t),s=(1+1e-10)*100,c=i/3,l=new Float64Array(c*3);for(let e=0;e<c;e++){let t=9*e,n=a[t+0],r=a[t+1],i=a[t+2],o=a[t+3],s=a[t+4],c=a[t+5],u=a[t+6],d=a[t+7],f=a[t+8],p=u-o,m=d-s,h=f-c,g=n-o,_=r-s,v=i-c,y=m*v-h*_,b=h*g-p*v,x=p*_-m*g,S=1/(Math.sqrt(y*y+b*b+x*x)||1);l[3*e+0]=y*S,l[3*e+1]=b*S,l[3*e+2]=x*S}let u=new Int32Array(i),d=new Float64Array(i*3),f=1;for(;f<i*2;)f<<=1;let p=f-1,m=new Int32Array(f),h=0;for(let e=0;e<i;e++){let t=3*e,n=Math.trunc(a[t+0]*s),r=Math.trunc(a[t+1]*s),i=Math.trunc(a[t+2]*s),o=(Math.imul(n,73856093)^Math.imul(r,19349663)^Math.imul(i,83492791))&p;for(;;){let t=m[o];if(t===0){let t=3*h;d[t+0]=n,d[t+1]=r,d[t+2]=i,m[o]=h+1,u[e]=h++;break}let a=3*(t-1);if(d[a+0]===n&&d[a+1]===r&&d[a+2]===i){u[e]=t-1;break}o=o+1&p}}let g=new Int32Array(h+1);for(let e=0;e<i;e++)g[u[e]+1]++;for(let e=0;e<h;e++)g[e+1]+=g[e];let _=new Int32Array(i),v=g.slice(0,h);for(let e=0;e<c;e++){let t=3*e;_[v[u[t+0]]++]=e,_[v[u[t+1]]++]=e,_[v[u[t+2]]++]=e}let y=new Float32Array(i*3);for(let e=0;e<c;e++){let t=3*e,n=l[t+0],r=l[t+1],i=l[t+2];for(let e=0;e<3;e++){let a=t+e,s=u[a],c=0,d=0,f=0;for(let e=g[s],t=g[s+1];e<t;e++){let t=3*_[e],a=l[t+0],s=l[t+1],u=l[t+2];n*a+r*s+i*u>o&&(c+=a,d+=s,f+=u)}let p=1/(Math.sqrt(c*c+d*d+f*f)||1);y[3*a+0]=c*p,y[3*a+1]=d*p,y[3*a+2]=f*p}}return n.setAttribute(`normal`,new Cr(y,3,!1)),n}var td=[`png`,`jpg`,`jpeg`,`webp`,`bmp`,`gif`,`avif`,`svg`,`ico`,`tif`,`tiff`,`heic`];async function nd(e,t=1024,n=800){let r=URL.createObjectURL(e);try{let e=new Image;e.decoding=`async`,e.src=r,await e.decode();let i=e.naturalWidth||512,a=e.naturalHeight||512,o=Math.max(i,a),s=o>t?t/o:o<n?n/o:1;i=Math.max(1,Math.round(i*s)),a=Math.max(1,Math.round(a*s));let c=document.createElement(`canvas`);c.width=i,c.height=a;let l=c.getContext(`2d`,{willReadFrequently:!0});l.imageSmoothingEnabled=!0,l.imageSmoothingQuality=`high`,l.drawImage(e,0,0,i,a);let u=l.getImageData(0,0,i,a),d=0;for(let e=3;e<u.data.length;e+=4)u.data[e]<250&&d++;let f=d>i*a*.02;return{canvas:c,imageData:u,width:i,height:a,hasAlpha:f}}catch{throw Error(`Your browser can't decode "${e.name}". Try PNG, JPG or WebP.`)}finally{URL.revokeObjectURL(r)}}function rd(e,t=`image/png`){return new Promise(n=>e.toBlob(n,t,.95))}function id(e,t,n=0){let r=new Float32Array(e*t);return n&&r.fill(n),{width:e,height:t,data:r}}function ad(e,t,n){let r=id(t,n),{width:i,height:a,data:o}=e;for(let e=0;e<n;e++){let s=n===1?0:e/(n-1)*(a-1),c=Math.floor(s),l=Math.min(a-1,c+1),u=s-c;for(let n=0;n<t;n++){let a=t===1?0:n/(t-1)*(i-1),s=Math.floor(a),d=Math.min(i-1,s+1),f=a-s,p=o[c*i+s],m=o[c*i+d],h=o[l*i+s],g=o[l*i+d];r.data[e*t+n]=(p*(1-f)+m*f)*(1-u)+(h*(1-f)+g*f)*u}}return r}function od(e){let{width:t,height:n,data:r}=e,i=id(t,n);for(let e=0;e<t*n;e++){let t=r[e*4+3]/255,n=r[e*4]*t+255*(1-t),a=r[e*4+1]*t+255*(1-t),o=r[e*4+2]*t+255*(1-t);i.data[e]=(.2126*n+.7152*a+.0722*o)/255}return i}function sd(e){let{width:t,height:n,data:r}=e,i=id(t,n);for(let e=0;e<t*n;e++)i.data[e]=r[e*4+3]/255;return i}function Z(e,t,n=2){if(t<1)return e;let{width:r,height:i}=e,a=Float32Array.from(e.data),o=new Float32Array(r*i),s=Math.round(t);for(let e=0;e<n;e++){for(let e=0;e<i;e++){let t=0,n=e*r;for(let e=-s;e<=s;e++)t+=a[n+Math.min(r-1,Math.max(0,e))];for(let e=0;e<r;e++)o[n+e]=t/(2*s+1),t+=a[n+Math.min(r-1,e+s+1)]-a[n+Math.max(0,e-s)]}for(let e=0;e<r;e++){let t=0;for(let n=-s;n<=s;n++)t+=o[Math.min(i-1,Math.max(0,n))*r+e];for(let n=0;n<i;n++)a[n*r+e]=t/(2*s+1),t+=o[Math.min(i-1,n+s+1)*r+e]-o[Math.max(0,n-s)*r+e]}}return{width:r,height:i,data:a}}function cd(e,t=.12){let{width:n,height:r,data:i}=e,a=[],o=(e,t)=>{let r=(t*n+e)*4;a.push([i[r],i[r+1],i[r+2]])};for(let e=0;e<n;e+=Math.max(1,n/64|0))o(e,0),o(e,r-1);for(let e=0;e<r;e+=Math.max(1,r/64|0))o(0,e),o(n-1,e);let s=[0,1,2].map(e=>a.map(t=>t[e]).sort((e,t)=>e-t)[a.length>>1]),c=t*441,l=new Uint8Array(n*r),u=e=>{let t=i[e*4]-s[0],n=i[e*4+1]-s[1],r=i[e*4+2]-s[2];return Math.sqrt(t*t+n*n+r*r)<c},d=[];for(let e=0;e<n;e++)d.push(e,(r-1)*n+e);for(let e=0;e<r;e++)d.push(e*n,e*n+n-1);for(;d.length;){let e=d.pop();if(l[e]||!u(e))continue;l[e]=1;let t=e%n,i=e/n|0;t>0&&d.push(e-1),t<n-1&&d.push(e+1),i>0&&d.push(e-n),i<r-1&&d.push(e+n)}let f=id(n,r),p=0;for(let e=0;e<n*r;e++)f.data[e]=+!l[e],p+=f.data[e];return(p<n*r*.03||p>n*r*.97)&&f.data.fill(1),f}function ld(e,t){let n=Z(od(e),Math.max(1,e.width/200),2),r=ud(dd(t,.5)),i=id(n.width,n.height);for(let e=0;e<i.data.length;e++)i.data[e]=.55*Math.sqrt(r.data[e])+.45*n.data[e];return i}function ud(e,t=null){let n=1/0,r=-1/0,i=e.data;for(let e=0;e<i.length;e++)t&&t.data[e]<.5||(i[e]<n&&(n=i[e]),i[e]>r&&(r=i[e]));isFinite(n)||(n=0,r=1);let a=r-n||1,o=id(e.width,e.height);for(let e=0;e<i.length;e++)o.data[e]=Math.min(1,Math.max(0,(i[e]-n)/a));return o}function dd(e,t=.5,n=!0){let{width:r,height:i}=e,a=new Float32Array(r*i);for(let n=0;n<r*i;n++)a[n]=e.data[n]>=t?1e9:0;if(n)for(let n=0;n<r;n++)a[n]=Math.min(a[n],+(e.data[n]>=t)),a[(i-1)*r+n]=Math.min(a[(i-1)*r+n],+(e.data[(i-1)*r+n]>=t));if(n)for(let n=0;n<i;n++)a[n*r]=Math.min(a[n*r],+(e.data[n*r]>=t)),a[n*r+r-1]=Math.min(a[n*r+r-1],+(e.data[n*r+r-1]>=t));let o=Math.SQRT2;for(let e=0;e<i;e++)for(let t=0;t<r;t++){let n=e*r+t,i=a[n];i&&(t>0&&(i=Math.min(i,a[n-1]+1)),e>0&&(i=Math.min(i,a[n-r]+1),t>0&&(i=Math.min(i,a[n-r-1]+o)),t<r-1&&(i=Math.min(i,a[n-r+1]+o))),a[n]=i)}for(let e=i-1;e>=0;e--)for(let t=r-1;t>=0;t--){let n=e*r+t,s=a[n];s&&(t<r-1&&(s=Math.min(s,a[n+1]+1)),e<i-1&&(s=Math.min(s,a[n+r]+1),t<r-1&&(s=Math.min(s,a[n+r+1]+o)),t>0&&(s=Math.min(s,a[n+r-1]+o))),a[n]=s)}return{width:r,height:i,data:a}}function fd(e,t=.5){let{width:n,height:r}=e,i=new Int32Array(n*r).fill(-1),a=-1,o=0,s=0,c=[];for(let l=0;l<n*r;l++){if(i[l]!==-1||e.data[l]<t)continue;let u=0;for(c.push(l),i[l]=s;c.length;){let a=c.pop();u++;let o=a%n,l=a/n|0,d=[o>0?a-1:-1,o<n-1?a+1:-1,l>0?a-n:-1,l<r-1?a+n:-1];for(let n of d)n>=0&&i[n]===-1&&e.data[n]>=t&&(i[n]=s,c.push(n))}u>o&&(o=u,a=s),s++}let l=id(n,r);if(a<0)return l.data.fill(1),l;for(let e=0;e<n*r;e++)l.data[e]=+(i[e]===a);let u=new Uint8Array(n*r);for(let e=0;e<n;e++)c.push(e,(r-1)*n+e);for(let e=0;e<r;e++)c.push(e*n,e*n+n-1);for(;c.length;){let e=c.pop();if(u[e]||l.data[e])continue;u[e]=1;let t=e%n,i=e/n|0;t>0&&c.push(e-1),t<n-1&&c.push(e+1),i>0&&c.push(e-n),i<r-1&&c.push(e+n)}let d=Math.max(64,o*.015),f=new Uint8Array(n*r);for(let e=0;e<n*r;e++){if(u[e]||l.data[e]||f[e])continue;let t=[];for(c.push(e),f[e]=1;c.length;){let e=c.pop();t.push(e);let i=e%n,a=e/n|0;for(let t of[i>0?e-1:-1,i<n-1?e+1:-1,a>0?e-n:-1,a<r-1?e+n:-1])t>=0&&!f[t]&&!u[t]&&!l.data[t]&&(f[t]=1,c.push(t))}if(t.length<=d)for(let e of t)l.data[e]=1}return l}function pd(e,t=null){let n=document.createElement(`canvas`);n.width=e.width,n.height=e.height;let r=n.getContext(`2d`),i=r.createImageData(e.width,e.height);for(let n=0;n<e.data.length;n++){let r=Math.round(e.data[n]*255),a=t?t.data[n]:1;i.data[n*4]=i.data[n*4+1]=i.data[n*4+2]=r,i.data[n*4+3]=a>=.5?255:40}return r.putImageData(i,0,0),n.toDataURL()}function md(e,t=null,n=.6){let r=e.data,i=[];for(let e=0;e<r.length;e++)(!t||t.data[e]>=.5)&&i.push(r[e]);if(i.length<4)return ud(e);i.sort((e,t)=>e-t);let a=e=>i[Math.min(i.length-1,Math.max(0,Math.round(e*(i.length-1))))],o=a(.01),s=a(.99)-o||1,c=e=>{let t=0,n=i.length;for(;t<n;){let r=t+n>>1;i[r]<e?t=r+1:n=r}return t/i.length},l=id(e.width,e.height);for(let e=0;e<r.length;e++){let t=Math.min(1,Math.max(0,(r[e]-o)/s));l.data[e]=(1-n)*t+n*c(r[e])}return l}function hd(e,t){let n=od(e),r=Z(n,Math.max(1,t),2),i=id(n.width,n.height);for(let e=0;e<i.data.length;e++)i.data[e]=Math.max(-1,Math.min(1,(n.data[e]-r.data[e])*4));return i}function gd(e,t=.5){let{width:n,height:r}=e,i=[];for(let a=0;a<r;a++){let r=-1,o=-1;for(let i=0;i<n;i++)e.data[a*n+i]>=t&&(r<0&&(r=i),o=i);r>=0&&i.push([r,a],[o+1,a],[r,a+1],[o+1,a+1])}let a=id(n,r);if(i.length<3)return a;i.sort((e,t)=>e[0]-t[0]||e[1]-t[1]);let o=(e,t,n)=>(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]),s=[],c=[];for(let e of i){for(;s.length>=2&&o(s[s.length-2],s[s.length-1],e)<=0;)s.pop();s.push(e)}for(let e=i.length-1;e>=0;e--){let t=i[e];for(;c.length>=2&&o(c[c.length-2],c[c.length-1],t)<=0;)c.pop();c.push(t)}let l=s.slice(0,-1).concat(c.slice(0,-1)),u=(e,t,n)=>{let r=l[n],i=l[(n+1)%l.length],a=i[0]-r[0],o=i[1]-r[1],s=Math.hypot(a,o)||1;return((e-r[0])*o-(t-r[1])*a)/s},d=0,f=0;for(let e of l)d+=e[0],f+=e[1];d/=l.length,f/=l.length;let p=u(d,f,0)>=0?1:-1;for(let e=0;e<r;e++)for(let t=0;t<n;t++){let r=1/0;for(let n=0;n<l.length;n++)r=Math.min(r,p*u(t+.5,e+.5,n));a.data[e*n+t]=Math.min(1,Math.max(0,r+.5))}return a}function _d(e,t,n,r,i){let a=Float32Array.from(e),o=new Uint8Array(r*i),s=[];for(let e=0;e<r*i;e++)t[e]>=.5&&(o[e]=1,s.push(e));for(let e=0;e<s.length;e++){let t=s[e],c=t%r;for(let e of[c>0?t-1:-1,c<r-1?t+1:-1,t-r,t+r])e<0||e>=r*i||o[e]||n[e]<.5||(o[e]=1,a[e]=a[t],s.push(e))}return a}function vd(e,t,n=null){let{width:r,height:i}=e,a=r*i,o=Math.max(r,i);if(!n&&o>260){let n=240/o,a=Math.max(8,Math.round(r*n)),s=Math.max(8,Math.round(i*n)),c=vd(ad(e,a,s),ad(t,a,s));return c.radius<=0?{field:e,radius:c.radius,shift:0,bg:c.bg?ad(c.bg,r,i):null}:vd(e,t,{radius:Math.max(1,Math.round(c.radius/n)),shift:Math.round(c.shift/n),passes:c.passes,bg:ad(c.bg,r,i).data})}let s=e.data,c=Float32Array.from(t.data,e=>Math.min(1,Math.max(0,e))),l=Math.max(2,Math.round(o*.035)),u=Math.max(1,Math.round(o*.01)),d={width:r,height:i,data:Float32Array.from(c,e=>+(e>=.5))},f=dd({width:r,height:i,data:Float32Array.from(c,e=>e>=.5?0:1)},.5,!1).data,p=dd(d,.5).data,m=e=>{if(!e)return c;let t=new Float32Array(a);for(let n=0;n<a;n++){let r=c[n]>=.5?p[n]-.5:.5-f[n];t[n]=Math.min(1,Math.max(0,r+e+.5))}return t},h=n&&n.bg;if(!h){let t=id(r,i),n=id(r,i),d=0,p=0;for(let e=0;e<a;e++)c[e]<.5&&f[e]>2.5*l+u&&(t.data[e]=1,n.data[e]=s[e],d+=s[e],p++);if(p<a*.02)return{field:e,radius:-1,shift:0,bg:null};let m=d/p,g=Math.max(4*l,Math.round(o*.08)),_=1/o,v=e=>e%r*_,y=e=>(e/r|0)*_,b=e=>{let n=id(r,i);for(let r=0;r<a;r++)t.data[r]&&(n.data[r]=e(r));return Z(n,g,2).data},x=Z(t,g,2).data,S=b(v),C=b(y),w=b(e=>v(e)*v(e)),T=b(e=>v(e)*y(e)),E=b(e=>y(e)*y(e)),D=Z(n,g,2).data,O=b(e=>v(e)*s[e]),k=b(e=>y(e)*s[e]),A=e=>e[0][0]*(e[1][1]*e[2][2]-e[1][2]*e[2][1])-e[0][1]*(e[1][0]*e[2][2]-e[1][2]*e[2][0])+e[0][2]*(e[1][0]*e[2][1]-e[1][1]*e[2][0]);h=new Float32Array(a);for(let e=0;e<a;e++){let t=x[e];if(t<.02){h[e]=m;continue}let n=v(e),r=y(e),i=S[e]-n*t,a=C[e]-r*t,o=w[e]-2*n*S[e]+n*n*t,s=E[e]-2*r*C[e]+r*r*t,c=T[e]-n*C[e]-r*S[e]+n*r*t,l=D[e],u=O[e]-n*D[e],d=k[e]-r*D[e],f=A([[t,i,a],[i,o,c],[a,c,s]]),p=Math.abs(f)<1e-14*t*t*t?NaN:A([[l,i,a],[u,o,c],[d,c,s]])/f;h[e]=Number.isFinite(p)?p:l/t}}let g=1/0,_=-1/0;for(let e=0;e<a;e++)p[e]>l*2&&(g=Math.min(g,s[e]),_=Math.max(_,s[e]));if(!(_>g))for(let e=0;e<a;e++)c[e]>=.5&&(g=Math.min(g,s[e]),_=Math.max(_,s[e]));if(!(_>g))return{field:e,radius:0,shift:0,bg:{width:r,height:i,data:h}};let v=(_-g)*2,y=(e,t,n=2)=>{if(e<1)return s;let o=Z({width:r,height:i,data:Float32Array.from(h,(e,n)=>(1-t[n])*e)},e,n).data,c=Z({width:r,height:i,data:t},e,n).data,l=Float32Array.from(s);for(let e=0;e<a;e++){if(t[e]<.5||c[e]>.995)continue;let n=(s[e]-o[e])/Math.max(c[e],.2);n=Math.min(_+v,Math.max(g-(_-g)*.8,n));let r=Math.min(1,Math.max(0,(c[e]-.12)/.25));l[e]=r*n+(1-r)*Math.max(s[e],n)}return l},b=(e,t)=>t<0?_d(e,m(t),c,r,i):e;if(n)return{field:{width:r,height:i,data:b(y(n.radius,m(n.shift),n.passes),n.shift)},radius:n.radius,shift:n.shift,passes:n.passes,bg:{width:r,height:i,data:h}};let x=[];for(let e=0;e<a;e++)(c[e]<.5?f[e]>u+.5&&f[e]<=l*1.5+u:p[e]<=l*1.5+u)&&x.push(e);if(x.length<20)return{field:e,radius:0,shift:0,bg:{width:r,height:i,data:h}};let S=new Map,C=e=>(S.has(e)||S.set(e,m(e)),S.get(e)),w=new Map,T=(e,t,n)=>{let a=e+`,`+t+`,`+n;if(w.has(a))return w.get(a);let o=C(t),c=y(e,o,n),l=Float32Array.from(c,(e,t)=>o[t]*e+(1-o[t])*h[t]),u=e<1?l:Z({width:r,height:i,data:l},e,n).data,d=0;for(let e of x){let t=s[e]-u[e];d+=t*t}let f={err:d,radius:e,shift:t,passes:n,field:c};return w.set(a,f),f},E=[0,1,2,3,4,5,6,8,10,12,15,19,24,30,38].filter(e=>e<=l),D=T(0,0,2);for(let e=0;e<2;e++){let e=D;for(let e of E){let t=T(e,D.shift,D.passes);t.err<D.err*.995&&(D=t)}if(D.radius>=1){let e=D;for(let t of[1,2,3]){let n=Math.round(e.radius*Math.sqrt(e.passes/t));for(let r of[n-1,n,n+1])if(r>=1&&r<=l){let n=T(r,e.shift,t);n.err<D.err*.995&&(D=n)}}}{let e=D;for(let t=-u;t<=u;t++)for(let n=Math.max(1,e.radius-1);n<=Math.min(l,e.radius+2);n++){let r=T(n,t,e.passes);r.err<D.err*.995&&(D=r)}}if(D===e)break}let O=T(0,0,2).err;return D.radius<1||D.err>O*.3?{field:e,radius:0,shift:0,bg:{width:r,height:i,data:h}}:{field:{width:r,height:i,data:b(D.field,D.shift)},radius:D.radius,shift:D.shift,passes:D.passes,bg:{width:r,height:i,data:h}}}function yd(e,t,n){let{width:r,height:i}=e,a=r*i,o=e.data,s=t.data,c=n.data,l=new Uint8Array(a),u=0;for(let e=0;e<a;e++)o[e]>=.5&&(l[e]=1,u++);if(u<50)return e;let d=dd({width:r,height:i,data:Float32Array.from(l)},.5).data,f=[];for(let e=0;e<a;e++)l[e]&&d[e]>4&&f.push(s[e]-c[e]);if(f.length<50)return e;f.sort((e,t)=>e-t);let p=f[Math.floor(f.length*.5)];if(!(p>.05))return e;let m=Math.max(2,Math.round(Math.max(r,i)*.006)),h=e=>{let t=dd({width:r,height:i,data:e},.5,!1).data,n=Float32Array.from(t,e=>+(e>m)),a=dd({width:r,height:i,data:Float32Array.from(n,e=>1-e)},.5,!1).data;return Float32Array.from(a,(t,n)=>e[n]&&t<=m+.5?1:0)},g=(e,t)=>{let n=new Uint8Array(a),i=new Uint8Array(a),o=[];for(let s=0;s<a;s++){if(!e[s]||n[s])continue;let c=[];for(o.push(s),n[s]=1;o.length;){let t=o.pop();c.push(t);let i=t%r;for(let s of[i>0?t-1:-1,i<r-1?t+1:-1,t-r,t+r])s>=0&&s<a&&e[s]&&!n[s]&&(n[s]=1,o.push(s))}if(c.length>=t)for(let e of c)i[e]=1}return i},_=new Float32Array(a);for(let e=0;e<a;e++)l[e]&&s[e]-c[e]<p*.05&&(_[e]=1);let v=g(h(_),u*.01),y=gd({width:r,height:i,data:Float32Array.from(l)}).data,b=new Float32Array(a);for(let e=0;e<a;e++)!l[e]&&y[e]>=.5&&s[e]-c[e]>p*.6&&(b[e]=1);let x=g(h(b),u*.005),S=0,C=Float32Array.from(o);for(let e=0;e<a;e++)v[e]?(C[e]=0,S++):x[e]&&(C[e]=1,S++);return S?fd({width:r,height:i,data:C},.5):e}function bd(e,t=null){let{width:n,height:r,data:i}=e,a=[id(n,r),id(n,r),id(n,r)];for(let e=0;e<n*r;e++){let t=i[e*4+3]/255;for(let n=0;n<3;n++)a[n].data[e]=(i[e*4+n]*t+255*(1-t))/255}if(!t)return a;let o=dd(t,.5),s=Math.max(1.5,Math.min(n,r)*.006),c=id(n,r),l=0;for(let e=0;e<n*r;e++)o.data[e]>=s&&(c.data[e]=1,l++);if(l<n*r*.002)for(let e=0;e<n*r;e++)c.data[e]=+(t.data[e]>=.5);let u=[];for(let e=0;e<n*r;e++)c.data[e]||u.push(e);if(!u.length)return a;let d=a.map(e=>({...e,data:Float32Array.from(e.data)})),f=new Uint8Array(n*r);for(let e of[.008,.03,.12,.5]){let t=Math.max(1,Math.min(n,r)*e),i=Z(c,t,2),o=a.map(e=>{let i=id(n,r);for(let t=0;t<n*r;t++)i.data[t]=e.data[t]*c.data[t];return Z(i,t,2)}),s=0;for(let e of u)if(!f[e]){if(i.data[e]>.02){for(let t=0;t<3;t++)d[t].data[e]=o[t].data[e]/i.data[e];f[e]=1}else s++}if(!s)break}return d}function xd(e,t,n,r=1){if(!n||r<=0)return e;let i=e[0].width,a=e[0].height,o=Math.min(1,256/Math.max(i,a)),s=Math.max(8,Math.round(i*o)),c=Math.max(8,Math.round(a*o)),l=Math.max(0,.5/o-.5),u=e.map(e=>ad(l>=1?Z(e,l,1):e,s,c)),d=dd(ad(n,s,c),.5),f=new Uint8Array(s*c),p=0;for(let e=0;e<s*c;e++)d.data[e]>=1.5&&(f[e]=1,p++);if(p<100)return e;let m=.02,h=new Float32Array(s*c),g=new Float32Array(s*c*3),_=u.map(e=>Z(e,1,2));for(let e=0;e<s*c;e++){let t=u[0].data[e],n=u[1].data[e],r=u[2].data[e];h[e]=Math.log(.299*t+.587*n+.114*r+m);let i=_[0].data[e],a=_[1].data[e],o=_[2].data[e],s=i+a+o+3*m;g[e*3]=(i+m)/s,g[e*3+1]=(a+m)/s,g[e*3+2]=(o+m)/s}let v=null;if(t){let e=ad(Z(t,Math.max(1,Math.min(i,a)*.004),2),s,c),n=new Float32Array(s*c),r=new Float32Array(s*c),o=[];for(let t=1;t<c-1;t++)for(let i=1;i<s-1;i++){let a=t*s+i;f[a]&&(n[a]=(e.data[a+1]-e.data[a-1])/2,r[a]=(e.data[a+s]-e.data[a-s])/2,o.push(Math.hypot(n[a],r[a])))}o.sort((e,t)=>e-t);let l=1/Math.max(1e-9,o[Math.floor(o.length*.5)]||1e-9);v=new Float32Array(s*c*3);for(let e=0;e<s*c;e++){let t=-l*n[e],i=l*r[e],a=Math.hypot(t,i,1);v[e*3]=t/a,v[e*3+1]=i/a,v[e*3+2]=1/a}}let y=null;if(v){y=new Float32Array(s*c);let e=(e,t)=>Math.abs(v[e*3]-v[t*3])+Math.abs(v[e*3+1]-v[t*3+1])+Math.abs(v[e*3+2]-v[t*3+2]);for(let t=3;t<c-3;t++)for(let n=3;n<s-3;n++){let r=t*s+n;if(!f[r])continue;let i=0;for(let t=1;t<=3;t++)f[r-t]&&f[r+t]&&(i=Math.max(i,e(r-t,r+t))),f[r-t*s]&&f[r+t*s]&&(i=Math.max(i,e(r-t*s,r+t*s)));y[r]=i}}let b=(e,t)=>{let n=h[t]-h[e];return Math.abs(g[e*3]-g[t*3])+Math.abs(g[e*3+1]-g[t*3+1])+Math.abs(g[e*3+2]-g[t*3+2])>.03?n:Math.abs(n)<.05||y&&Math.max(y[e],y[t])>.12?0:n},x=new Float32Array(s*c),S=new Float32Array(s*c),C=new Uint8Array(s*c),w=new Uint8Array(s*c);for(let e=0;e<c;e++)for(let t=0;t<s;t++){let n=e*s+t;f[n]&&(t+1<s&&f[n+1]&&(C[n]=1,x[n]=b(n,n+1)),e+1<c&&f[n+s]&&(w[n]=1,S[n]=b(n,n+s)))}let T=0;for(let e=0;e<s*c;e++)f[e]&&(T+=h[e]);T/=p;let E=new Float32Array(s*c).fill(T),D=(e,t)=>{t.fill(0);for(let n=0;n<s*c;n++){if(C[n]){let r=e[n+1]-e[n];t[n]-=r,t[n+1]+=r}if(w[n]){let r=e[n+s]-e[n];t[n]-=r,t[n+s]+=r}}},O=new Float32Array(s*c);for(let e=0;e<s*c;e++)C[e]&&(O[e]-=x[e],O[e+1]+=x[e]),w[e]&&(O[e]-=S[e],O[e+s]+=S[e]);let k=new Float32Array(s*c),A=new Float32Array(s*c),j=new Float32Array(s*c);D(E,j);let M=0;for(let e=0;e<s*c;e++)k[e]=f[e]?O[e]-j[e]:0,A[e]=k[e],M+=k[e]*k[e];let N=M;for(let e=0;e<600&&M>N*1e-10;e++){D(A,j);let e=0;for(let t=0;t<s*c;t++)f[t]&&(e+=A[t]*j[t]);if(!(e>0))break;let t=M/e,n=0;for(let e=0;e<s*c;e++)f[e]&&(E[e]+=t*A[e],k[e]-=t*j[e],n+=k[e]*k[e]);let r=n/M;M=n;for(let e=0;e<s*c;e++)A[e]=f[e]?k[e]+r*A[e]:0}let P=[];for(let e=0;e<s*c;e++)f[e]&&P.push(h[e]-E[e]);P.sort((e,t)=>e-t);let F=P[Math.floor(P.length*.95)],ee=id(s,c);for(let e=0;e<s*c;e++)ee.data[e]=f[e]?Math.min(1,Math.exp((h[e]-E[e]-F)*r)):0;let te=ad({width:s,height:c,data:Sd(ee.data,{data:f},.5,s,c)},i,a);return e.map(e=>{let t=id(i,a);for(let n=0;n<i*a;n++)t.data[n]=Math.min(1,e.data[n]/Math.max(.2,te.data[n]));return t})}function Sd(e,t,n,r,i){let a=id(r,i),o=id(r,i);for(let s=0;s<r*i;s++)t.data[s]>=n&&(a.data[s]=1,o.data[s]=e[s]);let s=Math.max(2,Math.min(r,i)*.02),c=Z(a,s,2),l=Z(o,s,2),u=new Float32Array(r*i);for(let t=0;t<r*i;t++)u[t]=a.data[t]?e[t]:c.data[t]>.001?l.data[t]/c.data[t]:0;return u}function Cd(e,t,n){let r=e[0].width,i=e[0].height;return(a,o,s=[0,0,0])=>{let c=Math.min(r-1,Math.max(0,a/Math.max(1,t-1)*(r-1))),l=Math.min(i-1,Math.max(0,o/Math.max(1,n-1)*(i-1))),u=Math.floor(c),d=Math.floor(l),f=Math.min(r-1,u+1),p=Math.min(i-1,d+1),m=c-u,h=l-d;for(let t=0;t<3;t++){let n=e[t].data;s[t]=(n[d*r+u]*(1-m)+n[d*r+f]*m)*(1-h)+(n[p*r+u]*(1-m)+n[p*r+f]*m)*h}return s}}function wd(e,t,n,r){let i=e.length/3,a=new Float32Array(i*3),o=[0,0,0];for(let s=0;s<i;s++)t(e[s*3]/r,n-1-e[s*3+1]/r,o),a[s*3]=o[0],a[s*3+1]=o[1],a[s*3+2]=o[2];return a}var Td=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;function Ed(e,t,n){e=Td(e),t=Td(t),n=Td(n);let r=Math.cbrt(.4122214708*e+.5363325363*t+.0514459929*n),i=Math.cbrt(.2119034982*e+.6806995451*t+.1073969566*n),a=Math.cbrt(.0883024619*e+.2817188376*t+.6299787005*n);return[.2104542553*r+.793617785*i-.0040720468*a,1.9779984951*r-2.428592205*i+.4505937099*a,.0259040371*r+.7827717662*i-.808675766*a]}function Dd(e,t){let{vertices:n,triangles:r,colors:i}=e,a=r.length/3,o=new Float32Array(a*3),s=new Float32Array(a),c=new Float32Array(a*3);for(let e=0;e<a;e++){let t=r[e*3],a=r[e*3+1],l=r[e*3+2];for(let n=0;n<3;n++)c[e*3+n]=(i[t*3+n]+i[a*3+n]+i[l*3+n])/3;let u=Ed(c[e*3],c[e*3+1],c[e*3+2]);o.set(u,e*3);let d=n[a*3]-n[t*3],f=n[a*3+1]-n[t*3+1],p=n[a*3+2]-n[t*3+2],m=n[l*3]-n[t*3],h=n[l*3+1]-n[t*3+1],g=n[l*3+2]-n[t*3+2];s[e]=Math.hypot(f*g-p*h,p*m-d*g,d*h-f*m)/2}t=Math.max(1,Math.min(16,t));let l=.015,u=new Map;for(let e=0;e<a;e++){let t=Math.round(o[e*3]/l)+`,`+Math.round(o[e*3+1]/l)+`,`+Math.round(o[e*3+2]/l),n=u.get(t);n||u.set(t,n=[0,0,0,0]),n[0]+=o[e*3]*s[e],n[1]+=o[e*3+1]*s[e],n[2]+=o[e*3+2]*s[e],n[3]+=s[e]}let d=[...u.values()].filter(e=>e[3]>0).map(e=>[e[0]/e[3],e[1]/e[3],e[2]/e[3],e[3]]),f=d.reduce((e,t)=>e+t[3],0),p=(e,t)=>(e[0]-t[0])**2+(e[1]-t[1])**2+(e[2]-t[2])**2,m=[];{let e=d[0];for(let t of d)t[3]>e[3]&&(e=t);m.push(e.slice(0,3))}let h=d.map(e=>{let t=0;for(let n of d)p(e,n)<9e-4&&(t+=n[3]);return t/f});for(;m.length<t;){let e=-1,t=0;if(d.forEach((n,r)=>{if(h[r]<.01)return;let i=Math.min(...m.map(e=>p(n,e)))*Math.sqrt(h[r]);i>t&&(t=i,e=r)}),e<0)break;m.push(d[e].slice(0,3))}let g=()=>{let e=m.map(()=>[0,0,0,0]);for(let t=0;t<30;t++){for(let t of e)t.fill(0);for(let t of d){let n=0,r=1/0;for(let e=0;e<m.length;e++){let i=p(t,m[e]);i<r&&(r=i,n=e)}let i=e[n];i[0]+=t[0]*t[3],i[1]+=t[1]*t[3],i[2]+=t[2]*t[3],i[3]+=t[3]}for(let t=0;t<m.length;t++)e[t][3]>0&&(m[t]=[e[t][0]/e[t][3],e[t][1]/e[t][3],e[t][2]/e[t][3]])}return e.map(e=>e[3])};for(;;){let e=g(),t=-1,n=-1,r=.025*.025;for(let i=0;i<m.length;i++)for(let a=i+1;a<m.length;a++){let o=p(m[i],m[a]);(o<r||e[a]===0||e[i]===0)&&(r=Math.min(r,o),t=i,n=a)}if(t<0||m.length===1)break;m.splice(e[t]<e[n]?t:n,1)}let _=(e,t)=>(o[e*3]-t[0])**2+(o[e*3+1]-t[1])**2+(o[e*3+2]-t[2])**2,v=new Uint8Array(a);for(let e=0;e<3;e++){let t=m.map(()=>[0,0,0,0]),n=0;for(let e=0;e<a;e++){let r=0,i=1/0;for(let t=0;t<m.length;t++){let n=_(e,m[t]);n<i&&(i=n,r=t)}v[e]!==r&&n++,v[e]=r;let a=t[r];a[0]+=o[e*3]*s[e],a[1]+=o[e*3+1]*s[e],a[2]+=o[e*3+2]*s[e],a[3]+=s[e]}for(let e=0;e<m.length;e++)t[e][3]>0&&(m[e]=[t[e][0]/t[e][3],t[e][1]/t[e][3],t[e][2]/t[e][3]]);if(e>0&&n<a*.001)break}let y=m.map(()=>[0,0,0,0]);for(let e=0;e<a;e++){let t=y[v[e]];for(let n=0;n<3;n++)t[n]+=c[e*3+n]*s[e];t[3]+=s[e]}let b=y.map((e,t)=>t).filter(e=>y[e][3]>0).sort((e,t)=>y[t][3]-y[e][3]),x=new Uint8Array(m.length);b.forEach((e,t)=>x[e]=t);let S=b.map(e=>y[e].slice(0,3).map(t=>t/y[e][3])),C=new Uint8Array(a);for(let e=0;e<a;e++)C[e]=x[v[e]];return Od(r,C,S.length),{palette:S,triColor:C,areas:b.map(e=>y[e][3])}}function Od(e,t,n){let r=e.length/3,i=new Map,a=new Int32Array(r*3).fill(-1);for(let t=0;t<r;t++)for(let n=0;n<3;n++){let r=e[t*3+n],o=e[t*3+(n+1)%3],s=r<o?r*4294967296+o:o*4294967296+r,c=i.get(s);c===void 0?i.set(s,t*3+n):(a[t*3+n]=Math.floor(c/3),a[c]=t)}for(let e=0;e<2;e++)for(let e=0;e<r;e++){let r=[a[e*3],a[e*3+1],a[e*3+2]].filter(e=>e>=0);if(r.length<2||r.some(n=>t[n]===t[e]))continue;let i=new Map;for(let e of r)i.set(t[e],(i.get(t[e])||0)+1);let o=t[e],s=0;for(let[e,t]of i)t>s&&e<n&&(s=t,o=e);t[e]=o}}function kd(e,t){let n=Ed(t[0],t[1],t[2]),r=0,i=1/0;for(let t=0;t<e.length;t++){let a=e[t]._lab||(e[t]._lab=Ed(e[t][0],e[t][1],e[t][2])),o=(a[0]-n[0])**2+(a[1]-n[1])**2+(a[2]-n[2])**2;o<i&&(i=o,r=t)}return r}var Ad=e=>`#`+e.map(e=>Math.round(Math.max(0,Math.min(1,e))*255).toString(16).padStart(2,`0`)).join(``).toUpperCase();function jd([e,t,n]){let r=Math.max(e,t,n),i=Math.min(e,t,n),a=(r+i)/2,o=r-i;if(o<.08)return a>.85?`white`:a>.6?`light grey`:a>.3?`grey`:a>.12?`dark grey`:`black`;let s=r===e?(t-n)/o%6:r===t?(n-e)/o+2:(e-t)/o+4;s=(s*60+360)%360;let c=[[15,`red`],[40,`orange`],[65,`yellow`],[160,`green`],[195,`cyan`],[255,`blue`],[290,`purple`],[335,`pink`],[361,`red`]].find(([e])=>s<e)[1],l=o/(1-Math.abs(2*a-1)+1e-9);return(c===`orange`||c===`yellow`)&&l<.6?a>.72?`beige`:a>.5?`tan`:`brown`:(c===`orange`&&a<.4&&(c=`brown`),c===`yellow`&&a<.35&&(c=`olive`),(a>.75?`light `:a<.3?`dark `:``)+c)}var Md=class{constructor(e){this.container=e,this.renderer=new Du({antialias:!0,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio)),this.renderer.toneMapping=4,e.appendChild(this.renderer.domElement),this.scene=new Wn,this.scene.background=new J(987672),Fn.DEFAULT_UP.set(0,0,1),this.camera=new Bo(40,1,1,5e3),this.camera.up.set(0,0,1),this.controls=new Ru(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.scene.add(new Oo(0xdfe8ff,3155998,1.4));let t=new qo(0xffffff,2.2);t.position.set(-200,-300,500),this.scene.add(t);let n=new qo(9417983,.9);n.position.set(300,300,200),this.scene.add(n),this.backLight=new Wo(0xfff2d6,0,0,0),this.scene.add(this.backLight),this.plate=new In,this.scene.add(this.plate),this.mesh=null,this.mode=`solid`,this.color=new J(0xf2a33a),new ResizeObserver(()=>this.resize()).observe(e),this.resize();let r=()=>{this.controls.update(),this.renderer.render(this.scene,this.camera),requestAnimationFrame(r)};r()}resize(){let e=this.container.clientWidth,t=this.container.clientHeight;e&&t&&(this.renderer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix())}setBed([e,t]){this.bed=[e,t],this.plate.clear();let n=new gi(new Da(e,t),new za({color:1909550,roughness:.9,metalness:.1}));n.position.set(0,0,-.05),this.plate.add(n);let r=new ms(Math.max(e,t),Math.round(Math.max(e,t)/10),3884632,2765376);r.rotation.x=Math.PI/2,r.scale.set(e/Math.max(e,t),1,t/Math.max(e,t)),this.plate.add(r);let i=new sa(new Ea(new Da(e,t)),new Yi({color:5999871}));this.plate.add(i)}setModel(e,{flat:t=!1}={}){this.mesh&&(this.scene.remove(this.mesh),this.mesh.geometry.dispose());let n=e,r=(n.index?n.index.count:n.getAttribute(`position`).count)/3;t?(n=n.index?n.toNonIndexed():n.clone(),n.computeVertexNormals()):r<6e5?n=ed(n.index?n.toNonIndexed():n,Math.PI/2.4):n.computeVertexNormals(),n.computeBoundingBox(),this.flat=t;let i=new za({color:this.color,roughness:.55,metalness:.05,flatShading:t,vertexColors:!1});this.mesh=new gi(n,i),this.scene.add(this.mesh),this.applyMode()}clear(){this.mesh&&=(this.scene.remove(this.mesh),this.mesh.geometry.dispose(),null)}setMode(e){this.mode=e,this.applyMode()}applyMode(){if(!this.mesh)return;let e=this.mesh.geometry;this.mesh.material.isMeshBasicMaterial&&(this.mesh.material.dispose(),this.mesh.material=new za({color:this.color,roughness:.55,metalness:.05,flatShading:this.flat}));let t=this.mesh.material;if(this.backLight.intensity=0,this.scene.background.set(987672),t.transparent=!1,t.opacity=1,t.emissive?.set(0),this.mode===`overhang`){let n=e.getAttribute(`normal`),r=e.getAttribute(`position`),i=new Float32Array(n.count*3),a=e.boundingBox.min.z;for(let e=0;e<n.count;e++){let t=n.getZ(e)<-.64&&r.getZ(e)-a>.3;i.set(t?[.95,.2,.25]:[.75,.78,.82],e*3)}e.setAttribute(`color`,new Cr(i,3)),t.vertexColors=!0,t.color.set(0xffffff)}else if(this.mode===`lithophane`){let n=e.getAttribute(`position`),r=new Float32Array(n.count*3);for(let t=0;t<n.count;t++){let i=Math.exp(-.9*Math.max(0,n.getZ(t)-e.boundingBox.min.z));r.set([.08+.92*i,.06+.84*i,.04+.66*i],t*3)}e.setAttribute(`color`,new Cr(r,3)),t.dispose(),this.mesh.material=new ii({vertexColors:!0}),this.scene.background.set(329482);return}else if(this.mode===`color`&&e.getAttribute(`pcolor`)){let n=e.getAttribute(`pcolor`),r=n.array;if(this.palette){r=new Float32Array(n.array.length);let e=[0,0,0];for(let t=0;t<n.count;t++)e[0]=n.array[t*3],e[1]=n.array[t*3+1],e[2]=n.array[t*3+2],r.set(this.palette[kd(this.palette,e)],t*3)}let i=new Float32Array(r.length);for(let e=0;e<r.length;e++){let t=r[e];i[e]=t<=.04045?t/12.92:((t+.055)/1.055)**2.4}e.setAttribute(`color`,new Cr(i,3)),t.vertexColors=!0,t.color.set(0xffffff)}else t.vertexColors=!1,t.color.copy(this.color);t.needsUpdate=!0}frame(){if(!this.mesh)return;let e=new ar().setFromObject(this.mesh),t=e.getSize(new G),n=e.getCenter(new G),r=Math.max(t.x,t.y,t.z,20),i=this.bed?Math.max(...this.bed)*.6:r,a=Math.max(r*1.8,i*.9);this.controls.target.copy(n),this.camera.position.set(n.x-a*.35,n.y-a*.95,n.z+a*.75),this.camera.near=a/100,this.camera.far=a*20,this.camera.updateProjectionMatrix()}view(e){if(!this.mesh)return;let t=this.controls.target,n=this.camera.position.distanceTo(t),r=new G(...{top:[0,-.001,1],front:[0,-1,.15],iso:[-.35,-.95,.75],side:[1,0,.15]}[e]).normalize().multiplyScalar(n);this.camera.position.copy(t).add(r)}setPalette(e){this.palette=e,this.mode===`color`&&this.applyMode()}hasColors(){return!!this.mesh?.geometry.getAttribute(`pcolor`)}screenshot(){return this.renderer.render(this.scene,this.camera),this.renderer.domElement.toDataURL(`image/png`)}},Nd=[{id:`bambu-x1c`,brand:`Bambu Lab`,name:`X1 Carbon`,bed:[256,256,256],kinematics:`corexy`,extruder:`direct`,enclosed:!0,maxSpeed:500,accel:1e4,speedClass:200,maxFlow:32,maxBed:110,maxNozzle:300,firmware:`bambu`,orca:`Bambu Lab X1 Carbon 0.4 nozzle`,cura:{definition:`fdmprinter`,quality:`fdmprinter`}},{id:`bambu-x1e`,brand:`Bambu Lab`,name:`X1E`,bed:[256,256,256],kinematics:`corexy`,extruder:`direct`,enclosed:!0,maxSpeed:500,accel:1e4,speedClass:200,maxFlow:32,maxBed:120,maxNozzle:320,firmware:`bambu`,orca:`Bambu Lab X1E 0.4 nozzle`,cura:{definition:`fdmprinter`,quality:`fdmprinter`}},{id:`bambu-p1s`,brand:`Bambu Lab`,name:`P1S`,bed:[256,256,256],kinematics:`corexy`,extruder:`direct`,enclosed:!0,maxSpeed:500,accel:1e4,speedClass:200,maxFlow:32,maxBed:100,maxNozzle:300,firmware:`bambu`,orca:`Bambu Lab P1S 0.4 nozzle`,cura:{definition:`fdmprinter`,quality:`fdmprinter`}},{id:`bambu-p1p`,brand:`Bambu Lab`,name:`P1P`,bed:[256,256,256],kinematics:`corexy`,extruder:`direct`,enclosed:!1,maxSpeed:500,accel:1e4,speedClass:200,maxFlow:32,maxBed:100,maxNozzle:300,firmware:`bambu`,orca:`Bambu Lab P1P 0.4 nozzle`,cura:{definition:`fdmprinter`,quality:`fdmprinter`}},{id:`bambu-p2s`,brand:`Bambu Lab`,name:`P2S`,bed:[256,256,256],kinematics:`corexy`,extruder:`direct`,enclosed:!0,maxSpeed:600,accel:12e3,speedClass:200,maxFlow:40,maxBed:110,maxNozzle:300,firmware:`bambu`,orca:`Bambu Lab P2S 0.4 nozzle`,cura:{definition:`fdmprinter`,quality:`fdmprinter`}},{id:`bambu-a1`,brand:`Bambu Lab`,name:`A1`,bed:[256,256,256],kinematics:`bedslinger`,extruder:`direct`,enclosed:!1,maxSpeed:500,accel:1e4,speedClass:200,maxFlow:28,maxBed:100,maxNozzle:300,firmware:`bambu`,orca:`Bambu Lab A1 0.4 nozzle`,cura:{definition:`fdmprinter`,quality:`fdmprinter`}},{id:`bambu-a1mini`,brand:`Bambu Lab`,name:`A1 mini`,bed:[180,180,180],kinematics:`bedslinger`,extruder:`direct`,enclosed:!1,maxSpeed:500,accel:1e4,speedClass:200,maxFlow:28,maxBed:80,maxNozzle:300,firmware:`bambu`,orca:`Bambu Lab A1 mini 0.4 nozzle`,cura:{definition:`fdmprinter`,quality:`fdmprinter`}},{id:`bambu-h2d`,brand:`Bambu Lab`,name:`H2D (left nozzle)`,bed:[325,320,325],kinematics:`corexy`,extruder:`direct`,enclosed:!0,maxSpeed:600,accel:12e3,speedClass:200,maxFlow:40,maxBed:120,maxNozzle:350,firmware:`bambu`,orca:`Bambu Lab H2D 0.4 nozzle`,cura:{definition:`fdmprinter`,quality:`fdmprinter`}},{id:`prusa-core-one`,brand:`Prusa`,name:`CORE One`,bed:[250,220,270],kinematics:`corexy`,extruder:`direct`,enclosed:!0,maxSpeed:400,accel:8e3,speedClass:150,maxFlow:20,maxBed:115,maxNozzle:290,firmware:`prusa`,prusa:{model:`COREONE`,preset:`Prusa CORE One HF0.4 nozzle`},orca:`Prusa CORE One HF 0.4 nozzle`,cura:{definition:`fdmprinter`,quality:`fdmprinter`}},{id:`prusa-mk4s`,brand:`Prusa`,name:`MK4S`,bed:[250,210,220],kinematics:`bedslinger`,extruder:`direct`,enclosed:!1,maxSpeed:300,accel:4e3,speedClass:120,maxFlow:20,maxBed:120,maxNozzle:290,firmware:`prusa`,prusa:{model:`MK4S`,preset:`Original Prusa MK4S 0.4 nozzle`},orca:`Prusa MK4S 0.4 nozzle`,cura:{definition:`fdmprinter`,quality:`fdmprinter`}},{id:`prusa-mk4`,brand:`Prusa`,name:`MK4`,bed:[250,210,220],kinematics:`bedslinger`,extruder:`direct`,enclosed:!1,maxSpeed:250,accel:4e3,speedClass:110,maxFlow:15,maxBed:120,maxNozzle:290,firmware:`prusa`,prusa:{model:`MK4IS`,preset:`Original Prusa MK4 Input Shaper 0.4 nozzle`},orca:`Prusa MK4 0.4 nozzle`,cura:{definition:`fdmprinter`,quality:`fdmprinter`}},{id:`prusa-mk3s`,brand:`Prusa`,name:`MK3S / MK3S+`,bed:[250,210,210],kinematics:`bedslinger`,extruder:`direct`,enclosed:!1,maxSpeed:200,accel:1250,speedClass:45,maxFlow:11,maxBed:120,maxNozzle:290,firmware:`prusa`,prusa:{model:`MK3S`,preset:`Original Prusa i3 MK3S & MK3S+`},orca:`Prusa MK3S 0.4 nozzle`,cura:{definition:`prusa_i3`,quality:`fdmprinter`}},{id:`prusa-mini`,brand:`Prusa`,name:`MINI / MINI+`,bed:[180,180,180],kinematics:`bedslinger`,extruder:`bowden`,enclosed:!1,maxSpeed:180,accel:1250,speedClass:40,maxFlow:11,maxBed:100,maxNozzle:280,firmware:`prusa`,prusa:{model:`MINIIS`,preset:`Original Prusa MINI & MINI+ Input Shaper`},orca:`Prusa MINIIS 0.4 nozzle`,cura:{definition:`fdmprinter`,quality:`fdmprinter`}},{id:`prusa-xl`,brand:`Prusa`,name:`XL (single tool)`,bed:[360,360,360],kinematics:`corexy`,extruder:`direct`,enclosed:!1,maxSpeed:300,accel:4e3,speedClass:120,maxFlow:20,maxBed:120,maxNozzle:290,firmware:`prusa`,prusa:{model:`XLIS`,preset:`Original Prusa XL Input Shaper 0.4 nozzle`},orca:`Prusa XL 0.4 nozzle`,cura:{definition:`fdmprinter`,quality:`fdmprinter`}},{id:`creality-k1`,brand:`Creality`,name:`K1 / K1C`,bed:[220,220,250],kinematics:`corexy`,extruder:`direct`,enclosed:!0,maxSpeed:500,accel:1e4,speedClass:200,maxFlow:24,maxBed:100,maxNozzle:300,firmware:`klipper`,orca:`Creality K1 (0.4 nozzle)`,cura:{definition:`creality_k1`,quality:`creality_base`}},{id:`creality-k1max`,brand:`Creality`,name:`K1 Max`,bed:[300,300,300],kinematics:`corexy`,extruder:`direct`,enclosed:!0,maxSpeed:500,accel:1e4,speedClass:200,maxFlow:24,maxBed:100,maxNozzle:300,firmware:`klipper`,orca:`Creality K1 Max (0.4 nozzle)`,cura:{definition:`creality_k1max`,quality:`creality_base`}},{id:`creality-k2plus`,brand:`Creality`,name:`K2 Plus`,bed:[350,350,350],kinematics:`corexy`,extruder:`direct`,enclosed:!0,maxSpeed:600,accel:12e3,speedClass:200,maxFlow:32,maxBed:120,maxNozzle:350,firmware:`klipper`,orca:`Creality K2 Plus 0.4 nozzle`,cura:{definition:`fdmprinter`,quality:`fdmprinter`}},{id:`creality-ender3v3`,brand:`Creality`,name:`Ender-3 V3`,bed:[220,220,250],kinematics:`corexy`,extruder:`direct`,enclosed:!1,maxSpeed:600,accel:8e3,speedClass:180,maxFlow:24,maxBed:100,maxNozzle:300,firmware:`klipper`,orca:`Creality Ender-3 V3 0.4 nozzle`,cura:{definition:`fdmprinter`,quality:`fdmprinter`}},{id:`creality-ender3v3se`,brand:`Creality`,name:`Ender-3 V3 SE`,bed:[220,220,250],kinematics:`bedslinger`,extruder:`direct`,enclosed:!1,maxSpeed:250,accel:2500,speedClass:80,maxFlow:15,maxBed:100,maxNozzle:260,firmware:`marlin`,orca:`Creality Ender-3 V3 SE 0.4 nozzle`,cura:{definition:`creality_ender3v3se`,quality:`creality_base`}},{id:`creality-ender3v3ke`,brand:`Creality`,name:`Ender-3 V3 KE`,bed:[220,220,240],kinematics:`bedslinger`,extruder:`direct`,enclosed:!1,maxSpeed:500,accel:8e3,speedClass:150,maxFlow:20,maxBed:100,maxNozzle:300,firmware:`klipper`,orca:`Creality Ender-3 V3 KE 0.4 nozzle`,cura:{definition:`fdmprinter`,quality:`fdmprinter`}},{id:`creality-ender3s1`,brand:`Creality`,name:`Ender-3 S1 / S1 Pro`,bed:[220,220,270],kinematics:`bedslinger`,extruder:`direct`,enclosed:!1,maxSpeed:150,accel:1e3,speedClass:50,maxFlow:12,maxBed:100,maxNozzle:260,firmware:`marlin`,orca:`Creality Ender-3 S1 0.4 nozzle`,cura:{definition:`creality_ender3s1`,quality:`creality_base`}},{id:`creality-ender3v2`,brand:`Creality`,name:`Ender-3 V2 / Neo`,bed:[220,220,250],kinematics:`bedslinger`,extruder:`bowden`,enclosed:!1,maxSpeed:120,accel:500,speedClass:40,maxFlow:10,maxBed:100,maxNozzle:255,firmware:`marlin`,orca:`Creality Ender-3 V2 0.4 nozzle`,cura:{definition:`creality_ender3`,quality:`creality_base`}},{id:`creality-ender3`,brand:`Creality`,name:`Ender-3 / Ender-3 Pro`,bed:[220,220,250],kinematics:`bedslinger`,extruder:`bowden`,enclosed:!1,maxSpeed:100,accel:500,speedClass:40,maxFlow:10,maxBed:100,maxNozzle:255,firmware:`marlin`,orca:`Creality Ender-3 0.4 nozzle`,cura:{definition:`creality_ender3`,quality:`creality_base`}},{id:`creality-ender5s1`,brand:`Creality`,name:`Ender-5 S1`,bed:[220,220,280],kinematics:`corexy`,extruder:`direct`,enclosed:!1,maxSpeed:250,accel:2e3,speedClass:80,maxFlow:15,maxBed:110,maxNozzle:300,firmware:`marlin`,orca:`Creality Ender-5 S1 0.4 nozzle`,cura:{definition:`creality_ender5s1`,quality:`creality_base`}},{id:`creality-cr10`,brand:`Creality`,name:`CR-10 / CR-10 V3`,bed:[300,300,400],kinematics:`bedslinger`,extruder:`direct`,enclosed:!1,maxSpeed:100,accel:500,speedClass:40,maxFlow:10,maxBed:100,maxNozzle:260,firmware:`marlin`,orca:`Creality CR-10 V3 0.4 nozzle`,cura:{definition:`creality_cr10`,quality:`creality_base`}},{id:`elegoo-cc`,brand:`Elegoo`,name:`Centauri Carbon`,bed:[256,256,256],kinematics:`corexy`,extruder:`direct`,enclosed:!0,maxSpeed:500,accel:1e4,speedClass:200,maxFlow:28,maxBed:110,maxNozzle:320,firmware:`klipper`,orca:`Elegoo Centauri Carbon 0.4 nozzle`,cura:{definition:`fdmprinter`,quality:`fdmprinter`}},{id:`elegoo-n4pro`,brand:`Elegoo`,name:`Neptune 4 / 4 Pro`,bed:[225,225,265],kinematics:`bedslinger`,extruder:`direct`,enclosed:!1,maxSpeed:500,accel:5e3,speedClass:120,maxFlow:20,maxBed:100,maxNozzle:300,firmware:`klipper`,orca:`Elegoo Neptune 4 Pro (0.4 nozzle)`,cura:{definition:`elegoo_neptune_4pro`,quality:`elegoo_base`}},{id:`elegoo-n4max`,brand:`Elegoo`,name:`Neptune 4 Max`,bed:[420,420,480],kinematics:`bedslinger`,extruder:`direct`,enclosed:!1,maxSpeed:500,accel:3e3,speedClass:100,maxFlow:20,maxBed:100,maxNozzle:300,firmware:`klipper`,orca:`Elegoo Neptune 4 Max (0.4 nozzle)`,cura:{definition:`elegoo_neptune_4max`,quality:`elegoo_base`}},{id:`elegoo-n3pro`,brand:`Elegoo`,name:`Neptune 3 Pro`,bed:[225,225,280],kinematics:`bedslinger`,extruder:`direct`,enclosed:!1,maxSpeed:180,accel:1e3,speedClass:50,maxFlow:12,maxBed:100,maxNozzle:260,firmware:`marlin`,orca:`Elegoo Neptune 3 Pro (0.4 nozzle)`,cura:{definition:`elegoo_neptune_3pro`,quality:`elegoo_base`}},{id:`anycubic-kobra3`,brand:`Anycubic`,name:`Kobra 3 / 3 Combo`,bed:[250,250,260],kinematics:`bedslinger`,extruder:`direct`,enclosed:!1,maxSpeed:500,accel:8e3,speedClass:150,maxFlow:20,maxBed:110,maxNozzle:300,firmware:`klipper`,orca:`Anycubic Kobra 3 0.4 nozzle`,cura:{definition:`fdmprinter`,quality:`fdmprinter`}},{id:`anycubic-kobra2neo`,brand:`Anycubic`,name:`Kobra 2 / 2 Neo`,bed:[220,220,250],kinematics:`bedslinger`,extruder:`direct`,enclosed:!1,maxSpeed:250,accel:2500,speedClass:80,maxFlow:15,maxBed:100,maxNozzle:260,firmware:`marlin`,orca:`Anycubic Kobra 2 0.4 nozzle`,cura:{definition:`fdmprinter`,quality:`fdmprinter`}},{id:`anycubic-s1`,brand:`Anycubic`,name:`Kobra S1`,bed:[250,250,250],kinematics:`corexy`,extruder:`direct`,enclosed:!0,maxSpeed:600,accel:1e4,speedClass:200,maxFlow:28,maxBed:110,maxNozzle:320,firmware:`klipper`,orca:`Anycubic Kobra S1 0.4 nozzle`,cura:{definition:`fdmprinter`,quality:`fdmprinter`}},{id:`qidi-q1pro`,brand:`QIDI`,name:`Q1 Pro`,bed:[245,245,240],kinematics:`corexy`,extruder:`direct`,enclosed:!0,maxSpeed:600,accel:1e4,speedClass:200,maxFlow:28,maxBed:120,maxNozzle:350,firmware:`klipper`,orca:`Qidi Q1 Pro 0.4 nozzle`,cura:{definition:`fdmprinter`,quality:`fdmprinter`}},{id:`qidi-plus4`,brand:`QIDI`,name:`Plus4`,bed:[305,305,280],kinematics:`corexy`,extruder:`direct`,enclosed:!0,maxSpeed:600,accel:12e3,speedClass:200,maxFlow:32,maxBed:120,maxNozzle:370,firmware:`klipper`,orca:`Qidi X-Plus 4 0.4 nozzle`,cura:{definition:`fdmprinter`,quality:`fdmprinter`}},{id:`sovol-sv06`,brand:`Sovol`,name:`SV06 / SV06 Plus`,bed:[220,220,250],kinematics:`bedslinger`,extruder:`direct`,enclosed:!1,maxSpeed:180,accel:1500,speedClass:50,maxFlow:12,maxBed:100,maxNozzle:300,firmware:`marlin`,orca:`Sovol SV06 0.4 nozzle`,cura:{definition:`fdmprinter`,quality:`fdmprinter`}},{id:`sovol-sv08`,brand:`Sovol`,name:`SV08`,bed:[350,350,345],kinematics:`corexy`,extruder:`direct`,enclosed:!1,maxSpeed:500,accel:1e4,speedClass:180,maxFlow:28,maxBed:100,maxNozzle:300,firmware:`klipper`,orca:`Sovol SV08 0.4 nozzle`,cura:{definition:`fdmprinter`,quality:`fdmprinter`}},{id:`voron-24-350`,brand:`Voron`,name:`Voron 2.4 (350)`,bed:[350,350,340],kinematics:`corexy`,extruder:`direct`,enclosed:!0,maxSpeed:500,accel:8e3,speedClass:180,maxFlow:24,maxBed:120,maxNozzle:300,firmware:`klipper`,orca:`Voron 2.4 350 0.4 nozzle`,cura:{definition:`fdmprinter`,quality:`fdmprinter`}},{id:`ultimaker-s5`,brand:`UltiMaker`,name:`S5`,bed:[330,240,300],kinematics:`corexy`,extruder:`bowden`,enclosed:!1,maxSpeed:150,accel:3e3,speedClass:45,maxFlow:12,maxBed:140,maxNozzle:280,firmware:`ultimaker`,nozzleSize:.4,filamentDiameter:2.85,orca:null,cura:{definition:`ultimaker_s5`,quality:`ultimaker_s5`}},{id:`artillery-sw-x2`,brand:`Artillery`,name:`Sidewinder X2`,bed:[300,300,400],kinematics:`bedslinger`,extruder:`direct`,enclosed:!1,maxSpeed:150,accel:1e3,speedClass:50,maxFlow:12,maxBed:110,maxNozzle:260,firmware:`marlin`,orca:`Artillery Sidewinder X2 0.4 nozzle`,cura:{definition:`artillery_sidewinder_x2`,quality:`artillery_base`}},{id:`custom`,brand:`Other`,name:`Custom printer…`,bed:[220,220,250],kinematics:`bedslinger`,extruder:`direct`,enclosed:!1,maxSpeed:150,accel:1e3,speedClass:50,maxFlow:12,maxBed:100,maxNozzle:260,firmware:`marlin`,orca:null,cura:{definition:`fdmprinter`,quality:`fdmprinter`},custom:!0}],Pd=[.2,.4,.6,.8];function Fd(e){return Nd.find(t=>t.id===e)||Nd[0]}var Id=[{id:`PLA`,name:`PLA`,nozzle:210,nozzleFast:220,bed:60,fanMin:100,fanMax:100,density:1.24,speedFactor:1,flowCap:21,needsEnclosure:!1,retractScale:1,maxOverhangAngle:50,notes:`Easiest to print. Great for figurines, reliefs and lithophanes.`},{id:`PLA+`,name:`PLA+ / Tough PLA`,nozzle:220,nozzleFast:230,bed:60,fanMin:80,fanMax:100,density:1.24,speedFactor:.95,flowCap:18,needsEnclosure:!1,retractScale:1,maxOverhangAngle:50,notes:`Slightly tougher PLA. Prints like PLA, a bit hotter.`},{id:`PLA-Silk`,name:`Silk PLA`,nozzle:220,nozzleFast:225,bed:60,fanMin:100,fanMax:100,density:1.24,speedFactor:.6,flowCap:12,needsEnclosure:!1,retractScale:1,maxOverhangAngle:45,notes:`Shiny finish looks best printed slowly.`},{id:`PETG`,name:`PETG`,nozzle:240,nozzleFast:250,bed:75,fanMin:30,fanMax:50,density:1.27,speedFactor:.75,flowCap:14,needsEnclosure:!1,retractScale:1.2,maxOverhangAngle:45,notes:`Strong and heat resistant. Use glue stick or textured PEI to avoid it bonding too well.`},{id:`ABS`,name:`ABS`,nozzle:250,nozzleFast:260,bed:100,fanMin:0,fanMax:30,density:1.04,speedFactor:.85,flowCap:18,needsEnclosure:!0,retractScale:1,maxOverhangAngle:45,notes:`Needs an enclosure to avoid warping and cracking. Ventilate the room.`},{id:`ASA`,name:`ASA`,nozzle:255,nozzleFast:265,bed:100,fanMin:0,fanMax:30,density:1.07,speedFactor:.85,flowCap:18,needsEnclosure:!0,retractScale:1,maxOverhangAngle:45,notes:`UV-resistant ABS alternative. Needs an enclosure.`},{id:`TPU`,name:`TPU 95A (flexible)`,nozzle:225,nozzleFast:230,bed:45,fanMin:50,fanMax:80,density:1.21,speedFactor:.2,flowCap:3.6,needsEnclosure:!1,retractScale:.4,maxOverhangAngle:40,notes:`Print slowly. Bowden printers struggle with TPU.`},{id:`PA-CF`,name:`Nylon CF (PA-CF)`,nozzle:280,nozzleFast:290,bed:90,fanMin:0,fanMax:20,density:1.15,speedFactor:.6,flowCap:12,needsEnclosure:!0,retractScale:1,maxOverhangAngle:45,notes:`Needs a hardened steel nozzle, dry filament and an enclosure.`}];function Ld(e){return Id.find(t=>t.id===e)||Id[0]}var Rd=[{id:`bambu`,name:`Bambu Studio`,format:`bbl`,app:`BambuStudio-02.03.00.70`,howTo:`Open the .3mf in Bambu Studio (File → Open Project or drag & drop). Pick your printer and filament at the top left. The tuned settings are already attached to the object: right-click it → "Edit process settings" to see them.`},{id:`orca`,name:`OrcaSlicer`,format:`bbl`,app:`OrcaSlicer-02.03.01`,howTo:`Open the .3mf in OrcaSlicer. Pick your printer and filament. The tuned settings are attached to the object (look for the gear icon next to it in the object list).`},{id:`creality`,name:`Creality Print 5/6`,format:`bbl`,app:`OrcaSlicer-02.03.01`,howTo:`Creality Print 5 and newer are based on OrcaSlicer and read the same 3MF. Open the file, pick your printer, and the per-object settings come with it.`},{id:`elegoo`,name:`ElegooSlicer`,format:`bbl`,app:`OrcaSlicer-02.03.01`,howTo:`ElegooSlicer is based on OrcaSlicer. Open the .3mf, pick your printer, and the per-object settings come with it.`},{id:`anycubic`,name:`Anycubic Slicer Next`,format:`bbl`,app:`OrcaSlicer-02.03.01`,howTo:`Anycubic Slicer Next is based on Bambu Studio and Orca. Open the .3mf, pick your printer, and the per-object settings come with it.`},{id:`prusa`,name:`PrusaSlicer`,format:`prusa`,howTo:`Open the .3mf in PrusaSlicer (drag & drop). Pick your printer and filament in the right panel. The tuned settings are attached to the object: the wrench and gear icons under it in the object list.`},{id:`superslicer`,name:`SuperSlicer`,format:`prusa`,howTo:`SuperSlicer reads PrusaSlicer 3MF files. Open it, and the per-object settings appear under the object.`},{id:`cura`,name:`UltiMaker Cura`,format:`cura`,howTo:`Unzip. Open the .stl in Cura. Then go to Preferences → Configure Cura → Profiles → Import and choose the .curaprofile. If Cura says the profile is for a different machine, use the SETTINGS.txt values instead (search for each name in the Custom settings panel).`}];function zd(e){return Rd.find(t=>t.id===e)||Rd[0]}var Bd=[{id:`draft`,name:`Draft (fast)`,layerFactor:.7,speedFactor:1},{id:`standard`,name:`Standard`,layerFactor:.5,speedFactor:.9},{id:`fine`,name:`Fine detail`,layerFactor:.3,speedFactor:.75},{id:`ultra`,name:`Ultra detail`,layerFactor:.2,speedFactor:.6}],Vd=[{id:`decorative`,name:`Decorative / display`},{id:`functional`,name:`Functional part`},{id:`strong`,name:`Maximum strength`}],Hd=(e,t)=>Math.round(e/t)*t,Ud=(e,t,n)=>Math.min(n,Math.max(t,e));function Wd({printer:e,material:t,nozzle:n,quality:r,purpose:i,style:a,analysis:o}){let s=Bd.find(e=>e.id===r)||Bd[1],c=[],l=[],u=Ud(n*s.layerFactor,n*.2,n*.75);n===.4&&(u={draft:.28,standard:.2,fine:.12,ultra:.08}[s.id]),a===`lithophane`&&(u=Math.min(u,.12),c.push(`Lithophane: thin layers make smoother shading.`)),(a===`relief`||a===`figurine`||a===`object`)&&(u=Math.min(u,n===.4?.16:u)),(a===`voxel`||a===`lowpoly`)&&(u=Math.max(u,Math.min(.2,n*.5))),u=Hd(u,.01);let d=Hd(Ud(n*.5,.2,n*.75),.01),f=Hd(n*1.05,.01),p=2,m=15,h=`gyroid`;i===`functional`&&(p=3,m=25,h=`gyroid`),i===`strong`&&(p=5,m=40,h=`gyroid`),a===`lithophane`&&(p=10,m=100,h=`rectilinear`,c.push(`Lithophane: printed 100% solid so light passes through evenly.`)),(a===`figurine`||a===`lowpoly`||a===`object`||a===`box`||a===`ai3d`)&&(p=Math.max(p,3),m=Math.max(m,12)),(a===`silhouette`||a===`relief`)&&(p=Math.max(p,3));let g=i===`strong`?1.2:i===`functional`?1:.8,_=Math.max(4,Math.ceil(g/u)),v=Math.max(3,Math.ceil(g*.8/u));a===`lithophane`&&(_=0,v=0);let y=e.speedClass>=150,b=y?t.nozzleFast:t.nozzle;b=Math.min(b,e.maxNozzle);let x=Math.min(t.bed,e.maxBed);x<t.bed&&l.push(`${t.name} likes a ${t.bed}°C bed but this printer tops out at ${e.maxBed}°C. Use glue stick or a brim.`),t.needsEnclosure&&!e.enclosed&&l.push(`${t.name} warps without an enclosure. Expect issues on an open-frame printer, or switch to PLA/PETG.`),t.id===`TPU`&&e.extruder===`bowden`&&l.push(`TPU on a Bowden extruder is hard. Print very slowly (15 mm/s) and loosen the extruder tension.`),t.id===`PA-CF`&&c.push(`Carbon-fibre filament wears out brass nozzles. Use hardened steel.`);let S=e.speedClass,C=t.speedFactor*s.speedFactor,w=Math.min(e.maxFlow,t.flowCap)*(n>=.6?1.4:n<=.25?.4:1),T=w/(u*f),E=t=>Math.round(Ud(Math.min(t,T,e.maxSpeed),10,600)),D={outerWall:E(S*C),innerWall:E(S*1.5*C),infill:E(S*1.6*C),solidInfill:E(S*1.4*C),topSurface:E(S*.9*C),support:E(S*1.2*C),firstLayer:Math.round(Ud(S*.25,15,50)*(t.id===`TPU`?.6:1)),travel:Math.round(Math.min(e.maxSpeed,e.kinematics===`corexy`?500:e.speedClass>=150?400:150))};a===`lithophane`&&(D.outerWall=Math.min(D.outerWall,60),D.innerWall=Math.min(D.innerWall,80),D.solidInfill=Math.min(D.solidInfill,80)),T<S*1.5*C&&c.push(`Speeds capped at ~${Math.round(T)} mm/s by how fast the hotend can melt ${t.name} (${w.toFixed(0)} mm³/s).`);let O=e.accel,k=e.extruder===`bowden`?5:(e.firmware,.8);k=Hd(k*t.retractScale,.1);let A=e.extruder===`bowden`?40:t.id===`TPU`?20:35,j=t.fanMin,M=t.fanMax,N=!1;o&&(o.overhangArea>20&&o.overhangRatio>.005?(N=!0,c.push(`Supports ON: ${Math.round(o.overhangArea)} mm² of the surface overhangs more than ${t.maxOverhangAngle}°. Tree supports are easier to remove.`)):c.push(`Supports OFF: no significant overhangs detected.`)),(a===`box`||a===`object`||a===`figurine`||a===`lowpoly`||a===`relief`||a===`lithophane`||a===`silhouette`||a===`voxel`)&&o&&o.overhangRatio<.02&&(N=!1);let P=!1,F=0;if(o){let e=Math.max(o.contactArea,1);(o.size.z/Math.sqrt(e)>3||o.contactArea<80)&&(P=!0,F=5,c.push(`Brim ON: small contact area with the bed relative to the height.`))}(t.needsEnclosure||t.id===`PA-CF`)&&(P=!0,F=Math.max(F,6),c.push(`Brim ON: ${t.name} tends to warp at the corners.`)),a===`lithophane`&&(P=!0,F=Math.max(F,4));let ee=a===`silhouette`&&r!==`draft`,te=a===`imported`?`aligned`:`back`;if(o){let[t,n,r]=e.bed;(o.size.x>t||o.size.y>n||o.size.z>r)&&l.push(`Model (${o.size.x.toFixed(0)}×${o.size.y.toFixed(0)}×${o.size.z.toFixed(0)} mm) is bigger than the ${e.name} build volume (${t}×${n}×${r} mm). Scale it down or click "Fit to bed".`)}let ne=null;if(o){let e=Math.min(o.volume,o.area*(p*f*.5+.5*(_+v)*u*.5)),n=e+Math.max(0,o.volume-e)*(m/100)+(N?o.overhangArea*2:0),r=n/1e3*t.density,i=n/(Math.PI*1.75*1.75/4)/1e3,a=Math.min(w*.55,(D.outerWall+D.infill)/2*u*f*.6);ne={grams:r,meters:i,minutes:n/Math.max(.5,a)/60+o.size.z/u*(y?.03:.05)+3}}return{layer:u,firstLayer:d,lineWidth:f,nozzle:n,walls:p,topLayers:_,bottomLayers:v,infill:m,pattern:h,nozzleTemp:b,nozzleTempFirst:Math.min(e.maxNozzle,b+5),bedTemp:x,bedTempFirst:Math.min(e.maxBed,x+5),fanMin:j,fanMax:M,speeds:D,accel:O,retract:k,retractSpeed:A,supports:N,supportStyle:`tree`,supportAngle:90-t.maxOverhangAngle,brim:P,brimWidth:F,ironing:ee,seam:te,material:t.id,filamentDiameter:e.filamentDiameter||1.75,notes:c,warnings:l,estimate:ne}}function Gd(e){return[[`Layer height`,`${e.layer} mm (first layer ${e.firstLayer} mm)`],[`Line width`,`${e.lineWidth} mm on a ${e.nozzle} mm nozzle`],[`Walls`,`${e.walls}`],[`Top / bottom layers`,`${e.topLayers} / ${e.bottomLayers}`],[`Infill`,`${e.infill}% ${e.pattern}`],[`Nozzle temp`,`${e.nozzleTemp}°C (first layer ${e.nozzleTempFirst}°C)`],[`Bed temp`,`${e.bedTemp}°C (first layer ${e.bedTempFirst}°C)`],[`Part cooling fan`,`${e.fanMin}–${e.fanMax}%`],[`Outer / inner wall speed`,`${e.speeds.outerWall} / ${e.speeds.innerWall} mm/s`],[`Infill speed`,`${e.speeds.infill} mm/s`],[`First layer speed`,`${e.speeds.firstLayer} mm/s`],[`Travel speed`,`${e.speeds.travel} mm/s`],[`Retraction`,`${e.retract} mm @ ${e.retractSpeed} mm/s`],[`Supports`,e.supports?`Yes (${e.supportStyle})`:`No`],[`Brim`,e.brim?`${e.brimWidth} mm`:`No`],[`Ironing`,e.ironing?`Top surfaces`:`No`],[`Seam`,e.seam]]}var Kd=[{id:`object`,name:`3D object`,icon:`📦`,desc:`Cuts out the subject and builds a solid straight from the AI depth, keeping flat faces and sharp edges. Best for boxes, products, toys and buildings.`,needsDepth:!0,needsMask:!0,params:[{key:`width`,label:`Width (mm)`,min:20,max:250,step:1,value:80},{key:`depthPct`,label:`Depth (% of width)`,min:5,max:120,step:5,value:50},{key:`base`,label:`Back plate thickness (mm)`,min:.8,max:10,step:.2,value:2},{key:`equalize`,label:`Spread depth over subject`,min:0,max:1,step:.05,value:0},{key:`texture`,label:`Surface texture from photo (mm)`,min:0,max:2,step:.1,value:.4},{key:`resolution`,label:`Detail (grid)`,min:60,max:360,step:10,value:220},{key:`smoothing`,label:`Smoothing`,min:0,max:6,step:.5,value:2},{key:`mirror`,label:`Build the back too (full object, needs supports)`,type:`checkbox`,value:!1},{key:`backScale`,label:`Back thickness (when building the back)`,min:.2,max:2.5,step:.1,value:.7},{key:`roundBack`,label:`Back shape: copy of the front ↔ rounded`,min:0,max:1,step:.1,value:1},{key:`taper`,label:`Round off the edge where front meets back`,min:0,max:1,step:.05,value:.3},{key:`fillGaps`,label:`Close gaps and bites in the outline`,min:0,max:1,step:.05,value:0},{key:`roundFront`,label:`Round front (ball-like; the AI depth only adds detail)`,min:0,max:1,step:.05,value:0},{key:`shell`,label:`Smooth rounded shell (fills openings and deep holes)`,min:0,max:1,step:.05,value:0}]},{id:`box`,name:`Box / building`,icon:`🏠`,desc:`Finds the flat faces in the AI depth and rebuilds them as perfect planes, so edges come out straight and crisp. Best for boxes, packaging, furniture and buildings.`,needsDepth:!0,needsMask:!0,params:[{key:`width`,label:`Width (mm)`,min:20,max:250,step:1,value:80},{key:`depthPct`,label:`Depth (% of width)`,min:5,max:120,step:5,value:50},{key:`faces`,label:`Number of faces to find`,min:1,max:8,step:1,value:3},{key:`base`,label:`Back plate thickness (mm)`,min:.8,max:10,step:.2,value:2},{key:`texture`,label:`Surface texture from photo (mm)`,min:0,max:2,step:.1,value:0},{key:`resolution`,label:`Detail (grid)`,min:60,max:360,step:10,value:200},{key:`convex`,label:`Convex shape (box, crate, single block)`,type:`checkbox`,value:!0},{key:`solid3d`,label:`Rebuild as a real 3D box (when 2–3 sides are visible)`,type:`checkbox`,value:!0},{key:`straight`,label:`Straighten the outline`,type:`checkbox`,value:!0}]},{id:`relief`,name:`Relief plaque`,icon:`🖼️`,desc:`A raised 3D picture on a flat plate. Best for photos, landscapes and pets. Prints flat with no supports.`,needsDepth:!0,needsMask:!1,params:[{key:`width`,label:`Width (mm)`,min:30,max:300,step:1,value:120},{key:`height`,label:`Relief height (mm)`,min:1,max:30,step:.5,value:8},{key:`base`,label:`Base thickness (mm)`,min:.6,max:10,step:.2,value:2},{key:`resolution`,label:`Detail (grid)`,min:60,max:400,step:10,value:220},{key:`smoothing`,label:`Smoothing`,min:0,max:6,step:.5,value:1},{key:`contrast`,label:`Depth contrast`,min:.4,max:2.5,step:.1,value:1},{key:`equalize`,label:`Spread depth evenly`,min:0,max:1,step:.05,value:.6},{key:`texture`,label:`Surface texture from photo (mm)`,min:0,max:2,step:.1,value:.4},{key:`subjectOnly`,label:`Flatten background`,type:`checkbox`,value:!1},{key:`invert`,label:`Invert (engrave)`,type:`checkbox`,value:!1}]},{id:`figurine`,name:`3D figurine`,icon:`🧸`,desc:`Cuts out the subject and builds a rounded 3D shape from the AI depth. Great for characters, pets and objects.`,needsDepth:!0,needsMask:!0,params:[{key:`width`,label:`Width (mm)`,min:20,max:250,step:1,value:80},{key:`thickness`,label:`Thickness (mm)`,min:3,max:80,step:1,value:22},{key:`detail`,label:`Depth detail vs. puffiness`,min:0,max:1,step:.05,value:.6},{key:`resolution`,label:`Detail (grid)`,min:60,max:360,step:10,value:180},{key:`smoothing`,label:`Smoothing`,min:0,max:6,step:.5,value:1.5},{key:`flatBack`,label:`Flat back (prints with no supports)`,type:`checkbox`,value:!0}]},{id:`lowpoly`,name:`Low-poly`,icon:`💎`,desc:`A faceted, gem-like version of the figurine. Looks stylised and prints fast.`,needsDepth:!0,needsMask:!0,params:[{key:`width`,label:`Width (mm)`,min:20,max:250,step:1,value:80},{key:`thickness`,label:`Thickness (mm)`,min:3,max:80,step:1,value:20},{key:`detail`,label:`Depth detail vs. puffiness`,min:0,max:1,step:.05,value:.5},{key:`resolution`,label:`Facets`,min:16,max:80,step:2,value:36},{key:`flatBack`,label:`Flat back (prints with no supports)`,type:`checkbox`,value:!0}]},{id:`lithophane`,name:`Lithophane`,icon:`💡`,desc:`A thin panel that shows the photo when light shines through it. Print it in white PLA.`,needsDepth:!1,needsMask:!1,params:[{key:`width`,label:`Width (mm)`,min:40,max:250,step:1,value:100},{key:`minThick`,label:`Thinnest (mm)`,min:.4,max:2,step:.1,value:.8},{key:`maxThick`,label:`Thickest (mm)`,min:1.5,max:6,step:.1,value:3},{key:`frame`,label:`Frame width (mm)`,min:0,max:10,step:.5,value:3},{key:`resolution`,label:`Detail (grid)`,min:100,max:600,step:10,value:400},{key:`gamma`,label:`Gamma`,min:.5,max:2,step:.05,value:1},{key:`invert`,label:`Invert`,type:`checkbox`,value:!1}]},{id:`silhouette`,name:`Cut-out sign`,icon:`✂️`,desc:`A flat cut-out of the subject with optional raised detail. Good for logos, signs and keychains.`,needsDepth:!0,needsMask:!0,params:[{key:`width`,label:`Width (mm)`,min:15,max:250,step:1,value:70},{key:`thickness`,label:`Base thickness (mm)`,min:1,max:20,step:.5,value:4},{key:`detail`,label:`Raised detail (mm)`,min:0,max:10,step:.25,value:1.5},{key:`resolution`,label:`Detail (grid)`,min:60,max:400,step:10,value:220},{key:`smoothing`,label:`Smoothing`,min:0,max:6,step:.5,value:1},{key:`useLuminance`,label:`Use image brightness for detail (logos)`,type:`checkbox`,value:!1}]},{id:`voxel`,name:`Voxel / blocky`,icon:`🧱`,desc:`A blocky, pixel-art style model built from stacked cubes.`,needsDepth:!0,needsMask:!0,params:[{key:`width`,label:`Width (mm)`,min:20,max:250,step:1,value:80},{key:`block`,label:`Block size (mm)`,min:1,max:10,step:.5,value:3},{key:`height`,label:`Max height (mm)`,min:2,max:60,step:1,value:15},{key:`levels`,label:`Height steps`,min:2,max:16,step:1,value:6},{key:`base`,label:`Min height (mm)`,min:.6,max:10,step:.2,value:2}]}];for(let e of Kd)e.id!==`lithophane`&&e.params.push({key:`evenLight`,label:`Colours: remove shadows and shading of the photo`,type:`checkbox`,value:!0});function qd(e){let t=Kd.find(t=>t.id===e);return Object.fromEntries(t.params.map(e=>[e.key,e.value]))}function Jd(e,t,n=4){let{width:r,height:i}=t,a=r,o=i,s=-1,c=-1;for(let e=0;e<i;e++)for(let n=0;n<r;n++)t.data[e*r+n]>=.5&&(n<a&&(a=n),n>s&&(s=n),e<o&&(o=e),e>c&&(c=e));if(s<0)return{fields:e,mask:t};a=Math.max(0,a-n),o=Math.max(0,o-n),s=Math.min(r-1,s+n),c=Math.min(i-1,c+n);let l=s-a+1,u=c-o+1,d=e=>{let t=id(l,u);for(let n=0;n<u;n++)for(let r=0;r<l;r++)t.data[n*l+r]=e.data[(n+o)*e.width+(r+a)];return t},f={};for(let t of Object.keys(e))f[t]=e[t]?d(e[t]):null;return{fields:f,mask:d(t)}}function Yd(e,t,n){n=Math.max(4,Math.round(n));let r=Math.max(4,Math.round(n*t/e));return{cols:n,rows:r}}function Xd({cols:e,rows:t,cell:n,top:r,bottom:i,inside:a,edgeField:o=null}){let s=[],c=[],l=new Int32Array(e*t).fill(-1),u=[],d=new Int32Array(e*t).fill(-1),f=null,p=null;if(o){f=new Float32Array(e*t),p=new Float32Array(e*t);let n=o,r=(r,i)=>n[Math.min(t-1,Math.max(0,i))*e+Math.min(e-1,Math.max(0,r))];for(let i=0;i<t;i++)for(let o=0;o<e;o++){let s=i*e+o;if(!a[s])continue;let c=!1;for(let n=-1;n<=1&&!c;n++)for(let r=-1;r<=1;r++){let s=o+r,l=i+n;if(s<0||l<0||s>=e||l>=t||!a[l*e+s]){c=!0;break}}if(!c||o===0||i===0||o===e-1||i===t-1)continue;let l=(r(o+1,i)-r(o-1,i))/2,u=(r(o,i+1)-r(o,i-1))/2,d=l*l+u*u;if(d<1e-6)continue;let m=Math.max(-.45,Math.min(.45,(.5-n[s])/d));f[s]=l*m,p[s]=u*m;let h=Math.hypot(f[s],p[s]);h>.45&&(f[s]*=.45/h,p[s]*=.45/h)}}let m=(t,r)=>(t+(f?f[r*e+t]:0))*n,h=(r,i)=>(t-1-r-(p?p[r*e+i]:0))*n,g=(t,n)=>{let i=n*e+t;return l[i]<0&&(l[i]=s.length/3,s.push(m(t,n),h(n,t),r[i])),l[i]},_=(t,n)=>{let r=n*e+t;return d[r]<0&&(d[r]=s.length/3,s.push(m(t,n),h(n,t),i[r]),u.push(d[r])),d[r]},v=new Uint8Array((e-1)*(t-1));for(let n=0;n<t-1;n++)for(let t=0;t<e-1;t++){let r=n*e+t;a[r]&&a[r+1]&&a[r+e]&&a[r+e+1]&&(v[n*(e-1)+t]=1)}let y=(n,r)=>n>=0&&r>=0&&n<e-1&&r<t-1&&v[r*(e-1)+n]===1,b=(t,n,a,o)=>{let l=n*e+t,d=o*e+a,f=s.length/3;s.push(m(t,n),h(n,t),i[l],m(a,o),h(o,a),i[d],m(a,o),h(o,a),r[d],m(t,n),h(n,t),r[l]),u.push(f,f+1,f+2,f+3),c.push(f,f+1,f+2,f,f+2,f+3)};for(let n=0;n<t-1;n++)for(let t=0;t<e-1;t++){if(!y(t,n))continue;let i=g(t,n),a=g(t+1,n),o=g(t+1,n+1),s=g(t,n+1),l=n*e+t,u=l+1,d=l+e+1,f=l+e;Math.abs(r[l]-r[d])<Math.abs(r[u]-r[f])?c.push(s,o,i,o,a,i):c.push(s,o,a,s,a,i);let p=_(t,n),m=_(t+1,n),h=_(t+1,n+1),v=_(t,n+1);c.push(v,m,h,v,p,m),y(t,n+1)||b(t,n+1,t+1,n+1),y(t+1,n)||b(t+1,n+1,t+1,n),y(t,n-1)||b(t+1,n,t,n),y(t-1,n)||b(t,n,t,n+1)}return{positions:new Float32Array(s),indices:new Uint32Array(c),hidden:new Uint32Array(u)}}function Zd({cols:e,rows:t,block:n,heights:r,colorAt:i=null}){let a=[],o=[],s=[],c=[.8,.8,.8],l=e=>{let t=a.length/3;for(let t of e)a.push(t[0],t[1],t[2]),s.push(c[0],c[1],c[2]);o.push(t,t+1,t+2,t,t+2,t+3)},u=(n,i)=>n<0||i<0||n>=e||i>=t?0:r[i*e+n];for(let r=0;r<t;r++)for(let a=0;a<e;a++){let e=u(a,r);if(e<=0)continue;i&&(c=i(a,r));let o=a*n,s=o+n,d=(t-r)*n,f=d-n;l([[o,f,e],[s,f,e],[s,d,e],[o,d,e]]),l([[o,f,0],[o,d,0],[s,d,0],[s,f,0]]);let p;(p=u(a,r+1))<e&&l([[o,f,p],[s,f,p],[s,f,e],[o,f,e]]),(p=u(a,r-1))<e&&l([[s,d,p],[o,d,p],[o,d,e],[s,d,e]]),(p=u(a+1,r))<e&&l([[s,f,p],[s,d,p],[s,d,e],[s,f,e]]),(p=u(a-1,r))<e&&l([[o,d,p],[o,f,p],[o,f,e],[o,d,e]])}return{positions:new Float32Array(a),indices:new Uint32Array(o),colors:i?new Float32Array(s):void 0}}function Qd(e,t){let n=e-.5;return Math.min(1,Math.max(0,.5+Math.sign(n)*(Math.abs(n)*2)**(1/t)/2))}function $d(e,t,n,r){let i=Float32Array.from(e),a=[[1,0],[0,1],[1,1],[1,-1]],o=new Int32Array(n+r),s=new Int32Array(n+r),c=new Int32Array(n+r);for(let e=0;e<6;e++){let e=Float32Array.from(i),l=0;for(let[u,d]of a)for(let a=0;a<r;a++)for(let f=0;f<n;f++){let p=f-u,m=a-d;if(p>=0&&m>=0&&p<n&&m<r)continue;let h=0,g=()=>{if(h>=3){let t=0;for(let e=0;e<h;e++){for(;t>=2;){let n=c[t-2],r=c[t-1];if((o[r]-o[n])*(i[s[e]]-i[s[n]])-(i[s[r]]-i[s[n]])*(o[e]-o[n])>=0)t--;else break}c[t++]=e}for(let n=0;n+1<t;n++){let t=c[n],r=c[n+1],a=i[s[t]],o=i[s[r]];for(let n=t+1;n<r;n++){let i=a+(o-a)*(n-t)/(r-t),c=s[n];i>e[c]&&(l=Math.max(l,i-e[c]),e[c]=i)}}}h=0};for(let e=f,i=a;e>=0&&i>=0&&e<n&&i<r;e+=u,i+=d){let r=i*n+e;t[r]>=.5?(o[h]=h,s[h]=r,h++):g()}g()}if(i=e,l<.001)break}return i}function ef(e,t,n){let r=t*n,i=new Uint8Array(r);for(let t=0;t<r;t++)i[t]=+(e[t]>=.5);let a=(e,t,n,r)=>{let i=r||new Float32Array(e*t),a=Math.min(400,Math.max(60,Math.round(Math.max(e,t)*1.5)));for(let r=0;r<a;r++)for(let r=0;r<t;r++)for(let a=0;a<e;a++){let o=r*e+a;if(!n[o]){i[o]=0;continue}let s=a>0?i[o-1]:0,c=a<e-1?i[o+1]:0,l=r>0?i[o-e]:0,u=r<t-1?i[o+e]:0;i[o]+=1.85*((s+c+l+u+1)/4-i[o])}return i},o;if(t>48&&n>48){let e=t>>1,s=n>>1,c=new Uint8Array(e*s);for(let r=0;r<s;r++)for(let a=0;a<e;a++)c[r*e+a]=i[2*r*t+2*a]&&i[Math.min(n-1,2*r+1)*t+Math.min(t-1,2*a+1)]?1:0;let l=a(e,s,c,null),u=new Float32Array(r);for(let r=0;r<n;r++)for(let n=0;n<t;n++)u[r*t+n]=4*l[Math.min(s-1,r>>1)*e+Math.min(e-1,n>>1)];o=a(t,n,i,u)}else o=a(t,n,i,null);{let e={width:t,height:n,data:o},a={width:t,height:n,data:Float32Array.from(i)},s=Z(e,1.5,2).data,c=Z(a,1.5,2).data;for(let e=0;e<r;e++)i[e]&&c[e]>.001&&(o[e]=s[e]/c[e])}let s=new Float32Array(r);for(let e=0;e<r;e++)s[e]=i[e]?Math.sqrt(2*Math.max(0,o[e])):0;return s}function tf(e,t,n,r,i,a,o=null){let s=n*r,c=Float32Array.from(e);if(a>.25){let i=new Float32Array(s),o=new Float32Array(s);for(let n=0;n<s;n++)o[n]=t[n],i[n]=t[n]?e[n]:0;let l=Z({width:n,height:r,data:i},a,2).data,u=Z({width:n,height:r,data:o},a,2).data;for(let t=0;t<s;t++)c[t]=u[t]>.001?l[t]/u[t]:e[t]}let l=dd({width:n,height:r,data:Float32Array.from(t)},.5).data,u=new Uint8Array(s),d=!1;for(let e=0;e<s;e++)t[e]&&l[e]>i&&(u[e]=1,d=!0);if(!d)return c;let f=Math.ceil(i*2.2),p=Float32Array.from(c);for(let e=0;e<s;e++){if(!t[e]||u[e])continue;let i=e%n,a=e/n|0,s=0,l=0,d=0,m=0,h=0,g=0,_=0,v=0,y=0;for(let e=-f;e<=f;e++){let t=a+e;if(!(t<0||t>=r))for(let r=-f;r<=f;r++){let a=i+r;if(a<0||a>=n)continue;let o=t*n+a;if(!u[o])continue;let f=1/(1+r*r+e*e);s+=f,l+=f*r,d+=f*e,m+=f*c[o],h+=f*r*r,g+=f*r*e,_+=f*e*e,v+=f*r*c[o],y+=f*e*c[o]}}if(s===0)continue;let b=[[h,g,l],[g,_,d],[l,d,s]],x=[v,y,m],S=e=>e[0][0]*(e[1][1]*e[2][2]-e[1][2]*e[2][1])-e[0][1]*(e[1][0]*e[2][2]-e[1][2]*e[2][0])+e[0][2]*(e[1][0]*e[2][1]-e[1][1]*e[2][0]),C=S(b);if(Math.abs(C)<1e-9){o??(p[e]=m/s);continue}let w=S(b.map((e,t)=>[e[0],e[1],x[t]]))/C,T=1/0,E=-1/0;for(let e=-f;e<=f;e+=2)for(let t=-f;t<=f;t+=2){let o=i+t,s=a+e;if(o<0||s<0||o>=n||s>=r)continue;let l=s*n+o;u[l]&&(T=Math.min(T,c[l]),E=Math.max(E,c[l]))}let D=(E-T)*1.2,O=Math.min(E+D,Math.max(T-D,w));p[e]=o==null?O:Math.min(c[e],O+o)}return c=p}function nf(e,t,n,r=20){let i=[],a=0,o=0;for(let n=0;n<t;n++)a+=e[2*n],o+=e[2*n+1];a/=t,o/=t;let s=0,c=-1;for(let n=0;n<t;n++){let t=(e[2*n]-a)**2+(e[2*n+1]-o)**2;t>c&&(c=t,s=n)}for(i.push([e[2*s],e[2*s+1]]);i.length<n;){let n=0,r=-1;for(let a=0;a<t;a+=3){let t=1/0;for(let n of i)t=Math.min(t,(e[2*a]-n[0])**2+(e[2*a+1]-n[1])**2);t>r&&(r=t,n=a)}i.push([e[2*n],e[2*n+1]])}let l=new Int32Array(t);for(let a=0;a<r;a++){let r=i.map(()=>[0,0,0]);for(let a=0;a<t;a++){let t=0,o=1/0;for(let r=0;r<n;r++){let n=(e[2*a]-i[r][0])**2+(e[2*a+1]-i[r][1])**2;n<o&&(o=n,t=r)}l[a]=t,r[t][0]+=e[2*a],r[t][1]+=e[2*a+1],r[t][2]++}for(let e=0;e<n;e++)r[e][2]&&(i[e]=[r[e][0]/r[e][2],r[e][1]/r[e][2]])}return l}function rf(e,t,n){let r=r=>{let i=0,a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0;for(let p=0;p<e.length;p++){if(r&&!r[p])continue;let m=e[p],h=t[p],g=n[p];i+=m*m,a+=m*h,o+=h*h,s+=m,c+=h,l++,u+=m*g,d+=h*g,f+=g}let p=[[i,a,s],[a,o,c],[s,c,l]],m=[u,d,f],h=e=>e[0][0]*(e[1][1]*e[2][2]-e[1][2]*e[2][1])-e[0][1]*(e[1][0]*e[2][2]-e[1][2]*e[2][0])+e[0][2]*(e[1][0]*e[2][1]-e[1][1]*e[2][0]),g=h(p);if(Math.abs(g)<1e-12)return[0,0,l?f/l:0];let _=e=>p.map((t,n)=>t.map((t,r)=>r===e?m[n]:t));return[h(_(0))/g,h(_(1))/g,h(_(2))/g]},i=r(null),a=n.map((n,r)=>Math.abs(n-(i[0]*e[r]+i[1]*t[r]+i[2]))),o=Array.from(a).sort((e,t)=>e-t),s=Math.max(1e-4,o[Math.floor(o.length*.7)]*2);return i=r(a.map(e=>e<=s))}function af(e,t,n,r,i,a){let o=new Float32Array(r.length),s=new Float32Array(r.length);for(let e=0;e<r.length;e++)s[e]=n[e],o[e]=n[e]?r[e]:0;let c=Z({width:e,height:t,data:o},2,2).data,l=Z({width:e,height:t,data:s},2,2).data,u=new Float32Array(r.length);for(let e=0;e<r.length;e++)u[e]=l[e]>.001?c[e]/l[e]:0;let d=dd({width:e,height:t,data:Float32Array.from(n)},.5).data,f=Math.max(3,Math.round(Math.min(e,t)*.07)),p=[],m=[];for(let r=2;r<t-2;r++)for(let t=2;t<e-2;t++){let i=r*e+t;!n[i]||d[i]<f||(p.push(i),m.push((u[i+1]-u[i-1])*e,(u[i+e]-u[i-e])*e))}if(p.length<20)return null;{let e=[...m.filter((e,t)=>t%2==0)].sort((e,t)=>e-t)[p.length>>1],t=[...m.filter((e,t)=>t%2==1)].sort((e,t)=>e-t)[p.length>>1],n=p.map((n,r)=>Math.hypot(m[2*r]-e,m[2*r+1]-t)),r=[...n].sort((e,t)=>e-t)[Math.floor(p.length*.9)],i=[],a=[];for(let e=0;e<p.length;e++)n[e]<=r&&(i.push(p[e]),a.push(m[2*e],m[2*e+1]));p.length=0,p.push(...i),m.length=0,m.push(...a)}let h=p.length,g=nf(Float32Array.from(m),h,Math.min(i,h)),_=[];for(let t=0;t<i;t++){let n=[],i=[],a=[];for(let o=0;o<h;o++)if(g[o]===t){let t=p[o];n.push(t%e/e),i.push(Math.floor(t/e)/e),a.push(r[t])}n.length<Math.max(12,h*.03)||_.push(rf(n,i,a))}let v=(t,n,r)=>t[0]*(n/e)+t[1]*(r/e)+t[2];if(a&&_.length>1){let t=0,n=1/0,i=-1/0;for(let e=0;e<h;e++){let t=r[p[e]];n=Math.min(n,t),i=Math.max(i,t)}t=i-n||1;let a=t*.06,o=_.map(t=>{let n=0;for(let i=0;i<h;i++){let o=p[i];v(t,o%e,Math.floor(o/e))<r[o]-a&&n++}return{pl:t,bad:n/h}}),s=o.filter(e=>e.bad<.12).map(e=>e.pl);_.length=0,_.push(...s.length?s:[o.sort((e,t)=>e.bad-t.bad)[0].pl])}if(!_.length)return null;let y=new Float32Array(e*t),b=new Int32Array(e*t).fill(-1);for(let i=0;i<t;i++)for(let t=0;t<e;t++){let o=i*e+t;if(n[o]){if(a){let e=1/0;for(let n of _)e=Math.min(e,v(n,t,i));y[o]=e}else{let e=0,n=1/0;for(let a=0;a<_.length;a++){let s=Math.abs(r[o]-v(_[a],t,i));s<n&&(n=s,e=a)}b[o]=e}}}if(!a){for(let n=0;n<2;n++){let n=Int32Array.from(b);for(let r=1;r<t-1;r++)for(let t=1;t<e-1;t++){let i=r*e+t;if(b[i]<0)continue;let a=new Map;for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let r=b[i+t*e+n];r>=0&&a.set(r,(a.get(r)||0)+1)}let o=b[i],s=0;for(let[e,t]of a)t>s&&(s=t,o=e);n[i]=o}b.set(n)}for(let t=0;t<y.length;t++)if(b[t]>=0){let n=t%e,r=Math.floor(t/e);y[t]=v(_[b[t]],n,r)}}let x=1/0,S=-1/0;for(let e=0;e<y.length;e++)n[e]&&(x=Math.min(x,y[e]),S=Math.max(S,y[e]));let C=S-x||1;for(let e=0;e<y.length;e++)y[e]=n[e]?(y[e]-x)/C:0;return{h:y,faces:_.length,planes:_,evalP:v}}function of(e,t){let n=e.width,r=e.height,i=n*r,a=e=>{let t=id(n,r);for(let n=0;n<i;n++)t.data[n]=e.data[n]>=.5?0:1;return t},o=(e,t)=>{let o=dd(a(e),.5,!1).data,s=id(n,r);for(let n=0;n<i;n++)s.data[n]=+(e.data[n]>=.5||o[n]<=t);return s},s=(e,t)=>{let a=dd(e,.5,!1).data,o=id(n,r);for(let e=0;e<i;e++)o.data[e]=+(a[e]>t);return o},c=0;for(let t=0;t<i;t++)c+=+(e.data[t]>=.5);let l=Math.sqrt(c),u=Math.max(1,l*.03),d=Math.max(1,l*.25*t),f=fd(o(s(e,u),u));f=s(o(f,d),d);let p=fd(o(s(e,u*.5),u*.5));for(let e=0;e<i;e++)p.data[e]>=.5&&(f.data[e]=1);return fd(f)}function sf(e){let{imageData:t}=e,n=t.width,r=t.height;if(!e.mask)return id(n,r,1);let i=ad(e.mask,n,r);if(e.depth){let t=e.depth,a=mf.get(t);if(a&&a.mask===e.mask&&a.W===n)i=a.fixedMask;else{let a=ad(e.depth,n,r),o=vd(a,i),s=i;if(o.bg){let e=yd(i,a,o.bg);e!==i&&(s=e,o=vd(a,e))}s=lf(s),mf.set(t,{mask:e.mask,W:n,ub:o,fixedMask:s}),i=s}}return cf(i)}function cf(e){let t=e.width,n=e.height,r=t*n,i=0;for(let t=0;t<r;t++)i+=+(e.data[t]>=.5);let a=Math.max(1,Math.sqrt(i)*.02),o=dd(e,.5,!1).data,s=id(t,n);for(let e=0;e<r;e++)s.data[e]=+(o[e]>a);let c=fd(s),l=id(t,n);for(let e=0;e<r;e++)l.data[e]=c.data[e]>=.5?0:1;let u=dd(l,.5,!1).data,d=id(t,n);for(let t=0;t<r;t++)d.data[t]=+(e.data[t]>=.5&&u[t]<=a+1.5);return fd(d)}function lf(e){let t=Z(e,Math.max(1,Math.round(Math.max(e.width,e.height)*+(globalThis.__PF_SMO??.004))),2),n=id(e.width,e.height);for(let e=0;e<n.data.length;e++)n.data[e]=+(t.data[e]>=.5);return n}function uf(e){if(!e)return!1;let t=df(e);if(!t||!ff(t))return!1;let n=0;for(let t of e.data)n+=+(t>=.5);let r=0;for(let e=0;e<t.length;e++){let n=t[e],i=t[(e+1)%t.length];r+=n[0]*i[1]-i[0]*n[1]}return n/(Math.abs(r)/2)>.95}function df(e){let{width:t,height:n,data:r}=e,i=[];for(let e=0;e<n;e++){let n=-1,a=-1;for(let i=0;i<t;i++)r[e*t+i]>=.5&&(n<0&&(n=i),a=i);n>=0&&i.push([n,e],[n,e+1],[a+1,e],[a+1,e+1])}if(i.length<3)return null;i.sort((e,t)=>e[0]-t[0]||e[1]-t[1]);let a=(e,t,n)=>(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]),o=[],s=[];for(let e of i){for(;o.length>=2&&a(o[o.length-2],o[o.length-1],e)<=0;)o.pop();o.push(e)}for(let e=i.length-1;e>=0;e--){let t=i[e];for(;s.length>=2&&a(s[s.length-2],s[s.length-1],t)<=0;)s.pop();s.push(t)}return o.pop(),s.pop(),o.concat(s)}function ff(e){if(!e||e.length<6)return null;let t=e.slice(),n=(e,t,n)=>Math.abs((t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]))/2,r=0;for(let e=0;e<t.length;e++){let n=t[e],i=t[(e+1)%t.length];r+=Math.hypot(i[0]-n[0],i[1]-n[1])}for(;t.length>6;){let e=0,r=1/0;for(let i=0;i<t.length;i++){let a=n(t[(i+t.length-1)%t.length],t[i],t[(i+1)%t.length]);a<r&&(r=a,e=i)}t.splice(e,1)}let i=t.map((e,n)=>{let r=t[(n+1)%6];return[r[0]-e[0],r[1]-e[1]]}),a=[];for(let e=0;e<3;e++){let t=i[e],n=i[e+3],o=Math.hypot(...t),s=Math.hypot(...n);if(o<r*.04||s<r*.04||-(t[0]*n[0]+t[1]*n[1])/(o*s)<.85||Math.min(o,s)/Math.max(o,s)<.7)return null;a.push([(t[0]-n[0])/2,-(t[1]-n[1])/2])}let o=a.map(([e,t])=>[e*e,t*t,e*t]),s=[[o[0][0],o[1][0],o[2][0]],[o[0][1],o[1][1],o[2][1]],[o[0][2],o[1][2],o[2][2]]],c=[1,1,0],l=e=>e[0][0]*(e[1][1]*e[2][2]-e[1][2]*e[2][1])-e[0][1]*(e[1][0]*e[2][2]-e[1][2]*e[2][0])+e[0][2]*(e[1][0]*e[2][1]-e[1][1]*e[2][0]),u=l(s);if(Math.abs(u)<1e-12)return null;let d=[0,1,2].map(e=>l(s.map((t,n)=>t.map((t,r)=>r===e?c[n]:t)))/u);if(d.some(e=>!(e>0)))return null;let f=d.map(e=>1/Math.sqrt(e));for(let e=0;e<3;e++)if(Math.hypot(...a[e])>f[e]*1.001)return null;return{dirs:a,len:f}}function pf(e,t,n,r,i,a,o=null,s=null){if(!e||e.length<2)return null;let c=Array(e.length).fill(0),l=0;for(let a=0;a<i;a++)for(let i=0;i<r;i++){if(!n[a*r+i])continue;l++;let o=0,s=1/0;for(let n=0;n<e.length;n++){let r=t(e[n],i,a);r<s&&(s=r,o=n)}c[o]++}let u=e.map((e,t)=>({pl:e,n:c[t]})).filter(e=>e.n>l*.04).sort((e,t)=>t.n-e.n).slice(0,3);if(u.length<2)return null;let d=0,f=0;for(let e=0;e<u.length;e++)for(let t=e+1;t<u.length;t++){let n=u[e].pl[0]*u[t].pl[0]+u[e].pl[1]*u[t].pl[1];d+=n,f+=n*n}if(!(f>0)||d>=0)return null;let p=Math.sqrt(-d/f),m=e=>{let t=Math.hypot(...e);return e.map(e=>e/t)},h=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],g=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],_=u.map(e=>m([-p*e.pl[0],p*e.pl[1],1]));for(let e=0;e<_.length;e++)for(let t=e+1;t<_.length;t++)if(Math.abs(h(_[e],_[t]))>.2)return null;let v=_[0],y=m(_[1].map((e,t)=>e-h(_[1],v)*v[t])),b=[v,y,m(g(v,y))],x=[[],[],[]];for(let e=0;e<i;e++)for(let i=0;i<r;i++){if(!n[e*r+i])continue;let a=1/0;for(let n of u)a=Math.min(a,t(n.pl,i,e));let o=[i/r,-e/r,p*a];for(let e=0;e<3;e++)x[e].push(h(o,b[e]))}let S=[0,0,0],C=[0,0,0],w=x.map((e,t)=>(e.sort((e,t)=>e-t),S[t]=e[Math.floor(e.length*.005)],C[t]=e[Math.floor(e.length*.995)],C[t]-S[t]));if(w.some(e=>!(e>0)))return null;let T=`depth`;if(u.length===3&&o){let e=ff(o);if(e){let t=new Set,n=[0,0,0];for(let r=0;r<3;r++){let i=-1,a=-1;for(let n=0;n<3;n++){if(t.has(n))continue;let o=b[r],s=e.dirs[n],c=Math.abs(o[0]*s[0]+o[1]*s[1])/(Math.hypot(o[0],o[1])*Math.hypot(s[0],s[1])+1e-9);c>a&&(a=c,i=n)}t.add(i),n[r]=e.len[i]}let r=Math.cbrt(w[0]*w[1]*w[2]/(n[0]*n[1]*n[2]));w=n.map(e=>e*r),T=`outline`}}let E=0;for(let e=1;e<3;e++)Math.abs(b[e][1])>Math.abs(b[E][1])&&(E=e);let D=[0,1,2].filter(e=>e!==E);Math.abs(b[D[1]][0])>Math.abs(b[D[0]][0])&&D.reverse();let O=a/Math.max(w[D[0]],w[D[1]]),k=w[D[0]]*O,A=w[D[1]]*O,j=w[E]*O,M={size:[k,A,j],faces:u.length,k:p,method:T};if(!s)return{positions:new Float32Array([[0,0,0],[k,0,0],[k,A,0],[0,A,0],[0,0,j],[k,0,j],[k,A,j],[0,A,j]].flat()),indices:new Uint32Array([[0,2,1],[0,3,2],[4,5,6],[4,6,7],[0,1,5],[0,5,4],[1,2,6],[1,6,5],[2,3,7],[2,7,6],[3,0,4],[3,4,7]].flat()),cuboid:M};let N=[D[0],D[1],E],P=[Math.sign(b[D[0]][0])||1,1,Math.sign(b[E][1])||1],F=N.map((e,t)=>b[e].map(e=>e*P[t]));h(g(F[0],F[1]),F[2])<0&&(P[1]=-1,F[1]=F[1].map(e=>-e));let ee=N.map((e,t)=>P[t]*(S[e]+C[e])/2),te=[k/O,A/O,j/O],ne=[0,0,0];{let e=0,t=[0,0,0];for(let a=0;a<i;a++)for(let i=0;i<r;i++)n[a*r+i]&&(s(i,a,t),ne[0]+=t[0],ne[1]+=t[1],ne[2]+=t[2],e++);for(let t=0;t<3;t++)ne[t]/=Math.max(1,e)}let re=[0,0,0],ie=(e,t)=>{let n=[0,0,0],i=[e[0]/O-te[0]/2,e[1]/O-te[1]/2,e[2]/O-te[2]/2];if(t){let[e,n]=t,r=F[e][2]*(n?1:-1);if(r<.05){if(-r>=.05)i[e]=-i[e];else return ne}}for(let e=0;e<3;e++)for(let t=0;t<3;t++)n[t]+=(ee[e]+i[e])*F[e][t];return s(n[0]*r,-n[1]*r,re).slice()},I=Math.max(k,A,j),ae=[k,A,j].map(e=>Math.max(1,Math.round(e/I*64))),oe=[k,A,j],L=[],se=[],ce=[],le=new Map,ue=(e,t)=>{let n=e[0]+`,`+e[1]+`,`+e[2],r=le.get(n);if(r===void 0){r=L.length/3,le.set(n,r);let i=e.map((e,t)=>e/ae[t]*oe[t]);L.push(i[0],i[1],i[2]),se.push(...ie(i,t))}return r};for(let e=0;e<3;e++)for(let t of[0,1]){let n=(e+1)%3,r=(e+2)%3;for(let i=0;i<ae[n];i++)for(let a=0;a<ae[r];a++){let o=(i,a)=>{let o=[0,0,0];return o[e]=t?ae[e]:0,o[n]=i,o[r]=a,ue(o,[e,t])},s=o(i,a),c=o(i+1,a),l=o(i+1,a+1),u=o(i,a+1);t?ce.push(s,c,l,s,l,u):ce.push(s,l,c,s,u,l)}}return{positions:new Float32Array(L),indices:new Uint32Array(ce),colors:new Float32Array(se),cuboid:M}}var mf=new WeakMap,hf=new WeakMap;function gf(e,t,n){let r={},i=_f(e,t,n,r);if(i.mask=r.mask,!i.colors&&r.colorMap){let{rgb:e,cols:t,rows:n,cell:a}=r.colorMap;if(i.colors=wd(i.positions,Cd(e,t,n),n,a),i.hidden&&i.hidden.length){let r=Math.min(e[0].width,e[0].height),o=o=>wd(i.positions,Cd(e.map(e=>Z(e,Math.max(2,r*o),2)),t,n),n,a),s=o(.03),c=o(.12),l=i.positions,u=i.indices,d=new Float32Array(l.length/3),f=new Float32Array(l.length/3);for(let e=0;e<u.length;e+=3){let t=u[e]*3,n=u[e+1]*3,r=u[e+2]*3,i=l[n]-l[t],a=l[n+1]-l[t+1],o=l[n+2]-l[t+2],s=l[r]-l[t],c=l[r+1]-l[t+1],p=l[r+2]-l[t+2],m=a*p-o*c,h=o*s-i*p,g=i*c-a*s,_=Math.hypot(m,h,g);for(let t of[u[e],u[e+1],u[e+2]])d[t]+=g,f[t]+=_}let p=new Uint8Array(l.length/3);for(let e of i.hidden)p[e]=1;for(let e=0;e<d.length;e++){let t=d[e]/Math.max(1e-9,f[e]),n=p[e]?0:Math.min(1,Math.max(0,(t-.45)/.35)),r=p[e]?0:Math.min(1,Math.max(0,(t-.2)/.3));for(let t=0;t<3;t++)i.colors[e*3+t]=n*i.colors[e*3+t]+(1-n)*(r*s[e*3+t]+(1-r)*c[e*3+t])}}}return i}function _f(e,t,n,r){let{imageData:i}=t,a=i.width,o=i.height,s=t.mask||id(a,o,1),c=t.mask?ad(t.mask,a,o):s,l=c,u=t.depth?ad(t.depth,a,o):null,d=.07,f=0;if(u&&t.mask){let e=t.depth,n=mf.get(e),r,i;if(n&&n.mask===t.mask&&n.W===a)({ub:r,fixedMask:i}=n);else{if(r=vd(u,c),i=c,r.bg){let e=yd(c,u,r.bg);e!==c&&(i=e,r=vd(u,e))}i=lf(i),mf.set(e,{mask:t.mask,W:a,ub:r,fixedMask:i})}c=i,u=r.field,r.radius>=0&&(d=0,f=r.radius>0?Math.ceil(r.radius*Math.sqrt(r.passes||2)*1.5)+Math.abs(r.shift||0):0)}r.mask=c;let p=c,m=e=>{let t=e?p:i,r=`${+!!e}${+!!n.evenLight}`,a=hf.get(t);if(a&&a.depth===u||(a={depth:u},hf.set(t,a)),!a[r]){let t=bd(i,e?p:null);n.evenLight&&u&&e&&(t=xd(t,u,p)),a[r]=t}return a[r]},h=e=>{let t=m(!0);return{...e,r:t[0],g:t[1],b:t[2]}},g=(e,t,n,i)=>{r.colorMap={rgb:[e.fields.r,e.fields.g,e.fields.b],cols:t,rows:n,cell:i}};switch(e){case`relief`:{let{cols:e,rows:t}=Yd(a,o,n.resolution),s=n.width/(e-1);r.colorMap={rgb:m(!1),cols:e,rows:t,cell:s};let l=u||od(i);l=Z(l,n.smoothing*(a/e),2);let d=n.subjectOnly?c:null;l=md(l,d,n.equalize??0);let f=ad(l,e,t),p=n.texture>0?ad(hd(i,Math.max(2,a/80)),e,t):null,h=n.subjectOnly?ad(c,e,t):null,g=new Float32Array(e*t),_=new Float32Array(e*t),v=new Uint8Array(e*t).fill(1);for(let e=0;e<g.length;e++){let t=Qd(f.data[e],n.contrast);n.invert&&(t=1-t);let r=1;h&&(r=Math.min(1,Math.max(0,h.data[e])),t*=r);let i=n.base+t*n.height;p&&(i+=p.data[e]*n.texture*.5*r*(n.invert?-1:1)),g[e]=Math.max(n.base*.5,i)}return Xd({cols:e,rows:t,cell:s,top:g,bottom:_,inside:v})}case`box`:{let e=n.convex,t=c;if(n.convex){let r=gd(c),i=0,a=0;for(let e=0;e<c.data.length;e++)i+=+(c.data[e]>=.5),a+=+(r.data[e]>=.5);a>0&&i/a<.93?e=!1:n.straight&&(t=r)}let r=Jd(h({depth:u,lum:od(i)}),t),a=r.mask,{cols:o,rows:s}=Yd(a.width,a.height,n.resolution),l=n.width/(o-1);g(r,o,s,l);let f=ad(Z(a,Math.max(.5,a.width/o*.5),1),o,s),p=new Uint8Array(o*s);for(let e=0;e<p.length;e++)p[e]=+(f.data[e]>=.5);let m=ad(r.fields.depth||r.fields.lum,o,s),_=af(o,s,p,d>0?tf(m.data,p,o,s,Math.max(2,Math.round(Math.min(o,s)*d)),0):m.data,n.faces,e);if(_&&e&&n.solid3d){let e=pf(_.planes,_.evalP,p,o,s,n.width,df(c),Cd([r.fields.r,r.fields.g,r.fields.b],o,s));if(e)return e}let v=_?_.h:md(m,f,0).data,y=null;if(n.texture>0){let e=r.fields.lum,t=Z(e,Math.max(2,e.width/80),2),n=id(e.width,e.height);for(let r=0;r<n.data.length;r++)n.data[r]=Math.max(-1,Math.min(1,(e.data[r]-t.data[r])*4));y=ad(n,o,s)}let b=n.width*n.depthPct/100,x=new Float32Array(o*s),S=new Float32Array(o*s);for(let e=0;e<x.length;e++)p[e]&&(x[e]=n.base+Math.max(0,v[e]*b+(y?y.data[e]*n.texture*.5:0)));return Xd({cols:o,rows:s,cell:l,top:x,bottom:S,inside:p,edgeField:f.data})}case`object`:{if(n.mirror&&(n.fillGaps??0)>0){let e=gd(c),t=id(a,o);for(let n=0;n<t.data.length;n++)t.data[n]=+(c.data[n]>=.5||l.data[n]>=.5&&e.data[n]>=.5);p=t,c=of(t,n.fillGaps),r.mask=c}let e=Jd(h({depth:u,lum:od(i)}),c),t=e.mask,{cols:s,rows:m}=Yd(t.width,t.height,n.resolution),_=n.width/(s-1);g(e,s,m,_);let v=ad(Z(t,Math.max(.5,t.width/s*.5),1),s,m),y=new Uint8Array(s*m);for(let e=0;e<y.length;e++)y[e]=+(v.data[e]>=.5);let b=ad(e.fields.depth||e.fields.lum,s,m),x;if(d>0){let e=Math.max(2,Math.round(Math.min(s,m)*d));x={width:s,height:m,data:tf(b.data,y,s,m,e,n.smoothing)}}else{let e=f>0?Math.max(1,Math.ceil(f*s/t.width)):0,r=1/0,i=-1/0;for(let e=0;e<y.length;e++)y[e]&&(r=Math.min(r,b.data[e]),i=Math.max(i,b.data[e]));x={width:s,height:m,data:tf(b.data,y,s,m,e,n.smoothing,e?(i-r)*.03:null)},e||(x.data=tf(b.data,y,s,m,0,n.smoothing))}let S=md(x,v,n.equalize),C=null;if(n.texture>0){let t=e.fields.lum,n=Z(t,Math.max(2,t.width/80),2),r=id(t.width,t.height);for(let e=0;e<r.data.length;e++)r.data[e]=Math.max(-1,Math.min(1,(t.data[e]-n.data[e])*4));C=ad(r,s,m)}let w=n.width*n.depthPct/100,T=new Float32Array(s*m),E=new Float32Array(s*m),D=new Uint8Array(s*m),O=n.mirror?n.shell??0:0,k=n.mirror?n.roundFront??0:0,A=n.mirror&&((n.roundBack??0)>0||k>0)?ef(v.data,s,m):null,j=A?n.roundBack??0:0,M=null;if(O>0){let e=new Float32Array(T.length);for(let t=0;t<e.length;t++)e[t]=v.data[t]>=.5?Math.max(0,S.data[t]*w+(C?C.data[t]*n.texture*.5:0)):0;M=$d(e,v.data,s,m)}let N=null,P=0;if(A)for(let e of A)e>P&&(P=e);if(k>0&&A){let e=M||(()=>{let e=new Float32Array(T.length);for(let t=0;t<e.length;t++)e[t]=v.data[t]>=.5?Math.max(0,S.data[t]*w):0;return e})(),t=Z({width:s,height:m,data:Float32Array.from(v.data,e=>+(e>=.5))},Math.max(2,Math.min(s,m)*.06),2).data,n=Z({width:s,height:m,data:e},Math.max(2,Math.min(s,m)*.06),2).data,r=0;for(let e of A)e>r&&(r=e);let i=.1*w;N=new Float32Array(T.length);for(let a=0;a<T.length;a++){if(v.data[a]<.5)continue;let o=Math.max(-i,Math.min(i,e[a]-n[a]/Math.max(.001,t[a]))),s=A[a]/Math.max(1e-6,r);N[a]=Math.max(0,.9*w*s+o*Math.min(1,s*3))}}let F=0;if(A&&(n.taper??0)>0){let e=0;for(let t of A)t>e&&(e=t);F=n.taper*e*_}for(let e=0;e<T.length;e++){if(v.data[e]<.5)continue;D[e]=1;let t=S.data[e]*w+(C?C.data[e]*n.texture*.5:0);if(t=Math.max(0,t),M&&M[e]>t&&(t+=O*(M[e]-t)),N){let n=Math.min(1,3*A[e]/Math.max(1e-6,P)),r=k+(1-k)*(1-n);t+=r*(N[e]-t)}if(T[e]=(N?n.base*(1-k):n.base)+t,E[e]=n.mirror?-(n.backScale??1)*((1-j)*t+(A?j*A[e]*_:0)):0,A&&F>0){let t=Math.min(1,A[e]*_/F),n=Math.sqrt(t*(2-t)),r=E[e]*.5;T[e]=r+(T[e]-r)*n}}if(n.mirror){let e=k>0?dd({width:s,height:m,data:Float32Array.from(D)},.5).data:null,t=Math.max(4,Math.round(Math.min(s,m)*.04));if(e){let n=new Float32Array(T.length),r=Float32Array.from(D);for(let e=0;e<T.length;e++)n[e]=D[e]?(T[e]+E[e])/2:0;let i=Math.max(3,Math.min(s,m)*.04),a=Z({width:s,height:m,data:n},i,2).data,o=Z({width:s,height:m,data:r},i,2).data;for(let n=0;n<T.length;n++){if(!D[n]||e[n]>t+1)continue;let r=Math.min(1,Math.max(0,(e[n]-1)/t)),i=r*(2-r),s=Math.min(T[n],Math.max(E[n],o[n]>.001?a[n]/o[n]:(T[n]+E[n])/2)),c=Math.max(.15,(T[n]-E[n])/2*i);T[n]=s+c,E[n]=s-c}{let t=Z({width:s,height:m,data:Float32Array.from(D)},2,2).data;for(let n of[T,E]){let r=new Float32Array(n.length);for(let e=0;e<n.length;e++)r[e]=D[e]?n[e]:0;let i=Z({width:s,height:m,data:r},2,2).data;for(let r=0;r<n.length;r++){if(!D[r]||e[r]>12||t[r]<.001)continue;let a=Math.min(1,Math.max(0,(12-e[r])/6));n[r]=n[r]+a*(i[r]/t[r]-n[r])}}}}let n=0;for(let e=0;e<E.length;e++)D[e]&&E[e]<n&&(n=E[e]);for(let e=0;e<E.length;e++)T[e]-=n,E[e]-=n}return Xd({cols:s,rows:m,cell:_,top:T,bottom:E,inside:D,edgeField:v.data})}case`lithophane`:{let{cols:e,rows:t}=Yd(a,o,n.resolution),r=n.width/(e-1),s=ad(Z(od(i),a/e*.5,1),e,t),c=Math.round(n.frame/r),l=new Float32Array(e*t),u=new Float32Array(e*t),d=new Uint8Array(e*t).fill(1),f=Math.max(n.maxThick,n.minThick+.2);for(let r=0;r<t;r++)for(let i=0;i<e;i++){let a=r*e+i,o=s.data[a]**+n.gamma;n.invert&&(o=1-o);let u=n.minThick+(1-o)*(f-n.minThick);c>0&&(i<c||r<c||i>=e-c||r>=t-c)&&(u=f+1),l[a]=u}return Xd({cols:e,rows:t,cell:r,top:l,bottom:u,inside:d})}case`figurine`:case`lowpoly`:{let t=Jd(h({depth:u,lum:od(i)}),c),r=t.mask,a=r.width,{cols:o,rows:s}=Yd(a,r.height,n.resolution),l=n.width/(o-1);g(t,o,s,l);let d=e===`lowpoly`?0:n.smoothing*(a/o),f=t.fields.depth||t.fields.lum;f=Z(f,d,2);let p=ad(Z(r,Math.max(.5,a/o*.5),1),o,s),m=md(ad(f,o,s),p,.5),_=ef(p.data,o,s),v=0;for(let e of _)e>v&&(v=e);let y=dd(p,.5),b=Math.max(2,v*.35),x=new Float32Array(o*s),S=new Float32Array(o*s),C=new Uint8Array(o*s),w=Math.min(1.2,n.thickness*.2),T=n.flatBack?1:.5;for(let e=0;e<x.length;e++){if(p.data[e]<.5)continue;C[e]=1;let t=_[e]/Math.max(1e-6,v),r=Math.min(1,y.data[e]/b),i=m.data[e]*Math.sqrt(r),a=Math.max(w,n.thickness*T*((1-n.detail)*t+n.detail*(.35*t+.65*i)));x[e]=a,S[e]=n.flatBack?0:-a*.85}let E=e===`figurine`?p.data:null;if(!n.flatBack){let e=0;for(let t=0;t<S.length;t++)C[t]&&S[t]<e&&(e=S[t]);for(let t=0;t<S.length;t++)x[t]-=e,S[t]-=e}return Xd({cols:o,rows:s,cell:l,top:x,bottom:S,inside:C,edgeField:E})}case`silhouette`:{let e=Jd(h({depth:u,lum:od(i)}),c),t=e.mask,{cols:r,rows:a}=Yd(t.width,t.height,n.resolution),o=n.width/(r-1);g(e,r,a,o);let s=ad(Z(t,Math.max(.5,t.width/r*.5),1),r,a),l=n.useLuminance||!e.fields.depth?(()=>{let t=e.fields.lum,n=id(t.width,t.height);for(let e=0;e<n.data.length;e++)n.data[e]=1-t.data[e];return n})():e.fields.depth;l=Z(l,n.smoothing*(t.width/r),2);let d=ud(ad(l,r,a),s),f=new Float32Array(r*a),p=new Float32Array(r*a),m=new Uint8Array(r*a);for(let e=0;e<f.length;e++)s.data[e]<.5||(m[e]=1,f[e]=n.thickness+d.data[e]*n.detail);return Xd({cols:r,rows:a,cell:o,top:f,bottom:p,inside:m,edgeField:s.data})}case`voxel`:{let e=Jd(h({depth:u,lum:od(i)}),c),t=e.mask,r=Math.max(4,Math.round(n.width/n.block)),a=Math.max(4,Math.round(r*t.height/t.width)),o=ad(Z(t,t.width/r/2,1),r,a),s=ud(ad(Z(e.fields.depth||e.fields.lum,t.width/r/2,1),r,a),o),l=new Float32Array(r*a),d=Math.max(1,n.levels-1);for(let e=0;e<l.length;e++){if(o.data[e]<.5)continue;let t=Math.round(s.data[e]*d)/d;l[e]=n.base+t*Math.max(0,n.height-n.base)}let f=Cd([e.fields.r,e.fields.g,e.fields.b],r,a);return Zd({cols:r,rows:a,block:n.block,heights:l,colorAt:(e,t)=>f(e,t)})}default:throw Error(`Unknown style `+e)}}function vf(e,t){let n=e.width,r=e.height,i=n,a=r,o=-1,s=-1;for(let e=0;e<r;e++)for(let r=0;r<n;r++)t.data[e*n+r]>=.5&&(r<i&&(i=r),r>o&&(o=r),e<a&&(a=e),e>s&&(s=e));if(o<0)throw Error(`No subject found in the photo (empty cut-out).`);let c=Math.max(o-i+1,s-a+1)/.85,l=(i+o+1)/2,u=(a+s+1)/2,d=new Float32Array(786432),f=new Float32Array(262144),p=Math.max(1,Math.min(4,Math.ceil(c/512)));for(let i=0;i<512;i++)for(let a=0;a<512;a++){let o=0,s=0,m=0,h=0;for(let d=0;d<p;d++)for(let f=0;f<p;f++){let g=l+((a+(f+.5)/p)/512-.5)*c,_=u+((i+(d+.5)/p)/512-.5)*c,v=Math.floor(g),y=Math.floor(_),b=0,x=.5,S=.5,C=.5;if(v>=0&&y>=0&&v<n&&y<r){let r=y*n+v;b=Math.min(1,Math.max(0,t.data[r])),x=e.data[4*r]/255,S=e.data[4*r+1]/255,C=e.data[4*r+2]/255}h+=b,o+=x*b+.5*(1-b),s+=S*b+.5*(1-b),m+=C*b+.5*(1-b)}let g=p*p,_=i*512+a;d[_]=o/g,d[262144+_]=s/g,d[524288+_]=m/g,f[_]=h/g}return{input:d,crop:{cx:l,cy:u,side:c},cover:f}}function yf(e,t,n=1.2){let r=e.width,i=e.height,a=r,o=i,s=-1,c=-1;for(let e=0;e<i;e++)for(let n=0;n<r;n++)t.data[e*r+n]>=.5&&(n<a&&(a=n),n>s&&(s=n),e<o&&(o=e),e>c&&(c=e));if(s<0)throw Error(`No subject found in the photo (empty cut-out).`);let l=Math.max(s-a+1,c-o+1)*n,u=(a+s+1)/2,d=(o+c+1)/2,f=Math.max(1,Math.min(4,Math.ceil(l/256))),p=new Float32Array(150528);for(let n=0;n<224;n++)for(let a=0;a<224;a++){let o=0,s=0,c=0;for(let p=0;p<f;p++)for(let m=0;m<f;m++){let h=u+((a+16+(m+.5)/f)/256-.5)*l,g=d+((n+16+(p+.5)/f)/256-.5)*l,_=Math.floor(h),v=Math.floor(g),y=0,b=1,x=1,S=1;if(_>=0&&v>=0&&_<r&&v<i){let n=v*r+_;y=Math.min(1,Math.max(0,t.data[n])),b=e.data[4*n]/255,x=e.data[4*n+1]/255,S=e.data[4*n+2]/255}o+=b*y+(1-y),s+=x*y+(1-y),c+=S*y+(1-y)}let m=f*f,h=n*224+a;p[h]=o/m,p[50176+h]=s/m,p[100352+h]=c/m}return p}function bf(e,t=50){let n=e.getAttribute(`position`),r=e.index,i=r?r.count/3:n.count/3,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G,d=Math.cos(Rt.degToRad(90-t)),f=0,p=0,m=0,h=0;e.computeBoundingBox();let g=e.boundingBox,_=g.min.z;for(let e=0;e<i;e++){let t=r?r.getX(e*3):e*3,i=r?r.getX(e*3+1):e*3+1,g=r?r.getX(e*3+2):e*3+2;a.fromBufferAttribute(n,t),o.fromBufferAttribute(n,i),s.fromBufferAttribute(n,g),f+=a.dot(u.copy(o).cross(s))/6,c.subVectors(o,a),l.subVectors(s,a),u.crossVectors(c,l);let v=u.length();if(v===0)continue;let y=v/2;p+=y,u.divideScalar(v);let b=(a.z+o.z+s.z)/3-_;u.z<-.985&&b<.05?h+=y:-u.z>d&&b>.3&&(m+=y)}f=Math.abs(f);let v=new G;return g.getSize(v),{size:{x:v.x,y:v.y,z:v.z},volume:f,area:p,overhangArea:m,overhangRatio:p?m/p:0,contactArea:h,triangles:i}}var xf=`modulepreload`,Sf=function(e,t){return new URL(e,t).href},Cf={},wf={},Tf=function(e){return e.pathname.endsWith(`.css`)},Ef=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Df=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Sf(t,n);let r=s(t),i=Tf(r);return Ef(Cf,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?wf[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:xf,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete wf[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(wf[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Of=[`stl`,`obj`,`ply`,`glb`,`gltf`,`3mf`,`step`,`stp`,`iges`,`igs`,`brep`,`brp`];function kf(e){return e.split(`.`).pop().toLowerCase()}var Af=e=>e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055;function jf(e){let t=new Set(e.map(e=>e.rgb?e.rgb.join(`,`):`none`)),n=e.some(e=>e.vcol)||t.size>1&&!t.has(`none`)||e.length===1&&e[0].rgb&&e[0].rgb.some(e=>e<.95);return e.map(({g:e,vcol:t,rgb:r,linear:i=!0})=>{if(!n)return e;let a=e.getAttribute(`position`).count,o=new Float32Array(a*3),s=i?Af:e=>e;for(let e=0;e<a;e++)for(let n=0;n<3;n++)o[e*3+n]=Math.min(1,Math.max(0,s(t?t.getComponent(e,n):r?r[n]:.8)));return e.setAttribute(`pcolor`,new Cr(o,3)),e})}function Mf(e,t,n){let r=e.image;if(!r||typeof document>`u`||!r.width)return null;try{let i=Math.min(r.width,2048),a=Math.min(r.height,2048),o=document.createElement(`canvas`);o.width=i,o.height=a;let s=o.getContext(`2d`,{willReadFrequently:!0});s.drawImage(r,0,0,i,a);let c=s.getImageData(0,0,i,a).data;e.updateMatrix();let l=new W,u=new Cr(new Float32Array(t.count*3),3),d=n?[Af(n.r),Af(n.g),Af(n.b)]:[1,1,1];for(let n=0;n<t.count;n++){l.set(t.getX(n),t.getY(n)),e.transformUv(l);let r=Math.min(i-1,Math.max(0,Math.floor(l.x*i))),o=(Math.min(a-1,Math.max(0,Math.floor(l.y*a)))*i+r)*4;u.setXYZ(n,c[o]/255*d[0],c[o+1]/255*d[1],c[o+2]/255*d[2])}return u}catch(e){return console.warn(`texture colours unavailable`,e),null}}function Nf(e){e.updateMatrixWorld(!0);let t=[];if(e.traverse(e=>{if(!e.isMesh||!e.geometry?.attributes?.position)return;let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry,r=new Hr().setAttribute(`position`,n.getAttribute(`position`).clone());r.applyMatrix4(e.matrixWorld);let i=Array.isArray(e.material)?e.material[0]:e.material,a=n.getAttribute(`color`)&&(i?.vertexColors||!i)?n.getAttribute(`color`):null,o=i?.map&&n.getAttribute(`uv`)?Mf(i.map,n.getAttribute(`uv`),i.color):null;o?t.push({g:r,vcol:o,rgb:null,linear:!1}):t.push({g:r,vcol:a,rgb:i?.color?[i.color.r,i.color.g,i.color.b]:null})}),!t.length)throw Error(`No meshes found in this file.`);let n=jf(t);return n.length===1?n[0]:Zu(n,!1)}var Pf=null;async function Ff(){return Pf||=(async()=>{let[{default:e},{default:t}]=await Promise.all([Df(()=>import(`./occt-import-js-hcV5WnQw.js`).then(e=>c(e.default,1)),[],import.meta.url),Df(()=>import(`./occt-import-js-9qs0kBjD.js`),[],import.meta.url)]);return e({locateFile:()=>t})})()}async function If(e,t,n){n?.(`Loading the CAD kernel (OpenCascade)…`);let r=await Ff();n?.(`Converting CAD surfaces to a printable mesh…`),await new Promise(e=>setTimeout(e,30));let i={linearUnit:`millimeter`,linearDeflectionType:`bounding_box_ratio`,linearDeflection:8e-4,angularDeflection:.25},a=new Uint8Array(e),o=t===`step`?r.ReadStepFile(a,i):t===`iges`?r.ReadIgesFile(a,i):r.ReadBrepFile(a,i);if(!o.success||!o.meshes.length)throw Error(`Could not read this CAD file (no solid geometry found).`);let s=jf(o.meshes.map(e=>{let t=new Hr;t.setAttribute(`position`,new Ar(e.attributes.position.array,3)),e.index&&t.setIndex(Array.from(e.index.array));let n=t.index?t.toNonIndexed():t;return{g:new Hr().setAttribute(`position`,n.getAttribute(`position`)),rgb:e.color?[...e.color]:null,linear:!1}}));return s.length===1?s[0]:Zu(s,!1)}async function Lf(e,t){let n=kf(e.name),r=await e.arrayBuffer();switch(n){case`stl`:{let{STLLoader:e}=await Df(async()=>{let{STLLoader:e}=await import(`./STLLoader-J08MS6Ge.js`);return{STLLoader:e}},[],import.meta.url),t=new e().parse(r);return{geometry:new Hr().setAttribute(`position`,t.getAttribute(`position`)),upAxis:`z`}}case`obj`:{let{OBJLoader:e}=await Df(async()=>{let{OBJLoader:e}=await import(`./OBJLoader-BzhCqVoT.js`);return{OBJLoader:e}},[],import.meta.url);return{geometry:Nf(new e().parse(new TextDecoder().decode(r))),upAxis:`y`}}case`ply`:{let{PLYLoader:e}=await Df(async()=>{let{PLYLoader:e}=await import(`./PLYLoader-DZ-PLPg7.js`);return{PLYLoader:e}},[],import.meta.url),t=new e().parse(r),n=t.index?t.toNonIndexed():t,[i]=jf([{g:new Hr().setAttribute(`position`,n.getAttribute(`position`)),vcol:n.getAttribute(`color`)}]);return{geometry:i,upAxis:`z`}}case`glb`:case`gltf`:{let{GLTFLoader:e}=await Df(async()=>{let{GLTFLoader:e}=await import(`./GLTFLoader-Cicbrsm-.js`);return{GLTFLoader:e}},[],import.meta.url);return{geometry:Nf((await new Promise((t,n)=>new e().parse(r,``,t,n))).scene),upAxis:`y`}}case`3mf`:{let{ThreeMFLoader:e}=await Df(async()=>{let{ThreeMFLoader:e}=await import(`./3MFLoader-Cl2ODyWF.js`);return{ThreeMFLoader:e}},[],import.meta.url);return{geometry:Nf(new e().parse(r)),upAxis:`z`}}case`step`:case`stp`:return{geometry:await If(r,`step`,t),upAxis:`z`};case`iges`:case`igs`:return{geometry:await If(r,`iges`,t),upAxis:`z`};case`brep`:case`brp`:return{geometry:await If(r,`brep`,t),upAxis:`z`};default:throw Error(`Unsupported file type ".${n}"`)}}var Rf=Uint8Array,zf=Uint16Array,Bf=Int32Array,Vf=new Rf([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Hf=new Rf([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Uf=new Rf([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Wf=function(e,t){for(var n=new zf(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new Bf(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},Gf=Wf(Vf,2),Kf=Gf.b,qf=Gf.r;Kf[28]=258,qf[258]=28;var Jf=Wf(Hf,0);Jf.b;for(var Yf=Jf.r,Xf=new zf(32768),Zf=0;Zf<32768;++Zf){var Qf=(Zf&43690)>>1|(Zf&21845)<<1;Qf=(Qf&52428)>>2|(Qf&13107)<<2,Qf=(Qf&61680)>>4|(Qf&3855)<<4,Xf[Zf]=((Qf&65280)>>8|(Qf&255)<<8)>>1}for(var $f=(function(e,t,n){for(var r=e.length,i=0,a=new zf(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new zf(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new zf(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)s[Xf[d]>>c]=l}else for(s=new zf(r),i=0;i<r;++i)e[i]&&(s[i]=Xf[o[e[i]-1]++]>>15-e[i]);return s}),ep=new Rf(288),Zf=0;Zf<144;++Zf)ep[Zf]=8;for(var Zf=144;Zf<256;++Zf)ep[Zf]=9;for(var Zf=256;Zf<280;++Zf)ep[Zf]=7;for(var Zf=280;Zf<288;++Zf)ep[Zf]=8;for(var tp=new Rf(32),Zf=0;Zf<32;++Zf)tp[Zf]=5;var np=$f(ep,9,0),rp=$f(tp,5,0),ip=function(e){return(e+7)/8|0},ap=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new Rf(e.subarray(t,n))},op=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`invalid extra field`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`,`comment too long`],sp=function(e,t,n){var r=Error(t||op[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,sp),!n)throw r;return r},cp=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8},lp=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8,e[r+2]|=n>>16},up=function(e,t){for(var n=[],r=0;r<e.length;++r)e[r]&&n.push({s:r,f:e[r]});var i=n.length,a=n.slice();if(i<=1){var o=i&&n[0].s,s=new Rf(o+1);return s[o]=1,{t:s,l:1}}n.sort(function(e,t){return e.f-t.f}),n.push({s:-1,f:25001});var c=n[0],l=n[1],u=0,d=1,f=2;for(n[0]={s:-1,f:c.f+l.f,l:c,r:l};d!=i-1;)c=n[n[u].f<n[f].f?u++:f++],l=n[u!=d&&n[u].f<n[f].f?u++:f++],n[d++]={s:-1,f:c.f+l.f,l:c,r:l};for(var p=a[0].s,r=1;r<i;++r)a[r].s>p&&(p=a[r].s);var m=new zf(p+1),h=dp(n[d-1],m,0);if(h>t){var r=0,g=0,_=h-t,v=1<<_;for(a.sort(function(e,t){return m[t.s]-m[e.s]||e.f-t.f});r<i;++r){var y=a[r].s;if(m[y]>t)g+=v-(1<<h-m[y]),m[y]=t;else break}for(g>>=_;g>0;){var b=a[r].s;m[b]<t?g-=1<<t-m[b]++-1:++r}for(;r>=0&&g;--r){var x=a[r].s;m[x]==t&&(--m[x],++g)}h=t}return{t:new Rf(m),l:h}},dp=function(e,t,n){return e.s==-1?Math.max(dp(e.l,t,n+1),dp(e.r,t,n+1)):t[e.s]=n},fp=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new zf(++t),r=0,i=e[0],a=1,o=function(e){n[r++]=e},s=1;s<=t;++s)if(e[s]==i&&s!=t)++a;else{if(!i&&a>2){for(;a>138;a-=138)o(32754);a>2&&(o(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(o(i),--a;a>6;a-=6)o(8304);a>2&&(o(a-3<<5|8208),a=0)}for(;a--;)o(i);a=1,i=e[s]}return{c:n.subarray(0,r),n:t}},pp=function(e,t){for(var n=0,r=0;r<t.length;++r)n+=e[r]*t[r];return n},mp=function(e,t,n){var r=n.length,i=ip(t+2);e[i]=r,e[i+1]=r>>8,e[i+2]=e[i]^255,e[i+3]=e[i+1]^255;for(var a=0;a<r;++a)e[i+a+4]=n[a];return(i+4+r)*8},hp=function(e,t,n,r,i,a,o,s,c,l,u){cp(t,u++,n),++i[256];for(var d=up(i,15),f=d.t,p=d.l,m=up(a,15),h=m.t,g=m.l,_=fp(f),v=_.c,y=_.n,b=fp(h),x=b.c,S=b.n,C=new zf(19),w=0;w<v.length;++w)++C[v[w]&31];for(var w=0;w<x.length;++w)++C[x[w]&31];for(var T=up(C,7),E=T.t,D=T.l,O=19;O>4&&!E[Uf[O-1]];--O);var k=l+5<<3,A=pp(i,ep)+pp(a,tp)+o,j=pp(i,f)+pp(a,h)+o+14+3*O+pp(C,E)+2*C[16]+3*C[17]+7*C[18];if(c>=0&&k<=A&&k<=j)return mp(t,u,e.subarray(c,c+l));var M,N,P,F;if(cp(t,u,1+(j<A)),u+=2,j<A){M=$f(f,p,0),N=f,P=$f(h,g,0),F=h;var ee=$f(E,D,0);cp(t,u,y-257),cp(t,u+5,S-1),cp(t,u+10,O-4),u+=14;for(var w=0;w<O;++w)cp(t,u+3*w,E[Uf[w]]);u+=3*O;for(var te=[v,x],ne=0;ne<2;++ne)for(var re=te[ne],w=0;w<re.length;++w){var ie=re[w]&31;cp(t,u,ee[ie]),u+=E[ie],ie>15&&(cp(t,u,re[w]>>5&127),u+=re[w]>>12)}}else M=np,N=ep,P=rp,F=tp;for(var w=0;w<s;++w){var I=r[w];if(I>255){var ie=I>>18&31;lp(t,u,M[ie+257]),u+=N[ie+257],ie>7&&(cp(t,u,I>>23&31),u+=Vf[ie]);var ae=I&31;lp(t,u,P[ae]),u+=F[ae],ae>3&&(lp(t,u,I>>5&8191),u+=Hf[ae])}else lp(t,u,M[I]),u+=N[I]}return lp(t,u,M[256]),u+N[256]},gp=new Bf([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),_p=new Rf(0),vp=function(e,t,n,r,i,a){var o=a.z==null?e.length:a.z,s=new Rf(r+o+5*(1+Math.ceil(o/7e3))+i),c=s.subarray(r,s.length-i),l=a.l,u=(a.r||0)&7,d=a.w||0;if(t){u&&(c[0]=a.r>>3);for(var f=gp[t-1],p=f>>13,m=f&8191,h=(1<<n)-1,g=a.p||new zf(32768),_=a.h||new zf(h+1),v=Math.ceil(n/3),y=2*v,b=function(t){return(e[t]^e[t+1]<<v^e[t+2]<<y)&h},x=new Bf(25e3),S=new zf(288),C=new zf(32),w=0,T=0,E=a.i||0,D=0,O=d;E+2<o;++E){var k=b(E),A=E&32767,j=_[k];if(g[A]=j,_[k]=A,d<=E){var M=o-E;if((w>7e3||D>24576)&&(M>423||!l)){u=hp(e,c,0,x,S,C,T,D,O,E-O,u),D=w=T=0,O=E;for(var N=0;N<286;++N)S[N]=0;for(var N=0;N<30;++N)C[N]=0}var P=2,F=0,ee=m,te=A-j&32767;if(M>2&&k==b(E-te))for(var ne=Math.min(p,M)-1,re=Math.min(32767,E),ie=Math.min(258,M);te<=re&&--ee&&A!=j;){if(e[E+P]==e[E+P-te]){for(var I=0;I<ie&&e[E+I]==e[E+I-te];++I);if(I>P){if(P=I,F=te,I>ne)break;for(var ae=Math.min(te,I-2),oe=0,N=0;N<ae;++N){var L=E-te+N&32767,se=L-g[L]&32767;se>oe&&(oe=se,j=L)}}}A=j,j=g[A],te+=A-j&32767}if(F){x[D++]=268435456|qf[P]<<18|Yf[F];var ce=qf[P]&31,le=Yf[F]&31;T+=Vf[ce]+Hf[le],++S[257+ce],++C[le],d=E+P,++w}else x[D++]=e[E],++S[e[E]]}}for(E=Math.max(E,d);E<o;++E)x[D++]=e[E],++S[e[E]];u=hp(e,c,l,x,S,C,T,D,O,E-O,u),l||(a.r=u&7|c[u/8|0]<<3,u-=7,a.h=_,a.p=g,a.i=E)}else{for(var ue=Math.max(o,d+l),E=d;E<ue;E+=65535){var de=E+65535;de>=o&&(c[u/8|0]=l,de=o),u=mp(c,u+1,e.subarray(E,de))}a.i=o}return ap(s,0,r+ip(u)+i)},yp=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var n=t,r=9;--r;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),bp=function(){var e=-1;return{p:function(t){for(var n=e,r=0;r<t.length;++r)n=yp[n&255^t[r]]^n>>>8;e=n},d:function(){return~e}}},xp=function(e,t,n,r,i){if(!i&&(i={l:1},t.dictionary)){var a=t.dictionary.subarray(-32768),o=new Rf(a.length+e.length);o.set(a),o.set(e,a.length),e=o,i.w=a.length}return vp(e,t.level==null?6:t.level,t.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,r,i)},Sp=function(e,t){var n={};for(var r in e)n[r]=e[r];for(var r in t)n[r]=t[r];return n},Cp=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8},wp=function(e,t,n){for(;n;++t)n-=e[t]=n%256,n/=256};function Tp(e,t){return xp(e,t||{},0,0)}var Ep=function(e,t,n,r){for(var i in e){var a=e[i],o=t+i,s=r;Array.isArray(a)&&(s=Sp(r,a[1]),a=a[0]),ArrayBuffer.isView(a)?n[o]=[a,s]:(n[o+=`/`]=[new Rf(0),s],Ep(a,o,n,r))}},Dp=typeof TextEncoder<`u`&&new TextEncoder,Op=typeof TextDecoder<`u`&&new TextDecoder;try{Op.decode(_p,{stream:!0})}catch{}function kp(e,t){if(t){for(var n=new Rf(e.length),r=0;r<e.length;++r)n[r]=e.charCodeAt(r);return n}if(Dp)return Dp.encode(e);for(var i=e.length,a=new Rf(e.length+(e.length>>1)),o=0,s=function(e){a[o++]=e},r=0;r<i;++r){if(o+5>a.length){var c=new Rf(o+8+(i-r<<1));c.set(a),a=c}var l=e.charCodeAt(r);l<128||t?s(l):l<2048?(s(192|l>>6),s(128|l&63)):l>55295&&l<57344?(l=65536+((l&1023)<<10)|e.charCodeAt(++r)&1023,s(240|l>>18),s(128|l>>12&63),s(128|l>>6&63),s(128|l&63)):(s(224|l>>12),s(128|l>>6&63),s(128|l&63))}return ap(a,0,o)}var Ap=function(e){var t=0;if(e)for(var n in e){var r=e[n].length;t+=r+4}return t>65535&&sp(9),t},jp=function(e,t,n){return Math.max(e,t,n)>0xffffffff?n<0?20:28:0},Mp=function(e,t,n,r,i,a,o,s){var c=r.length,l=s&&s.length,u=n.extra,d=n.size;u&&u[1]&&sp(9),Cp(e,t,o>=0?33639248:67324752),t+=4,o>=0&&(e[t++]=20,e[t++]=n.os),e[t]=20,t+=2,e[t++]=n.flag<<1|(a<0&&8),e[t++]=i&&8,e[t++]=n.compression,e[t++]=n.compression>>8;var f=new Date(n.mtime==null?Date.now():n.mtime),p=f.getFullYear()-1980;if((p<0||p>119)&&sp(10),Cp(e,t,p<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),t+=4,a>=0){var m=jp(d,a,o);if(m){var h=new Rf(m-4);u=Sp(u||{},{1:h}),wp(h,0,d),wp(h,8,a),o>=0&&(wp(h,16,o),o=0xffffffff),d=a=0xffffffff}Cp(e,t,n.crc),Cp(e,t+4,a),Cp(e,t+8,d)}for(var g in Cp(e,t+12,c),Cp(e,t+14,Ap(u)),t+=16,o>=0&&(Cp(e,t,l),Cp(e,t+6,n.attrs),Cp(e,t+10,o),t+=14),e.set(r,t),t+=c,u){var _=u[g],v=_.length;Cp(e,t,+g),Cp(e,t+2,v),e.set(_,t+4),t+=4+v}return l&&(e.set(s,t),t+=l),t},Np=function(e,t){return e>65535||t>0xffffffff?98:22},Pp=function(e,t,n,r,i,a){(r>65535||a>0xffffffff)&&(Cp(e,t,0x6064b50),e[t+4]=44,e[t+12]=e[t+14]=45,wp(e,t+24,r),wp(e,t+32,r),wp(e,t+40,i),wp(e,t+48,a),Cp(e,t+56,0x7064b50),wp(e,t+64,t+n),e[t+72]=1,r=65535,i=a=0xffffffff,t+=76),Cp(e,t,0x6054b50),Cp(e,t+8,r),Cp(e,t+10,r),Cp(e,t+12,i),Cp(e,t+16,a)};function Fp(e,t){t||={};var n=Object.create(null),r=[];Ep(e,``,n,t);var i=0,a=0;for(var o in n){var s=n[o],c=s[0],l=s[1],u=l.level==0?0:8,d=kp(o),f=d.length,p=l.comment,m=p&&kp(p),h=m?m.length:0,g=Ap(l.extra);f>65535&&sp(11),h>65535&&sp(15);var _=u?Tp(c,l):c,v=_.length,y=bp();y.p(c),r.push(Sp(l,{size:c.length,crc:y.d(),c:_,f:d,m,u:f!=o.length||m&&p.length!=h,o:i,compression:u}));var b=30+f+g+jp(c.length,v,-1)+v;a+=b+46+f+g+jp(c.length,v,i)+h,i+=b}for(var x=new Rf(a+Np(r.length,i)),S=i,C=a-i,w=0;w<r.length;++w){var d=r[w];x.set(d.c,Mp(x,d.o,d,d.f,d.u,d.c.length,-1)),i=Mp(x,i,d,d.f,d.u,d.c.length,d.o,d.m)}return Pp(x,i,0,r.length,C,S),x}function Ip(e,t=1e-4){let n=e.getAttribute(`position`),r=e.getAttribute(`pcolor`),i=r?[]:null,a=e.index,o=new Map,s=[],c=new Uint32Array(n.count),l=1/t;for(let e=0;e<n.count;e++){let t=n.getX(e),a=n.getY(e),u=n.getZ(e),d=`${Math.round(t*l)},${Math.round(a*l)},${Math.round(u*l)}`,f=o.get(d);f===void 0&&(f=s.length/3,s.push(t,a,u),o.set(d,f),i&&i.push(r.getX(e),r.getY(e),r.getZ(e))),c[e]=f}let u=a?a.count/3:n.count/3,d=[];for(let e=0;e<u;e++){let t=c[a?a.getX(e*3):e*3],n=c[a?a.getX(e*3+1):e*3+1],r=c[a?a.getX(e*3+2):e*3+2];t!==n&&n!==r&&t!==r&&d.push(t,n,r)}return{vertices:new Float32Array(s),triangles:new Uint32Array(d),colors:i?new Float32Array(i):null}}var Lp=e=>{let t=e.toFixed(4);return t.includes(`.`)?t.replace(/0+$/,``).replace(/\.$/,``):t};function Rp(e,t=`model`){let{vertices:n,triangles:r}=e,i=r.length/3,a=new ArrayBuffer(84+i*50),o=new DataView(a),s=`PrintForge ${t}`.slice(0,79);for(let e=0;e<s.length;e++)o.setUint8(e,s.charCodeAt(e));o.setUint32(80,i,!0);let c=84;for(let e=0;e<i;e++){let t=r[e*3]*3,i=r[e*3+1]*3,a=r[e*3+2]*3,s=n[i]-n[t],l=n[i+1]-n[t+1],u=n[i+2]-n[t+2],d=n[a]-n[t],f=n[a+1]-n[t+1],p=n[a+2]-n[t+2],m=l*p-u*f,h=u*d-s*p,g=s*f-l*d,_=Math.hypot(m,h,g)||1;m/=_,h/=_,g/=_,o.setFloat32(c,m,!0),o.setFloat32(c+4,h,!0),o.setFloat32(c+8,g,!0),c+=12;for(let e of[t,i,a])o.setFloat32(c,n[e],!0),o.setFloat32(c+4,n[e+1],!0),o.setFloat32(c+8,n[e+2],!0),c+=12;o.setUint16(c,0,!0),c+=2}return new Uint8Array(a)}function zp(e,t=`model`,n=null){let{vertices:r,triangles:i}=e,a=[`# PrintForge export (millimetres, Z up)`,`o ${t}`];if(n&&n.palette.length>1){a.splice(1,0,`# ${n.palette.length} colours, one per filament: ${n.palette.map(e=>Ad(e)).join(` `)}`,`# vertex colours: v x y z r g b`);let e=new Map,t=[],o=(t,i)=>{let o=t*16+i,s=e.get(o);if(s===void 0){s=e.size+1,e.set(o,s);let c=n.palette[i];a.push(`v ${Lp(r[t*3])} ${Lp(r[t*3+1])} ${Lp(r[t*3+2])} ${c[0].toFixed(3)} ${c[1].toFixed(3)} ${c[2].toFixed(3)}`)}return s};for(let e=0;e<i.length;e+=3){let r=n.triColor[e/3];t.push(`f ${o(i[e],r)} ${o(i[e+1],r)} ${o(i[e+2],r)}`)}return kp(a.concat(t).join(`
`)+`
`)}let o=e.colors;o&&a.splice(1,0,`# vertex colours: v x y z r g b (Bambu Studio, OrcaSlicer and PrusaSlicer read them)`);for(let e=0;e<r.length;e+=3)a.push(`v ${Lp(r[e])} ${Lp(r[e+1])} ${Lp(r[e+2])}`+(o?` ${o[e].toFixed(3)} ${o[e+1].toFixed(3)} ${o[e+2].toFixed(3)}`:``));for(let e=0;e<i.length;e+=3)a.push(`f ${i[e]+1} ${i[e+1]+1} ${i[e+2]+1}`);return kp(a.join(`
`)+`
`)}function Bp(e){return e<3?(e<<2).toString(16).toUpperCase():(e-3).toString(16).toUpperCase()+`C`}var Vp=(e,t)=>e&&e.palette.length>1?n=>e.triColor[n]>0?` ${t}="${Bp(e.triColor[n]+1)}"`:``:null,Hp=e=>String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`);function Up(e,t=null){let{vertices:n,triangles:r}=e,i=[`<mesh><vertices>`];for(let e=0;e<n.length;e+=3)i.push(`<vertex x="${Lp(n[e])}" y="${Lp(n[e+1])}" z="${Lp(n[e+2])}"/>`);i.push(`</vertices><triangles>`);for(let e=0;e<r.length;e+=3)i.push(`<triangle v1="${r[e]}" v2="${r[e+1]}" v3="${r[e+2]}"${t?t(e/3):``}/>`);return i.push(`</triangles></mesh>`),i.join(``)}var Wp=`<?xml version="1.0" encoding="UTF-8"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
 <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
 <Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/>
 <Default Extension="png" ContentType="image/png"/>
 <Default Extension="config" ContentType="text/xml"/>
</Types>`,Gp=`<?xml version="1.0" encoding="UTF-8"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
 <Relationship Target="/3D/3dmodel.model" Id="rel-1" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/>
</Relationships>`;function Kp(e){let t=e.vertices,n=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let e=0;e<t.length;e+=3)for(let i=0;i<3;i++)t[e+i]<n[i]&&(n[i]=t[e+i]),t[e+i]>r[i]&&(r[i]=t[e+i]);return{min:n,max:r}}function qp(e){let{min:t,max:n}=Kp(e),r=(t[0]+n[0])/2,i=(t[1]+n[1])/2,a=t[2],o=new Float32Array(e.vertices.length);for(let t=0;t<o.length;t+=3)o[t]=e.vertices[t]-r,o[t+1]=e.vertices[t+1]-i,o[t+2]=e.vertices[t+2]-a;return{vertices:o,triangles:e.triangles,colors:e.colors}}function Jp(e,t=`model`,n=[0,0],r=null){let i=qp(e),a=r&&r.palette.length>1,o=a?`<basematerials id="2">${r.palette.map((e,t)=>`<base name="Colour ${t+1}" displaycolor="${Ad(e)}"/>`).join(``)}</basematerials>`:``,s=`<?xml version="1.0" encoding="UTF-8"?>
<model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02">
 <metadata name="Application">PrintForge</metadata>
 <metadata name="Title">${Hp(t)}</metadata>
 <resources>
  ${o}<object id="1" type="model" name="${Hp(t)}"${a?` pid="2" pindex="0"`:``}>${Up(i,a?e=>` pid="2" p1="${r.triColor[e]}"`:null)}</object>
 </resources>
 <build><item objectid="1" transform="1 0 0 0 1 0 0 0 1 ${n[0]} ${n[1]} 0"/></build>
</model>`;return Fp({"[Content_Types].xml":kp(Wp),"_rels/.rels":kp(Gp),"3D/3dmodel.model":kp(s)},{level:6})}function Yp(e){let t=e.infill>=100;return{layer_height:e.layer,perimeters:e.walls,top_solid_layers:e.topLayers,bottom_solid_layers:e.bottomLayers,fill_density:`${e.infill}%`,fill_pattern:t?`rectilinear`:e.pattern===`gyroid`?`gyroid`:`grid`,support_material:+!!e.supports,support_material_auto:1,support_material_style:e.supports?`organic`:`grid`,brim_type:e.brim?`outer_only`:`no_brim`,brim_width:e.brim?e.brimWidth:0,external_perimeter_speed:e.speeds.outerWall,perimeter_speed:e.speeds.innerWall,infill_speed:e.speeds.infill,solid_infill_speed:e.speeds.solidInfill,top_solid_infill_speed:e.speeds.topSurface,support_material_speed:e.speeds.support,ironing:+!!e.ironing,ironing_type:`top`,seam_position:e.seam===`back`?`rear`:`aligned`}}function Xp(e,t,n,r,i=null){let a=qp(e),[o,s]=r.bed,c=o/2,l=s/2,u=`<?xml version="1.0" encoding="UTF-8"?>
<model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02" xmlns:slic3rpe="http://schemas.slic3r.org/3mf/2017/06">
 <metadata name="slic3rpe:Version3mf">1</metadata>
 <metadata name="Title">${Hp(t)}</metadata>
 <metadata name="Application">PrintForge</metadata>
 <resources>
  <object id="1" type="model">${Up(a,Vp(i,`slic3rpe:mmu_segmentation`))}</object>
 </resources>
 <build>
  <item objectid="1" transform="1 0 0 0 1 0 0 0 1 ${c} ${l} 0" printable="1"/>
 </build>
</model>`,d=a.triangles.length/3-1,f=Yp(n),p=`<?xml version="1.0" encoding="UTF-8"?>
<config>
 <object id="1" instances_count="1">
  <metadata type="object" key="name" value="${Hp(t)}"/>
  <metadata type="object" key="extruder" value="1"/>
${Object.entries(f).map(([e,t])=>`  <metadata type="object" key="${e}" value="${Hp(t)}"/>`).join(`
`)}
  <volume firstid="0" lastid="${d}">
   <metadata type="volume" key="name" value="${Hp(t)}"/>
   <metadata type="volume" key="volume_type" value="ModelPart"/>
   <metadata type="volume" key="matrix" value="1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1"/>
   <mesh edges_fixed="0" degenerate_facets="0" facets_removed="0" facets_reversed="0" backwards_edges="0"/>
  </volume>
 </object>
</config>`;return Fp({"[Content_Types].xml":kp(Wp),"_rels/.rels":kp(Gp),"3D/3dmodel.model":kp(u),"Metadata/Slic3r_PE_model.config":kp(p)},{level:6})}function Zp(e){let t=e.infill>=100;return{layer_height:e.layer,wall_loops:e.walls,top_shell_layers:e.topLayers,bottom_shell_layers:e.bottomLayers,sparse_infill_density:`${e.infill}%`,sparse_infill_pattern:t?`zig-zag`:e.pattern===`gyroid`?`gyroid`:`grid`,enable_support:+!!e.supports,support_type:e.supports?`tree(auto)`:`normal(auto)`,support_threshold_angle:e.supportAngle,brim_type:e.brim?`outer_only`:`no_brim`,brim_width:e.brim?e.brimWidth:0,outer_wall_speed:e.speeds.outerWall,inner_wall_speed:e.speeds.innerWall,sparse_infill_speed:e.speeds.infill,internal_solid_infill_speed:e.speeds.solidInfill,top_surface_speed:e.speeds.topSurface,support_speed:e.speeds.support,ironing_type:e.ironing?`top`:`no ironing`,seam_position:e.seam===`back`?`back`:`aligned`}}var Qp=()=>crypto.randomUUID?crypto.randomUUID():`00000000-0000-4000-8000-`+Math.random().toString(16).slice(2,14).padEnd(12,`0`);function $p(e,t,n,r,i,a=null){let o=qp(e),[s,c]=r.bed,l=s/2,u=c/2,{max:d}=Kp(o),f=i.app||`BambuStudio-02.03.00.70`,p=`http://schemas.microsoft.com/3dmanufacturing/production/2015/06`,m=Qp(),h=Qp(),g=Qp(),_=Qp(),v=`<?xml version="1.0" encoding="UTF-8"?>
<model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02" xmlns:BambuStudio="http://schemas.bambulab.com/package/2021" xmlns:p="${p}" requiredextensions="p">
 <metadata name="BambuStudio:3mfVersion">1</metadata>
 <resources>
  <object id="1" p:UUID="${Qp()}" type="model">${Up(o,Vp(a,`paint_color`))}</object>
 </resources>
 <build/>
</model>`,y=`<?xml version="1.0" encoding="UTF-8"?>
<model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02" xmlns:BambuStudio="http://schemas.bambulab.com/package/2021" xmlns:p="${p}" requiredextensions="p">
 <metadata name="Application">${f}</metadata>
 <metadata name="BambuStudio:3mfVersion">1</metadata>
 <metadata name="Title">${Hp(t)}</metadata>
 <metadata name="Designer">PrintForge</metadata>
 <resources>
  <object id="2" p:UUID="${m}" type="model">
   <components>
    <component p:path="/3D/Objects/object_1.model" objectid="1" p:UUID="${h}" transform="1 0 0 0 1 0 0 0 1 0 0 0"/>
   </components>
  </object>
 </resources>
 <build p:UUID="${g}">
  <item objectid="2" p:UUID="${_}" transform="1 0 0 0 1 0 0 0 1 ${l} ${u} 0" printable="1"/>
 </build>
</model>`,b=Zp(n),x=`<?xml version="1.0" encoding="UTF-8"?>
<config>
  <object id="2">
    <metadata key="name" value="${Hp(t)}"/>
    <metadata key="extruder" value="1"/>
${Object.entries(b).map(([e,t])=>`    <metadata key="${e}" value="${Hp(t)}"/>`).join(`
`)}
    <part id="1" subtype="normal_part">
      <metadata key="name" value="${Hp(t)}"/>
      <metadata key="matrix" value="1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1"/>
      <metadata key="source_file" value="${Hp(t)}.3mf"/>
      <metadata key="source_object_id" value="0"/>
      <metadata key="source_volume_id" value="0"/>
      <mesh_stat edges_fixed="0" degenerate_facets="0" facets_removed="0" facets_reversed="0" backwards_edges="0"/>
    </part>
  </object>
  <plate>
    <metadata key="plater_id" value="1"/>
    <metadata key="plater_name" value=""/>
    <metadata key="locked" value="false"/>
    <model_instance>
      <metadata key="object_id" value="2"/>
      <metadata key="instance_id" value="0"/>
      <metadata key="identify_id" value="100"/>
    </model_instance>
  </plate>
  <assemble>
   <assemble_item object_id="2" instance_id="0" transform="1 0 0 0 1 0 0 0 1 ${l} ${u} ${Lp(d[2]/2)}" offset="0 0 0"/>
  </assemble>
</config>`;return Fp({"[Content_Types].xml":kp(Wp),"_rels/.rels":kp(Gp),"3D/3dmodel.model":kp(y),"3D/_rels/3dmodel.model.rels":kp(`<?xml version="1.0" encoding="UTF-8"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
 <Relationship Target="/3D/Objects/object_1.model" Id="rel-1" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/>
</Relationships>`),"3D/Objects/object_1.model":kp(v),"Metadata/model_settings.config":kp(x)},{level:6})}function em(e){let t=e.infill>=100;return{layer_height:e.layer,layer_height_0:e.firstLayer,line_width:e.lineWidth,wall_line_count:e.walls,top_layers:e.topLayers,bottom_layers:e.bottomLayers,infill_sparse_density:e.infill,infill_pattern:t?`lines`:e.pattern===`gyroid`?`gyroid`:`grid`,material_print_temperature:e.nozzleTemp,material_print_temperature_layer_0:e.nozzleTempFirst,material_bed_temperature:e.bedTemp,material_bed_temperature_layer_0:e.bedTempFirst,cool_fan_speed_min:e.fanMin,cool_fan_speed_max:e.fanMax,retraction_amount:e.retract,retraction_speed:e.retractSpeed,speed_wall_0:e.speeds.outerWall,speed_wall_x:e.speeds.innerWall,speed_infill:e.speeds.infill,speed_topbottom:e.speeds.topSurface,speed_print:e.speeds.innerWall,speed_layer_0:e.speeds.firstLayer,speed_travel:e.speeds.travel,support_enable:e.supports?`True`:`False`,support_structure:e.supports?`tree`:`normal`,support_angle:90-e.supportAngle,adhesion_type:e.brim?`brim`:`skirt`,brim_width:e.brim?e.brimWidth:8,ironing_enabled:e.ironing?`True`:`False`,z_seam_type:e.seam===`back`?`back`:`shortest`}}function tm(e,t,n){let r=em(e),i=t.cura.quality,a=e=>`[general]
version = 4
name = ${n}
definition = ${i}

[metadata]
type = quality_changes
quality_type = ${i===`fdmprinter`?`normal`:`standard`}
setting_version = 20
${e}
[values]
`,o=[`layer_height`,`layer_height_0`,`adhesion_type`,`support_enable`,`support_structure`,`z_seam_type`],s=o.map(e=>`${e} = ${r[e]}`).join(`
`),c=Object.entries(r).filter(([e])=>!o.includes(e)).map(([e,t])=>`${e} = ${t}`).join(`
`);return Fp({[`${n}`]:kp(a(``)+s+`
`),[`${n}_extruder_0`]:kp(a(`position = 0
`)+c+`
`)})}function nm({s:e,printer:t,material:n,slicer:r,name:i,analysis:a,stylesName:o,paint:s=null}){let c=Gd(e),l=Math.max(...c.map(e=>e[0].length))+2,u=[`PrintForge print settings: ${i}`,`=`.repeat(60),`Printer:  ${t.brand} ${t.name} (${e.nozzle} mm nozzle)`,`Filament: ${n.name}`,`Slicer:   ${r.name}`,o?`Style:    ${o}`:``,a?`Size:     ${a.size.x.toFixed(1)} × ${a.size.y.toFixed(1)} × ${a.size.z.toFixed(1)} mm`:``,e.estimate?`Estimate: ~${Math.round(e.estimate.grams)} g filament, ~${am(e.estimate.minutes)} (rough)`:``,``,`Recommended settings`,`-`.repeat(60),...c.map(([e,t])=>e.padEnd(l)+t),``];if(e.warnings.length&&u.push(`Warnings`,`-`.repeat(60),...e.warnings.map(e=>`! `+e),``),e.notes.length&&u.push(`Why these settings`,`-`.repeat(60),...e.notes.map(e=>`• `+e),``),u.push(`How to open`,`-`.repeat(60),r.howTo,``),s&&s.palette.length>1&&u.push(`Colours (${s.palette.length} filaments)`,`-`.repeat(60),...rm(s,r),``),u.push(`Filament settings to select in ${r.name}`,`-`.repeat(60),`Choose a ${n.name} filament profile, then check: nozzle ${e.nozzleTemp}°C (first layer ${e.nozzleTempFirst}°C), bed ${e.bedTemp}°C (first layer ${e.bedTempFirst}°C), fan ${e.fanMin}-${e.fanMax}%.`,``),r.format===`cura`){u.push(`Cura setting names (search in the Custom settings panel)`,`-`.repeat(60));for(let[t,n]of Object.entries(em(e)))u.push(`${t} = ${n}`);u.push(``)}return u.filter(e=>e!==null).join(`
`)}function rm(e,t){let n=e.palette.length,r=e.palette.map((e,t)=>`Filament ${t+1}: ${jd(e)} (${Ad(e)})`);return t.format===`cura`?[...r,`Cura cannot read painted colours: this file prints in one colour. Use Bambu Studio, OrcaSlicer or PrusaSlicer for multi-colour.`]:[...r,...im(n,t).map((e,t)=>`${t+1}. ${e}`)]}function im(e,t){return t.format===`prusa`?[`Pick a multi-material printer profile (an MMU or XL ${e}-tool profile): with a single-extruder profile PrusaSlicer ignores the colours.`,`Open the .3mf: the painted areas show in the extruder colours.`,`Set each extruder's filament colour as listed, then slice.`]:[`Open the .3mf. The model is already painted with filaments 1–${e}.`,`In the Filament list on the left, press + until there are ${e} filaments (the painting only shows once they exist).`,`Click each filament's colour square and set it to the colour listed, then map them to your AMS slots and slice.`,`Shortcut: download the "🎨 Colour OBJ" (button at the bottom) and open that instead. ${t.name} asks how to turn its colours into filaments and creates the ${e} filaments with the right colours for you.`]}function am(e){let t=Math.floor(e/60),n=Math.round(e%60);return t?`${t} h ${n} min`:`${n} min`}var om=e=>e.replace(/[^a-z0-9_-]+/gi,`_`).replace(/^_+|_+$/g,``)||`model`;function sm({mesh:e,name:t,s:n,printer:r,material:i,slicer:a,analysis:o,stylesName:s,paint:c=null}){let l=om(t),u=nm({s:n,printer:r,material:i,slicer:a,name:t,analysis:o,stylesName:s,paint:c});if(a.format===`bbl`){let t=$p(e,l,n,r,a,c);return{filename:`${l}_${om(r.name)}_${a.id}.3mf`,data:t,mime:`model/3mf`,sheet:u}}if(a.format===`prusa`){let t=Xp(e,l,n,r,c);return{filename:`${l}_${om(r.name)}_${a.id}.3mf`,data:t,mime:`model/3mf`,sheet:u}}let d=`PrintForge_${om(r.name)}_${i.id}`,f=Fp({[`${l}.stl`]:Rp(e,l),[`${d}.curaprofile`]:tm(n,r,d),"SETTINGS.txt":kp(u)});return{filename:`${l}_${om(r.name)}_cura.zip`,data:f,mime:`application/zip`,sheet:u}}function cm(e,t,n=`application/octet-stream`){let r=e instanceof Blob?e:new Blob([e],{type:n}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=t,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(i),5e3)}var lm=null,um=1,dm=new Map;function fm(){return lm||(lm=new Worker(new URL(new URL(`worker-DRMRt5cK.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),lm.onmessage=e=>{let t=e.data,n=dm.get(t.id);n&&(t.type===`progress`?n.onProgress?.(t.label,t.progress):t.type===`result`?(dm.delete(t.id),n.resolve(t.result)):t.type===`error`&&(dm.delete(t.id),n.reject(Error(t.error))))},lm.onerror=e=>{for(let t of dm.values())t.reject(Error(e.message||`AI worker crashed`));dm.clear(),lm=null}),lm}function pm(e,t={},n){let r=um++;return new Promise((i,a)=>{dm.set(r,{resolve:i,reject:a,onProgress:n}),fm().postMessage({id:r,type:e,...t})})}function mm(e,t,n){return pm(`depth`,{blob:e,quality:t},n)}function hm(e,t){return pm(`background`,{blob:e},t)}function gm(e,t,n){return pm(`classify`,{blob:e,model:t},n)}function _m(e,t,n){return pm(`tsr-encode`,{input:e,token:t},n)}function vm(e,t,n,r){return pm(`tsr-mesh`,{token:e,opts:t,photo:n},r)}function ym(e,t,n,r){return pm(`tsg-shape`,{input:e,token:t,steps:n},r)}function bm(e,t,n,r){return pm(`tsg-mesh`,{token:e,opts:t,photo:n},r)}function xm(){return pm(`tsg-release`)}function Sm(){return pm(`device`)}var Cm={model:`Xenova/mobileclip_s0`,dim:512,labels:[{name:`cardboard box`,cat:`box`,scale:.004554069886996051,q:`/vvdBAUDCP4B/wECBPsAAAP/AgAJ/AIFAgIFCfgB//4J/vwZ+wXnBgICBQMDAv8BAQIEAP70+An3Af/59/38AwDt+/0G/voFAv77Afv8/gEDAP8CBAj//AEAAf0CBQIC/AP//PoC/Q/7APwCAvr9/gYABP4A/P//+AL59QcB/AT+BAL+AQABAOv8BAIA9gT9+X/4/gQADPz//v8ABfoKCgP4AgP7CAIA+wH5AAD//f7x/fQABwD/DAb9Af/6Bv3//P74+wAAC/wC+wQE/AAABQD///sBA/0FAfr+9v0DBgb//vr5/QD3/P0D9fr/6wIC/v78/gAA/gMG/AYABPT+Afr9AwD0/wf/BP4E//r9/wQK+AIF/PQF/oH8/wX7AgQBCP/88v39/vwEA/0FBwMAAP4CBAn8+/sEBwn++v78BP0B/AYB/wb8CAMiAgz9AwkK//b8AwUGAwAABv/4BPwD/v38AgL9/fwBAf8DAAEJAfz6/wH6/fr7AwP69AEJ/AAABwIGAvz9AfsJAv4E/f4AAQD9/vwJ/P7/AwICAwD9A/j+/fz8BAECAf73/wHz/v/1BAkD/gID+P78AQMKAwL9AwT7BAUE9v4FAfr7+An/AAH7///8AQT//f7//wT9+vj6/wMD/gQFAgT/Af4A/f37/AEG+wQABAHz/wL/+gUB+P8=`},{name:`package`,cat:`box`,scale:.004464427317221333,q:`/vbkBP8AAf0CAf8GBfr+/wEAAgEI/AD/B/0EAPkD/AED//4W/APTEAL+AwUDAAQD/gED/f7y/A3+BAD7+QABBgPp/gH9/fsDBwEAAvkBAQYEBf8A/Afz/P8F/Qn+AwECBvwC//3//QIBAQEEBPEBCAL/A/8FAPz//wL59wQA/AAABP7/A//+AeX6AQT++wIAA3/8/fz/Cv4D//v//PkOCAQABAb/AwEB/AP8/vz8Bv/vAPgBBwL8CQEBAf75B/wBB/4A/PoADvv2AAgBAP8ABf0D/gb+Af4ABPr7/wD+Afr/AfUA/wL9/AIC9vr97AIF/wD4AwH8AQMIBwQDAP8EBAACBPz8//8BAf0A/fv8/wgF+QUC+/H+A4H8+P77BAb/Bf0D+wX8//oCAwMABAP9//oEAgX8/O0ABAP7/gL8Bf35/wIDBAEAAgIx/wYBAgED/en/AgIGAPwBBAL8/wD//AP8CAQC/vYC/gb9+gIH//39/P78//n8//7+9AMJ/PwBBwEIA/v9Bv8IA/8BAwECAgL///kCA/sD/wMGBAD+BPr9AQH5BwEE+/v/AwX3/v37/QALAwEBAvb5BQIFBQT//AIA/QQD+/0EA/4B+PoCAwMCAfz//QH//wD5AAP7/Pz/+QD//QIAAAf8AP8C+vf68v4F+gD/AQL3AAADAgP9/wA=`},{name:`shoebox`,cat:`box`,scale:.004289731735319604,q:`AAHnAgH++v79/vcLBPgAAfsF+AUB+AIEDQEECPnz/AIJ/vsd/gXhFgD/+gIA/QYBBwP/AgLrAQX4Af/4/v33/f7q/wUB7voIAwb6AgD7+wX9Af0BBP/+9wAPA/3+BgQD/gX6AuwFAgT5BAL/AfoBAQr++QH+9wYA/f/59QT/+gX5DQb6CPkFA+j/BwMCAgUB+H/zAQoDBgn8Afj8A/gGC/v4CP31BwMF/gD/A/j5/wPu+vcDBAP+CQYBAQT8BQAAA/r4/gEFDf/8+AgI9gECBgH6+AYAB/YLBgH8+AAAAQL9/fH7+Pn5AP3/9PsE6AH7/QT7AfT8/wAE/gQB/v4BAPn+/wP1/ggB/fsDAPv+AQAH/QEC/vAA/4L4+QL9AgEEBPj6+f7/AO/8+/8E+wUC+gMC/wr6/AsACgX6/wP5/gAB/QT9/AX3//4d/goCBf4SAO35AAAP/AcCCgH3+wL8BQL9APz6/wIJAQEC9gEC/QH+BAf8Avn//wkA9QQD8/wBBgIIBP/8//oPBf8H//j/BgP+9PgAAgD+/wQHBf79APL9AvsGCP4A/v/x/v/y+QX4BAwJ+woA+g/8AQMF/gIABgH3/fv9AAMCBvkD+fgABAL7/Pz8AAIHB/39/Pr9/Pf+AwD9/v8DBf/+Bf/++Qf++wH7+wQDAwIC+gj6+wUAAQY=`},{name:`gift box`,cat:`box`,scale:.004606707828251395,q:`AP7y/gP/AfsEBQEHBwH9/P0E/gII/AIACAECCfT7AP8AAgEb+wHjFgYAAf4E/wAAAQD7/gLyAQ/9Af76+/79+wPs/QL+9PYE/wH8Av/8/QIA/P4CAvz4+/4HAfwKCv4HAgH6APkGAPj7/QL/AfP/BAMAAP3+BAUCAP/69AMB+wP+CgAA/fwCAun9/gD9AQEG/n/3AQMFCP79/fsD//sKBQIAA//5BQIG/QP+/vr9Af/r+/r/BP38BgUE/wL6//wAAf37/v/9DPr8/w0G/AAD///+9fz7/P8DCP//+gH8AQT/AfX+/P38/gAG/AAE6AYE/QD9BPsCAAEFBAT//v8BBP7/AgLzAAUD+/4A+vf7AQT9/wAE+fX/+oEA+wP9AAMDBf8E9QT+AfoAAQAA/gUD/P0ABAf9APYD/wX//wDxAP/+AQcB/gb+B/0OBAgC/wwJ/Oz9/AEH/wT+Bv36AP8A/wj9Af79+vT9/QP9/QEIAP7/AP7+/f7++wgD//8I+gADCwEABv/9/QAJB/78//r/BAQC+fcJAP7+CAYC//7+BPn6Av76BgEC/v/5AAD7/gP5BQMM/wX9+wP6/wP5BgX7Av/2//4A//8DAvsB/voBAQH+/f77+gQM+v79/gL7/v8CAQIG/P0A/v8DAAEB//oB+AAF/gMAAwL+AgUD/w0A/QE=`},{name:`wooden crate`,cat:`box`,scale:.004413824851118673,q:`BAPnCQj8F/v5AwAMBfwC/RH5Af8C+wEN/vsCCAIA/PoIAfoY/gH4CAT8AwABBwEBAQACAfv9AQr5/v389Pj5+wHr+/8B/vgHAfz3//r2/wID/wQGCAIC/wMGBPkWBf0E+AX/A/cHAv/9AwYCBAP8/wf6APP9/gID/gH89AP//QMC/wT+A////fH9A/wCA/3/AX/9/AoGEQn/BfcLAfQPBwUE/vf3BQH6+QL1CP8G/v0AAvcEEwMFBAMB/vz5/PsG/AT6AQD8C//7BAAFAwL8AQABAf/9/AEJAP35//7+/QIAB+z3/QL6+v8G9/UA8gMH//78A/8A+f/4AP79APcC/wH6BQHu/Ab9/QUCA/37/wED/P0A+PQKAIH7+wn5//4D/gUF8wAE9v8CCAH5Av79Awb6/QL//fADAwD//fz4/v74AQb7BgX+DAUTAQ7+CQAKAfkA+wj+AQICA/34Av4BBf3//AQB+/8FBgQC/gT+BAH8AwT//fv+AAD/+gEJ+wEADQIAAQQAAAENAAME/QMJBfoA//wGBfr7BgQD/v0FBvgA+vr6BgP9/gD8Afz7/Qr0AQ77Af4A/Af0/v77CQX5/wL+/gEDAPn+///99x/98gT5/wMC/QEF/v8JAg7+/gH3AggD+/wFBAQB+wEA+wf9BwUMBgUAAgX3AP4H/QYBAAU=`},{name:`book`,cat:`box`,scale:.0046661148859759955,q:`//7mA/n4+P4A/wAEA/4B/fb/+wf7/gb9Cf3/Cv7//P4D//8E/Qnx+Aj//QEEAfsD//4CAQHz/wP+AQEB+wL/+v/sBQb+/wEABf4FAQL3BQEABPgBA/z/AvwE/wAB/gUF/wAA/QIC/wD/Af4AAvUI////AAT6/v8HAgQB+QECAwH6CAQCAfj6AuYB+gX5BAQA+3/7Av7+BvgCBQAA//sM/wADAwH+AAUD+QQB//4D/APjAgD/AgACAfz/AAXw/wb//P8BBAX/DwH9/Qf+/gL/AP/+AQIDAP0C/v8FA//++/0H//MJAv4A+QID+wD+5AICAAQCBAX7AAcDAAIB//oABAL8CP/9AAUF/f79+gL//AcE+f0D/vIHAYL9/Qf/APsD+/4EAQf/AgEB/wD+/AL6+wAEAf/8Bvz8BAP/+P76/P0CA/r/AAYE/f8V+wj8BAcD++QE/QEJ/QEC//38AgP9/gf5A/wC/fr9/gIC+f8B/vj8//4BAvsBAPwABPz8A/0ACP8EAPcHAwAIBQQBAvwG+gL+/PwABQQE+wL/AAAABP3+AAP+BQEB/Ar3AwL7BAb8Afv9/gP6AAH6AgMH/wQBAQIAAAMC/wMDAvz7+BD/+/0E+vz9AAH7//8AAAb8AP3/A/v8/f8FAf8J/v4B/gL96wMD+gP/AgH//v8C+QMA/QQ=`},{name:`brick`,cat:`box`,scale:.004480879607163076,q:`AvvzA//9IP8K/AMHAQD//QAD+QD//QUBCv4BBPkLAQAEAv0JAwICCvz9AwMDBQP+/wj++gUM+fb8CQUAB/kA/f3qAf8C8v0CBQL/BAH5+v0AAvsHAAEDAAACAAz/9/8GAP79AAP9/Qn+/gIA/PkIAgAB/wEGAwMD+v0DBvv9BwUDBP8FAPQA/fQD+gj+Af8B938FAP/+AvUB/foEAPwJAQYBAQD5AgsC/QoBAQEB/wH0BPgCCf0GBAT5/fz5+wAIAP/8CPr/EAj+/vj8+wX6/f73AfsABAT9+f36//v+AgX///UA+wEABAMF+ef55f8B/QP3BgT+/woC/gQEBP0FB/n+/AD4AgIJBv//+/v5+/0F/AMG//AH9YH+/v/4AP8K+/4EAAD7BPcG/v7+BwH+//oEAv4D9v78AgMIAQLz/wAA//YA/gX9CwEeBwL9D/f7/wH6/QQKAgMB/gUBAP0H+v0ACAH8AgP4DP4D+QAFBP0BAP0CBvf6BgMH9v//AgUEB/8ABwP+APsL+QUAAv8DAP79/PkBCPcH/AgI/QP+Avz//voBAf4G/vsEAQIE/PcF+gIA/gAC/P7+APwCAQQHBAD7BPQD9v77AAX/8wsDEgX++wAF/gQDAf79/vnxAf8BBgnt/wUD/QH+/fv+9ggA8QAE+gYFAwP6/vf7+f4E/gg=`},{name:`dice`,cat:`box`,scale:.004398568408695731,q:`BgAGC/3+DAMCBv8HAvj6/O0ACAgC//77A/36DfoHAQEA+QUL/QoCBP36BwEEAwD6+AUHAAoGCP33/wMB9/UK/Pzu/wL77Ab+Cv8CCwP5AQMAAv8A/PsEAwL4CAP1AgL/AgkGBQEDAggA/wH8A/UG/wP+AAD6/fwK/gUEDvwB/gYCBv0J/P8CAO37AwH+BPgEA38C/gUEBfwDAfsFCfcCDP77Bwb4B/z9BwYI8wIA+ADt/fj8/gP+/QX8AwPz9wEF+v0C/QcEDv0DAv/6/wAF/PsC/f/+/gQFA/z/AQsAAQEFAPwD/AL6AQYH9/cB8QIB/Av/APwI+xEQA/0DA/8M/wP/Agby+gH+//sQ+v/0B//6/fkEAfH+A4IBAQD7AwQF/v8DCAQHAvoCAvsA/gL1Avz8BQEE+wEIA///AwLwAvf7C/0EAQIF+AITCAoDB/oaBAIF9gT+BQQFAvz8/vv1AQoE/f4EARQFCQUD/Ab1/wAB+f//Avr3BAP+CP8MAwMHDv7/AfwJAQQV+wAF+gb/Afr8/PwCAwP/+AQFCAEF/f4GAwHzAPn79v3//QX9AP7/Ag/3AAf5AwL2/Qfx/wcGBf4ABff8/gEEAQIC/gT+CwUC9wX5CP0H/v8JBf78/wn8CvwH+AIJAQP//Pj+/vj+6gEDBfsB/AQA//oCAwICAPo=`},{name:`cube`,cat:`box`,scale:.004376424579169806,q:`Bfr2A/v/D/gFAwACBQAA+vUCAQMD/wP///n/D/j9+wEH+/sT/gf2DwH9AQYFBQn6/AQE/gEIA/sAA/0A+/sG///q+gP8+AQBBP0ABfv59wMEBwEC/v4IA/0ACvn7BAb5AAD8BPwF/PUBAP8DAfkFBP76BgEEBP0C/QT/AQT9BwEAAgADBAP+A+r+BAD6AwD+CH/9/AMHB/gG/PT9CvsLCQf5AAj+BgH6AAf//wIJ+v/j/vcBAv/8AgP9Af/++AgGAvz6AQADEvv/BP3/9/8C/v79+/sA/v0DDPv/AQEBBAoB/f///fz1/wYI+vMC6AoI/wL9AwED+wMJCgEABAABAf35/gfw/gb5Af4G+gD4BAEQBfkJ/vAD/IID/AD8BP4DAvYAA/wECfcABP38BwD8/gEKAPv7//cBAPoDBQD0BPcA/AMEBAQIAfslCQH/CPAa/vwC+AUHBfwEAwIA+/r+CvwAA/3+/wv9BwP3+Av7AwMDAvv9Afnz/QoDBgIDBPsAB/0GAwICAAED/wIAAQb9B/36/fgLDvz+/gMFCAD/BfYC//wB+v/9AgD5/AP4//3/AwP8BQj4A/z5+AEHBA0E/gP9BgL+/gP7/wAE+vn+AgwG+//6/f8E/voDCPn19gQBBQcM/QsDBAoD/P77AQcF5f4I+gz8/wf+APsCAgAB/gE=`},{name:`house`,cat:`building`,scale:.0045866116764038565,q:`AAT2Af4BCgIC//wO+wABBP76BAYEAgMB+gEABvoD/AAD+PgJ/wMWCAP8BAH6AAQC/AMCBAIj8/n9/Qf7BQMFAQXpAgD7/Pz7BAX/CgP6CAH/Af8C/QELAf0GBQUL8AAIAQAC/vr7/f37/wb7+gMLBgEDBQIC+vsDAAMCAv0C/QIADQsHCAMB//L+/gcE//8E/n///PsDBP4CAfsAAf8NBwb4/AT8AgIFBAIEBPn8Af/m/wAEEv8C/gf//wQJAgcA/P4A/v4MFP3/AQf6AgH9AAED//38BAT0/fsA+v4E/QEA/Pn7//v6/wQF//UD8Ab4/gAE/vn8BwUB/wUA+/8CAf79BvwFAPv8/v7+BPoBAv8E+fkFAfcB/4IB+gL7/gD7//wFAPv8APYA+/4ECv0A/f4JAQQACAED/gb9/gML//vzAf3+/gEDAgEV+v3+A/sF/f8DAgQCAwYFAAD4/wH6A/39BP78AfEA/f4B/QT1BAAB/PwDAgH+BAQBAgEJBfz/Bv/7B/8CBfsI//8CAP8CBQb8//r///0E9QAFAAMABPz/BP4E9gX9Af76/wX1/gP/AfkLAQb9AvwA//36+QEBA/wDAQMA/wP1/AAB+PQGCAQC/wQD/f4CAAD6/gr/BfoB+v8BCAP/AgL//wD9/BH89QMN+/4G+wP9AgIABQD/A/8=`},{name:`building`,cat:`building`,scale:.004575729839445099,q:`/APyBAEFDvwA+vwE/QL+BP8A/wgD/gUE/gUABAD+AgMA+PQGAAMT9QL7AAH//wH//wMBBP8i9vz6BAH/Af4E8gHrAv7/+wL+CAP/BQL//vwBB/oCAAYG//wJAQQK9/0FBQEC+wL/AP/8+wQC/AELCf8A/gT/AP8D/QUA+vwAAv4ABwMCBP///vf8/wcCAP0H/3/9//4AAvf/AfwI/wELCAv+AQj7BQAE/v4HAf/+Av7lBfwBFP/++wUCAwQO/Ab//vr3AgEDEwQA/wn++v4D/wUDAP3/AgD6//j/+AEC/wEA/QT+/vsBAQIEBu8D9gYA/wAAAgX8CP0BAQME+v8CAf4GA/v9Bfv9/P///PsAAQD//PsEAPj8AYICAQP4+v/4/f8JAwP8Afj+BAL//wABAfoAAgT8BP8CAwgD/gIJ/ff1AAD+AP8BBwQmAfn9DvwB/O4E/wgJBAQBA/z+/AD9Af7/A/v///X///z8+gL9Af0DAP0CBQH/BgABAQIEBP39BgD+Av8BBP8EAQL/AAIGAQn/+/r8AgEE9/4G/wH+AP3/AwED/QMA//7+/gb0/wEE+vcM/wYAAPn++wD//AIBAAMH/P8BAgf1/gH9+fsDEQAC+wD+/v8A///+/gj7//oCAAP+AwQEAAH/AfgD/BD+9gISAQQJ/wT+AAQDAQYABQI=`},{name:`skyscraper`,cat:`building`,scale:.004490452957904245,q:`/v75Agr4C/0B+f/19gL+Bvn++wP//AEE/AD8Agf+/P/5+fkIBAIT7wX+DAD/Af/5Av8HB/kY/vz8BgADBP4D8wLs//kB+wECBP8BA/4B+/3/Av4BAAMD+QYF/wgO9QEL+wEB+QEH+P4A+AP++f0IAAb8AgIGAP/8+wH++gD9/gEAAwcCAwID/e/7AvoDAfwIAn/+AwMFAPMAAQIG/f8OBAf5Af///gAE/wIA+AD9+AHyAP36F/76AgP9BgH2+f8C/fv9BP8FEQcBA/3+//8BAAb+/g79APv7B/X9A/wA/fsFAhAA+//1BAMCDPr88/8K/wD8BgUACwb8AAYF/QIAAPgFCQX6AAv//AYCBAABAwMABQMJAfT6AIL//f//9v/7AQIJBv0BAf/7BPz8BgP9AvkA//v/BwUCAwkCAAP6/PPx/gAAAAICBAgjB/wAC/7+BPAI+gUFAgD/B/4DAQAGBAH4+gP+AgYH/f/5+gD7Bf8D/fr/9/gBBPYE/wL+BP/9Av3/A/j/Bvz7/wD7//wEAgj++vr8AQEE9vwC/wUB+vgDAAP+/wID//v2A/3+/wYB+/cEAQj9AvUA//8M/wYE//4ECvgB/gr8////APMGDwgD/PkC+//+AfwA/wL2BP8G//0ABAUE/gUIAfsACP8H7v4N/gwM+Qj9AQEF/gD/AgI=`},{name:`church`,cat:`building`,scale:.0044426199958080385,q:`AAH8C/4B/wQDAAAJ/wH9Avf5/gkBBwkF/AT7CAD4+gT/+v0A+wQf+/4CB/3//AL4+wn9Dv8RAfr8BQAH/v0B+wftCvYF8AP5Cf4BAQL3/fT7APwDAQYA/wH/AgEJ+/UKBAf3AwH/+/z4//v++AMHBQQAAwIOAf4CAAf79wX8BwIGCgwICf0I+ev/+AgJ+gEGAX8GAQkBCPn///0IAfcNBQL6/wT99/kDAAcDAvwEAP/nBgH+Bv7+9gAC+wMNAhMB/gECA/cEEvn6BA4BAAD+AQIE+vwDAf/3AQIB8/oE+QUA/wP//P8C+f4FAvkA8wL8+wgE//n7BwUFB/4DBP4A9/v59gD2/QH7+f/+AgP+/gP+9/cLB/X0BYIBAAUBAf0DAP8IAgD7Av/7AvoG//sE/fsDAwn+CAL+/wYG+/0C/fzxAvoG/gD+AwQODfkA+/f7/fUE+/YBAwP9BfsAAP8BCgD9CgH//Pj5/f/+/QIACP7+/PwDBQAHAwIK+gQEAfsEAPkCAPYDBvoB+v8F/QkCBgr68/r8CgEB/v8IBP7+AP/8BQL/+/0HAwD//v/6Bf8C+PIABAYA/v/8//8B/v//9/kGBf/7CAH2AAAC9wD+Cwj9B/z+AP7//vz5/vkBA/75/AD7CP4EBQEB+QYFBQ3/+QcQ8vsJ9/r2AQT9BgD8BAc=`},{name:`castle`,cat:`building`,scale:.0044828892692806216,q:`BQUH/gIGBQgK/gD2//z7Bv/6BgX6AP0J/AMKBgAC/f4B+v8C9wkbAAECB/j/9wMA+AgGCf8P/gEBBAMCAfj99QLu+/8F9gT8AfkDAPz9Bvn/CgH//wL+9wb6BAkM9/wG/gED/wkA/AUDAf8E/gQKBP8H/wMB9wME+P4D/fgBAv8CDgUHBwL+9vYB/gAEAAED/38CBAQDA/T9A/8L+fkMBAL3Cv37AgAHAQT7Bv7+/fzrAAD/Cgb6+AcCAgAH+AT6CAIBAf0FEgP59g4G+QP++/7++v34BQfxAAEAAf7+/gYCBgb89wICAf0E/PQB9AAC/f0DAv34Cwb//wj9CvUB/P39AAP6+v/5//wAB/n7AgP//Pr9Bvb6BIIDBgX//vsIAwEFAfr/+gD/BQABCPz9BPUF+wICAgIL/wICAAn8/vPyCvcK/voDBQcOA/sDB/379/8DBQYC/QIDAfv5Av4EDAL5DPz9//31BAH8+//9//34+QL+/P8FABID/AEICf8CBAABCf36//YD/QL/+wUECAUC/P34BPgD+f0EDgQDAf8D/wD7+AYC+wH5Bf/7/wQD/u4EAA0BAv79/P4GAwIJ/AkGB/wDAQL7AQIE9/sBDP8DAP37AgL2/wX5AQ0A+/z6+wUPAgUGA/kA+QcE/g3/+/8JAAUI/f/1AP//B/sHAgg=`},{name:`tower`,cat:`building`,scale:.004219692053757314,q:`/wEN/fwDGP4K/QPy/wD9Cvz7/QX3AAH7+goB9v/5/f/0+PsKAwMS+gX9BQL/BgH5/wEFCf4R/gL/BAL//f0C/ADoAf0BBAD9BgADBP0E/fcBAAAA/gMA/wXy/QcJ/AAE/QP6//8I+/4A/QUCAQIF//kF/QIF+P0A+P8B9fb38QMAAgUCBgcE+Ob6BQL9AwAG+n/8/QQCBOz+AQEJ+gASDQv5AQX6AQACCQz89gD7APvt+wD6Gf/8AgAEAfoD9AD8/vj/CAQEFgD/Agb+9wAGBP7//QT9/wIHCPYGCwf9//4DAQcF+AH8BvwCCvr95/wD9vn/AAX4DAUBAgb/BwED/PgDBAH0AQgA/P8C/vb9/gX6APwDBfX5A4ICAAYB8Pr9BAkJB/v9///5Av78APwDAvYJAwD+CAn7AQgA+AsE/f3v/wAG+v4A/gAoBfj9C/UG/+4K+AMF/fkAAPoFAAEGDf4BAwIB/QX9AwL19Pz6AQQF/v7+BAD//gj9CP8DB/8HAgIEAPf+Bfz9/v0A/f4E/AP7+/r9BAcG6wMD/QMIBfYBAQf+/fgHAQACBPn2/AMH7u4CAwb7B/33+vQSAggCAQoABvkC/gTxAgQB+fQMCwsF//v/+v34Av4DA/33BwIB/QIJCgMF/f75AQH7CA4D9f4O/hQG8wj6Bf0EBAT/+gI=`},{name:`barn`,cat:`building`,scale:.004379600990475632,q:`Awv5Bfr7CvkB/QQM//8CDgsGAv4KBAQJ+AUBBvgDAPgC+gAD/AcU+QD9/QAC/AYB+Qf4/P0a+voCCAAAAvT/AAfs//n99Pr+CwEFBAr8Avv+/QICCwIEAf0EBf4g+vcCAPv7BPr+/Ab5/QH//AUCA/wLCv8A/fUDAQX5+Ar+AwIJCQgCAP0F/AD/AgMCAf8FBH8F+QYFBgIBAgEFBAILCQPs/QT+/gL//QD/+P36AAP7BfsED/oE/AH++QkB/wD8AQT6AP0GEQUE9wv3BQAC/QUE/QX+BPoAAv0C7P8AAQwIAPf+/AP5AQgD+QL78woF/QQA/foDBAsE/wYA/foC//wA/AUC+PMC/P78+/kCBP4F9gH+A/b5/IIA/gf6/f4CBP8J9P35A/UCAwT3CwIDAPv+//0E//oGBfr8+vv8/f/2/gH+/f8I9QEXB/0ADgH1CwkC8gD3/f39CPf6/PcFBgT8Avn/+/X+/gT7AgD3AAUC/P79/wD+CwcDBf8R/vn+Cf/7C/wC+/kHAQACAQEACQb1AP8ECAIBA/sHBQb8A/T/Cf8C/gT+BAT6+wcC+AoA9vUIA/37Bfv6Av8EAwcH+QADAv3+A/v0AQEB6gf+/gQGAwf9/Pz9AP4A+gwH/PcC+gMDBf4B//r+Bff//gv8/AAI9vYK9v39AwUBAvYEDAE=`},{name:`cabin`,cat:`building`,scale:.004372104885071281,q:`A/74A/0DEgUHBQMGAQAH/gQGBAEKAQYC9fUABgL/+P0F9vkG8wAeCP4D/v///wf8/AEBB/0W9v4FAwEFCAIB///r/gADBfT5DAUDBAMEBP8AAPwE/AsIAgL8BQEd+/8F/QQC/vsD+P78/wX9AAULBfv/DP0H+QP8/QIF+/3/AwT9CQYGAAIAAfj5AgH+AAYDAn8DAPwJAhD6A/UDAAQPCgb49AH+AQn/AQP99/sEBf75/AEFE/wEAgP2AAf6BAUB/QH+/v4DEvgE/QoECgL///0L+P0DBgL+CPsDAf0BAgoD+u/zAgP9/QAD+QIA7wL+AP0F/fz0CQwIBgb9//36Avv8AAABAAAA9P8AAf37CgUI8/sHAPgB/4L6AgP7/P7++/IM+/sCAfv1BP/5GP8BAwAD//YB/wIF/AX0Av78A/j1/gr3AgX/AvgRAwICDvkCBAEA9AEEAAMA//f7/gL6/PoAAwP8AP3+BAD+A//2AfsF/fwCA/78CgYDAQMMCPz/BQb6Av0C+P8IBgMG/PsGAfX9AP0DAAD+/PwGBQD8CvAC+wEA/AQA+/76BQf19wf3//v+/gD8Bfn5APsBAQT//gMG+vb8AgHv/wII9wUC/f4BAQQB/v/69/v9+QUCA/r8/gAIAQEIBPwHAgD++A/9+AAOCfIH9gYBAQEMB/oDDgQ=`},{name:`lighthouse`,cat:`building`,scale:.004347211732639102,q:`AQIU/QD5/vsJBAQA+Pz+AfH99Qb//wAB9wID/P78+AX0/QABAvwh8Pr7EfsA/vr++woEBfsV/AMBA/0D9gL+9wLuBgUB+QT6AwMB/f0BDPgBAgAE9QP98gP2BgIYAvr8AQb0/QsI+v0A+wIA/gT6Dv0I/wUE/QAC/f79/QD4AwMEBQoHBfwE+Of++/4EAwECB38AAREFA/b/+/wCA/gHBADyBAYAAgIIAQv0AgD4AAb8/QD9DvsBAAX8/QH/Agr8+/cC//4CEwEAAwwIBP77AQL/+/v2Cf76DPUBAgD+AQP9/wID/gL3A/wDAv4G+PgC+wAK/wT5AwgCAgEEBPoF//36AAX/APoI+vgBCfj/+P73APoE+vbxAoII/AIB/P39AwICA/MA+/wA/vwCCQUB/fAG/w39+v7+AgUC/QP/9wHqBfwF/gj++/oT+vYDAAP79PkC/AAB/v/7AgEJDQIFCQcCB///Awv8/wb5+QH5BAH++wED/AAA/Q4CBAYFBPsF/wQAAfv/Ae7///0B+/b/CwD4BPn6A/wC8/z8/QcF////AQYB9vYA/fz9/v8A+gL6+fj//wYAB/n++f8KAAcCBAMICPUBBf31/v0HAP0FDAEFBQAF+gIDBgUA+gP4BgP//QICDvoFBgIAAwT9Awr79AAF/QQE9AIABfvyC/gAAgQ=`},{name:`temple`,cat:`building`,scale:.004219128390935462,q:`BQT6B/oB+AEIBPUFAvz/BgT5+Ar/CgAM9AL7/v/9+v4D9/wN/wUp/wD9C/729vcA/f4A/P4W+wP9AAAE/gIK9/7s/PsI6P35BP/7AAIC/PwACPsJ+wMEB/7+AvYJAfsL/gP0AfwCBvL9BAX8AgoUBQX/AgIIA/oB+gME8fkEBf8CCwr/B/v+//n//Qr//QMB838JAv4G/vH//AEIAv8ADgIFA/v68gMCAPr3Av33/PvkCAX5BwL3+gMFAgIH/P0FBP0FCPsLE/z+8xQAEP4J+gf+9fX6CQD5/gQD9/kC/AL5CAH9/QUD+PwFAvX+8gIJAP78+gT3Dvz6Cv/8//wA9v8B/AL+/Afx/QIC+PkBBAkE+voA/fX/+oIE/wYCAfoEBQAOBgf+B/z7A/oA+P0ABf39Bfz8Cfn9BAQE/P3wBfPrAgIBBfb8/wMLA/v+A/f0+fUGAf4GAQX8/v38AgDyCAb9DPj/BfwC+gP6/wX8BAH2+wL8AQQD+gYE+wUICfgGDP7+/QX6BPIEAwTyBQADBQL/+/z9+wD/+wAQAAEB/AEDBf/6+AAA/Pv4CQH/BAcF/fQECgoAAvf///oJAAgE+v4BBfT/BQHx+wH8AgD2BgsAAQP4AQABAf3/Af3+Aff99/kBA/sFCPn9/Q4DAwr69wMb+v76BAEAAQX+CvcADf8=`},{name:`helmet`,cat:`round`,scale:.004487548287459246,q:`BP4LBfv/DP4GAP/+AAX5BfgC+gX+/wkAAAUCBP/9Af/+/gbs+f/3CAb2AQAFAQEA+ggAAQT7Agj/CAEC+/4E+QTuAPoB/fkBCAICBQD/BAP+CPr/Bf8BCP4V/P//+/7+AAUAAfQACAkB/vwC+/kE+f3//wIC+P8CBAf9APv//vv+CAUAAPv5Auv7AwgA+foA/H/4/wIABvsAAfX/A/r5CQX9/gH5A//9//8H+ggHAgTsBAMDB/8B+/z8AQAL+AH69wEDAwwGEPYAAPn1/P76AQUBAf/9/QUHDPD6/QH7AAABCPf4BP7/BQb8AQIECAII/AEJ/wL7BgADAQP//QUB//n6Bv78//75AwP7Afj9+wgB+v0D/+///YH8/QP9+fwC+f/+AP4A9fr+BAEJ8/79+vr+AgQA//v9BQL3/gL5BAEBBAkG/AQB9P8Y9v38/+wQ//cEAAUIAQcDAgD6Af0ECBcBAPwA/P76AgkA+QP+BfsC+AP/Cv74/wcD+QAQBQX9B/wAAQoFAPIR+vr2+fsIAf/99/b/AwH79QH9BPz+9v76Bv4J/AAA//4AAfv3/fr4Av/7Av8EBAcA/v4CAf/++/8B/vwD+gfvBAL8+Qj+BAoEAPgE9wL6A/v0AQf6AfsA/v4B/gv+A/79/QL2AAT87wH4/AMCAgMBA/wJAvz//wE=`},{name:`motorcycle helmet`,cat:`round`,scale:.004507717185133086,q:`AwAIAQL99fsHA/oDAP/5A/YE/AH/BQUDAQP/Df3/AgEGBQns+//0+//0/v0DAf8E/QX//wMD/wP+B/8C/P3/9wjy/fcG8/wBAf8ABP0BAwP8BP4DBf79CgEbAgEG+wID/gUB//YCBwUB+//+/fsA/f/9AwAE/AIABAgAAgADA/v+CQkH+v34Afb9/gMA9v0D/3/4/wP8CP8CAPj6APr9EPr/Bv3/AP37AgAF9gkHAAPyBQEAA/0I/Pv6/wAQ9/4A/AEBAwwFDfQAAPP49fz+/wUC/P/8/QICBvH7Af/8A/r/Cfr6CP77BP3//gUCGAAEAf8I+QIBBQYFAQX/AAMAA/v1BvsC/Pz9BwT3Avn6/gYC//0E/fEB/oH+/QH+/f7//vz/Af7/9AIFAv8G/AD9+vYCCAcB+gb/BgP5AQQBA/78AAwF/wME9AAT9f8B/fIOAPsDBAYH/QcA/gED//kBARz9//78/Pv5/Qj/+QL8AvgC+f8ABQH3/AQB+QAVAQD5B/4BAwEC/PUV9v76/f4HAwL++PcDAf79+wL+Cf8A9/z6AvsF+AP//QH/AwT7A/v5Af35BAAF/AUC/wD4AQX8+gT9//gD+Af3A//+/g/+BggDBPv9+//+BPn5/wQC/vwCAAL9Aw38CP4BBf76Afv+9/3vBAgDAgP+Av4D/gIA/v8=`},{name:`bicycle helmet`,cat:`round`,scale:.004391052122191181,q:`Bf0IBP8A+/4ABP8GBgT9BvID/QMAAwcE+wr/C//+BP0EAQXz+v7u/gT2Av4CBAEE+QwEBP4EBAL5BgUE9fr7+gPx+fYF8v0CAfn8B/r7AwP9Dfv9Bv//DgAZ/gAA9v7/AgICAfQEAAcA+P8G//kE/P8G/gX+9vz3DQX5+/v9Bfr6D/4D+P35//T/BQUE+gAA+n/2AAMEBAEA/fIBBAD5C//8BQH7BgL6/QEA+wMFAwX4BQABBQQH//v9Bf4P/P/+/wQJAg0GDvD6B+/5A/oC+gUA+wH//QX+A/L7AgP//P7/Cvr7/wMDCQcACvkCGgEF+/gN/gIC/QcIAAUEAwMC+vn1AAgEA/0BBwn6APv9+gsD+QEC/fECAYH6AAX89/79AgL+AAID+/z6BP0I+QIB9vwCAgT++QP7BQYAAgIFAgL9AwIL+f/89PwX+//+/O8Q//sB/wMD/wkCAgH9/gMAAiH/+v79/QT/Agn/+QD+BP399wD+/QD1+wP/9wEN/wT9C/79AgIG/fcO9fj3AvsG+gL8//YDBgv3AQT6BPr99/r9AAAE/fsA//4AB/33//32/v34/v8HBAb5/f/1B/77+QH6/vwC9wb0AQT9+Qn/BwgFAv8E/wEAA/r4/wn/AQMA/fn9AQsAAPr5AP38Bff69f3xCAYC/QIEBP0FAvr///8=`},{name:`ball`,cat:`round`,scale:.004483675862860492,q:`/v8CDf39GgMAA/0J/AD4/f/6/QUBAgMHAAD9CP4HBAL8/AT8/g79CP7+AQEDAQQF+wgC/wIDBAMC/gMAAPsJ/vrsAAX5/f//CQUAAP76/wMACP4DAQUDBv4T/gf1+gEDAAME+P8A+wQAAv8A/fgKAvz9AgP6/P4HAwH5/f4E+/sG/QP/B//+/ugFAQD///r/A3/+/QICAwEBBPsEAAEDAwT//gT5AP/++wAE+v8G/gPsAPcEBP8DBwQF/QEJ9QP+/AAF/w4CEf/+/PL6+vz+/QD3AQP9AAYADvP7/v4AAQH//gH9Afb8/AgEDfcF8wIJAQEB//39BgEJAQUCBAQEBvv/Af70/f0B/v4A/gH5+AcM+/oC/u4AA4L//AIC/f8EAfwFAgIC/vwFBQIC8f0BAfj/Avr99vYG/fgI/P8B/P/8AAQIAQcA8AQZ/wb5CekSAA4I//8FBP//AQEEAfz9BBQBBQICCAD9AQj7/AX8AP3/AP79C/38BAn8DAIJBgP+DAEE/fcAAvsM+gH/AAP4/fv2AfYEBgD/9wD++v7+Bvr7//4EBf4C//4CAf39+/4AAQT4AgP9B/33A/4JAwQAAwgC/QoCAAT/AAH//f4ABwIAAPr69QfyAP/6/QX+/gcDAAEDAgb//QT5/vf9/QMG4gP7+v0EAAgCAwYFAwL8BPo=`},{name:`football`,cat:`round`,scale:.004472044509226882,q:`BAoHCf8BBAMB/vwV+/3+/AL+AwABAgQB+gQADPsJ/v4C+gT7/A0CAvkB//j8AQD9AQgCAvsK/AIBAwQL+/kEAP/vAgb67Pj+A//5APX3/Qb9BgEFAgMB/gMYAAT59wUK/gQB+Pn//wD9+AH9APoHBfcCB//++gQA//3+//38+/8EAPQAAAEG+uv///v/B/4CAn/7AgT8Af74AQD8AgAGAgYABf/4Af7++/0GAQED+f/4//wA/QL+//wB/wX79wAB/AQE+wsED/f9/Pv2/gEEBwT5/gP9B/3xDfb89v79Bv/+AP36AvsAAQcDA/YBBf0HAv0G+vr+CQcG9/8DB/wBAP0AAP/7AP8M+gEA+/r4+gAGA/8IA/D6+4ED+AIABQQICf4GBwD+AP4IBQb+9f8DAPwABv0C8gcCAAAL/fwHAPv1BQYMBAUB7QIb+//9/e8R/RQAAgMJAf33AgYABAAA+RIEB//3AP4BAwQB/wQD/vr/BP/9Afv4/gX3CwIGBQj/BAP9A/X+Af4E/QAA+fv8/wH/CPoHAwMJ7AABAfv+Afz6/v8FAP4G//0EAQECBPoEBwj1AwUDAP8BCf/zAAUFBQMFAAkE+gf4+wYE9AX3DgUBAP799wH2/P37/AT6/QACAf76/f/9APr7/vj7AgED8gf0AQACAwUB/QIEAQUDBgE=`},{name:`basketball`,cat:`round`,scale:.0045366273151607964,q:`AvoKBQj6BwUC/wMWAfoAAQT///38+wUF/wb9DfoH/gT+/gP/AgQD//X5/QIA/AQA/gj/BP8J+AECAAYAAfwEA/3t/wD68fwDCAP7Avz6/AH/+vsFBAcDAAQYAAL99AQEAwL/+vcC/P8B+wL9+/kIAvv+AwD/AAgGAfwA9f7//f4FAAMCDP0FAesC//n/AQACAX/6/AL8Bvv//QEDAwQKAwX3Av4A/AH+/wj/AP8E+gT4BPr8Agj9/f3+AAYB9gQC/wUKAAb/D/T++PsBBf8JBAL2+gX7/AL3CPQB+/7/BQUA//v9BfsA+AcDBO3+BgMDAfcF//0JBP8A+v8EBwIFA/72+Pr5/QkD+gEB/vv0+QYE/fwDAPIB+oL9/P7/AwACBQYH/gME+/wAAgoA/P0D/fwFBPwD8QEFAv4P/PwO//72AAcIAQcA7gUW/f0D/fUN/woC/AQBAvn8AwAGBP78+wn+Bwb//vv3AwX8+PwB/v3/AwH5A/j6AwT7DP4AAgL6BQIBAPT+/fsG9/7//wb7/f78AfUGAAb/9AT+AgH9CQH6+wD6/f4FAv4JBgUACfoABQT4BgUDAfzzAgb3AQMD/wQG/Qv9/gT8+wAG/Ar+CwD7BP379wb3/PwE/AT//wQIA/8AAPgCAQD7BP75BPwA7/37CP4C/Qj/AwMBAwL+BAE=`},{name:`apple`,cat:`round`,scale:.0044896673029801975,q:`AP8EBfkADv0CAPwFCfz1/PAB+gIE+v8CBgD9CwICAAX8AAj9BQwKAQH4+wH7AvYJAAkFAwMR/fj7+v/9+fn9+P3v+gD2A/8BBAQJBwMA+vT/CPf8/wUDBAMOAQX2+/n+AgEE/gP++gD6CP7++fgJAAP6+wf8APkEAgH+/wL8CQL++wD9+/UFAuoAAAL8Cfn9Bn8D/vn/Afz9/f8B/AL/AQIEB/oACP3/7wEF+QEB9QPuBQP8AwIGA//7+v0I/Ab6CAIF/AAEDfn2Avb9Bf0A+gUA/gUFBAoBCfgC///8AgEBAfz//f369P8HAv357gECAgkDAwQGBQIA/f3/AvoCBfkABgH4+wMBBgAH+wL3/wcDAf0FA/IGBYL++gL7AAAB/AUJBwsB/v7/AgP9AP8BA/b/AQD+9/kC/AMK/wf7APn+/wMEBwX98gAH/QoAAuP8Ah38BAcBAAUEBvj5Bwb7CBD/Af/2Bvz3DAT8AQL//QcD/wD+CPz6AgX69fj8A/z+BgEA//n9BwAD/v4DAQf9APX7/vz+A/YDAAEAAAADBf7/+PsB+/sDAP3/BQP4+f4F////+QL9Avb9BvoA/QYE/QYA/vwD+gME/AP8+QD/AgL+/v/9/P/yAPgN/QUAAAj1CAAG/P/9AQT++/f8AfYE6wH7/AL3A/8D/wX6AwD7/vo=`},{name:`orange`,cat:`round`,scale:.004378786237221065,q:`Bf38CPkEGP4CBQP/AAP+Bvj9/f8A9wH8Cvr7Cf4I/QYD+QUHAQcT9/kAAAX5/QIHAgcCAgoD+v3+/wf5//z8+vvv//rqBf8CCf/7/f38APwD+/79AwQFBwEFAQ79/gEFBAQD/wL+AQP7CfoAAf0R/wX9AwL7/vn7Av/+/AYACQYE+fwAA/v+++f7+gP/BPv9/3/9/PgEAO8A/ff7/wD9Af3/Cfr+//0B9QACAQT99P/rBAABAgAD+AME//kM+AQAAAED/fj/DfUA++39BAAE/gH8/wkC+wr9BPYEAgD1/wMCBPkKAPb9AQAI+///7gQCBQIEBPwBCPwB//8EBvj/Afz/9vsD9voEBfz9+gb7AgEIAv8A9/L+/YL8+wT/Avv6/AELBggF//r+/AAF/PcC+gL/AgMD7O7/BfgM+wEC9f3w+gMFAAgD/AQP+AP1A+YNBBoCAgMJAwL7Avr3AgIAAQ4E/gf9/vb9AQX5+/78AgQC+fwECv3+/gD69/z8AwX4/wMEAP35Bf4L//8D/wf0A/v7Av4EAPn+CgX//wABBQMC9QMKBPgI+/YIAQEC/QP+Agf5AP73/PP8C/8R/vz8//wE/QT9Av8DAAf3+wn+DQT2/gL//wL2//r7AQUAAAb49gT8AfoFBP77/vv+C//98v0CAwf9Cvn9/f4AAwT//vs=`},{name:`fruit`,cat:`round`,scale:.004529299698476716,q:`B//0BvoECwAABAEFAv31APQFAv8C/PwCBv38/voB/AX5+A0A/QENBwP7/f8A+/8F/ggDAgIK/v3yAgD/8/b9+QDu//7uAQEABQX+BQD9APz+Cfn8BAAGCgQR/woD+/sJAwIFAAcEBAD9AvwA+/oKAgD/+v/8//oE+f4A9gP8BgD79wIB/wADAOj7+/4BB/gBBn8E+gD7BP3+AvsD/AH+AQICBPz+Bf0A8gEB+QD+/fr1AwQDAP8D/AEA/f4M+gQC/gILAwADDQD//Pj9AAYGAQb+/wIBAgb8APcA/gD8/QAHAfv7APj99gMJBfj+6Qf6A/0GBfoBBQEB/fz9/PoCCv4DBff9+wH+Av7//Qb4AQQI//gH/fEC/oL89wMBBAMAAP8BCgb4A/3/AAIB9/wG/QP5Av798f/5Av0J/wIH+Pv9+wcCAwj+8v4OAAQAAOMHBA8F/f8K/gUEBPr3BAcDAR0FAgT9A//2CAr/AQT8AgUA//8CC/8A/f4AAPwAAQQFCPwDAvsBAvwD/vv7BgEABgL9//oAAf/9AgIAAv39BAP9/v0F//oG/fsDBAP1+wD/+wD6AAP4Avf9A/n8AQb9/QIFBfMBAAIAAQgB//z6/wD5Af0B//73AfoEAAD8/gf7AP8G+/4DBQH7AwT/AO/96gL+9vz+/gsAAgEBCAX6+gA=`},{name:`egg`,cat:`round`,scale:.0044884432957867,q:`BQYMB/wAFAEFAvv+/gMBAPn68wn/+gAEC//3Af4CBQIF9wb8AQsFBgL+/gP//ggA/f0HAPwBAAQDAwIGAf8A+v3uCf339wL8DAUCAgH7AwP5Cf/8BgQE+QAJ/wf6+/wHAQEBAQD/9wsC/P74//wI/P4G+wEC//z6+AP7/f7/Cv0G+f35AQT8++P/+/n+/f4HAX8CAv4CCP/7/f8EAvv4BwIBBvz3/f/99gYD+gL5/AHu//oC+fsCAQIA/v0J+QX++v0BAAf/Dvn/9vb3+AP5/v/+/wX8/AX7CvQCAvz9BP0CAgIABvb5+P8JAfv78PsFCAEFAQIAAfcKAf/7A/oBBv/+A/v9Bf0BAwACAvz8+wIMBPv++vD+AIL7/QH/9QYC/f8OAwcFAfgFBAL+AP37+fgGAgP+8vsEBAEHAvv8+/34//8EAwAA8wQMBQACB+8I+xUFBgIP/QUAAgEACAH9+g77AgYBAQHv/wYB+Qn+Agn9/wQDDAT6BgABAAMFAQUBCwP9/v3/AP0G/AUI+wX4+fr4BvsE/P4E/gj/BP8CCwD8/QQAAPwGAvf7Av78+vkA+Qj5AQT//Pj3A/sE/AMEBQIGAAkE//3/BwX6AAH6CQf9AAUF+ALx//sB+wwEAQb7//3/BAH8/f0BAf/8AfwA4gb7/PwABPwBAAYIAwH6AwA=`},{name:`stone`,cat:`round`,scale:.004425528950578584,q:`+v78Bv4DEgME/gP/BwAAAPME9wUD+AT/Bv/3AvgL+vsE/wf8AQELDgn1BP3+AgX7/QMBAQAQ+wL7AwIA/PgH/wDq+v7++gIFCwQABfz5+wcBDPsG/wIAAPwMAAn5+/8ECQAE//8F/AUDAQAE/f4N+gID/gD+BAEF/AEFCgEABPwBCPgBBfr++usBBAL+Bv/6+38B/QQHCP0A+/78AwP4//4BBP7///YFA/0B+gACB/rtAfYB/gAACAQE+v8B+f8EAP75BwMIEgz49QP9/P///QH1BP0BBQIAAPYBAAH8AgAEBPwB/P7+//0I+e744wAIAAL2AwH9BQIMBAQD9/4E/gT9CQT0/QMG/fz8//oDAQAL+P4B+/EH+4ICAAkB/fwP+vMOBgAAAv4A+wEBBv3+AvoG+wP79wUJBP0FBAAAA/4ABPgIBwMDC/0gAgMECugFAvn/AgMM/P///f0HAwADBREC/Qj8BAX7CQj8+wcCAP79Av4CAf/9Bwf+BAECCP8ECgEFBP4FAPoF9//8AQUDCQT4+v3/AP8J9wMJ/wEBCAAC//kB+/sG/fT+BPsD+wAE+fv6/wD+//n8/wD9AAkEBQgI//UAAgL2AwL8Aw38DQX8+wAG+QYBAfn++/r5+QgDAAUAA/wD/gL8AgMF/QwF7fz8AQQAAQMABPsI+fwBAgo=`},{name:`rock`,cat:`round`,scale:.004427971802358552,q:`/Pr5Bgj7DgT/Awb/Cv3/AO0E9gAE9wUAA/z4BPkJ//wI+gn6AgUSBgTyA/z+/AD8+Qb+AP4T+gYABv//+/gCA/3t/fwD+AQACv8ABgL6/ggECf0FAQD9AfwKBgoA/gMICgIG/AAG/QYB/AEF/AAL+v4BAAMB//0H+v8HCAEA/fwBBfsBAwAC/PL/AgACCAH7/3/+BAYFAgMA//oFBgH5AwIE//wC+vkGBQQC/gMDBf7tAvn/Av4ACwUD+gP69wEEAvr+BAMIEgn5+QL/+gD7/wL8BQMABgcB/PP/BgH7AQIEAwL+/P0AAP8I+fL+7AYG/wH4/wEACAAR/AkC/PsCBAP+DgP5+gUHAP0AAfX8/P4H9v8D//EA/oH9/v79AP0N+e8RBPr8/fz9/P4BC/3+/vkH/QEA9v0CAf0JA/36AP7/B/8HBQgBAvwdAwYFD+EJAgMB/QIM+wH//gECAwIFBBUGAQL5Awf7CAr9+wcCAfv9//v+BgL7CAz9AwQDBv8DC/4CAwAC//0E+wD//QP9DQT6/fwCBQAH9ggG+wQBBAEABfn+AfoE/vf6AAD+/QMB+/39AggA/vT7+fwDBgUGAwMMBPYAAwD1BAH6AgoBBwj7+QEF/QMBAPr//PX+/QcE/QD8BgAD/v///wUE/gwE7/33+AYF/wIEBvwE/fkACAQ=`},{name:`pumpkin`,cat:`round`,scale:.004325319932201716,q:`CP0HAvj7D/4IA/b7AwD6/fT8+f3++gP6Afz3Agf+/wT8/Az9/QMX/P8JAQH5+fYKBwgH/w4F8/r5/Aj7Avn7/vrv+wDv/AAFCAAH/wH/+P3///oBAAIIAP0LAwMBBfsC/wT6Av8G+AT3BAIGAf4MBf4C/gj3Afz+/QAA/P39//4L+AYCAfgD//D9+v8CBPkDBn/3APgFCfQA+Pn3AQP8BwH//vT6Afj/8AD6AQT4+/zuAAP7BQb5BAj7Af0M9AkF+vwD/P3/DfX///P7Dfv+9AP6+wQEAg7/CPQABQgBAAgDBPME/vUG/AQI+/r48AgIAv0DBP8DBfgDA/f5//cBBgED/wAE/v8MBP35AQLzAAQGBPX8APEG+IL3/Af6BwACAP8HBAMCAPv+/wH6/P8HAf0DAAD8+PEA/wEKA/79+/vw/gIFAAcC8gMDBQb8COIA/BACBQwIBAr/Af33AAcE/RcJ/QAE/u/5AgcA//kBBgH4+QUKBP72AAD9+vYGBQX1CAQDAAMFCv8CAAH7BQP4/fj5/PcC/Aj/CgEG/vv5BAIC/AMBAv8C/vn+/QIB+fv/+Qb9Bfn8+O76C/oKAAb9/AYEAf38/gMEA/n++RED//36AQX/APzw+P35AP7/BP36AgX6BvwHDQf5+vf5Bvr99gf8Bwb6/v8E//7/Bf78+f0=`},{name:`globe`,cat:`round`,scale:.004419365267115315,q:`BP8ECPr8D/oA/vsAAvz4A/L+/QoE+wQIAgH+CP0BAwMN9wH3+wcJAvj5AAgCA/8B/woBBfkJAAkEAwED/AID/QDtAgP//gX6AAP4AP77A/8ABPv9AwD9//wR+Ab9AQn+9AH9+gIC/fsGAQf8/v8FAf8BAwUBAAAG/gT7+f3/CvcA+/r/BAH//d8HA/sHAv/7BH/4/f4ADQIAB/36A/0DAfwB/QD8AwP9/QMD/QMC+gbz/QcABvwABAQD/wYO/AwA9/sBAQcBEQD/Bf77BwX5//r6/gf7AAf/CPf8BQABAwUDBf4HA/37AAkEE/gH+AYQ+QMC/QIDDPj9AfsCBP4BBvj3A/vzBAICAP4B+fgB9QsJ+vgBAvL+/YL9/P3++/4CAwMIDAMFCP8EAP8F+wT4/PMAAQkBAvYIAAQH+QMH+/r4/QX+Agj99gMP8wACCPoI/wcFBAALBQj3AQIAAPj+DhH5AAn5/Af4/QQE+AX9AgH+BwP2A/32/AoACgYCB//5CAUEAPv7BvwG+AMABQD+Bfj89/oLBP79+PsC/fwBAfX3BP0CAAAI+/z+Cf///PgA+/78BgEDBPr3/wH//gUFAwEFBA//AAT/BggGAQMGCAj6Afz9+Afr+P0B+wUFAgf/+gQKBAsDAAL4AgYC+QkB5Av8/QH9/wEB/gsEBgb8BPs=`},{name:`hat`,cat:`round`,scale:.004539211903970073,q:`+/oJ/vwCEvsKAAL5/wH5Af4C/QQA/Qv/AwID///9+/z5AAj5+wHwEAD+B//+Av4GAwMB/P3/+gH+BAUAAfz+/gTrAv4G9/sABwIFAwIAAwABAfj//AEEAP8W/v8C/P4A/f7/APv9AgUBAfwF/voE//7+AwEA+AEECAIC9Pn6/vz8Dv78BQH7/uf9+QkD+QEC/n/3+/wGAQAF/fkD/QABBQL6BQL3/v38/gEK+v4AAP/xAAn++v0CAAP7/f4C/wIB+vr/BwUBEfkB/gAB+v8BAQP9//v6BAcDA/UE/P3/+/4F/v4BAwT4AwEA/wT+8/7///8CCgL8CQEBBAYD/wECCP/6/gP7AQL8/fz6Afr9/AP/+f4E/+76AoEA/gD7BPwBAfUB/QT5/fgABAME+f8D9fX5AgUCAPn/BwEA/Pz4/v72+gIF/AD/9f8U/Pz9/+YHBPkIAQYEBwEJBAD8+QANBB4EAPsB+/r9AAD++f/+A/sH/wP+EwP4/QkA+AMJA//7Avv//wQD//gIAPv29PsHAAL6//sCBwIA9wABAP3+/f8BAP4I//0C/wf9//bw/gL5BAH7Av4FBgYD+v4K+AcE/QEA+/wD+gH3AQT8+QH7CQYGAgD9/QcDA/z7AP38/PwD/PoC/QAD/P8B/QD8Agj67fz3AQIDBwX9BAP//f/6Agc=`},{name:`bowl`,cat:`round`,scale:.004480169044704888,q:`/g/2Bf4EEf/7A/0BAvz/AxD++AkAAgYBAQIDBP75/QP5/Af6AAT+EwQBBQADAf8E/wj/+P8EAAv1AwAA/wAF/f7q//8FAP/8CQADBv35AfsA//sCAwQCAwQN/Qj/BAkDAAYA/P4D/wEC+wYC/fsFBfsAAwH/AP0G/wT+APwB+P0AAwn/Bvv/+dcIAwEHAP8A+H/7/QECCQYEAP0E/vkF/v76/AD1Af77BP4MAP4E+AT2AQP++vz5/vwC/QUR/QEHAfv/AwcFD/7/+/j+9gADA/3//gH/CAMFAPb5/gAAAQT9BPn9/gQE+QQKB/v59AT7AP0KA/r7B/4BAwUAAP/9/wH+/fb7+voBAf//9vf5AAQJ//8A/e7+AIL6/v75AAIHBf8D/P7+/vsB/f0B9wD6Af79Bv3+A/7+Bvf9+wX9+gH6BggF////9wIU+QT+/OYR/wEEAwYBBAD///0BBAEBABD4Avn8/f/5Ag0F/wX+/fz+//8DCP79BAn6/QL6BAX/DP4E+gcBAv0O//78AvsCA//1AP0ABvv//wUD+wD8/vkAB/8GAP7///v6B/v1AQf9APb7//7/A/r2/Pr8/AkAAQIHAgQEAQAB/v0A/wEBAgMC/P75/AL7BP0ABQEDBgQABPoD/wkAAf77AAD9AQIA3gXoBvr8+f4BAP/9Bwf7AAk=`},{name:`dome`,cat:`round`,scale:.004070112085717869,q:`/AECA/QDGwIJ+gP2Av77/AL89xMA/Qj9+wj5AgDz/gD7AQHvAQINAgL6CAD3/P/+/A76Bv0IBQv9BAkN/AAEAwbrA/8B/vv7/gX+AgD6AAD/Cvv7+wf4+/wU9wL+9/4B/gH9/fgC/wL7AwH+BAQOBf/4+vwJ+/oI/AX68QUD9fn+Cfj9AgH5+eQG+AQE+fwD+H8A/gUEDPYEAP73/vn+Cgz0/vYA+/0BCfcBAwMABwPxBQIC/wT7/AcCAgcU+/r99QABAwn8E/38AAD5Af79/QH8+Pr3Be0GFfIF+Pr+/gsE/gYJAAH9+wcIDPUC9/gJBgUF9AP7CPkHBAH4+QYC/Qn++AD9AvP4+f8C/vUE9QoC/Pz8B/H7BYECAAQF8QUFAgIKBPj+9/72+QEA/f/9APUACQoAAQIGA/r+AQgH/vvrAwkB+vv/8QcbBwT6DfkM+f8P/QAJCvz/A/n6+gAJEwsB+QP8AADv/gn4/gLw/wD8B/78Bv0EABT/BAAMCvz7EwME/QEF//cE+gT0+gIDBP318vf9DAD8+QoK+fsD//j5A/oE9wEHBQD4/QoL/vb68/oIBP37BPIC+wQP+wwI+/v6Bv0ACgf5BgQB+QQODwn//P358gL4/P/5/wH1Cf//+wISAAn+/gD2Cf79/BAB4g7//gQC8/v6BggGAPr6BQE=`},{name:`planet`,cat:`round`,scale:.0042968124855221725,q:`AwH8AgT7A/4D/AL//v8CBfT9AAECAQcEBAL9DAIDAQMG9wP39gIm+gAABv/+A/8G+f8BAgMVAgADAAL29v4CBPvu/wHz/Pv8CAT+/wQDAwT7Av76BAT+AAAV9Q/+/wEA/ggB/ggH//gD/QIA/wIJ/gEAAAAB//wD+/z/+P7/Bv0B/gH7B//1/vAG/f4E/Pz+CH/9APsDCP39CPj6BfoGBfn//fz7BAX3A/4B/wb9+QPrBQMDBQT9CAIGAAMB+xEA/gIA/Qn7FAT+Dfv6+v39BP31/QL//gj4A/r8BgL5/fcABgYEAwD+9wMJDgQA7gQIAQL//wr/CAT++PsABQADAvT8AvT6+v4AAAMD//oC8wQB9/IIBe8A/oL8+//+Av4GBgAGDQQEAwL9BQAOBQX6//0B/gYG//4JAf4K9gQE/vP9+AcHBQT++QYaAgsGBvD9+xEKBf4K/gX7BP35Bf4GDRIG/Qf/+gn6AgsG9wn8AQf//AkCAwP5BQoACf7+AAD8BQEHAfEHC/kI+AH4AP8E/vz4+P0IBAT/8/kA/gT+B/sAAPkB+v8D+vT8CgH7+fsCAAwABQP//O/4AP4D/P4B/f0HBwoABQz++wcGCvYGBgr5B/sB9w73/fsB/QcE+wj9+QYB/gYCAAMA/P4D9gUH4gH4/gUEAQUA/QMHA/z4A/0=`},{name:`cake`,cat:`round`,scale:.004474160239452452,q:`+vrvAQL/AQUFBfn6A/z7AgQA+gIBAf/0BAMCBwAE/gf0/ggK/QECFQb8+P7+/AQC+gX69wL8+AX8CPv+/vX/8f/tA/wG7f76Af78BAIA+QL+BPn7Bf/9/v37/wsJ9QUH//75AgUFC/36Bv4A+/f+BgcDAgEDAgUCAQUE+fr9AAH/AfwEBv0E/uUBAwP+AQQH/n/5/P0C9PcD+vgCAQIDBAEBBAL4BAgDBwIB/v8ECv/zDAT2/gMBAQYC/QIGBwMA/f4EBAgBDAYFAgL/AAQBBAAA+fEBCgAAA//5AfwBBvoFAfQBCfz8Bv0KBPj/6AAF/wL8A/z5Bv4JBAQDAv0G/gEABPv5/wf7/wACCPv5+wUA/vkFAvH8/oL8+wX9//sGAQIHAgT4Af7+BwAABP0C/AAFCvr4CP/9/QcDBAD3+vnzBwAC/wMD8vwBBAb9B+f7+QED+QMFAwQAAgHz/gIC+xL+BgD8/f3+AgUA/gX9/v0F/QgDDvz6AgMC+AMACP8BBQD7BgwDAv4HAgL8A/0BAQn9Bvn5B/gADv77BgT9BQH/+AADAfsC+vX/Afz6BgABAAMJ/QIA/QX6AQD6/QcGBAIG8P0CA//1AAb7/AUGCwD2Bfv/9wT/BQL+B/r7Af7//gH9/g0N+/0C9/34+PL88Aj6AwQA/gj9BwYEA/0E+wQ=`},{name:`burger`,cat:`round`,scale:.0044284566180912525,q:`+vz/B//3Av7//QEFAwHyAAX//QP3//oGBAYACv7+A////gUJBQ4LBff4Bwb+AgMB/gUH9/sIAwACAwb6Avb8/ADvAAYC7fsF/P/8AQsCAwgFC/799Ab9BwMLAwz//AAG/AICAQEABfn3/f7+APsDBgUGBf7/+P3+/v/6+AP6Bv0I+f7++/wCAOr9/QT6+AwG/n8AAQEGBvkH9/EAA/8AAwT8CfoFBwP+/P79/QUBAP36Bwb//fsAAQT///4G/gD+Av0BAgIED/EDBf0C+AUJBgn5AwID/QgF/vgFAPkCAAYG/PcEAAH5A/sL//0E9P0A+f0E+PwACvgKAQQABP0C/fr9/AD/Avz9///+/vr9AvkG/PgA/PD/AoH0Av729vv//QAL/gf3BAL8AQUABgD8/P8HA/4E9wD6AAMKAv77A/z3AwML/wcE9AUP/P8JBekJ+hoF/AL9BgwBB//9BAP/CgsB/AP4Bv/2/gL9+AP7/wT8/gMFCwb1B/z9//cFBf/9BQH+AwMDBfIHAQH+AfIAAfcEAvgHBf4AA//+/wL/AQP7+gT7+vgGAfQFA/f29/oA+AcFAAUIAwL0/vj5+voE9QYH8wX6AgX2APwE+A4ADgUABfsC//3+AfgF/fz9//wG9QL5B/v8//8G//n5CP3/7P/3+AYG+wsCAQX9Dgb9/QU=`},{name:`cookie`,cat:`round`,scale:.004324645507992722,q:`Afb2Bf4CCAQFBf4AAPoFAQj8+Pz/BAL9DQf9C/kG/AL6+w4DAQcGDP73AAH9/P39+AD+9v//8QkDB/71/Pz98QfuAgMB6gP6Afz8AgwA+wgDA/z1BQUG+Pv7+gn+8wUAAf3+AwoAAgH5BgQHA/cDBAIJAfwAAwYFAAT6/wL6BQYGAfsABPgH+ub9CQL/BAb9/X/6Av0G/QD++/v8+//3+wb8AgkCBAACBgL8/QP+AgbzAvsCAAP8BQYE/P3++wL7AfkMCQsADfz79/j3BwT8/Qb4/fIEBP7+Avr3Cf37Bv4FA/37/vv5APcIAfUB4f39AAYA/wD4Af8K/gECBPr8AQIGAAf5AAIHAwL/CQH8+gQG+fcG/e8G/4HxA/73//4F/foKEgX/AgEDCAH6Cf79/Pr8CfH8BAT/Av/++/0F+fz6Bv4C/wb//gQJDgT9D+kBAA4N/QAJAgr/Avr1/wz5/BICBBD8+/4ACAH//gT6/P4CAQX/CwH+BwD6+/8HBf0ABAD+BAADA/0L/v/2CvgECvcABfr4BfUHAgH+CAEJAQUBAfYBA/8AAfj8CAMCBQIG+xAI9QD+/fn7Bvv//wT//QkD+fwBCf33+Afx/AUFEQH2APz8+wD7AgEC/fn/+gH+Afn9A////f79+f//9vD/5wP1BQL9BAkA/gL5CvsBCQA=`},{name:`donut`,cat:`ring`,scale:.004212598631701131,q:`+PsBAvEEEfz8AP4BBQD8AAAA8QUC9/8AAAH+Df8CBAj89Qb9AAf/A/UHCQH3APv8+AkE/QcD/gL6BP/7+vT99AXvBAQB7Pf/BQP9BQj+/wYEAwH7AAABDfr+AQ73/QEHAvf1BAgA9fkA+wH9AvoG+wcKAQAB//8I/AT8/fv+/v4D+Pv6/wT+++75AAb+BPsA/38D/gED+v8B8/Lv//f9BAH7//n/CAYDAgf8+gP8/v/zCfsB+wsGBgED//QF//X7BP4A/gn/DfsC8fr7BAMB9wAEBvYC//sEAfUB+AUFBvQEAQD2AQX2BPUHCvYF7QP0/f8F//j6C/8L+fsCB/b9/v8J+v33BfsBAwIHAvv2/Qf7+f76BPAKBoHy/wT67/z7BfoPCAMFAwIEB/wDCQMC9gT/Bv/y+gL++vwG+AUF8fz1Bf7+/AoA7AILDgkBDeQH+iP++AEC/gn9AgDyAwf6/hMBBg32+voA/wX8AQb/AQT8AgkED//yBwf9+wL9BvkCAAn+BP8B+gEOAfv6Ce79A/T9BPv5BvoE//3/Avv9A////P0AAvsEA//+BQT5+/MC/ggE/f78/P34/wH/9wwA+gX9+wH9BgD6BP73/wr7DQn8BP/6+QP5A/sE+QX7/gP9+PwAAQL7+QP//fzzA/YB4QTtAwIB+gMFAgX7AP/7AP4=`},{name:`bagel`,cat:`ring`,scale:.003979775849289781,q:`+/sDB/oHDfz/A/wIBQD1AQMH8AYA9f0C/wYCBwcABQYE9Qv/BAQDCOz8AAMABgAA+QQN9gsHAAj2/wH0/Pj8+gTu9Qb/6Ab//QMFAAUH+AYCAAD7AQv+A/v9CBP5+P7/A/35BAv/9Qz+9v7/Bf4F+gMTCAf49f//9An4AgH7DPsC9wQB+AQE++/19BD3APgCB38J+PcB+An78/n/Bvv8CwDxCgP7BfsI+gUF/gn59///D//7+gQEAQXyAfYI/fr6AwcG/Aj6Dfr3+vL++QH//fv+BQoF/AkLAvIHBgb/BgIG/wD5AQPq+/UJA/EF6/n/9PILCQ3+Bv0U/gAG/fIBDgUG+QABCgACAwYF6gHzAgMCAf8ABe8EA4H7Af/3+f39APQLAfgIAgP6/v0IDQQK8wIA/gT6/QEGAQII/wYK8fz+DP7//gcD6wMD/QkJCOUE+RsD/fz5BwwHAwP0/vvsABMMCRD4A/77AAQEBwYC/gL7+Q8BB/vxEP3/9gACBfoDBwICCP8A/vcUBPf4AfQD+/n8AfsAC/0LA/3+/PsBAAsH+gQCBf7/Cv0AAvr79ff4/P78+/wB/ATpBgH4+wEC+Qv59Qj/B/j9+/j3/BL8EAT9CQEBAwLvAfYI/AcF/gMG9wD7A/YD/gAN+fv98/wE5/7q+QX8BQACCw//Bgb/CAE=`},{name:`tire`,cat:`ring`,scale:.0044949270608856924,q:`BPb3Bf4CEwEGBAX8Af8GBPgB8gP3+AQA/Pb7BP8BBAIC+QDvAwQC9vz6B/wCAwAGAQQC/wAX+/z8AAADBvv8/v/v+/0A//79A/75/gL8AAL+AP0GAvb+/gD+AQIG9P4G/Pn9+QUD/wT8+/77AfcIA//+Av0CCv79AQb4+/0J+gT9BPv/Bv77/PQGAQT/AwL7/38A/wT//QEA/AADBQEDB/f9Agf5/gD5/woB+wYCA/71BvkHCAYABgIAAgD+/fsCAgAB+QL9EAIABu75/wIDBf/0AgMH/QMF//T7AAAFAgAH//wB+wj//v/+Bvr6A/wA/QEDA/v/BgkA+/0DAQIEBgABAP/4+g0AAfr/Avf/9wMH/AQDAfH+/4L9AgX+/QAABPf8CwP8AwEI/gH/8vz//v0FAf37CQX9AwgG+AD8+/rwAQAAAAv87f4i+gX+EeL7Bf8F/woD+wYCAgIA/fwDAAr9AwD9A/z6BA0A+gj3/fz+/QL+BfX9BPz8A/sLCAP/CQMBBP8DAgMU/QP+APUBCPv+//z8AvME+gUFAPj9/fv9BgEEBwX8Avv/Bf0E//79+f339vcFAgP9/vz9BQL++gL8AfUEAAb0/QT5AAoACAP4BPf+/Pv//f/8Agb+//v8Av/9Af3/+gAG/gMI/QP7/P3s//gH/wMAAP/+AP/99gU=`},{name:`ring`,cat:`ring`,scale:.004433370950653797,q:`/AQHAv39Ef4BBvwD9wH7AgED/w8E+QQEC/sCBP34//wC/QX3BQf4CP4DAPoDAgD9+gAHAfsO/gLzBQH5/foB+QPt+v377vz5AvwBAwICAQAB//oDA/v8//33A//2AwL2/v4C//4EBwH3AP4B/PUKAfkG+vz/Af79///5/AAG8AH/Cf/8APb5/OAC/QkC/wD+/H/7A/cC/wD9/fwCAAQEA/r7AAD5APsA/AQG/wIA/gHuAvoH+wH+AQIEA/wBAQYF///9AgcCEfH+BPYAAQMBBgL9AQwG+P4EB/r4/wIKAwcC/AMG+v4E+AQFCfoA8gH5AAD4CP77Cv0EAgT+/f8CAwD6+foD/vr//f0I9/r2BPwD+QP7+vD7AYEA/AL4//8CCvIKCP/99/sGBPwB9f3//fz8AfT6BQICBwEB/ffz//v6B/v+//4E/v4a/Q0CA+YOBPEG/QQLBgIA//v5/wMJ/BcC+wMAAwT2Awb9+Qb7/f//AQj4Bvv3AA7/B/78BgIADAAFAPME/wIIAAAEA/wG+vj9AvwHCwD9+f4J/wD2Bf8B/AICBPsB/f/6BgL8+P/8BPf///8DBQX5+v8A+QQE/vsK/v/+AwD4B/7+BAEBAwf9//wB+QD/AfwFAwP///4FAwcDAPr//Qn8BAEA9/oC5vn5Afv/BPsABv7+Af4CAgM=`},{name:`wreath`,cat:`ring`,scale:.004407557915514848,q:`+AACBAj+DwQIBPcB9wT7Af8F+AT/AAcD/AH/AQDzAgL3/AwH/wD8CAD4CfkDA//+/gEE/AAD/gP+BgX5+foCAA7tAADzAQD8Bf0JCQcACf/9+gEF/PwC/gL+/wUDAPz6B/sA9vwACf/5AwQABP8HAgMEBQAC/gMC/v/6/fv89f78AAP+9gL/APn89P8HAQj//X8E/gAG+wAA+wQAAv0GCgMAAgb9/PoCAf4MAPsB/AT7/gEEDAQCCAQFAv8OAv39/gP+Bw36D/H+/P0C/wIB/wD/AP/9/vj/CwH8BPgBAQMAAgn+/wr19AAFCPoD3v8C/fsNCPz7AfoEAgEB+gMBAQD6+f/5Awf9/v8BA/v9AgQJ+wL/+PQC/4L6/AD6APsFB/kH/v4D/f7//fz/5/4G/v76/QD8Cf0DAPoB+/0FAvv2AQAAAQn89AYB9AwH8PcH+P4K+wcNAwQDB/36+AAIBB4DBAL8+e36+wb5Bgn8Dv0AAAL8Bf/0CwX9CfsXAwYAAP///QcE/wAGBf74//IAAPwAB/sDAfsHAQECA/sB+/z9/wD/Afz/+/8JBwYAC/32+/sD/PL79w0CBAH8BQQF/gf5+vT/CQj7Bf4C/wj89gP2A/79/AUB9gH0AAD6Bvz6AgT9/PwGAAMG/wD97gIA8Qb4/f0CBfoDAwUBBAT7AAM=`},{name:`torus`,cat:`ring`,scale:.0037960621315663253,q:`+goE+e0DDvsM///29A35CPP++wkA/wL7APn+Awf1//8F+QHyAP8PE/cEDv36CQQJAAkD+gUCBAL+/Ar7AP8C9v/r/gr88wH+8wENAwcC//4BBQID//39Cv30AQPvA/7/AvsE//3zBPUG/f/7AP39/PEH//fyAO7+9wf88QMJBfb/Bvj7/hH4+ecCAAX4/f73+38D8gf4AgoD+gD8AgcBE/QI+Qb8/f4CAQf+/Aj1BAPzB/z9/AgCEAD+DwMO+QUD//7zAg38EfYC7Or+9/MC+Pv79AAE/v0HCvABAgEFA/4BAQcA9Q3x/AAKFfIG8PoA/fX8CPX2/QAG/AgE9gD+AP7/9/j5/A79AQX78wX9AgIL+gT9/u4K/oL7AAT69fX9DAARCwP7CwAH+/wC8/4KAQQGAwT68AEAAQT3+gILAP/sAgMCAAz/2gcgDwT+89cE/AwD+wEM/fQBAgT5Ce0SEQACBwTz/Pv9+Az7Bw0ABAYBBAIK//8ABhEKBQD8BPUJBwUDAOoBAQkMB/0A/Pf38Qb6/fMKEfIJ8gUI7Pb+DPP5B/j99/MA/gj3Cg8C/foH/Ov8//f4/QH4A/UE/wsG/AQG+An89Pj7AwUE+/j9/hEDCAH//gb8B/n7BQL3AQv+/gEE//73/wgCAQ3z9AEC3vz3/gb8DAUJCPn5CwL6CAo=`},{name:`bottle`,cat:`cylinder`,scale:.0044784315927760806,q:`/v8HBgcDBP0BAfz/Af37/wUB9wX/+wEBBfn99vz+/PkC/wPy/f/xBgP8BQICBQH8AAcBBgUB+gL7BwUA/Pz+9QLq/QUE/wD/AQQBBf79BwMJBfcFBv34/gIE+gcJ//v/BAP//fX+AwT9AgAD//gIDwX8AAL+//wCAf////4C/gL/+v//A/gB+tH/BgIHAv8AAX/+/wgDBwUH//oCAfsJBP0DAQH//wH9AQMAA/7+Bfz7APsDDgAB+AEEAgMFAP/8Af8CAfn/Efn7A/0B+P36AQQB/f0EAQAGAvr7Av36/vkB/O8C/AH9BAIE7fv88gIB/gD//gf1BQT9AgIBBf4GBgL8AP/4AAsDAf4AAvcAAgIE/f8B/PAEAYL6/P4HAgD/Agz6Bv78APr+9wP8/f8DAvkHCfz+APj+AgD/A//y/vv0A/v//wD7BQkj/gL5AvcG/vQA/wUDAf8BBQEA+/7//xj+AP/9AA35Agz//QD9/vcFAP/+DPv9A/gCCP8BAQIBCQID/vgDAv8PBQICAwYH/gf/A/r9CQIF/vwI+gH9AvsBAAUEA/4BAPv3BAL8/P8ACO4ABQAEBvoEBfsDBwYCBAgACfQC+wX/AP8E/O4FBQD9/gAC+f/7AgL3AAz2+voCAP3/BQgE/gL5/v3++gD97wMC+QID/wP9BQED+AP+BgA=`},{name:`can`,cat:`cylinder`,scale:.004460872158290833,q:`AP//AQMA+gEDBP38Af8BAQ0A9AT9+gIKBfsBAP8E/QME9QX9+wPq+wT9/vwJAQH8+QABAAr2/f8AAQEIAfv+9gTtBv4C/vsIAPwB/wT8AfgEBAACAQD99f7/AgT7/gEAAQAG+/7/Cgj9/gAF+vgFBQP6AQX+9/0DA/79AwD9/QH8AQD7Bfr//df5//33Av8ABH/5/P8BAAQBAP0HBPsMAvT9AAD6BwME/gMBBQME//v7BvwFEfoBAgEDBQEEBQL9AAABAvn+EAIEAfT6/QAA/gIDBP0CBP0KBPb+/PsA/v8A/fL+/QL/+gQE/gT57/v++//2AQL/AQQB/f8DCfwBBv7/Agf6+g36//kEBff7+wAH9f0JAPH9AYH8AwEEAgX+/wYDAwD+BvkDAAoB/wH5//sJBfwECQD+BwD+/QEBAf75AAIGAfsFAgQo9wgBAv4D/Pb+AAUF/f3/Av71A/wBAAf5Av4AAwgE/woH/gT9AfQA/v8ACfoBBfsBBgUFBf0B/gIDAf4C/fscBwME+gQH9vz6BvoCCPkACvkJCAD6BfkF+gP/BAEH+wry/gz8+wP2A/b8//7/+fwBBQH9Bwf+/wQA+P8C9wUBAQUB/e7/CQIC/QT5+/z+BAEC/v/6/Pf9APwJBwMHBf8E/Pv3/v0C7/n6+AT+AwgDAgUE/AID/wE=`},{name:`cup`,cat:`cylinder`,scale:.004490498952039583,q:`+AoAAvoEBfkACP70Af7/Bgz9+QoEAAYCBgIG/f4EAf76+gX6AgX1BgsAAQQD+v0C/AoE/vwH/AP8AgEBAwAC+QPrAwQKBAICDAEAA/79BPwFA/j8BAAG/wMA/QP9/Av7BAQCAQEBAwMBAAMG/fQIBAf//QH+//3/AgIC//v7/wL8+wT9Bfr++9IB/wX7//wAAn/9AP0BBQP+AAD/APoN/vwD/QP4AwAAAgIE/P4A/QDxBAICCP359Pz/BP4E+wb//wH+Av8IEfgB/Pb++AMABv7/CfkFAAEF//YA/f3+AwD8AfQBAQAB+wQJAgEA7gb//QD9Cv/7CQD4AgIABf0BBP/8Afzy+g79+AP9/Pn++gUH//oH/e/5/oL6/f/7A/j//gwGAv4AAfgEAf/9+wAA//cDAPsAAwH9BPf/Af/y//76AgYH+/sDAwIcAP79AuwN/Pn+/wD9//////3/+gEF/BD/Bf79/wL+AQkC/Aj/AvcD//0CDAD4AgcAAAD7BwP9Dfz+AQYC/PsIBf0BAgEABAcCAvwBCvgG+wEDAAH7CAAAAf4C/wD9//z2Afz5/AD7C/T2/wIAAvb2/fn+9wb+AgEE/f8EBAH4APz8/e4ACAQD/f/5+QT8//4HBQL9/P8DC/sDAgn/AwAA/f38//4D4gTy//77AAMEAgICBAQBAAM=`},{name:`mug`,cat:`cylinder`,scale:.00456091831988237,q:`+gb9AAD/A/kDBQD4/wEDBRL+9wID/wf/CP8DAv8E/AH7+wn0BADxAgsB/PwL/AD/+wYEAP/9/AT9AgEABwIA+wXuBAQKAf8ABgECAfz+Af8FAQEAAwAIAf////0A/gn8AQEB//8ACQMB/v4F+vgGAwQE+wH7Avv9BAEAAf74AgMC+vr/BvkA/d0F/gL5/v0FBX/3AP3/CAMA/v//AfcIAvYIBAP7AQP+/wQH/gME/v7vBgADDPz68/7/AfsE/AT7AQQCAv4FEPkA/fT9+vr/CP//Cv0EAQH///X6/fwAB/7+A/IE/v4D+AQIBQQD7wn9/wQCDf32CAIABv7+BvsBA/37BPn0/Q3++/3++wL6AAYI+wID//H7+oH9/P34APoA+wAHA/0B//wCAQH9BQP+//kHAP8CBAP8Bfr8A/71+gEAAwIF/foEAvgV+wX/BPAH/PT//QIA/gAB+v8A/PwH/woEBgD6+AX/AgQE/QUBA/n+/PsDD/76AQn/BP8ABwD7A/wBAwkB+fwJBgD8//8CAAcGBPsBB/cGAP8B/wQABv0DAwEEAAH/+gX8Av/8/Pv2DvL3/AICAfj1/gD8/AsDAv4F+f8EAgH5/fr//PEAB/8EAAT7/P/8+/wKBgX9//0ECP37AwkBBAYAAfv7AAIA6Qb5/wD8AQEEAgL+CAP//gU=`},{name:`glass`,cat:`cylinder`,scale:.004474978747330312,q:`+fwAAQsH//oBCf34APn8AQz/AwoB/wUDA/r7AP8GAAAF/wL+AP0IBgP6/wcEAAH9AQr/B/4P/AL+AwD5Cf//9ATrBQMGBP4DCv/+Af39Av0D/vwDCAAECvkD+gQB+wkBBgMC//8FA/7+AAf9A/cIBwH//gT7AAIEAAICA/3/BwH//AX+AfoA+Nn7/gP9AvwEAn/9AP8DAAUGA/79BvgICvsEBQEABP7+///+/gAB/P7zAfr/Bf0B+P/9+wEB/wUDAwT6BQEDE/f9++8D/gP0AAP9//0G/gb+Dfz9Af76Af0E/v0A+wL+BwYL+P3+7AADBv0ACAD9AwMAAQYGAAECBAD5A/76/gcE/v7///n8APgJ//sB+fAEAYL1/QEAAf79/woAAf3//PgB9fr2+/0C//YKAv38CPwDAf/9APv2/vsAAgYGBP4DCP8mBf4B/u8G/fEH+wAGAAEFBAD//gADAhAC/P8B/QP8BAsC+AL7/PsG/vf9BP/1/fgACgD2CfwDCQQBAvsA/voJAAH+BP4A/gn/+AQGBvYJAgYF/wMAAf/9//0IAgQEAgABBQD4/f4AB+76/f4G/vT+A/4B9wQAAgMEAPwD9/v9Av77/+3/AQMFAAMBAAL9BP3/Av79/f8AAAII/wf/+v/7/wP3+woH5Qn8Bfn7AwEDBQMFAAEACAU=`},{name:`vase`,cat:`cylinder`,scale:.0045014516575129955,q:`AwQAAQUCAPQD/wL6Bvv/AwEA/gH//gH/Bv3/9fwJ+/r6+Qn4AgD5EAX9Bf0A/gH/AwL/A/4L/f/9AwL5/v8GAQTp/v4EBgL8Cgf/BwIBA/wA/vsFBAUKCwD++gkC/wb9A/8C/fYJA/0D//0CAfkICAMEBAX+Af8A+gEB//4E+AEDAQMAA/0B/N0BAwQAB/z5/X/9+/4DBgL+AP8GAgMPAfT+Av37/v//AgoB+foC/QTyAgH9AgH79P4A+v4B/fz5Bvn6Af0GEvv9/fUC/wH4/wT8Av4FCAQBB/r6AwH/AfT6AfX8/PsC/AcLAvv76QMH/QMGAv/9BgUDBgP+BgH9BP/0BvvyABP//wcCA/0DBQQCAf8AAfD8AIL59/0B/gAEBAwD+wH6AP4E/wD29f4AAvcHBQP9+v38AAMB/gH9AP3y/PwG//0CAAEU9QUD/O8E+vQG/QQL/gb7AgMBAgMA/B3+CAD9AAr/AwoHAAcB//4B/f8B/wH5APn9CP/+AgD+CfwBAgIH/f8L/gT6/v0B+xEDAf4ABf4KCgED/AP8/f7+AQMEAP79Avf+/vsB/gH7/+X0//8FBQD7Afr9AAQCAv8AAvoCAQL9/QEBBf0EAPsA/f/8+gL/AP0F/gH4AAH+AQEDBQMC/wD8/wP5+wAB5gD8Bgf6/fv/AfgBBwP9/wU=`},{name:`jar`,cat:`cylinder`,scale:.004517266600150761,q:`AgQE/g0EDPkCAgH/Af79AhAC+AL7/wYBBvj6/vsC/fwG/Qn7AgL2CAL3AfoDAv/2AQYAAQL9+gf/+wj8AvwB+gfr/v4CAQcDCwMEAwEACfwFAQABBPz7AAEIBQT/BQABBgH+APj/BP//+wL9AfoECP8C/gIAAvwBBwMABQL8/AID9/4BBff8/9T8BQX///n6BX/8AAMEAgIH/wEB/wAGAvz////9/QX+AQYE//4CAP74APr+CPf++AMAAv8K/AL8//8C/P//D/n+CPn//wD5/wn//P7/CgQMBPX1A/35+fr+APIB/Pz7AgUJ/fn97AL///3////4AwIEAwUBAQb8Af/7AgT2Aw4D/vz/BPb+/gMG/wQEAPADAoH4+wIDAgYBAgoBAv37Af8H9gX7BPz+AvgGCfz9Bfj//wL8/v/0+/v1AQYDAvgGAAEa+AAD+vYJAPcE+QkBAQAABf7+AvoDAg4ABAH6AQP+BgsH/Af3/QMC/wcCCgL3BAD/BggFBfv7BQIEBP8HAPcSAgUA/AEF/QL8//oCCgAKBfkJ+wT/Af0ACQADAgH5/gb4Av/+/QL/AfP6/wMBAvf6//sC/gIC/gkDAP7/+QQAAwgD+/j2/wEA9AT9+P4G//4BAwX6//z6/wEDAQEEB//6/QH8A/8F6QAB/QQD+wD2CQQABAj7BgY=`},{name:`candle`,cat:`cylinder`,scale:.004501106232170045,q:`/QQO/AH+BAEECwAABPsACfcC/AkA/QD7BAj/6wgHAwX7/QwFBwIKAQH0Cgb++P39AAIE/wMHAvz8AQEAAv4G/QPtA/oD/QUCCAUIAwEC/f0ACPkA/QEAAQQAAgMKAPv9BP77AQsGAwIB+gMD/vb7AQgDAwn8/QIDAgb+AAP/Bv8C/PoEAAAGA9r5/P74+P8FBn/+AvoH+/0BAfwCBvUNDO/+/v/5AAAK/vsB/f///ALxBv0BAgIC/gD8Af4D/QIAAfsEBAACDvb6//r+/AL/AQH8A/AA/wAFBvwA/wAC/wj+A/kB/fv/9gUL+fr06fwE+AAEAf37BQcKAAEF/wABBf70AQDz/Ab8A/sD/wD+AgQE+wAH/vX7/4EA+gIE/Pz+BAgBAgf9/vYJBgP7//8AAAUCBAH6Bv/5AAf9/QDzAvv0A/4NBP79AgYIAQEBAfz8//YFAwQBBAL+A/kBBQYG+Bj9+vsC/wn9BAoD/Qb5A/oE+wMIAPv+AP37Dfz7DfsGAv8ABgIA+wIL+AUDA/j//gr+BPr+BvsFDgIDAQj6+wP/9gQKAgAAAPoACP/9AQb7C/wB/AL/Avr9/P0I+QX7/AsG9v8AAAUAC/0B+/z6/gT8Av0DA/8D/wIBAwT+/gH6+gT+Av4BAv0DBAAD+vL66gEDBAX8/wUCAQgAAwID+P8=`},{name:`flower pot`,cat:`cylinder`,scale:.004455084406484769,q:`BQrzBP/+BvQBAQT3Bfv/BPj9Bv8C/AcGA/0C+/oA+v/z/AYK/Pr7CQADBgIA+wD//wL//wEWA/n9AAH7AP8BCAPr/f0A/QEGCwIABvgAAfr+APkEAv4PBAcK/AgAAA3+/QAABP0IBQYA+QQD/v8C/wEEBAIE/fgD/gMF//4D9gcB/gMCAAL+/ekDAQX6/wL8/H/5+/oCBwP9+gUD+wQJ//wCAf/6A/78AQMG//v+9P7yBQcBD/v4/AEA+/0J/PwA/wH+AAABEAb+Af39+wMEBgD6//f/BgACAPj2AAAC/QHzBPH9/QEG+AoJBfX56QH8/gQHBgcAAwX/+wH+C/n7AgL6Avju+gr//AL//vcD/wAE/f4K/PL9/4L1+f79/QEA/xMF+P8B+/79/v/88/38/gD+CwT/AwL9BwAE/wb+/vrwAf8E/gD7CP8O8wAB/+4D/gIDAgT/AQQBAAL2/gIE/xf7///8+gD+/QkJ+Qj+BPoA+wIHDADxBwj8AfkI//z8CwAAAwwA/wALAgP2/vf/AhIA/vsJBv8IB/0C/gL7BP39AwL7BP7+BPz+Afz7Awfw8PP59////wP4//z0/P37/wP8APMH/gL6Af7+/f4A/gX//v8A/gEFAfwLA/v7+vv8BQP/BAQDBf/5/wIA9//89f7zAggA9wP+Afr9Bgr7/gY=`},{name:`tube`,cat:`cylinder`,scale:.004429041400669128,q:`+wIIBQUADfwFAvsAAwf+AAb/9wj+/wH9Bv0E/fv5+gL+/v37+/30BwII/wYAAgL+/gUJ/QH9/f78BQD+APsAAvzqDf/+AvwA/wQCCf/+Cf7/BAEB///6+wEAAgED+AD9Bv4D+v0H/gEAAgH///gCCgAFAwIACgH/+wP+BAAC+QT9////AgP+/eEAAAD9AQD+AX/7Af8CBwn9+v79AfoDDfj9+An6BgQCBAwE+P8H/AL+AfkBCAIBDAEB/AYEAAf/+/36BQX7EfsD9vz6/f8IBP/+AAYBBPz/AfcBBwMCBgP+9gAD/Af++v4BBgL88/8P/foA/fz3Bf8F/f0ABf8CAfn59P/x/gb//Pz8AfsE/QMG/AD+BPD9/4L8/AIE/P31BwQJDP38//8D/gIF9/0D//sH/AL7Bff6AQf7BAL2APb1Afj///8A9f4x9wH9AOgC/vEBAQUOA/kBAwD8+gAABgH+BAf//wgAAg/9/AX//Pj9/wP9CwH8AP4BBAL1CgABBv8GCPoA/QAL/QH7/wH99/7+AQD8DPwD/P8MA/r+Afr9/gECCPwC/gT8AwH9+f34+vX+/fUAAPT7+/YM/QgF+QUE/AX+///4AwP59/b/AAT/AgcD+QP1AQH9AAHy8gYA//b8/gX6/wf8/wX6/vUB7PsB+fz5BAP+C/n7Awj+AgA=`},{name:`thermos`,cat:`cylinder`,scale:.00438378786477517,q:`CQoF+wQFAP4HAP/yAAcA/gr/8gH8AQYDAgH99/8B+f77+QT5+gXq/Qf6BP0FAv4H+gL9/wD+/P74/gIBAwb5+ADsAf8JDAMB/fz+//4HAgEEBPgA/vf88gMHAQEI/wH+/AIC/PMADAUDBAUA+fkCAQP9/AL/BAL9APr8BgH7//0BA/v7/gL9AtT//AL8AQX8/X/z+gUBBPv//AQC9gEHAPUE/gH6Af0H/gwF/gH+AAEBCgP7CwEA+P4CBP8C+fz9/fwE/f4IEAADAO/69QD7AgT9APAA/QL+Bff9+P76AgD+/ewHB/n39gAB+Q///P4G/gEHAwL5BQn/Bfv5+/8GAP76/Pj1ABT9+vgEAPoB/wYD+vwFAfL8A4H8+gEE+/f5AAgJBPf+AfsI/wT5CAb9/vcIBfz8AAcBBfv6Bvv5+Pz5//sEAPgACf4Y/gcE//cA+ez6+gACAf/8/QL+9v4E/QIEBQX79g78AQ0F/Pv+Afz7/gIAD/4HA/kDCgEIBP/5B/8ECAD/+fwdAgH9BPwA/AoEBPwEAfkHAf8G/v8B/wD7AAD8CP78+QT6/QAD/Pv0//T+AgIAAfsB/vz++gMFAQX7+fkD/wT5/wT7AO79DPsDBf79+gEAAAD/AgTrAf39B/r5BvoJBwD/Afv5/f4A+QIA/wME+wQCBf4EAf0BAf4=`},{name:`person`,cat:`person`,scale:.004524278359150324,q:`/f/8//4BC/j+Af8NB/3/AQf6/AUA/wIE/QD+C/8HAAUEAgr9BP8KDgb8A/3+/v7/AgEDAAX6BfYDAQD+/QIF/ADrAAL7CgD/CAD9CP78BPr+APwB//0GAQL6AAX1/wIF//3/AAcF///6/wAA/fsJ/QAA+gQA+gMB/wAC9AL9/P/7+wUD//j+APL+BAIEAgD9AH/9//4IBvwD/Pv7/vv4AwMF/QMBA/3//vsFAv8C/gXoAAH+EAL/CgAD/wD2AgL7B/8CBPr+E/cA/v7++f7/AwH9/v/8AgIDCfYB//oD/voBAQUCAf/7BQH+CPwA+AP7/P/+AQX6/gQAAP8H/f7/Bvj7BAD+AfwF/wH9AgH//gEC+vsD/Oj6AoIF/gH5/QP7//4CBP/6AfcB/wb/Dvz/+P4KAgUABPUCBP8A/gID/AH1/gEDAAH/DAMmAv0A+9AA+QUB/wAH//4IAgH8//gFBhADAv36APf+APv+/QMC/fr///wEAvr9/QECBQAC/wL/Bf3/AgX8+vf9AQH+/gv+/QwA+/cEA/8B7/8DBAD/BQEEAf4E+wAA//z5AP37/QMDAvb9/QMB/O7/AgAO+wP9AAMDAv//AQT+AAMDAfQB/AMC/wH/BAD2//77AwEC/QD8+/4BAgUBAv8DAQYB/wv/6wACBPj9/wr///8HA/v6APw=`},{name:`man`,cat:`person`,scale:.004624520230481005,q:`A/z6AAUDB/n+A/4NBv79AgT29wIB/AEB/P3/AQAD/AQAAAj6AAIVCgQAAv7/AAACAgX//wL8BvcE/gH8//8D/QLu/wP4CP8ABv4BBv/8Bfz7A/8A/PgEAAUAAwTxAAMF//oB//wFAAH9AP4C+/0GAfwA+wEB/gD//wID9AD+/QL89wEC//39APD9AwMAAAQABH/8//4GA/oBAPYB/ff/CAYA//3/AgL9/QECAgX+/ADvBP4AEf7+BQEGAAHvAAoAAv4DBwH9EPkAAgH8+AIDBwMB/PcCAP4DBPEC/vwB/vwCBAUDAP8ABAH+A/wA/P7/Af4AAAr5BAT7AgL/+wEBB///B/v4Aff//v0AAAAAAwAB/AAE/Ov9AIIBAgD7/AT9A/kA/QT4BPoD/QIACwP/+AAGAAkEBvQABgj//wT6/QH3AAME/wH+BQAjBP8C+t0G9wkB/gIIAQEDBAABBvwBBwsDAQD++/ADA/v+AAL/Af3/AP0FBv/6AwAGEP8CAP8CBv3/BAQC//3+/gH7/wf6/g0A/fz9/AMF8/3/Av7+AgMF//4A/wIA/vn6AQH+/gMCCO77/gb/APf+Bv4DAP8BAP///wUBAQMBBwMA/AH/AQAD/P/+AwH6//v5A/8D/wL7AgMJBQH8BPoBAQUAAgwA9wIEBvP+AwIAAfwDAv77/Pk=`},{name:`woman`,cat:`person`,scale:.004514361460377851,q:`AfsAAAP/Cfv8//wPBv0CBAL4+wn//v4B+gP+FP8F/wcK/goBBAUGCgMABf8A/f0A/gQC/wT+A/oEAwH+8QIEAQbtAwLyEwECB/0GBfoAB/z9AgEA//z8AQP7AAL3AAIC/v4A+/0F/gD5AAIA+/0DAPz+/f0A+wH++gEC+QECA/78BQQC/gP//vYCAP//AQIA/X/8/PwHCgj//fcC//r3CwAB/wEAAQH8//7//fv/BgDgBwIBCwD8CP8E/v/9/gf/AfkGA/n9EgEBBfr/9wICAgMG//7/AP8IDPYC9P0DAf8DAwUCAP/+/wT/B/oD+wAABf4AAgP7Agf9/wD/BAIEAgQCAPkGAQcBAP8BAv4AA/8B+v4G/u0BBIL/Af35AgH6AgwGAgL8BvoF/AP8B/8C+wAGAf4D/vkCAAcC/gX/+QH1AP0IAAcDEP4P+/b+AtX99f4C/AQD/gADA/79BPwEAR8ABP37/u8DAf3/AgH4/fwDAfoBAgH9/fgFBQL2/gEDBgD+BQwD//gH/gIBAQL8/wgB9v0E/QIC5P8IAQEAAAMBAf8GAwEBAQH4AgH6AwQHCP4C/v0ABPj7//wQ//z8BQAFAPYA/wX9BAQB//YA+f0B/AP+AQH//fv5AQD//wP8/wMEBwkBAfwCAAf//gr/9QICCQEBAwT8AgIEA/75BPg=`},{name:`child`,cat:`person`,scale:.0046546309013066325,q:`AQMF/QADBQAF/gYMBwH8/wH9/QEABAQB/vz8Ev8D+gEG/wgJBwcIDgQB/AH+APz+BQT8A/v2Av7/AAn+9An/9v/uAP/8Cv4BAQABBfkABPv/A/z6Af8HAPwBAwn4AQIF/wT//AAE/wP8/v0C9/wD/QH++/v//P8C/gQE9AL+A//8/wIEAQAEAPcBAAUEA/z/A3/8/gIC///9/QAA/fj3/vsCAgX9BAME+wL/A/kF/QDiAPv8EQD8AvwEAvr+//3/Av4AAAMCEAb7BAEA9wEBBQICAfsG+wMCBf39AfoEAv4D/vz5AfsG/gH/AfwF+AIHAfr8APz//QIGBPkB/QIBBf/9+/r/BPkCAAEDBv0DBQT+AwII+e34BYL6/gD7/P39+AQDCf/6AvwC+wMDBAH9+voEAf4BCv4CAAAC/P8AAgP+/P0E/wb6AAAXBfkB+doB/wf9/AIG/gAJBP8EAP8ADBP//f37/fQBAP4A/QMDAfgE/AADB/b3/Qf9CAP/AQb7AP/+Bgn/AvwFAAH8/AYDBgYB+AD//v4F+P8CAwMAAwEA/gIBAP7+Avr4AAD6AwP8Cf31//39//QBAf8IAAX8+QEB+/0AAgD9/QH/+/b+/AP5AgQA/gH8/f/4APwCBv8EAv7/Af3+AAABAgb9+wv99v4LB/r8AgEDAf8GBvwBAP4=`},{name:`statue of a person`,cat:`person`,scale:.004412279354305718,q:`/vkFBAD+/vwB/AAFDQEAA/36BAQB/wP9/f8D+fwDAQH1Agj6+/YPBQn7A/r9AwH9/voD/AH/APkA//37+PwK+P7vAQD/+P3+BQH6BPIA/fz7A/sE//8KBv30AAbxBwAFAAEG/AMABgD89wQF/gAJAgYA9wYI+wIE/f8B9P8A+P/6/QL//AH8//j+CAT5C/0C+38D+wUCCfID/f77AgT1AQT/A/kCAPsC+/gDBQH+BwHmAAP5EP/8DP4F/wIC/QQABP0A//oJEQz//wwDBgH8AgT/+PX+BfgDEfj+/gEB9gb9AgkAAAP+CAD5AfQE/gAHAAH5/wUAAvUD+/8H+f4CBfv8Af/1AQoFAvv8AQH8/AYH+voA+O///oEDAAD+/gH///wCBf38//38AQMCA/4BAPsGBQ/7AvMCBAMAAgL+/f/8//v+BQH+EgMVBfsAAuD2//0B//wMAAQABQAD//8FBSMG/wP4AwwB//j9/Qb6Afv2//oG/vkAA/f/Av0BBgf/BPr9/g3/+gMH/wH0//4C/wj9BvYCAf8C9f8CAf/7BP0DAwP///0BAPr9//wJAQABBO/8A/8H/vT6AAQE+QP9/f8IAf38AQP5AP4BAhEE/v/6+vf5AgMF/v0B//j+AAT+/Qf8BAIIA/8A+gwC+x0A9PoN/gP8+AP5/vsABwf7+gM=`},{name:`full-body photo of a person`,cat:`person`,scale:.004418578204207533,q:`/AT7A/7/Ffv9AQMSAfz8Ag33//v9/gQAAwH/9v8AAwEABAP6/f4BFAQA/wIFA/8CAgEG/AHs/vgAAv0A+AMD9/vt+v8FD/75BPz9Bf4AAgH9APn6AQICBf/s///v/P4D//wBAgv+/fv2///9AwAMBf78+wL++/8E/wH9+QUE9/3+9QMCAPz8/QL0A/z3Bf0BBH/4/vsDBfMG/P78Af0D//wAAwT+AAED/P8BAPsCAQXtAwX8GgT+CP4C/QH5AP8A/gQC+fUFEf79AgAA+vwBBgMB+f79AAAAE/X8AP7+/foA/gn+A/n/CP/2AwIH/f7/AvwBAv7//f3+/QIGBAIBBf8DAAH6/gMKAPr/AQL8/AMJ/vgF++39A4L+AQD5+wD9/Pv+Bf/2APr/+wMDDv8C/foJAQn9AvoCBv8D//8G/AX++wQCAgIBCwMaAf0CA936/gYC/vwC/v//BQX///0BAAUBAgj3Af79APv//gUB/v0BAfoJAPn+//L+CQH//v0ABPr+AAX7/fz7/v/9+AD/AgL6APsCBv4H8P0BAgEDA/0C/gAA//35/vzx/wH4+/wEAu/++woC/PEB/PsY/AT7/gIFBgIAAQMHA/8ABPT/AQH8+/z6AP74BAH9Av79//v99/v7BAgHAwACAgn++CoC+AH9/Pz/+wr//AH6BAH5AQA=`},{name:`superhero`,cat:`person`,scale:.004394646704666258,q:`DAQY+Qr69/4B+wMCBP77//cCBf8C/voAAfkACPv8BQwCAwkCBQMLCf0BBPoL//kB+AYOAP3t//MCA/z88/wA/APyBfz/8P75AwAJCvz/A/v4AwIE+wQJ/wIA/f/3/wID+wH3+fT6/gAB/AwC/v0JBwT6/wIAAgf8BP8E/wT5AQIBAAEE9v3+AP3/AAACBf3+9X/9Bgv9+/L/AAUB/wMCA/YC+/j6DPv8Av8FBQH79ADsAvoDFwD4BwIE+gPv+g3+BPn3/fj/D/36BAYEAf4GBAL9+v3/Bvv8Cvf7AAIG+PwHAwT8CAAG+wD/Avn6B/j6+f0CAAEA/f34AvwDAfcACvz7AAQHAP78AwMABQMEBP/8AAYLAO3+A4L7Bwz5+gL/Avr///3/BfkBA/8DAgcH+AAG/QED9foCAQQICPz59/71AgsF/f8BAAYcBQb/A+ED+w///wUDCAD9AgAC/AMKEAcBAwD2/vP4/f0F+vsJ+/78/fsN/QACA/b4/f8D//7/A/cD/Pf/AvsL+Pj2/gYE/Av7/f0DAPoJ9P8EA/gBBv7/CPwCAv8FAf3+AwcC/gj2Av0FAwT1++4BA/kG+gD6AwIDBgT9Bwb/AwII/PwFCPsD/wIG/QX3APoEAQEBAwAE/AMFAwQGCv0E/QP7+wgC9v3/BgAF+wf9D/wACAACAwA=`},{name:`soldier`,cat:`person`,scale:.004475845126655158,q:`BQAKAgP++/75/QQPBAj9BAH7/wX8+v/++AEICv8C9QL3/Ar8AAIaBQACBf0DBfsGBv7/A/z+Avv8Av/3/f4JAQnvBvv8/gAEBvkDBAH/CgH+AAD//wMBAAUGBwjy/AEHAAf6BAT+/P/9AgQB/PwB/wMAAv4E9wH7AP0H/wr2AQUB/wj8/P/8BPP7BQIB/AP2CX8D/PwG//wF/vv4+v3/D/76+wD9APv+Bv4DAgb8AQD2BwH+EfcE//4EBQDtAf0B+/z8A/7/Dvv9/Ar/+/z6BAL/9/gBCAAFCPcDAf/++P0GAwEDAf7/BgD6/gH6/QH9AP0CA/8C+gIC+QEF/v//CPsEBwD4CPwC/gQDAgD+/QT/+gMJ+u7+/4H6A/v68AME9/4ADfgAB/77CAMGBwAC9vgCAAAABfP+/QgC/QH2APoFAwMEAgHzBP8h+vUL/eEJAQQK/wAHB/wFAf/+Cfv/BBH7A/z/9/8BAAD++P4ABPoB//sGAf75//4AAPkNAwID/gD8CAH8CfcD+P/++f/7AAkD+vwB/fQD9gcB/P79/gP0Cgj+/gYAAff5B/wB/gUCBf39/QL7+PcEAfoE//3+/v4H+fr+BwLyAwUH/AsC/wP6/fv8Afz5/Pn2AAkAAgQC/wkEBP8GBP///QgE+g/9BQAKAPkD+/8AAQP/CfwECAU=`},{name:`portrait of a face`,cat:`face`,scale:.004358997495155635,q:`/wD0/Ab/Bfj7Af8HBAX8Bwv7AQAA/P8CAf3/CP8G+gb/+w7vBf8TCAn7CP7/+AQH//0CBPoDB/sBB/789wMDAADrAAD5Av8DBAMDAvn9//39AvsF+/kK+gIJ+gUJBgMGAP4B+QMH+wj8+QP9/PoI/QQG/gIC+PsEAv8G8fz+AP38/AcE/P4CB+n/AwD6/gD5C38E/wYDBQIDAPYAA/vxBg4F/QEB/v39+wMK/QcABADl/wL8FgACBvv+Bvz8/f/4AvwHAwYDEen+APL7+AEBA/0DAAMCAAgFEPUC+v78AAAFAg7/AfwA/wcBCv4H7wMIAvwA/wD5AgYE/wEEAgT9Bfz3Avz8/f0AAgL/+/wD//8G/AMF/+sCA4IEBAD9/QMB/PgCA/z7/vj3/Pz8Dv8B/f4QAwoDAPYBBAIC/wYC/gL7APYH//8D/wAaBPH++uMG/v39/AEBBgEIAQD5APkNBRsGAwH79esG/fr//wD/Af0G+wUCDPz3AgoA/wIDCP////cDBA4F//0J9QP8AAn6AQsE/fr+BPwH7AL9Df39+/4BAwT/AvoCBgQDAwT5+/0GBfkAAQMCA/39BwMFAwYBAwECAvoA/QYBAAT++v4C9wEEAwD5BwL6/Pr+AQQEAv8B/QX8Bf4CAf3/AAj4/f776f0BAwYDBAAA/PsEB/75A/k=`},{name:`close-up of a face`,cat:`face`,scale:.004094600677490234,q:`APr7/P8AEvv5Av4DBAT9CQT7/gYB+/4B/gT9F/0H/gMA/Q/zAwII+gj2Av/9+AcGAAMCBPsABAIGCPv9+gAEAP3n/gT+CAMFB/8BBPv+/vz8AvwG+PoJ/QIN+QcRCAIEAf8E/voF+wv+/gb9+PcKAQMG+Af//PwFBAME8fz+/wD89gYE/P4DB+AAAQT5AAL6D38G/QgEBQMEAfb8BPftCBQI/gIBAP78AgUL/Qf++v7i/wD7DvkCC/sABfn++f75AvwIAw0HFfH8/PL7+AD/Bf0DBQIC/wf/DfEA/f78AAMGAwkE/gH//QgBCQAG6QQLAvwAAQH6BAIBA/4HBQb9Bvr2BPz/BPcBAwQA+vwB/vwB+QAC/OYCAoICAgT7/AUF/fb++gD6APT6/fsAAwAD/QES/wUCAfkCBQEA/wP7AQL6/fUF/v3++gEp/fMB/9AJ++cA/v0CB/4IAPr5//gKCx0DBQH7+u4E/wD6+f//BfoF/AMBDAD5AggB+QQJCPwBBPkDBQ4C/vwP+gT+Agv4Ag0G+P0BCAEE6/4DCP39/QAEAwgBAfsEB/z+/wD6APwBB/YCAAL/BPz8AwD7AAgDAAEBAvb++wT++wH98QH//gABAQH5BgT5+vr/BgIFAAIE/AQCBgEBA/z8AQf9/PT73wIEBAADBQECAPsHCQD5Avg=`},{name:`selfie`,cat:`face`,scale:.004103266817378247,q:`+/YFAAYBBv8C/gUHAv39Cgv7/wf+APsACPr7DwAE/gD9/Qj3//sCEQUABP8I//8CBf3+BwHzAfIA/AH18/sGAvvs+wH7/QICBvcGAgcAAf37B/0MAwEMBgYOBgEDBgQD/gH7AQMGBP3/9gf9/gADAhQLAhP++wMNAwMI/P71Av7//QIEAP4EA+4CBAEF/gEGCH//BwYABfAG+wn8+/v3BAoFBgD5BQX//QEM/gH49/rb+vz/GgMEBAMCAfr8Bv8ECf/8+gb6E+z5/vwG+AT8AgH7/vP2BvMBD/v9//35+g4FAQkQAAb99gP+EP0M9AUDAwUWBgABAAP+AgMBBPn+FfQAA/37AP4C+v8A/wAC/gP++voN/ej6AoIBAvr9+wX7BwEDAg0CBPz8/QYADQMD/Af8BwYOBwb//f4FAfz9/P8D9f73BQAGCAUXBAIA+tQEBv0LBwEG//0HCvj3Avj/C/gAB/j7Bf/7//7+AQMDA/MHAwH+B/7+/QYADAcAEfj8CwP6/gP7A/b+AAr1/Qz9/QICAfkA9fUI8fsBAwj8APgBBwX+/gEI+erx/PYIAPQFBQcA/gUGBPQGCQMMCQv5+v0DAPj6Av8GAwEBC/b+/gIH/gT+CQILB/v6CwP9Av/7AQAMAgoD//z5/QrzAxEF8gUBBP74/gT7//gEAwMA+/U=`},{name:`head and shoulders portrait`,cat:`face`,scale:.004222906480623981,q:`//vzAAkHA/r8AfoE/QL8CQX5A/X/BQD+/QcC/gL3/QMCAhLs+f77CAP3BP0E/fwC+wX+AP75Avr9Av7++AUG/wPsAPoE//f+BAUGBv7/APz+//sGBPcB/AYH/gsF/v8J/f/7/PT9BRD//f79+/sF+gf+AP78+QAB/AAD8vwCA/n6AgYA/gf/A90ACvf/Agf+BH/+BQIKC/4FBAP9BfP7Agn+/Pr+Afr+/gYGAAQE/wH7+v7/FQMEBvYD/vf9AQH8AQYABAkDEO/9+vQD+/0A/wL//gL/AQUHEu8B/fz9+/4DAhUGB/z/BAMBBfQG+wD9/vn/AA79A/MAAQEC+gD+C/75Av0B/f8EBfwCA/gB/wQP/wEF+uz/A4EDBgH//P0E9gYJD/7yAPj9/Qb/EAL9+fcGAgQD+wYABgP8AP3+/wb2/fYE/v4GBgAb/voB/ef+9AP++QQD//4HB/z8+vkDEBQFBvoB+OYJ+/r+/QADAvoD+AMACv35BAz//gUGBgEH+fcEABoM+fsJ9wX9/wX+ARMF/gEBAAEL7Pj9A/4B//sA/QEFCfv//woGBQX++/wB/f4BBQb+/v8ICwQEBgQE+woE++4EAwUHAAgE8vP89QcE/gL7AAX8/Af2AAELAv389PUD/QADBQH5AQf99/v+6f0IAgwBAQAC+v35CgD9BAA=`},{name:`dog`,cat:`animal`,scale:.004522072517965723,q:`/wADAwwB/wH9AgYOAvn6Afz8Cfv///8IAP//C/j/+wwM+wb9/woNDAL//f/++/4C/wH9AAwVBQcEBAL6AQL8+QbuAgADCQQBBv4BAAH8Af3/BP4D/QIIAAYFAQT/BAMEBP8BAAoJAgP6+gL6/fwBAQL+AgEA/PkCAAX+9QIB/QMF+wX7+gD//voHBAL9B/wB93/7AQkE//YCAf0CAfkBBfz+AgMEAgAD/gH++//79/3n//4AFQL9+QH+//sG/AcC/v0DCQb/Efn5AQkA+gYABQT9AP3/CAIJBfcA+P8EAP/+CP8DAAD/AgEA+Qf/8AP/+/75Bwj+AggAAf8B8woGBv/9/f/3AfoBAwD8/v8CBP7/APwD+PH7BYL3+gD7+f8E/fsL+QL4AAP+/f8BBf//APkJ/QH/+/3/AAcDAQAN/v37BfUE/AP+/AEa/QT7BdkH/Q0KAgEBAQX+AP/7Avr7Bhz8Bf39APQFAwX9/vz3AvsBA/0KD/v/Bf4HAf0EBAL/A/wD/wAD/wAB/wQB/gb+/gQD/v0EAgAH8AAHA///A/v3+f/+/gQCAwECAfz+/QT8FQgBAAcGAPv6/fj9BAP/+wEC/gEC/wL7/AT//f76AgQBAQAB/f8BBgED/wTzA/379/0FBAIFA/0HAf78AQcB+Pz+/Pv//QX9BP8CAv/+AAE=`},{name:`cat`,cat:`animal`,scale:.004531464238805095,q:`BAQHBwcC/v4F//8HBv78Bfr8BP/8AP4DBgEADQAE/A8IAAT9/gUODwP7AAL7/QUG+wL9AAsRAQMECAH6BgL79wPt//7+Cvr9AgAABPoBAgQAA/oEAQAKAQEGAP78BwL/+P8D/gwG/QYC/gAC/foKBQH7/P0C+wIE/wv++wIF/wQC/QAABf8BAP0CAQMBCP8D+X/9/vsIA/gHAPz8//4GA/0DAwP/BAAB/gYCAgH++f3rAv79FwYB/QL7AQAH/gj6BPr/Bgb/EPwB/g0D+wL4BwX9Af8HBgMHA/oA+Pr8/f/6BQEA/QD9Af8D+AT68voI//j7/AQB/gb8/wED9wUCAQD//QD5+vwB/v39/f39AAP+/v0F/vIAAoL5Av/++wQBA/YM/P37A/gDAQD+Bf4BBfoDAAT69v3/AAUG+AEI/v/7CvoH/gcA/gUV/PwCBN4EAA8J/wAE/v//+wL8A/4CAx79/P8DBvQFAQb7/fkBBfME/PsNDP3/Bfv//f//BPoBBQMFBwMFAPz8A/oB+ggAAAcC/v8NAv8B8AEKBAX6CPn++wH///4BAgX8Cfj2+/0DFwX9/wP9AP39Afz+Bfz8/gUF/v7+AAcAAQL++f79AQYFAAEC/P8C//8D/wj2//v5//8FBv4IAv4F/gT//f4E9gH+/fcBAP//BPsBB/v9/AM=`},{name:`bird`,cat:`animal`,scale:.0044568472021208035,q:`BvgJAQT//fv+/AEHCPoDBvADAgH//wL/A/4ABv7//QkMAQf3CP8TCQD//gEEAQII/QMHAwcQAgMC+QH8/wf68wXtAgADAf39BQAGB/0ABvj9BPwB/QEO/AAD/QsABP8ABP0D/xEEAf/4+QD/Av8L/fsC/PwD+QEBAwb+9AP/A/0A+Qb+BAUJ/vP/+QEABPv5+3/5AQQB+/j9/v4BBfoDBgP+/Af7AQMF/wEEAwIE+wPtAAT/EgIF9AQB/AEF+gn//AH9/wMFEwX+AhL/+Qj+AAD++fv/AgUCBvT1+AECBQgA/wQAAQP+/f4AAgEC6gYM/v/5/wYA/QP+/gP++wT/BwIHAPwB/vn+/gAB//v/AQgF+f//+PD8AoIC/QEA+AT9/fMGBwb6AQEGCwME9wH5/PcD/wIA/wAC/AIF/QIE//z/AgMMBwIEBQQa+Az+AdkLARAD+gAI/wL+A/38Bv0E/xf//wH6BQP+/wj9/f31BP/8AfkEDvwC/fwG//sB+AEGCP8BCvwG//vyA/0AAQIC/gwA+wAMBPoH9AQF//4EAgAEAAAC+P0BAf0DAgL9+gIACgb8AgP/BPz4A/kGBvv5/gYHAPL////8CP77+v3+AAIF///7+gX+Bf//AQX2+fz99gAA/wYF/f8E//r++gj69gX68gAC/gACAQD+Av/7/wI=`},{name:`horse`,cat:`animal`,scale:.0045453755874333415,q:`AwULAQkBAP3//AAOBfz7Bf37B/4J/wH9/AMEC/sF+QAN/wb7/QMLBv35CQMG/wQF+wQABAwJAgQIBQH3/vj8+AXuAvv+AwIAAwMBCQT6Bv/+/P4HCAAAAAIIA/4BAQL+/voBAwYDAAH7/AD8+f39/wMEAAAD+v39/v8B+gYAAwYC//z//gIEAQL7Bv//A/sD+n8B+Qj/BfkD9v/8+fUG+vkBAQD/Av8D/PwAAgH79//yBAACFQMB+//9//0I+Qn9/wH/BQoAEPr4AhQA/AQJAQb+/gT3/wYABvf7/PsD//4FBv8IBP/5CAb/9Qr8+AID/f78/QD9/wgAAf4A+AL//gEA+vr8/vv//f7/9/z8AP8I/wD7AfP9A4L9Agr8+gIH//wI/AX7BfsDAv36Av/9//0HAgf///gBAgH///sH+//7APgL/Qf+/gAY+/z/AN4HBA0AAvwA/QL/BPj4BgT4Cxz/Bfv1/vkDAAT99AD6AAT8BQEDB//5Cf7+//8ABvz8Bf4BBgEHCf//+wX//wD9AQUGBfwHAwID8f4HAwP7BP0B//0C+/4EAwQBBfn9+wABE/wA+/4BAf72Af0CBQQF/QQC+wH8/wT4AQX7+gYCAQQJ//gA/gACBAAE+gr4Afr7+AAABAkDCgAHAgP8+w8DAAP9+/gB+/76AvkA//UDAAM=`},{name:`fish`,cat:`animal`,scale:.00451266061602615,q:`BfoI/P76+PoAAQAJBP79BvUA9gIB/f3//wEDC/0E9wET/wj6/Q8RCQT9//wJAQf9AP/5BQML/wYHAwL6AwH98/zuBf76BP78CgEJBvkBC/8A//8B/QEI/wEL//sH/AYEAwL/+gr/AwD3/AP8A/wO+vz+AwQEAfcA/wH9/wX/AgAA+f0AAQUE/OsCAAkA+f0EBn8A+gAAAPoC//z6APn7AgIJ/AD/B/8C9QMDCAL/9gD6BgcADQIC/QID+wMA+gQEBP0DBQUFEAD+/wcE/gX+AgUA/fYC+wUBAPf7/gL6//78AQX8/gH+/PwE/fsD8AENAP4A/v3+AggFAgIBAQMABP8C+vj+//P++v3+Afz///v+9wIL+vD4/oIDAAX8//4A/PMBAgD6AwQCBAH+/f0A//UKAgkA8wcHAAMA/P8B/P/+AwAGAQcA/f4e/QP7AN0F/xAF//wFAvwFAv31BP8ABhf/CQT//wgAAwoH///8/v8CBP8CCAD8AfgF+AH8/vwGC/37+AADBvf6+AH8/QIB+gQIAv8GBv4C9gYE/wL8BvwABAIA8v4AAgL7//sA+wT//Qj8/wX//wL7/wAG/QH+/gP9BPn7/wEI/QL+Afr8/gH/+wH7+gH9Af73AAny/Pv+9wAEAgAJA/8H/gP2+gL88/35/foAAgII/gD8BPr/+QU=`},{name:`cow`,cat:`animal`,scale:.004414258040781096,q:`AAIIAQAA/fkB+gANCff8Cfv+BwIFAP0D+P8ADPgD+AELBQb/CAcIBgv6DAr6/wUE+QgDAQYP+AIMBv76/v37AgTv//wBAgP+Bv0IAQkDBgP/Cv0FBgIG+f8EAQH5BQL5+/0DBQIHAP3/+Qf9/v0GAQMF/QQJAvcF+Pr//wX7+wgI/wH8/wAE/gAABvwABf3++X8F/QcID/oBAAP8Bfj+AP79/wEC/QcK8wEAAgEA8QP0AQEBDwT9Avz5/AEGAgMDAfj/CgkDDwD9Axf99QUFAAL8/P0CAgoCAvsF+f7/AP8IBf8GAQADCQIB8wz69/4NAP76//kEBQz99/wH/P8GAwAD+P75//QF/vwA/PkAAvkAAf8K//L8AIL8/gj9APoF/QIF9Qb5BPkI/wL5CgQF/QAG/wX3+P0FAAMCBPsDAP/2BvgNAQAE/f4U+/oFBOQD/hgMAQH3A//8CP/zBvz4ERsAAvn9BPwEBQb9+AX++wUB/QIEEAD+DP3//wQDBfwC/vwEAAMDBQP9CQIBAwr//QgKB/4KCwAA+AIFBQD+Bv38+/77+QUC/f4BAAP+/QMAFAAC+wH6BvX7AP36BAP//v8E/gEDAQL9AQYA9QT1AAAK/P35+/n/AfwH/gr6Avz7+wH/A/8O/gYFBgT//goG/QH5+PsF+/z4+wD8Df8EAP8=`},{name:`rabbit`,cat:`animal`,scale:.004337787628173828,q:`CP0NEAIACPwE/wELCfn9+PT4+wL2+QAMEAQHDvwA+gsI+gf+AAMOE//7BAX4APsHBwP//gENAv8DAwT6BwD8+P7t+AL5CPsBBggCAvz5BPz+/P/7BQAHBAIFA/r3CwL6+QH5/AoF/QL+/QQC9f0LBPz/AfoFAPwHAgcA9QD/BAUE+QEDAQX9Afv9AwcAAfsB9X//BQP8Cf0EAwn3/vf/CgcL/g38/QH8AgkA///69/nzAPvzFfwEBAUC/wAHAAn5Af39BQgEEAL3/QwEA/0C9ggH/QQLBQkDB/cA9Pv1+QT6BP4BCQb6/wEC+gn78AEHBAP9AgX+BAoA/wMG8fsIAAX9+wL1+PQDA/z+/wECAQIBAfsH+fIOBoL9Awb9/AMIBf8L/QIBAv79AwL6AP36+/8K9/4D6gMC+ggFBwP5A/oK/vkQAAYC+AEL+gX5/+X+/BUG/AUJ/Qn6AP78AAD4BRgC9QUACv/8AQX7B/7/A/n7/wMJBgX8BPn++/sC+gL/AgP8/v8E9gb8+QMG9QgE/PsBAf8JCPsE9PYEBAL3BPwE9QkD+AD8+wj/CQP2+QEBBgD+/gkH/vn1/foCBQYF/AEA/v/+A/v/Cf8A9wD9/AMMAAEA9QD8/wD8AAP4/AP9/AP9/f4E/wIJ/gkB9gcB7wH8+v0B+vcFCQYCAwD+AAY=`},{name:`lion`,cat:`animal`,scale:.004325730594124381,q:`AQgSBAL+Cf7//AIDBP/4/vb4/P0C/v4FBAEFDf8G9wcD/wL6+gAZBAP3BP/3+/0ABAwBCwsMBQcHAPv8AAD5Afvv/P71CP4DAwP/AQEF/Qb9CQMG//4C9gILBAD5+gYA/wMC/w4JAgj8BQH8/P8HAff+/gYCB/4C+wr97vsACQAC+gH4/fkD/f0BCQIDAPn183/9AwMICPj8Bvv3+/UDA/sIAf8CAwIA+gQCBAIA+v3y/vr5FQIBDfr8/vwJAwj5/wEBAAMCDfr5/goBBwEJAAgE9wQDCvwDCvgC+AIBAQD8CwIC/wb8AAb/7wT/8PwIAQf6/goG9gH8/AP9+f/+/AMG/AD4APr9/vr4BfcIAwAEA/wHAPT7AoH0CAP+/AsJAvwF/QL0/QEK+f77BgH7CPEHBgQF+uoFAwf/AP0B9/gC/fsD//gHAP8S9AP+BOIG/hEF+/z8/gQA//v9CPwCCBv9A/j6BPX8BQD9/f8DB/8KAgUACf/8BAP8/AP9DfkBBPwHCwkICAf8/AQA/QP4A/wD/gAOBff/9/4JBP73DwH/+vn8A/wC+wP/A/37Avv5CgEABfvtBgH7/fkAAQIFCgcCAPj9BQb3Avz+/wYABfYF/Pb8AAL0+Aj//f75+v7+BAMFAf8ACP8K+QcA/ggJ+PP++P8HAwP9/gD+//cIAgs=`},{name:`elephant`,cat:`animal`,scale:.004301104019946001,q:`AvcS/wAIBPEG/AAE/vj5BPT89wcC//8CB/kDB/8MB/4JAwH9BwUVBAMBBQMA+voHAQb/AQ4O/gMBAfn5/gL7Av3uB/n4A/3+BgAPBPwCCwYB//7/AQIG/QENBQT3AAAJ+f0HBAkHBv37AQYA+f0IAP0CAQMHCvcL8gUE+AEAAAkAAQIBB/j+/QT3BAz2Afj7+X/3/P4DB/QB/Qj7CPEAAwUA/gv+AQAG/vz3/QD7+QX2Bf38FP4HDv38CPsE/gP8A/oBAAwAEPz2BBP7Af8GBgD99QQFBwMH/Pb/8wQA+wwHBP8F/gAAAAAB9QsD+vgD/AL9Af4C/wb2BQMC9voD+AQC/Pr0/wL3+gMG+/j5Af8GAwEE+/T4/YL8/Qv//AQFBP0L/AABAfgI/gX8BfsB//oE+fz58vYCDQz7AQj+/fr9BPkFAQUC9gET+AAABOL2+RYIBf8A/wn/BgHyAQP7CSD6/vb//fkGBAb7+/wAAgQDAPwDCQX/CgAB/QAGBQIA/vz3AP8BBgb7AwUA/Ab9BfsJ/AMPBPgD7wAEBgECBwP89/z8BQoFB//8AP4EAP0FDvX7AgYFAfj//AAFAgH6AAAKCv79AA3/Bf4HAwUAAgEH/f/59gL2/AP7+/79BAf9/fwG9wUCCwAI+gz99g0H+Qb6+wUB/gD/Bvz6/gMGAAU=`},{name:`dinosaur`,cat:`animal`,scale:.004305007889514833,q:`BfAP/Qj7+voB/gb/A/wAA/T2BfwEBQP7CPP7CwMDBAIL/wPx+gcaEf3+BP4B+Pn+/AH9AQQHAQX6BQX6/P72BfnvCQQA+wD9Bf4BDAP+DP4CBPwBBAgL/QIGAgz7BQYFBvsJ/hMHB/799f4IAv8I/QABAAMG/v4A//4E9QD6AAn//f0FBv0B+AL7AgIB+Pr//n/z/wIC/fUMB/4CA/f8Bf34AwP6B/0G+QAEAgEA9/7y/vv5GPv6BQAFBgEDBAEG/P78/AL8Ef/2AhEBAfwABQD49wH6/gH2Afr/9QD++/4ACAYCBAQCAwIC+gQE9P/7/fv/+/sFAgUI/Av6+QUAAgQD8/v/AgIA+wMGBfn9/gH9/vcC/fD//IL1/v/4AAMJ/fkD/Pr7Avf+B/sI/wL/8/sFAAMD8P4KBwUBAP8G/P3+B//+AAMG/gMhAQ//Cd77ARsBA/gD+wIAAPv//AMCCxQDAvf2+AYAAAP+9vv3/AMD+PgHBv39//oF+fr8AAT9BwMDA/wIBP/0/gEBAP/7Bv0C9v4IB/cA9AYH/v//Bv77BAT1+f0DBhAGCv0DAfv9BfkHBAP/A/vx/wEAAff5/ggGBPv4+AAEAAQD+gX8AgX6Awb9/wH7+wME/gP4Awb5/vwDAwcGAgQE+Ab6+gsD8v/6+P8G9gT8BAAABvQC/P4=`},{name:`animal`,cat:`animal`,scale:.00448758160974097,q:`AwH6AQcC9/sB+/8JAf/4A/3+A/oDAfr+/v0DBf8EAAgI/Qv1/wYOCQL//wQE/QEG/gcCAwMG/gwCAwD//QP3APzsAv8BAgD9BQL+CAX7/QL9/wACAAISBwAJ/wT9AAUAAgP9+wkLAwb//f4F+P4JBvwD/P8GAAAB/gQC9wIA//8D9wT/Af4A+vj/AgH8BP0A+n//AfoB/PgB/f4ABQD8Bf38/f79BAAA/f0BAgMD9/vgAPwADf0E+QP++/8E+gT+/v4AB/8FEQX+BwP9+AEGAAP9/f39AwgFAPEB9gX+/AEABAEC/f4CB/7+AggG5/kFAP79AAT8BhD/+v0C+QQFA/8F+fj9A////gT++P4DAwAJ/P4C+vD7AoL9+wD9AAAB/fUDAgT9BQD+/QEF+vwA+v4GA/8D/fz8AQUA/wEOAQL5Av8I/gEDBgEh+woHAdUD+gcH/P4K/QL+Bfv/AQL/BBIDBAD/APUABQf9+v76BPgBBv0EAvwBAPwCDgQJAwAJBfv/BP4CAPv7/QD9/QAFBggGAPYDAgEG9P0OAvn8BP3+Af0A9v3//fj9Av38AAP8FQb8AAYABv36/fsEBwQB+AIA+vwCAAT5AwQC+v3++gMB/v4B/P0B/wP7/wL1BQD//f4C+v0HAf3/AAb7+wf+9P4CAfkEBAn+BAUBCQH/AP0=`},{name:`toy figure`,cat:`toy`,scale:.00433838883722861,q:`AAAC/wQE/f0CA/4JAAH9B/7/C/75Agb7Av/+BfsD/f78/AkD/v39GgMA/P4BAvn9AgT8/P7d+wb9BQcB/wP89QDt/P4G+v3+BwQAAP38//4ABfb9Av8NCAP3AgDz+/v+Af4F/f79CAv3AQMB//MHBAv//fv6AgUE/gf8+AAI+vz5/gIB/AT9/fj8AAf6Af/6An/6//77AvT//wYG/AX+B/sABf4ACv4BAPwGBgECAQDbAvf+Ff37D/4J+gD2AgAA+wf++f8HDg4ABAr5+AP9CAH7/fL++/j/Bfr7AAEC+AD8//36Avz9CAP6Afr+/gH++gQDBgICAgYB//wFAP0ABP76//v3AP8AA/X7/Ab7/AcE/f3++e0A+4IB/P78+/v4//sC/gj6AvsC/gEB+f//Af4IAwT7A/QDBwf9AQT5/wH8APz+/wD/CwMgBAL+/+r7+f8I/v0I/wcFBwMEAAEGAyECBQL4/hME/wIA+gP8//v5BPwFCfT+/v39BwIIBgX7Cf0B/QT6/P8SBgL7AAEE/AH4CfUFBQMF/AL9/wEABfgCBP4D9/8F//cJBwD9AgX6Bv4B/P0AAun3AAD/+f7+//3/A/MC+gMA/f3/9fj8BPv4+vn7+wD3BAD+BP8HAQP///39BQEI/AP9/AT8+vr/7/wXBPX+/wf/Cf0DAQX+//0=`},{name:`action figure`,cat:`toy`,scale:.0042106466969167155,q:`/QAI/wMA9P7+AvsA/wD7BAH/Cvv3AwL5/QT9Av0EBAP6/gkF//n6FQYD/gEL//b7/wv9/fnW+QP8BwX+Af0A+QLuAPwD/P/7BAYAAP36/wH/A/n/AgMKBgX1AQXy/fwDAvwF+/4ABwv5AAoAAPUKBAn9+/n8AwoD/QYA+QEH/P35+gAB/fz59gYA/wb8/wD8AH/7APv6/vP/AwUH/AUCBQH+BAIADP3+AvYKCwX9Bf7jBvoAHP75DgAK9v7uBQQB/wn89f8JDQwDBgr7+AMBCwD5++76//b5CvX7/gUB9gH8/wf6Bf38CAP2+vcAAwH7/gQHBAIBAwoAAv8E/P0ABv75//z/AQAABfP9/gX1/AgB/f38++sD+4EB/Pz8//n9APcBAQX4APv9/wME/v8CAfwHBgUAAfIGBQcBBQH7/f8BAQIBAPz9DQMiAwUAAOsB9f4IAfoG/AQGBwIGAP4HAhsFCwH2AhgDAQH9+wP++/j6APoFDvEA/Pb+CgADCAf9BP0B/f78/P0TBwH4/wMBAAL2C+8IBv0E+wD9Af8BAvsEB/oF8gIJAfcM///5/gf4A/oG+wQAAOz6//78+v7+AfgAAfMD+wT+Av389QX6//v4+Pv7/QP1/f78AwMKAQH6/QD7AwgJAQED/gL++gMB9P4W//QB/Qb8CvwDAgT+Af0=`},{name:`figurine`,cat:`toy`,scale:.00433808705938144,q:`/P8CAv4E+/wBAgEMBgMBBQEBCwH9AQX7AfoD/PsG/vv4/Q36+/r/IAX///v/A/3//wL8+v3i+Qn7AQX/AAIG+P/s/f4B/Pz6CgT+BvsAAAEABPMBBQEMB//1AAfw/v8AAP4F/QD8Bgn6/AIJ//YJBQ4B+////QEEAgf9+/8F+Pf9AQP+/QMA/fEAAgf9Bv79An8A//39A/gCAwUCAAb+Bfr/BPsBBwAB//wFBgACCP/dBfz+DwL9DgEG+wP6AwIA/gMCAAMKDxD8Ag77AwH7BgP+/fb8BPsCCvn5/wQD9QP/Af7+/QH/CQL9/fcB+gH//gIACP8BBAEB/gEE+/gAAfz7BPr3AQABAvn5AQT9/AoH/Pv/+ez6+YIA/f76//4B/fsBCQP8AvsC/QL8+P/+Af8IAwf8APcFCQX8AwP6/AD/Av3+AgL+FgIZBgP+BeL3+/UEAv4M+wb9BAMAAQQE/yMFAwP8/xX+AQD//QX7/vz5/vsGB/r8/vj6BQAEBgIDBPr/AA36+QEKBwL4AP4D/QT5C/UAB/0A+wP/AAUBA/cCAgAA/PsDAPcBAv4EAwD+Bvb9+/8CAfP1AgAC9gT/AfsCAfEB/gH+/QH9+gEA//v7+Pf9+AAD//4BA/oFBQL6/AD8BwEJ/f39/Ab8+gT96/wVAfr6AAT/BP0CAwj6/AQ=`},{name:`stuffed animal`,cat:`toy`,scale:.004436886686039722,q:`AAD++goNAAMB+f8E9v77CfT9CvoA/gf+AP7/AfoGAvwE/wn/+gH/FAH9/P4FC/wBBg/6AgH/9w3+AAP/+QH4/f3w+/4FAAL8BwP7/f/3+P4ABf7/AgMTA/4OBP70BwL//gIE+wQDBAj6AAL7+vsGAwH//wH+AQQB/gb7/fkD/P8C8gAA/QED+AH/AgQC//v9/X///gYGAPj9+/4ABAb/Av0CA/4ABgEF/QIE+/v+9PvhAPz+EwcBDgMA/QED/vv/+wL4/wIJDQj+BAX99wX+AwL4APb8BfsCBfEC//39+QT+AQD9+/3///r//AUE9vwA+QICA/0CAwb/BP8B/P0D/fkC9/vyA/sG/v79APwAAQUK//oI9vMCBIH/+Pf5/fsAAeoACQQBAgD//AEABf3//v8E/QH+/AD7BAMDAP0IAwD4+/8IAQAE8v4D/wz++uIA+QYM+PwJ/AgHBAAFAgEBCCYLAgn8AP4BBwD+//34Bfb/Av8ECPj/Av8FBgINBQX+Bv0DBP4C/PsC/AX5AAIEAQgFDPsC/wIE/P8GAgIAAff+AP3+/vv//fwABgb9/gD/EQz7/gcEAfb7/QIJAAL99QUBAvL++wT6AAD/8gT9Bvv+AAL8/gP9/QEAAAH9BgL/AAEAAgAN/gL8AgD29QYC7fwL+/76AQYACAUCAwX/BP8=`},{name:`teddy bear`,cat:`toy`,scale:.004450813991816964,q:`Av8LAQkNDgEB/v0J//73BfT8BfwE/QgBAf/8DAQE/f4IAQUB+gQSDf38Bvz5Afj+CQ79AQUH+wb9Af79+wP6+ALvAv/9//wAAwMA9v7//AMBAvr8/AMH/gEDA/7xCwMC+AAM+wcIAQX8/Af+AP7+//8CAgX9/QP+9QwC+QACAQYB9v8D/wIF+v38BAD8+/j9/n8AAgsEBvb9Avz9BP0ABAMHAAcCA/wGAQMBAP3+8vzsAvr2Fv0EEwH5BAAC+/77//8A+gEFDv/+/AT4+gD/BAT6+/0EBAMBA/gD+gEB/wQCAwH+Af37APkC9wT/7/oE/AX6BQUD9wX+BgAD/wAC+vn3/QDt//f+APn99/sGAwEFAvsP9/P+DIH6//j7AvsEAQECAAP5A/sD+gP6DgL/APwE9fj89/4A/wIDAf/9/v39//4JBPwA8QMG+An4AuIH/REH+fwK/gcHAQb6BgD8ChwBBwX9AfT6BP77/gD9BvoA/gACDwMEBQUDAgcIAgH9AQECAAD7/QID/wMCA/0F+QQGCQIE/fQI9//9AP/2Bv78/gX9A//7/AD3BQX+Avv9CAMAAfwAAfYD/AAC/gD/9wYBCvwB/wP9/wX/9Qj6BP0B/gH3AQXzAgQCAgH8Av/8/QEDA/kEAwL//wj/+gUC8fP+/P79/wQACgMDBfkC/Qw=`},{name:`doll`,cat:`toy`,scale:.004387362735477958,q:`AQIR+AMACgEA/AEPBfz7BwD9BQT5BAUDAPz7DP0E+vv+Agr+BwQNGgD+APwCBP36AgUAAQXvAP8EBgj+9QQA+gLuAgUD+gUBBP8A/vj9AwT/CfL9AwEHAAIFBAXxA/sAAP78AAQB+Qv8/gQA+/oE/Av89vj9/f0KAQb9+PoI/f34/wQC/wQE+AH8AAD+Af3//H8BAP8DCwT//wEA/wP5BAYDAP8ABgf5+PwFBPj7AQLeAwD+GAX8EQAJ/QL3BPsA+wj4/AIBDg4B/wQD9wT/CQH+/vYBAP0ADf38//8D9/z8/QD3AfwEAgD9AP4B9gUB+gcBAf4EAQYIAgL+/f4BAvv79/X8/gAAAgEB/f39+QEEA/0F/e/4BIL8//v7+gH8AwoBAwL7Afr89P7+Bv4C/vwKBQT/AfYDAv/+BQX8+f75APwA/gX8/ggGCQD4++AD8v8GA/4JAgQKAAUEBf0DASsFBwf1+gIGAP/+AAH8Avr0Af0BBvf7A/v6Bf0GAwT+CP7/Awf2Av0N/gb+AAUCAAX8Bv4G/fwF+AH9/gYC/voFAQgHBPoBAQL6BAT5/gLzCQUB/AL6AfMC/wAN+vz8/AEA//P7AAn9+gD79P4B9/4AAAH3+wL8Af77AQMCBwYCAv0BBgAIAgL9AwT8AQX/8/sOCv3//v0ABgIF/f/7AgA=`},{name:`rubber duck`,cat:`toy`,scale:.004323129578838198,q:`BPcNAAT9Afz8+gAGBvr/CuwH/gMC/gcJCAD/BfsAAgQG/AP+BAIBCv77A/34/v8BDAQBBggH/QP+BP/7BwD68f/wBQb0/PgAAgj/BgEBAPcBCP8D/PwK/vn//QP6Dv0C/f4AAwoB/Qz++fz3+/wB+wT8AP4C/AgFAgoBAQL//v0F+Qb//AYI/PD++gj/BPr5/3///AYBCfcA/vsB/vnzCfkHAvn7AAUPAQYB+f8B7Aby/v35A/wJ/QMBAQEO+wME/v8E+AgADwYC/AD/+AQB/wED+Pv+AAkAAfYC//v/BgkCBfsB//wDA/sC+P/6BAMG/wIEBQH8+/P9Awv9+P/+8PgD/gf7B/v8BPsGAv0CDAUD+fsC/PEGBIL+9/wA/fv7A/gG/wYEAwAIBPn2+/z+9AAHBv8B5fQA+AQDAPzp+/X5BPsFBP4D9P8M+gf6Au0E/R0GAP4N/fgEBgP8Af7+9yD9BQP4AA7+/Qb4AgP2/Pv1+fkGCfwE+wAF+QT9//7+/AT2AQIJAAgQBAcH+Qf+/wAIAQMCBwAK/AL6Bf4IAwMK/vwAAQIBAAkEBwj39/39BA0A/vL/APL5BPoGAgYB+AgBAvcDBPwFBAH7AAb6Cf/8/P38+gTwBvr9AgT++wD+/wL+AwIB/QUEAvj3AQP35gEEAPf9APz8Avr9B/4B/v8=`},{name:`plush toy`,cat:`toy`,scale:.004414110671816848,q:`AP4B+QoMAgT/+v0B8wT9Cfb8CPkB/gf/A/7/B/kK//sC/QoF+P/0EQD9/gL/B/0BCQv/AgL68wv+AAL+/QD8/fvw//4C+v/8BAIBAP/4+f4BCv/8/wYSBfwLBAH0BwAB/gMD/AAACAj6AQL9/PYLBPsA/wT8AQQCAAX7/vcF/v8D+P4A/gMC+P39AgT//vwB/n///AQDAf7/+v8AAQj8/v0GAwABBv8G/f8BAPsA+P3h//v9DwT+DQIB/QT8//z9+gf4AQQIDQcCBv/99Qb8AgL7AfT7AP//AvIAAPv9+f0AAwD9+wAB//kA+QIB+AL++AcGCP4G/Af/BP0DAvoDA/oA+f7vAvcE/vr8BPz+AAcH+/oD+PIGAIED9/r7/Pr+AOz/BAX/Av8DAAEAAf3+APwBAQX4/wP9BQUG+fsEA/zz/QEC/wIE9v4IAQ/9/eUA+AAO+P0N/wgIAQMGBAEACyYLAgwA//sACAEA/wD2Bff7/QEFA/f6BQMAAwEPBwT8B/0DA/7//v0E/gP4AAIE/QcEDfsE/wUD/wABAAYDAPYBAPv9Afv7/v8EBgH4/f8BDAr9/AUGAPL7/gAI/gX9+AYBAPL++QP2///+8/3/C/7/A/z8/QX5/v0EAgD/AwT9AQAAAgIQ/gD6/v738v0A7v8RAf77/wgABgEDAgf+Avw=`},{name:`chess piece`,cat:`toy`,scale:.00444361872560396,q:`/QEN/wYB+f4HAAIDCwL/AvsC/ggBAgD6AAML/QX8Afv//AgE+QIKCPr5CP/+BP4DAP4ACvsEB/v5BQT7AvoI+P7sAv0H7AP/BQL6Bf0C/P8EAfkB+vsGAQHt/gL+AP8D/AsGBP4AAgAEAQP9A/kCBf0N/AL7+QQF+gT+//8B//4CCAME+/wDAeX6/QH/B/z7/X8E/Qr+BQH8/wX6AfkH+/37EfkCAwAD/gL3/QP+7//xAvz3+QUA+v/4+/r6/gX9/PoKAP4GDwD/AQEABAAC/f4D/P8AAgL+Bvj6BQMAAf8BAvoC+v38BwQB+AH9+QMFAwkEA//7/gAG/Af//v8C/wT4AP3zAQgBBgUDAPv6+AUA//7+Be/4/4IDAP4BBf8F/QL8+wb7//b+/wT/+AAA/PcHCP73/PoGDf38Afzv/QLq+e8FAQAABvwVAfoHBO/7+P0BAAoN/P//+/8BAwEAABQEAgD8AxX8BQL/9gX6/QABAQQB/wX89/kDBgALAgAFBQEDAvsB//wL/QQD/ggABQL/Avj4BQcA5f0B/gX9Avn9//8D+PgA//sC//0DA/4FAPn0AQAEBf/0/gD4+gAD/QYDB/76APv7BgX3BwkHCAX///7/+v0E/P0FAf77/gAACgMBAAQHBAL9AQAG9QD54v0FCwME/v71//34CQT99vw=`},{name:`car`,cat:`vehicle`,scale:.004632081103137159,q:`///zAgL7BQT9BgAFBgACBv39AwT//gIC+/8ADQAAAP0J/fzzAAgCBgT+////AQD+/wUDAAMU/fsAB/79/gj0Agnr/AH2+wABBwD+BQIB/f///vr+Bf7+Bv8FAQIL+f//AAIF/QMC/wD8/wMB/PYGA/z7/f4C+fkEAAIA+v4J+/z+/f8AA/v+Avz/AgP9//wB/3/9/gIAB/oB//z/A/cAAfT+/fr9/wIC/AUA/QUAAf/lB/8CDgD7AgP/BPwI+wb+/vgCBfUBEf0CBgAB/gAD/wD/Af8BAgQDBPf/BP4B/AED/Pn6AgAAAfz8A//+/P8D/v7/+v34Aw/9AP8C/gX/BP8A//77AQIA+fv9A/39/gAF+voJAvL8AoICBAIAAwEB/vz/B//7APgA/gIC+fwA+v4F/wACBQkBBAb+/gIA+f/y+wUBBAEA9wEsAQQABOIN+wAG/QQE/gMBAwH//v7/BP79Avv/Aen/AQj7/QD6AQEB/Pz/+vwA//kDAf4BBwIACgABAwAD/P4M+wAA/f8BAQT+/vkGA/YHCAP9BQD+Bf39/QMG+wIA/fX6AP72/gECBQH/Av8B/wMA/Pr5/v8B/wUG//YCAP/6AAIAAf3/CgMB+f0D+wH//QT5BAcGAfwBAwH7BAsGAP4B/wH9/AX/+wH7//cD/gT9A/4CBv/6/AA=`},{name:`truck`,cat:`vehicle`,scale:.004632944666494535,q:`/wH0BAMABAD8A/oNBP4ABAX7/QH//QEE+//6D/kB/AD6Afz6BAcAAAT7BAQC+gD//wH9AAATAQH//v3+9/76BArs/f/3/QD/BQL/B/76Af8A/vj7BQD9/wIGAAEQ+QMAAwYF+wH7AQP5AQAEAvkFAf76/QD+Af8D/Qb/+/oC+v79/AL+Bf78//r5AgT+/vz/AH/5/AQBBv4CAPv//PsBBPj7+v7+/gIB/gf+BAUB//vyAf36EQD6BQD+Af0J+QP+/AEF+vUDEPr8BQgA/P0HAQIEAAL//AIBAvoA//z+/gAI/fz/AAH+A//7AQb8/AP//QAC//r7/wkA/v4C/wQB/f0B+/z4BAUAAPj9/fj6AvwI+vgE+fP+/oIEAQT7Bfv8Bf//B/z8BfwGAgP//wIIAPr///oABQUBBgn4+/73//fz/wMC/Qb/+AEqAAME/u0M+f4GB/4DBf8DBAEE//oA/P4BBgD6Au0DAAj8/QT6AAAFAfYABP/9/vwE9QIFBAD7BP0E+wsA/gYKAgT+AgcA/wL/AfgBBfULCwb+BfwAA/39//4DAAL//fn9AAf5BQAAAAT+BwUBBAP79QH5/gT9AQUKAfj/Af/8AwMAAgL/BQQD+vsC/gf6Af8AAgYBAf38B//7CfsC/vwE//759wf8/AQD9f0FAAHzAAIDBfkB/gE=`},{name:`motorcycle`,cat:`vehicle`,scale:.004616987517499548,q:`AAH//gcC+Pv+CfwIAvz8APj8/vz/Av8EAP/7Efv9AgAOBAL1AgEF/QP7/v4BA/wH/v8C/fwK+v/+BgD+8P/9+Afw/PgB+f4AAf8BA/3+AQD6APwHBP78AwIJCgQG9f8EA/0F+wQEAAD9+wb7AfoIAgD8AP8F//n7AAYCB/8FAP79BgcJ9/r9/f7+BAD8/gEBA38CBAIBDPoDAPv6//cLBvMCBv0C/wAEAwQE/Aj9AADtA/7/FP0F//7//PoL+QQGAP8BAwIDD/v+CAb88/4I//0A/gL//wgGAPr8Bf7+Afz+BfcDBPv8Aff99QL/D/8F+QAA+v8D/w4E/wEB/gcCAP/9A/sG/vwBAP/3Af76AAED/vwF+/IB/4ICAgEBAAD+CAL/C/0B/AEEAAII+P4B//sEA/3/Awf/Bwf8AQQC/vf/+QQDAAAA/AAa/QEH/uQP/AD9AQAKAQYBAAIA/wD5+g4AA/3/A+8A9wr9//75AvoE+wAF/QX9/PkA/v4OAgD9Cf4ACfoG/gIL/wMBA/8AAAQAA/0C//cEAgT3Av/8A/r4/wH/+QAA/vkBAwX8BQH///r8/QYD+wD8//v3BwL/+AgCAPsBAv35BQQC/wv9AwMD//7++AD+APj+/gcC//j/AAP3CQ3+BfwDBAH9/PwDBf73BP8A/wP9AwH8Af0C+/8=`},{name:`bicycle`,cat:`vehicle`,scale:.004618276761272761,q:`Bf4BAwj+Af78CQIQCPsAAvr8+v4BAAQE/gb8D/r9AAEJ//77AwD//AP8AAL/Bf8HAQIBAwAO/P/1A/8A7v74+QPv+P0B+/78////Avz+/gL5BfkCBP3+A/sHBwML8f4CCPgE/gME+gH+/AQD//sJA/4B+QMB/vj6AQX/BP0AAP74CgQH/Pj9//b/BwD5BQP/AX/+CPoGCwIE//f9//wKBPb7BAD/AwICAQMBAwD7AgDzB/8DGAADAf77APsN9wUD/wcEAwYCEPr9EQIB+vsH//39/AMC/gYC/fv+BQEAAQEACfcFAQD+BwH+/fcCBwMC+f/+AgH//AkEAAIEBAL/+vv4+f8D//3+AP/7/vsAAQgG/v8E/fQD/4L8AwIB/gL6Bwj6CQIAAPz/A/0H9wAB/fsHBPn/AgL7Bwb/AgMF9/kA+f0H//76//4a/v8BA+YO//3//PwGAwUDAgP5AgX8+xACBP/+APj9/An6/wH7A/0G+AAC/AD7/vgDAfwGAf8ACgP/BvgFAAIA/v0CAwAAAAP9A/8FBf38AQH1AAH6A/j4/gP8/wABA/f+BQYAAP73/fb69QcIAv/5AQH5CvwB/AkAAwIA/gD6Agf++wIAAwUFAf//+wUC/vgB/AkBAvn9/QD6CggDAv/4AQH/APcDB/z1Av0A/gX/AwH+//j/+AE=`},{name:`airplane`,cat:`vehicle`,scale:.004540774296587846,q:`Av38/wL6//wA+P4N+vkDB/b4/woB+AL+/fz+GAEA/AYD/f/x/P0N/gQB+/0DAPb+AAQFAPcQBv4BAvr69wr8/gbuAvsC/gEEAv4EBf34Bf/+A/cG/QL+/AMEAggSAQAH/QH9/ggE/gH9/AUCBPoHAP37CfcC+v8FA//9AAQA+wb6//0DCQIIAvH5/AECAgIBA3/4AQQCCwIAAPr7CfwHBP359wX9/QQABgMDAAUB/vzxBQH+DQD3+Af5/vsA+gMA+/wDA/YEEAQBBg36AQUEAwL4AAMB/wH/C/T8+vsDAQIA/AEE/wID+wP/AwcAAQYJAQD//wn8BBP6/v8CAwL/+/sG+Pv7A/wEAAf3A/4GBAQA9/kF+PL/AoL7AQH6AAD+BvkBBfsBBf0C//4J+QEC/vf//wT9BQQDBwQC/gD8/ff3AAcGBv4F9gEhAgP9/OwGBwQHAAQKA/3/AgUE/wIECAT+BwL4AAH+BQgBAP/3Bf74BPkCAfv4AQIH/gf7//8IAwH/BvUCAvr1/AIBBAn6+wAD+/UGAP8E/gD6+wIDB/cAAAAA+AUCAPQEAQQC/QTy9wQBAQEDB/b8BAEFAAD9AgMOAQQC/wX2/fsG9PkCBwD+//z//gH5/v39AgP+AfsB+wUA/gEBB/sDAfj8Af3+9v/69v0J/wP8BAf8AwkABAA=`},{name:`boat`,cat:`vehicle`,scale:.004557938556971512,q:`AAcD/wUA/f4EBQANAwEAAgj4AggFAQP8//8BEP7+/wIE/fv2/QIEBwcAAf4D/vv8AQwDAvwUAAf/A/399gb39wLr/f/2/P7/BwMFAgAA+wD6/PsC+AL9AfwGBwAc/gIB/wL/AP4I9wT7/AH/+/4GAgL5+wQC+vwD+f8ABf8E//39BAQBBgH7AugFAQH8AgEBAX/9/QEDBgH+/fz6APwEAQr7/QEA/gIF/wMGAAD7AAT9BAz/Cf//CAcCAQQC+gEA/v0DAvYEFP79/Rn8+wD/BP3+AAX7CQcAAvYECPwAAP0A/PT2+wQC/gP9+/sDAAQF+/0EAQD4BAMA/AH//wD7+gIA+Pr+/vwC+v/+APz9A/8D/vkH/PL5AIL+/AP9+gL+AfwCAfv3/v4CAAQE/PwB/f0FAwYA/gr/AwMD+ALx9PzuAAcB/gb/9wEkAQH+AucPBAIHAgECAQQBBQH+AAYA/Aj7APn6+/z8AQoAAgL7Af4A/v0ACvwAAwcB+wL0A//7Bv0B/gIGAf/+//75/gEC/QL8+vcDB/oCAP75Bv36A//9/PoG9/8G/vz5AgDzAAT88gf6+/wBAgf6/vsFAwL9BAUI//gC/QL9AAD/A/4CAQQF+/r/+AP6/wH5/Qn/APsCAf8DA/0BBPv9AwL+/gr/9QT9//wF+f79/gH+Cf39BQI=`},{name:`toy car`,cat:`vehicle`,scale:.004414230350434311,q:`/wTz/wYA+wP9CwEHBP4BCPX/AgH3AQv/AAIBDwD7+f0J9vv7AQj5EwIAA/7+APz6/QP+/AIJ+/z+BgP//gnv+QTv+v/57v4CCgP/Avv+/P8DBfn7B/0CBQH7BvkI+Pn8AAAE+AH/AQX7/QL///IHBQX6+vr//f0BBAn/9foN+//3/PwA/gT+AP3/AAT///r8A3/7+wf7AvoA/wEHAvj6A/D8Avn8BAD++wUCAQAAAv7cBfj+Gv77CwEE/vkD/wP9+f38APUCCwEDBQD+/AQCAwT9BPz/+v8B/vr7AwEF+wf9+vf1AvwCBwH8Afv+Df8B+////fv7ABX+A/sCAAQC/wX8/vn3A/35//f9/wH7/gX/APkI/PIAA4IDA/8A/vv+AvYBBwb8/foE//4D9/8E+AAJA/7+CQYEBgj+AQT7+v3z/Pr7AwAB9gIcBQgB/+wH+wsC/gIA/wgEAwAB/P4D/hYDBgD6/QgHAwsB/QL7/f4AAPn//fYB/QL/A/4CCQoADP4E//4C+wIa///9AgAI/QH5AvkEBP0ICwT1BwH9A/n+Av4J8P4F/vcEBQLz/wUBBAkA//8BBP4C///v//kAAQIDB/AF/gL9AgEA+QL+EAD4/PoB+AD3/gb2Bf8JAf8AAAD7AwAH/f7//v/7//QA/wEEA/kC/QICBvwGAgD//vo=`},{name:`train`,cat:`vehicle`,scale:.004541144126982201,q:`AgH5AwP++/wM//sQAgEKBQn4/woA/gH7/v3/F/r8/gb+Bfn4+wUS/QEBAf/7+goAAf4C/QEIAvoEAv4A+f37AP3sCvr1+AH8CgIHB/wCBwb2//0ABwH7AQMG/wUa/v4CBQEE/QQCBQT8/wEBAf0JAP37BQH/+gADAQX9CwT//v39AAIABQIDAfXxAQIBAwP+/X8AAgYABQkEAf3+AfgC+fj7/QP6/QMEAg4DBQD9BPz4AwDzBgD7BAUAAgQG/gYC9foDAAIGEPH6+xMBBPn///3+/wD7BgL8BAAC+v4CAv8A+/4B/wL++wP+BQn/AQUL+QIDAvv6BgwBBf8DAgAFBf/+/f75//0E/QIBAvz/AAQI+PkG+/MA/oL6/AL8/vv8/AEEB/j+/QID/AYL/QD+APwBBvUAAgQBCAwFBf70/vrxAvwAAwIB9fsl/f4FAfEFBP0GB/4DAwoEAAML/QH7APz9CwYBAvgGBAf8BAH8/P4E//oBB/n5A/8B/AcG//8CAgEABAH/Af4E/P72/Qz/+gP8AfgBAvwECf79CAQIB/38/fkA+/8CAP74AAX9Bf/99gH+//78/wD//P0BBgAABAgLDPcAAgD+AgMC/QEACQUJ+P0CAAX4AgD4+Ab/+PoGAAP3+/n9A/0EAgH7/QID+/0E//kA/wD3AQb/AQECDPs=`},{name:`tractor`,cat:`vehicle`,scale:.0045799880515872025,q:`/v76/f8E/PoBAP0J/QP/Av36//8C9/0B9wD7EP8A/AQFBf74AwUC/wr5B//+A/r+AwAG//8S+/j9AgAC9/f7BgLvAwD2+wACBAICAP/7AAD5+/YEBgH+BQAIAgcO9wIE/wAD/gQA+wD7+gj//f4DAQP8/P/7AP0AAQQA/QH9/vsAAwMAAfn+/vz+AAD7AwQH/n8H/gcGCPoFAPz/Bf4BBff7/P7+/f3//Qb8AwQF/AT5BgD3EfP7AAH9/f8G+gIA9/4DAfcEDvr/BwoBAP0HAAP//Qf+/QEGAf0C/wP+/fwEAvQC9/v9BgUA/w33CgIJ/P4A//f5ARP/+fwE/wQA//78Afj//QAD//n//f79Af4G8/0G+/IA/IICAgL+/vwBAgr9BfD9AP0C/Qb+/P8HAfgC/PUAA/4GBQ36/wEB/fj2/vv6/v8C9gMkB/0M+OwE/gsD+wYDBAIDCwEC+/4B/gUGA/sCBfQAAAv//AX6/f8HA/r8AgT/AwUC+f0SBv0EBQICBAsCCgkDAP/5/wD9/gv7A/QI//sKCf73BwH+A/r/A/4A+gEDAff/AQb/+//+//37/AABAgb6Af73AQQB/wYEA/b6AP35AAQE+gv6/wUH/f8D+/z+Af7//AYE+/cCAwb8Cfr9/wEBAQIC+QMCAwEF+/0G+fv6AwMGA/wG/P8=`},{name:`rocket`,cat:`vehicle`,scale:.004171175750221793,q:`DAMO+g3+Af0J+AQB+PYBAO/67ggB+wEG/wf/+fwF+wL9Av3+//4E+Af3/fv8+vv9//oEAPUFBfgDDvz68QcF//7tA/kB9/z5CAL7BPb8B/0F+/j8+wL+8gX5AwIOAgEBBQQA+hL+DAoC+gX9/QH9+voBDgkH/Pn9/wj7/gD79f8C+f3+AggJ9ur8A/oI/gAI+38AAgYFAv7//PME/fAI/vf+9/z+AwkDBAD8AQL6//7+/P78DQP6AQEBAvn2+wED+PsICf36EgL5+wX+BAgGBgP+/woG+/nzD/cCBfr+AP/+Af76+P/56v3/+gv1/gMJ//0K/QACDRL+CAH/BPwC//z1+vT4/PgDAQECDf0ABAMA/wAKB/D4/oL4AgIB+f75Cw4HDfv+APb9APwJ8gj6AfT/AAf+8wr9AAgC//vsCfr2/f0FBgX38wEsAQAEAvAD/wMLBQUP/QAB+/zwCgECDQP5AgT6+w75AAv99wD6/v79/AMFBAH7+fsHBP8GBgAJ+fYFB/EA/gAC+wYG+Qj8Av/7+AD7AQgJ7wX4/wEB/vsDBwgD+/UC+f/6BwH5AwT5/v0HEAkHAQD/9/8S/QICCAEQ+QEICAT2CQEG9f4GAwP+A/0E+gPw+fwABADzBAP9+f/+CvYBBQQC/gkAAgIG+Pj58gYK/v/2CgL5BQL//gI=`},{name:`bus`,cat:`vehicle`,scale:.004505179529114971,q:`BQPzBwIA/wECA/4P/wQEBAT8/gYB/wT////9FfwDAQD7Bvv9AwT++AP6/v0A/gT8AQUAAgMM//0D//75/f/4/gLt/vv19gL+BwYHCf/5BP35+gEEAf/9Bf8MAgYW+gH7AgX9Av/9BAIA/AECBPoJ//z6//0ABP0G/QX9BggAAvv8/v8IAf0DAfb7AP78AgP7+n/8BAD/BgcCAP///fj5Avb69QH/+wUE/gX9/AADAfrzCgT1BPv0AQEEAgEJ+Qb+/AMI/f4IEO4BCQ8HAPr+AwX3/wT9Af4ABAMABfwH/f4I+/z7/AL8DAIAAAcABgIF/AQA//P6/Af8AAALAAIEAfr/9v3zAQoD/gAC/f38CgAJ+vwGAPIDAIL7AgMAAQD7/Qb/B/r4//8E/AMCAAH0/fkDB/78AwoDBQj9BAr5/fj2AQEBAQIA8/0o+wMM/u4NAvUIBwj//w0ABAP//vv5BvkCCQf7A/YFBwT8/AUC/gQD//D9B/wBAPYA+AL9CPYCAwMEAgP/+gYE/vv4/wcD+/0E/fwECgIHCf0AAQEA+QL9Av8A+v39+fv2//4EBfr6+QX7BwAFAPf6+P/7/v/6/gcNAPj8/QD7Af8J/f73CQYH+gT9+wEAA/sD/wMD+fn+AQP7APsCAfwDAQT7+QL8/gMG//4B9/3+AwL7Bf8GC/s=`},{name:`shoe`,cat:`shoe`,scale:.004397453285577729,q:`AAQH/f78A/37APkIAf39BvcD9wMB+QYABPoCAvoB+v8CAAP0AgH4EAP++QIB/AX9BAUA+/oPAf0BAgD8C/f7+QDr/gcE9wD/Awn/Bfv8AgD7BPUC/QAAAAYDAP4C+QQB/QIBA/UHCQMBAgj8//YICA/9+AL/9/kEAgH+9wAH+gD3DAD3DfcD/+4BAQcD/wEEA3/5AAkD+wYCAfv4//4DC/8AAgb5BAAD/AIDAfwE/gHs/gAFCAf9/gQD/wX8AAT/AQH+Af4JEf38+fz+9QQD/f/8BAoBBwMHAPP+AAD/APoE/vD8/fgBA/788/UDAQD99wMCAvX5CQMA/gQAAAUHAP4D/gD6/gwC+v79APn4/AME+AID/u4AA4L1+QP6+/4BAvX7AQL99vUG/gIF8PwA+gH9/gL7AAcAAAEF/gEH+v72+/oA+Qf5+P0W+wH7DdwMAfYC+/4P/Qj/CQT7+gIB/x0CAP39AQMAAwf++f/8//wIBwkBCPb9A/oE8wH89QP+BfoI/vkAA/P/+wIFAfv/CQf//vz2Cvr98gH+B/7+A/cA+/8HBQAA/QH8AADz/AD9Bfn9+QsEAQv9AfsC/v8FA/4BAvX9AwLxA/8C/v8BDv8A+voC/AD/Bvz7A/0A+/v///v9AgIBBf0BAgD9+AT88QHx9/gFBQkE+gj+BPz7Bgs=`},{name:`sneaker`,cat:`shoe`,scale:.004502277674637441,q:`/wIE/wj7/QD8APgKAf/+CPwD+fwB/QT/BwMEC/sB/wP+AQT7BAT7CAT9+v8D/AD9AQj7/vYQAAL+AQH/CPf7/P7uAAEG8gABAgf8AwAAA/75AfcB/P0AAwUAAP4E9wMB/AX//vkMBgD//wn5A/cHBxD+AAIB9vsD/wMG+f4E///4CQP7DfsEAPD+/QIE/f4DAn/2/wMB9QQBAf4AAv4ECf/8Av/7BwIEAQECA/wB/f/uAfoDDQL9/AABAgD1AAAA/wQABfYIEPn8//r+9QIG///5AgL/CwMBAfb9/gIB/fsA/PYDAPgE/P3/8vAECwIE/AD//Pv/CAj8/QYBBP4I//8G/fr/AQj/+wP9/vv2/gYB9wECAPACBILz+gT8+P4DAPMHBAEA+PoDAf8D9/4D+f/+/wL3/AoA/wAL/P8J/f71/QYD/AP98wAS+gL4DOEKA/UCAQIJAAT/BgIAAwMB/xoE//3+Af0BBQj8+v7+/QAHBwX/Avj9BPcE/QUD+AT7+v4E/fkABPT//QED/wAABQn9Avr2A/kA8wP9A/78CvgA/wAAAgL9+wD/AQL0Af/7Avz5/g0G/Qf8//j2/vwFAwQDAPb8AQDtBf7+//39EP79+vr+/wX/A/j/AgD9+/oB/Pr6AgUCBP0BAf76+QH78wD49/oHAQwE/gUACv78AQk=`},{name:`boot`,cat:`shoe`,scale:.004437404354726236,q:`AAEO/gL+Cv3//vr9Bfz9Avv//P7+/gj+AfoC/Pn5/v34/QH6AwL2EwUA/gEB/wH9BvwD+vYFAgEE/wH6B/j8/QTqBgQI/gAFBAn/Af38AgIBBvkB/gIAAgH8/AD/AgUE+gD/A/8LBgUAAgUBAPkEBQUA/gT7+/wG///8/AIA9//8CQD1Bv0D/OwBAP/6AQEDAX/6AAMG/wEBAfj1AfsEBv8DBAX/A/3//gQIAQII/P/z/gL+CQMBAgEA/v39/fj+Av7+/vwCEvwA9///9QQEAAP5BQoHBwAAAvT/B/8BAfoC/e/7APv9CP368AL9/AAC/AEI/fr7BwIE/gb4CP4CBP8EAgL0/RL8+wcD+/v7/gMC9/8FA+7+A4L2+QH3/foECPwI+gT9+Pr8/QEC9P4DAgL9/gj9Awf/APsB+wX3+vn7+v8B/w359gMi+QQGBdwM/fYF/v8GAQD6Bwf4+gb+9hAG+gD9AP/8BQj+9gcAAfcCAwUEEv/6B/4B+AAE9/78BPgHAfkICfwJ/gQCAPYDAv4D9wH4CfwH8f0CBwT/APz9/wMDBwACAAQAAf/0+AD6//P7/QQF/wgA//kP+/0DBwP/AvX7Av3zAgEA/QIBCQEC/vf+/vz8Bf78AQf8+P8ABAL8BwcCBv3+/Qb89g769wL2//b9AwMC/v/9BPr7BQk=`},{name:`sandal`,cat:`shoe`,scale:.004404603496311218,q:`/v8MAQj7CQL8B/8L/QL2/wP99AP6/Qf+AfkEBv4A8wT/Awj9/AHzDP7/AwIH/gD8/fn+/fkHAgr//wX+A//7AAPrBAcL8Pr//wD5Bf36BQX7/f76BP7/+wb4AfwC+wH3AP4DA/wEBgT+BgIDBfsGCg4A/P78/vsF/gb79gcG//7+Fgf7BPYBCPL5/wgC9P0EB3/5BAUC8wMABAH6+vj6Cf///QL8//8E/v/7APv9+QH4/QP6AgH//wT9Bf8BAQcEAAIAAwcGEvgC+v4B+QQB/gMFAAf7AAYQ9/b/Af4B/wID/u7/AP3+Bf368vEEBv76/f4C///5CQEA+AX+AgYKAPgA/gP/BQr7AvoAA/Xy/fsA9/4D/e7+BYL0+Qf3+fsEBfz9BQYAAP4F+f0E9P0A+v/2/QX9/w0BBAAEAgED/wL/+/wBAAT8+f0T9AAFCeEL/fMF9/0KAwQDBv/6AAT//RgH+f78AQT3/gn++gT5AQEDAgj7C/r7DPkM+P7/+gf6//0KBPP/CP0B+wMB+PUB+wQFAgH4CPkD9wT+Agj8B/v+9gL/APkD/gT3///x/AD///MA/wUC/wUECP4DBAIEBfz9+vP9BAny/P7/AAT8CAD8+P8H/gEAAf/6BQgE+wD8/f0A//X3DAD/AwP+/gT78wT4+/kDBf/+/gz/BQP/Bwg=`},{name:`phone`,cat:`device`,scale:.004610272373740129,q:`/wT+///+DAEHAf0PB/r+BvUG7AP7/f76BAD9CgEFAv3//f/8+P/0CAP+BAAB+wD+BQMAAQQM9f39AfwB+/78/gHrAAEA/wEBA/8EBAb9C/0C/fv//gcB/wD8AgcKAQH7AQP8//kFBfr9AQL9APcJBAX9AAP9+v4EAQQD/QT8/QP6AgP+BfwE++b8AgcCAfwAAH/+AwEBA/gF/vr5/vwCAwf//wACBwD99QAFAQH+Av/eAAUBDPwE/vz/AwP9AfwH/PsCBQX9EvUDAvz/+wcHAwH9BQD/C/sAA/36/wH7BQMB/vcBAwYAAQAD/wMD9wL9+gH9Bv/8CQoB/QYE/wECA/8EAP39+gz/AvkFBfwBBP8D9/oE+/H7AIL8+wEA9/8ABPwGAwABA/gACf4BAf4A/fv9/fv/BA8ABv8F+/3/AfgE/vz8Av0E+v0X/Qf+/fIIAewDBQUIAwcC/gH7Af7/BPQCAwAB+P/7AgYA+wD+/P8H+wD8APwBBQAGC/3/CP/8C/wC/fMCBgMCA/4AAQMIAv76/vwE//cI8gIGBv77B/z/AQEFAf4B/P36/gD0+foD/fz7/wD/BPn9BQABAAMBAwIH/vUA+v/9Af39Cvz/BAgB/wIB/AD8//4ABQf/AgT///75/wf7A/37/v78/P0J7QH+BPkD/wMBAvkDAfwDAwI=`},{name:`laptop`,cat:`device`,scale:.004655209582621657,q:`+gLqAAQACPwC/QALBP79AvgD+P8CAv4CBQEAFf/8Bf/9/P8L/QP5CQP3Bv7/APwEAQX9//wP9vz///r++P78BfzuAAIMAf7/CwD/AgL6//39APP7BAYBCQAGA/oFAPsA/P0ABAUC//38A///APj/CAIBAgQD+f0F/gn9Af3+BP4BBgMBAvgCA+v9+gj9/QEA+H8C/fz5AfkBAPoBAPoE/f78BvwEAv//+QT//wP/+PvfCAcAAf3+/gD9Avv9+gcBAP8BCfsHD/wA/gX7BQQFAAH8+/kE/gH+Bf39/QIA/fr9BfsEAQAA/v8EBgYAA/4IAvwEBP78CQgB/gP/Av0B/wL/Awb9/QoC+f8A//wAAQUA+P/9//H9/4L9Av77+wAEAfkB/AEEAv4DAwECAP79/vn+AwP/BQQJB/7/AAD7/PwJAQMIAQb6AP4T+Qr9AvULAPMBAgADBwUE/Pn9AAAE/PMCAP//Av75/Qf//f77+vsAAf0EBwP9AQMCAP39//z+AP3+BvwIAQX6AwQIAQQCAvz5BPz8AP0K+AAK/wEDAwQA/wEKCP3/AfsAAwP5AAL/+fz/AAIJ/fz/Bf/8+gT6/gkAAf8CAAMC/wMDAAT7AgT+/fz5/Qb//QcAAgj//vf+Af79AgIABP0EAPkC//wD5Pv9//cCAgT/Bv0AAPf+AwQ=`},{name:`remote control`,cat:`device`,scale:.004668123609437717,q:`AQMDBQH+Cgz+AAEHAfwC+/j8+P4AA/oACAH+AP4FAAIB+vv7/Qf6EAD7AwL+/v//AwAA+vwD+v/7/gEDAAD8/gDuAQUF+v4AAQIBBAD7A//8AP4B+/oA+wX6Ag7/AP/7BAID/vj/CAX5/Aj9/PoA/wkD+f3+AP0CAAcCDP8E+gL/BAUCAPwG/On7/AD/Afz//H8DCAX8Bf39+gEAAP8ABQD/BAL9/wEAA/8C/gT/+QDr/wD+BwP9AP8G/QEBAf0DBAP/AfsGDgj6BPL++/4A//z8AAABBv4ABPsHAwH3Afz/Av/5/wH5AwD/AQn9BQEA/gEJ//8DBhECDAUHCf78BQYD//wCAgL/AvsE/v8DAAL7/PwC/vT/AoL9+QIDAgH/AP0HCvsACPgA/f79+gH9AAL6/wP1AA8ECf4EAPz7APwF/fr5/foCBQAZBwwBBfUF/vf8/AL6BwQCAwH5AP8I9PT7AwL++v//+wgF9f8EA/kD+gP6/vgCBP8ADAH/CQP6AwL/BPT9AQkJ/AH/AP8FAPX6AfoABPz/9QIDAPz8AwICAAAFAAIBAgMBDAr4+AUA/gL2+/0ACPj7AAX8BAn/BQYC9/IDAAX7/wT7A/7/CgT6/vj+Bfz8CgIA/P0GBPv//wEBAgL9BP3+9wH9/v8C9AQK//7/Af8DA/YAAgEIAf8=`},{name:`game controller`,cat:`device`,scale:.004514804975254329,q:`+gAMBAMABAr9AfsE/fn+APIG/fv7/P38Bv4EDQL+/P8B+gD+AQb7Cf38BP7//QMEAAQG/v4G+gD7+gL//Pv9Af7vAAUF9vz+BQkGCf/8BPv9B/UA/QEEAv0D+QgEAPwCAQUK/PoACAL6+gv4/PMI/wII+f/6A/4C+gEACP0A/QYBCv4A//oH/fD1/QIEAQL/+3/7Awf8Cf/7Av7+/PkBBgT9AwD4A///AAIDAAP//Pnm/wH8Df8A+v39Af3//v4A/PkEAAMBDwL//f788vwE+v39/gICAvz7/vwDAgH8+P4ABfwB/QIDCQED/gIIEQAC/AL9/gADBRD/DQcCDP4DAwUD+QH6CQIAAwD7//j7AQcH8/0D/fEBAoH//QD9Bf8I/gEDCfb6Bfz/AAP7/PwD/P34AwX3/QoHBQUD///7/Pv5BP0BAQAB+AEeBgcGBvAN/fX//QQECgID/gP8BAAD+QAACPv++wD9AAkFAwL7//8DAAP/CPkGDgUBBgcDAgYE//v6BfED//8QAAD4/gcDB/v7Afb5AP8D+P0BBP73AP0CAfwK+gMCA/kEBQT4AAL8Afz9/QMHAfT9//7z/fz6+wUG+vMA/wf+Agf8CQj9AAP7/fQAA/76BAMCAwMDAfr+A/gEAgcIA/r/+/oC/O/85AMHBAH+BPv+BAL/AwYEAAM=`},{name:`camera`,cat:`device`,scale:.004693613277645562,q:`AAYCBP8ADAECAQEM/fz8A/f+9QD9/f0BA/8DC/78/f8N+/3+BQYGCgEBAv0I/voA+wMEAQEP//3+Af3/+f76BQPt/gICBfn7BgMDDPv9AP/+//0EAwf+AQME/QIGAAb/AgEE/wMB/foC/gIC/voJBAD9BAoB/P4A/gIBAP0DAwIDA///B/gAAOr6/wIB/wEDAX//BAYABPsE/f8D/fsIBAb9AAD0BAIH/P8EBQgA/QDmBAYFFAUE+gEBBQAN/gIDAf8FAfr+EAEGA/wA//0EAAH///oAAgYDBP74/f/9AgEFA/oDAv79/f0CAAUFCgACAAP/BAD7ABAGAf0AAQD/A/wJ9vz9AwUDAf0BBgD89gUG+PoH/fL9/oIA/wIEAP7+//4CAP75/wD9+QIHAQD9/P3/AvoACP0BAgIE/QD7/v37//sF/wIG/QAU+wL8AeoL/PL8AgcEA/79BP/4//8L//0GAwP+/vwA+gcA/QL6A/oGAgAGC/n/DAwGCAQNBv0ABPv+BPsF/AMFAAAC/wj+AP78AvwA//sF/Pz9Av7+C/35AQMI//78/fz2AQT7/fsCAwP8/wYCAP8F/P/6/gL/AwIMA/r/AQH/AgT8BAH4AwMB/AH7/wT2Av0B/QDz/fsBBP8EAAUEAwD59//+AP//9gED+v/+/wYAAQD///z6/gM=`},{name:`speaker`,cat:`device`,scale:.004547401676027793,q:`AwAG/AD/DP0DAAAK/PkEA/78+/r8AAb9+//8BwAFAAf/AP8B/AX5CAT9AQQE/P79+/0BAP4E+vz//wAGBv7+BgTrAvkIAv8CAv3/Bwb9AfYC/gIM/PwNBwYNAAL5+wP7AwT+AwUFBgUF9AL///YCBQj+BQUB/gL6/QYF9gMB/Pz7CAH6BAID/9r/+gD/AwH9AH8G//sB/vf9/v8HAPgG/wD/AAP+CgD//wMBBAb8/ALwAQr/AwMDBvkCAP77Av//AP4BBf0ED/n7BPYAAwYFBfwA/f0AAAb/CPb7Av//+/sF+/8C/fcB8gADDAP6DvwE/v75Bfn/Agv/BQECAQIBAQD99wL2/wUD//sDAf34/AAF///+/fD4BYIH+wEJ+AH9Bg8I+gMBAwIAAP0BAvsG/fkIBAf9+v3+BgQE/QEC+f75AvsA/AMIBwAcCwMCBfAA/OcBAQoG/gL/AgH4/wUFB/f/AP/+/vv/+gT+/f/+Af4KAf0ABP4BAgf/Bf0D+wECAf4I9/4A/P4I+wL/+QQC+QEAA/n9BPwD/wIGCP3/CfX/Cf4HAv///v79BAD9/QAB9vv0BAAE/v8D9v/9/P38/v8DBvgHAAL9BAUDAxH8Af0A/P3+Af/4AP78BfkD/wL9Af4ABgUBBv///f8G/Pr+5P3++wcA/Af6BP4CAP4B/wQ=`},{name:`headphones`,cat:`device`,scale:.004548452970549816,q:`BP8N///8EwEEAfoJ+/8DBfYA+vz6/gYEAQT/CQME/Aj++wXx8/7y/wX6AgIKBvn++QUEAQIE+vz//Pr9//7/AALw9/4F8P7/AP/6CAj/B/0DA/n+/fz8AP8FAv8B/v4B+gT6Af3+AwcD/gb/AvQICQn9Cf/9/f////sA/AIF+P/7Cfz8/vkC+/P4+wf5AAQA/X8D//oD+QIA/QH9BfcEAP/+/f77Af/6+wQCCAMC/wHwAAMICggBBfsBAAIGAAAF+vgEBwj/DvAAAfwD+wQGAgT+//0BAQP6+/n2APz9/wcCBAcHAgID+gH/BAgBFAQF/gH5AwT+BgYA/wQCAAcEAQD5+AAA/AP+CP0F//j7/gcK+vr++fADAIH2/AAB/vz6AAgC/QQCBQH+CPwF/v4N+/IAAAr9+gD7CgX9AAMA+/8H+gIE/goM9/cI/f0EA+4H9+wA/QcCCQIG///7AQEEBAcA/f33Bfz/BQb6/QEB+vv+/vwCAgT9/wkE//8FAAcDB/v7+u8G9wIG+P39/foBBP8E/vr4/v0F+f78/gD/+/gA/gEG/gP6/wIGBPz4+/sA9//2/v8HAgUG/gHw+v0F+AMD/Pr//wP9AwX6/wX9+QQB/QD7/gL//QL9BgMCCfz8/PT6//n9Af39/voF+e4A6wIA9wAF+wcFAvgDAP/+/QE=`},{name:`computer mouse`,cat:`device`,scale:.004456244585082287,q:`AQwF/f/8AwAK/QICAf79++r6/P8F/f8AAAMEAvgL+wYBAQL0AA35CwP3CgEA+gb1+A4D+AIH+gAAAgL/DAX4/AHv/P8H+Pz/Av79AwP7AP3+/gT1AgED//oI///8/Pf9+gADAPUCAAoC+AkA/vQFCggB+wIF/QL7Agr5Av8BAQEFBgAA/wAEBOz99gQE/gD9B3/6BgD7Cf0G//39+/r2B/4CAwH8/wP/CQAD/Af6+/rhBP0CBAID9wD+A/8E/QIB/vkCBQUCD/369fn0AQb/AgAD/AII/wX+AfgHAgkD/AL8Avr/+PkD/wMDBQYEFAIB/v0LAAAIBwwFAAT/AfsOAgj9AggA/gn5AP8CAAH//wUI+f4H/vEABYIDAQL4+v4F/wAK+gL4BvsHBf8A/AH8/vT7Awf2+hgIA/8JAgkC+v8J//4GAQQD/foW/QYCAe8H/fz9/QUCBwMHAgH/+/gG/Q38BPz6AQH8Agn9/fz5/PsDAP8DBfoCAQP/CgIA/gT9AwP6APID+wUB+Pv6Av/+Bfb/AvwCBQAD/AUEBwH+Avr8AP0GAwMBAgb4/wL2+wAJAP0AAgD/AwD7//7+/gj//AAD/vQF/QMCBQUCAwsAB/79//oB/fn9AwAF/AMH/v8A/AD9/f0BBgH/+/77/ukA3/8G+/v8+QMCBAIBAvoFBv8=`},{name:`keyboard`,cat:`device`,scale:.004592209350405716,q:`AwLyAwX9FgICAAEH/v7+AvsC+P4D9f/6AfwCEP78/wH//fgGAAYFBP37Bf/+/QAEAgMDAwMR/AL6AQQG+Pz3+vvv+QEI+vz9BAICAgL1/wACBP4B/PoABwH89QsJ+fP9AAL9/gICAwMC9wX9+/QGAwT/AAAG//0FAQL7A/sB/gD/BwAD/v8A+ugA/AkBAAT8+n8DBwT6AAIGA/j+BvsGAP8ACP4EBgX//AIF/wH6+ADsBf8GAgD7+wX/B/wA/v8BBf4BA/j/DgH6A//3AP/8//r9+QYEBP3++wD///8B/QL+BPwE/v75AQAEBwL/Cf4IAQD8AwIA/wb+BgsDBAEFBQIACgP6AAED9gH++fr8/QEO+QUF+/L5+oL9+wX+/AMG//r5BAb+/vr9+/7+/f/+A/r7AQH5AwgJBQUCAPzx/PkDA/wD//38+QIS/AEAAe4CAe38AwkECAEKAAED9P0M+fr7//38/QH6/gQD/QD9Av4D/vwCBPv7Bv39Bf7//AL5BAD2BP4C+f/5/AEBBv7/BwP6CPMABPz/9wEO//8BBAL9AfkH/vsHAAQCBPz3AgADAQL5+QD+Bfv+Av/4+QL8AAYBA/oE/wb9/wP9/gQBAf36AvgC/AEB/QUFAf7/AP0A/fz4AwX7BgAB9gX5++0D5v0FAvcIBgL+A/wBAf0FAf8=`},{name:`hammer`,cat:`tool`,scale:.004307511753923311,q:`CP4NBP8FBAIGAvsKBvj/+fUF7Af8/Qj9CQX/+AAB8gQFAAL/9QQGBv4AAgX6CwH+/wP9AwYF+/v9AwP7+PcECv7t/gH79vv+BPv8BwP8/Aj7CPkI//8FCfwE/AUCBv77BQP9/vn5Bv/8/wkB/PkKAPr7BwP+//EE/wcEFAX/+QkFC/sA//4D/eT5+gj7AQEC/H/wAPgFCv0I/wQDAfsFBgv5/Qf7BwP7/Af/DAYF/AL6//UIFPv//gcC+wH5+gMA9/gG/QAED/77/QX8/QcD/v39AwYBAv0I+PP5Av37DAgCBfn7/P38/QP9+wACAAEDAwj6BvX8/QsIBwEEBf8H/QIA9vf+AQf7Bf3/APj2/wYE+/4J/e8HA4IF/AX/BAAB8v4I/wD//AAD/Pr99wMFBPn6+PcD/ggCCwUHBfjs9vwAC/AMBwwCBv8iAQsEBOj8/gP8/An3BP34+v73Af/8Bf0KAP0A/g37Agb+/QT+AAIE/fL0Cgn5B/wCAgUGBvv6AfgC//oG/wANCgb5/fX6BQD/9gADAv0L7P32AQUOAvkAAff9AgEC/vwG/wH9+Pz5BAEFBQoCA/wEBAML/P3/+wsDAgcAAQb7Bv8H+wYBBQb//QEF+QH7+voHCP/7BAT7AAgG9QT7/PgF+vv99f3++Ab8/gQHAgAAAQECAv388v4=`},{name:`wrench`,cat:`tool`,scale:.004437814547320989,q:`BAMGAgcIBQMAA/wH+woB//3+7wIA9wMCBfwCBQIA/gMPAAL59AICAf8DBwH0BAAJAgz7CAML//oD/v8B+vv3+wHxAgEA+vX8A/0B/gIGB/76CwIDA/4H+Pz0BQIAB/sBBwEC/wL8/Qv7/wMEAfUCDAD8BgkAAP0K+//7CQf/+ggDCfkF//QC/fL/+ggD+AT++H/uBAH7AAEHAP4C//0D+gcBAAL6BQP59gL1AgsC/AECAvsCH/37BQb9/v/5/Qj9//0A/vD/Df75A/b1/f/7AAj9Bgb9A/8G9/b8/gMCCQIB/wL7+QT9/fr6AQUDDPwG/gX8AvkEBQwB+AX+Cf71Awf7+fr+/Pr//v77//oA/PwB+QAB/e8FAYH+AAb6/wX6APkDC/8KAwAGAP359wcFAgH2//EEAwMF//8M/P36/PoBCfX8BAz/B/4n/AQAAPP+/wIB/gQC/QL8//37Bv8C/QH//QAD/wX7/wUBAAv0BQT9AfsBAAMBBfX+//4FBfn/B/kFBP3+A/0PAAP5/fn5APsCAP/6CfoE9wL3//oBAvoBBQACBvsB/gcBBAQAB/78APf+AwICAwL3Cv//+vr3+Af++ggBBAb3/AH+/AX/AQX6AwUBAAMCBvwABvf9CAf4BQQAAwED/gQF+fj3++z6+wH2AQEEAQr8+gH7+gP47/4=`},{name:`screwdriver`,cat:`tool`,scale:.0042938139494948496,q:`+gQM/QMBBQP8BwMFA/36+vn48QMB9gIJ/wX++/v//wEHBQD9+wn//QMDCArzAgMABgsGBvkV+fUDBwz7BPf89f/wAwMCA/kDBf77/AIGAP77BwIB/gECAQX5/QoIAgEA+woD+Q76//z79gL4/fMRBQYABgsA9/j+//8DCgb8/f4FAfz8/f4BAuT7CAMJ/P0C+X/2/gD+CQAC/AADAgUGBf/3Bv39AAH3/wL1AQP69v36BPj3HAT+AQr++fv0AQEF/PwC/+0BDf4EBPQA/fn+AAL7+gAAAwMK+PcCCfsF/QUA/QAD+vz5AwQBAQb9CwgEBAAJAfr+AxEGAQIDAPwDCP/7BwD++Pn1+v8A/vr88ggO/QEA//H7BoL+AP8B/QL7BP4KAwQJAPYB/vb79AEJ/v/7Av37BAUHAgEICfj1+Pj6//EICgH6CQIm/wf/BvEIBgED+wj2///5/vn5A/39+gMC/gL/Ag75AgwEAwgG/gEJCPYDBQgF/fL2AgMABfz7Bfv6/PUDCP4PAAT6A/r5AgH8//39A/8B+AD/Avr9AQAAAvsECwAD/wEH/wEC/wX9AQD9BwID/vX+CQAM8QT/+fwEAPcEAv7+/wP++gT5BgD5CAf/AQIAAAH0BgMABwP/+v8N/P0B/gf29vr4+OT69AYG/Af+AwYHA/z//An4/f8=`},{name:`knife`,cat:`tool`,scale:.004527546758726826,q:`AAUGAfkE/wcFAwEHAwP3CggA6AwA+//7/AUD+f/+/wP/BQUBAQL+BQT9Av35/gX5/gUD/gYO/fv0A/0A//sA+QDuAQIFAQAHBf4D//X8AAH7AvX9BPsB+gT//wIQ//0BBQkABwX6AAYBAQL8//YEAAP8AgQAAfcA/QMCA//4+f/8DP0IBvgA/+MD/gMNAgEB/H/1/P/+/QEF//33BAQFAQL+AgIBBgf+AAf//wH8/fz5AgP9Cv76/QT/AgL6+wMC/gH9BAQAEP4BAP/7/wT/Bv8AAAQCC/8D+/oEA/v9/PsB/PwCAQD6+/78BQr5/QH//wECBff6BA3//f0C/gL+AwEC+/sABPf7/QUC//v+/f4F+gIC+fD9BYED/Pn+AAMJBvL+C/4D/vcC/AL+/AEAAfv7Av/8AA0EBgME/gT3//0FAfgBBwP8Bfgk/wj+BOkLBPr+/AME/gX9AwL7/gID/RD+Bfn7/A35AQr//AL3//8GAv/9A/oABu77/wb8/gT9BQD9A/MC/wEH9wT5AgAAA/78//r9Afr9+AL+Bv36AgL/BgQFBv8A+/r8BQIB9gn6APoFAQkE/gL7AgMM+QIAAgEG/P3/AAb8BP4A+AIBBAf1/fsCAwIB+/P4BAn1C/j9BAIE/AEF/wH+AAED9fb47//1AAL9AAAEAAAGAgb+/P0=`},{name:`spoon`,cat:`tool`,scale:.004397565924276517,q:`AgsBAf8FAgL9Cv0N/AQB/wv97w4C+wT7CwQD9fsBBgX9Bgf99QD8BgL/Bgb//wMEAQECAQUG/f8BB//9/AP/+QDtBf0G+gX/CgQBAPn5/PkBAQH7CAAD+AQDBAIDAQAHBAT6Agb5AA8IAAYBA/gLBQQDAQMB+PcD+QIGCwn+/gQBAvYCBfb/+tgF/AMD+f8C9H/vBP0HCQgE/vUJ+/v++gEBAfr2BAj6AfoABQD7AAP1AP/+BPz6CAAEAPsI/QYAAvkB/goFEP/9+vj3/wMDAQMCAgn8B/sI/PgABwD+BgoF/gD9/Pn7+vwFBQn89Aj/Cvr/Afj8AwMA+wT9Af0CAP/6BAL8Af79AAYA/vj8/AIH+wUC//D8A4IAAgb//AUABPkEAgUCAPYCAQP79gQGAfv2Bfn7/REE//oIBgD8/f0F/Pz7AwQEAv0UBAwDAuYR/QEEAPwH/f78A/oCCQEF+RT9APsCBAf4AAj8/AT7Af79Av/6/fv+/vb8/wn8Awn/B/wG//L7Af8I/P/8/v4FAwD++/r6AvUG+QD6A///Av0GCAf9AgX8//z+Bf7y/f0D/foBBAP6BPf9BvIH8Abz+QUJ/wYABAP+BP39+PsEBfv9//4CAv/6/vwAAwABAAD8CQQEAP8E//8EAvoDAPL75ADsAPH+/AX/+wADBQL/Af8=`},{name:`key`,cat:`tool`,scale:.004513113517460861,q:`AvsLBAIIEwP6B/sMAQUC//z79AcB8wP8BAIA/QL9/wEB+gMD/Af+BwAAAP32CP/8Awf/AgUK+v/+/gYF9f78Af/t+QEB9P/7BQL+Af8CBP0AB/v+Bf0A+wD1/gQB9vf4BgH6+gv4AgQD+wj6APYCCQQK/QYH/vkAAAEBCv8C/gYCCAED/PgBAewC+wQD/gH+/3/xAgYE//8BAf/3BfwBAAL+DgIBAgP4/v8BBAX/+gD1B/wBB/f+/wkBBvr4Agf+/f0DA/kFEPn5B//6Awb7AwL/Agb6/f4GAfwBAP8KBRD8BAL+/Pr4+gMCAgEA8QAG/gL/AQD/+QoGAQsCCwH7BQL4/AMCA/z+AQgF+vz3+AIK+wAA+vIH+4H9/AX9+f0AAPYJAQIGA/f5+gL49PsBAvv59/YBCAD8/gID/ff0/vcHB/IABQAFDPog/gsEAPgK9vcK/wEB/Qb//wP6/wANAAUD/AAG/QH9/AQD/AIDCgEDAgIH//4A/P3/CP8EBQj/BAP9BfQD+wgFBAD///8CAvgE//f4Bv7/8fv99wb+AwAFAfj///8EAv79AgD6AAQBCQD/AQQCBPn8BwX98wH/9gQCA//8/wIABQL6BP/9A/77//wB/wD+Av8BAgQAAQEBB/7+AQcBAgwE/gb79/T98gEKB/YA/wID/v74APr++v4=`},{name:`scissors`,cat:`tool`,scale:.004557132251619354,q:`AP4EBvwKAAL//AQA//7+B/f78Af++P/7CAMBAAQIBgYHBQYD/AX0BgP7AAAD+wT9BAYB/AEAAPf2BwED+P7+AAHxAAED/P0GBPYFAQEBBPn9Aff6A/0D/QL3AfcIAf0BBggD/gv7CQX7+/gEBPoB/wMCBgUHAwMA/QQECgT+BAL/DQMEA/QH/vH9AAUC/gD773/zBAX69wULAf7/Bv8F/gX9A/wB/gEBAgj8/fwC+Pv2BPn6Dv7/Bwf+BfYGAvwGAv3+/wYKDv37Av8FBQT9///6+gcCBAAH/f37+fwCAf75BQkG/Pr6+/z//QYC+gb9AAIFCf8HA//3+wAD/gD5AwD4/AUDA/31/wQG+wABAv8G+v4C+vH//oIE/gT5+f0DBv4E//4HAvr/+wP78v4C/fkABgEE+QgECAECAgT++v4I+vv3BgEGBfsTAggJAu8UBPsG+foEBAD3B/76BAP7Cg3/9/wDAgP0/gID+//3Av79//z9/QIAAf4DAQEDA/4BAwT+BO3/+QMC+wL8AQAD/wABBPkHBvj/+AD3+wT+BAEGCQj+A/72+vv+AAH5AAn1+/kEAgL9AQb8Cv4E9v4B/P8J/wD9+wb9A/788PgE/QH7AfwBBAID+vgA/f4H/vj6BwQG/wEEBQD/9voA+u8B8vv4Bv8I/gIFAQD9BQr6AAU=`},{name:`pen`,cat:`tool`,scale:.004608243938506119,q:`AwkABP33Af0EAQAGAvoD/v0C8gQC/QAGAAn+/gD+/vsG/gL9+AL6AQX9BAH4/QX7+wsGAAcI/PwB/wIC+wEB9/jtAAIIBAACAwIG/v8BAP79AfwCA/gA+gAA+wALAwT//QT++wT2AgP/AP8D+/YLBgH+AP4BAv8A/QT/Av39+v4BBvwA/fb8AN0DAQIAA/z8+3/3/QD//QX+//wC/wANAvsBAQMBAf0C/gcC+/4B+QHy/fwDBP8B/wUE+QD+/QYD//wBAP8AD/3//gD7//8CBQX/APkFAwAD+/oB/f0D+gUF/QEF/fz4+///DwsC/QMCAf0K/QP4CxACAgIC/voG/QD2+vz6///9+/3//Pz7BAcN+wD+/PL5/YL6/v0C+gP9BPYCCAIEAPYBAAEC+AEA//oC/AH/CAP+AwAF/P7x/QH8+vMCAPr/BwAcARECA+sIAPMDAwUEA/r9AAD4/v0D/QkAA/z6BAn//gb+/gD9AP8D/v/+Afv9//P+DgL+B/v6Cv8ABvT+/AUF+AEBAgAA///+A/z9AQMF/AP7AQP+AgIABAEHC/33/gAF//z6AAL1+gADAgX//fkAAPgE9AcB/gEG+vr9AwP6BwH++fz9AgH6AQP6/wb+/AH8/wX4Af4BAfkCAQH+AQH7+vz9/ewD7gACAfv/AgT/AwMHCQEABAA=`},{name:`chair`,cat:`furniture`,scale:.004344923289742056,q:`/v78BQgDEf7/Bf8FBAD7AgUAAwf5AAUDAvwBEPoF8wr3Av8CAADyEAP9AgIDA/4CBA0DBf0R/fj/AAD+/AL6AQLoBwIYBP39BgH+AwQC+f0D/v38+AIQBQAFAg4LBf4D/gEC/QL/Bv0B+vwE/fkNBP7//QL/AP4B/f4BBQMI7/4BEAABBvf++ez8AgL7/fn/A3/+/vn/BP8CAf4IBPgO/P4A/RD9Bfz+/gMIBfwGAv/xBAIHBP/8/vsB/P///Qn//QL3Av4FE+0AAgD//f4HBQIF/AX/+f4JAPUCCQX2Av8EAu0CAAD7BfoC8QL5AwH3BPsCAvn4AvX6AgYAAAIA/ATz/P/s/Qv+//0CBQD+/gQE/wAI/e/3BYL9A/34+wb7AAcPAAD3/P3+A/v7+AIB/AIF+/T+DPsDAwD5/v8F/gb5/AAGBP0C+v4TAPwFCOsH+e4G+gYGAAL9BQP9/v8K+xAI+Qf8/AL7AwMB+QX9/f8EAPr//fr6BPwB9/3+CQP+DvoH+AH+//v1+P4JAP4ABQcHA/j/B/gC7vz+9vz9AfkFAgMIAQD/AvoAB/v38wD7APLw/wv9BgX1CwUGBf4CAP4ECf4C/gL1AAH+8wz8/QUF+QAA+AT9AgEABQIGAf8ABvsODAEAAAX+/f38AQT/5wH3B/v8BAD9Af8FAQEB/QY=`},{name:`table`,cat:`furniture`,scale:.004407502534821277,q:`Af3qBQIDFf0ACv8A/wD8/xIF/An9/AL9AQX/BAEB+QD7/fkJ+gH9IwD6/QL1+wkC/QH+CAYJAAP8A/7/9/78Af/n/gEaBwIEDP4DA/z7//38Avn8/AEGDv8G/wQX+wT9+wEA+wEAA/f+BQID+voICf7+Bf/+/f4DAAT/AAH+8gD7CQEC//z9+Nz8BgQDAQD/AH8AAP3/APr+BP8I/voQAfz/Awr7Av4EBQL7A/b+DPzuAgEBAff9/v4BAf3/+wT+A/z5BwcAEf8C/Q0A+f39Av////wAA/oJAf79/QD++gP+/PAEBPz7AwAI9//9+AgH/wT9BgD1BAIDBwMC/AMA/vz/+fz9AAH+/P3+Avj/+wAF/v8F/vAB/IL/AQL4/v8JAAkACwH6APgAA/769wP9//sE/vz9B/H+BgTx+gMD/P3zAwMEAvn9/foQ9QQD//UN+fcC/QQF//78B/78+/4BAfv9AP37Agr+BgMA/wEC/P8F/vv/Av76BPkBAf/8Avr/C/oDAvsE+/wA/AIEAggABAL9Af4BBPoB8v0D+/4AAP0GAAEG/QT9/ff+AAD49wMAA/z2AQT8BPj3/QICAAcCAwYE/QMD/QT9AgICAgsD9P///P/79QL+/AADBAUIAwAD/f8JBQAAAAT6/AL///kE3gPzCP0ABAIBCgECAQP9BAM=`},{name:`sofa`,cat:`furniture`,scale:.0044551111581757315,q:`/QDuBgcDDAb7AgIJ/wYDBQL+CgQA/fsDAv4BD/r79wT+Af4E+gL3EQUEBwD+//0A/wkDAQAV+/r9AwEA+/r7AwHqBAoJ/wP2BAECBQUBA/38APn+/f4M+wIRAAoK+wEG/QIA/QAGCAT4+AL9/PsJCvwCABD9BP7++/8GDwAO8/gDDQcGAP8ABPIBAggC+/r/BX8AAgEBBAgBAfz/A/gJ/Pr8/Qv7AgT/+wABCPoBBf/1Bf8H9gIECgH/AQH4AQAD//75A/kKEfX/BQIA+v8JBQj9/vkFBPYD/vr6AwL3+gEE/fX+BQD4/v0F8gD7AAMA/wAABfn/Af36BQoH//0D/wT+/gH1BQcIAPoAAAT/+wMDAPUFAPEBBoL9+/79/v0BBvIG/AL7+/IBAv4D/v8B/wgCAAQEBQADBQcA/wAC//zs/QEFBfkA9/8F+AsHAeoF/uoHBQIKCQT8BPz4BgkJ+gj+BQb7+fgB/gQE+gQDA/sEAPr/APwC/f8D9P79EQT9CP8EAQoDAf4CAwUD/AL8BQYF/vr7AfAA/QgE+/z7AAD7BPkICAMB/v79/P79/QT6A/32/gkBCAb8Bv/6/ggE+/wJAvsDAwX9AwL8+Qn7BwEF+f38+wL6CwH7AP8AAP8CCv4FAgYD/QD5/AH6/ggB6Ab8/fUEAAT/AfsCAwf/AQM=`},{name:`lamp`,cat:`furniture`,scale:.0044231827803484095,q:`/wYSAwH9C/YHBvsDCAAAAfgC/Qn8AgT9/AEE8PwH+//+/QX+AvwNDAX+C/sI/P39Af4EBPwN+//8/wX99QEDFATqAwQEAAL9CQL9/f4D/gX/Avb9/P8KBgAR/wIKAwb++wP8+gIIAwf5Af0A/fUCAwT+AwT9/QAGAAIC/QICAv8ABgUCAP4EAtYCAAL7/QH5An8A+gL//fX+/v7/AvMHCPQE+QD8//3+/AL/AQH/AAXnBAL/CgL8AP4DBQIL/wgG//f4CPsGEvUA+/f9AQcEBAf/BvQBCAAGDvYBAwT+/gMBBPYD/gEA+gIC/Pz69v4KAAYBBP36CAAHAwH/AgMCBv/6CQAB/wQBAPz8APz++AgE/vcC+vP9B4IB/wEF+gD3AQb3/P/2+/gHAgMA9AEF/vf/BgP4AgT7BAQB/vr+//z5APwD/vz9/fgJ+wAFBPj9+usF/gAHAAn4BP0I/gMA+AkB9gADAwf1/gYAAAf6/gEG//4ABP/8//z9Bf8BA/z+CvwAAP0FAAH9+gP///3+AAT9AfkKAv38AwQB+wYC/QAB+gQG+fz+AOv6BQEABf/8Cvn7Bgr+A/L/+gANBAn9+voE/wUB+/v9BAAFAPz6AAcFAP76/QH3/QUA//36Bv37Af0FBwH/BvsA/v37+fr83wYBDP/4BgQDBQcBAP0B/gk=`},{name:`bed`,cat:`furniture`,scale:.004564996310106413,q:`AAL3Bf4CDAf/AgIOBAEHBgX+BwX8/P78A/8ABgP//QID+PwF/Pz+GQL+AQQBAgIEAwL/BgQT/AEG/gUC+/z6Bf7pAwUKAf3/A/8BBQL5B/r+AvP+Av4H9/0K+gUOAP4D9wH8AgMC/P37/wMAAfsKAgIAAwX3/QED/wQB+gQL9/v6D/8L+/r1+e39+wT7/v0EAn/4AfsD/AQCAgAB/fcHAwoB/gj3AwICAQQCAvkD+wLxBvwA/wD/AwIEBPr5AAMBBQD8/vUEEvUAAw0F8QQBAgL+A/0ABfz8BPz8Av///gYG//T//gT9//8D9fn6+wAA//4A//39Au8AAgUD+fwC/wL7APoABP0G//4CA//6/fz/+fwM/fT/CYL8Af8CAgAD//YH/wMFAAAGAQoABP7/BP/5AwT7BggDAQD6AP0E9gHu+AAG//727/4K8wwB+/QEAfEB/AIFAwQEAwP+AgQDAAP+Bv78APH6/QUE/AICAP8BAP8ACAL8/wEE/wAABAT9Bf8D/AMG/v4B+ggABAgCAgcE+vL+/f0AAAEL/QD8AgD4AAECCP0B//cD/v36/v37AwL3AgYAAv36+f0EAQAMBAUJAAEC/v33CP4C+QMEAQD99fj8/gIBBv//AwT8AP77Af8JAgP+AQL//AL6/wED6Qb///YGDAQBBQYBBgP+/gY=`},{name:`shelf`,cat:`furniture`,scale:.004299116416240301,q:`CP/xAwb8EPkBBQQTA/0EAhQC/gT7/QQBA/n7AQT+Avv+BfkI8wb6IQT6A/0ECfoB/goFBQj8+wMM/f79/f34/AfmAAIFBQEABAH+/v/9/P4FAv4CBAEJEPkOAAcZBwAEAf8H9/AEBAsF/vsEAPQD/gD8AAD8Cf4EAAAA+QL/7/31/wT/Afv7/usGCAUDCv8C/38E/wECDgIACAID/fMVBv/2/AH4BwICBAH/+/n7BAHx//b/DgD5DAMCAPr4+Pv+AgT2CQQEEQD7+BUABfr4B/8AAQABBPQNBfkGA//7+wL8AvkAAgIDA/oE+fwF7gj/+gT+B/f3BfEB/wEB/QH6Bvf6A////ggB+fQABvkH/QX+A/r9/fD/AoL9/gj9BP4CBPr6/QX//fgABgf4A/0D/AP+AAD9+foECf/0/QfzA//8/AUCAfYDCP8S+fwAAAUA++wFBAoK/QIEBv79AQcBDP0CCv35AQX++AQD/wYHA/UB/wUEAf//B/7+/wP7/vcFCAD9AfsKAgAO/gMB/gP9/AD9/foDB/0A9f4E+f7+Af0B+wMCAfsE/P33CPz7AgQB/fX5AgL8+/3/+/7/AAX8Afz/Afr8CgL5AgMB8PwB+/7++QID/AQCAgP3AQT5BQMAA/v3/P8A/gQF+f0C+/YA4QgC+AsC/QQG/Aj1/Ar5AQM=`},{name:`plant`,cat:`plant`,scale:.0044425129890441895,q:`AgDzCQb/DfgE/gP4DPn8AeUC/ff8/gECAfsABPj/AP/8+gb///kJBgEBA/4F+QAE/wcEAAEc/PP6Bf799v8DBf7sBf7xDgYBDP8CBPsBAvwBA/36/QAIAwIFAAP8AAT9A/wBAAAMBgD///8CAAEMBPz9BAECA/wI9v4D8/wD/AH9+v0BAgX+/O4DAP72/wH/BH/4/v4F/wIA//sHAAUP/QQEBv/8AwD++foF+vz+/P3yAwQAEv34/QIC9wQJAAQBAv4AA/8DEQH8+wMA/AQEBAH4Av//BgL5Afr++QP99wEAAgD8AwIH9f8K/P3/4AL+/QYEAQQBBAr/+gMBAQEACf77AAD6/gb+/v37Avn8+v4B+foMAvP8/4L3+/7+AwEC/QYFAgP+AQL9AAUA7f4D+//0AgH7/gQEBgIO/QQGAPj4AAgFAgT8AgIb+wkCAeb+/QYK/f0I+v8G/wL4AgIGAhv/+wP+/wP6/gz8+gP+/fkA/P4FCQD6A/8FB/YLAgEDBQMBBfoB/vv1/gD2/AME/QoD/PsM/wECAv8B+v0BAf78A/v//vwD/fb/AwH6BgP8+PL7+gMAA/n+/wL4+gP6+/8E/PIBAwX9/gb9+/r88wj/A/wC/AD///z//QT6+f0CAP4A/QECBQD//f3/8/sA+P//+QMDAwQCAf4DCAP8+wI=`},{name:`flower`,cat:`plant`,scale:.004176350090447373,q:`CAT4AgD+APj9/wEABP31/dn5Av0C/f0EAv7/A/oBAwIA/g4E/wERBP0DAgEFAP0AAv4GCP8k//UBBf/39/wCCQHuAgHwCAH7CgMFBfUBBfwABwP8/QEGAA4A+wv++QH9Bf4BAAYGAfz//wQAAfgPAP0DBAb8+/sL9AQC8wAF+wb99/oB/wb9++4CAf/8/QD+An/5/fz/AwgAAP4EAgQKCgUBA/79BAAA+v4G/fn+/vjjAwkAEgD29wQI9foE+AkAAgAEBP4EEPb+/vn/+QoBAAH6APT9Bvr7CPz6+gAE/gYABAgBAQMB+AEK//n/3wACAwIAAwj5AgcB9wABAwMABAAEBgH+/P4BAAD+//7+Bf4D+wEE+vPzAYL2//0D+gMB+QQFDAP7/P0AAPz17P8G+gD4A/n+AwABAQUP//4K/ADxAf8DAAH4/AAU/Qj6B9cIAgwD//0H+gEHAfv2BgMEBi4BAAD7AvYDBAj99v35AfcDAfYHC/75/AUGCPYE/vwDBwD8BP0DAP3//wT3+/4B+xECBPsNBf4FA/38/P35Avn4//4BAP8B//IBA/n5AAn+9f38/wb2Agj9APsD+QL7+/8BB/EB/QL4AQL7APYD9QcA9v/+/AP9//UEA/v4/wEB/vkCAfwEBP/9/gX9/fT/8f73+AgH+wMDBPr/BwH/APs=`},{name:`tree`,cat:`plant`,scale:.00438528549014114,q:`B/n2Awf9Ev7+AP39Bvr+Aun6/vj69AgE/fj///j+AQD+/QT5/AEW+QX3/Pz5/AT9/wMB+/4m/PcB/gL29/0CBALrCAICCQEDBwAFAgcB/fj+Bf/++gEFCP8H/wMIAQAAAAf/+fsHCQb9Av8C/wEHDPoB/fsFAgEGAQEE9QL+BP/7BQcBCQL+/fT7AwD3Afz8/H/6AQEGAf37AfwFAv8N/wMCCQP9/gQB/QX/+fn/AvrtBQMDEPcJBgD8/gEL//sLAgD//QQEFPf4BQQB/QoDBv3/BAz//gL9BP7/AwD6/AAB+wD9AvwC/vYCBv/82QEDAwoBBfoEBgUG/AACBPn8AwL9/f75AA//A/8A+vr8+ggE/gIHAfX8/IICAf7+/AIEAQMCBwH6AQIE/AT8/f4D+QD+AP8EBAcEBf8E+P4E+/j1/woL/wT8Bf8c+w36AOgI/gsIA/kC//z7/gH5/AcHBBgDDPr7/woDAwj+/QH9/gP9A/r/DgD6Av0CCf4HBgQBBfsBAQECAvf0Af38/AgD/wb9AfcABgD98gP9+wEEAgL2AP0C//sB//n4AgH+Af4BAPAA+v8CA/b4+wQAAwT+/f3+BAH/BgMBAAD9A/cC+gH3AQD9+vv2+/wE/gH9//sDBgEG/gb7A/oC+f4D+AcJ/Pr9//4CAgIDA/r6BQEA9QY=`},{name:`cactus`,cat:`plant`,scale:.003981219971273828,q:`BesE/f8IEvgJBwP4BvgE/+H7/fv+9f0H/gT7Bv7/Bv3+9wkB9/8TAhMAAQAK/vUJ/QwD+f8Q/PXt+gP6Af3/BQDrAv/1BP8ECQYFBQb0CAD+CvgEAQEMCAf6BwQHBgAE//v9AAgF+Qb9APwIAP0BC/38BwoBAPgI+wYC9wT+CP0H/fgI/AMBCv3//gL8BgMAAH/3BPcFCAP5A/v9BwAGAgQNA/3/C/P79wvz8AH+8/gIBwP6HwAABgv8+Pr8+Ab+/v/88gAAEQj+9AgBAPoF/gP5APr6BQrvBPn8/AgB+/cAAv35B/0G8wYH9wH72/0E/AAJBgD7Ag0E8/sE9+77+g30+fj1+BD7APj+CAD+9gANAgAT+/EAAYIA+fj+9/gA/wcC9AD5AfUI/wf3/f36+wf1Dvfz7fYD+gkE/AL6Bf38CgQS//n69/oHC/IK8+nx/BEM/PwB/PwMAPzvAAYIBB3/9gUADAbx+QkG/vsHBfb6/wAHAgH+APv6+fcEDv/5B/4BBfP8/QLqCwD5/PwGBvz+9fsAAv8BBf8EAfr4/foCAAj8/PoE+QzxAwECA/78/PX1/AX++/j7+gPv8gQE/AML++r9/f79+wQA+v0CAv3+/vD///8BBvUAAPr9AgYBBv8CBAv+BAH/+wMJ/fsA7wH7/gwF/wIA/AcHBAD7+Aw=`},{name:`mushroom`,cat:`plant`,scale:.004220431714546023,q:`BvwE/vELCf3+//z9AQD9A+YG+gP2+QMHAAAE/AME+vf//Q37/woZAv8B/QX9//7/+/wCAQEN+v70+gL/9/8CCvzuAAD+8AT3BQQG+/4CAAIBCP3/+/8FBfYRCQoA+/cFAwUKCQL9+wUE+/8HB/oM//cLAAb0+PkF9gsB9P7/BAAAAgQFAwIB+/ED+Qb8Bf/+AX/5Av8HEgYCAwH9/fr+BwQAB//+BPkK/PT/AgL//AD4AwP4B/b7Dwf5/fgABgMA+gL7BQf4Dvj/+AP//f4CCAv7/AADB/n4A/cFAAIBCQUI/fz+AwAA+/wL9v345v3/BPb8APcDAwIHAwsHBvkEAPsCAwL4A/wF/QAEAPn+/AYBAfkE+vD6/4L9BAv+9gED8wgJ/f7/A/4CAPYBBAQN+Pz+/fr47QcDDQbvCv4G//v3B/0LAQED/f8N/AcABdz//B0F+gIIBQQFAAP2CAL/BxwHAfsC/Q0EAAgE/wH+/gQE8f7+BQH2BQP//voI+/kDCfX9/QX+//b3Bf/8+P35BvkBAQICCwD58wEBAQYCAPv+AAEB8/8FBQD+/QgA+gH99gL7+/4BBfT8//n49PT6/QEAAQP8/QT9AQQE/gn8/A0FBQMA9PPzAfsDBfj0CAj8+wD1AP4EAP0GA///APn55v7xAf4B/////gH+A/78/gQ=`},{name:`leaf`,cat:`plant`,scale:.004162128046741636,q:`BgP5AwP/Dvz/AAT2CQEGBuUF/P38/gL+Cvr+BfsCCgQJ+gj/BgAN+f/8A/YB+/4B+wIE+gko9vH6AwEC+gMB/wDtC//rCP8DC/39Av/4AfoDBQL/Af8JBf8RAQUB9gr7/fr9/AD//xP6AAEC9foPCgIB/gf9Bf8I9foC9P3/Bv77Bf4BAQH/AegI/fv4AQAAAH/2/wEC/fz6AgT+/fj/BQ0DBQf8CgAD9/0K/vv4/vfxBAn5CAUC+QAA9QH7+wQBBfv9/wMBEvj+/P74CAL4/v71/gX8BfwACPoBAgIB+wwG+f76/wAI9PsJ+voD4AAE+QAA/P8BCQYD9gT+/ggICf79AQT/A/8A/v/8B//7+PsB/P0GA/AA/YL3BPn8BAIK+fAEBwYAAvv1AAb+7f8H//v49QUD/P4CAP4I/gUD/P35AAoNBwT5BgIY/wX7B94A+RMEAgcE+AEBBPr7/gUFACYJAgX+BAT/Awr39Qb8Bvn/Af4CCf/7AfsH+wAB/gUHCf4B//UE/v/1+f/7BAQH/wYFAf8IDPv+/AUC8/7++/r+BPkB+/gC+/P8Bfn6BwQE+/gA/gH/AvwFCQT//AD5+gMGBfgC/AQAAwH8+P76+gf7A////P7pCPf9+gX7+/4DBf0H9fsFAgL6+f4D+P3/8/vx/vkG/wIFAv8ADQQEAAM=`},{name:`logo`,cat:`flat`,scale:.00429004430770874,q:`A/8TBwMCD/kG/PsDAAL6Bgr9Agf+/gAGAvsBCf4A/gD6/QMD+wvX+Qb9/gAHAf4CAAH8/gHgBQP9Av/+/vwD/gDsAf/3A/79AQIDBAIDAgABBgL+AAX+Afvv/QEL+P39AAL7+f4BBgD9BAH+/e8GAAQDAQH9/v39AAUD+wEA+/76BQD+Bv/7Au76///9BQL//n8CAgAE/QcC/f4H+/8FBgT//gH+/wQAAPsDBgIE/f0A/vz+BQD7A/8CAfwJ+wgCAQMEAf8CFPz+/QUE+wEBAwEBA/gAAQD/AfcAAQAB/QIEAO8B+fz//QQF+f4C7f4F/wMEAAb9AvsD//8BBAIEA/j9Af8AAgIB/AL+Bfv//gYA/f0F/ez+AIH9AQP8+P//A/D+Av/8BP3+/gAD5v8CAQD//wcD9eoD/AP6BPwI//wA/QICAAX7GAM2AAz9BAH//vP++AAGAAD/BAIC/v0GAQz/AQEAANsE//z++gL9//v/AQEACf3//AcA/QMCB/8CBP4DAQEA+wH1AgX+/vsF+wL7/f4BAPkE+QAHAf0CBf7///0A/v0E//gBAwP6/AUEAwP//wj7Aff6AgHuAwYE/wAA/P/8AwL+AAAC//oBCAIAAPz/+AL4AgH5BP/6AQL/+fv+BAUB/gD8///+APr/z/8GCQMCAAAAAgL+AAP6AAU=`},{name:`drawing`,cat:`flat`,scale:.004252926101834756,q:`Avz2BgUF/P4D+/v0BQP7AhX/CA0D/wAL+///CPsB+voL/QX9/wgJF//vAQL6AgQD/v/7/wLx+QH3AQT9AAEB+vvqA//3Evz+B/4A//8HB/z/BAMB+wgE//v7/wr1/AABBAX99QADCAr9/wAIAPYODQT8+QP++PsI+/0D+AMA/wIEGAAGAv7//fD/AQD7/P79An/+BQX9CAEB/PsBAfYFBv0DAwIDAf4A9gEJ+/8B+/3eAvD8FAoA/f8IAQD7/gUC+vr9AvMGE////A8G+QD/Cf79+/sBBgb2Afz+8/n99QIBAPUEAfr7//8BDvoI6QP8CQMEBf38AwkEBQQN9wD+Avz5+/4CBPj4AfgB8/f//QcGAvwD+u0EBYL3AgX+Av/6AvYHAwMB/wMC+QL49gT7+fYCAQ/6CfcAAwX9+f8O+/v6BAgC+wD8A/4iBgn/COsFCfQB/AYF/foHBPvy/wIC+wIDBQT5/fYABgMB/f77+wEA/QABDPv6B/7/BgMBBQQACPsFAwIH/v3y/QQA+voFAf78BPUEAgEGBgbzB/8ECgAA//z8CPwEBPX/BgD3+QEH+voCBwMA/O38BP8K+ggEBAcG/PT6AwP4BgL+A+v+9wcG/v/8/QH7/vz/B//+BAf3AQD6Bf0C//r6+fX5+wD+7PoGBf36BQT9//z8/wMCAQE=`},{name:`cartoon`,cat:`flat`,scale:.004102793734843337,q:`AAD+BQAH/QED/wLs/QT7Axb9AAUB//4IAgH/B/7//AMP/Qb+9wUCEgL8+wEDB/gB/gn/BPvY+//8BAX9AQH+Av7s/f73+vz+CAQAAv0DBvr9Bf4F/AYRAf34+w3r+/8GBQL3AfsFAg/zAf7/+v0EBg3+Af/+AfwE/Ab9+v/7//79BQEDBfn//wIDBAP++v3+/X/5Bf/7//4HA/oH/v/8BfsEAPz9//z8/PsKBQQE9QDc/PcAEAIBCf8B/v/6AwQDBgT9BfsFFAn/+hEJ+AUACgEF/vD/BgDxCfwB9QD//AQHAvAABwL+AAD/EAMB+v0BAfoDCQIA+wYABAIJA/wDA/b0A//7B/8C//v9/QH7/AAA9fwFBOcGCIL9/QH//v7zAvwGAf/7A/sG8QD+9wL+/gIF/A76A/4DCQP9/P8G//T4AgT///76E/sqAg35BukIAgwG+AAM+/oIAgP0AP8H/gAFBv//BfQABfcA/P/0+f7//Q0BDf7/APsA/wUHBAMGEv8CAfsE9/r6AQQC/QT//gUBBfIICvMHB/31AvwD//YD/P4A/P4JAvoAB/r4+gX8/PsFBQP5/+j0/QYRBQH/AAYIAfP7+Qb9AQH9+ekCAP4G//z++wH5/PwECAQF/AH/Bfj8C/oH/PoD//0B+wb81wEI/fz9/wr9BPICAv36AwU=`},{name:`text`,cat:`flat`,scale:.004342536757311483,q:`BP36BQD/G/3/Af4O+fr6Awb9/AT8/QQCAAAABP0AAf8D/P4C+g3h+gIDAfn6Af0FAv4A+gPoAgr//AAG+wQE/ADoA/77CQL8BAACAQQBAwL+//z/AAL0CP0B/Qj0BP/+Av39+v//+wUB//z+/e0GAvkB/wH5AAMFBgIG/wX8A/3/AQT+AAH5+/b9Bv/6AgQAAH/9BAQFAPsC/////wAKAwADAgIDAgX++QcC//z8//z+//n8Df4AAgEG+wAQ//8BAvz/Av0AFQj9+Qr6/P0CBgH+BPr7//37+QAABwP//wEE/u8G+gX7/QMDAvoB5Pv6AwIEAQUDAv/7/gUC+/4EAgH/Cv7+AAMC/AH9+/78+wMD+f4G/+wBAIL6/AUBAQEC+/wECQcDBf/9AgP8/AD6BAEKAQX3BPwDAAIF+gX3/QD2+vz+AAMDBgI0AAoB//8D/eUB/f4J+/4ABPr8AgAHDgT7AAQH/vj/AfgB/fr4/fr8/gH+CwH6AfcC9P76AwABCPwE/P4AAf35AAL5AP0BAgL//v0BBAAG+wAD/gQBAv3+AP4A+QIB+wX9AP73/AP+BPv4/QL+BQL5AgEMAgQCBP4F/gD//f/4BQIA8wX+//8B/f4CBAD3/v77CAQEAAH+/Pr+/wb/AP//AQMBAAgCywH6BvgBAAMBAPUGAgID+gA=`},{name:`icon`,cat:`flat`,scale:.004062903208995428,q:`//EHB/0DCff+Bfz8BgACBBr+9Qz2/wAD/gICCPgFCQT8AgT//wT4Gwz+AAj+AfX6/AMDBgXkBAUGAQIF+/3/AAPmDvz4/wf2CQf//QT9+AD++/8G/gQDAP79+v8D/v3/AwIG9/8K/Q3/AwUA/vYM/gkF/QcEAAQHAwn/8gD4Cfn8BAIABf4FAev9Awb8Avv7AX8EBwkIBgkGAPv7AgL7AQj9+vkD+/kAAvkLCgQC+QLS/wP/DP7+BgMKBgL8AQoF/QMDBP/8F/f++AMDBAEA+wICBQID/vcECPkC8/wBBwUBAv0A+QIABfkBBPoC5v0D/wABBf8ACwAJAggHAAEBB/z5A/3+Bvf7//z3A/wA/QAB9AUJAuj+A4L9Af7/+vwEAP8PBf72//kA/v7+7QMA/wAEBQf9APcGAQYA/AULCADyAv8ABf/8EPo0BQUD+ukG+/f++fkL/QMDCPv5/gIA/fj9/AT5/+wAAfr8/v0H/gH0/AIKDAYB/g8DAAEOCwECAvoFAv79APsGAQYBAf4JAA39APb9APwC/woJBPb8C/f+AfwA+PoF//8IAwL+/v36AQH59//+BPf5Bv0OBQIBDQD8+fH5/wD8AAT7/+sE+wIAAv4B/P36A/kCA/z+Bv/1+gICAAgCA/8B+gf7/A382wIS/v3//QkAAPcFAv34+gY=`},{name:`sticker`,cat:`flat`,scale:.004091308811518151,q:`Bff9/wcCA/4G/QD6AQH6+BD9+gn++QD/APn8Df0E+gEDAAX/+wPM/BH9/wcEAwQA/wEB+/zSAQsAA/76Af4ABAXq/gH6A//9CgMCAQH9+gQH/QD//wYGCwD4/gP5+Pr9Av8IAgP/Agn5CQP+BO4B+QIEBQr+/P4BAQUE/AP6+/n5/vkCB/4BAOoCAQf7AgIE/n/+BvoCBfsBA/4H+wYBBgIAC/wEBAX/Av8FAAD//f7hA/cAEgH7/wQC+/oA/QkCAAEEBQT/FPH99AMH/QT6Af8C+gD9CP4AAPv/AQD4/QEE/OwL/P4A+v4DCv7/4v8HAAMGBQP/BQANBAf8/v/+Bvr3Avn1A/AC/gD/BgQC/fwH//0E/+z4AIL4+wQAAAT6BfACDfv4AvwKAQH27wQB//4HBA4ABPv//wH9/v0L+/76+ggEAf76D/s7AQn/AwT+++8D+wIJ/QP8Bf4FAwMG/w/8+QX9/vcD+///+QEB+/z7/AABDQAB/gD7AvsKAPkCAQQHBAz9APoADgT+/QMBBfwA/gD9BAAB/QAG/QEFCQT9APr7/fwD///6//8B/gEBAAz6+vr9/fD3/gT/AgIA/wMD9/cCAwL9/vz/BO77CAMA/wEF/fz3CP/7Bv8G/QAC+P//BREBAf/4/vz9+P/94gECB/r7/QUDAAD7Af7/+wQ=`},{name:`painting`,cat:`flat`,scale:.004245507904863733,q:`AfvnBf4D/v8LAPsBAAL4Bgr+/wwBAQAH+/f9CgD9/P//+wUBAQcVFAb7/QQEAAAD+fv8Avbx/wL+Bv/8//oBAwPoBv71Cv4AAgj/+wYCCP/8AvsAAAUJ+wAKAggLAv8ABwT/+wMJBf76/gMEBwQMAgMA//4C+AAFAQj+Af4ABAIACgQBBgD8/+38+QD8+v78AH/8Bf/+BAUC//wGAAENCgIG/P4BAAEB+wYCAv4BCAHSAfb+HAf/9v4DAwDxAQkDAPn6BvoGF/8BAQUFAP76AQP//wIBBwj3BAD99QX8+QMABv0A+/0E/v4EDQAM4P4DAP/9Af3/Af4HAAID9/4BBP/1AP3//O/4//T9/Pv7/AEDAAABAuwBBYL9AgMF/v4CBvkJBQIBAf8E/gH++AEBAv4GBAv5BvcBBwIFAv0UAPj6BAb//f4CCv4YBg76B+0A//j//QAFAP4LCvzw/AAB8woG//kC+wT9AwoE/AH9+//6+wgGDf7/CAT/BgD3BgX+AwEBAwQIAv0MAwP8+/kAAAz8/fP5AfcBAAD2Cv0ACP/+AfoA+AEHAP4CBQj2/gMBBvz9AgIEAvH7BAIKCwMBAAAH//4B/wb6Awn7CO/9/AoGAfv8/QL+/P8AAAIG/v/4/f/2BPsD+gAC/Pb/+hr57vUOB//8AAf//v39+gD/+AE=`},{name:`poster`,cat:`flat`,scale:.00409239389764981,q:`CPznCQD49v77AP8KBfz3Bf3+/gIAAAQBAwEA+fkE+QH9/gEB+gjV7gb1AgT+BQYE/AEHCP7C/Qb+AAEC+PoBBgTsAP79CwH+BgL/+QcHA/8CA/3/APz+EPr+AAUC/v/7/QcCAAsJBQT5BfsEAfwIBQX4/AL/+/8GA/8ABAIA+/oAA/v+BAD6BvL7/QL8BgcABn/8BAAEAfcF/Pz8+fsHDAP9//r6/QD+AQAF///+///fAff9GQP/A/0D/v7wAAkAAvcA/gT+FAgC/A3/9gL+/gQAAAf+A/8B/vr6/QAA+wH/+v//+/sJ+/8DB/8E3P0DAwP/BAcCA/oDAwsD+gD/BP74Bfv5AP0DBf8B+vn+B/8E/gEBBesBB4L6/AMD+gD7/PsGCP74/v0E+fz/8QEA+v0I/wX6/gICAwX8Av8NAPr4/gL/AgP5/QIp+wYBBgv8AOAAA/4K//oCBgP8AP7/Av8A/AYDAvkDBQD+AQQIAv38+QX/D/34Af8D8wQBAQL/BwMD//sI//wCBAIE/gL9/PX7/fsAA/r+/P79BP4DAvwE/f399fb/AgUACPkA/v/5A/P9+vn/++j4/gAMAwEEAAMA+/8A/v33/P32BQMA9wED/vj9/f7xAf35BgX9AgD9+gACBQcB/Pv+/AED/RgC3QP7/v0BAAP+B/sE/AL+/gM=`},{name:`sketch`,cat:`flat`,scale:.004125150169913224,q:`//n4BwwE+/8F/fr3CwH9ARUD/wv//P8J/Pz8BQIC+PoU9QQB+wYEHQHz/gH9/gUCBAT4///r+//9/wX+CAQA+P3pBv78Cf3+A/4D/f4HA/0ACAkH+gX/APX++wnz9gABAwP69voCBxL9/gIF/vgKDgn//Aj/+P8J+AAC+AYB/fwDFAQFAPj/APEC+wAA+/z4AH/8Bwn7BQH++/gDA/4GAvoDBQAE//4F+P8J+gIE9wDf/fT4FAsEAgANAf8BAwgG/f/8APUFEvr+/REI/P/9Df38/Pz+BQT3BPn79fj6+AMDBvEAAgD9/AEACfsC6AD6CwYCAwH5/wQECP0N+/r/Av/1/P0BBfX7AfT89Pv9/wMDAP4B+e0GBoL2AQP/Bf34BPkCDAQABQEA+QL5+gL9/+/8/w76Av7/BP399wEPAPr7AggC/P36Df8lBAcGBesJB/EG/QT8/fgKBADt+wQA+/oDBgb7/PYEBQED/f/7/wEE+AECBfj7CP4A//8CBwP+CPkFAgMJ/Pnp/gQC9gMGAQL6AvX4/wIF/gjyBAACC/wABAD9DfkHA/L/BQb69wII+/oFCAb+APT7AwMM+AsIAQEG/vT2BPz2DQUBAOkE8QkIAP/9AAH5/v76CfgE/gP2BP/4BwP/APj8/Pn6/QcE6vsJAf/5AQX8//v9AQMDAAE=`},{name:`clip art`,cat:`flat`,scale:.004033551910730798,q:`A/v9Av8O/v8BAwL3BQr9ARIB+gj+AQMK+gIB//b+/P0H/AcB+gnnFQr6//8CCPz9/w4B+/rf+gkDAgD+/v38BAjqAfz1AwEBCf7/AgT/A/sC9fcBAAAFCv/5/Ar3+AD6BQEA/voJAgv4BgEF+/MDAQcFAQICAAMIBAcABAP0APoBE/wAB+8C/g39BgEA/wIAC38BAgP/+AUJ/vv+/vsLBPoCB/7+AQMD/QUIAvoA+f7j/vn8DQL6AwcJ//v7/Q4A/fsBB/4DFQwC/wgI+gj+BAME+vr6AwEEBvX/+wT7/QUBAOoB/QMAAAACDQAK7QYA/gIJBgMC//4FCA0FAPj9AfoABwMDBvwB/wQCAP0DAfsC/fwE+ev/AYL3/QP2APru/vgK/wH0//cI+wQF5wEC/P8EAQIAEvv+BQX8/PX4/v79/f38A/v7HAYw+wsCBvIG/AsD+wMF+wL7Cf7/AAH//vn8+AD+AekF/vv//QD5/AP5Av8DDAIB/gIE+wUIBQL8DvkF//n6APrz/wgB/wUCAwUC//gHC/wBAP7/Avz/B/cC+vr7CAD7AQHyBP78AAT39Pb3///5/O/0/wMNCQQCBP8BAvz8AAX7BP/5/9z6/gIAAP3+/AD+/wP6CQgIAgMBAPr/CwMFAwAC/vkC9/AAzv0L/vgBAQYBA/n8Afz6CQA=`},{name:`coin`,cat:`flat`,scale:.004531527128745252,q:`B/IECPsDCv4BA/n6A/oF/Qj9+gkC/wIEBwEDBwEF/gIE9QXzAQUH/f3//gD8BgT8+f8G/wMH+wf8A/77Bf0G9/3wBwH5+P8E//wC/gQA/vj+BQQA/AD+/P39/AHv9QADAgIC/gv8/Qr+/QYA/vYFA////QEA//n6//z5AvwE+Qf9AgIBBPv6++IC/QD/AgH+BH/7/wAB+/7/Af4A//z7+wH9BgL8BPz/AQgIBgb/AvvsA/oD+//9AwX+AP7//Qb7/wQD/QYADvv//vb9/wT8AwL3Awb9Af4GB/r9Bfn+/gIHAP8CAvz//f8HBPr+7P77+AH9/vr+BwQE/AAEAf4DBv3//P79AP0BAQAC+vzx/QIF//X6/vIEAIH3AgL+AwIDAPIGDgMCAQcA+wH79f32//j9CPj+DAEDAAIJAf4HAvr5AP0FBAj5CwEh/AD7APcFBf4FAf4H+wP5Afz+9gP/BA/+/QEBBP/+AAIC/Ab2//4A/QD8BPsACAgBDQYJBAEAAgAAB/sAAAAMAgH7/PgDAfj5Af4CCf4E9gEI+wH7/fgEAvoBBQD9/v4CBQD++gQAAwf3+P79Af7+B/7+/fz6/wUH9vIDAwT9/QD/AgoBDP/6/v79+wAB//cGAPYE+gT//wAGB/0H/P/++Qn+9/n35foCBvgF/wL+/f3/BP8CBfs=`},{name:`medal`,cat:`flat`,scale:.0041610603257427065,q:`//UICfv0BAL/CPsEAgIH/RAC+wgF9wcNAv4GAQL8+AL9/gT6/QfzBAf7/PcFBwQK/fsABAbt+QX7BwH1AgEKBPnvCgD65PsE/gcC/gED/foF/wj8Cgv9/AD2+gPv+QD3Bg4E/wL5BQP7+gUD/fMGBggE+wL7+PsDAf3/Bvn9+AT6AQEA/QD6/OX8/v8A/gMB/38ABgMC8/cLAv8C/f8AAP4ABQL/BP4D/AgGAgEGAgIB/AsBAvf9AgAD/f/tAAL5/f78AfsBD+/8BPoC/wcBAAr8/AkC/P33FQIE+/oC+wr+BQIG/f79+Pn+Dvr/6P38+QX7BPwA/QQH/AT9AAX/Afr5BQP+AgQDBQT+AAn7AAD++/gG9O8JA4L2A//+BAUJBfQJBQQHAgoD+Pj/5gT4/QP8AfD+C/j++wIA/wEDCP0D/vv5AQH6CwMi7gcD+QYEA/AM/wEMBAX3DPwJ/A4CAxr+AQQE/P/89AEBAv/7CPn8/gj/AgH6CQj/DwMM/wsHBv7/A/cMBgEI/fr9+/UFAPb7/fgFBP8E/fn8AQD5A/sG//wGBf/6+gD8CAQA+fwJBAf89/n8/gP+Bv/+/gX6AgEF8+z/BA/x/AUDAQkJDPz1+/n8/gP/+/z3AvwBCQr/8PwCCPkFAAEA9AIA8Pn15gAIAfYGAAYAAvgADQIJAv0=`},{name:`landscape`,cat:`scene`,scale:.0045280109240314155,q:`///p/gP9CwAA//0BAf78Avf+Af/5/AP+/v0CBP///v8K/Pz/BAMUBQD8Avv9+fsA/QMEAvob/wP+AgEB+vz8BwHsAAEBBf7/CP8ABAT9B/7+Av7/AgL1/fwJ/ggJ/gEB/v8E9vgH/f4CAP8BBAsEAv/+AP0D/wQC/gMH+fr8/v8AFQUDBv4AAvb/+vsAAfsE/H/9Af8A/QEC/vcD/fkKAff8/wICAP0AAgQDAPv9AwDwAf7/Df37BQMHBAMK/wcDAPcAAwIDFgICCQ0F/QYAAAYC/AUBDQD1//v8AgL/+f3+BgUI/QUFAQAJAwMC6v4I/AD8/gj8Bvz++AUEAgIACP3/AvoE/v77/AMCAfoC/gAA/voF/vT9BIL8AQP+Bv8K/QADBQH8+gAA/wEHBwQE/AYCCAUIAPf/AfcG/AT7/fr9/QQHAAAAAQce9wsBBvEAAAoE//8CAQMCB//8BQQFAQYDAv/5+w3+/gz//wT9//v8AQMBAf//AhEGBf4AAwABBAABBPgHBPYB/wQB/v8BBgL+//kCBPEC/Pr/AwD/CgX9+v798gAA/fH9Af/4/QMDBfkAAgwCAvT7AgD8AwME+/0E/vr7A//7/gMDA+8CBAYCAf/9+gQD+v79AgoG//7/APIEBQADAAQB/Pz+ARkF9AMGBP4JAAcGAPwEBfz8AQI=`},{name:`room`,cat:`scene`,scale:.0045261218791871555,q:`/gHvA/oCFf0C//oO/wIBBgv+AAf+/QP9Bv3/CQH6/AAI+vT7AwQYIv/8+gD6/P//AwcCAvsH+/sC/QAA+vwFBAPp+v4DFwMACf/8BwD8Af0F/vz/BP4NAvwE+gIL+AEEA/0AAv4EBQH/AwQAA/8LBP7+AAL///8A/gMACv4L9wD9BwICAvz6+uv///8AAvsB+H8B//7//gEDAfkG+fkYBgMC/QL7AQL+AQEEAfn8Bv/nB/YDEfn7AQUFAwEA+wYCAP/7APcGEvkB+ggB/gX/Af8E+/r9BP35AwD+/QIDAv8D/vwG/P34/AEI7v3//wL+BAIG/f/6BvwI/QX9Av0C//38BwH9/wACAvoB//31/Qb//f4IAPT8AoIA/f8EA//4//gL/gH9//X/AAYACf4MAgMDBvz/BQEC//z6A/4L//n5AAf++wIC+QEA/QP+AAEA/f0J/gICAwABBAL5//sF//gC//z9AfoAAAD9+AH3AfcDAgH//f32AAH9A/8KA//7CPz7AvMCAP0FAQX/AgD++gQA+/gCBAf/+P0A/f3+BP8AAgAD/gID//wA/Aj7/AAEBvz/AQL/A/n9+v4NBP4D+QH9+vgDAgL5AQD8/vcDAQAB+v/9+wIB/v78/wD/BPwA+wMBAgEAAgIF/QL/AAn83/0BAfEBAgEAAQABAgH/AQU=`},{name:`city street`,cat:`scene`,scale:.004405711579510546,q:`AgboCQAICf0CBP3/+f//BgICAAb9/Ab+AgECAgX+/wAA//UJ/gAZ8AL5/vz6AAMEAAMCAQMY+/n/A/v9BPwA/wLvAAH27AADBf39Bfv9Af8B/wMD+wT2Av4Q+QQZ9AEJ+wD//QcG/AEF+wP8AAMKBAAEA/0CAgb/AQQBAgL/BP4BCQUFBAD8+wEA/gAAAfX9B38FAf7+A/T7APoGA/f9BgP+/wQCAgP7AwEHA/0B/fzlAvcAEv8ABfoBB/0K9gcFAfj+/AAKEQkB/BD8/gf+BAb9+Pr7BgL1/AP8+wL//fj9AQP7/gH/AAIBA/EB//4IBPj9Av/8AAUMAwUFAPwK/QL7Av/9/Qb6//4AA///AAH8BvkGAfT8+YIB/gD++gL+AQcFCAQDAv4A/gAI+ggJ/vn8Af8DDQj+Af/2A/0C+vj/9foE/Qz7BAYY9/QD//b9//H+BAj8AQACAf8FAfcFBf74Awj5CPL+AAX+/v0E//kB+gIBAvr6Bez8+gAD/P0CCf8CCvcEAv8K/AMAAwL/AAv6/Pb+CgQFBvv/AAP8AAEBAv4C/AT/9/b4AwcEAgAEDP0GBAD7//v9+f/zAPn/+PgCCP3/+ggHAAL9Ce8CFAED/vz7/QH3/PYJ/AQGA//++/j3BP78Av4M9/39+gv+BAABB/IF+wIAAQL7AQb9/gA=`},{name:`group of people`,cat:`scene`,scale:.00455808874190323,q:`/QHdAwYFFP4A/voO/QL/AgX69gkBAAQE+v0AA/3//gMHBAHxAgARCQP8Bf0B///+/wcAAQDo//4H/v4B/AAB/QDvAgH9Df8ABAEFA/79A/78/QMBAfv+/QQEAQX6+wEFAQH//wIIAfsBAQMB/gMCBAH/AQAA/wID/gMF/v71/gIAAAQBAQD//Qb///0DAwT+AH8AAf4CCu78//8BAwQMBQMBAv7+BAEBAwT/Aff++gD7AQP78/8ABvwBBP0H/QYD/P7+BfwADgL/AhT+/f8IAgP6APn8AgQC//oEBf78/fwC/goE/wH4//8A9f0F/AMA+gAKAv4BAPsEAAEH/QH/A/v5///5/PkBAggE+wAC+wQD+QALAO7/BIL/+gMB//79/gT+9gP8AvwC/gL9+QP+/vsDAAgAAP7/BAH9//74/Pz6APwIAgQHEAAL+w4E+93//vP+/QADA/0E/wD9BP0F/Pn/AgD//PT+AgEA/QP9/fv9AvgCDf3++wT+A/7/CP0CAfwBAfwCAv8B/gAC+gUC/P37+fwE/gQC6wELBgH/Av4D/wH//f/+APH+BgT6AwD+DQIBAgIBA+0AAP7s/gX9/Qf+AQP//gP9AwL+Aub9Awb//QQAAv8B//n6AAEDAQEAAAMCBAgCA//6/QX8AQP9+fv/9QQDAQIBAQP+/wP6BP4=`},{name:`beach`,cat:`scene`,scale:.004495693004037451,q:`Av7v/Ab6AQAAD/0L/wP7AvsA+fn2/QgC/v8EFQMI/v8HAwH8+AYX/AD7Av//AfsE+QYBA/wZ+QsBAv/79QL8AALvAwT4AQH9Bf4ABAUEAPkC/gAIAwUB+AX+AQgWAwAEAwH8+wIJ9/0E+wH5BAMJBwn/Awb+Bv////8C+P0CBP3/DQEAA/38//H79v4D/AD/B38BAgD///gF+gAIAfwDBgf8+gH9BQEB/wL8/Pr///z5Af73Bv38CAH+BAH6/QMDA/32Af4CFBb8ARYB/f8ACAcFAvsE/wH3+Pf7/Pz7/f/+//wBAfv//gQH9/wF8v7//P8CAQP7BQAIAv8HAPv9Cv/2AQAG/Pv7+/gBAPv6A/37+/sH+/T6A4L//QL8BfsAAgQD+P78/AX/A/8ECAAIAPwB/wn9/gADAv4A/QL9//z++ggB/gP4/vwO9voF/eoAAAMHBgQABPz8A/sBAgIADAsBBPz1+Af9+w0B/wcH//sC/QEFA/wBAQ0BCQH5A/sDBv//B/kFBvr/+//8/fn8/wn/AfQEAgEE/AH6AAQBBgP+/PwA///7+vsB/wcA+f8D/Az6AAQA+/n4BAIBAQQG+f8AB/gAAf/7/wH+CukACQn8BAD+AAP8/wIA/woKAf//+/39/wYBCfT+AgD7BA39/Pn2/PMCBgUBBQD/BPf9AQI=`},{name:`mountains`,cat:`scene`,scale:.004324601860496942,q:`BPXy///7DQP+AQDyCvr5BPb9AP/+AwMA/QMCBAIDAAQB+AL3/AgZ/vv9AvQC+/0H/v8CCAAbAAb+AQP/9fv+Bv7u/wEEBwMBAvr8/v78BAEA+AECAQP2//8EAAkN/AYKAgAC+/sB+QQH///9AwAGBQEA/wAHA/n9/wYG8//6/P/7CgEDBAkE/fv+/voD/P79AH///wUABf//A/ILAPoLBwD3Av8BAvoDAgv9/fwB/P7+APz9BwL6DQP6/gX+/QoKA/YBBvoFE/wBBRP+8gEG/wAKAAj7DAD6/fX2AAP89vv9BA8P+QEOAwUG+wML7vsGAPT+AP/4BAP87gIA+/z/A/4BCvsB+AIH+/78BwQGBQQE+/sHA/PzAYL+AAf8APkM/fEPA////wD/BwQIEwAF/wMH/gEG/fgABPQFAgT4Av3+/Qr9BgQDBAgRAQMJFe76/wQA/gADBQcCA/oBAwIOBwoB/AL29wX//QcHBwL6BP0E+Pr8Bf/5AQ4BAwT8AwT/Bv8DAAMNBPIEBAP4/AQFBvwCA/gJ+/kC/gAF+wD8CgP5Af8C8gIA9QMA//z8+gT//fwCAxADAfX8/f7+BgEKBQoPA//2/AD0AgEC9u8ADwcC/vr++Af9A/j6AQwL/f78//sBAQYGAf0I/gUB+woG9AH6BgYM+ggB/gL9+v/8BQI=`},{name:`forest`,cat:`scene`,scale:.004339893502513255,q:`AP3l/ggAFQMJ/P4A/AD/AvD9EPL6/QP+BPUCC/8D/gAE/wT4/Qwo+QoBB/kAAfYC/gUDAgIb//oDB/oC/fz/BgDvAAIFDPkGAf3+/P39//8A+P3++wMBBPkKAQAMAgMHBAb/APgF+QkEAwH8BAEPCfP9/Pn+BwQA/wH97vr+APb6DgUEBgb6APr9APoA/gD9/X/7BQMAAAAC+/cF+v0P/wH4A/7/Awb8Bvv5//kBB/8ABQEHDAADCgD/APwFA/4E/v4CAgMBEPj+/QUB/wICAPwB/AsBBgD6AgD3+v76/P4C/wMFAAQJ/PoH/QgD4PsI/wL//Pf9CQYGAQgGBv39AAL6Bfv6AQkB+AH9/Pz2/gcM//oGA/X4/YL+BQkCAAIH9AYDB/r//wX+/QUCCgIB/AoDBfgBAAQDAfz/Af36/vwA+wwK/wb9CAcO/wwEBPD/BA4GBv0CCAP8AAr5B/4OAg7/BQH7+Av//gkE/P/8Avv6AgQF+/j9Avz7Av4KBgP+BQD9BP4IB/z6AwP9AQIBAAQAAP4DB/369/8BBAT9BP7/Av779vwA/PsDAgIB9woBAfX9/AP///T6+vnyAwAH9wYH/fv4/QIEAgX+/+3+9wD+Af4B/AP19voD/wT/AQL2+/wC+gIDAPQLAQf2+wQD/fn/AfMJAv8FAQIACAAEAQg=`},{name:`kitchen`,cat:`scene`,scale:.004454529191565326,q:`/v/vAvkAAwX8/PkT/wQBCRcA+Qn9BgACAf/6AgQC+f8FAvkIBQMUG/38+wAA/vr/AAMAA/4Q9/7+/v/3APwE+Qbs8/v9Ev7/BP0EBgP4BAAEBv0CAP4FAwILAAYQ/gAA/wYE/P0EBAEBBwP6/QABCvz8AwUE+/v+/gICCQP+9fr9AAcBB/wF/d39+wYDAv3+/X8A/gQB/f4A/P39+v4L+gQDBQD//gEDAv8L/f0A+/34Bv0AC/72+gYC//0L/QsCAAH/Av4ADv8BBgb7/P4JBPoBA/gBAwT4+v/68wAD+vr/A/IAA/j8+/8L+AUF//z8/AIKAAj9CP8H/Ab6/vwFAQT8/f4J/vz7AAAB/AH2B/4D+wQIAff++YL5/wEACQH7BgECBQP7A/0E//8EDwID/vr/Avv+BQkABAH8AgEK+vgBBwQD/v8B/Pz0/vf6/wD/AvoJAQQDAf8JAgX+AP8AAPL9Bv/3Av79AAf79f7/AP8KAPsBA/3+BfoA+AEN+QUAAv3+AQAJAAIQ/v//AAL/+wr5/PQJA/4DAwH8Af4ABQD2AgT8+AMC+fUABAb6/wECCfwH/Qb7DPv0+f/09gQB+PsD+gD9BAD2AQX9/voC/fz8/gAC/QEI+f/2//r+///9CP7+BgICAwQJ/wUC/Pn65P8A+voHCAP6BAAEAwj7BQA=`}]},wm=null;function Tm(){return wm||=Cm.labels.map(e=>{let t=Uint8Array.from(atob(e.q),e=>e.charCodeAt(0)),n=new Int8Array(t.buffer);return{name:e.name,cat:e.cat,v:Float32Array.from(n,t=>t*e.scale)}})}var Em=Cm.model;function Dm(e){let t=0;for(let n of e)t+=n*n;t=Math.sqrt(t)||1;let n=Tm(),r=n.map(n=>{let r=0;for(let t=0;t<n.v.length;t++)r+=n.v[t]*e[t];return 100*r/t}),i=Math.max(...r),a=r.map(e=>Math.exp(e-i)),o=a.reduce((e,t)=>e+t,0),s=new Map,c=0;n.forEach((e,t)=>{a[t]/=o,s.set(e.cat,(s.get(e.cat)||0)+a[t]),a[t]>a[c]&&(c=t)});let l=[...s.entries()].sort((e,t)=>t[1]-e[1]),u=l[0][0],d=-1;return n.forEach((e,t)=>{e.cat===u&&(d<0||a[t]>a[d])&&(d=t)}),{label:n[d].name,cat:u,conf:l[0][1],cats:l}}var Om=e=>({style:`object`,params:{mirror:!0,roundBack:1,backScale:e}}),km={box:{style:`box`,params:{solid3d:!0},why:`rebuilt as a real 3D box`},building:{...Om(.7),why:`built as a full 3D object with a back`},round:{style:`object`,params:{...Om(1.6).params,shell:1,fillGaps:.5,roundFront:.7},why:`built round on all sides (deep rounded back, openings filled in)`},cylinder:{...Om(.7),why:`built as a full 3D object with a rounded back`},ring:{...Om(.7),why:`built as a full 3D ring with a rounded back`},person:{...Om(.7),why:`built as a full 3D figure with a rounded back`},animal:{...Om(.7),why:`built as a full 3D figure with a rounded back`},toy:{...Om(.7),why:`built as a full 3D figure with a rounded back`},vehicle:{...Om(.7),why:`built as a full 3D object with a back`},shoe:{...Om(.8),why:`built as a full 3D object with a back`},device:{style:`object`,params:{mirror:!1},why:`built as a 3D object (front side)`},tool:{...Om(.5),why:`built as a full 3D object with a back`},furniture:{...Om(.7),why:`built as a full 3D object with a back`},plant:{...Om(.7),why:`built as a full 3D object with a rounded back`},face:{style:`relief`,params:{},why:`made as a relief plaque (best for faces)`},flat:{style:`silhouette`,params:{},why:`made as a cut-out sign (best for flat artwork)`},scene:{style:`relief`,params:{subjectOnly:!1},why:`made as a relief plaque (best for whole scenes)`}},Am=new Set([`building`,`round`,`cylinder`,`ring`,`person`,`animal`,`toy`,`vehicle`,`shoe`,`device`,`tool`,`furniture`,`plant`]),jm=`built by the 3D AI as a whole object, back and sides included`,Mm={box:`a box`,building:`a building`,round:`a round object`,cylinder:`a bottle / cup`,ring:`a ring shape`,person:`a person`,animal:`an animal`,toy:`a toy / figurine`,vehicle:`a vehicle`,shoe:`a shoe`,device:`a gadget`,tool:`a tool`,furniture:`furniture`,plant:`a plant`,face:`a face`,flat:`flat artwork`,scene:`a scene`},Nm=e=>Mm[e]||e,Pm=[{id:`meshy`,name:`Meshy`,site:`https://www.meshy.ai/api`,keyHint:`msy_…`},{id:`tripo`,name:`Tripo`,site:`https://platform.tripo3d.ai/`,keyHint:`tsk_…`}],Fm=e=>new Promise(t=>setTimeout(t,e));function Im(e,t){return e?e.replace(/\/+$/,``)+`/`+t:t}async function Lm(e,t,n){let r;try{r=await fetch(Im(n,e),t)}catch{let e=Error(n?`Could not reach the proxy (${n}). Check the URL.`:`The browser blocked the request (the provider does not allow direct calls from websites). Set a proxy URL under "Advanced" and try again.`);throw e.cors=!n,e}let i=await r.text(),a=null;try{a=JSON.parse(i)}catch{}if(!r.ok){let e=a?.message||a?.error||a?.detail||i.slice(0,200)||r.statusText;throw r.status===401||r.status===403?Error(`The API key was rejected (${r.status}): ${e}`):r.status===402?Error(`Not enough credits on your account: ${e}`):Error(`${r.status}: ${e}`)}return a??i}function Rm(e){return new Promise((t,n)=>{let r=new FileReader;r.onload=()=>t(r.result),r.onerror=n,r.readAsDataURL(e)})}async function zm(e){let t=await createImageBitmap(e),n=Math.min(1,1536/Math.max(t.width,t.height)),r=new OffscreenCanvas(Math.round(t.width*n),Math.round(t.height*n)),i=r.getContext(`2d`);return i.fillStyle=`#ffffff`,i.fillRect(0,0,r.width,r.height),i.drawImage(t,0,0,r.width,r.height),r.convertToBlob({type:`image/jpeg`,quality:.92})}async function Bm({key:e,proxy:t,blob:n,onProgress:r,signal:i}){let a={Authorization:`Bearer ${e}`,"Content-Type":`application/json`},o=`https://api.meshy.ai/openapi/v1/image-to-3d`;r(`Uploading image to Meshy…`,-1);let s=await Lm(o,{method:`POST`,headers:a,signal:i,body:JSON.stringify({image_url:await Rm(await zm(n)),should_remesh:!0,should_texture:!1,enable_pbr:!1})},t),c=s.result||s.id;if(!c)throw Error(`Meshy did not return a task id.`);for(;;){if(await Fm(4e3),i?.aborted)throw Error(`Cancelled`);let e=await Lm(`${o}/${c}`,{headers:a,signal:i},t),n=String(e.status||``).toUpperCase();if(n===`SUCCEEDED`){let t=e.model_urls?.glb||e.model_urls?.obj;if(!t)throw Error(`Meshy finished but returned no model file.`);return{url:t,ext:e.model_urls?.glb?`glb`:`obj`}}if(n===`FAILED`||n===`CANCELED`||n===`EXPIRED`)throw Error(`Meshy task ${n.toLowerCase()}: ${e.task_error?.message||``}`);r(`Meshy is building the 3D model… ${e.progress??0}%`,(e.progress??0)/100)}}async function Vm({key:e,proxy:t,blob:n,onProgress:r,signal:i}){let a={Authorization:`Bearer ${e}`},o=`https://api.tripo3d.ai/v2/openapi`;r(`Uploading image to Tripo…`,-1);let s=new FormData;s.append(`file`,await zm(n),`image.jpg`);let c=await Lm(`${o}/upload`,{method:`POST`,headers:a,body:s,signal:i},t),l=c?.data?.image_token||c?.data?.file_token;if(!l)throw Error(`Tripo upload returned no file token: `+JSON.stringify(c).slice(0,200));let u=await Lm(`${o}/task`,{method:`POST`,headers:{...a,"Content-Type":`application/json`},signal:i,body:JSON.stringify({type:`image_to_model`,file:{type:`jpg`,file_token:l},texture:!1,pbr:!1})},t),d=u?.data?.task_id;if(!d)throw Error(`Tripo did not return a task id: `+JSON.stringify(u).slice(0,200));for(;;){if(await Fm(4e3),i?.aborted)throw Error(`Cancelled`);let e=(await Lm(`${o}/task/${d}`,{headers:a,signal:i},t))?.data||{},n=String(e.status||``).toLowerCase();if(n===`success`){let t=e.output||{},n=t.model||t.pbr_model||t.base_model||t.model_url;if(!n)throw Error(`Tripo finished but returned no model file.`);return{url:n,ext:`glb`}}if([`failed`,`cancelled`,`banned`,`expired`,`unknown`].includes(n))throw Error(`Tripo task ${n}.`);r(`Tripo is building the 3D model… ${e.progress??0}%`,(e.progress??0)/100)}}async function Hm({provider:e,key:t,proxy:n,blob:r,onProgress:i=()=>{},signal:a}){if(!t)throw Error(`Enter your API key first.`);let{url:o,ext:s}=await(e===`tripo`?Vm:Bm)({key:t.trim(),proxy:n?.trim(),blob:r,onProgress:i,signal:a});i(`Downloading the model…`,-1);let c;try{c=await fetch(o,{signal:a})}catch{c=null}if(c&&c.ok||!n||(c=await fetch(Im(n.trim(),o),{signal:a})),!c||!c.ok)throw Error(`Could not download the finished model (the file host blocked it). Set a proxy URL under "Advanced".`);return{buffer:await c.arrayBuffer(),ext:s}}var Um={id:`cloud`,name:`360° (online AI)`,icon:`🌐`,desc:`A complete, all-round 3D model (back and sides too) made by an online AI service (Meshy or Tripo) with your own API key. Your image is uploaded to that service.`,params:[{key:`width`,label:`Width (mm)`,min:10,max:250,step:1,value:60}]},Wm={id:`ai3d`,name:`AI 3D (full 360°)`,icon:`🧠`,desc:`An AI that builds the whole object from the one photo, back and sides included, with the photo painted on the side it shows. Runs in your browser: the detailed AI needs WebGPU and a one-time 3.5 GB download; the fast one (~485 MB) works everywhere. Sharp, well-lit photos of the whole object work best.`,params:[{key:`steps`,label:`Shape steps (detailed AI: more = cleaner, slower)`,min:10,max:50,step:5,value:25},{key:`size`,label:`Size: longest side (mm)`,min:10,max:250,step:1,value:80},{key:`resolution`,label:`Detail`,min:96,max:256,step:32,value:160},{key:`smooth`,label:`Smoothing`,min:0,max:3,step:1,value:2}]},Gm=[Wm,...Kd,Um],Km=e=>Gm.find(t=>t.id===e),Q=e=>document.getElementById(e),$={source:null,name:`model`,image:null,depthCache:new Map,maskCache:new Map,style:`object`,params:{},base:null,rotation:new q,scale:1,placed:null,analysis:null};for(let e of Kd)$.params[e.id]=qd(e.id);$.params.cloud={width:60},$.params.ai3d=Object.fromEntries(Wm.params.map(e=>[e.key,e.value])),$.ai3d=null,$.cloudGeom=null;var qm=JSON.parse(localStorage.getItem(`printforge-prefs`)||`{}`),Jm=()=>localStorage.setItem(`printforge-prefs`,JSON.stringify({printer:Q(`printer`).value,nozzle:Q(`nozzle`).value,material:Q(`material`).value,quality:Q(`quality`).value,purpose:Q(`purpose`).value,slicer:Q(`slicer`).value,aiQuality:Q(`aiQuality`).value,custom:nh(),autoStyle:Q(`autoStyle`).checked,use3dAI:Q(`use3dAI`).checked,ai3dBest:Q(`ai3dBest`).checked})),Ym=new Md(Q(`viewer`)),Xm;function Zm(e,t=!1,n=4500){let r=Q(`toast`);r.textContent=e,r.className=`toast`+(t?` err`:``),clearTimeout(Xm),Xm=setTimeout(()=>r.classList.add(`hidden`),n)}function Qm(e,t=-1){Q(`busy`).classList.remove(`hidden`),Q(`busyText`).textContent=e;let n=Q(`busyBar`).parentElement;t<0?(n.classList.add(`indeterminate`),Q(`busyBar`).style.width=``):(n.classList.remove(`indeterminate`),Q(`busyBar`).style.width=`${Math.round(t*100)}%`)}var $m=()=>Q(`busy`).classList.add(`hidden`),eh=()=>new Promise(e=>requestAnimationFrame(()=>setTimeout(e,0)));function th(e,t,n){e.innerHTML=``;for(let n of t)if(n.group){let t=[...e.children].find(e=>e.label===n.group);t||(t=document.createElement(`optgroup`),t.label=n.group,e.appendChild(t)),t.appendChild(new Option(n.label,n.value))}else e.appendChild(new Option(n.label,n.value));n!=null&&[...e.options].some(e=>e.value===String(n))&&(e.value=String(n))}th(Q(`printer`),Nd.map(e=>({group:e.brand,label:e.custom?e.name:`${e.brand} ${e.name}`,value:e.id})),qm.printer||`bambu-a1`),th(Q(`nozzle`),Pd.map(e=>({label:`${e} mm`,value:e})),qm.nozzle||.4),th(Q(`material`),Id.map(e=>({label:e.name,value:e.id})),qm.material||`PLA`),th(Q(`quality`),Bd.map(e=>({label:e.name,value:e.id})),qm.quality||`standard`),th(Q(`purpose`),Vd.map(e=>({label:e.name,value:e.id})),qm.purpose||`decorative`),th(Q(`slicer`),Rd.map(e=>({label:e.name,value:e.id})),qm.slicer||`bambu`),qm.aiQuality&&(Q(`aiQuality`).value=qm.aiQuality),qm.autoStyle===!1&&(Q(`autoStyle`).checked=!1),qm.use3dAI===!1&&(Q(`use3dAI`).checked=!1),qm.ai3dBest===!1&&(Q(`ai3dBest`).checked=!1),qm.custom&&(Q(`cbx`).value=qm.custom.x,Q(`cby`).value=qm.custom.y,Q(`cbz`).value=qm.custom.z,Q(`ckin`).value=qm.custom.kin);function nh(){return{x:+Q(`cbx`).value||220,y:+Q(`cby`).value||220,z:+Q(`cbz`).value||250,kin:Q(`ckin`).value}}function rh(){let e=Fd(Q(`printer`).value);if(!e.custom)return e;let t=nh(),n={slow:{speedClass:40,maxSpeed:120,accel:500,extruder:`bowden`,maxFlow:10,firmware:`marlin`,kinematics:`bedslinger`},medium:{speedClass:60,maxSpeed:200,accel:1500,extruder:`direct`,maxFlow:14,firmware:`marlin`,kinematics:`bedslinger`},fast:{speedClass:180,maxSpeed:500,accel:8e3,extruder:`direct`,maxFlow:24,firmware:`klipper`,kinematics:`corexy`}};return{...e,...n[t.kin],bed:[t.x,t.y,t.z],maxNozzle:t.kin===`slow`?255:300,maxBed:110}}function ih(){let e=rh();Q(`customPrinter`).classList.toggle(`hidden`,!e.custom),Ym.setBed(e.bed),$.placed&&Dh(!1),Jm()}for(let e of[`printer`,`cbx`,`cby`,`cbz`,`ckin`])Q(e).addEventListener(`change`,ih);for(let e of[`nozzle`,`material`,`quality`,`purpose`,`slicer`])Q(e).addEventListener(`change`,()=>{Jm(),Oh()});function ah(){let e=Q(`styles`);e.innerHTML=``;for(let t of Gm){let n=document.createElement(`button`);n.type=`button`,n.className=`style`+(t.id===$.style?` on`:``),n.innerHTML=`<div class="ico">${t.icon}</div><div class="nm">${t.name}</div>`,n.onclick=()=>{$.style=t.id,ah(),sh(),$.image&&(t.id!==`cloud`||$.cloudGeom)&&vh()},e.appendChild(n)}Q(`styleDesc`).textContent=Km($.style).desc;let t=$.style===`cloud`;Q(`cloudPanel`).classList.toggle(`hidden`,!t),Q(`aiRow`).classList.toggle(`hidden`,t),Q(`generateBtn`).textContent=t?$.cloudGeom?`🌐 Generate a new 360° model (uses credits)`:`🌐 Generate 360° model (uses credits)`:`✨ Make 3D model`}var oh;function sh(){let e=Km($.style),t=$.params[e.id],n=Q(`params`);n.innerHTML=``;for(let r of e.params)if(r.type===`checkbox`){let e=document.createElement(`label`);e.className=`check`,e.innerHTML=`<input type="checkbox" ${t[r.key]?`checked`:``}/> ${r.label}`,e.querySelector(`input`).onchange=e=>{t[r.key]=e.target.checked,ch()},n.appendChild(e)}else{let e=document.createElement(`div`);e.className=`param`,e.innerHTML=`<span>${r.label}</span><input type="range" min="${r.min}" max="${r.max}" step="${r.step}" value="${t[r.key]}"/><output>${t[r.key]}</output>`;let i=e.querySelector(`input`),a=e.querySelector(`output`);i.oninput=()=>{t[r.key]=+i.value,a.textContent=i.value,ch()},n.appendChild(e)}}function ch(){$.base&&$.source===`image`&&(clearTimeout(oh),oh=setTimeout(()=>vh(),350))}var lh=Q(`drop`);Q(`fileInput`).addEventListener(`change`,e=>e.target.files[0]&&uh(e.target.files[0]));for(let e of[`dragenter`,`dragover`])document.addEventListener(e,e=>{e.preventDefault(),lh.classList.add(`over`)});for(let e of[`dragleave`,`drop`])document.addEventListener(e,e=>{e.preventDefault(),lh.classList.remove(`over`)});document.addEventListener(`drop`,e=>{let t=e.dataTransfer?.files?.[0];t&&uh(t)}),document.addEventListener(`paste`,e=>{let t=[...e.clipboardData?.items||[]].find(e=>e.type.startsWith(`image/`));t&&uh(new File([t.getAsFile()],`pasted.png`,{type:t.type}))});async function uh(e){let t=e.name.split(`.`).pop().toLowerCase();$.name=e.name.replace(/\.[^.]+$/,``)||`model`;try{if(Of.includes(t))await ph(e);else if(td.includes(t)||e.type.startsWith(`image/`))await dh(e);else throw Error(`".${t}" isn't supported. Use an image (PNG/JPG/WebP…) or a 3D model (STL/STEP/OBJ/3MF…).`)}catch(e){console.error(e),$m(),Zm(e.message||String(e),!0,8e3)}}async function dh(e){Qm(`Reading image…`);let t=await nd(e,1024);t.blob=await rd(t.canvas),$.source=`image`,$.image=t,$.depthCache.clear(),$.maskCache.clear(),$._boxHint=!1,$.cloudGeom=null,$.base=null,$.rotation.identity(),$.scale=1,Q(`pvOriginal`).src=t.canvas.toDataURL(),Q(`pvMask`).removeAttribute(`src`),Q(`pvDepth`).removeAttribute(`src`),Q(`previews`).classList.remove(`hidden`),Q(`fileInfo`).textContent=`${e.name}: ${t.width}×${t.height}px${t.hasAlpha?` (has transparency, used as the cut-out)`:``}`,Q(`styleCard`).classList.remove(`hidden`),Q(`transformStep`).textContent=`3`,Q(`empty`).classList.add(`hidden`),Q(`recog`).classList.add(`hidden`),Q(`autoStyle`).checked&&await fh(t.blob),$m(),await vh()}async function fh(e){try{Qm(`Recognising the object…`);let{data:t}=await gm(e,Em,(e,t)=>Qm(e,t)),n=Dm(t);$.recog=n;let r=km[n.cat],i=Q(`recog`);if(i.classList.remove(`hidden`),!r||n.conf<.35){i.innerHTML=`🧠 Not sure what this is (maybe ${n.label}), so the style stays as it is.`;return}let a=Am.has(n.cat)&&$.device===`webgpu`&&Q(`use3dAI`).checked;a?$.style=`ai3d`:($.style=r.style,$.params[r.style]={...$.params[r.style],...r.params}),ah(),sh(),i.innerHTML=`🧠 Looks like <b>${n.label}</b> (${Nm(n.cat)}, ${Math.round(n.conf*100)}% sure): ${a?jm:r.why}. Not right? Pick another style below.`}catch(e){console.warn(`recognition failed`,e),Q(`recog`).classList.remove(`hidden`),Q(`recog`).textContent=`🧠 Couldn't run object recognition here, so the style stays as it is.`}}Q(`ai3dBest`).onchange=()=>{Jm(),$.style===`ai3d`&&$.image&&vh()},Q(`use3dAI`).onchange=()=>{Jm(),Q(`autoStyle`).checked&&$.image&&fh($.image.blob).then(()=>{$m(),vh()})},Q(`autoStyle`).onchange=()=>{Jm(),Q(`autoStyle`).checked&&$.image&&fh($.image.blob).then(()=>{$m(),vh()})};async function ph(e){Qm(`Loading ${e.name}…`),await eh();let{geometry:t,upAxis:n}=await Lf(e,e=>Qm(e));$.source=`model`,$.image=null,$.rotation.identity(),n===`y`&&$.rotation.makeRotationX(Math.PI/2),t.computeBoundingBox();let r=t.boundingBox.getSize(new G),i=Math.max(r.x,r.y,r.z);$.scale=1,i>0&&i<1&&($.scale=1e3,Zm(`This model looked like it was in metres, so it was scaled ×1000 to millimetres.`)),$.base=t,Q(`previews`).classList.add(`hidden`),Q(`styleCard`).classList.add(`hidden`),Q(`transformStep`).textContent=`2`,Q(`fileInfo`).textContent=`${e.name}: ${(t.getAttribute(`position`).count/3).toLocaleString()} triangles`,Q(`empty`).classList.add(`hidden`),Dh(!0);let a=rh(),o=$.analysis;o&&(o.size.x>a.bed[0]||o.size.y>a.bed[1]||o.size.z>a.bed[2])&&Zm(`This model is bigger than your printer. Click "Fit to bed" to scale it down.`,!0),$m()}async function mh(){let e=$.image.hasAlpha?`alpha`:Q(`bgMode`).value;if($.maskCache.has(e))return $.maskCache.get(e);let t;if(e===`alpha`)t=sd($.image.imageData);else if(e===`none`)t=null;else if(e===`simple`)t=cd($.image.imageData);else try{let e=await hm($.image.blob,(e,t)=>Qm(e,t));t={width:e.width,height:e.height,data:e.data}}catch(e){console.warn(`AI background removal failed`,e),Zm(`Couldn't load the AI background remover, so a simple colour key was used instead.`,!0),t=cd($.image.imageData)}return t&&=(t.width!==$.image.width&&(t=ad(t,$.image.width,$.image.height)),fd(t,.5)),$.maskCache.set(e,t),t}async function hh(e){let t=Q(`aiQuality`).value;if($.depthCache.has(t))return $.depthCache.get(t);let n;try{let e=await mm($.image.blob,t,(e,t)=>Qm(e,t));n={width:e.width,height:e.height,data:e.data}}catch(t){console.warn(`AI depth failed`,t),Zm(`Couldn't run the AI depth model, so an estimate from image brightness was used instead.`,!0,7e3),n=ld($.image.imageData,e||{width:$.image.width,height:$.image.height,data:new Float32Array($.image.width*$.image.height).fill(1)})}return $.depthCache.set(t,n),n}var gh=!1,_h=!1;async function vh({cloudRequest:e=!1}={}){if($.image){if($.style===`cloud`)return Eh(e);if($.style===`ai3d`)return xh();if(gh)_h=!0;else{gh=!0;try{let e=Kd.find(e=>e.id===$.style),t=$.params[e.id],n=e.needsMask||e.id===`relief`&&t.subjectOnly,r=n?await mh():null;n&&(Q(`pvMask`).src=r?pd(r):Q(`pvOriginal`).src);let i=e.needsDepth?await hh(r):null;i&&(Q(`pvDepth`).src=pd(i)),Qm(`Building the 3D mesh…`),await eh();let a=performance.now(),{positions:o,indices:s,cuboid:c,colors:l}=gf(e.id,{imageData:$.image.imageData,depth:i,mask:r},t);c?Zm(`Rebuilt as a full 3D box: ${c.size.map(e=>e.toFixed(0)).join(` × `)} mm.`):e.id===`box`&&t.solid3d&&t.convex&&Zm(`Couldn't see 2–3 clear sides of a box, so a relief of the visible side was made instead.`,!0),e.id===`object`&&!$._boxHint&&r&&uf(r)&&($._boxHint=!0,Zm(`This looks like a box. Try the "Box / building" style to rebuild it as a real 3D box.`,!1,8e3));let u=new Hr;u.setAttribute(`position`,new Cr(o,3)),u.setIndex(new Cr(s,1)),l&&u.setAttribute(`pcolor`,new Cr(l,3)),$.base=u,Dh(!$.placed||$.source!==`image`||$._lastStyle!==e.id),$._lastStyle=e.id,console.info(`mesh: ${(s.length/3).toLocaleString()} tris in ${Math.round(performance.now()-a)} ms`)}finally{gh=!1,$m(),_h&&(_h=!1,vh())}}}}Q(`generateBtn`).onclick=()=>vh({cloudRequest:!0});var yh=0,bh=``;async function xh(){if(gh){_h=!0;return}gh=!0;let e=$.image;try{let t=await mh(),n=await hh(t),r=$.params.ai3d,i=Q(`ai3dBest`).checked&&$.device===`webgpu`&&!bh,a=`${Q(`bgMode`).value}|${Q(`aiQuality`).value}|${i?`sg${r.steps}`:`sr`}`,o=async()=>{i&&await xm().catch(()=>{});let e=`t${++yh}`;await _m($.ai3d.prep.input,e,(e,t)=>Qm(e,t)),Object.assign($.ai3d,{token:e,engine:`sr`})};if(!$.ai3d||$.ai3d.img!==e||$.ai3d.key!==a){let s=sf({imageData:e.imageData,depth:n,mask:t});if($.ai3d={img:e,key:a,cut:s,prep:vf(e.imageData,s),token:null,engine:null},i)try{let t=`t${++yh}`;await ym(yf(e.imageData,s),t,r.steps,(e,t)=>Qm(e,t)),Object.assign($.ai3d,{token:t,engine:`sg`})}catch(e){console.warn(`detailed 3D AI unavailable`,e),bh=String(e?.message||e),Zm(`The detailed 3D AI can't run here (${bh}). Using the fast one.`,!0,8e3)}$.ai3d.engine||await o()}if($.image!==e)return;Q(`pvMask`).src=pd($.ai3d.cut);let{prep:s}=$.ai3d,c={resolution:r.resolution,smooth:r.smooth,sizeMm:r.size},l={img:e.imageData,crop:s.crop,cover:s.cover},u=null;if($.ai3d.engine===`sg`)try{u=await bm($.ai3d.token,c,l,(e,t)=>Qm(e,t))}catch(e){console.warn(`detailed 3D AI: no mesh`,e),/clear shape|no solid object/.test(String(e?.message))?Zm(`The detailed 3D AI couldn't make out a clear shape (a blurry, dark or partly hidden photo?). Using the fast AI for this one; a sharper photo of the whole object helps.`,!0,1e4):Zm(`The detailed 3D AI failed on this device (${e?.message||e}). Using the fast AI.`,!0,1e4),await o()}if(u||=await vm($.ai3d.token,c,l,(e,t)=>Qm(e,t)),$.image!==e)return;let d=new Hr;d.setAttribute(`position`,new Cr(u.positions,3)),d.setIndex(new Cr(u.indices,1)),d.setAttribute(`pcolor`,new Cr(u.colors,3)),$.base=d,Dh(!$.placed||$._lastStyle!==`ai3d`),$._lastStyle=`ai3d`}catch(e){console.error(e),Zm(/memory|alloc|OOM/i.test(String(e?.message||e))?`Not enough memory for the 3D AI on this device. Try "3D object" instead.`:`The 3D AI failed: ${e.message||e}. Try "3D object" instead.`,!0,1e4)}finally{gh=!1,$m(),_h&&(_h=!1,vh())}}th(Q(`cloudProvider`),Pm.map(e=>({label:e.name,value:e.id})),localStorage.getItem(`printforge-cloud-provider`)||`meshy`),Q(`cloudProxy`).value=localStorage.getItem(`printforge-cloud-proxy`)||``;function Sh(){let e=Pm.find(e=>e.id===Q(`cloudProvider`).value);Q(`cloudSite`).href=e.site,Q(`cloudSite`).textContent=e.site.replace(/^https:\/\//,``),Q(`cloudKey`).placeholder=e.keyHint;let t=localStorage.getItem(`printforge-cloud-key-`+e.id);Q(`cloudKey`).value=t||``,Q(`cloudRemember`).checked=!!t,localStorage.setItem(`printforge-cloud-provider`,e.id)}Sh(),Q(`cloudProvider`).onchange=Sh,Q(`cloudProxy`).onchange=()=>localStorage.setItem(`printforge-cloud-proxy`,Q(`cloudProxy`).value.trim());var Ch=()=>{let e=`printforge-cloud-key-`+Q(`cloudProvider`).value;Q(`cloudRemember`).checked&&Q(`cloudKey`).value.trim()?localStorage.setItem(e,Q(`cloudKey`).value.trim()):localStorage.removeItem(e)};Q(`cloudRemember`).onchange=Ch,Q(`cloudKey`).onchange=Ch;function wh(){let e=$.cloudGeom.clone();e.computeBoundingBox();let t=e.boundingBox.getSize(new G),n=$.params.cloud.width/Math.max(1e-6,t.x);e.scale(n,n,n),$.base=e,Dh($._lastStyle!==`cloud`),$._lastStyle=`cloud`}var Th=null;async function Eh(e){if($.cloudGeom&&!e){wh();return}if(!e||Th)return;let t=Q(`cloudProvider`).value,n=Pm.find(e=>e.id===t).name;if(!Q(`cloudKey`).value.trim())Zm(`Enter your ${n} API key first.`,!0),Q(`cloudKey`).focus();else if(confirm(`Upload this image to ${n} and use credits on your account to make a 360° model?`)){Th=new AbortController;try{let{buffer:e,ext:r}=await Hm({provider:t,key:Q(`cloudKey`).value,proxy:Q(`cloudProxy`).value,blob:$.image.blob,onProgress:(e,t)=>Qm(e,t),signal:Th.signal});Qm(`Preparing the model…`);let{geometry:i,upAxis:a}=await Lf(new File([e],`cloud.${r}`));a===`y`&&i.rotateX(Math.PI/2),$.cloudGeom=i,$.rotation.identity(),$.scale=1,wh(),ah(),Zm(`Done! ${n} made a full 360° model.`)}catch(e){console.error(e),Zm(e.message||String(e),!0,12e3)}finally{Th=null,$m()}}}Q(`aiQuality`).onchange=()=>{Jm(),vh()},Q(`bgMode`).onchange=()=>vh();function Dh(e){if(!$.base)return;let t=$.base.clone();t.applyMatrix4($.rotation),$.scale!==1&&t.scale($.scale,$.scale,$.scale),t.computeBoundingBox();let n=t.boundingBox;t.translate(-(n.min.x+n.max.x)/2,-(n.min.y+n.max.y)/2,-n.min.z),$.placed=t;let r=$.source===`image`&&($.style===`lowpoly`||$.style===`voxel`);Ym.setModel(t,{flat:r}),Ym.hasColors()&&Ym.mode===`solid`&&!$._colorOff?Ah(`color`):!Ym.hasColors()&&Ym.mode===`color`&&Ah(`solid`),$.analysis=bf(t,Ld(Q(`material`).value).maxOverhangAngle),Q(`transformCard`).classList.remove(`hidden`),Q(`printBtn`).disabled=!1,Q(`scale`).value=Math.round($.scale*100),Q(`targetZ`).value=$.analysis.size.z.toFixed(1),$.source===`image`&&$.style===`lithophane`?Ah(`lithophane`):Ym.mode===`lithophane`&&Ah(`solid`),e&&Ym.frame(),Oh()}function Oh(){let e=$.analysis;if(!e)return;let t=rh(),n=Wd({printer:t,material:Ld(Q(`material`).value),nozzle:+Q(`nozzle`).value,quality:Q(`quality`).value,purpose:Q(`purpose`).value,style:$.source===`image`?$.style:`imported`,analysis:e}),r=e.size.x<=t.bed[0]&&e.size.y<=t.bed[1]&&e.size.z<=t.bed[2];Q(`stats`).classList.remove(`hidden`),Q(`stats`).innerHTML=`
    <span>Size</span><b>${e.size.x.toFixed(1)} × ${e.size.y.toFixed(1)} × ${e.size.z.toFixed(1)} mm</b>
    <span>Triangles</span><b>${e.triangles.toLocaleString()}</b>
    <span>Volume</span><b>${(e.volume/1e3).toFixed(1)} cm³</b>
    <span>Filament</span><b>~${Math.round(n.estimate.grams)} g · ${n.estimate.meters.toFixed(1)} m</b>
    <span>Print time</span><b>~${am(n.estimate.minutes)}</b>
    <span>Supports</span><b>${n.supports?`needed`:`not needed`}</b>
    ${r?``:`<span class="warn">⚠ Bigger than the ${t.name} bed (${t.bed.join(`×`)} mm)</span>`}`}function kh(e){let t=new q;e===`x`&&t.makeRotationX(Math.PI/2),e===`y`&&t.makeRotationY(Math.PI/2),e===`z`&&t.makeRotationZ(Math.PI/2),$.rotation.premultiply(t),Dh(!0)}document.querySelectorAll(`[data-rot]`).forEach(e=>e.onclick=()=>kh(e.dataset.rot)),Q(`scale`).onchange=()=>{let e=+Q(`scale`).value;e>0&&($.scale=e/100,Dh(!0))},Q(`targetZ`).onchange=()=>{let e=+Q(`targetZ`).value;e>0&&$.analysis&&($.scale*=e/$.analysis.size.z,Dh(!0))},Q(`fitBed`).onclick=()=>{if(!$.analysis)return;let e=rh(),t=$.analysis,n=.92,r=Math.min(e.bed[0]*n/t.size.x,e.bed[1]*n/t.size.y,e.bed[2]*.98/t.size.z);$.scale*=r,Dh(!0),Zm(`Scaled to ${Math.round($.scale*100)}% to fill the ${e.name} bed.`)},Q(`resetXf`).onclick=()=>{$.rotation.identity(),$.scale=1,Dh(!0)},Q(`autoOrient`).onclick=async()=>{if(!$.base)return;Qm(`Testing orientations…`),await eh();let e=Ld(Q(`material`).value),t=[new q,new q().makeRotationX(Math.PI/2),new q().makeRotationX(-Math.PI/2),new q().makeRotationX(Math.PI),new q().makeRotationY(Math.PI/2),new q().makeRotationY(-Math.PI/2)],n=null,r=-1/0;for(let i of t){let t=i.clone().multiply($.rotation),a=$.base.clone().applyMatrix4(t);a.computeBoundingBox(),a.translate(0,0,-a.boundingBox.min.z);let o=bf(a,e.maxOverhangAngle),s=o.contactArea*2-o.overhangArea-o.size.z*.5;s>r&&(r=s,n=t)}$.rotation.copy(n),Dh(!0),$m(),Zm(`Rotated for the biggest flat base and the fewest overhangs.`)};function Ah(e,t=!1){t&&($._colorOff=e===`solid`),Ym.setMode(e),document.querySelectorAll(`#viewMode button`).forEach(t=>t.classList.toggle(`on`,t.dataset.mode===e))}document.querySelectorAll(`#viewMode button`).forEach(e=>e.onclick=()=>Ah(e.dataset.mode,!0)),document.querySelectorAll(`#viewCams button`).forEach(e=>e.onclick=()=>Ym.view(e.dataset.view));var jh=null;function Mh(){if(!$.placed)return;let e=rh(),t=Ld(Q(`material`).value),n=zd(Q(`slicer`).value),r=+Q(`nozzle`).value;$.analysis=bf($.placed,t.maxOverhangAngle);let i=$.source===`image`?$.style:`imported`,a=Wd({printer:e,material:t,nozzle:r,quality:Q(`quality`).value,purpose:Q(`purpose`).value,style:i,analysis:$.analysis});jh={s:a,printer:e,material:t,slicer:n,styleName:$.source===`image`?Km($.style).name:null},Q(`dlgTitle`).textContent=`Print on ${e.custom?`your printer`:`${e.brand} ${e.name}`} with ${n.name}`,Q(`dlgShot`).src=Ym.screenshot();let o=$.analysis;Q(`dlgSummary`).innerHTML=`
    <div>📐 <b>${o.size.x.toFixed(1)} × ${o.size.y.toFixed(1)} × ${o.size.z.toFixed(1)} mm</b></div>
    <div>🧵 ~<b>${Math.round(a.estimate.grams)} g</b> of ${t.name} (${a.estimate.meters.toFixed(1)} m)</div>
    <div>⏱️ ~<b>${am(a.estimate.minutes)}</b> (rough estimate)</div>
    <div class="muted small">${t.notes}</div>`,Q(`dlgWarnings`).innerHTML=a.warnings.map(e=>`<div class="warning">⚠ ${e}</div>`).join(``),Q(`dlgTable`).innerHTML=Gd(a).map(([e,t])=>`<tr><td>${e}</td><td>${t}</td></tr>`).join(``),Q(`dlgNotes`).innerHTML=a.notes.map(e=>`<li>${e}</li>`).join(``)||`<li>Standard settings for this printer and filament.</li>`,Q(`dlgHowTo`).innerHTML=`<b>After downloading:</b> ${n.howTo}`,Q(`exportBtn`).textContent=`⬇️ Export for ${n.name}`,Fh(e,n),Q(`printDialog`).showModal()}var Nh=null,Ph=null;function Fh(e,t){let n=Ym.hasColors();if(Q(`dlgColors`).classList.toggle(`hidden`,!n),Ph=null,!n){Ym.setPalette(null);return}Nh&&Nh.src===$.placed||(Nh={src:$.placed,mesh:Ip($.placed),cache:{}});let r=Q(`colorCount`),i=$.colorCount??(t.format===`cura`?1:e.firmware===`bambu`?4:1);r.innerHTML=[1,2,3,4,5,6,7,8].map(e=>`<option value="${e}">${e===1?`One colour (single filament)`:`${e} colours (AMS / MMU / tool changer)`}</option>`).join(``),r.value=String(i),r.onchange=()=>{$.colorCount=+r.value,Ih(t)},Ih(t)}function Ih(e){let t=+Q(`colorCount`).value;if(t<=1)Ph=null,Ym.setPalette(null),Q(`palette`).innerHTML=``,Q(`colorSteps`).innerHTML=``,document.querySelector(`[data-raw="obj"]`).textContent=`OBJ`,Q(`colorHint`).textContent=`Prints in one filament. Pick 2–8 colours if your printer has an AMS, MMU or tool changer.`;else{Ph=Nh.cache[t]||(Nh.cache[t]=Dd(Nh.mesh,t)),Ym.setPalette(Ph.palette);let n=Ph.areas.reduce((e,t)=>e+t,0);Q(`palette`).innerHTML=Ph.palette.map((e,t)=>`<div class="sw"><i style="background:${Ad(e)}"></i>Filament ${t+1}: ${jd(e)} <span class="muted">${Ad(e)} · ${Math.round(Ph.areas[t]/n*100)}%</span></div>`).join(``),Q(`colorHint`).textContent=e.format===`cura`?`Cura can't read painted colours, so the Cura file prints in one colour. The 3MF and OBJ buttons below keep the colours.`:`The file comes already painted with these ${Ph.palette.length} filaments.`,Ph.palette.length<t&&(Q(`colorHint`).textContent=`This model only has ${Ph.palette.length} clearly different colours. `+Q(`colorHint`).textContent),document.querySelector(`[data-raw="obj"]`).textContent=`🎨 Colour OBJ`,Q(`colorSteps`).innerHTML=e.format===`cura`?``:`<b>To print in colour in ${e.name}:</b><ol>${im(Ph.palette.length,e).map(e=>`<li>${e}</li>`).join(``)}</ol>`}Q(`dlgShot`).src=Ym.screenshot()}Q(`printDialog`).addEventListener(`close`,()=>Ym.setPalette(null)),Q(`printBtn`).onclick=Mh;function Lh(){return Qm(`Preparing the file…`),Nh&&Nh.src===$.placed?Nh.mesh:Ip($.placed)}Q(`exportBtn`).onclick=async()=>{if(jh){await eh();try{Qm(`Packing slicer file…`),await eh();let e=sm({mesh:Lh(),name:$.name,s:jh.s,printer:jh.printer,material:jh.material,slicer:jh.slicer,analysis:$.analysis,stylesName:jh.styleName,paint:Ph});cm(e.data,e.filename,e.mime),Zm(Ph&&jh.slicer.format!==`cura`?`Downloaded ${e.filename}. In ${jh.slicer.name}, add filaments until there are ${Ph.palette.length}: the colours show once they exist.`:`Downloaded ${e.filename}. Open it in ${jh.slicer.name}.`)}catch(e){console.error(e),Zm(`Export failed: `+e.message,!0)}finally{$m()}}},document.querySelectorAll(`[data-raw]`).forEach(e=>e.onclick=async()=>{let t=e.dataset.raw,n=$.name.replace(/[^a-z0-9_-]+/gi,`_`)||`model`;if(t===`txt`){let{s:e,printer:t,material:r,slicer:i,styleName:a}=jh;cm(nm({s:e,printer:t,material:r,slicer:i,name:$.name,analysis:$.analysis,stylesName:a,paint:Ph}),`${n}_settings.txt`,`text/plain`);return}await eh();let r=Lh(),i=jh.printer;t===`stl`&&cm(Rp(r,n),`${n}.stl`,`model/stl`),t===`obj`&&cm(zp(r,n,Ph),`${n}${Ph?`_colours`:``}.obj`,`text/plain`),t===`3mf`&&cm(Jp(r,n,[i.bed[0]/2,i.bed[1]/2],Ph),`${n}.3mf`,`model/3mf`),$m()}),ah(),sh(),ih(),Sm().then(e=>{$.device=e.device;let t=Q(`deviceBadge`);t.textContent=e.device===`webgpu`?`⚡ AI: WebGPU (GPU)`:`AI: WASM (CPU)`,t.classList.add(e.device===`webgpu`?`gpu`:`ok`)}).catch(()=>{Q(`deviceBadge`).textContent=`AI: unavailable`}),window.__printforge={state:$,handleFile:uh,openPrint:Mh,recommend:Wd,currentPrinter:rh};export{Wo as $,sa as A,gi as B,Kr as C,ra as D,Be as E,bo as F,m as G,Va as H,Jo as I,g as J,h as K,Qr as L,b as M,y as N,Yi as O,Ye as P,Bo as Q,Rt as R,Ur as S,ze as T,Ba as U,ii as V,za as W,Fn as X,co as Y,Go as Z,Pi as _,W as _t,ar as a,f as at,Or as b,o as bt,p as c,Oi as ct,xa as d,Ho as dt,ma as et,qo as f,nn as ft,Xo as g,Tr as gt,In as h,kr as ht,ki as i,uo as it,v as j,ca as k,J as l,Pr as lt,Ar as m,Dr as mt,$u as n,fs as nt,Cr as o,Je as ot,Co as p,Eo as pt,_ as q,mo as r,zt as rt,Hr as s,Ni as st,Zu as t,la as tt,Kt as u,Oa as ut,Hi as v,G as vt,Ya as w,wr as x,Er as y,po as yt,q as z};