var td=Object.defineProperty;var nd=(s,e,t)=>e in s?td(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var I=(s,e,t)=>nd(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const dl="170",id=0,Zl=1,sd=2,Ph=1,Ih=2,Gn=3,Qn=0,Dt=1,Ut=2,$n=0,ds=1,Yn=2,Jl=3,Ql=4,rd=5,Ri=100,od=101,ad=102,ld=103,cd=104,hd=200,ud=201,dd=202,fd=203,pa=204,ma=205,pd=206,md=207,gd=208,_d=209,vd=210,xd=211,yd=212,Md=213,bd=214,ga=0,_a=1,va=2,Li=3,xa=4,ya=5,Ma=6,ba=7,Uh=0,Sd=1,wd=2,mi=0,Dh=1,Nh=2,kh=3,fl=4,Ad=5,Fh=6,Oh=7,ec="attached",Td="detached",Bh=300,_s=301,vs=302,Sa=303,wa=304,_o=306,Pi=1e3,fi=1001,oo=1002,Ot=1003,zh=1004,qs=1005,jt=1006,Zr=1007,qn=1008,ei=1009,Hh=1010,Vh=1011,ir=1012,pl=1013,Ii=1014,gn=1015,Kn=1016,ml=1017,gl=1018,xs=1020,Gh=35902,Wh=1021,Xh=1022,$t=1023,Yh=1024,qh=1025,fs=1026,ys=1027,_l=1028,vl=1029,jh=1030,xl=1031,yl=1033,Jr=33776,Qr=33777,eo=33778,to=33779,Aa=35840,Ta=35841,Ea=35842,Ra=35843,Ca=36196,La=37492,Pa=37496,Ia=37808,Ua=37809,Da=37810,Na=37811,ka=37812,Fa=37813,Oa=37814,Ba=37815,za=37816,Ha=37817,Va=37818,Ga=37819,Wa=37820,Xa=37821,no=36492,Ya=36494,qa=36495,$h=36283,ja=36284,$a=36285,Ka=36286,Kh=2200,Zh=2201,Ed=2202,sr=2300,rr=2301,To=2302,os=2400,as=2401,ao=2402,Ml=2500,Rd=2501,Cd=0,Jh=1,Za=2,Ld=3200,Pd=3201,bl=0,Id=1,di="",Mt="srgb",Ht="srgb-linear",vo="linear",lt="srgb",Oi=7680,tc=519,Ud=512,Dd=513,Nd=514,Qh=515,kd=516,Fd=517,Od=518,Bd=519,Ja=35044,nc="300 es",jn=2e3,lo=2001;class Ni{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ic=1234567;const Ks=Math.PI/180,Ms=180/Math.PI;function sn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kt[s&255]+kt[s>>8&255]+kt[s>>16&255]+kt[s>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]).toLowerCase()}function At(s,e,t){return Math.max(e,Math.min(t,s))}function Sl(s,e){return(s%e+e)%e}function zd(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Hd(s,e,t){return s!==e?(t-s)/(e-s):0}function Zs(s,e,t){return(1-t)*s+t*e}function Vd(s,e,t,n){return Zs(s,e,1-Math.exp(-t*n))}function Gd(s,e=1){return e-Math.abs(Sl(s,e*2)-e)}function Wd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Xd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Yd(s,e){return s+Math.floor(Math.random()*(e-s+1))}function qd(s,e){return s+Math.random()*(e-s)}function jd(s){return s*(.5-Math.random())}function $d(s){s!==void 0&&(ic=s);let e=ic+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Kd(s){return s*Ks}function Zd(s){return s*Ms}function Jd(s){return(s&s-1)===0&&s!==0}function Qd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ef(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function tf(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function fn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ct(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ui={DEG2RAD:Ks,RAD2DEG:Ms,generateUUID:sn,clamp:At,euclideanModulo:Sl,mapLinear:zd,inverseLerp:Hd,lerp:Zs,damp:Vd,pingpong:Gd,smoothstep:Wd,smootherstep:Xd,randInt:Yd,randFloat:qd,randFloatSpread:jd,seededRandom:$d,degToRad:Kd,radToDeg:Zd,isPowerOfTwo:Jd,ceilPowerOfTwo:Qd,floorPowerOfTwo:ef,setQuaternionFromProperEuler:tf,normalize:ct,denormalize:fn};class se{constructor(e=0,t=0){se.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xe{constructor(e,t,n,i,r,o,a,l,c){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],p=i[3],m=i[6],y=i[1],M=i[4],v=i[7],U=i[2],E=i[5],R=i[8];return r[0]=o*_+a*y+l*U,r[3]=o*p+a*M+l*E,r[6]=o*m+a*v+l*R,r[1]=c*_+h*y+u*U,r[4]=c*p+h*M+u*E,r[7]=c*m+h*v+u*R,r[2]=d*_+f*y+g*U,r[5]=d*p+f*M+g*E,r[8]=d*m+f*v+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(a*n-i*o)*_,e[3]=d*_,e[4]=(h*t-i*l)*_,e[5]=(i*r-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Eo.makeScale(e,t)),this}rotate(e){return this.premultiply(Eo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Eo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Eo=new Xe;function eu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function or(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function nf(){const s=or("canvas");return s.style.display="block",s}const sc={};function js(s){s in sc||(sc[s]=!0,console.warn(s))}function sf(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function rf(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function of(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ke={enabled:!0,workingColorSpace:Ht,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===lt&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===lt&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?vo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Zn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ps(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const rc=[.64,.33,.3,.6,.15,.06],oc=[.2126,.7152,.0722],ac=[.3127,.329],lc=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cc=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ke.define({[Ht]:{primaries:rc,whitePoint:ac,transfer:vo,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:oc,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:rc,whitePoint:ac,transfer:lt,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:oc,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}});let Bi;class af{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Bi===void 0&&(Bi=or("canvas")),Bi.width=e.width,Bi.height=e.height;const n=Bi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Bi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=or("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Zn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zn(t[n]/255)*255):t[n]=Zn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let lf=0;class tu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=sn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ro(i[o].image)):r.push(Ro(i[o]))}else r=Ro(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ro(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?af.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let cf=0;class Tt extends Ni{constructor(e=Tt.DEFAULT_IMAGE,t=Tt.DEFAULT_MAPPING,n=fi,i=fi,r=jt,o=qn,a=$t,l=ei,c=Tt.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=sn(),this.name="",this.source=new tu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pi:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case oo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pi:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case oo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Tt.DEFAULT_IMAGE=null;Tt.DEFAULT_MAPPING=Bh;Tt.DEFAULT_ANISOTROPY=1;class nt{constructor(e=0,t=0,n=0,i=1){nt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,v=(f+1)/2,U=(m+1)/2,E=(h+d)/4,R=(u+_)/4,C=(g+p)/4;return M>v&&M>U?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=E/n,r=R/n):v>U?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=E/i,r=C/i):U<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(U),n=R/r,i=C/r),this.set(n,i,r,t),this}let y=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class hf extends Ni{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Tt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new tu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _n extends hf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class nu extends Tt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class uf extends Tt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let p=1-a;const m=l*d+c*f+h*g+u*_,y=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const U=Math.sqrt(M),E=Math.atan2(U,m*y);p=Math.sin(p*E)/U,a=Math.sin(a*E)/U}const v=a*y;if(l=l*p+d*v,c=c*p+f*v,h=h*p+g*v,u=u*p+_*v,p===1-a){const U=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=U,c*=U,h*=U,u*=U}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class T{constructor(e=0,t=0,n=0){T.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Co.copy(this).projectOnVector(e),this.sub(Co)}reflect(e){return this.sub(Co.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Co=new T,hc=new Kt;class Cn{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(an.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(an.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=an.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,an):an.fromBufferAttribute(r,o),an.applyMatrix4(e.matrixWorld),this.expandByPoint(an);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xr.copy(n.boundingBox)),xr.applyMatrix4(e.matrixWorld),this.union(xr)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,an),an.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fs),yr.subVectors(this.max,Fs),zi.subVectors(e.a,Fs),Hi.subVectors(e.b,Fs),Vi.subVectors(e.c,Fs),si.subVectors(Hi,zi),ri.subVectors(Vi,Hi),_i.subVectors(zi,Vi);let t=[0,-si.z,si.y,0,-ri.z,ri.y,0,-_i.z,_i.y,si.z,0,-si.x,ri.z,0,-ri.x,_i.z,0,-_i.x,-si.y,si.x,0,-ri.y,ri.x,0,-_i.y,_i.x,0];return!Lo(t,zi,Hi,Vi,yr)||(t=[1,0,0,0,1,0,0,0,1],!Lo(t,zi,Hi,Vi,yr))?!1:(Mr.crossVectors(si,ri),t=[Mr.x,Mr.y,Mr.z],Lo(t,zi,Hi,Vi,yr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,an).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(an).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const kn=[new T,new T,new T,new T,new T,new T,new T,new T],an=new T,xr=new Cn,zi=new T,Hi=new T,Vi=new T,si=new T,ri=new T,_i=new T,Fs=new T,yr=new T,Mr=new T,vi=new T;function Lo(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){vi.fromArray(s,r);const a=i.x*Math.abs(vi.x)+i.y*Math.abs(vi.y)+i.z*Math.abs(vi.z),l=e.dot(vi),c=t.dot(vi),h=n.dot(vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const df=new Cn,Os=new T,Po=new T;class Ln{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):df.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Os.subVectors(e,this.center);const t=Os.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Os,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Po.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Os.copy(e.center).add(Po)),this.expandByPoint(Os.copy(e.center).sub(Po))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Fn=new T,Io=new T,br=new T,oi=new T,Uo=new T,Sr=new T,Do=new T;class xo{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Fn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fn.copy(this.origin).addScaledVector(this.direction,t),Fn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Io.copy(e).add(t).multiplyScalar(.5),br.copy(t).sub(e).normalize(),oi.copy(this.origin).sub(Io);const r=e.distanceTo(t)*.5,o=-this.direction.dot(br),a=oi.dot(this.direction),l=-oi.dot(br),c=oi.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Io).addScaledVector(br,d),f}intersectSphere(e,t){Fn.subVectors(e.center,this.origin);const n=Fn.dot(this.direction),i=Fn.dot(Fn)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Fn)!==null}intersectTriangle(e,t,n,i,r){Uo.subVectors(t,e),Sr.subVectors(n,e),Do.crossVectors(Uo,Sr);let o=this.direction.dot(Do),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;oi.subVectors(this.origin,e);const l=a*this.direction.dot(Sr.crossVectors(oi,Sr));if(l<0)return null;const c=a*this.direction.dot(Uo.cross(oi));if(c<0||l+c>o)return null;const h=-a*oi.dot(Do);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ve{constructor(e,t,n,i,r,o,a,l,c,h,u,d,f,g,_,p){Ve.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,d,f,g,_,p)}set(e,t,n,i,r,o,a,l,c,h,u,d,f,g,_,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ve().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Gi.setFromMatrixColumn(e,0).length(),r=1/Gi.setFromMatrixColumn(e,1).length(),o=1/Gi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=o*h,f=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*h,f=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){const d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ff,e,pf)}lookAt(e,t,n){const i=this.elements;return Xt.subVectors(e,t),Xt.lengthSq()===0&&(Xt.z=1),Xt.normalize(),ai.crossVectors(n,Xt),ai.lengthSq()===0&&(Math.abs(n.z)===1?Xt.x+=1e-4:Xt.z+=1e-4,Xt.normalize(),ai.crossVectors(n,Xt)),ai.normalize(),wr.crossVectors(Xt,ai),i[0]=ai.x,i[4]=wr.x,i[8]=Xt.x,i[1]=ai.y,i[5]=wr.y,i[9]=Xt.y,i[2]=ai.z,i[6]=wr.z,i[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],y=n[3],M=n[7],v=n[11],U=n[15],E=i[0],R=i[4],C=i[8],A=i[12],S=i[1],P=i[5],H=i[9],O=i[13],j=i[2],J=i[6],Y=i[10],ee=i[14],W=i[3],pe=i[7],fe=i[11],Re=i[15];return r[0]=o*E+a*S+l*j+c*W,r[4]=o*R+a*P+l*J+c*pe,r[8]=o*C+a*H+l*Y+c*fe,r[12]=o*A+a*O+l*ee+c*Re,r[1]=h*E+u*S+d*j+f*W,r[5]=h*R+u*P+d*J+f*pe,r[9]=h*C+u*H+d*Y+f*fe,r[13]=h*A+u*O+d*ee+f*Re,r[2]=g*E+_*S+p*j+m*W,r[6]=g*R+_*P+p*J+m*pe,r[10]=g*C+_*H+p*Y+m*fe,r[14]=g*A+_*O+p*ee+m*Re,r[3]=y*E+M*S+v*j+U*W,r[7]=y*R+M*P+v*J+U*pe,r[11]=y*C+M*H+v*Y+U*fe,r[15]=y*A+M*O+v*ee+U*Re,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],p=e[11],m=e[15];return g*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*f-n*l*f)+_*(+t*l*f-t*c*d+r*o*d-i*o*f+i*c*h-r*l*h)+p*(+t*c*u-t*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+m*(-i*a*h-t*l*u+t*a*d+i*o*u-n*o*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],p=e[14],m=e[15],y=u*p*c-_*d*c+_*l*f-a*p*f-u*l*m+a*d*m,M=g*d*c-h*p*c-g*l*f+o*p*f+h*l*m-o*d*m,v=h*_*c-g*u*c+g*a*f-o*_*f-h*a*m+o*u*m,U=g*u*l-h*_*l-g*a*d+o*_*d+h*a*p-o*u*p,E=t*y+n*M+i*v+r*U;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/E;return e[0]=y*R,e[1]=(_*d*r-u*p*r-_*i*f+n*p*f+u*i*m-n*d*m)*R,e[2]=(a*p*r-_*l*r+_*i*c-n*p*c-a*i*m+n*l*m)*R,e[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*f-n*l*f)*R,e[4]=M*R,e[5]=(h*p*r-g*d*r+g*i*f-t*p*f-h*i*m+t*d*m)*R,e[6]=(g*l*r-o*p*r-g*i*c+t*p*c+o*i*m-t*l*m)*R,e[7]=(o*d*r-h*l*r+h*i*c-t*d*c-o*i*f+t*l*f)*R,e[8]=v*R,e[9]=(g*u*r-h*_*r-g*n*f+t*_*f+h*n*m-t*u*m)*R,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*m+t*a*m)*R,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*f-t*a*f)*R,e[12]=U*R,e[13]=(h*_*i-g*u*i+g*n*d-t*_*d-h*n*p+t*u*p)*R,e[14]=(g*a*i-o*_*i-g*n*l+t*_*l+o*n*p-t*a*p)*R,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*d+t*a*d)*R,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,p=o*u,m=a*u,y=l*c,M=l*h,v=l*u,U=n.x,E=n.y,R=n.z;return i[0]=(1-(_+m))*U,i[1]=(f+v)*U,i[2]=(g-M)*U,i[3]=0,i[4]=(f-v)*E,i[5]=(1-(d+m))*E,i[6]=(p+y)*E,i[7]=0,i[8]=(g+M)*R,i[9]=(p-y)*R,i[10]=(1-(d+_))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Gi.set(i[0],i[1],i[2]).length();const o=Gi.set(i[4],i[5],i[6]).length(),a=Gi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],ln.copy(this);const c=1/r,h=1/o,u=1/a;return ln.elements[0]*=c,ln.elements[1]*=c,ln.elements[2]*=c,ln.elements[4]*=h,ln.elements[5]*=h,ln.elements[6]*=h,ln.elements[8]*=u,ln.elements[9]*=u,ln.elements[10]*=u,t.setFromRotationMatrix(ln),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=jn){const l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,g;if(a===jn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===lo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=jn){const l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(o-r),d=(t+e)*c,f=(n+i)*h;let g,_;if(a===jn)g=(o+r)*u,_=-2*u;else if(a===lo)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Gi=new T,ln=new Ve,ff=new T(0,0,0),pf=new T(1,1,1),ai=new T,wr=new T,Xt=new T,uc=new Ve,dc=new Kt;class yn{constructor(e=0,t=0,n=0,i=yn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(At(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-At(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(At(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-At(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(At(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dc.setFromEuler(this),this.setFromQuaternion(dc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yn.DEFAULT_ORDER="XYZ";class iu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mf=0;const fc=new T,Wi=new Kt,On=new Ve,Ar=new T,Bs=new T,gf=new T,_f=new Kt,pc=new T(1,0,0),mc=new T(0,1,0),gc=new T(0,0,1),_c={type:"added"},vf={type:"removed"},Xi={type:"childadded",child:null},No={type:"childremoved",child:null};class gt extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=sn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gt.DEFAULT_UP.clone();const e=new T,t=new yn,n=new Kt,i=new T(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Xe}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=gt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new iu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.premultiply(Wi),this}rotateX(e){return this.rotateOnAxis(pc,e)}rotateY(e){return this.rotateOnAxis(mc,e)}rotateZ(e){return this.rotateOnAxis(gc,e)}translateOnAxis(e,t){return fc.copy(e).applyQuaternion(this.quaternion),this.position.add(fc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pc,e)}translateY(e){return this.translateOnAxis(mc,e)}translateZ(e){return this.translateOnAxis(gc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ar.copy(e):Ar.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Bs,Ar,this.up):On.lookAt(Ar,Bs,this.up),this.quaternion.setFromRotationMatrix(On),i&&(On.extractRotation(i.matrixWorld),Wi.setFromRotationMatrix(On),this.quaternion.premultiply(Wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_c),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vf),No.child=e,this.dispatchEvent(No),No.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_c),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,e,gf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,_f,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}gt.DEFAULT_UP=new T(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const cn=new T,Bn=new T,ko=new T,zn=new T,Yi=new T,qi=new T,vc=new T,Fo=new T,Oo=new T,Bo=new T,zo=new nt,Ho=new nt,Vo=new nt;class pn{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),cn.subVectors(e,t),i.cross(cn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){cn.subVectors(i,t),Bn.subVectors(n,t),ko.subVectors(e,t);const o=cn.dot(cn),a=cn.dot(Bn),l=cn.dot(ko),c=Bn.dot(Bn),h=Bn.dot(ko),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zn.x),l.addScaledVector(o,zn.y),l.addScaledVector(a,zn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return zo.setScalar(0),Ho.setScalar(0),Vo.setScalar(0),zo.fromBufferAttribute(e,t),Ho.fromBufferAttribute(e,n),Vo.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(zo,r.x),o.addScaledVector(Ho,r.y),o.addScaledVector(Vo,r.z),o}static isFrontFacing(e,t,n,i){return cn.subVectors(n,t),Bn.subVectors(e,t),cn.cross(Bn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return cn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),cn.cross(Bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return pn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return pn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return pn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Yi.subVectors(i,n),qi.subVectors(r,n),Fo.subVectors(e,n);const l=Yi.dot(Fo),c=qi.dot(Fo);if(l<=0&&c<=0)return t.copy(n);Oo.subVectors(e,i);const h=Yi.dot(Oo),u=qi.dot(Oo);if(h>=0&&u<=h)return t.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Yi,o);Bo.subVectors(e,r);const f=Yi.dot(Bo),g=qi.dot(Bo);if(g>=0&&f<=g)return t.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(qi,a);const p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return vc.subVectors(r,i),a=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(vc,a);const m=1/(p+_+d);return o=_*m,a=d*m,t.copy(n).addScaledVector(Yi,o).addScaledVector(qi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Tr={h:0,s:0,l:0};function Go(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Me{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ke.workingColorSpace){if(e=Sl(e,1),t=At(t,0,1),n=At(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Go(o,r,e+1/3),this.g=Go(o,r,e),this.b=Go(o,r,e-1/3)}return Ke.toWorkingColorSpace(this,i),this}setStyle(e,t=Mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){const n=su[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return Ke.fromWorkingColorSpace(Ft.copy(this),e),Math.round(At(Ft.r*255,0,255))*65536+Math.round(At(Ft.g*255,0,255))*256+Math.round(At(Ft.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.fromWorkingColorSpace(Ft.copy(this),t);const n=Ft.r,i=Ft.g,r=Ft.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.fromWorkingColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=Mt){Ke.fromWorkingColorSpace(Ft.copy(this),e);const t=Ft.r,n=Ft.g,i=Ft.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(li),this.setHSL(li.h+e,li.s+t,li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(li),e.getHSL(Tr);const n=Zs(li.h,Tr.h,t),i=Zs(li.s,Tr.s,t),r=Zs(li.l,Tr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ft=new Me;Me.NAMES=su;let xf=0;class vn extends Ni{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=sn(),this.name="",this.blending=ds,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pa,this.blendDst=ma,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=Li,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pa&&(n.blendSrc=this.blendSrc),this.blendDst!==ma&&(n.blendDst=this.blendDst),this.blendEquation!==Ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Li&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ot extends vn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const yt=new T,Er=new se;class Pt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ja,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.applyMatrix3(e),this.setXY(t,Er.x,Er.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ja&&(e.usage=this.usage),e}}class co extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ru extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class $e extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let yf=0;const Jt=new Ve,Wo=new gt,ji=new T,Yt=new Cn,zs=new Cn,Ct=new T;class bt extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=sn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(eu(e)?ru:co)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Xe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jt.makeRotationFromQuaternion(e),this.applyMatrix4(Jt),this}rotateX(e){return Jt.makeRotationX(e),this.applyMatrix4(Jt),this}rotateY(e){return Jt.makeRotationY(e),this.applyMatrix4(Jt),this}rotateZ(e){return Jt.makeRotationZ(e),this.applyMatrix4(Jt),this}translate(e,t,n){return Jt.makeTranslation(e,t,n),this.applyMatrix4(Jt),this}scale(e,t,n){return Jt.makeScale(e,t,n),this.applyMatrix4(Jt),this}lookAt(e){return Wo.lookAt(e),Wo.updateMatrix(),this.applyMatrix4(Wo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $e(n,3))}else{for(let n=0,i=t.count;n<i;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Yt.setFromBufferAttribute(r),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,Yt.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,Yt.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(Yt.min),this.boundingBox.expandByPoint(Yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){const n=this.boundingSphere.center;if(Yt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];zs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ct.addVectors(Yt.min,zs.min),Yt.expandByPoint(Ct),Ct.addVectors(Yt.max,zs.max),Yt.expandByPoint(Ct)):(Yt.expandByPoint(zs.min),Yt.expandByPoint(zs.max))}Yt.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Ct.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ct));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ct.fromBufferAttribute(a,c),l&&(ji.fromBufferAttribute(e,c),Ct.add(ji)),i=Math.max(i,n.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new T,l[C]=new T;const c=new T,h=new T,u=new T,d=new se,f=new se,g=new se,_=new T,p=new T;function m(C,A,S){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,A),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[C].add(_),a[A].add(_),a[S].add(_),l[C].add(p),l[A].add(p),l[S].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,A=y.length;C<A;++C){const S=y[C],P=S.start,H=S.count;for(let O=P,j=P+H;O<j;O+=3)m(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const M=new T,v=new T,U=new T,E=new T;function R(C){U.fromBufferAttribute(i,C),E.copy(U);const A=a[C];M.copy(A),M.sub(U.multiplyScalar(U.dot(A))).normalize(),v.crossVectors(E,A);const P=v.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,P)}for(let C=0,A=y.length;C<A;++C){const S=y[C],P=S.start,H=S.count;for(let O=P,j=P+H;O<j;O+=3)R(e.getX(O+0)),R(e.getX(O+1)),R(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new T,r=new T,o=new T,a=new T,l=new T,c=new T,h=new T,u=new T;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new Pt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new bt,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xc=new Ve,xi=new xo,Rr=new Ln,yc=new T,Cr=new T,Lr=new T,Pr=new T,Xo=new T,Ir=new T,Mc=new T,Ur=new T;class Fe extends gt{constructor(e=new bt,t=new ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){Ir.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Xo.fromBufferAttribute(u,e),o?Ir.addScaledVector(Xo,h):Ir.addScaledVector(Xo.sub(t),h))}t.add(Ir)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(r),xi.copy(e.ray).recast(e.near),!(Rr.containsPoint(xi.origin)===!1&&(xi.intersectSphere(Rr,yc)===null||xi.origin.distanceToSquared(yc)>(e.far-e.near)**2))&&(xc.copy(r).invert(),xi.copy(e.ray).applyMatrix4(xc),!(n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xi)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const p=d[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),M=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let v=y,U=M;v<U;v+=3){const E=a.getX(v),R=a.getX(v+1),C=a.getX(v+2);i=Dr(this,m,e,n,c,h,u,E,R,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const y=a.getX(p),M=a.getX(p+1),v=a.getX(p+2);i=Dr(this,o,e,n,c,h,u,y,M,v),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const p=d[g],m=o[p.materialIndex],y=Math.max(p.start,f.start),M=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=y,U=M;v<U;v+=3){const E=v,R=v+1,C=v+2;i=Dr(this,m,e,n,c,h,u,E,R,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const y=p,M=p+1,v=p+2;i=Dr(this,o,e,n,c,h,u,y,M,v),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function Mf(s,e,t,n,i,r,o,a){let l;if(e.side===Dt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Qn,a),l===null)return null;Ur.copy(a),Ur.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Ur);return c<t.near||c>t.far?null:{distance:c,point:Ur.clone(),object:s}}function Dr(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Cr),s.getVertexPosition(l,Lr),s.getVertexPosition(c,Pr);const h=Mf(s,e,t,n,Cr,Lr,Pr,Mc);if(h){const u=new T;pn.getBarycoord(Mc,Cr,Lr,Pr,u),i&&(h.uv=pn.getInterpolatedAttribute(i,a,l,c,u,new se)),r&&(h.uv1=pn.getInterpolatedAttribute(r,a,l,c,u,new se)),o&&(h.normal=pn.getInterpolatedAttribute(o,a,l,c,u,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new T,materialIndex:0};pn.getNormal(Cr,Lr,Pr,d.normal),h.face=d,h.barycoord=u}return h}class ti extends bt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(u,2));function g(_,p,m,y,M,v,U,E,R,C,A){const S=v/R,P=U/C,H=v/2,O=U/2,j=E/2,J=R+1,Y=C+1;let ee=0,W=0;const pe=new T;for(let fe=0;fe<Y;fe++){const Re=fe*P-O;for(let He=0;He<J;He++){const et=He*S-H;pe[_]=et*y,pe[p]=Re*M,pe[m]=j,c.push(pe.x,pe.y,pe.z),pe[_]=0,pe[p]=0,pe[m]=E>0?1:-1,h.push(pe.x,pe.y,pe.z),u.push(He/R),u.push(1-fe/C),ee+=1}}for(let fe=0;fe<C;fe++)for(let Re=0;Re<R;Re++){const He=d+Re+J*fe,et=d+Re+J*(fe+1),$=d+(Re+1)+J*(fe+1),K=d+(Re+1)+J*fe;l.push(He,et,K),l.push(et,$,K),W+=6}a.addGroup(f,W,A),f+=W,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ti(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function bs(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function zt(s){const e={};for(let t=0;t<s.length;t++){const n=bs(s[t]);for(const i in n)e[i]=n[i]}return e}function bf(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function ou(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const ar={clone:bs,merge:zt};var Sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Lt extends vn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sf,this.fragmentShader=wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=bf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class au extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=jn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ci=new T,bc=new se,Sc=new se;class It extends au{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ks*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(Ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ci.x,ci.y).multiplyScalar(-e/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-e/ci.z)}getViewSize(e,t){return this.getViewBounds(e,bc,Sc),t.subVectors(Sc,bc)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ks*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const $i=-90,Ki=1;class Af extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new It($i,Ki,e,t);i.layers=this.layers,this.add(i);const r=new It($i,Ki,e,t);r.layers=this.layers,this.add(r);const o=new It($i,Ki,e,t);o.layers=this.layers,this.add(o);const a=new It($i,Ki,e,t);a.layers=this.layers,this.add(a);const l=new It($i,Ki,e,t);l.layers=this.layers,this.add(l);const c=new It($i,Ki,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class lu extends Tt{constructor(e,t,n,i,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:_s,super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Tf extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new lu(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:jt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ti(5,5,5),r=new Lt({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dt,blending:$n});r.uniforms.tEquirect.value=t;const o=new Fe(i,r),a=t.minFilter;return t.minFilter===qn&&(t.minFilter=jt),new Af(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const Yo=new T,Ef=new T,Rf=new Xe;class Ti{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Yo.subVectors(n,t).cross(Ef.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Yo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Rf.getNormalMatrix(e),i=this.coplanarPoint(Yo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const yi=new Ln,Nr=new T;class wl{constructor(e=new Ti,t=new Ti,n=new Ti,i=new Ti,r=new Ti,o=new Ti){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],_=i[10],p=i[11],m=i[12],y=i[13],M=i[14],v=i[15];if(n[0].setComponents(l-r,d-c,p-f,v-m).normalize(),n[1].setComponents(l+r,d+c,p+f,v+m).normalize(),n[2].setComponents(l+o,d+h,p+g,v+y).normalize(),n[3].setComponents(l-o,d-h,p-g,v-y).normalize(),n[4].setComponents(l-a,d-u,p-_,v-M).normalize(),t===jn)n[5].setComponents(l+a,d+u,p+_,v+M).normalize();else if(t===lo)n[5].setComponents(a,u,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(e){return yi.center.set(0,0,0),yi.radius=.7071067811865476,yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Nr.x=i.normal.x>0?e.max.x:e.min.x,Nr.y=i.normal.y>0?e.max.y:e.min.y,Nr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Nr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function cu(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Cf(s){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}class fr extends bt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){const y=m*d-o;for(let M=0;M<c;M++){const v=M*u-r;g.push(v,-y,0),_.push(0,0,1),p.push(M/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){const M=y+c*m,v=y+c*(m+1),U=y+1+c*(m+1),E=y+1+c*m;f.push(M,v,E),f.push(v,U,E)}this.setIndex(f),this.setAttribute("position",new $e(g,3)),this.setAttribute("normal",new $e(_,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fr(e.width,e.height,e.widthSegments,e.heightSegments)}}var Lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pf=`#ifdef USE_ALPHAHASH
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
#endif`,If=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Df=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kf=`#ifdef USE_AOMAP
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
#endif`,Ff=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Of=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Bf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gf=`#ifdef USE_IRIDESCENCE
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
#endif`,Wf=`#ifdef USE_BUMPMAP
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
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Qf=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,ep=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,tp=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,op="gl_FragColor = linearToOutputTexel( gl_FragColor );",ap=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hp=`#ifdef USE_ENVMAP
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
#endif`,up=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_p=`#ifdef USE_GRADIENTMAP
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
}`,vp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mp=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,bp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ep=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Rp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Cp=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ip=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Up=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Op=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bp=`#if defined( USE_POINTS_UV )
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
#endif`,zp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xp=`#ifdef USE_MORPHTARGETS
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
#endif`,Yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jp=`#ifdef USE_NORMALMAP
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
#endif`,Qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,im=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,rm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,um=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,fm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,pm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gm=`#ifdef USE_SKINNING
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
#endif`,_m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sm=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,wm=`#ifdef USE_TRANSMISSION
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Cm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lm=`uniform sampler2D t2D;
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
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Im=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`#include <common>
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
}`,km=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Fm=`#define DISTANCE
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
}`,Om=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`uniform float scale;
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Gm=`#include <common>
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Xm=`#define LAMBERT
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
}`,Ym=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,qm=`#define MATCAP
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
}`,jm=`#define MATCAP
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
}`,$m=`#define NORMAL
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
}`,Km=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Zm=`#define PHONG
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
}`,Jm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Qm=`#define STANDARD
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
}`,e0=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,t0=`#define TOON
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
}`,n0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,i0=`uniform float size;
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
}`,s0=`uniform vec3 diffuse;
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
}`,r0=`#include <common>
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
}`,o0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,a0=`uniform float rotation;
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
}`,l0=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Lf,alphahash_pars_fragment:Pf,alphamap_fragment:If,alphamap_pars_fragment:Uf,alphatest_fragment:Df,alphatest_pars_fragment:Nf,aomap_fragment:kf,aomap_pars_fragment:Ff,batching_pars_vertex:Of,batching_vertex:Bf,begin_vertex:zf,beginnormal_vertex:Hf,bsdfs:Vf,iridescence_fragment:Gf,bumpmap_pars_fragment:Wf,clipping_planes_fragment:Xf,clipping_planes_pars_fragment:Yf,clipping_planes_pars_vertex:qf,clipping_planes_vertex:jf,color_fragment:$f,color_pars_fragment:Kf,color_pars_vertex:Zf,color_vertex:Jf,common:Qf,cube_uv_reflection_fragment:ep,defaultnormal_vertex:tp,displacementmap_pars_vertex:np,displacementmap_vertex:ip,emissivemap_fragment:sp,emissivemap_pars_fragment:rp,colorspace_fragment:op,colorspace_pars_fragment:ap,envmap_fragment:lp,envmap_common_pars_fragment:cp,envmap_pars_fragment:hp,envmap_pars_vertex:up,envmap_physical_pars_fragment:bp,envmap_vertex:dp,fog_vertex:fp,fog_pars_vertex:pp,fog_fragment:mp,fog_pars_fragment:gp,gradientmap_pars_fragment:_p,lightmap_pars_fragment:vp,lights_lambert_fragment:xp,lights_lambert_pars_fragment:yp,lights_pars_begin:Mp,lights_toon_fragment:Sp,lights_toon_pars_fragment:wp,lights_phong_fragment:Ap,lights_phong_pars_fragment:Tp,lights_physical_fragment:Ep,lights_physical_pars_fragment:Rp,lights_fragment_begin:Cp,lights_fragment_maps:Lp,lights_fragment_end:Pp,logdepthbuf_fragment:Ip,logdepthbuf_pars_fragment:Up,logdepthbuf_pars_vertex:Dp,logdepthbuf_vertex:Np,map_fragment:kp,map_pars_fragment:Fp,map_particle_fragment:Op,map_particle_pars_fragment:Bp,metalnessmap_fragment:zp,metalnessmap_pars_fragment:Hp,morphinstance_vertex:Vp,morphcolor_vertex:Gp,morphnormal_vertex:Wp,morphtarget_pars_vertex:Xp,morphtarget_vertex:Yp,normal_fragment_begin:qp,normal_fragment_maps:jp,normal_pars_fragment:$p,normal_pars_vertex:Kp,normal_vertex:Zp,normalmap_pars_fragment:Jp,clearcoat_normal_fragment_begin:Qp,clearcoat_normal_fragment_maps:em,clearcoat_pars_fragment:tm,iridescence_pars_fragment:nm,opaque_fragment:im,packing:sm,premultiplied_alpha_fragment:rm,project_vertex:om,dithering_fragment:am,dithering_pars_fragment:lm,roughnessmap_fragment:cm,roughnessmap_pars_fragment:hm,shadowmap_pars_fragment:um,shadowmap_pars_vertex:dm,shadowmap_vertex:fm,shadowmask_pars_fragment:pm,skinbase_vertex:mm,skinning_pars_vertex:gm,skinning_vertex:_m,skinnormal_vertex:vm,specularmap_fragment:xm,specularmap_pars_fragment:ym,tonemapping_fragment:Mm,tonemapping_pars_fragment:bm,transmission_fragment:Sm,transmission_pars_fragment:wm,uv_pars_fragment:Am,uv_pars_vertex:Tm,uv_vertex:Em,worldpos_vertex:Rm,background_vert:Cm,background_frag:Lm,backgroundCube_vert:Pm,backgroundCube_frag:Im,cube_vert:Um,cube_frag:Dm,depth_vert:Nm,depth_frag:km,distanceRGBA_vert:Fm,distanceRGBA_frag:Om,equirect_vert:Bm,equirect_frag:zm,linedashed_vert:Hm,linedashed_frag:Vm,meshbasic_vert:Gm,meshbasic_frag:Wm,meshlambert_vert:Xm,meshlambert_frag:Ym,meshmatcap_vert:qm,meshmatcap_frag:jm,meshnormal_vert:$m,meshnormal_frag:Km,meshphong_vert:Zm,meshphong_frag:Jm,meshphysical_vert:Qm,meshphysical_frag:e0,meshtoon_vert:t0,meshtoon_frag:n0,points_vert:i0,points_frag:s0,shadow_vert:r0,shadow_frag:o0,sprite_vert:a0,sprite_frag:l0},ue={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},An={basic:{uniforms:zt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:zt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Me(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:zt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:zt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:zt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Me(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:zt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:zt([ue.points,ue.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:zt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:zt([ue.common,ue.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:zt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:zt([ue.sprite,ue.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:zt([ue.common,ue.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:zt([ue.lights,ue.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};An.physical={uniforms:zt([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const kr={r:0,b:0,g:0},Mi=new yn,c0=new Ve;function h0(s,e,t,n,i,r,o){const a=new Me(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?t:e).get(M)),M}function _(y){let M=!1;const v=g(y);v===null?m(a,l):v&&v.isColor&&(m(v,1),M=!0);const U=s.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(y,M){const v=g(M);v&&(v.isCubeTexture||v.mapping===_o)?(h===void 0&&(h=new Fe(new ti(1,1,1),new Lt({name:"BackgroundCubeMaterial",uniforms:bs(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Mi.copy(M.backgroundRotation),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(c0.makeRotationFromEuler(Mi)),h.material.toneMapped=Ke.getTransfer(v.colorSpace)!==lt,(u!==v||d!==v.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Fe(new fr(2,2),new Lt({name:"BackgroundMaterial",uniforms:bs(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(v.colorSpace)!==lt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,M){y.getRGB(kr,ou(s)),n.buffers.color.setClear(kr.r,kr.g,kr.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),l=M,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(a,l)},render:_,addToRenderList:p}}function u0(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(S,P,H,O,j){let J=!1;const Y=u(O,H,P);r!==Y&&(r=Y,c(r.object)),J=f(S,O,H,j),J&&g(S,O,H,j),j!==null&&e.update(j,s.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,v(S,P,H,O),j!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,P,H){const O=H.wireframe===!0;let j=n[S.id];j===void 0&&(j={},n[S.id]=j);let J=j[P.id];J===void 0&&(J={},j[P.id]=J);let Y=J[O];return Y===void 0&&(Y=d(l()),J[O]=Y),Y}function d(S){const P=[],H=[],O=[];for(let j=0;j<t;j++)P[j]=0,H[j]=0,O[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:H,attributeDivisors:O,object:S,attributes:{},index:null}}function f(S,P,H,O){const j=r.attributes,J=P.attributes;let Y=0;const ee=H.getAttributes();for(const W in ee)if(ee[W].location>=0){const fe=j[W];let Re=J[W];if(Re===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(Re=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(Re=S.instanceColor)),fe===void 0||fe.attribute!==Re||Re&&fe.data!==Re.data)return!0;Y++}return r.attributesNum!==Y||r.index!==O}function g(S,P,H,O){const j={},J=P.attributes;let Y=0;const ee=H.getAttributes();for(const W in ee)if(ee[W].location>=0){let fe=J[W];fe===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(fe=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(fe=S.instanceColor));const Re={};Re.attribute=fe,fe&&fe.data&&(Re.data=fe.data),j[W]=Re,Y++}r.attributes=j,r.attributesNum=Y,r.index=O}function _(){const S=r.newAttributes;for(let P=0,H=S.length;P<H;P++)S[P]=0}function p(S){m(S,0)}function m(S,P){const H=r.newAttributes,O=r.enabledAttributes,j=r.attributeDivisors;H[S]=1,O[S]===0&&(s.enableVertexAttribArray(S),O[S]=1),j[S]!==P&&(s.vertexAttribDivisor(S,P),j[S]=P)}function y(){const S=r.newAttributes,P=r.enabledAttributes;for(let H=0,O=P.length;H<O;H++)P[H]!==S[H]&&(s.disableVertexAttribArray(H),P[H]=0)}function M(S,P,H,O,j,J,Y){Y===!0?s.vertexAttribIPointer(S,P,H,j,J):s.vertexAttribPointer(S,P,H,O,j,J)}function v(S,P,H,O){_();const j=O.attributes,J=H.getAttributes(),Y=P.defaultAttributeValues;for(const ee in J){const W=J[ee];if(W.location>=0){let pe=j[ee];if(pe===void 0&&(ee==="instanceMatrix"&&S.instanceMatrix&&(pe=S.instanceMatrix),ee==="instanceColor"&&S.instanceColor&&(pe=S.instanceColor)),pe!==void 0){const fe=pe.normalized,Re=pe.itemSize,He=e.get(pe);if(He===void 0)continue;const et=He.buffer,$=He.type,K=He.bytesPerElement,Se=$===s.INT||$===s.UNSIGNED_INT||pe.gpuType===pl;if(pe.isInterleavedBufferAttribute){const he=pe.data,Ne=he.stride,ae=pe.offset;if(he.isInstancedInterleavedBuffer){for(let Le=0;Le<W.locationSize;Le++)m(W.location+Le,he.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Le=0;Le<W.locationSize;Le++)p(W.location+Le);s.bindBuffer(s.ARRAY_BUFFER,et);for(let Le=0;Le<W.locationSize;Le++)M(W.location+Le,Re/W.locationSize,$,fe,Ne*K,(ae+Re/W.locationSize*Le)*K,Se)}else{if(pe.isInstancedBufferAttribute){for(let he=0;he<W.locationSize;he++)m(W.location+he,pe.meshPerAttribute);S.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let he=0;he<W.locationSize;he++)p(W.location+he);s.bindBuffer(s.ARRAY_BUFFER,et);for(let he=0;he<W.locationSize;he++)M(W.location+he,Re/W.locationSize,$,fe,Re*K,Re/W.locationSize*he*K,Se)}}else if(Y!==void 0){const fe=Y[ee];if(fe!==void 0)switch(fe.length){case 2:s.vertexAttrib2fv(W.location,fe);break;case 3:s.vertexAttrib3fv(W.location,fe);break;case 4:s.vertexAttrib4fv(W.location,fe);break;default:s.vertexAttrib1fv(W.location,fe)}}}}y()}function U(){C();for(const S in n){const P=n[S];for(const H in P){const O=P[H];for(const j in O)h(O[j].object),delete O[j];delete P[H]}delete n[S]}}function E(S){if(n[S.id]===void 0)return;const P=n[S.id];for(const H in P){const O=P[H];for(const j in O)h(O[j].object),delete O[j];delete P[H]}delete n[S.id]}function R(S){for(const P in n){const H=n[P];if(H[S.id]===void 0)continue;const O=H[S.id];for(const j in O)h(O[j].object),delete O[j];delete H[S.id]}}function C(){A(),o=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:U,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function d0(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function f0(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(R){return!(R!==$t&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const C=R===Kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==ei&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==gn&&!C)}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:U,maxSamples:E}}function p0(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new Ti,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||r&&!p)r?h(null):c();else{const y=r?0:n,M=y*4;let v=m.clippingState||null;l.value=v,v=h(g,d,M,f);for(let U=0;U!==M;++U)v[U]=t[U];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const m=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,v=f;M!==_;++M,v+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function m0(s){let e=new WeakMap;function t(o,a){return a===Sa?o.mapping=_s:a===wa&&(o.mapping=vs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Sa||a===wa)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Tf(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class yo extends au{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ls=4,wc=[.125,.215,.35,.446,.526,.582],Ci=20,qo=new yo,Ac=new Me;let jo=null,$o=0,Ko=0,Zo=!1;const Ei=(1+Math.sqrt(5))/2,Zi=1/Ei,Tc=[new T(-Ei,Zi,0),new T(Ei,Zi,0),new T(-Zi,0,Ei),new T(Zi,0,Ei),new T(0,Ei,-Zi),new T(0,Ei,Zi),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)];class Ec{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){jo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),Ko=this._renderer.getActiveMipmapLevel(),Zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(jo,$o,Ko),this._renderer.xr.enabled=Zo,e.scissorTest=!1,Fr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_s||e.mapping===vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),jo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),Ko=this._renderer.getActiveMipmapLevel(),Zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:Kn,format:$t,colorSpace:Ht,depthBuffer:!1},i=Rc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rc(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=g0(r)),this._blurMaterial=_0(r,e,t)}return i}_compileMaterial(e){const t=new Fe(this._lodPlanes[0],e);this._renderer.compile(t,qo)}_sceneToCubeUV(e,t,n,i){const a=new It(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ac),h.toneMapping=mi,h.autoClear=!1;const f=new ot({name:"PMREM.Background",side:Dt,depthWrite:!1,depthTest:!1}),g=new Fe(new ti,f);let _=!1;const p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,_=!0):(f.color.copy(Ac),_=!0);for(let m=0;m<6;m++){const y=m%3;y===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):y===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));const M=this._cubeSize;Fr(i,y*M,m>2?M:0,M,M),h.setRenderTarget(i),_&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===_s||e.mapping===vs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cc());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Fe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Fr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,qo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Tc[(i-r-1)%Tc.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Fe(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ci-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):Ci;p>Ci&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ci}`);const m=[];let y=0;for(let R=0;R<Ci;++R){const C=R/_,A=Math.exp(-C*C/2);m.push(A),R===0?y+=A:R<p&&(y+=2*A)}for(let R=0;R<m.length;R++)m[R]=m[R]/y;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const v=this._sizeLods[i],U=3*v*(i>M-ls?i-M+ls:0),E=4*(this._cubeSize-v);Fr(t,U,E,3*v,2*v),l.setRenderTarget(t),l.render(u,qo)}}function g0(s){const e=[],t=[],n=[];let i=s;const r=s-ls+1+wc.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>s-ls?l=wc[o-s+ls-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,p=2,m=1,y=new Float32Array(_*g*f),M=new Float32Array(p*g*f),v=new Float32Array(m*g*f);for(let E=0;E<f;E++){const R=E%3*2/3-1,C=E>2?0:-1,A=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];y.set(A,_*g*E),M.set(d,p*g*E);const S=[E,E,E,E,E,E];v.set(S,m*g*E)}const U=new bt;U.setAttribute("position",new Pt(y,_)),U.setAttribute("uv",new Pt(M,p)),U.setAttribute("faceIndex",new Pt(v,m)),e.push(U),i>ls&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Rc(s,e,t){const n=new _n(s,e,t);return n.texture.mapping=_o,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function _0(s,e,t){const n=new Float32Array(Ci),i=new T(0,1,0);return new Lt({name:"SphericalGaussianBlur",defines:{n:Ci,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Cc(){return new Lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Lc(){return new Lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Al(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function v0(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Sa||l===wa,h=l===_s||l===vs;if(c||h){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ec(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Ec(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function x0(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&js("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function y0(s,e,t,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const _=d.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)e.remove(_[p])}d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)e.update(d[g],s.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const _=f[g];for(let p=0,m=_.length;p<m;p++)e.update(_[p],s.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const y=f.array;_=f.version;for(let M=0,v=y.length;M<v;M+=3){const U=y[M+0],E=y[M+1],R=y[M+2];d.push(U,E,E,R,R,U)}}else if(g!==void 0){const y=g.array;_=g.version;for(let M=0,v=y.length/3-1;M<v;M+=3){const U=M+0,E=M+1,R=M+2;d.push(U,E,E,R,R,U)}}else return;const p=new(eu(d)?ru:co)(d,1);p.version=_;const m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function M0(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,n,1)}function u(d,f,g,_){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let m=0;for(let y=0;y<g;y++)m+=f[y]*_[y];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function b0(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function S0(s,e,t){const n=new WeakMap,i=new nt;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let S=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),p===!0&&(v=3);let U=a.attributes.position.count*v,E=1;U>e.maxTextureSize&&(E=Math.ceil(U/e.maxTextureSize),U=e.maxTextureSize);const R=new Float32Array(U*E*4*u),C=new nu(R,U,E,u);C.type=gn,C.needsUpdate=!0;const A=v*4;for(let P=0;P<u;P++){const H=m[P],O=y[P],j=M[P],J=U*E*4*P;for(let Y=0;Y<H.count;Y++){const ee=Y*A;g===!0&&(i.fromBufferAttribute(H,Y),R[J+ee+0]=i.x,R[J+ee+1]=i.y,R[J+ee+2]=i.z,R[J+ee+3]=0),_===!0&&(i.fromBufferAttribute(O,Y),R[J+ee+4]=i.x,R[J+ee+5]=i.y,R[J+ee+6]=i.z,R[J+ee+7]=0),p===!0&&(i.fromBufferAttribute(j,Y),R[J+ee+8]=i.x,R[J+ee+9]=i.y,R[J+ee+10]=i.z,R[J+ee+11]=j.itemSize===4?i.w:1)}}d={count:u,texture:C,size:new se(U,E)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function w0(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class hu extends Tt{constructor(e,t,n,i,r,o,a,l,c,h=fs){if(h!==fs&&h!==ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===fs&&(n=Ii),n===void 0&&h===ys&&(n=xs),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Ot,this.minFilter=l!==void 0?l:Ot,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const uu=new Tt,Pc=new hu(1,1),du=new nu,fu=new uf,pu=new lu,Ic=[],Uc=[],Dc=new Float32Array(16),Nc=new Float32Array(9),kc=new Float32Array(4);function Cs(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Ic[i];if(r===void 0&&(r=new Float32Array(i),Ic[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Et(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Rt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Mo(s,e){let t=Uc[e];t===void 0&&(t=new Int32Array(e),Uc[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function A0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function T0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;s.uniform2fv(this.addr,e),Rt(t,e)}}function E0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;s.uniform3fv(this.addr,e),Rt(t,e)}}function R0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;s.uniform4fv(this.addr,e),Rt(t,e)}}function C0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(Et(t,n))return;kc.set(n),s.uniformMatrix2fv(this.addr,!1,kc),Rt(t,n)}}function L0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(Et(t,n))return;Nc.set(n),s.uniformMatrix3fv(this.addr,!1,Nc),Rt(t,n)}}function P0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(Et(t,n))return;Dc.set(n),s.uniformMatrix4fv(this.addr,!1,Dc),Rt(t,n)}}function I0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function U0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;s.uniform2iv(this.addr,e),Rt(t,e)}}function D0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;s.uniform3iv(this.addr,e),Rt(t,e)}}function N0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;s.uniform4iv(this.addr,e),Rt(t,e)}}function k0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function F0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;s.uniform2uiv(this.addr,e),Rt(t,e)}}function O0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;s.uniform3uiv(this.addr,e),Rt(t,e)}}function B0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;s.uniform4uiv(this.addr,e),Rt(t,e)}}function z0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Pc.compareFunction=Qh,r=Pc):r=uu,t.setTexture2D(e||r,i)}function H0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||fu,i)}function V0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||pu,i)}function G0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||du,i)}function W0(s){switch(s){case 5126:return A0;case 35664:return T0;case 35665:return E0;case 35666:return R0;case 35674:return C0;case 35675:return L0;case 35676:return P0;case 5124:case 35670:return I0;case 35667:case 35671:return U0;case 35668:case 35672:return D0;case 35669:case 35673:return N0;case 5125:return k0;case 36294:return F0;case 36295:return O0;case 36296:return B0;case 35678:case 36198:case 36298:case 36306:case 35682:return z0;case 35679:case 36299:case 36307:return H0;case 35680:case 36300:case 36308:case 36293:return V0;case 36289:case 36303:case 36311:case 36292:return G0}}function X0(s,e){s.uniform1fv(this.addr,e)}function Y0(s,e){const t=Cs(e,this.size,2);s.uniform2fv(this.addr,t)}function q0(s,e){const t=Cs(e,this.size,3);s.uniform3fv(this.addr,t)}function j0(s,e){const t=Cs(e,this.size,4);s.uniform4fv(this.addr,t)}function $0(s,e){const t=Cs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function K0(s,e){const t=Cs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Z0(s,e){const t=Cs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function J0(s,e){s.uniform1iv(this.addr,e)}function Q0(s,e){s.uniform2iv(this.addr,e)}function eg(s,e){s.uniform3iv(this.addr,e)}function tg(s,e){s.uniform4iv(this.addr,e)}function ng(s,e){s.uniform1uiv(this.addr,e)}function ig(s,e){s.uniform2uiv(this.addr,e)}function sg(s,e){s.uniform3uiv(this.addr,e)}function rg(s,e){s.uniform4uiv(this.addr,e)}function og(s,e,t){const n=this.cache,i=e.length,r=Mo(t,i);Et(n,r)||(s.uniform1iv(this.addr,r),Rt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||uu,r[o])}function ag(s,e,t){const n=this.cache,i=e.length,r=Mo(t,i);Et(n,r)||(s.uniform1iv(this.addr,r),Rt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||fu,r[o])}function lg(s,e,t){const n=this.cache,i=e.length,r=Mo(t,i);Et(n,r)||(s.uniform1iv(this.addr,r),Rt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||pu,r[o])}function cg(s,e,t){const n=this.cache,i=e.length,r=Mo(t,i);Et(n,r)||(s.uniform1iv(this.addr,r),Rt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||du,r[o])}function hg(s){switch(s){case 5126:return X0;case 35664:return Y0;case 35665:return q0;case 35666:return j0;case 35674:return $0;case 35675:return K0;case 35676:return Z0;case 5124:case 35670:return J0;case 35667:case 35671:return Q0;case 35668:case 35672:return eg;case 35669:case 35673:return tg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}class ug{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=W0(t.type)}}class dg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hg(t.type)}}class fg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Jo=/(\w+)(\])?(\[|\.)?/g;function Fc(s,e){s.seq.push(e),s.map[e.id]=e}function pg(s,e,t){const n=s.name,i=n.length;for(Jo.lastIndex=0;;){const r=Jo.exec(n),o=Jo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Fc(t,c===void 0?new ug(a,s,e):new dg(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new fg(a),Fc(t,u)),t=u}}}class io{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);pg(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Oc(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const mg=37297;let gg=0;function _g(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Bc=new Xe;function vg(s){Ke._getMatrix(Bc,Ke.workingColorSpace,s);const e=`mat3( ${Bc.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(s)){case vo:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function zc(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+_g(s.getShaderSource(e),o)}else return i}function xg(s,e){const t=vg(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function yg(s,e){let t;switch(e){case Dh:t="Linear";break;case Nh:t="Reinhard";break;case kh:t="Cineon";break;case fl:t="ACESFilmic";break;case Fh:t="AgX";break;case Oh:t="Neutral";break;case Ad:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Or=new T;function Mg(){Ke.getLuminanceCoefficients(Or);const s=Or.x.toFixed(4),e=Or.y.toFixed(4),t=Or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($s).join(`
`)}function Sg(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wg(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function $s(s){return s!==""}function Hc(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vc(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qa(s){return s.replace(Ag,Eg)}const Tg=new Map;function Eg(s,e){let t=Ye[e];if(t===void 0){const n=Tg.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Qa(t)}const Rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gc(s){return s.replace(Rg,Cg)}function Cg(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Wc(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function Lg(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ph?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ih?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Gn&&(e="SHADOWMAP_TYPE_VSM"),e}function Pg(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case _s:case vs:e="ENVMAP_TYPE_CUBE";break;case _o:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ig(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case vs:e="ENVMAP_MODE_REFRACTION";break}return e}function Ug(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Uh:e="ENVMAP_BLENDING_MULTIPLY";break;case Sd:e="ENVMAP_BLENDING_MIX";break;case wd:e="ENVMAP_BLENDING_ADD";break}return e}function Dg(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ng(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Lg(t),c=Pg(t),h=Ig(t),u=Ug(t),d=Dg(t),f=bg(t),g=Sg(r),_=i.createProgram();let p,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($s).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($s).join(`
`),m.length>0&&(m+=`
`)):(p=[Wc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($s).join(`
`),m=[Wc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mi?"#define TONE_MAPPING":"",t.toneMapping!==mi?Ye.tonemapping_pars_fragment:"",t.toneMapping!==mi?yg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,xg("linearToOutputTexel",t.outputColorSpace),Mg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($s).join(`
`)),o=Qa(o),o=Hc(o,t),o=Vc(o,t),a=Qa(a),a=Hc(a,t),a=Vc(a,t),o=Gc(o),a=Gc(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=y+p+o,v=y+m+a,U=Oc(i,i.VERTEX_SHADER,M),E=Oc(i,i.FRAGMENT_SHADER,v);i.attachShader(_,U),i.attachShader(_,E),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function R(P){if(s.debug.checkShaderErrors){const H=i.getProgramInfoLog(_).trim(),O=i.getShaderInfoLog(U).trim(),j=i.getShaderInfoLog(E).trim();let J=!0,Y=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(J=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,U,E);else{const ee=zc(i,U,"vertex"),W=zc(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+ee+`
`+W)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(O===""||j==="")&&(Y=!1);Y&&(P.diagnostics={runnable:J,programLog:H,vertexShader:{log:O,prefix:p},fragmentShader:{log:j,prefix:m}})}i.deleteShader(U),i.deleteShader(E),C=new io(i,_),A=wg(i,_)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let A;this.getAttributes=function(){return A===void 0&&R(this),A};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(_,mg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=U,this.fragmentShader=E,this}let kg=0;class Fg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Og(e),t.set(e,n)),n}}class Og{constructor(e){this.id=kg++,this.code=e,this.usedTimes=0}}function Bg(s,e,t,n,i,r,o){const a=new iu,l=new Fg,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(A){return c.add(A),A===0?"uv":`uv${A}`}function p(A,S,P,H,O){const j=H.fog,J=O.geometry,Y=A.isMeshStandardMaterial?H.environment:null,ee=(A.isMeshStandardMaterial?t:e).get(A.envMap||Y),W=ee&&ee.mapping===_o?ee.image.height:null,pe=g[A.type];A.precision!==null&&(f=i.getMaxPrecision(A.precision),f!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",f,"instead."));const fe=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Re=fe!==void 0?fe.length:0;let He=0;J.morphAttributes.position!==void 0&&(He=1),J.morphAttributes.normal!==void 0&&(He=2),J.morphAttributes.color!==void 0&&(He=3);let et,$,K,Se;if(pe){const at=An[pe];et=at.vertexShader,$=at.fragmentShader}else et=A.vertexShader,$=A.fragmentShader,l.update(A),K=l.getVertexShaderID(A),Se=l.getFragmentShaderID(A);const he=s.getRenderTarget(),Ne=s.state.buffers.depth.getReversed(),ae=O.isInstancedMesh===!0,Le=O.isBatchedMesh===!0,dt=!!A.map,Ze=!!A.matcap,Je=!!ee,k=!!A.aoMap,we=!!A.lightMap,qe=!!A.bumpMap,Ie=!!A.normalMap,Pe=!!A.displacementMap,ht=!!A.emissiveMap,te=!!A.metalnessMap,b=!!A.roughnessMap,x=A.anisotropy>0,F=A.clearcoat>0,X=A.dispersion>0,q=A.iridescence>0,V=A.sheen>0,me=A.transmission>0,ne=x&&!!A.anisotropyMap,ce=F&&!!A.clearcoatMap,ke=F&&!!A.clearcoatNormalMap,Z=F&&!!A.clearcoatRoughnessMap,ge=q&&!!A.iridescenceMap,xe=q&&!!A.iridescenceThicknessMap,be=V&&!!A.sheenColorMap,ie=V&&!!A.sheenRoughnessMap,Ue=!!A.specularMap,De=!!A.specularColorMap,Be=!!A.specularIntensityMap,L=me&&!!A.transmissionMap,re=me&&!!A.thicknessMap,G=!!A.gradientMap,Q=!!A.alphaMap,ye=A.alphaTest>0,_e=!!A.alphaHash,Ge=!!A.extensions;let vt=mi;A.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(vt=s.toneMapping);const Nt={shaderID:pe,shaderType:A.type,shaderName:A.name,vertexShader:et,fragmentShader:$,defines:A.defines,customVertexShaderID:K,customFragmentShaderID:Se,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:f,batching:Le,batchingColor:Le&&O._colorsTexture!==null,instancing:ae,instancingColor:ae&&O.instanceColor!==null,instancingMorph:ae&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:he===null?s.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Ht,alphaToCoverage:!!A.alphaToCoverage,map:dt,matcap:Ze,envMap:Je,envMapMode:Je&&ee.mapping,envMapCubeUVHeight:W,aoMap:k,lightMap:we,bumpMap:qe,normalMap:Ie,displacementMap:d&&Pe,emissiveMap:ht,normalMapObjectSpace:Ie&&A.normalMapType===Id,normalMapTangentSpace:Ie&&A.normalMapType===bl,metalnessMap:te,roughnessMap:b,anisotropy:x,anisotropyMap:ne,clearcoat:F,clearcoatMap:ce,clearcoatNormalMap:ke,clearcoatRoughnessMap:Z,dispersion:X,iridescence:q,iridescenceMap:ge,iridescenceThicknessMap:xe,sheen:V,sheenColorMap:be,sheenRoughnessMap:ie,specularMap:Ue,specularColorMap:De,specularIntensityMap:Be,transmission:me,transmissionMap:L,thicknessMap:re,gradientMap:G,opaque:A.transparent===!1&&A.blending===ds&&A.alphaToCoverage===!1,alphaMap:Q,alphaTest:ye,alphaHash:_e,combine:A.combine,mapUv:dt&&_(A.map.channel),aoMapUv:k&&_(A.aoMap.channel),lightMapUv:we&&_(A.lightMap.channel),bumpMapUv:qe&&_(A.bumpMap.channel),normalMapUv:Ie&&_(A.normalMap.channel),displacementMapUv:Pe&&_(A.displacementMap.channel),emissiveMapUv:ht&&_(A.emissiveMap.channel),metalnessMapUv:te&&_(A.metalnessMap.channel),roughnessMapUv:b&&_(A.roughnessMap.channel),anisotropyMapUv:ne&&_(A.anisotropyMap.channel),clearcoatMapUv:ce&&_(A.clearcoatMap.channel),clearcoatNormalMapUv:ke&&_(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&_(A.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&_(A.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&_(A.iridescenceThicknessMap.channel),sheenColorMapUv:be&&_(A.sheenColorMap.channel),sheenRoughnessMapUv:ie&&_(A.sheenRoughnessMap.channel),specularMapUv:Ue&&_(A.specularMap.channel),specularColorMapUv:De&&_(A.specularColorMap.channel),specularIntensityMapUv:Be&&_(A.specularIntensityMap.channel),transmissionMapUv:L&&_(A.transmissionMap.channel),thicknessMapUv:re&&_(A.thicknessMap.channel),alphaMapUv:Q&&_(A.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Ie||x),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!J.attributes.uv&&(dt||Q),fog:!!j,useFog:A.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ne,skinning:O.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:He,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:vt,decodeVideoTexture:dt&&A.map.isVideoTexture===!0&&Ke.getTransfer(A.map.colorSpace)===lt,decodeVideoTextureEmissive:ht&&A.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(A.emissiveMap.colorSpace)===lt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Ut,flipSided:A.side===Dt,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Ge&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&A.extensions.multiDraw===!0||Le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Nt.vertexUv1s=c.has(1),Nt.vertexUv2s=c.has(2),Nt.vertexUv3s=c.has(3),c.clear(),Nt}function m(A){const S=[];if(A.shaderID?S.push(A.shaderID):(S.push(A.customVertexShaderID),S.push(A.customFragmentShaderID)),A.defines!==void 0)for(const P in A.defines)S.push(P),S.push(A.defines[P]);return A.isRawShaderMaterial===!1&&(y(S,A),M(S,A),S.push(s.outputColorSpace)),S.push(A.customProgramCacheKey),S.join()}function y(A,S){A.push(S.precision),A.push(S.outputColorSpace),A.push(S.envMapMode),A.push(S.envMapCubeUVHeight),A.push(S.mapUv),A.push(S.alphaMapUv),A.push(S.lightMapUv),A.push(S.aoMapUv),A.push(S.bumpMapUv),A.push(S.normalMapUv),A.push(S.displacementMapUv),A.push(S.emissiveMapUv),A.push(S.metalnessMapUv),A.push(S.roughnessMapUv),A.push(S.anisotropyMapUv),A.push(S.clearcoatMapUv),A.push(S.clearcoatNormalMapUv),A.push(S.clearcoatRoughnessMapUv),A.push(S.iridescenceMapUv),A.push(S.iridescenceThicknessMapUv),A.push(S.sheenColorMapUv),A.push(S.sheenRoughnessMapUv),A.push(S.specularMapUv),A.push(S.specularColorMapUv),A.push(S.specularIntensityMapUv),A.push(S.transmissionMapUv),A.push(S.thicknessMapUv),A.push(S.combine),A.push(S.fogExp2),A.push(S.sizeAttenuation),A.push(S.morphTargetsCount),A.push(S.morphAttributeCount),A.push(S.numDirLights),A.push(S.numPointLights),A.push(S.numSpotLights),A.push(S.numSpotLightMaps),A.push(S.numHemiLights),A.push(S.numRectAreaLights),A.push(S.numDirLightShadows),A.push(S.numPointLightShadows),A.push(S.numSpotLightShadows),A.push(S.numSpotLightShadowsWithMaps),A.push(S.numLightProbes),A.push(S.shadowMapType),A.push(S.toneMapping),A.push(S.numClippingPlanes),A.push(S.numClipIntersection),A.push(S.depthPacking)}function M(A,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),A.push(a.mask)}function v(A){const S=g[A.type];let P;if(S){const H=An[S];P=ar.clone(H.uniforms)}else P=A.uniforms;return P}function U(A,S){let P;for(let H=0,O=h.length;H<O;H++){const j=h[H];if(j.cacheKey===S){P=j,++P.usedTimes;break}}return P===void 0&&(P=new Ng(s,S,A,r),h.push(P)),P}function E(A){if(--A.usedTimes===0){const S=h.indexOf(A);h[S]=h[h.length-1],h.pop(),A.destroy()}}function R(A){l.remove(A)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:U,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:C}}function zg(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Hg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Xc(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Yc(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,g,_,p){let m=s[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},s[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=p),e++,m}function a(u,d,f,g,_,p){const m=o(u,d,f,g,_,p);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):t.push(m)}function l(u,d,f,g,_,p){const m=o(u,d,f,g,_,p);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||Hg),n.length>1&&n.sort(d||Xc),i.length>1&&i.sort(d||Xc)}function h(){for(let u=e,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Vg(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Yc,s.set(n,[o])):i>=r.length?(o=new Yc,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Gg(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new Me};break;case"SpotLight":t={position:new T,direction:new T,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new T,halfWidth:new T,halfHeight:new T};break}return s[e.id]=t,t}}}function Wg(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Xg=0;function Yg(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function qg(s){const e=new Gg,t=Wg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new T);const i=new T,r=new Ve,o=new Ve;function a(c){let h=0,u=0,d=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,y=0,M=0,v=0,U=0,E=0,R=0;c.sort(Yg);for(let A=0,S=c.length;A<S;A++){const P=c[A],H=P.color,O=P.intensity,j=P.distance,J=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=H.r*O,u+=H.g*O,d+=H.b*O;else if(P.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(P.sh.coefficients[Y],O);R++}else if(P.isDirectionalLight){const Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const ee=P.shadow,W=t.get(P);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=J,n.directionalShadowMatrix[f]=P.shadow.matrix,y++}n.directional[f]=Y,f++}else if(P.isSpotLight){const Y=e.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(H).multiplyScalar(O),Y.distance=j,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,n.spot[_]=Y;const ee=P.shadow;if(P.map&&(n.spotLightMap[U]=P.map,U++,ee.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[_]=ee.matrix,P.castShadow){const W=t.get(P);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=J,v++}_++}else if(P.isRectAreaLight){const Y=e.get(P);Y.color.copy(H).multiplyScalar(O),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=Y,p++}else if(P.isPointLight){const Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){const ee=P.shadow,W=t.get(P);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,W.shadowCameraNear=ee.camera.near,W.shadowCameraFar=ee.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=P.shadow.matrix,M++}n.point[g]=Y,g++}else if(P.isHemisphereLight){const Y=e.get(P);Y.skyColor.copy(P.color).multiplyScalar(O),Y.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[m]=Y,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==y||C.numPointShadows!==M||C.numSpotShadows!==v||C.numSpotMaps!==U||C.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+U-E,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,C.directionalLength=f,C.pointLength=g,C.spotLength=_,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=y,C.numPointShadows=M,C.numSpotShadows=v,C.numSpotMaps=U,C.numLightProbes=R,n.version=Xg++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0;const p=h.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){const M=c[m];if(M.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(p),u++}else if(M.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(p),f++}else if(M.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:n}}function qc(s){const e=new qg(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function jg(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new qc(s),e.set(i,[a])):r>=o.length?(a=new qc(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class $g extends vn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Kg extends vn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Zg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Qg(s,e,t){let n=new wl;const i=new se,r=new se,o=new nt,a=new $g({depthPacking:Pd}),l=new Kg,c={},h=t.maxTextureSize,u={[Qn]:Dt,[Dt]:Qn,[Ut]:Ut},d=new Lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:Zg,fragmentShader:Jg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new bt;g.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Fe(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ph;let m=this.type;this.render=function(E,R,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;const A=s.getRenderTarget(),S=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),H=s.state;H.setBlending($n),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const O=m!==Gn&&this.type===Gn,j=m===Gn&&this.type!==Gn;for(let J=0,Y=E.length;J<Y;J++){const ee=E[J],W=ee.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const pe=W.getFrameExtents();if(i.multiply(pe),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/pe.x),i.x=r.x*pe.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/pe.y),i.y=r.y*pe.y,W.mapSize.y=r.y)),W.map===null||O===!0||j===!0){const Re=this.type!==Gn?{minFilter:Ot,magFilter:Ot}:{};W.map!==null&&W.map.dispose(),W.map=new _n(i.x,i.y,Re),W.map.texture.name=ee.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const fe=W.getViewportCount();for(let Re=0;Re<fe;Re++){const He=W.getViewport(Re);o.set(r.x*He.x,r.y*He.y,r.x*He.z,r.y*He.w),H.viewport(o),W.updateMatrices(ee,Re),n=W.getFrustum(),v(R,C,W.camera,ee,this.type)}W.isPointLightShadow!==!0&&this.type===Gn&&y(W,C),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(A,S,P)};function y(E,R){const C=e.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new _n(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(R,null,C,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(R,null,C,f,_,null)}function M(E,R,C,A){let S=null;const P=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)S=P;else if(S=C.isPointLight===!0?l:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const H=S.uuid,O=R.uuid;let j=c[H];j===void 0&&(j={},c[H]=j);let J=j[O];J===void 0&&(J=S.clone(),j[O]=J,R.addEventListener("dispose",U)),S=J}if(S.visible=R.visible,S.wireframe=R.wireframe,A===Gn?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:u[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const H=s.properties.get(S);H.light=C}return S}function v(E,R,C,A,S){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===Gn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);const O=e.update(E),j=E.material;if(Array.isArray(j)){const J=O.groups;for(let Y=0,ee=J.length;Y<ee;Y++){const W=J[Y],pe=j[W.materialIndex];if(pe&&pe.visible){const fe=M(E,pe,A,S);E.onBeforeShadow(s,E,R,C,O,fe,W),s.renderBufferDirect(C,null,O,fe,E,W),E.onAfterShadow(s,E,R,C,O,fe,W)}}}else if(j.visible){const J=M(E,j,A,S);E.onBeforeShadow(s,E,R,C,O,J,null),s.renderBufferDirect(C,null,O,J,E,null),E.onAfterShadow(s,E,R,C,O,J,null)}}const H=E.children;for(let O=0,j=H.length;O<j;O++)v(H[O],R,C,A,S)}function U(E){E.target.removeEventListener("dispose",U);for(const C in c){const A=c[C],S=E.target.uuid;S in A&&(A[S].dispose(),delete A[S])}}}const e_={[ga]:_a,[va]:Ma,[xa]:ba,[Li]:ya,[_a]:ga,[Ma]:va,[ba]:xa,[ya]:Li};function t_(s,e){function t(){let L=!1;const re=new nt;let G=null;const Q=new nt(0,0,0,0);return{setMask:function(ye){G!==ye&&!L&&(s.colorMask(ye,ye,ye,ye),G=ye)},setLocked:function(ye){L=ye},setClear:function(ye,_e,Ge,vt,Nt){Nt===!0&&(ye*=vt,_e*=vt,Ge*=vt),re.set(ye,_e,Ge,vt),Q.equals(re)===!1&&(s.clearColor(ye,_e,Ge,vt),Q.copy(re))},reset:function(){L=!1,G=null,Q.set(-1,0,0,0)}}}function n(){let L=!1,re=!1,G=null,Q=null,ye=null;return{setReversed:function(_e){if(re!==_e){const Ge=e.get("EXT_clip_control");re?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);const vt=ye;ye=null,this.setClear(vt)}re=_e},getReversed:function(){return re},setTest:function(_e){_e?he(s.DEPTH_TEST):Ne(s.DEPTH_TEST)},setMask:function(_e){G!==_e&&!L&&(s.depthMask(_e),G=_e)},setFunc:function(_e){if(re&&(_e=e_[_e]),Q!==_e){switch(_e){case ga:s.depthFunc(s.NEVER);break;case _a:s.depthFunc(s.ALWAYS);break;case va:s.depthFunc(s.LESS);break;case Li:s.depthFunc(s.LEQUAL);break;case xa:s.depthFunc(s.EQUAL);break;case ya:s.depthFunc(s.GEQUAL);break;case Ma:s.depthFunc(s.GREATER);break;case ba:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Q=_e}},setLocked:function(_e){L=_e},setClear:function(_e){ye!==_e&&(re&&(_e=1-_e),s.clearDepth(_e),ye=_e)},reset:function(){L=!1,G=null,Q=null,ye=null,re=!1}}}function i(){let L=!1,re=null,G=null,Q=null,ye=null,_e=null,Ge=null,vt=null,Nt=null;return{setTest:function(at){L||(at?he(s.STENCIL_TEST):Ne(s.STENCIL_TEST))},setMask:function(at){re!==at&&!L&&(s.stencilMask(at),re=at)},setFunc:function(at,rn,Dn){(G!==at||Q!==rn||ye!==Dn)&&(s.stencilFunc(at,rn,Dn),G=at,Q=rn,ye=Dn)},setOp:function(at,rn,Dn){(_e!==at||Ge!==rn||vt!==Dn)&&(s.stencilOp(at,rn,Dn),_e=at,Ge=rn,vt=Dn)},setLocked:function(at){L=at},setClear:function(at){Nt!==at&&(s.clearStencil(at),Nt=at)},reset:function(){L=!1,re=null,G=null,Q=null,ye=null,_e=null,Ge=null,vt=null,Nt=null}}}const r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,p=null,m=null,y=null,M=null,v=null,U=null,E=null,R=new Me(0,0,0),C=0,A=!1,S=null,P=null,H=null,O=null,j=null;const J=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,ee=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(W)[1]),Y=ee>=1):W.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Y=ee>=2);let pe=null,fe={};const Re=s.getParameter(s.SCISSOR_BOX),He=s.getParameter(s.VIEWPORT),et=new nt().fromArray(Re),$=new nt().fromArray(He);function K(L,re,G,Q){const ye=new Uint8Array(4),_e=s.createTexture();s.bindTexture(L,_e),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ge=0;Ge<G;Ge++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(re,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,ye):s.texImage2D(re+Ge,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ye);return _e}const Se={};Se[s.TEXTURE_2D]=K(s.TEXTURE_2D,s.TEXTURE_2D,1),Se[s.TEXTURE_CUBE_MAP]=K(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[s.TEXTURE_2D_ARRAY]=K(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Se[s.TEXTURE_3D]=K(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(s.DEPTH_TEST),o.setFunc(Li),qe(!1),Ie(Zl),he(s.CULL_FACE),k($n);function he(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function Ne(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function ae(L,re){return u[L]!==re?(s.bindFramebuffer(L,re),u[L]=re,L===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=re),L===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=re),!0):!1}function Le(L,re){let G=f,Q=!1;if(L){G=d.get(re),G===void 0&&(G=[],d.set(re,G));const ye=L.textures;if(G.length!==ye.length||G[0]!==s.COLOR_ATTACHMENT0){for(let _e=0,Ge=ye.length;_e<Ge;_e++)G[_e]=s.COLOR_ATTACHMENT0+_e;G.length=ye.length,Q=!0}}else G[0]!==s.BACK&&(G[0]=s.BACK,Q=!0);Q&&s.drawBuffers(G)}function dt(L){return g!==L?(s.useProgram(L),g=L,!0):!1}const Ze={[Ri]:s.FUNC_ADD,[od]:s.FUNC_SUBTRACT,[ad]:s.FUNC_REVERSE_SUBTRACT};Ze[ld]=s.MIN,Ze[cd]=s.MAX;const Je={[hd]:s.ZERO,[ud]:s.ONE,[dd]:s.SRC_COLOR,[pa]:s.SRC_ALPHA,[vd]:s.SRC_ALPHA_SATURATE,[gd]:s.DST_COLOR,[pd]:s.DST_ALPHA,[fd]:s.ONE_MINUS_SRC_COLOR,[ma]:s.ONE_MINUS_SRC_ALPHA,[_d]:s.ONE_MINUS_DST_COLOR,[md]:s.ONE_MINUS_DST_ALPHA,[xd]:s.CONSTANT_COLOR,[yd]:s.ONE_MINUS_CONSTANT_COLOR,[Md]:s.CONSTANT_ALPHA,[bd]:s.ONE_MINUS_CONSTANT_ALPHA};function k(L,re,G,Q,ye,_e,Ge,vt,Nt,at){if(L===$n){_===!0&&(Ne(s.BLEND),_=!1);return}if(_===!1&&(he(s.BLEND),_=!0),L!==rd){if(L!==p||at!==A){if((m!==Ri||v!==Ri)&&(s.blendEquation(s.FUNC_ADD),m=Ri,v=Ri),at)switch(L){case ds:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yn:s.blendFunc(s.ONE,s.ONE);break;case Jl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ql:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case ds:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Jl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ql:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}y=null,M=null,U=null,E=null,R.set(0,0,0),C=0,p=L,A=at}return}ye=ye||re,_e=_e||G,Ge=Ge||Q,(re!==m||ye!==v)&&(s.blendEquationSeparate(Ze[re],Ze[ye]),m=re,v=ye),(G!==y||Q!==M||_e!==U||Ge!==E)&&(s.blendFuncSeparate(Je[G],Je[Q],Je[_e],Je[Ge]),y=G,M=Q,U=_e,E=Ge),(vt.equals(R)===!1||Nt!==C)&&(s.blendColor(vt.r,vt.g,vt.b,Nt),R.copy(vt),C=Nt),p=L,A=!1}function we(L,re){L.side===Ut?Ne(s.CULL_FACE):he(s.CULL_FACE);let G=L.side===Dt;re&&(G=!G),qe(G),L.blending===ds&&L.transparent===!1?k($n):k(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);const Q=L.stencilWrite;a.setTest(Q),Q&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ht(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?he(s.SAMPLE_ALPHA_TO_COVERAGE):Ne(s.SAMPLE_ALPHA_TO_COVERAGE)}function qe(L){S!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),S=L)}function Ie(L){L!==id?(he(s.CULL_FACE),L!==P&&(L===Zl?s.cullFace(s.BACK):L===sd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ne(s.CULL_FACE),P=L}function Pe(L){L!==H&&(Y&&s.lineWidth(L),H=L)}function ht(L,re,G){L?(he(s.POLYGON_OFFSET_FILL),(O!==re||j!==G)&&(s.polygonOffset(re,G),O=re,j=G)):Ne(s.POLYGON_OFFSET_FILL)}function te(L){L?he(s.SCISSOR_TEST):Ne(s.SCISSOR_TEST)}function b(L){L===void 0&&(L=s.TEXTURE0+J-1),pe!==L&&(s.activeTexture(L),pe=L)}function x(L,re,G){G===void 0&&(pe===null?G=s.TEXTURE0+J-1:G=pe);let Q=fe[G];Q===void 0&&(Q={type:void 0,texture:void 0},fe[G]=Q),(Q.type!==L||Q.texture!==re)&&(pe!==G&&(s.activeTexture(G),pe=G),s.bindTexture(L,re||Se[L]),Q.type=L,Q.texture=re)}function F(){const L=fe[pe];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function X(){try{s.compressedTexImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{s.compressedTexImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function V(){try{s.texSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function me(){try{s.texSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ne(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ce(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ke(){try{s.texStorage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{s.texStorage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ge(){try{s.texImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xe(){try{s.texImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function be(L){et.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),et.copy(L))}function ie(L){$.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),$.copy(L))}function Ue(L,re){let G=c.get(re);G===void 0&&(G=new WeakMap,c.set(re,G));let Q=G.get(L);Q===void 0&&(Q=s.getUniformBlockIndex(re,L.name),G.set(L,Q))}function De(L,re){const Q=c.get(re).get(L);l.get(re)!==Q&&(s.uniformBlockBinding(re,Q,L.__bindingPointIndex),l.set(re,Q))}function Be(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},pe=null,fe={},u={},d=new WeakMap,f=[],g=null,_=!1,p=null,m=null,y=null,M=null,v=null,U=null,E=null,R=new Me(0,0,0),C=0,A=!1,S=null,P=null,H=null,O=null,j=null,et.set(0,0,s.canvas.width,s.canvas.height),$.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:Ne,bindFramebuffer:ae,drawBuffers:Le,useProgram:dt,setBlending:k,setMaterial:we,setFlipSided:qe,setCullFace:Ie,setLineWidth:Pe,setPolygonOffset:ht,setScissorTest:te,activeTexture:b,bindTexture:x,unbindTexture:F,compressedTexImage2D:X,compressedTexImage3D:q,texImage2D:ge,texImage3D:xe,updateUBOMapping:Ue,uniformBlockBinding:De,texStorage2D:ke,texStorage3D:Z,texSubImage2D:V,texSubImage3D:me,compressedTexSubImage2D:ne,compressedTexSubImage3D:ce,scissor:be,viewport:ie,reset:Be}}function jc(s,e,t,n){const i=n_(n);switch(t){case Wh:return s*e;case Yh:return s*e;case qh:return s*e*2;case _l:return s*e/i.components*i.byteLength;case vl:return s*e/i.components*i.byteLength;case jh:return s*e*2/i.components*i.byteLength;case xl:return s*e*2/i.components*i.byteLength;case Xh:return s*e*3/i.components*i.byteLength;case $t:return s*e*4/i.components*i.byteLength;case yl:return s*e*4/i.components*i.byteLength;case Jr:case Qr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case eo:case to:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ta:case Ra:return Math.max(s,16)*Math.max(e,8)/4;case Aa:case Ea:return Math.max(s,8)*Math.max(e,8)/2;case Ca:case La:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ia:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Da:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Na:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ka:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Fa:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ba:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case za:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ha:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Va:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ga:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Wa:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Xa:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case no:case Ya:case qa:return Math.ceil(s/4)*Math.ceil(e/4)*16;case $h:case ja:return Math.ceil(s/4)*Math.ceil(e/4)*8;case $a:case Ka:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function n_(s){switch(s){case ei:case Hh:return{byteLength:1,components:1};case ir:case Vh:case Kn:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case Ii:case pl:case gn:return{byteLength:4,components:1};case Gh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function i_(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,x){return f?new OffscreenCanvas(b,x):or("canvas")}function _(b,x,F){let X=1;const q=te(b);if((q.width>F||q.height>F)&&(X=F/Math.max(q.width,q.height)),X<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const V=Math.floor(X*q.width),me=Math.floor(X*q.height);u===void 0&&(u=g(V,me));const ne=x?g(V,me):u;return ne.width=V,ne.height=me,ne.getContext("2d").drawImage(b,0,0,V,me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+V+"x"+me+")."),ne}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),b;return b}function p(b){return b.generateMipmaps}function m(b){s.generateMipmap(b)}function y(b){return b.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?s.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(b,x,F,X,q=!1){if(b!==null){if(s[b]!==void 0)return s[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let V=x;if(x===s.RED&&(F===s.FLOAT&&(V=s.R32F),F===s.HALF_FLOAT&&(V=s.R16F),F===s.UNSIGNED_BYTE&&(V=s.R8)),x===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(V=s.R8UI),F===s.UNSIGNED_SHORT&&(V=s.R16UI),F===s.UNSIGNED_INT&&(V=s.R32UI),F===s.BYTE&&(V=s.R8I),F===s.SHORT&&(V=s.R16I),F===s.INT&&(V=s.R32I)),x===s.RG&&(F===s.FLOAT&&(V=s.RG32F),F===s.HALF_FLOAT&&(V=s.RG16F),F===s.UNSIGNED_BYTE&&(V=s.RG8)),x===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(V=s.RG8UI),F===s.UNSIGNED_SHORT&&(V=s.RG16UI),F===s.UNSIGNED_INT&&(V=s.RG32UI),F===s.BYTE&&(V=s.RG8I),F===s.SHORT&&(V=s.RG16I),F===s.INT&&(V=s.RG32I)),x===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(V=s.RGB8UI),F===s.UNSIGNED_SHORT&&(V=s.RGB16UI),F===s.UNSIGNED_INT&&(V=s.RGB32UI),F===s.BYTE&&(V=s.RGB8I),F===s.SHORT&&(V=s.RGB16I),F===s.INT&&(V=s.RGB32I)),x===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(V=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(V=s.RGBA16UI),F===s.UNSIGNED_INT&&(V=s.RGBA32UI),F===s.BYTE&&(V=s.RGBA8I),F===s.SHORT&&(V=s.RGBA16I),F===s.INT&&(V=s.RGBA32I)),x===s.RGB&&F===s.UNSIGNED_INT_5_9_9_9_REV&&(V=s.RGB9_E5),x===s.RGBA){const me=q?vo:Ke.getTransfer(X);F===s.FLOAT&&(V=s.RGBA32F),F===s.HALF_FLOAT&&(V=s.RGBA16F),F===s.UNSIGNED_BYTE&&(V=me===lt?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(V=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(V=s.RGB5_A1)}return(V===s.R16F||V===s.R32F||V===s.RG16F||V===s.RG32F||V===s.RGBA16F||V===s.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function v(b,x){let F;return b?x===null||x===Ii||x===xs?F=s.DEPTH24_STENCIL8:x===gn?F=s.DEPTH32F_STENCIL8:x===ir&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Ii||x===xs?F=s.DEPTH_COMPONENT24:x===gn?F=s.DEPTH_COMPONENT32F:x===ir&&(F=s.DEPTH_COMPONENT16),F}function U(b,x){return p(b)===!0||b.isFramebufferTexture&&b.minFilter!==Ot&&b.minFilter!==jt?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function E(b){const x=b.target;x.removeEventListener("dispose",E),C(x),x.isVideoTexture&&h.delete(x)}function R(b){const x=b.target;x.removeEventListener("dispose",R),S(x)}function C(b){const x=n.get(b);if(x.__webglInit===void 0)return;const F=b.source,X=d.get(F);if(X){const q=X[x.__cacheKey];q.usedTimes--,q.usedTimes===0&&A(b),Object.keys(X).length===0&&d.delete(F)}n.remove(b)}function A(b){const x=n.get(b);s.deleteTexture(x.__webglTexture);const F=b.source,X=d.get(F);delete X[x.__cacheKey],o.memory.textures--}function S(b){const x=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(x.__webglFramebuffer[X]))for(let q=0;q<x.__webglFramebuffer[X].length;q++)s.deleteFramebuffer(x.__webglFramebuffer[X][q]);else s.deleteFramebuffer(x.__webglFramebuffer[X]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[X])}else{if(Array.isArray(x.__webglFramebuffer))for(let X=0;X<x.__webglFramebuffer.length;X++)s.deleteFramebuffer(x.__webglFramebuffer[X]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let X=0;X<x.__webglColorRenderbuffer.length;X++)x.__webglColorRenderbuffer[X]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[X]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const F=b.textures;for(let X=0,q=F.length;X<q;X++){const V=n.get(F[X]);V.__webglTexture&&(s.deleteTexture(V.__webglTexture),o.memory.textures--),n.remove(F[X])}n.remove(b)}let P=0;function H(){P=0}function O(){const b=P;return b>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+i.maxTextures),P+=1,b}function j(b){const x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function J(b,x){const F=n.get(b);if(b.isVideoTexture&&Pe(b),b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){const X=b.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(F,b,x);return}}t.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+x)}function Y(b,x){const F=n.get(b);if(b.version>0&&F.__version!==b.version){$(F,b,x);return}t.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+x)}function ee(b,x){const F=n.get(b);if(b.version>0&&F.__version!==b.version){$(F,b,x);return}t.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+x)}function W(b,x){const F=n.get(b);if(b.version>0&&F.__version!==b.version){K(F,b,x);return}t.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+x)}const pe={[Pi]:s.REPEAT,[fi]:s.CLAMP_TO_EDGE,[oo]:s.MIRRORED_REPEAT},fe={[Ot]:s.NEAREST,[zh]:s.NEAREST_MIPMAP_NEAREST,[qs]:s.NEAREST_MIPMAP_LINEAR,[jt]:s.LINEAR,[Zr]:s.LINEAR_MIPMAP_NEAREST,[qn]:s.LINEAR_MIPMAP_LINEAR},Re={[Ud]:s.NEVER,[Bd]:s.ALWAYS,[Dd]:s.LESS,[Qh]:s.LEQUAL,[Nd]:s.EQUAL,[Od]:s.GEQUAL,[kd]:s.GREATER,[Fd]:s.NOTEQUAL};function He(b,x){if(x.type===gn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===jt||x.magFilter===Zr||x.magFilter===qs||x.magFilter===qn||x.minFilter===jt||x.minFilter===Zr||x.minFilter===qs||x.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(b,s.TEXTURE_WRAP_S,pe[x.wrapS]),s.texParameteri(b,s.TEXTURE_WRAP_T,pe[x.wrapT]),(b===s.TEXTURE_3D||b===s.TEXTURE_2D_ARRAY)&&s.texParameteri(b,s.TEXTURE_WRAP_R,pe[x.wrapR]),s.texParameteri(b,s.TEXTURE_MAG_FILTER,fe[x.magFilter]),s.texParameteri(b,s.TEXTURE_MIN_FILTER,fe[x.minFilter]),x.compareFunction&&(s.texParameteri(b,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(b,s.TEXTURE_COMPARE_FUNC,Re[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ot||x.minFilter!==qs&&x.minFilter!==qn||x.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");s.texParameterf(b,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function et(b,x){let F=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",E));const X=x.source;let q=d.get(X);q===void 0&&(q={},d.set(X,q));const V=j(x);if(V!==b.__cacheKey){q[V]===void 0&&(q[V]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,F=!0),q[V].usedTimes++;const me=q[b.__cacheKey];me!==void 0&&(q[b.__cacheKey].usedTimes--,me.usedTimes===0&&A(x)),b.__cacheKey=V,b.__webglTexture=q[V].texture}return F}function $(b,x,F){let X=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(X=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(X=s.TEXTURE_3D);const q=et(b,x),V=x.source;t.bindTexture(X,b.__webglTexture,s.TEXTURE0+F);const me=n.get(V);if(V.version!==me.__version||q===!0){t.activeTexture(s.TEXTURE0+F);const ne=Ke.getPrimaries(Ke.workingColorSpace),ce=x.colorSpace===di?null:Ke.getPrimaries(x.colorSpace),ke=x.colorSpace===di||ne===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let Z=_(x.image,!1,i.maxTextureSize);Z=ht(x,Z);const ge=r.convert(x.format,x.colorSpace),xe=r.convert(x.type);let be=M(x.internalFormat,ge,xe,x.colorSpace,x.isVideoTexture);He(X,x);let ie;const Ue=x.mipmaps,De=x.isVideoTexture!==!0,Be=me.__version===void 0||q===!0,L=V.dataReady,re=U(x,Z);if(x.isDepthTexture)be=v(x.format===ys,x.type),Be&&(De?t.texStorage2D(s.TEXTURE_2D,1,be,Z.width,Z.height):t.texImage2D(s.TEXTURE_2D,0,be,Z.width,Z.height,0,ge,xe,null));else if(x.isDataTexture)if(Ue.length>0){De&&Be&&t.texStorage2D(s.TEXTURE_2D,re,be,Ue[0].width,Ue[0].height);for(let G=0,Q=Ue.length;G<Q;G++)ie=Ue[G],De?L&&t.texSubImage2D(s.TEXTURE_2D,G,0,0,ie.width,ie.height,ge,xe,ie.data):t.texImage2D(s.TEXTURE_2D,G,be,ie.width,ie.height,0,ge,xe,ie.data);x.generateMipmaps=!1}else De?(Be&&t.texStorage2D(s.TEXTURE_2D,re,be,Z.width,Z.height),L&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Z.width,Z.height,ge,xe,Z.data)):t.texImage2D(s.TEXTURE_2D,0,be,Z.width,Z.height,0,ge,xe,Z.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){De&&Be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,re,be,Ue[0].width,Ue[0].height,Z.depth);for(let G=0,Q=Ue.length;G<Q;G++)if(ie=Ue[G],x.format!==$t)if(ge!==null)if(De){if(L)if(x.layerUpdates.size>0){const ye=jc(ie.width,ie.height,x.format,x.type);for(const _e of x.layerUpdates){const Ge=ie.data.subarray(_e*ye/ie.data.BYTES_PER_ELEMENT,(_e+1)*ye/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,_e,ie.width,ie.height,1,ge,Ge)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,0,ie.width,ie.height,Z.depth,ge,ie.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,G,be,ie.width,ie.height,Z.depth,0,ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?L&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,0,ie.width,ie.height,Z.depth,ge,xe,ie.data):t.texImage3D(s.TEXTURE_2D_ARRAY,G,be,ie.width,ie.height,Z.depth,0,ge,xe,ie.data)}else{De&&Be&&t.texStorage2D(s.TEXTURE_2D,re,be,Ue[0].width,Ue[0].height);for(let G=0,Q=Ue.length;G<Q;G++)ie=Ue[G],x.format!==$t?ge!==null?De?L&&t.compressedTexSubImage2D(s.TEXTURE_2D,G,0,0,ie.width,ie.height,ge,ie.data):t.compressedTexImage2D(s.TEXTURE_2D,G,be,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?L&&t.texSubImage2D(s.TEXTURE_2D,G,0,0,ie.width,ie.height,ge,xe,ie.data):t.texImage2D(s.TEXTURE_2D,G,be,ie.width,ie.height,0,ge,xe,ie.data)}else if(x.isDataArrayTexture)if(De){if(Be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,re,be,Z.width,Z.height,Z.depth),L)if(x.layerUpdates.size>0){const G=jc(Z.width,Z.height,x.format,x.type);for(const Q of x.layerUpdates){const ye=Z.data.subarray(Q*G/Z.data.BYTES_PER_ELEMENT,(Q+1)*G/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,Z.width,Z.height,1,ge,xe,ye)}x.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ge,xe,Z.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,be,Z.width,Z.height,Z.depth,0,ge,xe,Z.data);else if(x.isData3DTexture)De?(Be&&t.texStorage3D(s.TEXTURE_3D,re,be,Z.width,Z.height,Z.depth),L&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ge,xe,Z.data)):t.texImage3D(s.TEXTURE_3D,0,be,Z.width,Z.height,Z.depth,0,ge,xe,Z.data);else if(x.isFramebufferTexture){if(Be)if(De)t.texStorage2D(s.TEXTURE_2D,re,be,Z.width,Z.height);else{let G=Z.width,Q=Z.height;for(let ye=0;ye<re;ye++)t.texImage2D(s.TEXTURE_2D,ye,be,G,Q,0,ge,xe,null),G>>=1,Q>>=1}}else if(Ue.length>0){if(De&&Be){const G=te(Ue[0]);t.texStorage2D(s.TEXTURE_2D,re,be,G.width,G.height)}for(let G=0,Q=Ue.length;G<Q;G++)ie=Ue[G],De?L&&t.texSubImage2D(s.TEXTURE_2D,G,0,0,ge,xe,ie):t.texImage2D(s.TEXTURE_2D,G,be,ge,xe,ie);x.generateMipmaps=!1}else if(De){if(Be){const G=te(Z);t.texStorage2D(s.TEXTURE_2D,re,be,G.width,G.height)}L&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ge,xe,Z)}else t.texImage2D(s.TEXTURE_2D,0,be,ge,xe,Z);p(x)&&m(X),me.__version=V.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function K(b,x,F){if(x.image.length!==6)return;const X=et(b,x),q=x.source;t.bindTexture(s.TEXTURE_CUBE_MAP,b.__webglTexture,s.TEXTURE0+F);const V=n.get(q);if(q.version!==V.__version||X===!0){t.activeTexture(s.TEXTURE0+F);const me=Ke.getPrimaries(Ke.workingColorSpace),ne=x.colorSpace===di?null:Ke.getPrimaries(x.colorSpace),ce=x.colorSpace===di||me===ne?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);const ke=x.isCompressedTexture||x.image[0].isCompressedTexture,Z=x.image[0]&&x.image[0].isDataTexture,ge=[];for(let Q=0;Q<6;Q++)!ke&&!Z?ge[Q]=_(x.image[Q],!0,i.maxCubemapSize):ge[Q]=Z?x.image[Q].image:x.image[Q],ge[Q]=ht(x,ge[Q]);const xe=ge[0],be=r.convert(x.format,x.colorSpace),ie=r.convert(x.type),Ue=M(x.internalFormat,be,ie,x.colorSpace),De=x.isVideoTexture!==!0,Be=V.__version===void 0||X===!0,L=q.dataReady;let re=U(x,xe);He(s.TEXTURE_CUBE_MAP,x);let G;if(ke){De&&Be&&t.texStorage2D(s.TEXTURE_CUBE_MAP,re,Ue,xe.width,xe.height);for(let Q=0;Q<6;Q++){G=ge[Q].mipmaps;for(let ye=0;ye<G.length;ye++){const _e=G[ye];x.format!==$t?be!==null?De?L&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,0,0,_e.width,_e.height,be,_e.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,Ue,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?L&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,0,0,_e.width,_e.height,be,ie,_e.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,Ue,_e.width,_e.height,0,be,ie,_e.data)}}}else{if(G=x.mipmaps,De&&Be){G.length>0&&re++;const Q=te(ge[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,re,Ue,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(Z){De?L&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ge[Q].width,ge[Q].height,be,ie,ge[Q].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ue,ge[Q].width,ge[Q].height,0,be,ie,ge[Q].data);for(let ye=0;ye<G.length;ye++){const Ge=G[ye].image[Q].image;De?L&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,0,0,Ge.width,Ge.height,be,ie,Ge.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,Ue,Ge.width,Ge.height,0,be,ie,Ge.data)}}else{De?L&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,be,ie,ge[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ue,be,ie,ge[Q]);for(let ye=0;ye<G.length;ye++){const _e=G[ye];De?L&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,0,0,be,ie,_e.image[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,Ue,be,ie,_e.image[Q])}}}p(x)&&m(s.TEXTURE_CUBE_MAP),V.__version=q.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function Se(b,x,F,X,q,V){const me=r.convert(F.format,F.colorSpace),ne=r.convert(F.type),ce=M(F.internalFormat,me,ne,F.colorSpace),ke=n.get(x),Z=n.get(F);if(Z.__renderTarget=x,!ke.__hasExternalTextures){const ge=Math.max(1,x.width>>V),xe=Math.max(1,x.height>>V);q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?t.texImage3D(q,V,ce,ge,xe,x.depth,0,me,ne,null):t.texImage2D(q,V,ce,ge,xe,0,me,ne,null)}t.bindFramebuffer(s.FRAMEBUFFER,b),Ie(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,X,q,Z.__webglTexture,0,qe(x)):(q===s.TEXTURE_2D||q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,X,q,Z.__webglTexture,V),t.bindFramebuffer(s.FRAMEBUFFER,null)}function he(b,x,F){if(s.bindRenderbuffer(s.RENDERBUFFER,b),x.depthBuffer){const X=x.depthTexture,q=X&&X.isDepthTexture?X.type:null,V=v(x.stencilBuffer,q),me=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=qe(x);Ie(x)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ne,V,x.width,x.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,ne,V,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,V,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,b)}else{const X=x.textures;for(let q=0;q<X.length;q++){const V=X[q],me=r.convert(V.format,V.colorSpace),ne=r.convert(V.type),ce=M(V.internalFormat,me,ne,V.colorSpace),ke=qe(x);F&&Ie(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ke,ce,x.width,x.height):Ie(x)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ke,ce,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,ce,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ne(b,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=n.get(x.depthTexture);X.__renderTarget=x,(!X.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),J(x.depthTexture,0);const q=X.__webglTexture,V=qe(x);if(x.depthTexture.format===fs)Ie(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,q,0,V):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,q,0);else if(x.depthTexture.format===ys)Ie(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,q,0,V):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function ae(b){const x=n.get(b),F=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){const X=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),X){const q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,X.removeEventListener("dispose",q)};X.addEventListener("dispose",q),x.__depthDisposeCallback=q}x.__boundDepthTexture=X}if(b.depthTexture&&!x.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Ne(x.__webglFramebuffer,b)}else if(F){x.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[X]),x.__webglDepthbuffer[X]===void 0)x.__webglDepthbuffer[X]=s.createRenderbuffer(),he(x.__webglDepthbuffer[X],b,!1);else{const q=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,V=x.__webglDepthbuffer[X];s.bindRenderbuffer(s.RENDERBUFFER,V),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,V)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),he(x.__webglDepthbuffer,b,!1);else{const X=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,X,s.RENDERBUFFER,q)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Le(b,x,F){const X=n.get(b);x!==void 0&&Se(X.__webglFramebuffer,b,b.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&ae(b)}function dt(b){const x=b.texture,F=n.get(b),X=n.get(x);b.addEventListener("dispose",R);const q=b.textures,V=b.isWebGLCubeRenderTarget===!0,me=q.length>1;if(me||(X.__webglTexture===void 0&&(X.__webglTexture=s.createTexture()),X.__version=x.version,o.memory.textures++),V){F.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer[ne]=[];for(let ce=0;ce<x.mipmaps.length;ce++)F.__webglFramebuffer[ne][ce]=s.createFramebuffer()}else F.__webglFramebuffer[ne]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer=[];for(let ne=0;ne<x.mipmaps.length;ne++)F.__webglFramebuffer[ne]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(me)for(let ne=0,ce=q.length;ne<ce;ne++){const ke=n.get(q[ne]);ke.__webglTexture===void 0&&(ke.__webglTexture=s.createTexture(),o.memory.textures++)}if(b.samples>0&&Ie(b)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ne=0;ne<q.length;ne++){const ce=q[ne];F.__webglColorRenderbuffer[ne]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[ne]);const ke=r.convert(ce.format,ce.colorSpace),Z=r.convert(ce.type),ge=M(ce.internalFormat,ke,Z,ce.colorSpace,b.isXRRenderTarget===!0),xe=qe(b);s.renderbufferStorageMultisample(s.RENDERBUFFER,xe,ge,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ne,s.RENDERBUFFER,F.__webglColorRenderbuffer[ne])}s.bindRenderbuffer(s.RENDERBUFFER,null),b.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),he(F.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(V){t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture),He(s.TEXTURE_CUBE_MAP,x);for(let ne=0;ne<6;ne++)if(x.mipmaps&&x.mipmaps.length>0)for(let ce=0;ce<x.mipmaps.length;ce++)Se(F.__webglFramebuffer[ne][ce],b,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ce);else Se(F.__webglFramebuffer[ne],b,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);p(x)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(me){for(let ne=0,ce=q.length;ne<ce;ne++){const ke=q[ne],Z=n.get(ke);t.bindTexture(s.TEXTURE_2D,Z.__webglTexture),He(s.TEXTURE_2D,ke),Se(F.__webglFramebuffer,b,ke,s.COLOR_ATTACHMENT0+ne,s.TEXTURE_2D,0),p(ke)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let ne=s.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ne=b.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ne,X.__webglTexture),He(ne,x),x.mipmaps&&x.mipmaps.length>0)for(let ce=0;ce<x.mipmaps.length;ce++)Se(F.__webglFramebuffer[ce],b,x,s.COLOR_ATTACHMENT0,ne,ce);else Se(F.__webglFramebuffer,b,x,s.COLOR_ATTACHMENT0,ne,0);p(x)&&m(ne),t.unbindTexture()}b.depthBuffer&&ae(b)}function Ze(b){const x=b.textures;for(let F=0,X=x.length;F<X;F++){const q=x[F];if(p(q)){const V=y(b),me=n.get(q).__webglTexture;t.bindTexture(V,me),m(V),t.unbindTexture()}}}const Je=[],k=[];function we(b){if(b.samples>0){if(Ie(b)===!1){const x=b.textures,F=b.width,X=b.height;let q=s.COLOR_BUFFER_BIT;const V=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=n.get(b),ne=x.length>1;if(ne)for(let ce=0;ce<x.length;ce++)t.bindFramebuffer(s.FRAMEBUFFER,me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let ce=0;ce<x.length;ce++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(q|=s.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(q|=s.STENCIL_BUFFER_BIT)),ne){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,me.__webglColorRenderbuffer[ce]);const ke=n.get(x[ce]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ke,0)}s.blitFramebuffer(0,0,F,X,0,0,F,X,q,s.NEAREST),l===!0&&(Je.length=0,k.length=0,Je.push(s.COLOR_ATTACHMENT0+ce),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Je.push(V),k.push(V),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,k)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Je))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ne)for(let ce=0;ce<x.length;ce++){t.bindFramebuffer(s.FRAMEBUFFER,me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,me.__webglColorRenderbuffer[ce]);const ke=n.get(x[ce]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,ke,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){const x=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function qe(b){return Math.min(i.maxSamples,b.samples)}function Ie(b){const x=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Pe(b){const x=o.render.frame;h.get(b)!==x&&(h.set(b,x),b.update())}function ht(b,x){const F=b.colorSpace,X=b.format,q=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||F!==Ht&&F!==di&&(Ke.getTransfer(F)===lt?(X!==$t||q!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),x}function te(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=H,this.setTexture2D=J,this.setTexture2DArray=Y,this.setTexture3D=ee,this.setTextureCube=W,this.rebindTextures=Le,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=Ze,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Ie}function s_(s,e){function t(n,i=di){let r;const o=Ke.getTransfer(i);if(n===ei)return s.UNSIGNED_BYTE;if(n===ml)return s.UNSIGNED_SHORT_4_4_4_4;if(n===gl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Gh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Hh)return s.BYTE;if(n===Vh)return s.SHORT;if(n===ir)return s.UNSIGNED_SHORT;if(n===pl)return s.INT;if(n===Ii)return s.UNSIGNED_INT;if(n===gn)return s.FLOAT;if(n===Kn)return s.HALF_FLOAT;if(n===Wh)return s.ALPHA;if(n===Xh)return s.RGB;if(n===$t)return s.RGBA;if(n===Yh)return s.LUMINANCE;if(n===qh)return s.LUMINANCE_ALPHA;if(n===fs)return s.DEPTH_COMPONENT;if(n===ys)return s.DEPTH_STENCIL;if(n===_l)return s.RED;if(n===vl)return s.RED_INTEGER;if(n===jh)return s.RG;if(n===xl)return s.RG_INTEGER;if(n===yl)return s.RGBA_INTEGER;if(n===Jr||n===Qr||n===eo||n===to)if(o===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===to)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Aa||n===Ta||n===Ea||n===Ra)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ta)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ea)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ca||n===La||n===Pa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ca||n===La)return o===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pa)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ia||n===Ua||n===Da||n===Na||n===ka||n===Fa||n===Oa||n===Ba||n===za||n===Ha||n===Va||n===Ga||n===Wa||n===Xa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ia)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ua)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Da)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Na)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ka)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fa)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oa)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ba)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===za)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ha)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Va)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ga)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wa)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xa)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===no||n===Ya||n===qa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===no)return o===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ya)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$h||n===ja||n===$a||n===Ka)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===no)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ja)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ka)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}class r_ extends It{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class xt extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const o_={type:"move"};class Qo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(o_)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const a_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l_=`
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

}`;class c_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Tt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Lt({vertexShader:a_,fragmentShader:l_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fe(new fr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class h_ extends Ni{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const _=new c_,p=t.getContextAttributes();let m=null,y=null;const M=[],v=[],U=new se;let E=null;const R=new It;R.viewport=new nt;const C=new It;C.viewport=new nt;const A=[R,C],S=new r_;let P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let K=M[$];return K===void 0&&(K=new Qo,M[$]=K),K.getTargetRaySpace()},this.getControllerGrip=function($){let K=M[$];return K===void 0&&(K=new Qo,M[$]=K),K.getGripSpace()},this.getHand=function($){let K=M[$];return K===void 0&&(K=new Qo,M[$]=K),K.getHandSpace()};function O($){const K=v.indexOf($.inputSource);if(K===-1)return;const Se=M[K];Se!==void 0&&(Se.update($.inputSource,$.frame,c||o),Se.dispatchEvent({type:$.type,data:$.inputSource}))}function j(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",j),i.removeEventListener("inputsourceschange",J);for(let $=0;$<M.length;$++){const K=v[$];K!==null&&(v[$]=null,M[$].disconnect(K))}P=null,H=null,_.reset(),e.setRenderTarget(m),f=null,d=null,u=null,i=null,y=null,et.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",j),i.addEventListener("inputsourceschange",J),p.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(U),i.renderState.layers===void 0){const K={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,K),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new _n(f.framebufferWidth,f.framebufferHeight,{format:$t,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let K=null,Se=null,he=null;p.depth&&(he=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=p.stencil?ys:fs,Se=p.stencil?xs:Ii);const Ne={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Ne),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new _n(d.textureWidth,d.textureHeight,{format:$t,type:ei,depthTexture:new hu(d.textureWidth,d.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),et.setContext(i),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function J($){for(let K=0;K<$.removed.length;K++){const Se=$.removed[K],he=v.indexOf(Se);he>=0&&(v[he]=null,M[he].disconnect(Se))}for(let K=0;K<$.added.length;K++){const Se=$.added[K];let he=v.indexOf(Se);if(he===-1){for(let ae=0;ae<M.length;ae++)if(ae>=v.length){v.push(Se),he=ae;break}else if(v[ae]===null){v[ae]=Se,he=ae;break}if(he===-1)break}const Ne=M[he];Ne&&Ne.connect(Se)}}const Y=new T,ee=new T;function W($,K,Se){Y.setFromMatrixPosition(K.matrixWorld),ee.setFromMatrixPosition(Se.matrixWorld);const he=Y.distanceTo(ee),Ne=K.projectionMatrix.elements,ae=Se.projectionMatrix.elements,Le=Ne[14]/(Ne[10]-1),dt=Ne[14]/(Ne[10]+1),Ze=(Ne[9]+1)/Ne[5],Je=(Ne[9]-1)/Ne[5],k=(Ne[8]-1)/Ne[0],we=(ae[8]+1)/ae[0],qe=Le*k,Ie=Le*we,Pe=he/(-k+we),ht=Pe*-k;if(K.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ht),$.translateZ(Pe),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ne[10]===-1)$.projectionMatrix.copy(K.projectionMatrix),$.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const te=Le+Pe,b=dt+Pe,x=qe-ht,F=Ie+(he-ht),X=Ze*dt/b*te,q=Je*dt/b*te;$.projectionMatrix.makePerspective(x,F,X,q,te,b),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function pe($,K){K===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(K.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let K=$.near,Se=$.far;_.texture!==null&&(_.depthNear>0&&(K=_.depthNear),_.depthFar>0&&(Se=_.depthFar)),S.near=C.near=R.near=K,S.far=C.far=R.far=Se,(P!==S.near||H!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,H=S.far),R.layers.mask=$.layers.mask|2,C.layers.mask=$.layers.mask|4,S.layers.mask=R.layers.mask|C.layers.mask;const he=$.parent,Ne=S.cameras;pe(S,he);for(let ae=0;ae<Ne.length;ae++)pe(Ne[ae],he);Ne.length===2?W(S,R,C):S.projectionMatrix.copy(R.projectionMatrix),fe($,S,he)};function fe($,K,Se){Se===null?$.matrix.copy(K.matrixWorld):($.matrix.copy(Se.matrixWorld),$.matrix.invert(),$.matrix.multiply(K.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(K.projectionMatrix),$.projectionMatrixInverse.copy(K.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ms*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let Re=null;function He($,K){if(h=K.getViewerPose(c||o),g=K,h!==null){const Se=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let he=!1;Se.length!==S.cameras.length&&(S.cameras.length=0,he=!0);for(let ae=0;ae<Se.length;ae++){const Le=Se[ae];let dt=null;if(f!==null)dt=f.getViewport(Le);else{const Je=u.getViewSubImage(d,Le);dt=Je.viewport,ae===0&&(e.setRenderTargetTextures(y,Je.colorTexture,d.ignoreDepthValues?void 0:Je.depthStencilTexture),e.setRenderTarget(y))}let Ze=A[ae];Ze===void 0&&(Ze=new It,Ze.layers.enable(ae),Ze.viewport=new nt,A[ae]=Ze),Ze.matrix.fromArray(Le.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(Le.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(dt.x,dt.y,dt.width,dt.height),ae===0&&(S.matrix.copy(Ze.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),he===!0&&S.cameras.push(Ze)}const Ne=i.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")){const ae=u.getDepthInformation(Se[0]);ae&&ae.isValid&&ae.texture&&_.init(e,ae,i.renderState)}}for(let Se=0;Se<M.length;Se++){const he=v[Se],Ne=M[Se];he!==null&&Ne!==void 0&&Ne.update(he,K,c||o)}Re&&Re($,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}const et=new cu;et.setAnimationLoop(He),this.setAnimationLoop=function($){Re=$},this.dispose=function(){}}}const bi=new yn,u_=new Ve;function d_(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,ou(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,y,M,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,y,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Dt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Dt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=e.get(m),M=y.envMap,v=y.envMapRotation;M&&(p.envMap.value=M,bi.copy(v),bi.x*=-1,bi.y*=-1,bi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),p.envMapRotation.value.setFromMatrix4(u_.makeRotationFromEuler(bi)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=M*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Dt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function f_(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,M){const v=M.program;n.uniformBlockBinding(y,v)}function c(y,M){let v=i[y.id];v===void 0&&(g(y),v=h(y),i[y.id]=v,y.addEventListener("dispose",p));const U=M.program;n.updateUBOMapping(y,U);const E=e.render.frame;r[y.id]!==E&&(d(y),r[y.id]=E)}function h(y){const M=u();y.__bindingPointIndex=M;const v=s.createBuffer(),U=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,U,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const M=i[y.id],v=y.uniforms,U=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let E=0,R=v.length;E<R;E++){const C=Array.isArray(v[E])?v[E]:[v[E]];for(let A=0,S=C.length;A<S;A++){const P=C[A];if(f(P,E,A,U)===!0){const H=P.__offset,O=Array.isArray(P.value)?P.value:[P.value];let j=0;for(let J=0;J<O.length;J++){const Y=O[J],ee=_(Y);typeof Y=="number"||typeof Y=="boolean"?(P.__data[0]=Y,s.bufferSubData(s.UNIFORM_BUFFER,H+j,P.__data)):Y.isMatrix3?(P.__data[0]=Y.elements[0],P.__data[1]=Y.elements[1],P.__data[2]=Y.elements[2],P.__data[3]=0,P.__data[4]=Y.elements[3],P.__data[5]=Y.elements[4],P.__data[6]=Y.elements[5],P.__data[7]=0,P.__data[8]=Y.elements[6],P.__data[9]=Y.elements[7],P.__data[10]=Y.elements[8],P.__data[11]=0):(Y.toArray(P.__data,j),j+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,M,v,U){const E=y.value,R=M+"_"+v;if(U[R]===void 0)return typeof E=="number"||typeof E=="boolean"?U[R]=E:U[R]=E.clone(),!0;{const C=U[R];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return U[R]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(y){const M=y.uniforms;let v=0;const U=16;for(let R=0,C=M.length;R<C;R++){const A=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,P=A.length;S<P;S++){const H=A[S],O=Array.isArray(H.value)?H.value:[H.value];for(let j=0,J=O.length;j<J;j++){const Y=O[j],ee=_(Y),W=v%U,pe=W%ee.boundary,fe=W+pe;v+=pe,fe!==0&&U-fe<ee.storage&&(v+=U-fe),H.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=v,v+=ee.storage}}}const E=v%U;return E>0&&(v+=U-E),y.__size=v,y.__cache={},this}function _(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function p(y){const M=y.target;M.removeEventListener("dispose",p);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(const y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:l,update:c,dispose:m}}class p_{constructor(e={}){const{canvas:t=nf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,m=null;const y=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mt,this.toneMapping=mi,this.toneMappingExposure=1;const v=this;let U=!1,E=0,R=0,C=null,A=-1,S=null;const P=new nt,H=new nt;let O=null;const j=new Me(0);let J=0,Y=t.width,ee=t.height,W=1,pe=null,fe=null;const Re=new nt(0,0,Y,ee),He=new nt(0,0,Y,ee);let et=!1;const $=new wl;let K=!1,Se=!1;const he=new Ve,Ne=new Ve,ae=new T,Le=new nt,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ze=!1;function Je(){return C===null?W:1}let k=n;function we(w,D){return t.getContext(w,D)}try{const w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${dl}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",_e,!1),k===null){const D="webgl2";if(k=we(D,w),k===null)throw we(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let qe,Ie,Pe,ht,te,b,x,F,X,q,V,me,ne,ce,ke,Z,ge,xe,be,ie,Ue,De,Be,L;function re(){qe=new x0(k),qe.init(),De=new s_(k,qe),Ie=new f0(k,qe,e,De),Pe=new t_(k,qe),Ie.reverseDepthBuffer&&d&&Pe.buffers.depth.setReversed(!0),ht=new b0(k),te=new zg,b=new i_(k,qe,Pe,te,Ie,De,ht),x=new m0(v),F=new v0(v),X=new Cf(k),Be=new u0(k,X),q=new y0(k,X,ht,Be),V=new w0(k,q,X,ht),be=new S0(k,Ie,b),Z=new p0(te),me=new Bg(v,x,F,qe,Ie,Be,Z),ne=new d_(v,te),ce=new Vg,ke=new jg(qe),xe=new h0(v,x,F,Pe,V,f,l),ge=new Qg(v,V,Ie),L=new f_(k,ht,Ie,Pe),ie=new d0(k,qe,ht),Ue=new M0(k,qe,ht),ht.programs=me.programs,v.capabilities=Ie,v.extensions=qe,v.properties=te,v.renderLists=ce,v.shadowMap=ge,v.state=Pe,v.info=ht}re();const G=new h_(v,k);this.xr=G,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const w=qe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=qe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(Y,ee,!1))},this.getSize=function(w){return w.set(Y,ee)},this.setSize=function(w,D,B=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=w,ee=D,t.width=Math.floor(w*W),t.height=Math.floor(D*W),B===!0&&(t.style.width=w+"px",t.style.height=D+"px"),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(Y*W,ee*W).floor()},this.setDrawingBufferSize=function(w,D,B){Y=w,ee=D,W=B,t.width=Math.floor(w*B),t.height=Math.floor(D*B),this.setViewport(0,0,w,D)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(Re)},this.setViewport=function(w,D,B,z){w.isVector4?Re.set(w.x,w.y,w.z,w.w):Re.set(w,D,B,z),Pe.viewport(P.copy(Re).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(He)},this.setScissor=function(w,D,B,z){w.isVector4?He.set(w.x,w.y,w.z,w.w):He.set(w,D,B,z),Pe.scissor(H.copy(He).multiplyScalar(W).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(w){Pe.setScissorTest(et=w)},this.setOpaqueSort=function(w){pe=w},this.setTransparentSort=function(w){fe=w},this.getClearColor=function(w){return w.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor.apply(xe,arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha.apply(xe,arguments)},this.clear=function(w=!0,D=!0,B=!0){let z=0;if(w){let N=!1;if(C!==null){const oe=C.texture.format;N=oe===yl||oe===xl||oe===vl}if(N){const oe=C.texture.type,ve=oe===ei||oe===Ii||oe===ir||oe===xs||oe===ml||oe===gl,Ae=xe.getClearColor(),Te=xe.getClearAlpha(),ze=Ae.r,We=Ae.g,Ee=Ae.b;ve?(g[0]=ze,g[1]=We,g[2]=Ee,g[3]=Te,k.clearBufferuiv(k.COLOR,0,g)):(_[0]=ze,_[1]=We,_[2]=Ee,_[3]=Te,k.clearBufferiv(k.COLOR,0,_))}else z|=k.COLOR_BUFFER_BIT}D&&(z|=k.DEPTH_BUFFER_BIT),B&&(z|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),ce.dispose(),ke.dispose(),te.dispose(),x.dispose(),F.dispose(),V.dispose(),Be.dispose(),L.dispose(),me.dispose(),G.dispose(),G.removeEventListener("sessionstart",Gl),G.removeEventListener("sessionend",Wl),gi.stop()};function Q(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const w=ht.autoReset,D=ge.enabled,B=ge.autoUpdate,z=ge.needsUpdate,N=ge.type;re(),ht.autoReset=w,ge.enabled=D,ge.autoUpdate=B,ge.needsUpdate=z,ge.type=N}function _e(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ge(w){const D=w.target;D.removeEventListener("dispose",Ge),vt(D)}function vt(w){Nt(w),te.remove(w)}function Nt(w){const D=te.get(w).programs;D!==void 0&&(D.forEach(function(B){me.releaseProgram(B)}),w.isShaderMaterial&&me.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,B,z,N,oe){D===null&&(D=dt);const ve=N.isMesh&&N.matrixWorld.determinant()<0,Ae=Ju(w,D,B,z,N);Pe.setMaterial(z,ve);let Te=B.index,ze=1;if(z.wireframe===!0){if(Te=q.getWireframeAttribute(B),Te===void 0)return;ze=2}const We=B.drawRange,Ee=B.attributes.position;let tt=We.start*ze,ut=(We.start+We.count)*ze;oe!==null&&(tt=Math.max(tt,oe.start*ze),ut=Math.min(ut,(oe.start+oe.count)*ze)),Te!==null?(tt=Math.max(tt,0),ut=Math.min(ut,Te.count)):Ee!=null&&(tt=Math.max(tt,0),ut=Math.min(ut,Ee.count));const ft=ut-tt;if(ft<0||ft===1/0)return;Be.setup(N,z,Ae,B,Te);let Vt,it=ie;if(Te!==null&&(Vt=X.get(Te),it=Ue,it.setIndex(Vt)),N.isMesh)z.wireframe===!0?(Pe.setLineWidth(z.wireframeLinewidth*Je()),it.setMode(k.LINES)):it.setMode(k.TRIANGLES);else if(N.isLine){let Ce=z.linewidth;Ce===void 0&&(Ce=1),Pe.setLineWidth(Ce*Je()),N.isLineSegments?it.setMode(k.LINES):N.isLineLoop?it.setMode(k.LINE_LOOP):it.setMode(k.LINE_STRIP)}else N.isPoints?it.setMode(k.POINTS):N.isSprite&&it.setMode(k.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)it.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))it.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Ce=N._multiDrawStarts,Nn=N._multiDrawCounts,st=N._multiDrawCount,on=Te?X.get(Te).bytesPerElement:1,Fi=te.get(z).currentProgram.getUniforms();for(let Wt=0;Wt<st;Wt++)Fi.setValue(k,"_gl_DrawID",Wt),it.render(Ce[Wt]/on,Nn[Wt])}else if(N.isInstancedMesh)it.renderInstances(tt,ft,N.count);else if(B.isInstancedBufferGeometry){const Ce=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Nn=Math.min(B.instanceCount,Ce);it.renderInstances(tt,ft,Nn)}else it.render(tt,ft)};function at(w,D,B){w.transparent===!0&&w.side===Ut&&w.forceSinglePass===!1?(w.side=Dt,w.needsUpdate=!0,vr(w,D,B),w.side=Qn,w.needsUpdate=!0,vr(w,D,B),w.side=Ut):vr(w,D,B)}this.compile=function(w,D,B=null){B===null&&(B=w),m=ke.get(B),m.init(D),M.push(m),B.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),w!==B&&w.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),m.setupLights();const z=new Set;return w.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const oe=N.material;if(oe)if(Array.isArray(oe))for(let ve=0;ve<oe.length;ve++){const Ae=oe[ve];at(Ae,B,N),z.add(Ae)}else at(oe,B,N),z.add(oe)}),M.pop(),m=null,z},this.compileAsync=function(w,D,B=null){const z=this.compile(w,D,B);return new Promise(N=>{function oe(){if(z.forEach(function(ve){te.get(ve).currentProgram.isReady()&&z.delete(ve)}),z.size===0){N(w);return}setTimeout(oe,10)}qe.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let rn=null;function Dn(w){rn&&rn(w)}function Gl(){gi.stop()}function Wl(){gi.start()}const gi=new cu;gi.setAnimationLoop(Dn),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(w){rn=w,G.setAnimationLoop(w),w===null?gi.stop():gi.start()},G.addEventListener("sessionstart",Gl),G.addEventListener("sessionend",Wl),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(D),D=G.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,D,C),m=ke.get(w,M.length),m.init(D),M.push(m),Ne.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),$.setFromProjectionMatrix(Ne),Se=this.localClippingEnabled,K=Z.init(this.clippingPlanes,Se),p=ce.get(w,y.length),p.init(),y.push(p),G.enabled===!0&&G.isPresenting===!0){const oe=v.xr.getDepthSensingMesh();oe!==null&&Ao(oe,D,-1/0,v.sortObjects)}Ao(w,D,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(pe,fe),Ze=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,Ze&&xe.addToRenderList(p,w),this.info.render.frame++,K===!0&&Z.beginShadows();const B=m.state.shadowsArray;ge.render(B,w,D),K===!0&&Z.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=p.opaque,N=p.transmissive;if(m.setupLights(),D.isArrayCamera){const oe=D.cameras;if(N.length>0)for(let ve=0,Ae=oe.length;ve<Ae;ve++){const Te=oe[ve];Yl(z,N,w,Te)}Ze&&xe.render(w);for(let ve=0,Ae=oe.length;ve<Ae;ve++){const Te=oe[ve];Xl(p,w,Te,Te.viewport)}}else N.length>0&&Yl(z,N,w,D),Ze&&xe.render(w),Xl(p,w,D);C!==null&&(b.updateMultisampleRenderTarget(C),b.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(v,w,D),Be.resetDefaultState(),A=-1,S=null,M.pop(),M.length>0?(m=M[M.length-1],K===!0&&Z.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Ao(w,D,B,z){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)B=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||$.intersectsSprite(w)){z&&Le.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ne);const ve=V.update(w),Ae=w.material;Ae.visible&&p.push(w,ve,Ae,B,Le.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||$.intersectsObject(w))){const ve=V.update(w),Ae=w.material;if(z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Le.copy(w.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Le.copy(ve.boundingSphere.center)),Le.applyMatrix4(w.matrixWorld).applyMatrix4(Ne)),Array.isArray(Ae)){const Te=ve.groups;for(let ze=0,We=Te.length;ze<We;ze++){const Ee=Te[ze],tt=Ae[Ee.materialIndex];tt&&tt.visible&&p.push(w,ve,tt,B,Le.z,Ee)}}else Ae.visible&&p.push(w,ve,Ae,B,Le.z,null)}}const oe=w.children;for(let ve=0,Ae=oe.length;ve<Ae;ve++)Ao(oe[ve],D,B,z)}function Xl(w,D,B,z){const N=w.opaque,oe=w.transmissive,ve=w.transparent;m.setupLightsView(B),K===!0&&Z.setGlobalState(v.clippingPlanes,B),z&&Pe.viewport(P.copy(z)),N.length>0&&_r(N,D,B),oe.length>0&&_r(oe,D,B),ve.length>0&&_r(ve,D,B),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function Yl(w,D,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[z.id]===void 0&&(m.state.transmissionRenderTarget[z.id]=new _n(1,1,{generateMipmaps:!0,type:qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float")?Kn:ei,minFilter:qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));const oe=m.state.transmissionRenderTarget[z.id],ve=z.viewport||P;oe.setSize(ve.z,ve.w);const Ae=v.getRenderTarget();v.setRenderTarget(oe),v.getClearColor(j),J=v.getClearAlpha(),J<1&&v.setClearColor(16777215,.5),v.clear(),Ze&&xe.render(B);const Te=v.toneMapping;v.toneMapping=mi;const ze=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),m.setupLightsView(z),K===!0&&Z.setGlobalState(v.clippingPlanes,z),_r(w,B,z),b.updateMultisampleRenderTarget(oe),b.updateRenderTargetMipmap(oe),qe.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let Ee=0,tt=D.length;Ee<tt;Ee++){const ut=D[Ee],ft=ut.object,Vt=ut.geometry,it=ut.material,Ce=ut.group;if(it.side===Ut&&ft.layers.test(z.layers)){const Nn=it.side;it.side=Dt,it.needsUpdate=!0,ql(ft,B,z,Vt,it,Ce),it.side=Nn,it.needsUpdate=!0,We=!0}}We===!0&&(b.updateMultisampleRenderTarget(oe),b.updateRenderTargetMipmap(oe))}v.setRenderTarget(Ae),v.setClearColor(j,J),ze!==void 0&&(z.viewport=ze),v.toneMapping=Te}function _r(w,D,B){const z=D.isScene===!0?D.overrideMaterial:null;for(let N=0,oe=w.length;N<oe;N++){const ve=w[N],Ae=ve.object,Te=ve.geometry,ze=z===null?ve.material:z,We=ve.group;Ae.layers.test(B.layers)&&ql(Ae,D,B,Te,ze,We)}}function ql(w,D,B,z,N,oe){w.onBeforeRender(v,D,B,z,N,oe),w.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),N.onBeforeRender(v,D,B,z,w,oe),N.transparent===!0&&N.side===Ut&&N.forceSinglePass===!1?(N.side=Dt,N.needsUpdate=!0,v.renderBufferDirect(B,D,z,N,w,oe),N.side=Qn,N.needsUpdate=!0,v.renderBufferDirect(B,D,z,N,w,oe),N.side=Ut):v.renderBufferDirect(B,D,z,N,w,oe),w.onAfterRender(v,D,B,z,N,oe)}function vr(w,D,B){D.isScene!==!0&&(D=dt);const z=te.get(w),N=m.state.lights,oe=m.state.shadowsArray,ve=N.state.version,Ae=me.getParameters(w,N.state,oe,D,B),Te=me.getProgramCacheKey(Ae);let ze=z.programs;z.environment=w.isMeshStandardMaterial?D.environment:null,z.fog=D.fog,z.envMap=(w.isMeshStandardMaterial?F:x).get(w.envMap||z.environment),z.envMapRotation=z.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,ze===void 0&&(w.addEventListener("dispose",Ge),ze=new Map,z.programs=ze);let We=ze.get(Te);if(We!==void 0){if(z.currentProgram===We&&z.lightsStateVersion===ve)return $l(w,Ae),We}else Ae.uniforms=me.getUniforms(w),w.onBeforeCompile(Ae,v),We=me.acquireProgram(Ae,Te),ze.set(Te,We),z.uniforms=Ae.uniforms;const Ee=z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ee.clippingPlanes=Z.uniform),$l(w,Ae),z.needsLights=ed(w),z.lightsStateVersion=ve,z.needsLights&&(Ee.ambientLightColor.value=N.state.ambient,Ee.lightProbe.value=N.state.probe,Ee.directionalLights.value=N.state.directional,Ee.directionalLightShadows.value=N.state.directionalShadow,Ee.spotLights.value=N.state.spot,Ee.spotLightShadows.value=N.state.spotShadow,Ee.rectAreaLights.value=N.state.rectArea,Ee.ltc_1.value=N.state.rectAreaLTC1,Ee.ltc_2.value=N.state.rectAreaLTC2,Ee.pointLights.value=N.state.point,Ee.pointLightShadows.value=N.state.pointShadow,Ee.hemisphereLights.value=N.state.hemi,Ee.directionalShadowMap.value=N.state.directionalShadowMap,Ee.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ee.spotShadowMap.value=N.state.spotShadowMap,Ee.spotLightMatrix.value=N.state.spotLightMatrix,Ee.spotLightMap.value=N.state.spotLightMap,Ee.pointShadowMap.value=N.state.pointShadowMap,Ee.pointShadowMatrix.value=N.state.pointShadowMatrix),z.currentProgram=We,z.uniformsList=null,We}function jl(w){if(w.uniformsList===null){const D=w.currentProgram.getUniforms();w.uniformsList=io.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function $l(w,D){const B=te.get(w);B.outputColorSpace=D.outputColorSpace,B.batching=D.batching,B.batchingColor=D.batchingColor,B.instancing=D.instancing,B.instancingColor=D.instancingColor,B.instancingMorph=D.instancingMorph,B.skinning=D.skinning,B.morphTargets=D.morphTargets,B.morphNormals=D.morphNormals,B.morphColors=D.morphColors,B.morphTargetsCount=D.morphTargetsCount,B.numClippingPlanes=D.numClippingPlanes,B.numIntersection=D.numClipIntersection,B.vertexAlphas=D.vertexAlphas,B.vertexTangents=D.vertexTangents,B.toneMapping=D.toneMapping}function Ju(w,D,B,z,N){D.isScene!==!0&&(D=dt),b.resetTextureUnits();const oe=D.fog,ve=z.isMeshStandardMaterial?D.environment:null,Ae=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ht,Te=(z.isMeshStandardMaterial?F:x).get(z.envMap||ve),ze=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,We=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ee=!!B.morphAttributes.position,tt=!!B.morphAttributes.normal,ut=!!B.morphAttributes.color;let ft=mi;z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ft=v.toneMapping);const Vt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,it=Vt!==void 0?Vt.length:0,Ce=te.get(z),Nn=m.state.lights;if(K===!0&&(Se===!0||w!==S)){const Zt=w===S&&z.id===A;Z.setState(z,w,Zt)}let st=!1;z.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==Nn.state.version||Ce.outputColorSpace!==Ae||N.isBatchedMesh&&Ce.batching===!1||!N.isBatchedMesh&&Ce.batching===!0||N.isBatchedMesh&&Ce.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ce.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ce.instancing===!1||!N.isInstancedMesh&&Ce.instancing===!0||N.isSkinnedMesh&&Ce.skinning===!1||!N.isSkinnedMesh&&Ce.skinning===!0||N.isInstancedMesh&&Ce.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ce.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ce.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ce.instancingMorph===!1&&N.morphTexture!==null||Ce.envMap!==Te||z.fog===!0&&Ce.fog!==oe||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==Z.numPlanes||Ce.numIntersection!==Z.numIntersection)||Ce.vertexAlphas!==ze||Ce.vertexTangents!==We||Ce.morphTargets!==Ee||Ce.morphNormals!==tt||Ce.morphColors!==ut||Ce.toneMapping!==ft||Ce.morphTargetsCount!==it)&&(st=!0):(st=!0,Ce.__version=z.version);let on=Ce.currentProgram;st===!0&&(on=vr(z,D,N));let Fi=!1,Wt=!1,Ns=!1;const pt=on.getUniforms(),Mn=Ce.uniforms;if(Pe.useProgram(on.program)&&(Fi=!0,Wt=!0,Ns=!0),z.id!==A&&(A=z.id,Wt=!0),Fi||S!==w){Pe.buffers.depth.getReversed()?(he.copy(w.projectionMatrix),rf(he),of(he),pt.setValue(k,"projectionMatrix",he)):pt.setValue(k,"projectionMatrix",w.projectionMatrix),pt.setValue(k,"viewMatrix",w.matrixWorldInverse);const ni=pt.map.cameraPosition;ni!==void 0&&ni.setValue(k,ae.setFromMatrixPosition(w.matrixWorld)),Ie.logarithmicDepthBuffer&&pt.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&pt.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,Wt=!0,Ns=!0)}if(N.isSkinnedMesh){pt.setOptional(k,N,"bindMatrix"),pt.setOptional(k,N,"bindMatrixInverse");const Zt=N.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),pt.setValue(k,"boneTexture",Zt.boneTexture,b))}N.isBatchedMesh&&(pt.setOptional(k,N,"batchingTexture"),pt.setValue(k,"batchingTexture",N._matricesTexture,b),pt.setOptional(k,N,"batchingIdTexture"),pt.setValue(k,"batchingIdTexture",N._indirectTexture,b),pt.setOptional(k,N,"batchingColorTexture"),N._colorsTexture!==null&&pt.setValue(k,"batchingColorTexture",N._colorsTexture,b));const ks=B.morphAttributes;if((ks.position!==void 0||ks.normal!==void 0||ks.color!==void 0)&&be.update(N,B,on),(Wt||Ce.receiveShadow!==N.receiveShadow)&&(Ce.receiveShadow=N.receiveShadow,pt.setValue(k,"receiveShadow",N.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Mn.envMap.value=Te,Mn.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&D.environment!==null&&(Mn.envMapIntensity.value=D.environmentIntensity),Wt&&(pt.setValue(k,"toneMappingExposure",v.toneMappingExposure),Ce.needsLights&&Qu(Mn,Ns),oe&&z.fog===!0&&ne.refreshFogUniforms(Mn,oe),ne.refreshMaterialUniforms(Mn,z,W,ee,m.state.transmissionRenderTarget[w.id]),io.upload(k,jl(Ce),Mn,b)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(io.upload(k,jl(Ce),Mn,b),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&pt.setValue(k,"center",N.center),pt.setValue(k,"modelViewMatrix",N.modelViewMatrix),pt.setValue(k,"normalMatrix",N.normalMatrix),pt.setValue(k,"modelMatrix",N.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const Zt=z.uniformsGroups;for(let ni=0,ii=Zt.length;ni<ii;ni++){const Kl=Zt[ni];L.update(Kl,on),L.bind(Kl,on)}}return on}function Qu(w,D){w.ambientLightColor.needsUpdate=D,w.lightProbe.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function ed(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,D,B){te.get(w.texture).__webglTexture=D,te.get(w.depthTexture).__webglTexture=B;const z=te.get(w);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=B===void 0,z.__autoAllocateDepthBuffer||qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,D){const B=te.get(w);B.__webglFramebuffer=D,B.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,B=0){C=w,E=D,R=B;let z=!0,N=null,oe=!1,ve=!1;if(w){const Te=te.get(w);if(Te.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer(k.FRAMEBUFFER,null),z=!1;else if(Te.__webglFramebuffer===void 0)b.setupRenderTarget(w);else if(Te.__hasExternalTextures)b.rebindTextures(w,te.get(w.texture).__webglTexture,te.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ee=w.depthTexture;if(Te.__boundDepthTexture!==Ee){if(Ee!==null&&te.has(Ee)&&(w.width!==Ee.image.width||w.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(w)}}const ze=w.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(ve=!0);const We=te.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(We[D])?N=We[D][B]:N=We[D],oe=!0):w.samples>0&&b.useMultisampledRTT(w)===!1?N=te.get(w).__webglMultisampledFramebuffer:Array.isArray(We)?N=We[B]:N=We,P.copy(w.viewport),H.copy(w.scissor),O=w.scissorTest}else P.copy(Re).multiplyScalar(W).floor(),H.copy(He).multiplyScalar(W).floor(),O=et;if(Pe.bindFramebuffer(k.FRAMEBUFFER,N)&&z&&Pe.drawBuffers(w,N),Pe.viewport(P),Pe.scissor(H),Pe.setScissorTest(O),oe){const Te=te.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+D,Te.__webglTexture,B)}else if(ve){const Te=te.get(w.texture),ze=D||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Te.__webglTexture,B||0,ze)}A=-1},this.readRenderTargetPixels=function(w,D,B,z,N,oe,ve){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=te.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ve!==void 0&&(Ae=Ae[ve]),Ae){Pe.bindFramebuffer(k.FRAMEBUFFER,Ae);try{const Te=w.texture,ze=Te.format,We=Te.type;if(!Ie.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-z&&B>=0&&B<=w.height-N&&k.readPixels(D,B,z,N,De.convert(ze),De.convert(We),oe)}finally{const Te=C!==null?te.get(C).__webglFramebuffer:null;Pe.bindFramebuffer(k.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(w,D,B,z,N,oe,ve){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=te.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ve!==void 0&&(Ae=Ae[ve]),Ae){const Te=w.texture,ze=Te.format,We=Te.type;if(!Ie.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=w.width-z&&B>=0&&B<=w.height-N){Pe.bindFramebuffer(k.FRAMEBUFFER,Ae);const Ee=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ee),k.bufferData(k.PIXEL_PACK_BUFFER,oe.byteLength,k.STREAM_READ),k.readPixels(D,B,z,N,De.convert(ze),De.convert(We),0);const tt=C!==null?te.get(C).__webglFramebuffer:null;Pe.bindFramebuffer(k.FRAMEBUFFER,tt);const ut=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await sf(k,ut,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ee),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,oe),k.deleteBuffer(Ee),k.deleteSync(ut),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,D=null,B=0){w.isTexture!==!0&&(js("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,w=arguments[1]);const z=Math.pow(2,-B),N=Math.floor(w.image.width*z),oe=Math.floor(w.image.height*z),ve=D!==null?D.x:0,Ae=D!==null?D.y:0;b.setTexture2D(w,0),k.copyTexSubImage2D(k.TEXTURE_2D,B,0,0,ve,Ae,N,oe),Pe.unbindTexture()},this.copyTextureToTexture=function(w,D,B=null,z=null,N=0){w.isTexture!==!0&&(js("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,w=arguments[1],D=arguments[2],N=arguments[3]||0,B=null);let oe,ve,Ae,Te,ze,We,Ee,tt,ut;const ft=w.isCompressedTexture?w.mipmaps[N]:w.image;B!==null?(oe=B.max.x-B.min.x,ve=B.max.y-B.min.y,Ae=B.isBox3?B.max.z-B.min.z:1,Te=B.min.x,ze=B.min.y,We=B.isBox3?B.min.z:0):(oe=ft.width,ve=ft.height,Ae=ft.depth||1,Te=0,ze=0,We=0),z!==null?(Ee=z.x,tt=z.y,ut=z.z):(Ee=0,tt=0,ut=0);const Vt=De.convert(D.format),it=De.convert(D.type);let Ce;D.isData3DTexture?(b.setTexture3D(D,0),Ce=k.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(b.setTexture2DArray(D,0),Ce=k.TEXTURE_2D_ARRAY):(b.setTexture2D(D,0),Ce=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,D.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,D.unpackAlignment);const Nn=k.getParameter(k.UNPACK_ROW_LENGTH),st=k.getParameter(k.UNPACK_IMAGE_HEIGHT),on=k.getParameter(k.UNPACK_SKIP_PIXELS),Fi=k.getParameter(k.UNPACK_SKIP_ROWS),Wt=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,ft.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ft.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Te),k.pixelStorei(k.UNPACK_SKIP_ROWS,ze),k.pixelStorei(k.UNPACK_SKIP_IMAGES,We);const Ns=w.isDataArrayTexture||w.isData3DTexture,pt=D.isDataArrayTexture||D.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const Mn=te.get(w),ks=te.get(D),Zt=te.get(Mn.__renderTarget),ni=te.get(ks.__renderTarget);Pe.bindFramebuffer(k.READ_FRAMEBUFFER,Zt.__webglFramebuffer),Pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,ni.__webglFramebuffer);for(let ii=0;ii<Ae;ii++)Ns&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,te.get(w).__webglTexture,N,We+ii),w.isDepthTexture?(pt&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,te.get(D).__webglTexture,N,ut+ii),k.blitFramebuffer(Te,ze,oe,ve,Ee,tt,oe,ve,k.DEPTH_BUFFER_BIT,k.NEAREST)):pt?k.copyTexSubImage3D(Ce,N,Ee,tt,ut+ii,Te,ze,oe,ve):k.copyTexSubImage2D(Ce,N,Ee,tt,ut+ii,Te,ze,oe,ve);Pe.bindFramebuffer(k.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else pt?w.isDataTexture||w.isData3DTexture?k.texSubImage3D(Ce,N,Ee,tt,ut,oe,ve,Ae,Vt,it,ft.data):D.isCompressedArrayTexture?k.compressedTexSubImage3D(Ce,N,Ee,tt,ut,oe,ve,Ae,Vt,ft.data):k.texSubImage3D(Ce,N,Ee,tt,ut,oe,ve,Ae,Vt,it,ft):w.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,N,Ee,tt,oe,ve,Vt,it,ft.data):w.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,N,Ee,tt,ft.width,ft.height,Vt,ft.data):k.texSubImage2D(k.TEXTURE_2D,N,Ee,tt,oe,ve,Vt,it,ft);k.pixelStorei(k.UNPACK_ROW_LENGTH,Nn),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,st),k.pixelStorei(k.UNPACK_SKIP_PIXELS,on),k.pixelStorei(k.UNPACK_SKIP_ROWS,Fi),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Wt),N===0&&D.generateMipmaps&&k.generateMipmap(Ce),Pe.unbindTexture()},this.copyTextureToTexture3D=function(w,D,B=null,z=null,N=0){return w.isTexture!==!0&&(js("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,z=arguments[1]||null,w=arguments[2],D=arguments[3],N=arguments[4]||0),js('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,D,B,z,N)},this.initRenderTarget=function(w){te.get(w).__webglFramebuffer===void 0&&b.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?b.setTextureCube(w,0):w.isData3DTexture?b.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?b.setTexture2DArray(w,0):b.setTexture2D(w,0),Pe.unbindTexture()},this.resetState=function(){E=0,R=0,C=null,Pe.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}class Tl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Me(e),this.density=t}clone(){return new Tl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class El extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class m_{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ja,this.updateRanges=[],this.version=0,this.uuid=sn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=sn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=sn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Bt=new T;class Rl{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=fn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=fn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=fn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=fn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Rl(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const $c=new T,Kc=new nt,Zc=new nt,g_=new T,Jc=new Ve,Br=new T,ea=new Ln,Qc=new Ve,ta=new xo;class so extends Fe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ec,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Cn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Br),this.boundingBox.expandByPoint(Br)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ln),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Br),this.boundingSphere.expandByPoint(Br)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ea.copy(this.boundingSphere),ea.applyMatrix4(i),e.ray.intersectsSphere(ea)!==!1&&(Qc.copy(i).invert(),ta.copy(e.ray).applyMatrix4(Qc),!(this.boundingBox!==null&&ta.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ta)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new nt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ec?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Td?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Kc.fromBufferAttribute(i.attributes.skinIndex,e),Zc.fromBufferAttribute(i.attributes.skinWeight,e),$c.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Zc.getComponent(r);if(o!==0){const a=Kc.getComponent(r);Jc.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(g_.copy($c).applyMatrix4(Jc),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Cl extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ll extends Tt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Ot,h=Ot,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const eh=new Ve,__=new Ve;class bo{constructor(e=[],t=[]){this.uuid=sn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:__;eh.multiplyMatrices(a,t[r]),eh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new bo(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Ll(t,e,e,$t,gn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Cl),this.bones.push(o),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class el extends Pt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ji=new Ve,th=new Ve,zr=[],nh=new Cn,v_=new Ve,Hs=new Fe,Vs=new Ln;class x_ extends Fe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new el(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,v_)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ji),nh.copy(e.boundingBox).applyMatrix4(Ji),this.boundingBox.union(nh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ji),Vs.copy(e.boundingSphere).applyMatrix4(Ji),this.boundingSphere.union(Vs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vs.copy(this.boundingSphere),Vs.applyMatrix4(n),e.ray.intersectsSphere(Vs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ji),th.multiplyMatrices(n,Ji),Hs.matrixWorld=th,Hs.raycast(e,zr);for(let o=0,a=zr.length;o<a;o++){const l=zr[o];l.instanceId=r,l.object=this,t.push(l)}zr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new el(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ll(new Float32Array(i*this.count),i,this.count,_l,gn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class mu extends vn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ho=new T,uo=new T,ih=new Ve,Gs=new xo,Hr=new Ln,na=new T,sh=new T;class Pl extends gt{constructor(e=new bt,t=new mu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)ho.fromBufferAttribute(t,i-1),uo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ho.distanceTo(uo);e.setAttribute("lineDistance",new $e(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(i),Hr.radius+=r,e.ray.intersectsSphere(Hr)===!1)return;ih.copy(i).invert(),Gs.copy(e.ray).applyMatrix4(ih);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=c){const m=h.getX(_),y=h.getX(_+1),M=Vr(this,e,Gs,l,m,y);M&&t.push(M)}if(this.isLineLoop){const _=h.getX(g-1),p=h.getX(f),m=Vr(this,e,Gs,l,_,p);m&&t.push(m)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=c){const m=Vr(this,e,Gs,l,_,_+1);m&&t.push(m)}if(this.isLineLoop){const _=Vr(this,e,Gs,l,g-1,f);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Vr(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(ho.fromBufferAttribute(o,i),uo.fromBufferAttribute(o,r),t.distanceSqToSegment(ho,uo,na,sh)>n)return;na.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(na);if(!(l<e.near||l>e.far))return{distance:l,point:sh.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const rh=new T,oh=new T;class y_ extends Pl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)rh.fromBufferAttribute(t,i),oh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+rh.distanceTo(oh);e.setAttribute("lineDistance",new $e(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class M_ extends Pl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class gu extends vn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ah=new Ve,tl=new xo,Gr=new Ln,Wr=new T;class _u extends gt{constructor(e=new bt,t=new gu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(i),Gr.radius+=r,e.ray.intersectsSphere(Gr)===!1)return;ah.copy(i).invert(),tl.copy(e.ray).applyMatrix4(ah);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,_=f;g<_;g++){const p=c.getX(g);Wr.fromBufferAttribute(u,p),lh(Wr,p,l,i,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Wr.fromBufferAttribute(u,g),lh(Wr,g,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function lh(s,e,t,n,i,r,o){const a=tl.distanceSqToPoint(s);if(a<t){const l=new T;tl.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class vu extends Tt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Pn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new se:new T);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new T,i=[],r=[],o=[],a=new T,l=new Ve;for(let f=0;f<=e;f++){const g=f/e;i[f]=this.getTangentAt(g,new T)}r[0]=new T,o[0]=new T;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(At(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(At(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Il extends Pn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new se){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class b_ extends Il{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ul(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Xr=new T,ia=new Ul,sa=new Ul,ra=new Ul;class S_ extends Pn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new T){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Xr.subVectors(i[0],i[1]).add(i[0]),c=Xr);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Xr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Xr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),ia.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,p),sa.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,p),ra.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(ia.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),sa.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ra.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ia.calc(l),sa.calc(l),ra.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new T().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ch(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function w_(s,e){const t=1-s;return t*t*e}function A_(s,e){return 2*(1-s)*s*e}function T_(s,e){return s*s*e}function Js(s,e,t,n){return w_(s,e)+A_(s,t)+T_(s,n)}function E_(s,e){const t=1-s;return t*t*t*e}function R_(s,e){const t=1-s;return 3*t*t*s*e}function C_(s,e){return 3*(1-s)*s*s*e}function L_(s,e){return s*s*s*e}function Qs(s,e,t,n,i){return E_(s,e)+R_(s,t)+C_(s,n)+L_(s,i)}class xu extends Pn{constructor(e=new se,t=new se,n=new se,i=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new se){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qs(e,i.x,r.x,o.x,a.x),Qs(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class P_ extends Pn{constructor(e=new T,t=new T,n=new T,i=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new T){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qs(e,i.x,r.x,o.x,a.x),Qs(e,i.y,r.y,o.y,a.y),Qs(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yu extends Pn{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class I_ extends Pn{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mu extends Pn{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Js(e,i.x,r.x,o.x),Js(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class U_ extends Pn{constructor(e=new T,t=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new T){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Js(e,i.x,r.x,o.x),Js(e,i.y,r.y,o.y),Js(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bu extends Pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(ch(a,l.x,c.x,h.x,u.x),ch(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new se().fromArray(i))}return this}}var hh=Object.freeze({__proto__:null,ArcCurve:b_,CatmullRomCurve3:S_,CubicBezierCurve:xu,CubicBezierCurve3:P_,EllipseCurve:Il,LineCurve:yu,LineCurve3:I_,QuadraticBezierCurve:Mu,QuadraticBezierCurve3:U_,SplineCurve:bu});class D_ extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hh[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new hh[i.type]().fromJSON(i))}return this}}class nl extends D_{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new yu(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Mu(this.currentPoint.clone(),new se(e,t),new se(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new xu(this.currentPoint.clone(),new se(e,t),new se(n,i),new se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new bu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){const c=new Il(e,t,n,i,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class lr extends bt{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=At(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/t,u=new T,d=new se,f=new T,g=new T,_=new T;let p=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:p=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let y=0;y<=t;y++){const M=n+y*h*i,v=Math.sin(M),U=Math.cos(M);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*v,u.y=e[E].y,u.z=e[E].x*U,o.push(u.x,u.y,u.z),d.x=y/t,d.y=E/(e.length-1),a.push(d.x,d.y);const R=l[3*E+0]*v,C=l[3*E+1],A=l[3*E+0]*U;c.push(R,C,A)}}for(let y=0;y<t;y++)for(let M=0;M<e.length-1;M++){const v=M+y*e.length,U=v,E=v+e.length,R=v+e.length+1,C=v+1;r.push(U,E,C),r.push(R,C,E)}this.setIndex(r),this.setAttribute("position",new $e(o,3)),this.setAttribute("uv",new $e(a,2)),this.setAttribute("normal",new $e(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lr(e.points,e.segments,e.phiStart,e.phiLength)}}class Dl extends lr{constructor(e=1,t=1,n=4,i=8){const r=new nl;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new Dl(e.radius,e.length,e.capSegments,e.radialSegments)}}class ki extends bt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new T,h=new se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(a,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ki(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class qt extends bt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const _=[],p=n/2;let m=0;y(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new $e(u,3)),this.setAttribute("normal",new $e(d,3)),this.setAttribute("uv",new $e(f,2));function y(){const v=new T,U=new T;let E=0;const R=(t-e)/n;for(let C=0;C<=r;C++){const A=[],S=C/r,P=S*(t-e)+e;for(let H=0;H<=i;H++){const O=H/i,j=O*l+a,J=Math.sin(j),Y=Math.cos(j);U.x=P*J,U.y=-S*n+p,U.z=P*Y,u.push(U.x,U.y,U.z),v.set(J,R,Y).normalize(),d.push(v.x,v.y,v.z),f.push(O,1-S),A.push(g++)}_.push(A)}for(let C=0;C<i;C++)for(let A=0;A<r;A++){const S=_[A][C],P=_[A+1][C],H=_[A+1][C+1],O=_[A][C+1];(e>0||A!==0)&&(h.push(S,P,O),E+=3),(t>0||A!==r-1)&&(h.push(P,H,O),E+=3)}c.addGroup(m,E,0),m+=E}function M(v){const U=g,E=new se,R=new T;let C=0;const A=v===!0?e:t,S=v===!0?1:-1;for(let H=1;H<=i;H++)u.push(0,p*S,0),d.push(0,S,0),f.push(.5,.5),g++;const P=g;for(let H=0;H<=i;H++){const j=H/i*l+a,J=Math.cos(j),Y=Math.sin(j);R.x=A*Y,R.y=p*S,R.z=A*J,u.push(R.x,R.y,R.z),d.push(0,S,0),E.x=J*.5+.5,E.y=Y*.5*S+.5,f.push(E.x,E.y),g++}for(let H=0;H<i;H++){const O=U+H,j=P+H;v===!0?h.push(j,j+1,O):h.push(j+1,j,O),C+=3}c.addGroup(m,C,v===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Gt extends qt{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Gt(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class pr extends bt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(r.slice(),3)),this.setAttribute("uv",new $e(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const M=new T,v=new T,U=new T;for(let E=0;E<t.length;E+=3)f(t[E+0],M),f(t[E+1],v),f(t[E+2],U),l(M,v,U,y)}function l(y,M,v,U){const E=U+1,R=[];for(let C=0;C<=E;C++){R[C]=[];const A=y.clone().lerp(v,C/E),S=M.clone().lerp(v,C/E),P=E-C;for(let H=0;H<=P;H++)H===0&&C===E?R[C][H]=A:R[C][H]=A.clone().lerp(S,H/P)}for(let C=0;C<E;C++)for(let A=0;A<2*(E-C)-1;A++){const S=Math.floor(A/2);A%2===0?(d(R[C][S+1]),d(R[C+1][S]),d(R[C][S])):(d(R[C][S+1]),d(R[C+1][S+1]),d(R[C+1][S]))}}function c(y){const M=new T;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(y),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){const y=new T;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];const v=p(y)/2/Math.PI+.5,U=m(y)/Math.PI+.5;o.push(v,1-U)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){const M=o[y+0],v=o[y+2],U=o[y+4],E=Math.max(M,v,U),R=Math.min(M,v,U);E>.9&&R<.1&&(M<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),U<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,M){const v=y*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function g(){const y=new T,M=new T,v=new T,U=new T,E=new se,R=new se,C=new se;for(let A=0,S=0;A<r.length;A+=9,S+=6){y.set(r[A+0],r[A+1],r[A+2]),M.set(r[A+3],r[A+4],r[A+5]),v.set(r[A+6],r[A+7],r[A+8]),E.set(o[S+0],o[S+1]),R.set(o[S+2],o[S+3]),C.set(o[S+4],o[S+5]),U.copy(y).add(M).add(v).divideScalar(3);const P=p(U);_(E,S+0,y,P),_(R,S+2,M,P),_(C,S+4,v,P)}}function _(y,M,v,U){U<0&&y.x===1&&(o[M]=y.x-1),v.x===0&&v.z===0&&(o[M]=U/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pr(e.vertices,e.indices,e.radius,e.details)}}class Nl extends pr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Nl(e.radius,e.detail)}}class Su extends nl{constructor(e){super(e),this.uuid=sn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new nl().fromJSON(i))}return this}}const N_={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=wu(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(n&&(r=z_(s,e,r,t)),s.length>80*t){a=c=s[0],l=h=s[1];for(let g=t;g<i;g+=t)u=s[g],d=s[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return cr(r,o,t,a,l,f,0),o}};function wu(s,e,t,n,i){let r,o;if(i===Z_(s,e,t,n)>0)for(r=e;r<t;r+=n)o=uh(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=uh(r,s[r],s[r+1],o);return o&&So(o,o.next)&&(ur(o),o=o.next),o}function Di(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(So(t,t.next)||_t(t.prev,t,t.next)===0)){if(ur(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function cr(s,e,t,n,i,r,o){if(!s)return;!o&&r&&X_(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?F_(s,n,i,r):k_(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),ur(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=O_(Di(s),e,t),cr(s,e,t,n,i,r,2)):o===2&&B_(s,e,t,n,i,r):cr(Di(s),e,t,n,i,r,1);break}}}function k_(s){const e=s.prev,t=s,n=s.next;if(_t(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=i>r?i>o?i:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&cs(i,a,r,l,o,c,g.x,g.y)&&_t(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function F_(s,e,t,n){const i=s.prev,r=s,o=s.next;if(_t(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,p=h>u?h>d?h:d:u>d?u:d,m=il(f,g,e,t,n),y=il(_,p,e,t,n);let M=s.prevZ,v=s.nextZ;for(;M&&M.z>=m&&v&&v.z<=y;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=p&&M!==i&&M!==o&&cs(a,h,l,u,c,d,M.x,M.y)&&_t(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==i&&v!==o&&cs(a,h,l,u,c,d,v.x,v.y)&&_t(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=p&&M!==i&&M!==o&&cs(a,h,l,u,c,d,M.x,M.y)&&_t(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==i&&v!==o&&cs(a,h,l,u,c,d,v.x,v.y)&&_t(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function O_(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!So(i,r)&&Au(i,n,n.next,r)&&hr(i,r)&&hr(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),ur(n),ur(n.next),n=s=r),n=n.next}while(n!==s);return Di(n)}function B_(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&j_(o,a)){let l=Tu(o,a);o=Di(o,o.next),l=Di(l,l.next),cr(o,e,t,n,i,r,0),cr(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function z_(s,e,t,n){const i=[];let r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=wu(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(q_(c));for(i.sort(H_),r=0;r<i.length;r++)t=V_(i[r],t);return t}function H_(s,e){return s.x-e.x}function V_(s,e){const t=G_(s,e);if(!t)return e;const n=Tu(t,s);return Di(n,n.next),Di(t,t.next)}function G_(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;t=i;do r>=t.x&&t.x>=l&&r!==t.x&&cs(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),hr(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&W_(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function W_(s,e){return _t(s.prev,s,e.prev)<0&&_t(e.next,s,s.next)<0}function X_(s,e,t,n){let i=s;do i.z===0&&(i.z=il(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Y_(i)}function Y_(s){let e,t,n,i,r,o,a,l,c=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(o>1);return s}function il(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function q_(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function cs(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function j_(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!$_(s,e)&&(hr(s,e)&&hr(e,s)&&K_(s,e)&&(_t(s.prev,s,e.prev)||_t(s,e.prev,e))||So(s,e)&&_t(s.prev,s,s.next)>0&&_t(e.prev,e,e.next)>0)}function _t(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function So(s,e){return s.x===e.x&&s.y===e.y}function Au(s,e,t,n){const i=qr(_t(s,e,t)),r=qr(_t(s,e,n)),o=qr(_t(t,n,s)),a=qr(_t(t,n,e));return!!(i!==r&&o!==a||i===0&&Yr(s,t,e)||r===0&&Yr(s,n,e)||o===0&&Yr(t,s,n)||a===0&&Yr(t,e,n))}function Yr(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function qr(s){return s>0?1:s<0?-1:0}function $_(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Au(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function hr(s,e){return _t(s.prev,s,s.next)<0?_t(s,e,s.next)>=0&&_t(s,s.prev,e)>=0:_t(s,e,s.prev)<0||_t(s,s.next,e)<0}function K_(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Tu(s,e){const t=new sl(s.i,s.x,s.y),n=new sl(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function uh(s,e,t,n){const i=new sl(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ur(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function sl(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Z_(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class er{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return er.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];dh(e),fh(n,e);let o=e.length;t.forEach(dh);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,fh(n,t[l]);const a=N_.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function dh(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function fh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class dr extends pr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new dr(e.radius,e.detail)}}class Ss extends pr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ss(e.radius,e.detail)}}class Ls extends bt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let u=e;const d=(t-e)/i,f=new T,g=new se;for(let _=0;_<=i;_++){for(let p=0;p<=n;p++){const m=r+p/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<i;_++){const p=_*(n+1);for(let m=0;m<n;m++){const y=m+p,M=y,v=y+n+1,U=y+n+2,E=y+1;a.push(M,v,E),a.push(v,U,E)}}this.setIndex(a),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ls(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class kl extends bt{constructor(e=new Su([new se(0,.5),new se(-.5,-.5),new se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new $e(i,3)),this.setAttribute("normal",new $e(r,3)),this.setAttribute("uv",new $e(o,2));function c(h){const u=i.length/3,d=h.extractPoints(t);let f=d.shape;const g=d.holes;er.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const y=g[p];er.isClockWise(y)===!0&&(g[p]=y.reverse())}const _=er.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const y=g[p];f=f.concat(y)}for(let p=0,m=f.length;p<m;p++){const y=f[p];i.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let p=0,m=_.length;p<m;p++){const y=_[p],M=y[0]+u,v=y[1]+u,U=y[2]+u;n.push(M,v,U),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return J_(t,e)}static fromJSON(e,t){const n=[];for(let i=0,r=e.shapes.length;i<r;i++){const o=t[e.shapes[i]];n.push(o)}return new kl(n,e.curveSegments)}}function J_(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){const i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}class xn extends bt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new T,d=new T,f=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){const y=[],M=m/n;let v=0;m===0&&o===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let U=0;U<=t;U++){const E=U/t;u.x=-e*Math.cos(i+E*r)*Math.sin(o+M*a),u.y=e*Math.cos(o+M*a),u.z=e*Math.sin(i+E*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),p.push(E+v,1-M),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){const M=h[m][y+1],v=h[m][y],U=h[m+1][y],E=h[m+1][y+1];(m!==0||o>0)&&f.push(M,v,E),(m!==n-1||l<Math.PI)&&f.push(v,U,E)}this.setIndex(f),this.setAttribute("position",new $e(g,3)),this.setAttribute("normal",new $e(_,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class mn extends bt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new T,u=new T,d=new T;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*r,p=f/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(_),u.y=(e+t*Math.cos(p))*Math.sin(_),u.z=t*Math.sin(p),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,p=(i+1)*(f-1)+g-1,m=(i+1)*(f-1)+g,y=(i+1)*f+g;o.push(_,p,y),o.push(p,m,y)}this.setIndex(o),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(l,3)),this.setAttribute("uv",new $e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Q_ extends Lt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class Fl extends vn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bl,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class In extends Fl{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return At(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class mr extends vn{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new Me(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bl,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}function jr(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ev(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function tv(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function ph(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Eu(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class gr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class nv extends gr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:os,endingEnd:os}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case as:r=e,a=2*t-n;break;case ao:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case as:o=e,l=2*n-t;break;case ao:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),_=g*g,p=_*g,m=-d*p+2*d*_-d*g,y=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,M=(-1-f)*p+(1.5+f)*_+.5*g,v=f*p-f*_;for(let U=0;U!==a;++U)r[U]=m*o[h+U]+y*o[c+U]+M*o[l+U]+v*o[u+U];return r}}class Ru extends gr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}}class iv extends gr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Un{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=jr(t,this.TimeBufferType),this.values=jr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:jr(e.times,Array),values:jr(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new iv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ru(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nv(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case sr:t=this.InterpolantFactoryMethodDiscrete;break;case rr:t=this.InterpolantFactoryMethodLinear;break;case To:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sr;case this.InterpolantFactoryMethodLinear:return rr;case this.InterpolantFactoryMethodSmooth:return To}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&ev(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===To,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){const _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=rr;class Ps extends Un{constructor(e,t,n){super(e,t,n)}}Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=sr;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;class Cu extends Un{}Cu.prototype.ValueTypeName="color";class ws extends Un{}ws.prototype.ValueTypeName="number";class sv extends gr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let h=c+a;c!==h;c+=4)Kt.slerpFlat(r,0,o,c-a,o,c,l);return r}}class As extends Un{InterpolantFactoryMethodLinear(e){return new sv(this.times,this.values,this.getValueSize(),e)}}As.prototype.ValueTypeName="quaternion";As.prototype.InterpolantFactoryMethodSmooth=void 0;class Is extends Un{constructor(e,t,n){super(e,t,n)}}Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=sr;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;class Ts extends Un{}Ts.prototype.ValueTypeName="vector";class rl{constructor(e="",t=-1,n=[],i=Ml){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=sn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(ov(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Un.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=tv(l);l=ph(l,1,h),c=ph(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ws(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,g,_){if(f.length!==0){const p=[],m=[];Eu(f,p,m,g),p.length!==0&&_.push(new u(d,p,m))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(const _ in f){const p=[],m=[];for(let y=0;y!==d[g].morphTargets.length;++y){const M=d[g];p.push(M.time),m.push(M.morphTarget===_?1:0)}i.push(new ws(".morphTargetInfluence["+_+"]",p,m))}l=f.length*o}else{const f=".bones["+t[u].name+"]";n(Ts,f+".position",d,"pos",i),n(As,f+".quaternion",d,"rot",i),n(Ts,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function rv(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ws;case"vector":case"vector2":case"vector3":case"vector4":return Ts;case"color":return Cu;case"quaternion":return As;case"bool":case"boolean":return Ps;case"string":return Is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function ov(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=rv(s.type);if(s.times===void 0){const t=[],n=[];Eu(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const pi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class av{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const lv=new av;class Us{constructor(e){this.manager=e!==void 0?e:lv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Us.DEFAULT_MATERIAL_NAME="__DEFAULT";const Hn={};class cv extends Error{constructor(e,t){super(e),this.response=t}}class Lu extends Us{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=pi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Hn[e]!==void 0){Hn[e].push({onLoad:t,onProgress:n,onError:i});return}Hn[e]=[],Hn[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Hn[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let _=0;const p=new ReadableStream({start(m){y();function y(){u.read().then(({done:M,value:v})=>{if(M)m.close();else{_+=v.byteLength;const U=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let E=0,R=h.length;E<R;E++){const C=h[E];C.onProgress&&C.onProgress(U)}m.enqueue(v),y()}},M=>{m.error(M)})}}});return new Response(p)}else throw new cv(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{pi.add(e,c);const h=Hn[e];delete Hn[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Hn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Hn[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class hv extends Us{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=pi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=or("img");function l(){h(),pi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class uv extends Us{constructor(e){super(e)}load(e,t,n,i){const r=new Tt,o=new hv(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class wo extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Pu extends wo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const oa=new Ve,mh=new T,gh=new T;class Ol{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wl,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;mh.setFromMatrixPosition(e.matrixWorld),t.position.copy(mh),gh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gh),t.updateMatrixWorld(),oa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(oa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class dv extends Ol{constructor(){super(new It(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Ms*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Iu extends wo{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new dv}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const _h=new Ve,Ws=new T,aa=new T;class fv extends Ol{constructor(){super(new It(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new se(4,2),this._viewportCount=6,this._viewports=[new nt(2,1,1,1),new nt(0,1,1,1),new nt(3,1,1,1),new nt(1,1,1,1),new nt(3,0,1,1),new nt(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ws.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ws),aa.copy(n.position),aa.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(aa),n.updateMatrixWorld(),i.makeTranslation(-Ws.x,-Ws.y,-Ws.z),_h.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_h)}}class Uu extends wo{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new fv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class pv extends Ol{constructor(){super(new yo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ms extends wo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new pv}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class tr{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class mv extends Us{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=pi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return pi.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),pi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});pi.add(e,l),r.manager.itemStart(e)}}class gv{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=vh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=vh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function vh(){return performance.now()}class _v{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,r=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Kt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){const o=this._workIndex*r;Kt.multiplyQuaternionsFlat(e,o,e,t,e,n),Kt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){const o=1-i;for(let a=0;a!==r;++a){const l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const Bl="\\[\\]\\.:\\/",vv=new RegExp("["+Bl+"]","g"),zl="[^"+Bl+"]",xv="[^"+Bl.replace("\\.","")+"]",yv=/((?:WC+[\/:])*)/.source.replace("WC",zl),Mv=/(WCOD+)?/.source.replace("WCOD",xv),bv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zl),Sv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zl),wv=new RegExp("^"+yv+Mv+bv+Sv+"$"),Av=["material","materials","bones","map"];class Tv{constructor(e,t,n){const i=n||rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class rt{constructor(e,t,n){this.path=t,this.parsedPath=n||rt.parseTrackName(t),this.node=rt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new rt.Composite(e,t,n):new rt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vv,"")}static parseTrackName(e){const t=wv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Av.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=rt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}rt.Composite=Tv;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Ev{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const r=t.tracks,o=r.length,a=new Array(o),l={endingStart:os,endingEnd:os};for(let c=0;c!==o;++c){const h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Zh,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,r=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Rd:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Ml:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,r=this._loopCount;const o=n===Ed;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===Kh){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=as,i.endingEnd=as):(e?i.endingStart=this.zeroSlopeAtStart?as:os:i.endingStart=ao,t?i.endingEnd=this.zeroSlopeAtEnd?as:os:i.endingEnd=ao)}_scheduleFading(e,t,n){const i=this._mixer,r=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}}const Rv=new Float32Array(1);class Cv extends Ni{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){const d=i[u],f=d.name;let g=h[f];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}const _=t&&t._propertyBindings[u].binding.parsedPath;g=new _v(rt.create(n,f,_),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,r=this._actionsByClip;let o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,r=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Ru(new Float32Array(2),new Float32Array(2),1,Rv),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const i=t||this._root,r=i.uuid;let o=typeof e=="string"?rl.findByName(i,e):e;const a=o!==null?o.uuid:e,l=this._actionsByClip[a];let c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Ml),l!==void 0){const u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;const h=new Ev(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){const n=t||this._root,i=n.uuid,r=typeof e=="string"?rl.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);const a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){const c=o[a];this._deactivateAction(c);const h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dl);const Du={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ds{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Lv=new yo(-1,1,1,-1,0,1);class Pv extends bt{constructor(){super(),this.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $e([0,2,0,0,2,0],2))}}const Iv=new Pv;class Hl{constructor(e){this._mesh=new Fe(Iv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Lv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Nu extends Ds{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Lt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ar.clone(e.uniforms),this.material=new Lt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Hl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class xh extends Ds{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class Uv extends Ds{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Dv{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new se);this._width=n.width,this._height=n.height,t=new _n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Kn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Nu(Du),this.copyPass.material.blending=$n,this.clock=new gv}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}xh!==void 0&&(o instanceof xh?n=!0:o instanceof Uv&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Nv extends Ds{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Me}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}const kv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Me(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Es extends Ds{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new se(e.x,e.y):new se(256,256),this.clearColor=new Me(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new _n(r,o,{type:Kn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new _n(r,o,{type:Kn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new _n(r,o,{type:Kn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=kv;this.highPassUniforms=ar.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Lt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new se(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Du;this.copyUniforms=ar.clone(h.uniforms),this.blendMaterial=new Lt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Yn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Me,this.oldClearAlpha=1,this.basic=new ot,this.fsQuad=new Hl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new se(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Es.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Es.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Lt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new se(.5,.5)},direction:{value:new se(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Lt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Es.BlurDirectionX=new se(1,0);Es.BlurDirectionY=new se(0,1);const Fv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Ov extends Ds{constructor(){super();const e=Fv;this.uniforms=ar.clone(e.uniforms),this.material=new Q_({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Hl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ke.getTransfer(this._outputColorSpace)===lt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Dh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Nh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===kh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===fl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Fh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Oh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Bv={uniforms:{tDiffuse:{value:null},uStop:{value:0},uRipple:{value:-1},uErase:{value:0},uCenter:{value:new se(.5,.5)},uAspect:{value:1},uTime:{value:0},uVignette:{value:.35}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uStop, uRipple, uErase, uAspect, uTime, uVignette; uniform vec2 uCenter; varying vec2 vUv;
    void main(){
      vec2 uv = vUv;
      if (uErase > 0.0) uv += vec2(sin(uv.y * 40.0 + uTime * 8.0), cos(uv.x * 30.0 + uTime * 6.0)) * 0.004 * uErase;
      vec4 c = texture2D(tDiffuse, uv);
      float g = dot(c.rgb, vec3(0.299, 0.587, 0.114));
      vec3 stopCol = clamp((vec3(g) - 0.5) * 1.35 + 0.47, 0.0, 1.0) * vec3(0.9, 0.95, 1.08);
      c.rgb = mix(c.rgb, stopCol, uStop * 0.9);
      if (uRipple >= 0.0) {
        float d = length((vUv - uCenter) * vec2(uAspect, 1.0));
        float k = uRipple - d; c.rgb = mix(c.rgb, vec3(1.0) - c.rgb, smoothstep(0.0, 0.04, k) * smoothstep(0.32, 0.12, k) * 0.85);
      }
      if (uErase > 0.0) { c.rgb = mix(c.rgb, vec3(g * 1.2, g * 0.2, g * 0.35), uErase * 0.65); }
      float v = length(vUv - 0.5);
      c.rgb *= 1.0 - smoothstep(0.45, 0.9, v) * uVignette;
      c.rgb = (c.rgb - 0.5) * 1.06 + 0.5;
      gl_FragColor = c;
    }`};class zv{constructor(e,t,n){I(this,"r");I(this,"composer");I(this,"comic");I(this,"bloom");I(this,"quality","ultra");I(this,"renderPass");this.canvas=e,this.scene=t,this.camera=n,this.r=new p_({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.r.outputColorSpace=Mt,this.r.toneMapping=fl,this.r.toneMappingExposure=1.05,this.r.shadowMap.type=Ih,this.composer=new Dv(this.r),this.renderPass=new Nv(t,n),this.composer.addPass(this.renderPass),this.bloom=new Es(new se(256,256),.55,.5,.82),this.composer.addPass(this.bloom),this.comic=new Nu(Bv),this.composer.addPass(this.comic),this.composer.addPass(new Ov),addEventListener("resize",()=>this.resize()),this.setQuality("ultra")}setQuality(e){this.quality=e;const t=Math.min(devicePixelRatio,{low:1,medium:1.25,high:1.75,ultra:2}[e]);this.r.setPixelRatio(t),this.r.shadowMap.enabled=e!=="low",this.bloom.enabled=e==="high"||e==="ultra",this.resize(),this.scene.traverse(n=>{const i=n.material;i&&(i.needsUpdate=!0)})}resize(){const e=this.canvas.clientWidth||innerWidth,t=this.canvas.clientHeight||innerHeight;this.r.setSize(e,t,!1),this.composer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.comic.uniforms.uAspect.value=e/t}render(e){this.comic.uniforms.uTime.value=e,this.quality==="low"?this.r.render(this.scene,this.camera):this.composer.render()}setScene(e,t){this.scene=e,this.camera=t,this.renderPass.scene=e,this.renderPass.camera=t,this.resize()}}const ol={Space:"dodge",ShiftLeft:"guard",ShiftRight:"guard",KeyQ:"parry",KeyE:"stand",Digit1:"skill1",Digit2:"skill2",Digit3:"skill3",Digit4:"skill4",KeyR:"ult",Tab:"lock",Escape:"pause",KeyF:"jump",KeyJ:"light",KeyK:"heavy"},yh={0:"light",2:"heavy"};class Hv{constructor(e){I(this,"move",{x:0,y:0});I(this,"look",{x:0,y:0});I(this,"held",new Set);I(this,"pressed",new Set);I(this,"keys",new Set);I(this,"tapPoint",null);I(this,"touchMode",!1);I(this,"enabled",!0);I(this,"pointerLocked",!1);I(this,"zoom",0);I(this,"joy",{x:0,y:0});this.el=e,addEventListener("keydown",n=>{if(n.repeat)return;this.keys.add(n.code);const i=ol[n.code];i&&(this.down(i),(i==="lock"||i==="dodge")&&n.preventDefault())}),addEventListener("keyup",n=>{this.keys.delete(n.code);const i=ol[n.code];i&&this.up(i)}),addEventListener("blur",()=>{this.keys.clear(),this.held.clear()}),e.addEventListener("contextmenu",n=>n.preventDefault()),e.addEventListener("mousedown",n=>{var r;if(this.touchMode)return;!this.pointerLocked&&this.enabled&&((r=e.requestPointerLock)==null||r.call(e));const i=yh[n.button];i&&this.enabled&&this.down(i)}),addEventListener("mouseup",n=>{const i=yh[n.button];i&&this.up(i)}),addEventListener("mousemove",n=>{this.pointerLocked&&(this.look.x+=n.movementX*.0025,this.look.y+=n.movementY*.0025)}),document.addEventListener("pointerlockchange",()=>{this.pointerLocked=document.pointerLockElement===e}),e.addEventListener("wheel",n=>{this.zoom+=Math.sign(n.deltaY)*.5},{passive:!0});const t=new Map;e.addEventListener("touchstart",n=>{this.touchMode=!0;for(const i of Array.from(n.changedTouches))t.set(i.identifier,{x:i.clientX,y:i.clientY,sx:i.clientX,sy:i.clientY,t:performance.now()})},{passive:!0}),e.addEventListener("touchmove",n=>{for(const i of Array.from(n.changedTouches)){const r=t.get(i.identifier);r&&(this.look.x+=(i.clientX-r.x)*.006,this.look.y+=(i.clientY-r.y)*.006,r.x=i.clientX,r.y=i.clientY)}},{passive:!0}),e.addEventListener("touchend",n=>{for(const i of Array.from(n.changedTouches)){const r=t.get(i.identifier);t.delete(i.identifier),r&&performance.now()-r.t<250&&Math.hypot(i.clientX-r.sx,i.clientY-r.sy)<12&&(this.tapPoint={x:i.clientX,y:i.clientY})}},{passive:!0})}down(e){this.held.has(e)||this.pressed.add(e),this.held.add(e)}up(e){this.held.delete(e)}take(e){const t=this.pressed.has(e);return this.pressed.delete(e),t}peek(e){return this.pressed.has(e)}isHeld(e){return this.held.has(e)}poll(){const e=this.keys;let t=(e.has("KeyD")||e.has("ArrowRight")?1:0)-(e.has("KeyA")||e.has("ArrowLeft")?1:0),n=(e.has("KeyW")||e.has("ArrowUp")?1:0)-(e.has("KeyS")||e.has("ArrowDown")?1:0);t+=this.joy.x,n+=this.joy.y;const i=Math.hypot(t,n);i>1&&(t/=i,n/=i),this.move.x=t,this.move.y=n}endFrame(){this.look.x=this.look.y=0,this.pressed.clear(),this.tapPoint=null,this.zoom=0}clear(){this.pressed.clear(),this.held.clear(),this.joy.x=this.joy.y=0}}class Vv{constructor(){I(this,"ctx",null);I(this,"sfxBus");I(this,"musicBus");I(this,"volume",.7);I(this,"noiseBuf");I(this,"last",new Map)}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e;const t=this.ctx.createDynamicsCompressor();t.connect(this.ctx.destination),this.sfxBus=this.ctx.createGain(),this.sfxBus.gain.value=this.volume,this.sfxBus.connect(t),this.musicBus=this.ctx.createGain(),this.musicBus.connect(t);const n=this.ctx.sampleRate;this.noiseBuf=this.ctx.createBuffer(1,n,this.ctx.sampleRate);const i=this.noiseBuf.getChannelData(0);for(let r=0;r<n;r++)i[r]=Math.random()*2-1}setVolume(e){this.volume=e,this.sfxBus&&(this.sfxBus.gain.value=e)}noise(e,t,n,i,r,o="bandpass",a=0){const l=this.ctx,c=l.createBufferSource();c.buffer=this.noiseBuf;const h=l.createBiquadFilter();h.type=o,h.frequency.setValueAtTime(n,e),h.Q.value=i,a&&h.frequency.exponentialRampToValueAtTime(Math.max(40,n*a),e+t);const u=l.createGain();u.gain.setValueAtTime(r,e),u.gain.exponentialRampToValueAtTime(.001,e+t),c.connect(h).connect(u).connect(this.sfxBus),c.start(e,Math.random()*.5,t+.05)}osc(e,t,n,i,r,o="sine"){const a=this.ctx,l=a.createOscillator();l.type=o,l.frequency.setValueAtTime(n,e),l.frequency.exponentialRampToValueAtTime(Math.max(20,i),e+t);const c=a.createGain();c.gain.setValueAtTime(r,e),c.gain.exponentialRampToValueAtTime(.001,e+t),l.connect(c).connect(this.sfxBus),l.start(e),l.stop(e+t+.02)}play(e,t={}){if(!this.ctx||this.volume<=0)return;const n=this.ctx.currentTime;if((this.last.get(e)??0)>n-.025)return;this.last.set(e,n);const i=t.pitch??1,r=t.gain??1,o=n,a=t.tone??"wood",l={brass:900,wood:650,glass:2400,metal:1500,organic:450,bell:1900}[a];switch(e){case"light":this.noise(o,.08,1800*i,1.2,.35*r,"bandpass",.5),this.osc(o,.06,220*i,90,.25*r,"triangle");break;case"heavy":this.noise(o,.22,900*i,.8,.5*r,"lowpass",.3),this.osc(o,.25,160*i,45,.5*r,"sine");break;case"whoosh":this.noise(o,.18,600*i,2,.25*r,"bandpass",4);break;case"hit":this.noise(o,.09,l*i,3,.45*r,"bandpass",.6),this.osc(o,.08,300*i,120,.3*r,a==="metal"||a==="glass"?"square":"triangle");break;case"hitHeavy":this.noise(o,.3,l*.6*i,1.5,.6*r,"lowpass",.2),this.osc(o,.35,120*i,35,.7*r,"sine"),this.osc(o,.12,l*i,l*.5,.15*r,"sawtooth");break;case"rush":this.noise(o,.05,2200*i,2,.25*r),this.osc(o,.05,260*i,140,.2*r,"triangle");break;case"dodge":this.noise(o,.25,400,1.5,.3*r,"bandpass",5);break;case"parry":this.osc(o,.5,1800,1700,.35*r,"triangle"),this.osc(o,.5,2700,2650,.2*r,"sine"),this.noise(o,.1,5e3,2,.3*r,"highpass");break;case"guard":this.noise(o,.1,700,1,.35*r,"lowpass"),this.osc(o,.1,180,120,.3*r,"square");break;case"summon":this.osc(o,.5,180*i,720*i,.25*r,"sawtooth"),this.noise(o,.5,800,1,.2*r,"bandpass",4),this.osc(o+.1,.5,l*i,l*1.5*i,.12*r,"sine");break;case"dismiss":this.osc(o,.35,700*i,150*i,.2*r,"sawtooth");break;case"skill":this.osc(o,.35,l*.5*i,l*i,.2*r,"square"),this.noise(o,.3,1200,1,.2*r,"bandpass",2);break;case"ult":this.osc(o,1.2,60,240,.5*r,"sawtooth"),this.osc(o,1.2,90,360,.3*r,"square"),this.noise(o,1.2,300,.7,.4*r,"lowpass",6);break;case"break":this.noise(o,.45,500,.8,.6*r,"lowpass",.3),this.noise(o,.2,2500,1,.3*r,"bandpass"),this.osc(o,.3,90,40,.4*r,"sine");break;case"boom":this.noise(o,.9,300,.6,.9*r,"lowpass",.15),this.osc(o,.8,80,25,.9*r,"sine");break;case"shot":this.osc(o,.12,1400*i,300*i,.25*r,"square"),this.noise(o,.08,3e3,2,.2*r,"highpass");break;case"timestop":this.osc(o,1.4,900,60,.45*r,"sine"),this.osc(o,1.4,1350,90,.25*r,"triangle"),this.noise(o,.3,6e3,1,.3*r,"highpass");break;case"timeresume":this.osc(o,.6,60,700,.35*r,"sine");break;case"erase":this.osc(o,1.2,220,110,.35*r,"sawtooth"),this.osc(o,1.2,233,117,.3*r,"sawtooth");break;case"heal":this.osc(o,.4,660,990,.2*r,"sine"),this.osc(o+.1,.4,880,1320,.15*r,"sine");break;case"levelup":[523,659,784,1046].forEach((c,h)=>this.osc(o+h*.09,.3,c,c,.2*r,"square"));break;case"ui":this.osc(o,.05,900,700,.15*r,"square");break;case"uiOk":this.osc(o,.08,700,1200,.18*r,"square");break}}}const Qe=new Vv,ku=2,ro="jbb-save",fo=()=>({version:ku,chars:{},campaign:{cleared:0},bossesCleared:[],bossRushBest:0,stats:{battles:0,maxCombo:0},settings:{quality:matchMedia("(pointer:coarse)").matches?"high":"ultra",sfx:.7,joystickX:.22,joystickY:.78,showHints:!0}}),bn=(s,e,t=-1/0,n=1/0)=>typeof s=="number"&&isFinite(s)?Math.min(n,Math.max(t,s)):e;function Gv(s){var i,r,o;const e=fo();if(!s||typeof s!="object")return e;const t=s;if(t.version===1&&t.settings&&typeof t.settings.volume=="number"&&(t.settings.sfx=t.settings.volume),t.chars&&typeof t.chars=="object")for(const[a,l]of Object.entries(t.chars))!/^[a-z0-9_-]{1,32}$/.test(a)||!l||(e.chars[a]={lv:Math.floor(bn(l.lv,1,1,9999)),exp:bn(l.exp,0,0),costume:Math.floor(bn(l.costume,0,0,9))});e.campaign.cleared=Math.floor(bn((i=t.campaign)==null?void 0:i.cleared,0,0,6)),Array.isArray(t.bossesCleared)&&(e.bossesCleared=t.bossesCleared.filter(a=>typeof a=="string").slice(0,20)),e.bossRushBest=bn(t.bossRushBest,0,0),e.stats.battles=Math.floor(bn((r=t.stats)==null?void 0:r.battles,0,0)),e.stats.maxCombo=Math.floor(bn((o=t.stats)==null?void 0:o.maxCombo,0,0));const n=t.settings??{};return["low","medium","high","ultra"].includes(n.quality)&&(e.settings.quality=n.quality),e.settings.sfx=bn(n.sfx,e.settings.sfx,0,1),e.settings.joystickX=bn(n.joystickX,e.settings.joystickX,.05,.6),e.settings.joystickY=bn(n.joystickY,e.settings.joystickY,.4,.95),typeof n.showHints=="boolean"&&(e.settings.showHints=n.showHints),e}function Wv(){try{const s=localStorage.getItem(ro);return s?Gv(JSON.parse(s)):fo()}catch(s){try{localStorage.setItem(ro+"-corrupt-"+Date.now(),localStorage.getItem(ro)??"")}catch{}return console.warn("저장 데이터 손상 → 기본값으로 복구",s),fo()}}function Fu(s){try{return localStorage.setItem(ro,JSON.stringify({...s,version:ku})),!0}catch(e){return console.warn("자동 저장 실패(저장 공간 부족 또는 비공개 모드)",e),!1}}function hs(s,e){var t;return(t=s.chars)[e]??(t[e]={lv:1,exp:0,costume:0})}function Xv(){const s=fo();return Fu(s),s}const Mh=s=>"#"+s.toString(16).padStart(6,"0"),St=(s,e,t="")=>{const n=document.createElement(s);return n.className=e,n.innerHTML=t,n};class Yv{constructor(e,t){I(this,"root");I(this,"p");I(this,"battle");I(this,"hp");I(this,"hpLag");I(this,"res");I(this,"ult");I(this,"ultBtn",null);I(this,"boss");I(this,"bossFill");I(this,"bossName");I(this,"combo");I(this,"skillEls",[]);I(this,"bars",new Map);I(this,"reticle");I(this,"lagW",1);I(this,"touch",!1);I(this,"onPause",()=>{});this.input=t,this.root=St("div","hud"),e.appendChild(this.root)}setup(e,t){this.p=e,this.battle=t,this.root.innerHTML="",this.bars.clear(),this.touch=this.input.touchMode||matchMedia("(pointer:coarse)").matches,this.root.classList.toggle("touch",this.touch);const n=St("div","hud-top");n.innerHTML=`
      <div class="hud-player">
        <div class="hud-name">${e.def.name}<small>Lv.${e.level}</small></div>
        <div class="bar hp"><i class="lag"></i><i class="fill"></i></div>
        <div class="bar res"><i class="fill" style="background:${Mh(e.def.resource.color)}"></i><span>${e.def.resource.name}</span></div>
        <div class="bar ult"><i class="fill"></i><span>ULT</span></div>
      </div>
      <button class="hud-pause" aria-label="일시정지">II</button>`,this.root.appendChild(n),this.hp=n.querySelector(".hp .fill"),this.hpLag=n.querySelector(".hp .lag"),this.res=n.querySelector(".res .fill"),this.ult=n.querySelector(".ult .fill"),n.querySelector(".hud-pause").addEventListener("click",()=>this.onPause()),this.boss=St("div","hud-boss hidden",'<div class="bn"></div><div class="bar"><i class="fill"></i></div>'),this.bossFill=this.boss.querySelector(".fill"),this.bossName=this.boss.querySelector(".bn"),this.root.appendChild(this.boss),this.combo=St("div","hud-combo"),this.root.appendChild(this.combo),this.reticle=St("div","reticle hidden"),this.root.appendChild(this.reticle),this.buildButtons()}buildButtons(){const e=this.p,t=St("div","hud-skills");this.skillEls=[];const n=["1","2","3","4"];e.def.skills.forEach((r,o)=>{const a=St("button","skill",`<b>${r.name}</b><em>${this.touch?"":n[o]}</em><i class="cd"></i><small>${r.cost?r.cost:""}</small>`);a.setAttribute("aria-label",r.name),this.bindBtn(a,"skill"+(o+1)),t.appendChild(a),this.skillEls.push(a)});const i=St("button","skill ultb",`<b>${e.def.ult.name}</b><em>${this.touch?"":"R"}</em><i class="cd"></i>`);if(i.setAttribute("aria-label","궁극기"),this.bindBtn(i,"ult"),t.appendChild(i),this.ultBtn=i,this.root.appendChild(t),this.touch){const r=St("div","pad"),o=(l,c,h)=>{const u=St("button","pb "+l,c);return u.setAttribute("aria-label",c),this.bindBtn(u,h),r.appendChild(u),u};o("light","약","light"),o("heavy","강","heavy"),o("dodge","회피","dodge"),o("guard","방어","guard").addEventListener("pointerdown",()=>this.input.down("parry")),o("stand",e.stand?"수호령":"호흡","stand"),o("lock","락온","lock"),this.root.appendChild(r),this.buildJoystick()}else{const r=St("div","hud-keys","WASD 이동 · 좌클릭 약 · 우클릭 강 · Space 회피 · Shift 방어 · Q 패링 · E 수호령 · F 점프 · Tab 락온 · Esc 메뉴");this.root.appendChild(r)}}bindBtn(e,t){e.addEventListener("pointerdown",i=>{i.preventDefault(),i.stopPropagation(),this.input.touchMode=this.input.touchMode||i.pointerType==="touch",this.input.down(t),e.classList.add("on"),Qe.unlock()});const n=i=>{i.preventDefault(),this.input.up(t),e.classList.remove("on")};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("pointerleave",n)}buildJoystick(){var h;const e=St("div","joy-zone"),t=St("div","joy"),n=St("div","knob");t.appendChild(n),e.appendChild(t),this.root.appendChild(e);const i=((h=JSON.parse(localStorage.getItem("jbb-save")??"{}"))==null?void 0:h.settings)??{},r=()=>{t.style.left=(i.joystickX??.22)*100+"%",t.style.top=(i.joystickY??.78)*100+"%"};r();let o=-1,a=0,l=0;e.addEventListener("pointerdown",u=>{if(o!==-1)return;o=u.pointerId,e.setPointerCapture(o);const d=e.getBoundingClientRect();a=u.clientX,l=u.clientY,t.style.left=(a-d.left)/d.width*100+"%",t.style.top=(l-d.top)/d.height*100+"%",t.classList.add("on"),Qe.unlock()}),e.addEventListener("pointermove",u=>{if(u.pointerId!==o)return;const d=u.clientX-a,f=u.clientY-l,g=50,_=Math.min(g,Math.hypot(d,f)),p=Math.atan2(f,d);n.style.transform=`translate(${Math.cos(p)*_}px, ${Math.sin(p)*_}px)`,this.input.joy.x=Math.cos(p)*_/g,this.input.joy.y=-(Math.sin(p)*_)/g});const c=u=>{u.pointerId===o&&(o=-1,n.style.transform="",this.input.joy.x=this.input.joy.y=0,t.classList.remove("on"),r())};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c)}update(e){var a,l;const t=this.p,n=this.battle,i=Math.max(0,t.hp/t.maxHp);this.hp.style.width=i*100+"%",this.lagW+=(i-this.lagW)*Math.min(1,e*2.5),this.lagW<i&&(this.lagW=i),this.hpLag.style.width=this.lagW*100+"%",this.hp.classList.toggle("low",i<.3),this.res.style.width=t.res/t.def.resource.max*100+"%",this.ult.style.width=t.ult+"%",this.ult.parentElement.classList.toggle("full",t.ult>=100),(a=this.ultBtn)==null||a.classList.toggle("ready",t.ult>=100),t.def.skills.forEach((c,h)=>{const u=t.cds[c.id]??0,d=this.skillEls[h];d.querySelector(".cd").style.height=(u>0?u/c.cd*100:0)+"%",d.classList.toggle("nores",t.res<c.cost)}),this.ultBtn.querySelector(".cd").style.height=100-t.ult+"%",t.stats.combo>=2?(this.combo.innerHTML=`<b>${t.stats.combo}</b> HIT`,this.combo.classList.add("on")):this.combo.classList.remove("on");const r=n.world.fighters.find(c=>c.def.kind==="boss"&&c.team==="enemy"&&(c.alive||c.removeT<2));this.boss.classList.toggle("hidden",!r),r&&(this.bossName.textContent=`${r.def.name}${r.def.phases?"  "+"◆".repeat(r.phase+1)+"◇".repeat(r.def.phases.length-r.phase):""}`,this.bossFill.style.width=Math.max(0,r.hp/r.maxHp)*100+"%");for(const c of n.world.fighters){if(c.team!=="enemy"||c.def.kind==="boss")continue;let h=this.bars.get(c);h||(h=St("div","ebar","<i></i>"),this.root.appendChild(h),this.bars.set(c,h));const u=n.toScreen(c.pos.clone().setY(c.pos.y+c.height+.35));if(!u||!c.alive){h.style.display="none";continue}h.style.display="",h.style.transform=`translate(${u.x-30}px, ${u.y}px)`,h.firstChild.style.width=c.hp/c.maxHp*100+"%";const d=c.status;h.dataset.s=d.stun||d.seal?"기절":d.confuse?"혼란":d.freeze?"동결":d.overload?"폭주":d.root?"속박":""}for(const[c,h]of this.bars)n.world.fighters.includes(c)||(h.remove(),this.bars.delete(c));const o=t.lockOn&&((l=t.target)!=null&&l.alive)?t.target:null;if(this.reticle.classList.toggle("hidden",!o),o){const c=n.toScreen(o.pos.clone().setY(o.pos.y+o.height*.55));c&&(this.reticle.style.transform=`translate(${c.x}px, ${c.y}px)`)}}banner(e,t=""){const n=St("div","banner",`<b>${e}</b>${t?`<span>${t}</span>`:""}`);this.root.appendChild(n),setTimeout(()=>n.remove(),2200)}story(e){if(!e)return;const t=St("div","story",e);this.root.appendChild(t),setTimeout(()=>t.remove(),4200)}bossIntro(e,t,n){const i=St("div","boss-intro",`<div class="bi-title">${t}</div><div class="bi-name">${e}</div>${n?`<div class="bi-line">「${n}」</div>`:""}`);this.root.appendChild(i),setTimeout(()=>i.remove(),3300)}mangaPanels(e,t){const n=Mh(e.def.hitColor),i=St("div","manga",`
      <div class="mp p1" style="--c:${n}"><span>${e.def.name}</span></div>
      <div class="mp p2" style="--c:${n}"><span>${e.def.stand?e.def.stand.name:"호흡"}</span></div>
      <div class="mp p3" style="--c:${n}"><b>${e.def.ult.name}</b></div>`);i.dataset.kind=t,this.root.appendChild(i),setTimeout(()=>i.remove(),1500)}hurt(){this.root.classList.remove("hurt"),this.root.offsetWidth,this.root.classList.add("hurt")}deny(e){const t=e<0?this.ultBtn:this.skillEls[e];t&&(t.classList.remove("deny"),t.offsetWidth,t.classList.add("deny"))}clear(){this.root.innerHTML="",this.bars.clear()}}const Rs=["hips","spine","chest","neck","head","leftShoulder","rightShoulder","leftUpperArm","rightUpperArm","leftLowerArm","rightLowerArm","leftHand","rightHand","leftUpperLeg","rightUpperLeg","leftLowerLeg","rightLowerLeg","leftFoot","rightFoot"],qv=(()=>{const s=new Uint8Array([70,70,70,255,160,160,160,255,255,255,255,255]),e=new Ll(s,3,1,$t);return e.minFilter=e.magFilter=Ot,e.needsUpdate=!0,e})(),po=new Map;function Jn(s,e={}){const t=`t${s}_${e.rim??.35}_${e.spec??.25}_${e.emissive??0}`;let n=po.get(t);if(n)return n;n=new mr({color:s,gradientMap:qv,emissive:e.emissive??0});const i=e.rim??.35,r=e.spec??.25;return n.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 vdir = normalize(vViewPosition);
      float fres = pow(1.0 - clamp(dot(normal, vdir), 0.0, 1.0), 3.0);
      outgoingLight += vec3(${i.toFixed(3)}) * smoothstep(0.45, 0.6, fres) * diffuseColor.rgb * 1.4;
      float hl = dot(normal, normalize(vec3(0.35, 0.75, 0.55)));
      outgoingLight += vec3(${r.toFixed(3)}) * step(0.93, hl);
      #include <opaque_fragment>`)},n.customProgramCacheKey=()=>t,po.set(t,n),n}const Ou=s=>e=>{e.vertexShader=e.vertexShader.replace("#include <skinning_vertex>",`#include <skinning_vertex>
    #ifdef USE_SKINNING
      transformed += normalize(objectNormal) * ${s.toFixed(4)};
    #else
      transformed += normalize(normal) * ${s.toFixed(4)};
    #endif`)};function Bu(s=.018,e=1118481){const t=`o${s}_${e}`;let n=po.get(t);return n||(n=new ot({color:e,side:Dt}),n.onBeforeCompile=Ou(s),n.customProgramCacheKey=()=>t,po.set(t,n),n)}function la(s,e,t){return new Lt({uniforms:{uColor:{value:new Me(s)},uOpacity:{value:e},uGlow:{value:t},uTime:{value:0},uFade:{value:1}},vertexShader:`
      #include <common>
      #include <skinning_pars_vertex>
      varying vec3 vN; varying vec3 vV; varying float vY;
      void main(){
        #include <beginnormal_vertex>
        #include <skinbase_vertex>
        #include <skinnormal_vertex>
        #include <defaultnormal_vertex>
        #include <begin_vertex>
        #include <skinning_vertex>
        #include <project_vertex>
        vN = normalize(transformedNormal); vV = normalize(-mvPosition.xyz); vY = (modelMatrix * vec4(transformed,1.0)).y;
      }`,fragmentShader:`
      uniform vec3 uColor; uniform float uOpacity; uniform float uGlow; uniform float uTime; uniform float uFade;
      varying vec3 vN; varying vec3 vV; varying float vY;
      void main(){
        float nd = clamp(dot(vN, vV), 0.0, 1.0);
        float fres = pow(1.0 - nd, 2.2);
        float band = step(0.5, nd) * 0.25 + 0.55;                       // 셀 톤
        float scan = 0.06 * sin(vY * 40.0 - uTime * 6.0);                // 흐르는 에너지 결
        vec3 col = uColor * band + uColor * fres * (1.2 + uGlow) + vec3(1.0) * smoothstep(0.75, 0.95, fres) * 0.5;
        col += uColor * uGlow * 0.35;
        float a = clamp(uOpacity * (0.55 + fres * 0.9) + scan, 0.0, 1.0) * uFade;
        gl_FragColor = vec4(col, a);
      }`,transparent:!0,depthWrite:!1,depthFunc:Li})}const jv=new ot({colorWrite:!1});function $v(s){const e=new ot({color:s,side:Dt,transparent:!0,opacity:.55,depthWrite:!1});return e.onBeforeCompile=Ou(.024),e.customProgramCacheKey=()=>"so",e}const Kv=s=>new ot({color:s,transparent:!0,opacity:.35,depthWrite:!1,blending:Yn});function zu(s,e="toon",t=16777215,n=.6,i=.6){const r=s.height,o=s.bulk,a=.36*s.shoulder*r/1.8,l=r*s.leg,c=l*.5,h=l*.44,u=r*.32,d=r*.18,f=r*.16,g=new xt,_=(te,b,x,F,X=0)=>{const q=new Cl;return q.name=te,q.position.set(x,F,X),b.add(q),q},p=_("hips",g,0,l+.03),m=_("spine",p,0,u*.28),y=_("chest",m,0,u*.34),M=_("neck",y,0,u*.38),v=_("head",M,0,r*.045),U=_("leftShoulder",y,a*.45,u*.3),E=_("rightShoulder",y,-a*.45,u*.3),R=_("leftUpperArm",U,a*.55,0),C=_("rightUpperArm",E,-a*.55,0),A=_("leftLowerArm",R,0,-d),S=_("rightLowerArm",C,0,-d),P=_("leftHand",A,0,-f),H=_("rightHand",S,0,-f),O=.1*r/1.8*Math.max(.9,o),j=_("leftUpperLeg",p,O,-.04),J=_("rightUpperLeg",p,-O,-.04),Y=_("leftLowerLeg",j,0,-c),ee=_("rightLowerLeg",J,0,-c),W=_("leftFoot",Y,0,-h),pe=_("rightFoot",ee,0,-h),fe={hips:p,spine:m,chest:y,neck:M,head:v,leftShoulder:U,rightShoulder:E,leftUpperArm:R,rightUpperArm:C,leftLowerArm:A,rightLowerArm:S,leftHand:P,rightHand:H,leftUpperLeg:j,rightUpperLeg:J,leftLowerLeg:Y,rightLowerLeg:ee,leftFoot:W,rightFoot:pe},Re={};for(const te of Rs)Re[te]=fe[te].position.clone();g.updateMatrixWorld(!0);const He=new bo(Rs.map(te=>fe[te])),et=te=>He.bones.indexOf(te),$=[];let K;if(e==="toon")K={body:Jn(s.wood,{rim:.3,spec:.3}),joint:Jn(s.joint,{rim:.5,spec:.6}),accent:Jn(s.accent,{rim:.35,spec:.15}),line:Bu(.016*r/1.8),depth:!1};else{const te=la(t,n,i),b=la(new Me(t).offsetHSL(0,0,.2).getHex(),n+.1,i+.3),x=la(s.accent,n+.05,i);$.push(te,b,x),K={body:te,joint:b,accent:x,line:$v(t),depth:!0},$.push(K.line)}const Se=[],he=(te,b,x=!0)=>{te.castShadow=e==="toon",Se.push(te);const F=te.geometry,X=(V,me)=>{const ne=b?new so(F,V):new Fe(F,V);return b&&ne.bind(He,te.bindMatrix),ne.renderOrder=me,ne.frustumCulled=!1,ne},q=te.parent??g;if(K.depth){const V=X(jv,9);q.add(V),te.renderOrder=10}x&&K.line&&q.add(X(K.line,K.depth?11:0)),te.frustumCulled=!1},Ne=(te,b,x,F,X,q=1,V=1,me=14)=>{const ne=te.map(L=>L.getWorldPosition(new T)),ce=[],ke=22;for(let L=0;L<=ke;L++){const re=L/ke;ce.push(new se(Math.max(.001,F(re)),b+(x-b)*re))}const Z=new lr(ce,me);Z.scale(q,1,V),Z.translate(ne[0].x,0,ne[0].z);const ge=Z.attributes.position,xe=ge.count,be=new Uint16Array(xe*4),ie=new Float32Array(xe*4),Ue=ne[1].y,De=.05*r;for(let L=0;L<xe;L++){const re=Ui.smoothstep(ge.getY(L),Ue-De,Ue+De);be[L*4]=et(te[0]),be[L*4+1]=et(te[1]),ie[L*4]=re,ie[L*4+1]=1-re}Z.setAttribute("skinIndex",new co(be,4)),Z.setAttribute("skinWeight",new $e(ie,4));const Be=new so(Z,X);return g.add(Be),Be.bind(He),he(Be,!0),Be},ae=(te,b,x,F=0,X=0,q=0,V=!0)=>{const me=new Fe(b,x);return me.position.set(F,X,q),te.add(me),he(me,!1,V),me},Le=(te,b=1,x=1,F=1)=>{const X=new xn(te,18,14);return X.scale(b,x,F),X},dt=p.getWorldPosition(new T).y,Ze=M.getWorldPosition(new T).y,Je=.15*r/1.8*o;k();function k(){const te=[p,m,y],b=te.map(xe=>xe.getWorldPosition(new T).y),x=dt-.06*r,F=Ze-.01,X=24,q=[];for(let xe=0;xe<=X;xe++){const be=xe/X,ie=Je*(.95-.28*Math.sin(Math.min(1,be/.45)*Math.PI)*(be<.45?1:0)+(be>.4?.32*Math.sin((be-.4)/.6*Math.PI*.75)*s.shoulder:0))*(be>.92?1-(be-.92)*6:1);q.push(new se(Math.max(.01,ie),x+(F-x)*be))}const V=new lr(q,18);V.scale(1.25,1,.78);const me=V.attributes.position,ne=me.count,ce=new Uint16Array(ne*4),ke=new Float32Array(ne*4),Z=.06*r;for(let xe=0;xe<ne;xe++){const be=me.getY(xe);let ie=0;be>b[1]&&(ie=1),be>b[2]&&(ie=2);let Ue=ie,De=ie,Be=0;ie<2&&b[ie+1]-be<Z?(De=ie+1,Be=.5*(1-(b[ie+1]-be)/Z)):ie>0&&be-b[ie]<Z&&(De=ie-1,Be=.5*(1-(be-b[ie])/Z)),ce[xe*4]=et(te[Ue]),ce[xe*4+1]=et(te[De]),ke[xe*4]=1-Be,ke[xe*4+1]=Be}V.setAttribute("skinIndex",new co(ce,4)),V.setAttribute("skinWeight",new $e(ke,4));const ge=new so(V,K.body);g.add(ge),ge.bind(He),he(ge,!0)}ae(p,Le(Je*1.05,1.25,.7,.85),K.body,0,-.03*r,0),ae(m,Le(Je*.62),K.joint,0,-.01,0,!1),ae(M,new qt(.035*r/1.8*o,.045*r/1.8*o,r*.06,10),K.body,0,.01,0),ae(M,Le(.04*r/1.8*o),K.joint,0,-.012,0,!1);const we=.105*r/1.8*s.head;ae(v,Le(we,.88,1.12,.98),K.body,0,we*.95,.008),ae(v,new mn(we*.9,we*.07,6,28),K.accent,0,we*1.3,.008,!1).rotation.set(Math.PI/2-.12,0,0);for(const te of[1,-1])ae(v,Le(we*.13,1.2,.6,.5),K.joint,te*we*.33,we*.98,we*.86,!1);const qe=(te,b,x)=>b+(x-b)*te;for(const te of[1,-1]){const b=te>0?"left":"right",x=fe[`${b}UpperArm`],F=fe[`${b}LowerArm`],X=fe[`${b}Hand`],q=fe[`${b}UpperLeg`],V=fe[`${b}LowerLeg`],me=fe[`${b}Foot`],ne=x.getWorldPosition(new T).y,ce=F.getWorldPosition(new T).y,ke=X.getWorldPosition(new T).y,Z=.045*r/1.8*o;Ne([x,F],ke+.01,ne-.01,Be=>{const L=Be<(ce-ke)/(ne-ke),re=L?Be/((ce-ke)/(ne-ke)):(Be-(ce-ke)/(ne-ke))/(1-(ce-ke)/(ne-ke));return(L?qe(re,Z*.62,Z*.95):qe(re,Z*.8,Z*1.12))*(.82+.18*Math.sin(re*Math.PI))},K.body),ae(x,Le(Z*1.25),K.joint,0,0,0,!1),ae(F,Le(Z*.9),K.joint,0,0,0,!1),ae(X,Le(Z*.65),K.joint,0,.005,0,!1);const ge=ae(X,Le(Z*.95,.75,1.3,1.05),K.body,0,-Z*1.05,.004);ae(ge,Le(Z*.38,1,1.4,1),K.body,te*Z*.55,Z*.25,Z*.45,!1);const xe=q.getWorldPosition(new T).y,be=V.getWorldPosition(new T).y,ie=me.getWorldPosition(new T).y,Ue=.068*r/1.8*o;Ne([q,V],ie+.02,xe+.03,Be=>{const L=(be-ie)/(xe-ie),re=Be<L,G=re?Be/L:(Be-L)/(1-L);return(re?qe(G,Ue*.55,Ue*.9):qe(G,Ue*.85,Ue*1.12))*(.84+.16*Math.sin(G*Math.PI))},K.body),ae(V,Le(Ue*.82),K.joint,0,0,0,!1),ae(q,Le(Ue*.95),K.joint,0,0,0,!1),ae(me,Le(Ue*.55),K.joint,0,0,0,!1);const De=new Dl(Ue*.5,Ue*1.6,4,10);De.rotateX(Math.PI/2),De.scale(1,.62,1),ae(me,De,K.body,0,-Ue*.42,Ue*.65)}const Ie=K.accent,Pe=K.joint,ht=K.body;for(const te of s.extras)switch(te){case"scarf":{ae(M,new mn(.06*r/1.8*o,.028*r/1.8,8,16),Ie,0,0,0).rotation.x=Math.PI/2,ae(y,new ti(.06,.32*r/1.8,.02),Ie,.06,u*.42,-Je*.85).rotation.set(.35,0,.12);break}case"cape":case"coat":{const b=te==="coat",x=new qt(Je*1.05,Je*(b?1.7:1.5),(b?.62:.5)*r,16,1,!0,Math.PI*(b?.2:.5),Math.PI*(b?1.6:1));x.translate(0,-(b?.31:.25)*r,0);const F=ae(y,x,Ie,0,u*.36,-.01);F.material.side=Ut,F.scale.set(1.25,1,.9);break}case"sash":{const b=ae(m,new mn(Je*1,.03*r/1.8,6,20),Ie);b.rotation.x=Math.PI/2,b.scale.set(1.2,.8,1);break}case"belt":{const b=ae(p,new mn(Je*1.08,.022*r/1.8,6,20),Ie,0,0,0);b.rotation.x=Math.PI/2,b.scale.set(1.2,.8,1);break}case"hat":{ae(v,new qt(we*.78,we*.85,we*.7,18),Ie,0,we*2,0),ae(v,new qt(we*1.45,we*1.45,we*.06,24),Ie,0,we*1.68,0);break}case"crest":ae(v,new Gt(we*.22,we*.9,4),Ie,0,we*2.1,-we*.1).rotation.x=-.4;break;case"horns":for(const b of[1,-1])ae(v,new Gt(we*.13,we*.8,8),Pe,b*we*.55,we*1.85,0).rotation.z=-b*.5;break;case"visor":ae(v,new ti(we*1.6,we*.28,we*.3),Ie,0,we*1.05,we*.78);break;case"pads":for(const b of[1,-1])ae(b>0?R:C,Le(.075*r/1.8*o,1.3,.75,1.15),Ie,b*.02,.03,0);break;case"gauntlet":for(const b of[1,-1])ae(b>0?A:S,new qt(.058*r/1.8*o,.05*r/1.8*o,f*.55,10),Ie,0,-f*.6,0);break;case"kneepads":for(const b of[1,-1])ae(b>0?Y:ee,Le(.07*r/1.8*o,1,1.1,.8),Ie,0,0,.03);break;case"mohawk":for(let b=0;b<5;b++)ae(v,new Gt(we*.16,we*(.55+.1*Math.sin(b)),5),Ie,0,we*1.85-Math.abs(b-2)*we*.12,we*(.5-b*.28)).rotation.x=-.3-b*.18;break;case"topknot":ae(v,Le(we*.35),Ie,0,we*2,-we*.35);break;case"collar":{const b=ae(y,new qt(.1*r/1.8*o,.13*r/1.8*o,.1*r/1.8,14,1,!0),Ie,0,u*.42,0);b.material.side=Ut;break}case"wings":for(const b of[1,-1])ae(y,new Gt(.12,.7*r/1.8,3),Ie,b*.12,u*.2,-Je).rotation.set(-.6,0,-b*1);break;case"tail":{let b=p;for(let x=0;x<4;x++){const F=ae(b,new Gt(.07*(1-x*.2)*r/1.8,.28*r/1.8,8),ht,0,x===0?-.02:-.12*r/1.8,x===0?-Je:-.06);F.rotation.x=x===0?-2.2:.25,b=F}break}case"jaw":ae(v,new Gt(we*.5,we*1.4,6),ht,0,we*.7,we*1).rotation.x=Math.PI/2;break;case"spikes":for(let b=0;b<4;b++)ae(y,new Gt(.03,.14,6),Pe,(b-1.5)*.06,u*.2,-Je*.9).rotation.x=-1.9;break;case"halo":ae(v,new mn(we*.9,we*.05,6,30),Pe,0,we*2.4,-we*.2,!1).rotation.x=Math.PI/2.4;break;case"fins":for(const b of[1,-1])ae(b>0?A:S,new Gt(.03,.18*r/1.8,4),Ie,b*.05,-f*.4,-.02).rotation.z=b*1.2;break}return{root:g,bones:fe,rest:Re,meshes:Se,materials:$,height:r}}const mt={leftUpperLeg:[-18,0,5],leftLowerLeg:[24,0,0],rightUpperLeg:[12,0,-5],rightLowerLeg:[20,0,0],leftFoot:[-6,0,0],rightFoot:[-8,0,0]},hn={leftUpperLeg:[-28,0,14],leftLowerLeg:[44,0,0],rightUpperLeg:[-20,0,-14],rightLowerLeg:[40,0,0],leftFoot:[-14,0,0],rightFoot:[-14,0,0]},Sn={leftUpperArm:[-50,0,15],leftLowerArm:[-115,0,0]},En={stance_boxer:{...mt,...Sn,rightUpperArm:[-45,0,-14],rightLowerArm:[-122,0,0],chest:[4,12,0],head:[6,-8,0],root:[-.05,6,-10]},stance_gentle:{...mt,leftUpperArm:[-38,0,12],leftLowerArm:[-72,0,0],rightUpperArm:[-22,0,-10],rightLowerArm:[-64,0,0],chest:[-3,8,0],head:[-2,-6,0],root:[-.03,0,-6]},stance_cool:{...mt,leftUpperArm:[8,0,12],leftLowerArm:[-35,0,0],rightUpperArm:[-30,0,-8],rightLowerArm:[-95,0,20],chest:[-6,-6,0],head:[-4,10,4],root:[-.02,-4,4]},stance_brawler:{...hn,leftUpperArm:[-32,0,26],leftLowerArm:[-92,0,0],rightUpperArm:[-28,0,-26],rightLowerArm:[-96,0,0],spine:[10,0,0],chest:[6,10,0],head:[-6,0,0],root:[-.1,10,-8]},stance_elegant:{...mt,leftUpperArm:[6,0,16],leftLowerArm:[-20,0,0],rightUpperArm:[-34,0,-6],rightLowerArm:[-118,0,34],chest:[-4,18,0],head:[-3,-14,-4],root:[-.02,-2,-16]},stance_gunslinger:{...mt,leftUpperArm:[-28,0,14],leftLowerArm:[-50,0,0],rightUpperArm:[-8,0,-22],rightLowerArm:[-34,0,0],chest:[2,14,0],head:[2,-10,0],root:[-.04,4,-12]},stance_beast:{...hn,leftUpperArm:[-58,0,22],leftLowerArm:[-42,0,0],rightUpperArm:[-58,0,-22],rightLowerArm:[-42,0,0],spine:[24,0,0],chest:[16,0,0],head:[-30,0,0],root:[-.16,18,0]},stance_regal:{...mt,leftUpperArm:[-36,0,-18],leftLowerArm:[-108,0,0],rightUpperArm:[-36,0,18],rightLowerArm:[-104,0,0],chest:[-8,0,0],head:[-8,0,0],root:[0,-6,0]},jab_R:{...mt,...Sn,rightUpperArm:[-88,-5,-5],rightLowerArm:[-5,0,0],chest:[0,26,0],spine:[5,10,0],root:[-.05,8,10]},cross_R:{...mt,...Sn,rightUpperArm:[-90,0,-2],rightLowerArm:[-2,0,0],chest:[4,40,0],spine:[8,16,0],root:[-.07,12,22]},hook_R:{...mt,...Sn,rightUpperArm:[-30,0,-82],rightLowerArm:[-92,0,0],chest:[0,46,0],spine:[6,12,0],root:[-.06,8,26]},wind_R:{...mt,leftUpperArm:[-62,0,10],leftLowerArm:[-58,0,0],rightUpperArm:[26,0,-26],rightLowerArm:[-112,0,0],chest:[-2,-36,0],root:[-.07,0,-22]},straight_R:{leftUpperLeg:[-42,0,5],leftLowerLeg:[42,0,0],rightUpperLeg:[26,0,-5],rightLowerLeg:[10,0,0],leftUpperArm:[12,0,20],leftLowerArm:[-82,0,0],rightUpperArm:[-93,0,0],rightLowerArm:[0,0,0],chest:[4,46,0],spine:[10,16,0],root:[-.13,18,26]},upperPrep_R:{leftUpperLeg:[-46,0,6],leftLowerLeg:[72,0,0],rightUpperLeg:[-10,0,-6],rightLowerLeg:[62,0,0],...Sn,rightUpperArm:[22,0,-16],rightLowerArm:[-102,0,0],chest:[10,-20,0],root:[-.2,16,-12]},upper_R:{leftUpperLeg:[-10,0,4],leftLowerLeg:[6,0,0],rightUpperLeg:[10,0,-4],rightLowerLeg:[6,0,0],leftUpperArm:[-20,0,20],leftLowerArm:[-90,0,0],rightUpperArm:[-152,0,-10],rightLowerArm:[-70,0,0],chest:[-12,30,0],spine:[-8,0,0],root:[.03,-8,16]},hammerUp_R:{...mt,rightUpperArm:[-172,0,-10],rightLowerArm:[-40,0,0],leftUpperArm:[-152,0,10],leftLowerArm:[-40,0,0],spine:[-12,0,0],chest:[-6,0,0],root:[0,-8,0]},hammer_R:{...hn,rightUpperArm:[-42,0,-5],rightLowerArm:[-10,0,0],leftUpperArm:[-42,0,5],leftLowerArm:[-10,0,0],spine:[30,0,0],chest:[12,0,0],root:[-.17,22,0]},palm_R:{...mt,...Sn,rightUpperArm:[-86,0,-5],rightLowerArm:[-4,0,0],rightHand:[70,0,0],chest:[2,30,0],spine:[6,10,0],root:[-.1,14,16]},palms:{...hn,leftUpperArm:[-86,0,-8],leftLowerArm:[-4,0,0],rightUpperArm:[-86,0,8],rightLowerArm:[-4,0,0],leftHand:[70,0,0],rightHand:[70,0,0],spine:[8,0,0],root:[-.12,12,0]},shoot_R:{...mt,leftUpperArm:[-22,0,16],leftLowerArm:[-62,0,0],rightUpperArm:[-91,0,0],rightLowerArm:[0,0,0],chest:[0,16,0],head:[0,-6,0],root:[-.03,2,12]},aim_R:{...mt,leftUpperArm:[-82,0,-16],leftLowerArm:[-40,0,0],rightUpperArm:[-92,0,0],rightLowerArm:[0,0,0],chest:[0,26,0],head:[4,-10,0],root:[-.05,4,18]},chopPrep_R:{...mt,...Sn,rightUpperArm:[-60,0,-92],rightLowerArm:[-32,0,0],chest:[0,-32,0],root:[-.04,0,-18]},chop_R:{...mt,leftUpperArm:[-20,0,30],leftLowerArm:[-60,0,0],rightUpperArm:[-82,0,12],rightLowerArm:[-20,0,0],chest:[4,42,0],spine:[8,10,0],root:[-.06,8,24]},clawPrep_R:{...hn,...Sn,rightUpperArm:[-122,0,-72],rightLowerArm:[-52,0,0],chest:[-4,-32,0],spine:[-6,0,0],root:[-.06,0,-18]},claw_R:{...hn,leftUpperArm:[-30,0,30],leftLowerArm:[-70,0,0],rightUpperArm:[-78,0,26],rightLowerArm:[-30,0,0],chest:[8,46,0],spine:[16,0,0],root:[-.12,18,26]},throwPrep_R:{...mt,leftUpperArm:[-82,0,10],leftLowerArm:[-10,0,0],rightUpperArm:[-152,0,-30],rightLowerArm:[-102,0,0],chest:[-4,-32,0],root:[-.04,-6,-26]},throw_R:{...mt,leftUpperArm:[-10,0,30],leftLowerArm:[-50,0,0],rightUpperArm:[-62,0,-10],rightLowerArm:[-8,0,0],chest:[6,42,10],spine:[16,0,0],root:[-.09,16,26]},rushA:{...hn,rightUpperArm:[-90,-10,0],rightLowerArm:[0,0,0],leftUpperArm:[-60,0,22],leftLowerArm:[-104,0,0],chest:[6,22,0],spine:[10,0,0],root:[-.08,10,6]},kickPrep_R:{...Sn,rightUpperArm:[-40,0,-20],rightLowerArm:[-100,0,0],leftUpperLeg:[-6,0,4],leftLowerLeg:[20,0,0],rightUpperLeg:[-72,0,0],rightLowerLeg:[104,0,0],root:[0,-5,0]},kick_R:{leftUpperArm:[-30,0,42],leftLowerArm:[-60,0,0],rightUpperArm:[-30,0,-42],rightLowerArm:[-60,0,0],leftUpperLeg:[-4,0,4],leftLowerLeg:[16,0,0],rightUpperLeg:[-96,0,0],rightLowerLeg:[4,0,0],rightFoot:[-20,0,0],spine:[-6,0,0],root:[.02,-16,0]},round_R:{leftUpperArm:[-20,0,50],leftLowerArm:[-50,0,0],rightUpperArm:[-10,0,-40],rightLowerArm:[-80,0,0],leftUpperLeg:[-6,0,6],leftLowerLeg:[14,0,0],rightUpperLeg:[-78,0,-72],rightLowerLeg:[10,0,0],spine:[-10,0,-12],root:[.02,-16,62]},sweep_R:{leftUpperArm:[-30,0,40],leftLowerArm:[-40,0,0],rightUpperArm:[-60,0,-30],rightLowerArm:[-30,0,0],leftUpperLeg:[-82,0,10],leftLowerLeg:[140,0,0],rightUpperLeg:[-62,0,-52],rightLowerLeg:[6,0,0],spine:[16,0,0],root:[-.42,12,40]},knee_R:{leftUpperArm:[-72,0,10],leftLowerArm:[-62,0,0],rightUpperArm:[-72,0,-10],rightLowerArm:[-62,0,0],leftUpperLeg:[4,0,4],leftLowerLeg:[10,0,0],rightUpperLeg:[-112,0,0],rightLowerLeg:[132,0,0],spine:[10,0,0],root:[0,10,0]},diveKick:{leftUpperArm:[30,0,30],leftLowerArm:[-30,0,0],rightUpperArm:[30,0,-30],rightLowerArm:[-30,0,0],rightUpperLeg:[-30,0,0],rightLowerLeg:[0,0,0],leftUpperLeg:[-92,0,0],leftLowerLeg:[122,0,0],root:[0,32,0]},charge:{...hn,leftUpperArm:[10,0,26],leftLowerArm:[-30,0,0],rightUpperArm:[10,0,-26],rightLowerArm:[-30,0,0],spine:[-10,0,0],chest:[-8,0,0],head:[-16,0,0],root:[-.16,4,0]},pose_A:{...mt,leftUpperArm:[-76,0,-26],leftLowerArm:[-100,0,0],rightUpperArm:[-76,0,26],rightLowerArm:[-100,0,0],head:[12,0,0],spine:[6,0,0],root:[-.05,6,0]},pose_B:{leftUpperLeg:[-6,0,12],leftLowerLeg:[6,0,0],rightUpperLeg:[-6,0,-12],rightLowerLeg:[6,0,0],leftUpperArm:[-22,0,82],leftLowerArm:[-20,0,0],rightUpperArm:[-22,0,-82],rightLowerArm:[-20,0,0],chest:[-12,0,0],head:[-12,0,0],root:[0,-6,0]},pose_point:{leftUpperLeg:[-24,0,4],leftLowerLeg:[10,0,0],rightUpperLeg:[8,20,-8],rightLowerLeg:[16,0,0],rightUpperArm:[-102,0,-20],rightLowerArm:[0,0,0],leftUpperArm:[12,0,14],leftLowerArm:[-92,0,0],chest:[-4,22,6],head:[-4,16,8],root:[0,-3,16]},slamPrep:{...mt,leftUpperArm:[-172,0,16],leftLowerArm:[-30,0,0],rightUpperArm:[-172,0,-16],rightLowerArm:[-30,0,0],spine:[-12,0,0],root:[.05,-10,0]},slam:{leftUpperLeg:[-52,0,12],leftLowerLeg:[82,0,0],rightUpperLeg:[-52,0,-12],rightLowerLeg:[82,0,0],leftUpperArm:[-30,0,10],leftLowerArm:[-10,0,0],rightUpperArm:[-30,0,-10],rightLowerArm:[-10,0,0],spine:[36,0,0],chest:[16,0,0],root:[-.32,26,0]},guard:{...hn,leftUpperArm:[-96,0,-24],leftLowerArm:[-112,0,0],rightUpperArm:[-96,0,24],rightLowerArm:[-112,0,0],head:[12,0,0],spine:[10,0,0],root:[-.1,8,0]},parry_R:{...mt,leftUpperArm:[-50,0,20],leftLowerArm:[-100,0,0],rightUpperArm:[-102,0,-62],rightLowerArm:[-62,0,0],chest:[-4,-32,0],root:[-.06,-2,-22]},lunge:{leftUpperLeg:[-62,0,8],leftLowerLeg:[62,0,0],rightUpperLeg:[42,0,-8],rightLowerLeg:[12,0,0],leftUpperArm:[-92,0,15],leftLowerArm:[-12,0,0],rightUpperArm:[-92,0,-15],rightLowerArm:[-12,0,0],spine:[16,0,0],head:[-26,0,0],root:[-.22,40,0]},taunt:{...mt,leftUpperArm:[6,0,14],leftLowerArm:[-40,0,0],rightUpperArm:[-70,0,-10],rightLowerArm:[-62,0,0],rightHand:[60,0,0],chest:[-6,10,0],head:[-8,12,6],root:[0,-6,8]},jumpUp:{leftUpperLeg:[-72,0,6],leftLowerLeg:[112,0,0],rightUpperLeg:[-52,0,-6],rightLowerLeg:[92,0,0],leftUpperArm:[-122,0,22],leftLowerArm:[-30,0,0],rightUpperArm:[-122,0,-22],rightLowerArm:[-30,0,0],root:[0,-5,0]},fall:{leftUpperLeg:[-22,0,6],leftLowerLeg:[32,0,0],rightUpperLeg:[10,0,-6],rightLowerLeg:[22,0,0],leftUpperArm:[-100,0,50],leftLowerArm:[-20,0,0],rightUpperArm:[-100,0,-50],rightLowerArm:[-20,0,0],root:[0,4,0]},land:{...hn,leftUpperArm:[-30,0,30],leftLowerArm:[-40,0,0],rightUpperArm:[-30,0,-30],rightLowerArm:[-40,0,0],spine:[20,0,0],root:[-.28,18,0]},dodge:{...hn,...Sn,rightUpperArm:[-50,0,-20],rightLowerArm:[-110,0,0],spine:[18,0,0],head:[10,0,0],root:[-.22,16,0]},hitF:{...mt,leftUpperArm:[-30,0,46],leftLowerArm:[-40,0,0],rightUpperArm:[-30,0,-46],rightLowerArm:[-40,0,0],spine:[-20,0,0],chest:[-16,0,0],head:[-26,0,0],root:[-.02,-12,0]},knock:{leftUpperLeg:[-42,0,6],leftLowerLeg:[32,0,0],rightUpperLeg:[-20,0,-6],rightLowerLeg:[22,0,0],leftUpperArm:[-150,0,40],leftLowerArm:[-20,0,0],rightUpperArm:[-150,0,-40],rightLowerArm:[-20,0,0],spine:[-20,0,0],head:[-20,0,0],root:[0,-36,0]},down:{leftUpperArm:[-160,0,20],rightUpperArm:[-160,0,-20],leftUpperLeg:[0,0,6],rightUpperLeg:[0,0,-6],leftLowerLeg:[6,0,0],rightLowerLeg:[6,0,0],head:[-10,0,0],root:[-.82,-88,0]},defeat:{leftUpperLeg:[-90,0,5],leftLowerLeg:[92,0,0],rightUpperLeg:[10,0,-5],rightLowerLeg:[122,0,0],leftUpperArm:[10,0,5],leftLowerArm:[-10,0,0],rightUpperArm:[10,0,-5],rightLowerArm:[-10,0,0],spine:[30,0,0],head:[30,0,0],root:[-.46,20,0]},victory_point:{leftUpperLeg:[-24,0,4],leftLowerLeg:[10,0,0],rightUpperLeg:[8,20,-8],rightLowerLeg:[16,0,0],rightUpperArm:[-130,0,-20],rightLowerArm:[0,0,0],leftUpperArm:[12,0,14],leftLowerArm:[-92,0,0],chest:[-10,22,6],head:[-14,16,8],root:[0,-6,16]},victory_fist:{...mt,rightUpperArm:[-172,0,-10],rightLowerArm:[-20,0,0],leftUpperArm:[10,0,20],leftLowerArm:[-90,0,0],chest:[-10,0,0],head:[-16,0,0],root:[0,-6,0]},victory_hat:{...mt,rightUpperArm:[-142,0,-30],rightLowerArm:[-122,0,0],leftUpperArm:[6,0,16],leftLowerArm:[-30,0,0],chest:[-6,-12,0],head:[8,-16,0],root:[0,-2,-10]}},Zv=s=>s.startsWith("left")?"right"+s.slice(4):s.startsWith("right")?"left"+s.slice(5):s;function Hu(s){const e={};for(const[t,n]of Object.entries(s))t==="root"?e.root=[n[0],n[1],-n[2]]:e[Zv(t)]=[n[0],-n[1],-n[2]];return e}for(const s of Object.keys(En))s.endsWith("_R")&&(En[s.slice(0,-2)+"_L"]=Hu(En[s]));En.rushB=Hu(En.rushA);function Qt(s,e){return s==="ready"?En["stance_"+e]??En.stance_boxer:En[s]??En["stance_"+e]??En.stance_boxer}const Jv=new Set(["spine","chest","neck","head","leftShoulder","rightShoulder","leftUpperArm","rightUpperArm","leftLowerArm","rightLowerArm","leftHand","rightHand"]),Xs=Ui.DEG2RAD;class al{constructor(e,t,n={stride:1,bounce:1,swagger:0}){I(this,"base","idle");I(this,"action",null);I(this,"speed",0);I(this,"timeScale",1);I(this,"victoryPose","victory_point");I(this,"extraRoll",0);I(this,"extraYaw",0);I(this,"t",0);I(this,"out",new Map);I(this,"rate",14);this.target=e,this.stance=t,this.style=n}setBase(e){this.base=e}play(e,t,n="full",i=26,r=!1){this.action={keys:e,dur:Math.max(.05,t),t:0,mask:n,rate:i,loop:r}}stop(){this.action=null}get progress(){return this.action?this.action.t/this.action.dur:1}basePose(){const e=this.t,t=this.style;switch(this.base){case"idle":case"stand":{const n=hi(Qt("ready",this.stance)),i=Math.sin(e*2.2)*t.bounce;return Qi(n,"chest",[i*1.6,0,0]),Qi(n,"head",[-i*1.2,Math.sin(e*.7)*3,0]),Qi(n,"leftUpperArm",[i*2,0,0]),Qi(n,"rightUpperArm",[-i*2,0,0]),Qv(n,[Math.sin(e*2.2)*.012*t.bounce,0,Math.sin(e*.9)*3*t.swagger]),n}case"walk":case"run":{const n=this.base==="run",i=n?9.5:6.4,r=e*i,o=(n?48:30)*t.stride,a=Math.sin(r),l=Math.cos(r);return{leftUpperLeg:[-a*o-(n?12:4),0,3],rightUpperLeg:[a*o-(n?12:4),0,-3],leftLowerLeg:[Math.max(0,l)*(n?95:50)+8,0,0],rightLowerLeg:[Math.max(0,-l)*(n?95:50)+8,0,0],leftFoot:[a*12,0,0],rightFoot:[-a*12,0,0],leftUpperArm:[a*o*.8-(n?15:0),0,10],rightUpperArm:[-a*o*.8-(n?15:0),0,-10],leftLowerArm:[n?-85:-25-Math.max(0,-a)*15,0,0],rightLowerArm:[n?-85:-25-Math.max(0,a)*15,0,0],spine:[n?10:3,a*6,0],chest:[n?6:0,-a*8*(1+t.swagger),0],head:[n?-10:-2,a*4,0],root:[Math.abs(l)*(n?.05:.025)*t.bounce-(n?.06:.01),n?12:2,a*(n?8:5)]}}case"guard":return hi(Qt("guard",this.stance));case"charge":{const n=hi(Qt("charge",this.stance));return Qi(n,"chest",[Math.sin(e*18)*1.5,0,0]),n}case"jump":return hi(Qt("jumpUp",this.stance));case"fall":return hi(Qt("fall",this.stance));case"down":return hi(Qt("down",this.stance));case"defeat":return hi(Qt("defeat",this.stance));case"victory":{const n=hi(Qt(this.victoryPose,this.stance));return Qi(n,"chest",[Math.sin(e*2)*1.5,0,0]),n}}}actionPose(e){const t=Math.min(1,e.t/e.dur),n=e.keys;if(t<=n[0].t)return Qt(n[0].pose,this.stance);for(let i=0;i<n.length-1;i++)if(t<=n[i+1].t){const r=(t-n[i].t)/Math.max(1e-4,n[i+1].t-n[i].t);return ex(Qt(n[i].pose,this.stance),Qt(n[i+1].pose,this.stance),tx(r))}return Qt(n[n.length-1].pose,this.stance)}update(e){e*=this.timeScale,this.t+=e;let t=this.basePose(),n=this.rate;const i=this.action;if(i&&(i.t+=e,i.t>=i.dur&&(i.loop?i.t%=i.dur:this.action=null),this.action)){const a=this.actionPose(i);if(i.mask==="full")t=a;else for(const[l,c]of Object.entries(a))Jv.has(l)&&(t[l]=c);n=i.rate}const r=1-Math.exp(-n*e),o=[...Rs,"root"];for(const a of o){const l=t[a]??[0,0,0],c=this.out.get(a)??[...l];for(let h=0;h<3;h++)c[h]+=(l[h]-c[h])*r;this.out.set(a,c)}this.apply()}apply(){var o,a;const e=this.target,t=new Kt,n=new yn;for(const l of Rs){const c=e.bones[l];if(!c)continue;const h=this.out.get(l);if(!h)continue;const u=l==="spine"||l==="chest"?.5:1;n.set(h[0]*Xs,h[1]*Xs*u,h[2]*Xs),(o=e.bind)!=null&&o[l]?c.quaternion.copy(e.bind[l]).multiply(t.setFromEuler(n)):c.rotation.copy(n)}const i=this.out.get("root"),r=e.bones.hips;if(i&&r){const l=e.rest.hips;r.position.y=l.y+i[0]*(e.height/1.8),n.set((i[1]+this.extraRoll)*Xs,(i[2]*.5+this.extraYaw)*Xs,0,"YXZ"),(a=e.bind)!=null&&a.hips?r.quaternion.copy(e.bind.hips).multiply(t.setFromEuler(n)):r.rotation.copy(n)}}}const hi=s=>JSON.parse(JSON.stringify(s));function Qi(s,e,t){const n=s[e]??[0,0,0];s[e]=[n[0]+t[0],n[1]+t[1],n[2]+t[2]]}function Qv(s,e){const t=s.root??[0,0,0];s.root=[t[0]+e[0],t[1]+e[1],t[2]+e[2]]}function ex(s,e,t){const n={},i=new Set([...Object.keys(s),...Object.keys(e)]);for(const r of i){const o=s[r]??[0,0,0],a=e[r]??[0,0,0];n[r]=[o[0]+(a[0]-o[0])*t,o[1]+(a[1]-o[1])*t,o[2]+(a[2]-o[2])*t]}return n}const tx=s=>s*s*(3-2*s);class nx{constructor(e,t,n){I(this,"model");I(this,"anim");I(this,"root",new xt);I(this,"shown",!1);I(this,"fade",0);I(this,"strike",0);I(this,"act",0);I(this,"bob",Math.random()*10);I(this,"t",0);this.spec=e,this.owner=n,this.build(e.acts?e.acts[0]:e.body),t.add(this.root),this.root.visible=!1}build(e){this.model&&this.root.remove(this.model.root),this.model=zu(e,"stand",e.wood,this.spec.opacity,this.spec.glow),this.root.add(this.model.root);const t=this.anim;this.anim=new al(this.model,"boxer",{stride:1,bounce:.6,swagger:0}),t&&(this.anim.action=t.action)}setAct(e){this.spec.acts&&(this.act=Math.max(0,Math.min(this.spec.acts.length-1,e)),this.build(this.spec.acts[this.act]))}summon(e){this.shown=e,e&&(this.root.visible=!0)}play(e,t){this.anim.play(e,t,"full",30),this.strike=t,this.root.visible=!0}update(e,t){this.t+=e;const n=this.shown||this.strike>0?1:0;this.fade+=(n-this.fade)*Math.min(1,e*8),this.fade<.02&&!n&&(this.root.visible=!1),this.strike=Math.max(0,this.strike-e);const i=this.owner.root.position,r=this.owner.yaw,o=new T(Math.sin(r),0,Math.cos(r)),a=new T(-o.z,0,o.x),l=this.model.height<1.2,c=this.strike>0?i.clone().addScaledVector(o,l?.9:1.15).add(new T(0,l?1:.15,0)):i.clone().addScaledVector(o,-.55).addScaledVector(a,-.75).add(new T(0,(l?1.3:.45)+Math.sin(this.t*2+this.bob)*.08,0));this.root.position.lerp(c,Math.min(1,e*(this.strike>0?22:7)));let h=r-this.root.rotation.y;h=Math.atan2(Math.sin(h),Math.cos(h)),this.root.rotation.y+=h*Math.min(1,e*12),this.root.scale.setScalar(.6+.4*this.fade),this.anim.setBase(this.strike>0?"idle":"stand"),this.anim.update(e);for(const u of this.model.materials){const d=u.uniforms;d?(d.uTime.value=t,d.uFade.value=this.fade):u.opacity=.55*this.fade}}freeze(){this.anim.apply()}worldPos(){return this.root.position.clone()}dispose(e){e.remove(this.root)}}function bh(s,e){if(e===Cd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Za||e===Jh){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Za)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class ix extends Us{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new lx(t)}),this.register(function(t){return new cx(t)}),this.register(function(t){return new vx(t)}),this.register(function(t){return new xx(t)}),this.register(function(t){return new yx(t)}),this.register(function(t){return new ux(t)}),this.register(function(t){return new dx(t)}),this.register(function(t){return new fx(t)}),this.register(function(t){return new px(t)}),this.register(function(t){return new ax(t)}),this.register(function(t){return new mx(t)}),this.register(function(t){return new hx(t)}),this.register(function(t){return new _x(t)}),this.register(function(t){return new gx(t)}),this.register(function(t){return new rx(t)}),this.register(function(t){return new Mx(t)}),this.register(function(t){return new bx(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=tr.extractUrlBase(e);o=tr.resolveURL(c,this.path)}else o=tr.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Lu(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Vu){try{o[je.KHR_BINARY_GLTF]=new Sx(e)}catch(u){i&&i(u);return}r=JSON.parse(o[je.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new kx(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case je.KHR_MATERIALS_UNLIT:o[u]=new ox;break;case je.KHR_DRACO_MESH_COMPRESSION:o[u]=new wx(r,this.dracoLoader);break;case je.KHR_TEXTURE_TRANSFORM:o[u]=new Ax;break;case je.KHR_MESH_QUANTIZATION:o[u]=new Tx;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function sx(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class rx{constructor(e){this.parser=e,this.name=je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new Me(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Ht);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ms(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Uu(h),c.distance=u;break;case"spot":c=new Iu(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Wn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class ox{constructor(){this.name=je.KHR_MATERIALS_UNLIT}getMaterialType(){return ot}extendParams(e,t,n){const i=[];e.color=new Me(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Ht),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Mt))}return Promise.all(i)}}class ax{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class lx{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new se(a,a)}return Promise.all(r)}}class cx{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class hx{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class ux{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Me(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Ht)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Mt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class dx{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class fx{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Me().setRGB(a[0],a[1],a[2],Ht),Promise.all(r)}}class px{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class mx{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Me().setRGB(a[0],a[1],a[2],Ht),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Mt)),Promise.all(r)}}class gx{constructor(e){this.parser=e,this.name=je.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class _x{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:In}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class vx{constructor(e){this.parser=e,this.name=je.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class xx{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class yx{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Mx{constructor(e){this.name=je.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class bx{constructor(e){this.name=je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==nn.TRIANGLES&&c.mode!==nn.TRIANGLE_STRIP&&c.mode!==nn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const g of u){const _=new Ve,p=new T,m=new Kt,y=new T(1,1,1),M=new x_(g.geometry,g.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,v),l.SCALE&&y.fromBufferAttribute(l.SCALE,v),M.setMatrixAt(v,_.compose(p,m,y));for(const v in l)if(v==="_COLOR_0"){const U=l[v];M.instanceColor=new el(U.array,U.itemSize,U.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);gt.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Vu="glTF",Ys=12,Sh={JSON:1313821514,BIN:5130562};class Sx{constructor(e){this.name=je.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ys),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Vu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ys,r=new DataView(e,Ys);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===Sh.JSON){const c=new Uint8Array(e,Ys+o,a);this.content=n.decode(c)}else if(l===Sh.BIN){const c=Ys+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class wx{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=ll[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=ll[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[e.attributes[h]],f=gs[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const _=f.attributes[g],p=l[g];p!==void 0&&(_.normalized=p)}u(f)},a,c,Ht,d)})})}}class Ax{constructor(){this.name=je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Tx{constructor(){this.name=je.KHR_MESH_QUANTIZATION}}class Gu extends gr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,_=g-c,p=-2*f+3*d,m=f-d,y=1-p,M=m-d+u;for(let v=0;v!==a;v++){const U=o[_+v+a],E=o[_+v+l]*h,R=o[g+v+a],C=o[g+v]*h;r[v]=y*U+M*E+p*R+m*C}return r}}const Ex=new Kt;class Rx extends Gu{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return Ex.fromArray(r).normalize().toArray(r),r}}const nn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},gs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},wh={9728:Ot,9729:jt,9984:zh,9985:Zr,9986:qs,9987:qn},Ah={33071:fi,33648:oo,10497:Pi},ca={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ll={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ui={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Cx={CUBICSPLINE:void 0,LINEAR:rr,STEP:sr},ha={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Lx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Fl({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Qn})),s.DefaultMaterial}function Si(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Wn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Px(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Ix(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ux(s){let e;const t=s.extensions&&s.extensions[je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ua(t.attributes):e=s.indices+":"+ua(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+ua(s.targets[n]);return e}function ua(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function cl(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Dx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Nx=new Ve;class kx{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new sx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new uv(this.options.manager):this.textureLoader=new mv(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Lu(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Si(r,a,i),Wn(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[je.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(tr.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=ca[i.type],a=gs[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Pt(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=ca[i.type],c=gs[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,p;if(f&&f!==u){const m=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let M=t.cache.get(y);M||(_=new c(a,m*f,i.count*f/h),M=new m_(_,f/h),t.cache.add(y,M)),p=new Rl(M,l,d%f/h,g)}else a===null?_=new c(i.count*l):_=new c(a,d,i.count*l),p=new Pt(_,l,g);if(i.sparse!==void 0){const m=ca.SCALAR,y=gs[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,U=new y(o[1],M,i.sparse.count*m),E=new c(o[2],v,i.sparse.count*l);a!==null&&(p=new Pt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let R=0,C=U.length;R<C;R++){const A=U[R];if(p.setX(A,E[R*l]),l>=2&&p.setY(A,E[R*l+1]),l>=3&&p.setZ(A,E[R*l+2]),l>=4&&p.setW(A,E[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return h.magFilter=wh[d.magFilter]||jt,h.minFilter=wh[d.minFilter]||qn,h.wrapS=Ah[d.wrapS]||Pi,h.wrapT=Ah[d.wrapT]||Pi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ot&&h.minFilter!==jt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=i.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){const p=new Tt(_);p.needsUpdate=!0,d(p)}),t.load(tr.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Wn(u,o),u.userData.mimeType=o.mimeType||Dx(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[je.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[je.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[je.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new gu,vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new mu,vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Fl}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[je.KHR_MATERIALS_UNLIT]){const u=i[je.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new Me(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Ht),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Mt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ut);const h=r.alphaMode||ha.OPAQUE;if(h===ha.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===ha.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==ot&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new se(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==ot&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==ot){const u=r.emissiveFactor;a.emissive=new Me().setRGB(u[0],u[1],u[2],Ht)}return r.emissiveTexture!==void 0&&o!==ot&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Mt)),Promise.all(c).then(function(){const u=new o(a);return r.name&&(u.name=r.name),Wn(u,r),t.associations.set(u,{materials:e}),r.extensions&&Si(i,u,r),u})}createUniqueName(e){const t=rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Th(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=Ux(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[je.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Th(new bt,c,t),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?Lx(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){const _=h[f],p=o[f];let m;const y=c[f];if(p.mode===nn.TRIANGLES||p.mode===nn.TRIANGLE_STRIP||p.mode===nn.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new so(_,y):new Fe(_,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===nn.TRIANGLE_STRIP?m.geometry=bh(m.geometry,Jh):p.mode===nn.TRIANGLE_FAN&&(m.geometry=bh(m.geometry,Za));else if(p.mode===nn.LINES)m=new y_(_,y);else if(p.mode===nn.LINE_STRIP)m=new Pl(_,y);else if(p.mode===nn.LINE_LOOP)m=new M_(_,y);else if(p.mode===nn.POINTS)m=new _u(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&Ix(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Wn(m,r),p.extensions&&Si(i,m,p),t.assignFinalMaterial(m),u.push(m)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Si(i,u[0],r),u[0];const d=new xt;r.extensions&&Si(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new It(Ui.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new yo(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Wn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const d=new Ve;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new bo(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],g=i.samplers[f.sampler],_=f.target,p=_.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],g=u[2],_=u[3],p=u[4],m=[];for(let y=0,M=d.length;y<M;y++){const v=d[y],U=f[y],E=g[y],R=_[y],C=p[y];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const A=n._createAnimationTracks(v,U,E,R,C);if(A)for(let S=0;S<A.length;S++)m.push(A[S])}return new rl(r,void 0,m)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Nx)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Cl:c.length>1?h=new xt:c.length===1?h=c[0]:h=new gt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Wn(h,r),r.extensions&&Si(n,h,r),r.matrix!==void 0){const u=new Ve;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new xt;n.name&&(r.name=i.createUniqueName(n.name)),Wn(r,n),n.extensions&&Si(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof vn||d instanceof Tt)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,l=[];ui[r.path]===ui.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(ui[r.path]){case ui.weights:c=ws;break;case ui.rotation:c=As;break;case ui.position:case ui.scale:c=Ts;break;default:switch(n.itemSize){case 1:c=ws;break;case 2:case 3:default:c=Ts;break}break}const h=i.interpolation!==void 0?Cx[i.interpolation]:rr,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const g=new c(l[d]+"."+ui[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=cl(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof As?Rx:Gu;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Fx(s,e,t){const n=e.attributes,i=new Cn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new T(l[0],l[1],l[2]),new T(c[0],c[1],c[2])),a.normalized){const h=cl(gs[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new T,l=new T;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const _=cl(gs[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new Ln;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Th(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=ll[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Ke.workingColorSpace!==Ht&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ke.workingColorSpace}" not supported.`),Wn(s,e),Fx(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Px(s,e.targets,t):s})}const Ox={hips:["hips","pelvis","mixamorighips","root_hips","j_bip_c_hips"],spine:["spine","spine1","mixamorigspine","j_bip_c_spine"],chest:["chest","spine2","upperchest","mixamorigspine2","j_bip_c_chest"],neck:["neck","mixamorigneck","j_bip_c_neck"],head:["head","mixamorighead","j_bip_c_head"],leftShoulder:["leftshoulder","shoulderl","lshoulder","clavicle_l","mixamorigleftshoulder","j_bip_l_shoulder"],rightShoulder:["rightshoulder","shoulderr","rshoulder","clavicle_r","mixamorigrightshoulder","j_bip_r_shoulder"],leftUpperArm:["leftupperarm","leftarm","upperarml","upper_arml","mixamorigleftarm","j_bip_l_upperarm"],rightUpperArm:["rightupperarm","rightarm","upperarmr","upper_armr","mixamorigrightarm","j_bip_r_upperarm"],leftLowerArm:["leftlowerarm","leftforearm","forearml","lowerarml","mixamorigleftforearm","j_bip_l_lowerarm"],rightLowerArm:["rightlowerarm","rightforearm","forearmr","lowerarmr","mixamorigrightforearm","j_bip_r_lowerarm"],leftHand:["lefthand","handl","mixamoriglefthand","j_bip_l_hand"],rightHand:["righthand","handr","mixamorigrighthand","j_bip_r_hand"],leftUpperLeg:["leftupperleg","leftupleg","thighl","upperlegl","mixamorigleftupleg","j_bip_l_upperleg"],rightUpperLeg:["rightupperleg","rightupleg","thighr","upperlegr","mixamorigrightupleg","j_bip_r_upperleg"],leftLowerLeg:["leftlowerleg","leftleg","shinl","calfl","lowerlegl","mixamorigleftleg","j_bip_l_lowerleg"],rightLowerLeg:["rightlowerleg","rightleg","shinr","calfr","lowerlegr","mixamorigrightleg","j_bip_r_lowerleg"],leftFoot:["leftfoot","footl","mixamorigleftfoot","j_bip_l_foot"],rightFoot:["rightfoot","footr","mixamorigrightfoot","j_bip_r_foot"]},Bx=s=>s.toLowerCase().replace(/[^a-z0-9_]/g,"").replace(/[:.]/g,""),zx=new ix,da=new Set;async function Hx(s,e){if(da.has(s))return null;const t=`./assets/models/characters/${s}.glb`;try{const n=await fetch(t,{method:"HEAD"});if(!n.ok||!(n.headers.get("content-type")??"").match(/gltf|octet|glb|model/))return da.add(s),null;const i=await zx.loadAsync(t),r=i.scene,o=new Cn().setFromObject(r),a=o.max.y-o.min.y||1;r.scale.setScalar(e/a),r.position.y=-o.min.y*(e/a);const l={},c=[];r.traverse(_=>{(_.isBone||_.type==="Object3D")&&c.push(_),_.isMesh&&(_.castShadow=!0)});for(const _ of Rs){const p=Ox[_],m=c.find(y=>p.includes(Bx(y.name)));m&&(l[_]=m)}l.hips||console.warn(`[GLB] ${s}: hips 본을 찾지 못해 절차적 애니메이션은 일부만 적용돼요.`);const h={},u={};for(const _ of Rs)l[_]&&(h[_]=l[_].quaternion.clone(),u[_]=l[_].position.clone());const d=new xt;d.add(r);let f=null;const g={};if(i.animations.length){f=new Cv(r);for(const _ of i.animations)g[_.name.toLowerCase()]=f.clipAction(_)}return{root:d,target:{bones:l,rest:u,bind:h,height:e},mixer:f,clips:g}}catch{return da.add(s),console.info(`[GLB] ${s}.glb 없음 → 절차적 모델 사용`),null}}function Eh(s,e,t=.15,n=!1){const i=s.clips[e];if(!i)return!1;const r=Object.values(s.clips).find(o=>o.isRunning()&&o!==i);return i.reset(),i.setLoop(n?Kh:Zh,1/0),i.clampWhenFinished=n,i.play(),r&&r.crossFadeTo(i,t,!1),!0}class mo{constructor(e,t,n=1,i=0,r={hp:1,atk:1}){I(this,"root",new xt);I(this,"model");I(this,"glb",null);I(this,"anim");I(this,"stand",null);I(this,"yaw",0);I(this,"vel",new T);I(this,"vy",0);I(this,"state","idle");I(this,"stateT",0);I(this,"move",null);I(this,"comboIdx",-1);I(this,"queued",null);I(this,"queuedT",0);I(this,"hp");I(this,"maxHp");I(this,"atk");I(this,"defense");I(this,"speed");I(this,"res");I(this,"ult",0);I(this,"cds",{});I(this,"dodgeCd",0);I(this,"invuln",0);I(this,"armorT",0);I(this,"parryT",0);I(this,"counter",null);I(this,"guarding",!1);I(this,"standOn",!1);I(this,"status",{slow:0,freeze:0,stun:0,confuse:0,bomb:0,spin:0,overload:0,seal:0,root:0});I(this,"timers",[]);I(this,"target",null);I(this,"lockOn",!1);I(this,"dead",!1);I(this,"removeT",0);I(this,"phase",0);I(this,"adapt",new Map);I(this,"lastHitBy","");I(this,"ai",null);I(this,"passives",[]);I(this,"level",1);I(this,"team");I(this,"stopMoveT",0);I(this,"stats",{dealt:0,taken:0,maxCombo:0,combo:0,comboT:0,parries:0,dodges:0,kills:0});I(this,"breathStance",!1);I(this,"scale",1);I(this,"extra",{});this.def=e,this.mul=r,this.team=t,this.level=n,this.passives=e.passives.filter(l=>l.lv<=n);const o=n-1;this.maxHp=Math.round(e.stats.hp*(1+.06*o)*(1+this.pv("hp"))*r.hp),this.hp=this.maxHp,this.atk=e.stats.atk*(1+.05*o)*(1+this.pv("atk"))*r.atk,this.defense=e.stats.def*(1+.02*o)*(1+this.pv("def")),this.speed=e.stats.speed,this.res=e.resource.start;const a=e.costumes[i]??e.costumes[0];this.setBody({...e.body,wood:a.wood,joint:a.joint,accent:a.accent})}pv(e){return this.passives.filter(t=>t.key===e).reduce((t,n)=>t+n.value,0)}setBody(e){this.model&&this.root.remove(this.model.root),this.model=zu(e),this.root.add(this.model.root);const t=this.def.stance;this.anim=new al(this.model,t,{stride:t==="brawler"?1.15:t==="elegant"?.85:1,bounce:t==="boxer"?1.6:1,swagger:t==="cool"||t==="elegant"?1:.3}),this.anim.victoryPose={gentle:"victory_fist",cool:"victory_point",brawler:"victory_fist",elegant:"victory_point",gunslinger:"victory_hat",regal:"stance_regal",boxer:"victory_fist",beast:"stance_beast"}[t]}async tryGLB(){const e=await Hx(this.def.id,this.def.body.height);if(!e)return;this.model&&this.root.remove(this.model.root),this.model=null,this.glb=e,this.root.add(e.root);const t=this.anim;this.anim=new al(e.target,this.def.stance,t.style),e.mixer&&Eh(e,"idle")}attachStand(e){this.def.stand&&(this.stand=new nx(this.def.stand,e,this))}get pos(){return this.root.position}get forward(){return new T(Math.sin(this.yaw),0,Math.cos(this.yaw))}get airborne(){return this.root.position.y>.05||this.vy>0}get height(){return this.def.body.height*this.scale}get alive(){return!this.dead}get busy(){return["attack","skill","hitstun","knock","down","dodge","charge","dead","cinematic"].includes(this.state)}get disabled(){return this.status.freeze>0&&this.def.kind!=="boss"?!1:this.status.stun>0||this.status.seal>0}setState(e){this.state=e,this.stateT=0}after(e,t){this.timers.push({t:e,fn:t})}faceTo(e,t=!1){const n=Math.atan2(e.x-this.pos.x,e.z-this.pos.z);if(t)this.yaw=n;else{let i=n-this.yaw;i=Math.atan2(Math.sin(i),Math.cos(i)),this.yaw+=i*.5}}syncAnim(e){var i;const t=this.anim;let n="idle";if(this.dead?n=this.def.kind==="hero"?"defeat":"down":this.state==="down"||this.status.seal>0?n=this.status.seal>0?"guard":"down":this.state==="guard"?n="guard":this.state==="charge"?n="charge":this.airborne?n=this.vy>0?"jump":"fall":e>.15&&(n=e>.7?"run":"walk"),t.setBase(n),t.speed=e,(i=this.glb)!=null&&i.mixer){const r=n==="run"?"run":n==="walk"?"walk":this.state==="attack"?"attack":n==="guard"?"guard":this.dead?"defeat":"idle";this.extra.clip!==r.length&&(this.extra.clip=r.length,Eh(this.glb,r))}}dispose(e){var t;e.remove(this.root),(t=this.stand)==null||t.dispose(e)}}function Vx(s){const e=new Map,t=new Map,n=s.clone();return Wu(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Wu(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Wu(s.children[n],e.children[n],t)}const un=2400;class Xu{constructor(e){I(this,"group",new xt);I(this,"pos",new Float32Array(un*3));I(this,"col",new Float32Array(un*3));I(this,"size",new Float32Array(un));I(this,"vel",new Float32Array(un*3));I(this,"life",new Float32Array(un));I(this,"maxLife",new Float32Array(un));I(this,"grav",new Float32Array(un));I(this,"baseSize",new Float32Array(un));I(this,"pi",0);I(this,"points");I(this,"rings",[]);I(this,"sparks",[]);I(this,"debris",[]);I(this,"ghosts",[]);I(this,"beams",[]);I(this,"quality",1);I(this,"overlay");this.overlay=e;const t=new bt;t.setAttribute("position",new Pt(this.pos,3)),t.setAttribute("color",new Pt(this.col,3)),t.setAttribute("size",new Pt(this.size,1));const n=new Lt({vertexShader:"attribute float size; varying vec3 vC; void main(){ vC = color; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = size * (300.0 / -mv.z); gl_Position = projectionMatrix * mv; }",fragmentShader:"varying vec3 vC; void main(){ vec2 c = gl_PointCoord - 0.5; float d = length(c); if(d > 0.5) discard; float a = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vC * (0.6 + a), a); }",vertexColors:!0,transparent:!0,depthWrite:!1,blending:Yn});this.points=new _u(t,n),this.points.frustumCulled=!1,this.points.renderOrder=20,this.group.add(this.points);const i=new Ls(.85,1,48);for(let c=0;c<24;c++){const h=new Fe(i,new ot({transparent:!0,side:Ut,depthWrite:!1,blending:Yn}));h.visible=!1,h.renderOrder=21,this.group.add(h),this.rings.push({m:h,t:0,dur:.4,scale:1,on:!1})}const r=new Su;for(let c=0;c<16;c++){const h=c/16*Math.PI*2,u=c%2?.22:1;c?r.lineTo(Math.cos(h)*u,Math.sin(h)*u):r.moveTo(u,0)}const o=new kl(r);for(let c=0;c<20;c++){const h=new Fe(o,new ot({transparent:!0,depthWrite:!1,depthTest:!1,blending:Yn}));h.visible=!1,h.renderOrder=22,this.group.add(h),this.sparks.push({m:h,t:0,dur:.18,on:!1,s:1})}const a=new ti(1,1,1);for(let c=0;c<90;c++){const h=new Fe(a,new mr({color:8947848}));h.visible=!1,h.castShadow=!0,this.group.add(h),this.debris.push({m:h,v:new T,av:new T,t:0,on:!1})}const l=new qt(1,1,1,12,1,!0);l.rotateX(Math.PI/2),l.translate(0,0,.5);for(let c=0;c<6;c++){const h=new Fe(l,new ot({transparent:!0,depthWrite:!1,blending:Yn,side:Ut}));h.visible=!1,h.renderOrder=21,this.group.add(h),this.beams.push({m:h,t:0,dur:.3,on:!1})}}burst(e,t,n=20,i=6,r=.25,o=.5,a=-6){n=Math.ceil(n*this.quality);const l=new Me(t);for(let c=0;c<n;c++){const h=this.pi=(this.pi+1)%un,u=new T(Math.random()-.5,Math.random()-.3,Math.random()-.5).normalize().multiplyScalar(i*(.3+Math.random()));this.pos.set([e.x,e.y,e.z],h*3),this.vel.set([u.x,u.y,u.z],h*3),this.col.set([l.r,l.g,l.b],h*3),this.life[h]=this.maxLife[h]=o*(.6+Math.random()*.6),this.baseSize[h]=r*(.5+Math.random()),this.grav[h]=a}}aura(e,t,n=6,i=.6){const r=new Me(t);for(let o=0;o<Math.ceil(n*this.quality);o++){const a=this.pi=(this.pi+1)%un,l=Math.random()*Math.PI*2,c=i*Math.sqrt(Math.random());this.pos.set([e.x+Math.cos(l)*c,e.y+Math.random()*.3,e.z+Math.sin(l)*c],a*3),this.vel.set([0,1.5+Math.random()*2,0],a*3),this.col.set([r.r,r.g,r.b],a*3),this.life[a]=this.maxLife[a]=.7+Math.random()*.5,this.baseSize[a]=.18+Math.random()*.2,this.grav[a]=0}}ring(e,t,n=3,i=.4,r=!0,o){const a=this.rings.find(l=>!l.on)??this.rings[0];a.on=!0,a.t=0,a.dur=i,a.scale=n,a.m.visible=!0,a.m.position.copy(e),a.m.material.color.set(t),r?a.m.rotation.set(-Math.PI/2,0,0):o&&a.m.lookAt(e.clone().add(o))}spark(e,t,n=1,i){const r=this.sparks.find(o=>!o.on)??this.sparks[0];r.on=!0,r.t=0,r.s=n,r.dur=.12+n*.05,r.m.visible=!0,r.m.position.copy(e),i&&r.m.quaternion.copy(i.quaternion),r.m.rotation.z+=Math.random()*Math.PI,r.m.material.color.set(t)}beam(e,t,n,i=.15,r=.25){const o=this.beams.find(a=>!a.on)??this.beams[0];o.on=!0,o.t=0,o.dur=r,o.m.visible=!0,o.m.position.copy(e),o.m.lookAt(t),o.m.scale.set(i,i,e.distanceTo(t)),o.m.material.color.set(n)}shatter(e,t,n=10,i=.25,r=6){const o=[];for(let a=0;a<Math.ceil(n*Math.max(.5,this.quality));a++){const l=this.debris.find(c=>!c.on);if(!l)break;l.on=!0,l.t=0,l.back=void 0,l.home=new T(e.x+(Math.random()-.5)*i*3,e.y+Math.random()*i*3,e.z+(Math.random()-.5)*i*3),l.m.position.copy(l.home),l.m.visible=!0,l.m.scale.set(i*(.4+Math.random()),i*(.4+Math.random()),i*(.4+Math.random())),l.m.material.color.set(t),l.v.set((Math.random()-.5)*r,Math.random()*r,(Math.random()-.5)*r),l.av.set(Math.random()*10,Math.random()*10,Math.random()*10),o.push(l.m)}return this.burst(e,12298905,14,3,.5,.9,1),o}recall(e,t){const n=[];for(const i of this.debris)i.on&&i.home&&i.home.distanceTo(e)<t&&(i.back=0,n.push(i.m));return n}ghost(e,t){if(this.ghosts.length>10||this.quality<.5)return;const n=Vx(e),i=Kv(t);n.traverse(r=>{const o=r;o.isMesh&&(o.material=i,o.castShadow=!1)}),n.position.copy(e.getWorldPosition(new T)),n.quaternion.copy(e.getWorldQuaternion(new Kt)),this.group.add(n),this.ghosts.push({o:n,t:.35,mat:i})}word(e,t,n,i="#fff",r=1){const o=document.createElement("div");o.className="fx-word",o.textContent=e,o.style.left=t+"px",o.style.top=n+"px",o.style.color=i,o.style.fontSize=28*r+"px",o.style.setProperty("--rot",(Math.random()*24-12).toFixed(0)+"deg"),this.overlay.appendChild(o),setTimeout(()=>o.remove(),800)}speedLines(e=300,t="rgba(255,255,255,.85)"){const n=document.createElement("div");n.className="fx-speed",n.style.setProperty("--c",t),this.overlay.appendChild(n),setTimeout(()=>n.remove(),e)}flash(e="#fff",t=120,n=!1){const i=document.createElement("div");i.className="fx-flash"+(n?" invert":""),i.style.background=e,i.style.animationDuration=t+"ms",this.overlay.appendChild(i),setTimeout(()=>i.remove(),t)}update(e,t){for(let i=0;i<un;i++){if(this.life[i]<=0){this.size[i]=0;continue}this.life[i]-=e;const r=i*3;this.vel[r+1]+=this.grav[i]*e,this.pos[r]+=this.vel[r]*e,this.pos[r+1]+=this.vel[r+1]*e,this.pos[r+2]+=this.vel[r+2]*e,this.vel[r]*=.97,this.vel[r+2]*=.97,this.size[i]=this.baseSize[i]*Math.max(0,this.life[i]/this.maxLife[i])}const n=this.points.geometry;n.attributes.position.needsUpdate=n.attributes.color.needsUpdate=n.attributes.size.needsUpdate=!0;for(const i of this.rings)if(i.on){i.t+=e;const r=i.t/i.dur;if(r>=1){i.on=!1,i.m.visible=!1;continue}const o=i.scale*(.2+Math.pow(r,.5));i.m.scale.set(o,o,o),i.m.material.opacity=1-r}for(const i of this.sparks)if(i.on){i.t+=e;const r=i.t/i.dur;if(r>=1){i.on=!1,i.m.visible=!1;continue}i.m.quaternion.copy(t.quaternion);const o=i.s*.5*(.4+r*1.2);i.m.scale.set(o,o,o),i.m.material.opacity=1-r*r}for(const i of this.beams)if(i.on){i.t+=e;const r=i.t/i.dur;if(r>=1){i.on=!1,i.m.visible=!1;continue}i.m.material.opacity=1-r}for(const i of this.debris)if(i.on){if(i.t+=e,i.back!==void 0&&i.home){i.back+=e*2.2,i.m.position.lerp(i.home,Math.min(1,i.back*.35+.05)),i.m.rotation.x*=.9,i.m.rotation.y*=.9,i.back>1.2&&(i.on=!1,i.m.visible=!1);continue}i.m.position.y>i.m.scale.y*.5?(i.v.y-=18*e,i.m.position.addScaledVector(i.v,e),i.m.rotation.x+=i.av.x*e,i.m.rotation.y+=i.av.y*e):(i.m.position.y=i.m.scale.y*.5,i.v.multiplyScalar(.5),i.v.y=Math.abs(i.v.y)*.3),i.t>12&&(i.on=!1,i.m.visible=!1)}for(let i=this.ghosts.length-1;i>=0;i--){const r=this.ghosts[i];r.t-=e,r.mat.opacity=Math.max(0,r.t)*1.1,r.t<=0&&(this.group.remove(r.o),r.mat.dispose(),this.ghosts.splice(i,1))}}clear(){this.life.fill(0);for(const e of this.rings)e.on=!1,e.m.visible=!1;for(const e of this.debris)e.on=!1,e.m.visible=!1;for(const e of this.ghosts)this.group.remove(e.o);this.ghosts.length=0,this.overlay.innerHTML=""}}class Gx{constructor(e){I(this,"scene",new El);I(this,"camera",new It(32,1,.1,100));I(this,"fx");I(this,"f",null);I(this,"t",0);I(this,"spot");I(this,"lines");this.fx=new Xu(e);const t=this.scene;t.background=new Me(1118481),t.add(this.fx.group),t.add(new Pu(16777215,3355460,1.2));const n=new ms(16777215,2.2);n.position.set(3,6,5),n.castShadow=!0,n.shadow.mapSize.set(1024,1024),t.add(n);const i=new ms(16732120,2);i.position.set(-4,3,-5),t.add(i),this.spot=new Iu(16769658,40,20,.5,.6),this.spot.position.set(0,8,2),t.add(this.spot,this.spot.target);const r=new Fe(new ki(4,48),new mr({color:2763312}));r.rotation.x=-Math.PI/2,r.receiveShadow=!0,t.add(r);const o=document.createElement("canvas");o.width=o.height=512;const a=o.getContext("2d");a.fillStyle="#151515",a.fillRect(0,0,512,512);for(let c=0;c<90;c++){const h=Math.random()*Math.PI*2,u=.004+Math.random()*.012;a.fillStyle=`rgba(255,255,255,${.05+Math.random()*.12})`,a.beginPath(),a.moveTo(256,256),a.arc(256,256,400,h,h+u),a.fill()}const l=new vu(o);l.colorSpace=Mt,this.lines=new Fe(new fr(30,30),new ot({map:l,fog:!1})),this.lines.position.set(0,2,-6),t.add(this.lines),this.camera.position.set(0,1.6,7)}show(e,t,n){this.f&&this.f.dispose(this.scene);const i=new mo(e,"player",n,t);i.yaw=.25,this.scene.add(i.root),i.attachStand(this.scene),i.tryGLB(),this.f=i,this.t=0,i.anim.play([{t:0,pose:"ready"},{t:.25,pose:"pose_A"},{t:.55,pose:"pose_B"},{t:.8,pose:"pose_point"},{t:1,pose:"ready"}],2.2,"full",16),i.after(.7,()=>{var r;i.stand&&(i.stand.summon(!0),Qe.play("summon",{pitch:e.voice.pitch})),this.fx.ring(new T(0,.05,0),e.hitColor,3,.7),this.fx.burst(new T(0,1.2,0),((r=e.stand)==null?void 0:r.color)??e.ripple??16777215,60,6,.4,.8,0)}),this.lines.material.color.set(e.hitColor).lerp(new Me(16777215),.6)}update(e){var a;this.t+=e;const t=this.f;if(t){for(const l of[...t.timers])l.t-=e,l.t<=0&&(t.timers.splice(t.timers.indexOf(l),1),l.fn());t.anim.setBase("idle"),t.anim.update(e),t.yaw=.25+Math.sin(this.t*.4)*.25,t.root.rotation.y=t.yaw,(a=t.stand)==null||a.update(e,this.t),t.def.ripple&&Math.random()<.4&&this.fx.aura(t.pos,t.def.ripple,1,.6)}const n=Math.min(1,this.t/1.2),i=1-Math.pow(1-n,3),r=(t==null?void 0:t.def.body.height)??1.8,o=this.camera.aspect<1;this.camera.position.set(Math.sin(this.t*.2)*.6+(o?0:.9),1.1+r*.25,(7.5-i*1.6)*(o?1.75:1)),this.camera.lookAt(o?0:.7,r*(o?.05:.55),0),this.lines.rotation.z+=e*.05,this.fx.update(e,this.camera)}}const Wx=s=>s.trim().split(/\s+/).map(e=>{const[t,n]=e.split(":");return{pose:t,t:+n}}),de=(s,e,t,n,i,r,o={})=>({t0:s,t1:e,range:t,arc:110,dmg:n,kb:i,stun:r,stop:.05,...o}),le=(s,e,t,n,i={})=>({name:s,keys:Wx(e),dur:t,hits:n,cancel:.55,sfx:"light",...i}),Xn=(s,e,t,n={},i={})=>le(s,"rushA:0 rushB:.08 rushA:.16 rushB:.24 rushA:.32 rushB:.4 rushA:.48 rushB:.56 rushA:.64 rushB:.72 rushA:.8 straight_R:.92 straight_R:1",e,[de(.05,e*.82,2.2,t,.6,.25,{every:.07,stop:.02,...i}),de(e*.86,e*.95,2.4,t*5,9,.6,{heavy:!0,stop:.14})],{by:"stand",sfx:"rush",cancel:.95,...n}),dn=[{id:"edmund",name:"에드먼드 애쉬포드",title:"태양 호흡의 신사",kind:"hero",chapter:1,stats:{hp:1250,atk:60,def:1.2,speed:5},body:{height:1.94,shoulder:1.28,bulk:1.28,head:.95,leg:.5,wood:13935475,joint:7028255,accent:2832999,extras:["coat","sash","pads"]},ripple:16762941,hitColor:16762941,voice:{pitch:.82,tone:"brass"},stance:"gentle",resource:{name:"호흡",color:16762941,max:100,regen:2,start:30},combo:[le("젠틀 잽","ready:0 jab_R:.35 ready:1",.34,[de(.08,.17,1.7,.8,1.5,.28)],{step:.35}),le("훅","ready:0 hook_L:.4 ready:1",.38,[de(.1,.2,1.8,.9,2,.3,{arc:140})],{step:.3}),le("무릎 올려치기","ready:0 knee_R:.4 ready:1",.42,[de(.12,.22,1.5,1,1,.4,{up:3})]),le("선 스트레이트","ready:0 wind_R:.35 straight_R:.55 straight_R:.75 ready:1",.62,[de(.26,.36,2.1,1.9,9,.55,{heavy:!0,stop:.11})],{step:.9,sfx:"heavy",cancel:.85})],heavy:le("오버헤드 해머","ready:0 hammerUp_R:.45 hammer_R:.62 hammer_R:.8 ready:1",.82,[de(.44,.56,2.3,2.5,6,.65,{arc:150,heavy:!0,stop:.13,up:2})],{sfx:"heavy",step:.5}),launcher:le("어퍼 라이즈","ready:0 upperPrep_R:.3 upper_R:.55 upper_R:.8 ready:1",.52,[de(.17,.28,1.8,1.4,1,.7,{up:9})],{sfx:"heavy"}),air:le("공중 내려찍기","jumpUp:0 hammerUp_R:.35 hammer_R:.7 hammer_R:1",.45,[de(.18,.3,1.9,1.3,4,.5,{up:-6,heavy:!0})],{air:!0,sfx:"heavy"}),skills:[{id:"breathe",name:"호흡 집중",desc:"1.2초 동안 깊게 호흡해 호흡 게이지를 50 채워요. 맞으면 끊겨요. 호흡이 20 이상이면 모든 타격이 호흡을 4 쓰고 피해가 40% 늘며, 언데드에게는 2배가 돼요.",cd:6,cost:0},{id:"solar_punch",name:"솔라 오버드라이브",desc:"호흡을 실은 정권. 큰 피해와 1.2초 기절, 언데드에게 3배 피해.",cd:9,cost:30},{id:"ripple_sweep",name:"파동 휩쓸기",desc:"돌려차기로 주변 4m에 호흡 파동을 퍼뜨려 모두 넘어뜨려요.",cd:11,cost:25}],ult:{id:"sunburst",name:"선버스트 오버드라이브",desc:"시네마틱 연타 뒤 태양빛 폭발로 전방의 적을 날려요. 언데드는 2배 피해.",cd:0,cost:0},passives:[{lv:3,name:"강철 신체",desc:"방어력 +10%",key:"def",value:.1},{lv:6,name:"깊은 폐활량",desc:"호흡 회복 +50%",key:"regen",value:.5},{lv:10,name:"신사의 각오",desc:"최대 체력 +15%",key:"hp",value:.15},{lv:15,name:"태양의 심장",desc:"호흡 공격 피해 +20%",key:"breathDmg",value:.2},{lv:20,name:"부서지지 않는 의지",desc:"방어 시 피해 감소 +10%",key:"guard",value:.1}],costumes:[{name:"오크 정장",wood:13935475,joint:7028255,accent:2832999},{name:"장미 나무",wood:13208698,joint:5906992,accent:8003389},{name:"흑단 기사",wood:4864562,joint:13938487,accent:1842204}],dodge:{dist:3.4,dur:.4,style:"step"},guard:.85},{id:"leo",name:"레오 애쉬포드",title:"호흡의 트릭스터",kind:"hero",chapter:2,stats:{hp:1050,atk:54,def:1,speed:5.8},body:{height:1.88,shoulder:1.12,bulk:1.08,head:1,leg:.51,wood:14726275,joint:4020864,accent:4171734,extras:["scarf","gauntlet","belt"]},ripple:7332095,hitColor:7332095,voice:{pitch:1.1,tone:"organic"},stance:"cool",resource:{name:"호흡",color:7332095,max:100,regen:3,start:40},combo:[le("추 던지기","ready:0 throw_R:.4 ready:1",.36,[de(.1,.2,2.7,.7,1.5,.28,{arc:50})],{sfx:"whoosh"}),le("되감기","ready:0 throw_L:.4 ready:1",.36,[de(.1,.2,2.7,.7,1.5,.28,{arc:50})],{sfx:"whoosh"}),le("회전 추","ready:0 chopPrep_R:.25 chop_R:.5 ready:1",.42,[de(.14,.26,2.5,.9,3,.35,{arc:200})],{sfx:"whoosh"}),le("스냅 킥","ready:0 kickPrep_R:.3 kick_R:.55 ready:1",.42,[de(.16,.25,1.8,1,4,.35)],{step:.5}),le("쌍추 마무리","ready:0 throwPrep_R:.3 palms:.55 palms:.75 ready:1",.6,[de(.28,.38,3,1.7,8,.5,{heavy:!0,arc:70})],{sfx:"heavy",cancel:.85})],heavy:le("추 해머","ready:0 throwPrep_R:.45 throw_R:.65 throw_R:.8 ready:1",.7,[de(.42,.52,3.5,2.1,7,.6,{arc:50,heavy:!0,stop:.1})],{sfx:"heavy"}),launcher:le("올려 감기","ready:0 upperPrep_R:.3 upper_R:.55 ready:1",.5,[de(.16,.26,2.2,1.2,1,.7,{up:9})]),air:le("공중 앞차기","jumpUp:0 kick_R:.5 kick_R:1",.4,[de(.12,.24,1.8,1.1,5,.45,{up:2})],{air:!0}),skills:[{id:"coil_trap",name:"코일 함정",desc:"앞에 보이지 않는 호흡 함정을 깔아요(최대 3개). 밟은 적은 2초 기절하고 피해를 입어요.",cd:5,cost:15},{id:"read_return",name:"수 읽기",desc:"0.8초 동안 상대의 수를 읽어요. 그 사이 근접 공격을 받으면 뒤로 돌아가 반격하고, 투사체는 되돌려 보내요.",cd:7,cost:10},{id:"bluff",name:"허세 도발",desc:"8m 안의 적을 3초 동안 혼란에 빠뜨려(서로 공격하거나 헤맴) 궁극기 게이지 15를 빼앗아요.",cd:14,cost:30}],ult:{id:"grand_gambit",name:"그랜드 갬빗",desc:"주변 시간을 잠시 늦추고 적 발밑마다 호흡 함정을 연쇄 폭발시켜요.",cd:0,cost:0},passives:[{lv:3,name:"잔꾀",desc:"회피 쿨타임 -20%",key:"dodgeCd",value:.2},{lv:6,name:"빠른 호흡",desc:"호흡 회복 +50%",key:"regen",value:.5},{lv:10,name:"임기응변",desc:"패링 판정 시간 +40%",key:"parryWin",value:.4},{lv:15,name:"사기꾼의 운",desc:"받는 피해 15% 확률로 무효",key:"luck",value:.15},{lv:20,name:"마지막 수",desc:"궁극기 충전 +25%",key:"ultGain",value:.25}],costumes:[{name:"호박나무",wood:14726275,joint:4020864,accent:4171734},{name:"사막 장교",wood:13214826,joint:6048302,accent:8031037},{name:"야간 작전",wood:5918538,joint:9425919,accent:2107448}],dodge:{dist:4.2,dur:.45,style:"flip"},guard:.7},{id:"ren",name:"렌 쿠로가네",title:"강철 군주의 사용자",kind:"hero",chapter:3,stats:{hp:1150,atk:64,def:1.1,speed:5},body:{height:1.95,shoulder:1.18,bulk:1.12,head:.95,leg:.52,wood:10251075,joint:2829099,accent:8003371,extras:["sash","kneepads","collar"]},stand:{name:"아이언 소버린",color:4639160,opacity:.55,glow:.7,body:{height:2.15,shoulder:1.4,bulk:1.25,head:.9,leg:.52,wood:4639160,joint:15267583,accent:1731466,extras:["visor","horns","pads","gauntlet"]}},hitColor:4647384,voice:{pitch:.9,tone:"metal"},stance:"cool",resource:{name:"시간",color:10474495,max:100,regen:1.5,start:20},combo:[le("소버린 잽","ready:0 jab_R:.35 ready:1",.3,[de(.07,.15,2.3,.85,1.5,.28)],{by:"stand"}),le("소버린 레프트","ready:0 jab_L:.35 ready:1",.3,[de(.07,.15,2.3,.85,1.5,.28)],{by:"stand"}),le("크로스","ready:0 cross_R:.4 ready:1",.36,[de(.1,.2,2.4,1,3,.35)],{by:"stand"}),Xn("강철 러시",.9,.32)],heavy:le("아이언 스트레이트","ready:0 wind_R:.4 straight_R:.6 straight_R:.8 ready:1",.75,[de(.36,.46,2.6,2.7,11,.7,{heavy:!0,stop:.14})],{by:"stand",sfx:"heavy"}),launcher:le("소버린 어퍼","ready:0 upperPrep_R:.3 upper_R:.55 ready:1",.5,[de(.16,.26,2.3,1.4,1,.7,{up:10})],{by:"stand",sfx:"heavy"}),air:le("공중 러시","rushA:0 rushB:.25 rushA:.5 rushB:.75 straight_R:1",.5,[de(.05,.4,2.2,.4,.5,.3,{every:.08,up:1.5})],{by:"stand",air:!0,sfx:"rush"}),skills:[{id:"barrage",name:"소버린 러시",desc:"수호령이 1.4초 동안 초고속 연타를 퍼붓고 마지막 일격으로 날려요.",cd:7,cost:0},{id:"zero_hour",name:"제로 아워",desc:"시간을 멈춰요. 3초(레벨 10부터 4초, 20부터 5초) 동안 렌과 그가 던진 것만 움직여요. 시간 게이지 60 소모. 적이 멈춘 시간에도 게이지가 20 이상이면 1초 동안 움직일 수 있어요.",cd:20,cost:60},{id:"precision_counter",name:"정밀 반격",desc:"0.7초 반격 자세. 그 사이 공격을 받으면 피해 없이 수호령이 강한 반격을 날려요.",cd:8,cost:0}],ult:{id:"zero_finale",name:"제로 아워 피날레",desc:"시간을 멈추고 수호령이 연타를 쌓은 뒤, 시간이 다시 흐르는 순간 한꺼번에 터뜨려요.",cd:0,cost:0},passives:[{lv:3,name:"침착함",desc:"패링 성공 시 시간 게이지 +20",key:"parryTime",value:20},{lv:6,name:"정밀 동작",desc:"치명타 확률 +10%",key:"crit",value:.1},{lv:10,name:"멈춘 1초",desc:"제로 아워 4초",key:"stopTime",value:1},{lv:15,name:"강철 주먹",desc:"수호령 공격 피해 +15%",key:"standDmg",value:.15},{lv:20,name:"군주의 세계",desc:"제로 아워 5초",key:"stopTime",value:2}],costumes:[{name:"흑단 교복",wood:10251075,joint:2829099,accent:8003371},{name:"백목 코트",wood:15260872,joint:5991290,accent:2837099},{name:"흑철",wood:3816e3,joint:13938487,accent:6958036}],dodge:{dist:3.2,dur:.38,style:"step"},guard:.8},{id:"daichi",name:"다이치 호시무라",title:"수복의 손",kind:"hero",chapter:4,stats:{hp:1150,atk:62,def:1.05,speed:5.3},body:{height:1.86,shoulder:1.15,bulk:1.1,head:1.02,leg:.5,wood:11566415,joint:2109536,accent:2109536,extras:["collar","belt","topknot"]},stand:{name:"멘딩 하트",color:6287552,opacity:.55,glow:.75,body:{height:2.05,shoulder:1.35,bulk:1.2,head:.95,leg:.5,wood:6287552,joint:16773280,accent:2794890,extras:["spikes","halo","gauntlet","pads"]}},hitColor:6287552,voice:{pitch:1,tone:"glass"},stance:"brawler",resource:{name:"수복",color:6287552,max:100,regen:1,start:30},combo:[le("하트 잽","ready:0 jab_R:.35 ready:1",.3,[de(.07,.15,2.2,.85,1.5,.28)],{by:"stand"}),le("하트 훅","ready:0 hook_L:.4 ready:1",.34,[de(.09,.18,2.2,.95,2.5,.32,{arc:150})],{by:"stand"}),le("하트 어퍼","ready:0 upperPrep_R:.3 upper_R:.55 ready:1",.4,[de(.13,.22,2.1,1,1,.4,{up:4})],{by:"stand"}),Xn("수복 러시",.8,.34)],heavy:le("재구성 강타","ready:0 hammerUp_R:.4 hammer_R:.6 hammer_R:.8 ready:1",.8,[de(.42,.54,2.5,2.6,7,.7,{heavy:!0,arc:140,stop:.13})],{by:"stand",sfx:"heavy"}),launcher:le("하트 라이즈","ready:0 upperPrep_R:.3 upper_R:.55 ready:1",.5,[de(.16,.26,2.2,1.3,1,.7,{up:10})],{by:"stand",sfx:"heavy"}),air:le("공중 연타","rushA:0 rushB:.25 rushA:.5 straight_R:1",.45,[de(.05,.35,2.1,.45,.5,.3,{every:.08,up:1.5})],{by:"stand",air:!0,sfx:"rush"}),skills:[{id:"restore",name:"수복",desc:"10m 안의 부서진 오브젝트를 원래대로 되돌려요. 돌아가는 파편이 지나가는 적을 맞히고, 되돌린 파편 수만큼 체력을 회복해요(최대 20%). 파편이 없으면 체력 6%만 회복.",cd:10,cost:30},{id:"rubble_seal",name:"잔해 봉인",desc:"수호령 일격으로 적을 수정 잔해 속에 2.5초 가둬요(보스는 1.2초).",cd:12,cost:25},{id:"shard_volley",name:"파편 투척",desc:"주변 파편을 날카로운 수정으로 고쳐 앞으로 발사해요(파편이 없으면 3발).",cd:6,cost:15}],ult:{id:"mending_frenzy",name:"멘딩 프렌지",desc:"연타로 적을 묶고 잔해로 재구성해 거대한 수정 기둥에 가둔 뒤 터뜨려요. 끝나면 체력 15% 회복.",cd:0,cost:0},passives:[{lv:3,name:"고쳐 쓰기",desc:"오브젝트 파괴 시 수복 +10",key:"breakGain",value:10},{lv:6,name:"단단한 마음",desc:"최대 체력 +10%",key:"hp",value:.1},{lv:10,name:"응급 수복",desc:"체력 30% 이하에서 초당 1% 회복",key:"lowRegen",value:.01},{lv:15,name:"정밀 재구성",desc:"잔해 봉인 시간 +1초",key:"sealTime",value:1},{lv:20,name:"흔들리지 않는 동네",desc:"공격력 +15%",key:"atk",value:.15}],costumes:[{name:"남색 교복",wood:11566415,joint:2109536,accent:2109536},{name:"여름 축제",wood:14262374,joint:14237754,accent:15921906},{name:"수정 장인",wood:9414840,joint:6287552,accent:2794890}],dodge:{dist:3.6,dur:.4,style:"slide"},guard:.78},{id:"luca",name:"루카 피오레",title:"생명을 피우는 자",kind:"hero",chapter:5,stats:{hp:1e3,atk:58,def:1,speed:5.5},body:{height:1.8,shoulder:1.05,bulk:.98,head:1,leg:.52,wood:15389352,joint:12092939,accent:15913291,extras:["cape","sash"]},stand:{name:"버던트 그레이스",color:10220139,opacity:.55,glow:.8,body:{height:2,shoulder:1.2,bulk:1.05,head:.9,leg:.53,wood:10220139,joint:16769658,accent:4099649,extras:["halo","fins","pads"]}},hitColor:11992954,voice:{pitch:1.15,tone:"bell"},stance:"elegant",resource:{name:"생명력",color:10220139,max:100,regen:4,start:50},combo:[le("그레이스 수도","ready:0 chopPrep_R:.25 chop_R:.5 ready:1",.34,[de(.09,.18,2.3,.85,1.5,.28,{arc:140})],{by:"stand"}),le("역수도","ready:0 chopPrep_L:.25 chop_L:.5 ready:1",.34,[de(.09,.18,2.3,.85,1.5,.28,{arc:140})],{by:"stand"}),le("장타","ready:0 palm_R:.45 ready:1",.4,[de(.12,.22,2.3,1.1,4,.35)],{by:"stand"}),Xn("생명 러시",.8,.3)],heavy:le("생명 과부하","ready:0 wind_R:.4 straight_R:.6 straight_R:.8 ready:1",.72,[de(.34,.44,2.5,2.2,8,.6,{heavy:!0,stop:.12})],{by:"stand",sfx:"heavy"}),launcher:le("그레이스 어퍼","ready:0 upperPrep_R:.3 upper_R:.55 ready:1",.5,[de(.16,.26,2.2,1.3,1,.7,{up:10})],{by:"stand"}),air:le("공중 수도","chopPrep_R:0 chop_R:.5 chop_R:1",.4,[de(.12,.24,2.1,1,4,.4,{up:2})],{by:"stand",air:!0}),skills:[{id:"bloom_sprite",name:"블룸 스프라이트",desc:"돌멩이를 생명체로 바꿔 10초 동안 가까운 적에게 씨앗을 쏘는 포탑을 만들어요(최대 2개).",cd:6,cost:25},{id:"thorn_snare",name:"가시 덩굴",desc:"목표 지점에 덩굴을 피워 반경 3m 안의 적을 2초 묶고 피해를 줘요.",cd:9,cost:25},{id:"reflect_moths",name:"반사 나방",desc:"나방 3마리를 만들어 주위를 돌게 해요. 맞을 때마다 한 마리가 피해를 대신 받고 그 피해를 공격자에게 되돌려요.",cd:14,cost:35}],ult:{id:"overgrowth",name:"오버그로스",desc:"수호령의 일격으로 적의 감각을 폭주시켜 5초 동안 느리게 만들고(속도 25%), 그 사이 연타를 퍼부어요.",cd:0,cost:0},passives:[{lv:3,name:"광합성",desc:"생명력 회복 +30%",key:"regen",value:.3},{lv:6,name:"두 번째 생명",desc:"소환수 지속시간 +40%",key:"summonTime",value:.4},{lv:10,name:"생명 감지",desc:"공격 적중 시 피해의 4% 회복",key:"lifesteal",value:.04},{lv:15,name:"만개",desc:"스프라이트 최대 3개",key:"maxSprite",value:1},{lv:20,name:"황금의 꿈",desc:"공격력 +15%",key:"atk",value:.15}],costumes:[{name:"황금 단풍",wood:15389352,joint:12092939,accent:15913291},{name:"봄 정원",wood:15783624,joint:6989903,accent:15241136},{name:"한밤 장미",wood:5126982,joint:14277081,accent:9313082}],dodge:{dist:3.6,dur:.38,style:"step"},guard:.72},{id:"wyatt",name:"와이엇 로완",title:"회전하는 송곳니",kind:"hero",chapter:6,stats:{hp:1e3,atk:56,def:.95,speed:5.6},body:{height:1.82,shoulder:1.08,bulk:1,head:1,leg:.52,wood:14463882,joint:9132587,accent:4877114,extras:["hat","scarf","belt"]},stand:{name:"스파이럴 팽",color:16752335,opacity:.6,glow:.8,body:{height:.75,shoulder:1,bulk:1.2,head:1.5,leg:.4,wood:16752335,joint:16773800,accent:16736162,extras:["crest"]},acts:[{height:.75,shoulder:1,bulk:1.2,head:1.5,leg:.4,wood:16752335,joint:16773800,accent:16736162,extras:["crest"]},{height:1,shoulder:1.05,bulk:1.15,head:1.35,leg:.42,wood:16757611,joint:16773800,accent:16744234,extras:["crest","fins"]},{height:1.35,shoulder:1.15,bulk:1.1,head:1.15,leg:.46,wood:16739230,joint:16769126,accent:11549306,extras:["crest","fins","pads"]},{height:2.1,shoulder:1.35,bulk:1.2,head:.95,leg:.52,wood:16765164,joint:16769126,accent:16723855,extras:["horns","halo","pads","gauntlet","wings"]}]},hitColor:16744392,voice:{pitch:1.2,tone:"brass"},stance:"gunslinger",resource:{name:"회전",color:16769126,max:100,regen:0,start:30},combo:[le("회전탄","ready:0 shoot_R:.3 shoot_R:.7 ready:1",.3,[],{shot:{t:.08,kind:"spin"},sfx:"shot"}),le("왼손 회전탄","ready:0 shoot_L:.3 shoot_L:.7 ready:1",.3,[],{shot:{t:.08,kind:"spin"},sfx:"shot"}),le("삼연 회전탄","ready:0 aim_R:.3 aim_R:.8 ready:1",.45,[],{shot:{t:.12,kind:"spin",count:3,spread:12},sfx:"shot"}),le("박차 킥","ready:0 kickPrep_R:.3 kick_R:.55 ready:1",.45,[de(.16,.26,1.8,1.4,7,.4,{heavy:!0})],{step:.6,sfx:"heavy",cancel:.85})],heavy:le("충전 회전탄","ready:0 aim_R:.5 aim_R:.85 ready:1",.65,[],{shot:{t:.35,kind:"spinBig"},sfx:"shot"}),launcher:le("올려차기","ready:0 kickPrep_R:.3 kick_R:.55 ready:1",.48,[de(.15,.25,1.8,1.2,1,.7,{up:9})]),air:le("공중 사격","jumpUp:0 shoot_R:.4 shoot_R:1",.35,[],{air:!0,shot:{t:.08,kind:"spin",count:2,spread:8},sfx:"shot"}),skills:[{id:"act_shift",name:"ACT 전환",desc:"수호령을 ACT1→2→3 순서로 진화시켜요(회전 20 소모). ACT1: 빠른 회전탄, ACT2: 맞은 자리에 회전 구멍이 남아 적을 쫓아가며 피해, ACT3: 구멍 속으로 순간이동 가능.",cd:1.5,cost:20},{id:"spin_burst",name:"회전 폭발",desc:"ACT별 강화탄. ACT1: 5발 부채꼴, ACT2: 추적 구멍 3개, ACT3: 관통탄.",cd:7,cost:30},{id:"hole_warp",name:"구멍 워프",desc:"ACT3: 가장 가까운 회전 구멍(또는 락온 대상 뒤)으로 순간이동해 박차 킥. ACT1~2: 구르며 회전탄 2발.",cd:6,cost:20}],ult:{id:"infinite_spin",name:"ACT4: 무한 회전",desc:"말 달리듯 힘을 실어 ACT4를 불러내 무한 회전탄을 쏴요. 맞은 적은 방어 불가로 4초 동안 회전 피해를 계속 받아요.",cd:0,cost:0},passives:[{lv:3,name:"기수의 감각",desc:"이동 중 회전 충전 +30%",key:"spinGain",value:.3},{lv:6,name:"황금 비율",desc:"회전탄 피해 +15%",key:"shotDmg",value:.15},{lv:10,name:"긴 레이스",desc:"최대 체력 +15%",key:"hp",value:.15},{lv:15,name:"두 번째 구멍",desc:"ACT2 구멍 지속 +2초",key:"holeTime",value:2},{lv:20,name:"무한으로",desc:"궁극기 충전 +25%",key:"ultGain",value:.25}],costumes:[{name:"평원 기수",wood:14463882,joint:9132587,accent:4877114},{name:"별빛 레이서",wood:13154536,joint:3813227,accent:16769126},{name:"붉은 협곡",wood:11887934,joint:3810840,accent:15259056}],dodge:{dist:4.2,dur:.42,style:"roll"},guard:.6}],es=[],ts=(s,e,t)=>[{name:"기본",wood:s,joint:e,accent:t}],ns={id:"none",name:"-",desc:"",cd:0,cost:0},Rn=[{id:"vallis",name:"발리스 백작",title:"피의 장원의 주인",kind:"boss",chapter:1,undead:!0,ai:"boss",phases:[.5],armor:1,stats:{hp:4200,atk:56,def:1.1,speed:5.2},body:{height:2,shoulder:1.22,bulk:1.1,head:.95,leg:.52,wood:15261904,joint:7999263,accent:7999263,extras:["cape","collar","spikes"]},hitColor:16722506,voice:{pitch:.75,tone:"organic"},stance:"regal",resource:{name:"피",color:16722506,max:100,regen:5,start:50},combo:[le("할퀴기","ready:0 clawPrep_R:.3 claw_R:.55 ready:1",.5,[de(.2,.3,2.2,.9,3,.35,{arc:150})],{sfx:"whoosh"}),le("역할퀴기","ready:0 clawPrep_L:.3 claw_L:.55 ready:1",.5,[de(.2,.3,2.2,.9,3,.35,{arc:150})],{sfx:"whoosh"}),le("흡혈 돌진","ready:0 lunge:.4 lunge:.7 ready:1",.7,[de(.25,.45,2.4,1.4,6,.5)],{step:3,sfx:"heavy"})],heavy:le("얼음 손아귀","ready:0 wind_R:.45 palm_R:.65 palm_R:.8 ready:1",.9,[de(.5,.62,2.2,1.8,3,.6)],{sfx:"heavy"}),skills:[{id:"eye_beam",name:"체액 광선",desc:"눈에서 고압 광선을 쏴요(빠른 직선, 큰 피해).",cd:7,cost:0},{id:"freeze_touch",name:"동결의 손",desc:"닿은 상대를 얼려 3초 동안 느리게 하고 지속 피해.",cd:8,cost:0},{id:"blood_drain",name:"흡혈",desc:"2페이즈: 공격 적중 시 피해의 30% 회복.",cd:0,cost:0},{id:"night_dash",name:"밤의 연참",desc:"2페이즈: 사라졌다 나타나며 세 번 베어요.",cd:12,cost:0}],ult:ns,passives:es,costumes:ts(15261904,7999263,7999263),dodge:{dist:4,dur:.35,style:"blink"},guard:.6},{id:"ahzar",name:"고대의 아자르",title:"진화하는 기둥의 전사",kind:"boss",chapter:2,ai:"boss",phases:[.6,.25],armor:2,stats:{hp:5e3,atk:60,def:1.25,speed:5},body:{height:2.2,shoulder:1.4,bulk:1.4,head:.9,leg:.5,wood:13214330,joint:7031338,accent:15325350,extras:["horns","belt","kneepads","pads"]},hitColor:16773280,voice:{pitch:.65,tone:"organic"},stance:"brawler",resource:{name:"빛",color:16773280,max:100,regen:5,start:50},combo:[le("빛의 칼날","ready:0 chopPrep_R:.3 chop_R:.55 ready:1",.55,[de(.22,.32,3,1,4,.4,{arc:170})],{sfx:"whoosh"}),le("역칼날","ready:0 chopPrep_L:.3 chop_L:.55 ready:1",.55,[de(.22,.32,3,1,4,.4,{arc:170})],{sfx:"whoosh"}),le("어깨 돌격","ready:0 lunge:.4 lunge:.7 ready:1",.7,[de(.25,.45,2.2,1.5,9,.6,{heavy:!0})],{step:3.5,sfx:"heavy"})],heavy:le("내려찍기","ready:0 slamPrep:.45 slam:.65 slam:.8 ready:1",1,[de(.55,.66,3.4,2.2,7,.7,{arc:360,heavy:!0,up:4})],{sfx:"heavy"}),skills:[{id:"wind_blades",name:"바람 칼날",desc:"부채꼴로 바람 칼날 5개를 날려요.",cd:6,cost:0},{id:"adapt",name:"적응",desc:"같은 기술에 연속으로 맞으면 그 기술 피해를 15%씩(최대 60%) 덜 받아요.",cd:0,cost:0},{id:"evolve_dive",name:"궁극 진화: 급강하",desc:"3페이즈: 날개를 펴고 높이 날아올라 목표 지점을 내리꽂아요.",cd:8,cost:0},{id:"flash",name:"섬광",desc:"3페이즈: 온몸에서 빛을 터뜨려 주변을 밀어내요.",cd:10,cost:0}],ult:ns,passives:es,costumes:ts(13214330,7031338,15325350),dodge:{dist:3.5,dur:.4,style:"step"},guard:.7},{id:"malvane",name:"말베인 경",title:"검은 자오선의 지배자",kind:"boss",chapter:3,ai:"boss",phases:[.6,.3],armor:1,stats:{hp:5200,atk:62,def:1.2,speed:5.4},body:{height:1.95,shoulder:1.2,bulk:1.12,head:.95,leg:.53,wood:15784104,joint:9071903,accent:2760509,extras:["collar","sash","pads"]},stand:{name:"블랙 메리디언",color:16724821,opacity:.55,glow:.8,body:{height:2.2,shoulder:1.45,bulk:1.25,head:.9,leg:.52,wood:16724821,joint:1710618,accent:9048112,extras:["horns","wings","pads","gauntlet"]}},hitColor:16724821,voice:{pitch:.8,tone:"metal"},stance:"regal",resource:{name:"자오선",color:16724821,max:100,regen:5,start:50},combo:[le("자오선 잽","ready:0 jab_R:.35 ready:1",.36,[de(.1,.2,2.3,.9,2,.3)],{by:"stand"}),le("자오선 훅","ready:0 hook_L:.4 ready:1",.4,[de(.12,.22,2.3,1,3,.35,{arc:150})],{by:"stand"}),Xn("자오선 러시",1,.3)],heavy:le("지배자의 발차기","ready:0 kickPrep_R:.35 kick_R:.6 ready:1",.7,[de(.3,.42,2,2,10,.6,{heavy:!0})],{sfx:"heavy",step:1}),skills:[{id:"knife_fan",name:"나이프 부채",desc:"나이프 7자루를 부채꼴로 던져요.",cd:5,cost:0},{id:"meridian_stop",name:"자오선 정지",desc:"시간을 멈추고(1페이즈 2초 → 3페이즈 4초) 나이프를 둘러싸듯 던져 둔 뒤 시간을 되돌려요.",cd:16,cost:0},{id:"pillar_drop",name:"석주 낙하",desc:"2페이즈부터: 하늘에서 석주를 떨어뜨려요(그림자를 보고 피하기).",cd:12,cost:0}],ult:ns,passives:es,costumes:ts(15784104,9071903,2760509),dodge:{dist:4,dur:.35,style:"blink"},guard:.7},{id:"keene",name:"킨 사토",title:"조용한 불씨",kind:"boss",chapter:4,ai:"boss",phases:[.5],armor:1,stats:{hp:4600,atk:58,def:1.1,speed:5.2},body:{height:1.84,shoulder:1.08,bulk:1,head:1,leg:.52,wood:14862758,joint:6253427,accent:6253427,extras:["collar","belt"]},stand:{name:"콰이엇 엠버",color:16747069,opacity:.55,glow:.8,body:{height:2,shoulder:1.2,bulk:1.05,head:1.05,leg:.53,wood:16747069,joint:2763306,accent:16765088,extras:["visor","fins","pads"]}},hitColor:16747069,voice:{pitch:1,tone:"glass"},stance:"elegant",resource:{name:"불씨",color:16747069,max:100,regen:5,start:50},combo:[le("엠버 잽","ready:0 jab_R:.35 ready:1",.36,[de(.1,.2,2.2,.9,2,.3)],{by:"stand"}),le("엠버 킥","ready:0 kickPrep_R:.3 kick_R:.55 ready:1",.5,[de(.18,.28,2.2,1.1,5,.4)],{by:"stand"})],heavy:le("점화 손바닥","ready:0 wind_R:.4 palm_R:.6 palm_R:.8 ready:1",.8,[de(.42,.54,2.2,1.2,2,.4)],{by:"stand",sfx:"heavy"}),skills:[{id:"touch_bomb",name:"접촉 폭탄",desc:"손이 닿은 상대에 폭탄 표식을 붙여요. 2초 뒤 폭발(회피 중이면 피해 절반).",cd:6,cost:0},{id:"seeker_tank",name:"불씨 정령",desc:"가장 가까운 대상을 쫓아가 닿으면 폭발하는 불씨 정령을 보내요. 공격하면 꺼뜨릴 수 있어요.",cd:10,cost:0},{id:"prop_mine",name:"사물 지뢰",desc:"근처 오브젝트를 폭탄으로 바꿔요. 다가가거나 때리면 터져요.",cd:12,cost:0},{id:"bubble_bombs",name:"떠도는 재",desc:"2페이즈: 천천히 다가오는 흐릿한 재 덩어리 4개를 띄워요. 닿으면 폭발.",cd:11,cost:0}],ult:ns,passives:es,costumes:ts(14862758,6253427,6253427),dodge:{dist:3.8,dur:.38,style:"step"},guard:.7},{id:"fantasma",name:"일 판타스마",title:"지워진 왕관",kind:"boss",chapter:5,ai:"boss",phases:[.5],armor:1,stats:{hp:5e3,atk:66,def:1.15,speed:5.5},body:{height:1.92,shoulder:1.18,bulk:1.08,head:.98,leg:.52,wood:14268827,joint:3811914,accent:3811914,extras:["cape","spikes"]},stand:{name:"이레이즈드 크라운",color:10170623,opacity:.55,glow:.85,body:{height:2.15,shoulder:1.35,bulk:1.2,head:.95,leg:.52,wood:10170623,joint:16769658,accent:4853642,extras:["halo","horns","pads","gauntlet"]}},hitColor:12607743,voice:{pitch:.85,tone:"bell"},stance:"regal",resource:{name:"왕관",color:10170623,max:100,regen:5,start:50},combo:[le("크라운 수도","ready:0 chopPrep_R:.3 chop_R:.55 ready:1",.42,[de(.14,.24,2.4,1.1,3,.35,{arc:150})],{by:"stand"}),le("크라운 관수","ready:0 wind_R:.35 straight_R:.55 ready:1",.55,[de(.22,.32,2.6,1.5,7,.5,{heavy:!0})],{by:"stand",sfx:"heavy"})],heavy:le("왕관의 일격","ready:0 wind_R:.45 straight_R:.62 straight_R:.8 ready:1",.8,[de(.46,.56,2.7,2.8,12,.8,{heavy:!0,stop:.15})],{by:"stand",sfx:"heavy"}),skills:[{id:"time_erase",name:"위상 이탈",desc:"2.5초 동안 세계에서 위상을 벗어나요. 그동안 보스에게 공격이 닿지 않고, 보스는 플레이어 뒤로 이동해 강타를 준비해요.",cd:14,cost:0},{id:"premonition",name:"선견",desc:"공격 동작 중이 아닐 때 받는 공격을 35%(2페이즈 50%) 확률로 미리 보고 옆으로 피해요.",cd:0,cost:0},{id:"erase_chop",name:"위상 연격",desc:"2페이즈: 순간이동하며 수도를 세 번 휘둘러요.",cd:9,cost:0}],ult:ns,passives:es,costumes:ts(14268827,3811914,3811914),dodge:{dist:4,dur:.3,style:"blink"},guard:.7},{id:"silas",name:"사일러스 크로우",title:"원시의 기수",kind:"boss",chapter:6,ai:"boss",phases:[.6,.3],armor:1,stats:{hp:5400,atk:64,def:1.15,speed:6},body:{height:1.86,shoulder:1.1,bulk:1.02,head:1,leg:.52,wood:14200954,joint:2771498,accent:2771498,extras:["visor","belt","kneepads"]},stand:{name:"프라이멀 라이더",color:7330890,opacity:.5,glow:.7,body:{height:1.6,shoulder:1.1,bulk:1.3,head:1.3,leg:.48,wood:7330890,joint:16769126,accent:2779946,extras:["jaw","tail","spikes"]}},hitColor:9174874,voice:{pitch:1.05,tone:"organic"},stance:"boxer",resource:{name:"본능",color:9174874,max:100,regen:5,start:50},combo:[le("기수 잽","ready:0 jab_R:.35 ready:1",.32,[de(.08,.16,1.8,.9,2,.3)]),le("기수 킥","ready:0 kickPrep_R:.3 round_R:.55 ready:1",.48,[de(.16,.28,2,1.1,5,.4,{arc:170})]),le("발톱 돌진","ready:0 lunge:.4 claw_R:.7 ready:1",.6,[de(.22,.42,2.3,1.4,6,.5)],{step:3,sfx:"whoosh"})],heavy:le("꼬리 휩쓸기","ready:0 sweep_R:.45 sweep_R:.7 ready:1",.8,[de(.35,.5,3,1.8,6,.6,{arc:360,up:3})],{sfx:"heavy"}),skills:[{id:"dino_form",name:"야수화",desc:"1페이즈 종료 시 비늘 덮인 야수 형태로 변해 속도·공격력이 올라요.",cd:0,cost:0},{id:"raptor_pack",name:"사냥 무리",desc:"작은 비늘 짐승 2마리를 불러요.",cd:14,cost:0},{id:"pounce",name:"덮치기",desc:"높이 도약해 목표를 덮쳐요.",cd:7,cost:0}],ult:ns,passives:es,costumes:ts(14200954,2771498,2771498),dodge:{dist:4.5,dur:.35,style:"roll"},guard:.6}],Rh={height:2,shoulder:1.15,bulk:1.35,head:1.35,leg:.48,wood:7313994,joint:2767386,accent:14205040,extras:["jaw","tail","spikes","kneepads"]},Xx=[le("물어뜯기","stance_beast:0 lunge:.4 lunge:.6 stance_beast:1",.45,[de(.15,.3,2.4,1.3,4,.4)],{step:2.5,sfx:"whoosh"}),le("발톱 연격","stance_beast:0 clawPrep_R:.25 claw_R:.45 clawPrep_L:.6 claw_L:.8 stance_beast:1",.6,[de(.15,.25,2.2,.9,2,.3,{arc:150}),de(.4,.5,2.2,1,4,.35,{arc:150})],{sfx:"whoosh"})],Yx={brawler:{combo:[le("잽","ready:0 jab_R:.4 ready:1",.45,[de(.16,.26,1.7,.8,2,.3)]),le("훅","ready:0 hook_L:.45 ready:1",.5,[de(.2,.3,1.8,.9,3,.35,{arc:140})])],heavy:le("강타","ready:0 wind_R:.45 straight_R:.65 ready:1",.8,[de(.45,.55,2,1.6,6,.5,{heavy:!0})],{sfx:"heavy"})},rusher:{combo:[le("할퀴기","ready:0 clawPrep_R:.3 claw_R:.55 ready:1",.42,[de(.15,.25,1.9,.8,2,.3,{arc:150})],{sfx:"whoosh"}),le("돌진","ready:0 lunge:.4 lunge:.65 ready:1",.55,[de(.2,.38,2,1.1,5,.4)],{step:2.6,sfx:"whoosh"})],heavy:le("뛰어들기","ready:0 jumpUp:.35 diveKick:.6 land:.85 ready:1",.8,[de(.45,.6,2,1.5,6,.5,{heavy:!0})],{step:3.5,sfx:"heavy"})},ranged:{combo:[le("사격","ready:0 aim_R:.3 aim_R:.8 ready:1",.6,[],{shot:{t:.25,kind:"bullet"},sfx:"shot"})],heavy:le("연사","ready:0 aim_R:.2 aim_R:.9 ready:1",1,[],{shot:{t:.3,kind:"bullet",count:3,spread:14},sfx:"shot"})},tank:{combo:[le("내려치기","ready:0 hammerUp_R:.4 hammer_R:.6 ready:1",.75,[de(.38,.5,2.2,1.3,5,.45,{arc:140,heavy:!0})],{sfx:"heavy"}),le("밀쳐내기","ready:0 palms:.45 ready:1",.6,[de(.22,.32,2,1,8,.4)])],heavy:le("땅울림","ready:0 slamPrep:.45 slam:.65 ready:1",1.1,[de(.6,.72,3.2,1.8,6,.6,{arc:360,up:4,heavy:!0})],{sfx:"heavy"})}},en=(s,e,t,n,i,r,o=1.1)=>({height:s,shoulder:o,bulk:e,head:1,leg:.5,wood:t,joint:n,accent:i,extras:r});function tn(s,e,t,n,i,r,o,a,l,c={}){const h=Yx[n];return{id:s,name:e,title:"",kind:"enemy",chapter:t,ai:n,body:i,hitColor:l,stats:{hp:r,atk:o,def:1,speed:a},voice:{pitch:1,tone:"wood"},stance:n==="rusher"?"beast":n==="ranged"?"gunslinger":"brawler",resource:{name:"-",color:l,max:1,regen:0,start:0},combo:[...h.combo],heavy:h.heavy,skills:[],ult:{id:"none",name:"-",desc:"",cd:0,cost:0},passives:[],costumes:[{name:"기본",wood:i.wood,joint:i.joint,accent:i.accent}],dodge:{dist:3,dur:.4,style:"step"},guard:.5,...c}}const Vl=[tn("ghoul","장원의 굴",1,"rusher",en(1.75,.95,10134410,4864570,4864570,["spikes"]),360,34,4.4,10157930,{undead:!0}),tn("ghoul_knight","굴 기사",1,"tank",en(2.1,1.35,9080704,3811882,5904922,["pads","horns","kneepads"],1.3),1100,44,3.8,10157930,{undead:!0,armor:1}),tn("thrall","기둥의 종",2,"rusher",en(1.8,1,13218442,5917226,15325350,["belt"]),400,36,5,16773280),tn("acolyte","기둥의 사도",2,"tank",en(2.05,1.3,12098154,4864538,15325350,["horns","belt","pads"],1.3),1150,46,4,16773280,{armor:1}),tn("hired","고용된 사용자",3,"ranged",en(1.82,1,13148282,2763338,4864634,["visor","sash"]),380,34,4.6,11569919),tn("duelist","수호령 결투가",3,"brawler",en(1.95,1.15,12094042,2763306,9054794,["pads","coat"],1.2),1100,48,4.8,16738954,{armor:1}),tn("delinquent","골목 불량배",4,"brawler",en(1.8,1.05,13148282,2764880,2764880,["collar","mohawk"]),400,36,4.8,6992127),tn("bruiser","거구의 불량배",4,"tank",en(2.1,1.4,12095594,2763306,2764880,["collar","pads"],1.35),1200,46,3.9,6992127,{armor:1}),tn("gunman","조직의 총잡이",5,"ranged",en(1.84,1,13676688,1710618,1710618,["hat","sash"]),380,36,4.6,16765034),tn("enforcer","조직의 해결사",5,"brawler",en(2,1.2,12624e3,1710618,6953498,["coat","pads"],1.25),1150,50,4.8,16765034,{armor:1}),tn("raptor","비늘 짐승",6,"rusher",en(1.3,1,8034890,2767386,14205040,["jaw","tail"]),340,34,6.2,9174874),tn("outrider","황야의 추격자",6,"ranged",en(1.85,1.05,14200954,5913114,9062954,["hat","scarf"]),1e3,46,5.2,16756842,{armor:1})],Vn=(s,e,t,n=!1,i=1,r=0)=>Array.from({length:e},(o,a)=>{const l=r+a/e*Math.PI*2;return{type:s,x:Math.cos(l)*t,z:Math.sin(l)*t,r:-l+Math.PI/2,s:i,d:n}});let Ch=7;const $r=()=>(Ch=Ch*16807%2147483647)/2147483647,wt=(s,e,t,n,i=!0,r=1)=>Array.from({length:e},()=>{const o=$r()*Math.PI*2,a=t+$r()*(n-t);return{type:s,x:Math.cos(o)*a,z:Math.sin(o)*a,r:$r()*6,s:r*(.85+$r()*.3),d:i}}),Tn=[{id:"manor",name:"진홍의 장원",chapter:1,part:"CHAPTER I",subtitle:"꺼진 등대",sky:[1182238,4856378],fog:2757936,fogDensity:.022,ground:3814464,groundLine:2761776,key:12099839,keyIntensity:2,fill:5251136,rim:16738954,ambient:.55,radius:22,props:[...Vn("column",10,19),...Vn("statue",4,14,!0,1,.4),...wt("crate",6,6,13),...wt("candle",8,4,15,!0,1),{type:"house",x:0,z:-27,s:2.2}],waves:[[["ghoul",3]],[["ghoul_knight",1],["ghoul",2]]],boss:"vallis",intro:"등대의 불이 꺼진 밤. 장원의 창마다 붉은 빛이 켜졌다.",bossIntro:"발리스 백작",bossLine:"등불은 꺼지기 위해 있는 것이다. 이 마을에 아침은 오지 않는다.",outro:"등대에 다시 불이 켜졌다. 그러나 모래시계의 조각은 아직 남아 있다."},{id:"temple",name:"가라앉은 신전",chapter:2,part:"CHAPTER II",subtitle:"깨어난 수호자",sky:[6961690,15771744],fog:14195296,fogDensity:.018,ground:12098160,groundLine:9072720,key:16767136,keyIntensity:2.6,fill:9064496,rim:16769184,ambient:.6,radius:23,props:[...Vn("pillar",8,17,!0),...Vn("obelisk",4,21,!1,1.2,.3),...wt("rock",6,8,15),...wt("barrel",4,5,12),{type:"arch",x:0,z:-22,s:1.6}],waves:[[["thrall",3]],[["acolyte",1],["thrall",2]]],boss:"ahzar",intro:"밀림 아래 가라앉은 신전. 탐사대의 횃불에 돌로 된 눈이 빛났다.",bossIntro:"고대의 아자르",bossLine:"침입자여. 네 싸움법은 이미 배웠다.",outro:"수호자는 다시 잠들었다. 탐사대는 조각 하나를 안고 밀림을 빠져나왔다."},{id:"rooftops",name:"시계탑 옥상",chapter:3,part:"CHAPTER III",subtitle:"멈춘 도시",sky:[330272,1714778],fog:1055290,fogDensity:.02,ground:4868693,groundLine:3355453,key:10139903,keyIntensity:2.1,fill:1714778,rim:16765056,ambient:.5,radius:21,props:[...Vn("wall",12,21,!1,1),...wt("tank",3,9,15),...wt("chimney",5,7,16),...wt("crate",5,5,12),...wt("lamp",4,10,16)],waves:[[["hired",2],["duelist",0]],[["duelist",1],["hired",2]]],boss:"malvane",intro:"도시의 시계가 하나둘 멈췄다. 마지막으로 움직이는 시계는 탑 꼭대기에 있다.",bossIntro:"말베인 경",bossLine:"시간은 상품이다. 그리고 이 도시의 시간은 전부 내 것이다.",outro:"도시의 시계들이 일제히 다시 울렸다."},{id:"town",name:"축제의 항구 거리",chapter:4,part:"CHAPTER IV",subtitle:"불꽃 전야",sky:[3811930,16751226],fog:14715530,fogDensity:.016,ground:6974058,groundLine:5592405,key:16760992,keyIntensity:2.4,fill:6965898,rim:16769216,ambient:.6,radius:22,props:[...Vn("house",6,26,!1,1.4),...wt("lamp",6,10,18),...wt("tree",5,14,19,!0),...wt("car",3,8,14),...wt("bench",4,5,12),...wt("fence",4,15,19)],waves:[[["delinquent",3]],[["bruiser",1],["delinquent",2]]],boss:"keene",intro:"불꽃축제 전날 저녁. 거리 곳곳에 화약 냄새가 남아 있다.",bossIntro:"킨 사토",bossLine:"내일 밤, 이 항구는 역사상 가장 큰 불꽃이 된다.",outro:"축제는 예정대로 열렸다. 부서진 거리는 모두 고쳐져 있었다."},{id:"colosseum",name:"폐허의 야외극장",chapter:5,part:"CHAPTER V",subtitle:"도둑맞은 하루",sky:[5929648,16767120],fog:15255696,fogDensity:.014,ground:13152384,groundLine:10520672,key:16773312,keyIntensity:2.8,fill:9072720,rim:16771248,ambient:.65,radius:22,props:[...Vn("arch",14,24,!1,1.1),...Vn("column",6,16,!0,1,.2),...wt("rock",5,7,14),...wt("statue",2,10,14)],waves:[[["gunman",2],["enforcer",0]],[["enforcer",1],["gunman",2]]],boss:"fantasma",intro:"버려진 야외극장. 사람들이 잃어버린 하루가 무대 위에서 상영되고 있다.",bossIntro:"일 판타스마",bossLine:"막이 오르면, 관객은 아무것도 기억하지 못하지.",outro:"훔친 하루들이 주인에게 돌아갔다. 극장에 꽃이 피었다."},{id:"trail",name:"운석 협곡",chapter:6,part:"CHAPTER VI",subtitle:"마지막 배달",sky:[4886736,16765088],fog:15777936,fogDensity:.012,ground:13671008,groundLine:11565640,key:16774360,keyIntensity:3,fill:10510400,rim:16773328,ambient:.7,radius:24,props:[...wt("cactus",8,8,20),...wt("rock",8,10,22,!1,1.5),...Vn("fence",10,20,!0),...wt("cart",2,6,12),...wt("barrel",4,5,14)],waves:[[["raptor",3]],[["outrider",1],["raptor",2]]],boss:"silas",intro:"운석이 떨어진 붉은 협곡. 배달 가방 속 조각이 뜨겁게 떨린다.",bossIntro:"사일러스 크로우",bossLine:"그 조각을 내놓아라, 우편배달부. 여기가 네 종착역이다.",outro:"마지막 조각이 제자리를 찾았다. 등불의 혈통의 긴 여정이 끝났다."}],qx=new Map([...dn,...Rn,...Vl].map(s=>[s.id,s])),us=s=>qx.get(s),is={edmund:{era:"1880년대 · 북해의 등대 마을",profile:'등대지기의 아들. 해안 수도원의 수도승들에게 햇빛을 숨에 담아 두는 "태양 호흡"을 배웠다. 느긋하고 예의 바르지만 한번 맞서면 물러서지 않는다.',events:["폭풍우 치던 밤, 등대의 불빛을 꺼뜨리는 귀족을 목격한다","수도원에서 일곱 해 동안 호흡을 수련한다","모래시계 조각을 품은 발리스 백작의 장원으로 향한다"],traits:"정면 승부형. 넓은 공격 범위와 단단한 방어, 호흡을 실은 일격이 강하다. 언데드에게 특히 강력하다.",lore:"태양 호흡은 낮 동안 들이쉰 빛을 몸에 저장했다가 주먹으로 내보내는 기술이다.",relations:[{id:"vallis",label:"첫 번째 숙적"},{id:"leo",label:"증손자"}]},leo:{era:"1930년대 · 남미의 밀림 탐사대",profile:"순회 서커스의 마술사 출신 모험가. 손재주와 말솜씨로 상대를 속이고, 추를 단 밧줄을 무기로 쓴다. 증조부의 호흡 기록을 반쯤 독학했다.",events:["탐사대의 통역으로 고용된다","가라앉은 신전에서 잠든 수호 전사를 깨우고 만다","탐사대를 지키기 위해 아자르와 맞선다"],traits:"트릭스터형. 긴 사거리, 함정과 반격, 적을 혼란시키는 도발로 판을 뒤집는다.",lore:"레오의 원칙: 이길 수 없는 싸움이면 판 자체를 바꿔라.",relations:[{id:"edmund",label:"증조부"},{id:"ahzar",label:"숙적"},{id:"ren",label:"조카손자"}]},ren:{era:"1980년대 · 항구 조선소",profile:"조선소 견습 기계공. 무뚝뚝하지만 손이 정확하다. 태풍이 몰아치던 날 강철 기사의 모습을 한 수호령이 깨어났다.",events:["수호령의 각성으로 조선소 크레인을 부수고 만다","도시의 시계들이 하나씩 멈추는 사건을 쫓는다","시계탑 꼭대기에서 말베인 경과 마주한다"],traits:"압도적 근접전. 빠른 연타, 정밀한 반격, 그리고 짧은 시간 정지.",lore:"아이언 소버린은 기계의 톱니처럼 정확하다. 시간을 붙잡는 힘도 정밀함에서 나온다.",relations:[{id:"leo",label:"종조부"},{id:"malvane",label:"숙적"},{id:"daichi",label:"사촌"}]},daichi:{era:"1990년대 · 불꽃축제가 열리는 항구 거리",profile:"목수 견습생. 동네 사람들의 부탁이면 무엇이든 고쳐 준다. 부서진 것을 원래 모양으로 되돌리는 수호령을 가졌다.",events:["축제 준비 중 거리 곳곳에서 작은 폭발이 일어난다","부서진 가게들을 고치며 단서를 모은다","불꽃 장인 킨 사토의 계획을 알아챈다"],traits:"공격과 회복을 결합. 환경을 부수고, 고치고, 그 잔해를 무기로 쓴다.",lore:'멘딩 하트가 되돌리는 것은 "모양"이다. 다이치는 모양을 조금 바꿔 고치는 법을 익혔다.',relations:[{id:"ren",label:"사촌"},{id:"keene",label:"숙적"}]},luca:{era:"2000년대 · 폐허가 된 오페라 극장 마을",profile:"식물원의 정원사. 시든 것을 다시 피우는 데 재능이 있다. 무생물에 생명을 불어넣는 수호령을 가졌다.",events:["마을 사람들이 하루씩 기억을 잃는 일이 생긴다","버려진 극장에서 가면 쓴 연출가의 소문을 듣는다","무대 위에서 일 판타스마와 맞선다"],traits:"생명 창조. 포탑·덩굴·반사 나방 같은 생명체를 부려 다양한 상황에 대응한다.",lore:"버던트 그레이스가 불어넣은 생명은 너무 넘치면 상대의 감각을 폭주시킨다.",relations:[{id:"fantasma",label:"숙적"},{id:"wyatt",label:"평행 세계의 혈족"}]},wyatt:{era:"1890년대(평행 세계) · 운석이 떨어진 협곡",profile:"우편 기수. 말에서 떨어진 뒤로 회전하는 탄환을 쏘는 수호령을 얻었다. 회전은 단계를 밟아 진화한다.",events:["운석 조각을 배달하라는 의뢰를 받는다","무법자 무리에게 쫓긴다","협곡 끝에서 사일러스 크로우와 결판을 낸다"],traits:"원거리 회전탄과 ACT 진화. 단계마다 싸우는 방식이 완전히 달라진다.",lore:"회전은 쌓일수록 깊어진다. 마지막 단계에서 회전은 끝이 없어진다.",relations:[{id:"silas",label:"숙적"},{id:"luca",label:"평행 세계의 혈족"}]},vallis:{era:"1880년대",profile:"등대 마을을 다스리는 노귀족. 모래시계 조각으로 밤에만 사는 몸이 되었고, 등대의 빛을 꺼 마을을 영원한 밤에 가두려 한다.",events:["모래시계 조각을 손에 넣는다","장원의 하인들을 굴로 바꾼다"],traits:"흡혈 회복, 동결의 손, 고압 광선. 2페이즈에 순간이동 연참.",lore:"태양 호흡에 약하다.",relations:[{id:"edmund",label:"숙적"}]},ahzar:{era:"고대 → 1930년대",profile:"가라앉은 신전을 지키도록 빚어진 수호 전사. 침입자와 싸울수록 그 싸움법에 적응한다.",events:["탐사대의 발소리에 깨어난다","신전의 모래시계 조각을 지키려 한다"],traits:"긴 빛의 칼날, 바람 칼날, 적응. 3페이즈에 날개를 펼친 급강하.",lore:"같은 수는 두 번 통하지 않는다.",relations:[{id:"leo",label:"숙적"}]},malvane:{era:"1980년대",profile:"시계 재벌. 도시의 시계탑에 모래시계 조각을 박아 넣고, 멈춘 시간 속에서 홀로 움직이는 힘을 얻었다.",events:["도시의 시계를 하나씩 멈춘다","수호령 사용자들을 고용한다"],traits:"나이프 투척, 시간 정지, 석주 낙하. 페이즈가 오를수록 정지 시간이 길어진다.",lore:"렌이 시간 게이지를 남겨 두면, 멈춘 시간 속에서도 잠시 움직일 수 있다.",relations:[{id:"ren",label:"숙적"}]},keene:{era:"1990년대",profile:"불꽃놀이 장인. 축제의 밤, 항구 전체를 거대한 불꽃으로 터뜨려 이름을 남기려 한다.",events:["거리 곳곳에 불씨를 숨긴다","방해하는 다이치를 노린다"],traits:"접촉 폭탄 표식, 불씨 정령, 사물 지뢰, 떠도는 재.",lore:"불씨 정령은 공격으로 꺼뜨릴 수 있다.",relations:[{id:"daichi",label:"숙적"}]},fantasma:{era:"2000년대",profile:"버려진 극장의 가면 연출가. 사람들의 시간을 한 장면씩 훔쳐 자기 무대를 채운다.",events:["마을 사람들의 하루를 훔친다","무대 위에서 루카를 기다린다"],traits:"위상 이탈로 공격을 무효화하고 뒤를 잡는다. 선견으로 공격을 미리 피한다.",lore:"선견은 공격 동작 중에는 작동하지 않는다. 공격 직후를 노려라.",relations:[{id:"luca",label:"숙적"}]},silas:{era:"1890년대(평행 세계)",profile:"무법자 무리의 두목. 운석 조각의 힘으로 비늘 덮인 야수로 변한다.",events:["운석 조각을 노리고 협곡에 매복한다","야수의 힘을 손에 넣는다"],traits:"빠른 발차기, 덮치기. 야수화 후 속도·공격력 증가와 사냥 무리 소환.",lore:"야수화하면 공격이 거칠어지지만, 패링에 약해진다.",relations:[{id:"wyatt",label:"숙적"}]}},hl=s=>Math.round(80*Math.pow(s,1.35)+40);function jx(s,e,t){const n=hs(s,e.id),i=n.lv;for(n.exp+=t;n.exp>=hl(n.lv);)n.exp-=hl(n.lv),n.lv++;const r=e.passives.filter(o=>o.lv>i&&o.lv<=n.lv).map(o=>o.name);return{from:i,to:n.lv,exp:t,unlocked:r}}function $x(s){if(!s.won)return{rank:"D",exp:Math.round(20+s.kills*10)};let e=50;e+=Math.min(25,s.maxCombo*.8),e+=Math.min(15,s.parries*4+s.dodges*.5),e-=Math.min(30,s.taken/Math.max(1,s.dealt)*60),e+=s.time<90?10:s.time<180?5:0;const t=e>=90?"S":e>=75?"A":e>=60?"B":"C",n={S:1.6,A:1.3,B:1.1,C:1}[t];return{rank:t,exp:Math.round((60+s.kills*18+s.bosses*120)*n)}}const wi=s=>"#"+s.toString(16).padStart(6,"0"),fa=s=>s.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),ss=(s,e,t)=>`<div class="stat"><span>${s}</span><i><b style="width:${Math.min(100,e/t*100)}%"></b></i><em>${Math.round(e)}</em></div>`;class Kx{constructor(e){I(this,"root");this.g=e,this.root=document.createElement("div"),this.root.className="screens",e.ui.appendChild(this.root)}clear(){this.root.innerHTML="",this.root.className="screens"}mount(e,t){return this.root.className="screens "+e,this.root.innerHTML=t,this.root.querySelectorAll("button").forEach(n=>n.addEventListener("click",()=>Qe.play("ui"))),this.root}on(e,t){this.root.querySelectorAll(e).forEach(n=>n.addEventListener("click",()=>t(n)))}title(){this.g.showIdle(),this.mount("title",`
      <div class="burst"></div>
      <h1 class="logo"><small>JOJO'S</small>BIZARRE<br>BATTLE</h1>
      <p class="tag">등불의 혈통 · 3D 수호령 액션</p>
      <button class="press">PRESS START</button>
      <p class="note">팬 프로젝트 · 오리지널 캐릭터</p>`);const e=()=>{Qe.unlock(),Qe.play("uiOk"),this.menu(),removeEventListener("keydown",t)},t=n=>{(n.code==="Enter"||n.code==="Space")&&e()};addEventListener("keydown",t),this.on(".press",e)}menu(){this.g.showIdle();const e=this.g.save;this.mount("menu",`
      <div class="burst"></div>
      <h1 class="logo small"><small>JOJO'S</small>BIZARRE BATTLE</h1>
      <nav class="menu-list">
        <button data-go="campaign"><b>CAMPAIGN</b><span>캠페인 · ${e.campaign.cleared}/6 챕터</span></button>
        <button data-go="free"><b>FREE BATTLE</b><span>자유 전투</span></button>
        <button data-go="rush"><b>BOSS RUSH</b><span>보스 러시${e.bossRushBest?" · 최고 "+e.bossRushBest+"초":""}</span></button>
        <button data-go="view"><b>CHARACTER</b><span>캐릭터 · 의상</span></button>
        <button data-go="ency"><b>ENCYCLOPEDIA</b><span>도감 · 관계도</span></button>
        <button data-go="settings"><b>SETTINGS</b><span>설정</span></button>
      </nav>`),this.on("[data-go]",t=>{const n=t.dataset.go;n==="ency"?this.encyclopedia("edmund"):n==="settings"?this.settings():this.select(n)})}select(e,t=0){var f,g;const n=this.g,i=dn[t],r=hs(n.save,i.id),o=r.costume;n.showPreview(i,o);const a=r.lv-1,l=i.stats.hp*(1+.06*a),c=i.stats.atk*(1+.05*a),h=i.stats.def*(1+.02*a)*100,u={campaign:"챕터 선택",free:"대전 설정",rush:"보스 러시 시작",view:""}[e];this.mount("select",`
      <header class="sel-head"><button class="back" aria-label="뒤로">◀</button><h2>${{campaign:"CAMPAIGN",free:"FREE BATTLE",rush:"BOSS RUSH",view:"CHARACTER"}[e]}</h2></header>
      <div class="roster">${dn.map((_,p)=>`<button class="chip ${p===t?"on":""}" data-i="${p}" style="--c:${wi(_.hitColor)}"><b>${_.name.split(" ")[0]}</b><small>CH.${_.chapter}</small></button>`).join("")}</div>
      <section class="sel-info" style="--c:${wi(i.hitColor)}">
        <div class="sel-title"><small>${i.title}</small><h3>${i.name}</h3><span class="lv">Lv.${r.lv} <i><b style="width:${r.exp/hl(r.lv)*100}%"></b></i></span></div>
        <p class="profile">${((f=is[i.id])==null?void 0:f.profile)??""}</p>
        <div class="tags"><span>${i.stand?"수호령: "+i.stand.name:"호흡 사용자"}</span><span>자원: ${i.resource.name}</span><span>${((g=is[i.id])==null?void 0:g.traits.split(".")[0])??""}</span></div>
        ${ss("체력",l,2400)}${ss("공격",c,120)}${ss("방어",h,220)}${ss("속도",i.stats.speed*10,70)}
        <div class="costumes"><b>의상</b>${i.costumes.map((_,p)=>`<button class="cos ${p===o?"on":""}" data-c="${p}" style="--a:${wi(_.wood)};--b:${wi(_.accent)}" aria-label="${_.name}">${_.name}</button>`).join("")}</div>
        <details open><summary>기술</summary><ul class="skills">
          ${i.skills.map((_,p)=>`<li><b>${p+1}. ${_.name}</b> <small>쿨 ${_.cd}s${_.cost?" · "+i.resource.name+" "+_.cost:""}</small><p>${_.desc}</p></li>`).join("")}
          <li class="ult"><b>R. ${i.ult.name}</b> <small>궁극기</small><p>${i.ult.desc}</p></li>
          <li><b>콤보</b><p>${i.combo.map(_=>_.name).join(" → ")} / 강공격: ${i.heavy.name}${i.launcher?" / 약 2타 뒤 강공격: "+i.launcher.name+"(띄우기)":""}</p></li>
        </ul></details>
        <details><summary>패시브</summary><ul class="passives">${i.passives.map(_=>`<li class="${_.lv<=r.lv?"got":""}"><b>Lv.${_.lv} ${_.name}</b> ${_.desc}</li>`).join("")}</ul></details>
        ${u?`<button class="go">${u} ▶</button>`:""}
      </section>`),this.on(".back",()=>this.menu()),this.on(".chip",_=>this.select(e,+_.dataset.i)),this.on(".cos",_=>{r.costume=+_.dataset.c,n.persist(),this.select(e,t)});const d=_=>{if(!this.root.classList.contains("select")){removeEventListener("keydown",d);return}_.code==="ArrowRight"&&(removeEventListener("keydown",d),this.select(e,(t+1)%dn.length)),_.code==="ArrowLeft"&&(removeEventListener("keydown",d),this.select(e,(t+dn.length-1)%dn.length))};addEventListener("keydown",d),this.on(".go",()=>{Qe.play("uiOk"),e==="campaign"?this.chapters(i,o):e==="free"?this.freeSetup(i,o):e==="rush"&&this.g.bossRushStart(i,o)})}chapters(e,t){this.g.showIdle();const n=this.g.save.campaign.cleared;this.mount("chapters",`
      <header class="sel-head"><button class="back">◀</button><h2>CAMPAIGN</h2></header>
      <div class="chapter-list">${Tn.map((i,r)=>`
        <button class="chapter ${r>n?"locked":""} ${r<n?"clear":""}" data-i="${r}" ${r>n?"disabled":""}>
          <small>${i.part}</small><b>${i.name}</b><span>${i.subtitle}</span><em>${r<n?"CLEAR":r===n?"NEW":"잠김"}</em>
        </button>`).join("")}</div>
      <p class="hint">챕터를 깨면 다음 챕터로 자동으로 이어져요.</p>`),this.on(".back",()=>this.select("campaign",dn.indexOf(e))),this.on(".chapter",i=>{Qe.play("uiOk"),this.g.campaign(e,t,+i.dataset.i)})}freeSetup(e,t){var o;this.g.showIdle();const n=(o=this.g).free??(o.free={hero:e,costume:t,opp:"ghoul",count:2,diff:1,stage:"manor"});n.hero=e,n.costume=t;const i=[["일반 적",Vl.map(a=>[a.id,a.name])],["보스",Rn.map(a=>[a.id,a.name])],["영웅",dn.filter(a=>a.id!==e.id).map(a=>[a.id,a.name])]];this.mount("free",`
      <header class="sel-head"><button class="back">◀</button><h2>FREE BATTLE</h2></header>
      <form class="free-form">
        <label>플레이어 <b>${e.name}</b></label>
        <label for="opp">상대</label>
        <select id="opp">${i.map(([a,l])=>`<optgroup label="${a}">${l.map(([c,h])=>`<option value="${c}" ${c===n.opp?"selected":""}>${h}</option>`).join("")}</optgroup>`).join("")}</select>
        <label for="cnt">적의 수 <output id="cntv">${n.count}</output></label>
        <input id="cnt" type="range" min="1" max="3" value="${n.count}">
        <label for="diff">난이도</label>
        <select id="diff">${[[.75,"쉬움"],[1,"보통"],[1.35,"어려움"],[1.7,"악몽"]].map(([a,l])=>`<option value="${a}" ${a===n.diff?"selected":""}>${l}</option>`).join("")}</select>
        <label for="arena">아레나</label>
        <select id="arena">${Tn.map(a=>`<option value="${a.id}" ${a.id===n.stage?"selected":""}>${a.name}</option>`).join("")}</select>
        <button type="submit" class="go">전투 시작 ▶</button>
      </form>`);const r=a=>this.root.querySelector(a);r("#cnt").addEventListener("input",a=>r("#cntv").textContent=a.target.value),this.on(".back",()=>this.select("free",dn.indexOf(e))),r(".free-form").addEventListener("submit",a=>{a.preventDefault();const l=r("#opp").value;us(l)&&(n.opp=l,n.count=Math.max(1,Math.min(3,Math.round(+r("#cnt").value||1))),n.diff=[.75,1,1.35,1.7].includes(+r("#diff").value)?+r("#diff").value:1,n.stage=Tn.some(c=>c.id===r("#arena").value)?r("#arena").value:"manor",Qe.play("uiOk"),this.g.freeBattle())})}rushPrep(e,t,n,i,r){var a;const o=Rn[t];this.mount("rushprep",`
      <div class="burst"></div>
      <h2>BOSS ${t+1} / ${Rn.length}</h2>
      <div class="next-boss" style="--c:${wi(o.hitColor)}"><small>${o.title}</small><b>${o.name}</b><p>${((a=is[o.id])==null?void 0:a.traits)??""}</p></div>
      <div class="carry"><span>${e.name}</span>${ss("체력",n.hpRatio*100,100)}${ss("궁극기",n.ult,100)}<p>정비: 체력 25% 회복 후 출발해요.</p></div>
      <div class="row"><button class="go">출발 ▶</button><button class="quit">그만두기</button></div>`),this.on(".go",i),this.on(".quit",r)}result(e,t,n,i){const r=Math.round(t.time);this.mount("result",`
      <div class="burst"></div>
      <h2 class="res-title">${i.title}</h2>
      ${i.ending?'<p class="ending">등불의 혈통 · 완결. 모든 챕터를 클리어했어요!</p>':""}
      <div class="res-grid">
        <div class="rank r${n.rank}">${n.rank}</div>
        <table>
          <tr><th>클리어 시간</th><td>${Math.floor(r/60)}:${String(r%60).padStart(2,"0")}</td></tr>
          <tr><th>총 피해량</th><td>${Math.round(t.dealt).toLocaleString()}</td></tr>
          <tr><th>받은 피해량</th><td>${Math.round(t.taken).toLocaleString()}</td></tr>
          <tr><th>최대 콤보</th><td>${t.maxCombo}</td></tr>
          <tr><th>처치</th><td>${t.kills}</td></tr>
          <tr><th>패링 성공</th><td>${t.parries}</td></tr>
          <tr><th>회피</th><td>${t.dodges}</td></tr>
          <tr><th>획득 경험치</th><td>+${n.lv.exp}</td></tr>
          <tr><th>레벨</th><td>${n.lv.from===n.lv.to?"Lv."+n.lv.to:`Lv.${n.lv.from} → <b class="up">Lv.${n.lv.to}</b>`}</td></tr>
        </table>
      </div>
      ${n.lv.unlocked.length?`<p class="unlock">패시브 해금: ${n.lv.unlocked.map(fa).join(", ")}</p>`:""}
      <div class="row">
        ${i.next?`<button class="next">${i.nextLabel} ▶ <small class="auto"></small></button>`:""}
        <button class="retry">다시 하기</button><button class="back">메뉴로</button>
      </div>`),n.lv.to>n.lv.from&&Qe.play("levelup");let o=0;if(i.next&&i.autoNext){let l=8;const c=()=>{const h=this.root.querySelector(".auto");if(h){if(h.textContent=`(${l})`,l--<=0){i.next();return}o=window.setTimeout(c,1e3)}};c()}const a=()=>clearTimeout(o);this.on(".next",()=>{a(),i.next()}),this.on(".retry",()=>{a(),i.retry()}),this.on(".back",()=>{a(),i.back()})}pause(){this.mount("pause",`<div class="pause-box"><h2>PAUSE</h2><button class="resume">계속하기</button><button class="retire">포기하고 결과 보기</button><p class="hint">${Object.entries(ol).map(([e,t])=>`${e.replace("Key","").replace("Digit","")}: ${t}`).join(" · ")}</p></div>`),this.on(".resume",()=>this.g.pause()),this.on(".retire",()=>{this.clear(),this.g.retire()})}encyclopedia(e){var u,d;this.g.showIdle();const t=[...dn,...Rn],n=us(e),i=is[e],r=Tn.find(f=>f.chapter===n.chapter),o=600,a=260,l=f=>({x:50+(f.chapter-1)*100,y:f.kind==="hero"?60:200}),c=[];for(const f of t)for(const g of((u=is[f.id])==null?void 0:u.relations)??[]){const _=us(g.id);if(!_||f.id>g.id&&((d=is[g.id])!=null&&d.relations.some(M=>M.id===f.id)))continue;const p=l(f),m=l(_),y=f.id===e||g.id===e;c.push(`<line x1="${p.x}" y1="${p.y}" x2="${m.x}" y2="${m.y}" class="${y?"hl":""}"/>${y?`<text x="${(p.x+m.x)/2}" y="${(p.y+m.y)/2-4}" class="el">${fa(g.label)}</text>`:""}`)}const h=t.map(f=>{const g=l(f);return`<g class="node ${f.id===e?"on":""}" data-id="${f.id}" tabindex="0" role="button" aria-label="${f.name}"><circle cx="${g.x}" cy="${g.y}" r="24" fill="${wi(f.hitColor)}"/><text x="${g.x}" y="${g.y+(f.kind==="hero"?-32:42)}">${fa(f.name.split(" ")[0])}</text></g>`}).join("");this.mount("ency",`
      <header class="sel-head"><button class="back">◀</button><h2>ENCYCLOPEDIA</h2></header>
      <svg class="relmap" viewBox="0 0 ${o} ${a}" role="img" aria-label="인물 관계도">${c.join("")}${h}</svg>
      <article class="ency-body" style="--c:${wi(n.hitColor)}">
        <small>${n.kind==="hero"?"플레이어블":"보스"} · ${(r==null?void 0:r.part)??""} ${(r==null?void 0:r.name)??""}</small>
        <h3>${n.name} <em>${n.title}</em></h3>
        <dl>
          <dt>프로필</dt><dd>${i.profile}</dd>
          <dt>시대</dt><dd>${i.era}</dd>
          <dt>주요 관계</dt><dd>${i.relations.map(f=>{var g;return`<a href="#" data-id="${f.id}">${(g=us(f.id))==null?void 0:g.name}</a>(${f.label})`}).join(", ")}</dd>
          <dt>주요 사건</dt><dd><ol>${i.events.map(f=>`<li>${f}</li>`).join("")}</ol></dd>
          <dt>능력</dt><dd>${n.stand?`수호령 <b>${n.stand.name}</b>`:n.kind==="hero"?"태양 호흡(호흡 에너지)":"고유 능력"} · 자원: ${n.resource.name}</dd>
          <dt>기술</dt><dd><ul>${n.skills.map(f=>`<li><b>${f.name}</b> — ${f.desc}</li>`).join("")}${n.kind==="hero"?`<li><b>${n.ult.name}</b>(궁극기) — ${n.ult.desc}</li>`:""}</ul></dd>
          <dt>전투 특징</dt><dd>${i.traits}</dd>
          <dt>설정</dt><dd>${i.lore}</dd>
        </dl>
      </article>`),this.on(".back",()=>this.menu()),this.root.querySelectorAll("[data-id]").forEach(f=>{f.addEventListener("click",g=>{g.preventDefault(),Qe.play("ui"),this.encyclopedia(f.dataset.id)}),f.addEventListener("keydown",g=>{g.key==="Enter"&&this.encyclopedia(f.dataset.id)})})}settings(){this.g.showIdle();const e=this.g.save.settings;this.mount("settings",`
      <header class="sel-head"><button class="back">◀</button><h2>SETTINGS</h2></header>
      <form class="free-form">
        <label for="q">그래픽 품질</label>
        <select id="q">${["low","medium","high","ultra"].map(i=>`<option value="${i}" ${i===e.quality?"selected":""}>${{low:"낮음(모바일 절전)",medium:"보통",high:"높음",ultra:"울트라"}[i]}</option>`).join("")}</select>
        <label for="v">효과음 볼륨 <output id="vv">${Math.round(e.sfx*100)}</output></label>
        <input id="v" type="range" min="0" max="100" value="${Math.round(e.sfx*100)}">
        <label>PC 키 배치</label>
        <p class="keys">WASD 이동 · 마우스 카메라 · 좌클릭 약공격 · 우클릭 강공격 · Space 회피 · Shift 방어 · Q 패링 · E 수호령 · 1~4 기술 · R 궁극기 · Tab 락온 · F 점프 · Esc 메뉴</p>
        <button type="button" class="reset danger">저장 데이터 초기화</button>
        <p class="hint">진행 상황은 이 브라우저에 자동 저장돼요.</p>
      </form>`);const t=i=>this.root.querySelector(i);t("#q").addEventListener("change",i=>{e.quality=i.target.value,this.g.renderer.setQuality(e.quality),this.g.persist()}),t("#v").addEventListener("input",i=>{e.sfx=+i.target.value/100,t("#vv").textContent=String(Math.round(e.sfx*100)),Qe.setVolume(e.sfx),this.g.persist(),Qe.play("ui")});let n=!1;this.on(".reset",i=>{if(!n){n=!0,i.textContent="한 번 더 누르면 초기화돼요";return}this.g.save=Xv(),this.g.renderer.setQuality(this.g.save.settings.quality),this.settings()}),this.on(".back",()=>this.menu())}}const Ai=new T;class Zx{constructor(e,t,n,i){I(this,"fighters",[]);I(this,"projectiles",[]);I(this,"hazards",[]);I(this,"summons",[]);I(this,"time",0);I(this,"hitstop",0);I(this,"slow",{t:0,scale:1});I(this,"stop",null);I(this,"erase",null);I(this,"ripple",-1);I(this,"difficulty",1);I(this,"camera");I(this,"projGeo",new Map);this.scene=e,this.stage=t,this.fx=n,this.ev=i}add(e){this.fighters.push(e),this.scene.add(e.root),e.attachStand(this.scene),e.tryGLB()}remove(e){e.dispose(this.scene),this.fighters=this.fighters.filter(t=>t!==e)}enemiesOf(e){return this.fighters.filter(t=>t.team!==e.team&&t.alive)}alliesOf(e){return this.fighters.filter(t=>t.team===e.team&&t.alive&&t!==e)}nearestEnemy(e,t=99){let n=null,i=t;for(const r of this.enemiesOf(e)){const o=r.pos.distanceTo(e.pos);o<i&&(i=o,n=r)}return n}scaleFor(e){if(this.stop&&this.stop.owner!==e)return e.stopMoveT>0?1:0;let t=this.slow.t>0?this.slow.scale:1;return e.status.overload>0&&(t*=.25),e.status.freeze>0&&(t*=.5),e.status.slow>0&&(t*=.6),t}ownerScale(e){return this.stop?this.stop.owner===e||this.stop.owner.team===e.team&&e.def.kind!=="hero"?1:0:this.slow.t>0?this.slow.scale:1}doMove(e,t,n="move",i=1,r){e.move={def:t,t:0,hitSets:(t.hits??[]).map(()=>new Set),multi:new Map,shot:!1,tag:n,dmgMul:i,onHit:r},e.setState(n==="skill"?"skill":"attack");const o=e.target&&e.target.alive?e.target:this.nearestEnemy(e,7);o&&e.faceTo(o.pos,!0);const a=t.keys;t.by==="stand"&&e.stand?(e.stand.play(a,t.dur),e.anim.play([{t:0,pose:"ready"},{t:.3,pose:"pose_A"},{t:1,pose:"ready"}],t.dur,"upper",18)):e.anim.play(a,t.dur,(t.air||e.state==="skill","full")),t.sfx&&this.sfx(e,t.sfx==="rush"?"whoosh":t.sfx)}sfx(e,t,n=1){Qe.play(t,{pitch:e.def.voice.pitch,tone:e.def.voice.tone,gain:n})}stepMove(e,t){var r;const n=e.move,i=n.def;if(n.t+=t,i.step&&n.t<i.dur*.5&&(this.nearestEnemy(e,1.3)||e.pos.addScaledVector(e.forward,i.step/(i.dur*.5)*t)),i.shot&&!n.shot&&n.t>=i.shot.t){n.shot=!0;const o=i.shot.count??1,a=i.shot.spread??0;for(let l=0;l<o;l++){const c=o>1?(l/(o-1)-.5)*a*Ui.DEG2RAD:0;this.shoot(e,i.shot.kind,c,n.dmgMul)}}(r=i.hits)==null||r.forEach((o,a)=>{if(n.t<o.t0||n.t>o.t1)return;const l=i.by==="stand"&&e.stand?e.stand.worldPos().setY(e.pos.y):e.pos.clone();l.addScaledVector(e.forward,o.offset??.3);for(const c of this.enemiesOf(e)){if(o.every){const u=n.multi.get(c)??-1;if(n.t-u<o.every)continue}else if(n.hitSets[a].has(c))continue;if(!this.inArc(l,e.forward,c,o.range,o.arc,e))continue;n.hitSets[a].add(c),n.multi.set(c,n.t),this.applyHit(e,c,o,l,n.dmgMul*(i.by==="stand"?1+e.pv("standDmg"):1),n.tag+":"+i.name)==="hit"&&n.onHit&&n.onHit(c)}for(const c of this.stage.props)c.destroyed||!c.destructible||l.distanceTo(c.pos)-c.radius<o.range&&this.angleOk(l,e.forward,c.pos,o.arc)&&(n.hitSets[a].has(c)||(n.hitSets[a].add(c),this.damageProp(e,c,e.atk*o.dmg*.6*(o.heavy?2:1))))}),n.t>=i.dur&&(e.move=null,(e.state==="attack"||e.state==="skill")&&e.setState("idle"))}damageProp(e,t,n){if(t.bomb){this.explode(t.pos.clone().setY(.6),3.2,e.team==="player"?this.fighters.find(i=>i.def.id==="keene")??e:e,1.8),this.stage.destroy(t),t.bomb=!1;return}this.stage.hitProp(t,n,e.pos)&&(this.sfx(e,"break"),this.ev.shake(.25),e.res=Math.min(e.def.resource.max,e.res+(e.def.id==="daichi"?8+e.pv("breakGain"):0)))}angleOk(e,t,n,i){return i>=359||(Ai.copy(n).sub(e).setY(0),Ai.lengthSq()<.3)?!0:Ai.normalize().dot(t)>=Math.cos(i/2*Ui.DEG2RAD)}inArc(e,t,n,i,r,o){return Math.hypot(n.pos.x-e.x,n.pos.z-e.z)-.35*n.def.body.height/1.8*n.scale>i||Math.abs(n.pos.y-o.pos.y)>2.2?!1:this.angleOk(e,t,n.pos,r)}applyHit(e,t,n,i,r=1,o=""){var _;if(!t.alive||this.erase&&this.erase.owner===t)return"immune";if(t.invuln>0)return t.state==="dodge"&&this.perfectDodge(t,e),"dodge";const a=t.pos.clone().setY(t.pos.y+t.height*.6);if(t.counter&&t.counter.t>0)return this.triggerCounter(t,e),"counter";if(t.def.id==="fantasma"&&t.state!=="attack"&&t.state!=="skill"&&!t.disabled&&Math.random()<(t.phase>=1?.5:.35)){const p=new T(-t.forward.z,0,t.forward.x).multiplyScalar(Math.random()<.5?2.6:-2.6);return this.fx.ghost(t.root,12607743),t.pos.add(p),this.stage.collide(t.pos,.5),this.ev.word("선견",a,"#d9a0ff",.9),"dodge"}if(t.parryT>0&&!n.unblockable)return this.parry(t,e),"parry";let l=e.atk*n.dmg*r*(.92+Math.random()*.16);if((e.def.id==="edmund"||e.def.id==="leo")&&e.res>=20&&!o.startsWith("skill")&&(e.res-=4,l*=1.4*(1+e.pv("breathDmg")),t.def.undead&&(l*=2),this.fx.burst(a,e.def.ripple??16762941,8,5,.25,.4,0)),Math.random()<.05+e.pv("crit")&&(l*=1.5,this.ev.word("치명!",a,"#ffe14d",1.1)),l/=t.defense,t.def.id==="ahzar"&&o){const p=t.adapt.get(o)??0;t.adapt.set(o,p+1),t.lastHitBy!==o&&t.adapt.set(t.lastHitBy,0),t.lastHitBy=o,l*=1-Math.min(.6,p*.15),p===3&&this.ev.word("적응",a,"#fff0a0",1)}if(t.state==="guard"&&!n.unblockable&&t.forward.dot(Ai.copy(i).sub(t.pos).setY(0).normalize())>-.2)return l*=1-Math.min(.95,t.def.guard+t.pv("guard")),this.damage(e,t,l,!1),t.vel.addScaledVector(Ai.copy(t.pos).sub(i).setY(0).normalize(),n.kb*.3),this.fx.spark(a,10471679,.8,this.camera),this.sfx(t,"guard"),this.hitstop=Math.max(this.hitstop,.03),"guard";const h=this.summons.find(p=>p.owner===t&&p.kind==="moth");if(h)return h.hp=0,this.fx.burst(h.pos,11992954,14,4),this.damage(t,e,l*1,!0),this.ev.word("반사",e.pos.clone().setY(e.height),"#b6ff7a",1),"counter";if(t.def.id==="leo"&&Math.random()<t.pv("luck"))return this.ev.word("운 좋게 빗나감",a,"#6fe0ff",.8),"dodge";this.damage(e,t,l,!0,n.heavy),e.def.id==="luca"&&e.pv("lifesteal")&&(e.hp=Math.min(e.maxHp,e.hp+l*e.pv("lifesteal"))),e.def.id==="vallis"&&e.phase>=1&&(e.hp=Math.min(e.maxHp,e.hp+l*.3));const u=Ai.copy(t.pos).sub(i).setY(0);if(u.lengthSq()<1e-4&&u.copy(e.forward),u.normalize(),!((t.def.armor??0)>0&&!n.heavy&&t.state==="attack")&&t.alive){t.vel.addScaledVector(u,n.kb),n.up&&n.up>0?t.vy=Math.max(t.vy,n.up*(t.def.kind==="boss"?.6:1)):n.up&&n.up<0&&t.airborne?t.vy=n.up:t.airborne&&(t.vy=Math.max(t.vy,3.2)),t.move=null,t.counter=null,t.state==="charge"&&this.ev.word("끊김",a,"#ccc",.8);const p=n.kb>=8||(n.up??0)>=6;t.setState(p?"knock":"hitstun"),t.extra.stun=n.stun*(t.def.kind==="boss"?.6:1),t.anim.play([{t:0,pose:p?"knock":"hitF"},{t:1,pose:p?"knock":"hitF"}],n.stun,"full",30),t.faceTo(e.pos,!0),(_=t.stand)==null||_.anim.stop()}const f=n.heavy||n.dmg>=1.6;this.hitstop=Math.max(this.hitstop,n.stop??(f?.1:.04));const g=e.def.hitColor;return this.fx.spark(a,g,f?2.2:1,this.camera),this.fx.burst(a,g,f?26:10,f?9:5,f?.35:.22,.45),f?(this.fx.ring(a,g,3.2,.35,!1,u),this.ev.shake(.45),this.ev.speed(220),this.ev.word(Math.random()<.5?"ドン!":"バキッ",a,"#fff",1.4)):(this.ev.shake(.12),Math.random()<.2&&this.ev.word(Math.random()<.5?"ドッ":"ゴッ",a,"#fff",.8)),this.sfx(t,f?"hitHeavy":"hit"),this.ev.hit(e,t,l,f),"hit"}damage(e,t,n,i,r=!1){if(n=Math.max(1,Math.round(n)),t.hp-=n,e.stats.dealt+=n,t.stats.taken+=n,e.ult=Math.min(100,e.ult+n/e.atk*3.2*(1+e.pv("ultGain"))),t.ult=Math.min(100,t.ult+n/Math.max(1,t.maxHp)*60),e.def.id==="ren"&&(e.res=Math.min(100,e.res+2.5)),e.def.id==="wyatt"&&(e.res=Math.min(100,e.res+2)),e.def.id==="daichi"&&(e.res=Math.min(100,e.res+1.5)),i&&(e.stats.combo++,e.stats.comboT=1.6,e.stats.maxCombo=Math.max(e.stats.maxCombo,e.stats.combo)),t.stats.combo=0,t.hp<=0&&t.alive&&this.kill(t,e),t.def.phases&&t.alive){const o=t.hp/t.maxHp;for(;t.phase<t.def.phases.length&&o<=t.def.phases[t.phase];)t.phase++,this.ev.phase(t,t.phase)}}kill(e,t){var n,i,r;e.hp=0,e.dead=!0,e.setState("dead"),e.move=null,e.vel.addScaledVector(t.forward,6),e.vy=Math.max(e.vy,4),t.stats.kills++,this.slow={t:e.def.kind==="boss"?1.6:.25,scale:e.def.kind==="boss"?.18:.4},e.def.kind==="boss"&&(this.ev.flash("#fff",260,!0),this.ev.shake(1)),this.summons.filter(o=>o.owner===e).forEach(o=>o.hp=0),((n=this.stop)==null?void 0:n.owner)===e&&this.endStop(),((i=this.erase)==null?void 0:i.owner)===e&&(this.erase=null),(r=e.stand)==null||r.summon(!1),this.ev.kill(e,t)}parry(e,t){e.stats.parries++,e.ult=Math.min(100,e.ult+12),e.def.id==="ren"&&(e.res=Math.min(100,e.res+e.pv("parryTime"))),t.move=null,t.setState("hitstun"),t.extra.stun=1.1,t.anim.play([{t:0,pose:"hitF"},{t:1,pose:"hitF"}],1.1,"full",30),this.slow={t:.7,scale:.3};const n=e.pos.clone().setY(e.height*.7).addScaledVector(e.forward,.6);this.fx.spark(n,16777215,2.6,this.camera),this.fx.ring(n,16777215,2.5,.5,!1,e.forward),this.ev.flash("rgba(255,255,255,.5)",140),this.ev.word("패링!",n,"#ffe14d",1.4),this.sfx(e,"parry")}perfectDodge(e,t){e.extra.perfect||(e.extra.perfect=1,this.slow={t:.45,scale:.35},this.ev.word("회피",e.pos.clone().setY(e.height),"#9fd3ff",1))}triggerCounter(e,t){const n=e.counter.kind;if(e.counter=null,e.invuln=.5,this.ev.word("반격",e.pos.clone().setY(e.height),"#fff",1.3),this.sfx(e,"parry"),n==="read"){const r=t.pos.clone().addScaledVector(t.forward,-1.4);this.fx.ghost(e.root,7332095),e.pos.copy(r.setY(0)),e.faceTo(t.pos,!0)}this.slow={t:.35,scale:.3};const i={name:"반격",keys:[{t:0,pose:"wind_R"},{t:.4,pose:"straight_R"},{t:1,pose:"ready"}],dur:.5,by:e.stand?"stand":"self",hits:[{t0:.12,t1:.25,range:2.6,arc:120,dmg:n==="read"?2.2:3,kb:10,stun:.8,heavy:!0,stop:.14}],sfx:"heavy"};this.doMove(e,i,"skill")}makeProjMesh(e,t){const n=(a,l)=>{let c=this.projGeo.get(a);return c||(c=l(),this.projGeo.set(a,c)),c},i=new ot({color:t,transparent:!0,opacity:.95,blending:Yn,depthWrite:!1});let r;switch(e){case"knife":r=new Fe(n("knife",()=>{const a=new Gt(.06,.55,4);return a.rotateX(Math.PI/2),a}),Jn(14542062,{spec:.8}));break;case"wind":r=new Fe(n("wind",()=>new mn(.5,.06,4,16,Math.PI)),i),r.rotation.x=Math.PI/2;break;case"seed":r=new Fe(n("seed",()=>new xn(.12,8,6)),Jn(10220139,{emissive:2779674}));break;case"shard":r=new Fe(n("shard",()=>{const a=new Ss(.22);return a.scale(.6,.6,1.6),a}),i);break;case"bubble":r=new Fe(n("bubble",()=>new xn(.4,14,10)),new ot({color:16765088,transparent:!0,opacity:.25,depthWrite:!1}));break;case"bullet":r=new Fe(n("bullet",()=>new xn(.09,6,4)),i);break;default:r=new Fe(n("spin",()=>new mn(.16,.05,6,14)),i)}const o=new xt;return o.add(r),this.scene.add(o),o}shoot(e,t,n=0,i=1,r){var m,y;const o=e.forward.applyAxisAngle(new T(0,1,0),n),a=(m=e.target)!=null&&m.alive?e.target:this.nearestEnemy(e,30);a&&!n&&t!=="spinInf"&&o.copy(a.pos).sub(e.pos).setY(0).normalize();const l=r??e.pos.clone().setY(e.pos.y+e.height*.72).addScaledVector(o,.6),c=((y=e.stand)==null?void 0:y.act)??0,h={spin:[24,1.2,.35,{dmg:c===0?.7:c===1?.8:.9,kb:1.5,stun:.25},16752335],spinBig:[20,1.5,.55,{dmg:2.2,kb:7,stun:.6,heavy:!0},16769126],spinInf:[16,2.5,.7,{dmg:3,kb:4,stun:1,heavy:!0,unblockable:!0},16765164],bullet:[18,1.6,.3,{dmg:.7,kb:1,stun:.2},16765034],knife:[20,2,.35,{dmg:.55,kb:1,stun:.2},14542062],wind:[15,1.5,.7,{dmg:.9,kb:3,stun:.3},16773280],seed:[16,1.2,.3,{dmg:.45,kb:.8,stun:.15},10220139],shard:[26,1.2,.35,{dmg:1.1,kb:3,stun:.3},6287552],bubble:[2.6,9,.8,{dmg:1.6,kb:6,stun:.6,heavy:!0},16765088],reflect:[22,1.5,.4,{dmg:1.5,kb:4,stun:.4},7332095]},[u,d,f,g,_]=h[t]??h.bullet,p={owner:e,kind:t,pos:l,vel:o.multiplyScalar(u),life:d,radius:f,hit:{t0:0,t1:0,range:f,arc:360,dmg:1,kb:1,stun:.2,...g},color:_,mesh:this.makeProjMesh(t,_),hitSet:new Set,stopT:0,spin:0,dmgMul:i*(e.def.id==="wyatt"?1+e.pv("shotDmg"):1),pierce:t==="spinInf"||t==="spinBig"&&c===2,homing:t==="bubble"?a:null};return e.def.id==="wyatt"&&c===1&&t.startsWith("spin")&&(p.onHit=M=>this.addHole(e,M.pos.clone(),M)),t==="spinInf"&&(p.onHit=M=>{M.status.spin=4}),this.projectiles.push(p),t!=="bubble"&&this.sfx(e,"shot",.6),p}stepProjectiles(e){var t,n,i;for(const r of this.projectiles){let a=this.ownerScale(r.owner);this.stop&&this.stop.owner===r.owner&&(r.stopT+=e,r.stopT>.18&&(a=0));const l=e*a;if(!(l<=0)){if(r.life-=l,(t=r.homing)!=null&&t.alive){const c=r.homing.pos.clone().setY(r.homing.pos.y+1).sub(r.pos).normalize().multiplyScalar(r.vel.length());r.vel.lerp(c,Math.min(1,l*1.5))}r.pos.addScaledVector(r.vel,l),r.mesh.position.copy(r.pos),r.spin+=l*25,r.mesh.children[0].rotation.y=r.spin,r.kind!=="bubble"&&r.mesh.lookAt(r.pos.clone().add(r.vel)),Math.random()<.5&&r.kind.startsWith("spin")&&this.fx.burst(r.pos,r.color,1,1,.15,.25,0);for(const c of this.fighters){if(!c.alive||c.team===r.owner.team||r.hitSet.has(c)||Math.hypot(c.pos.x-r.pos.x,c.pos.z-r.pos.z)>r.radius+.4*c.scale||Math.abs(r.pos.y-(c.pos.y+c.height*.5))>c.height*.7)continue;if(((n=c.counter)==null?void 0:n.kind)==="read"){c.counter=null,r.owner=c,r.vel.multiplyScalar(-1.2),r.hitSet.clear(),r.life=1.5,this.ev.word("되돌림",c.pos.clone().setY(c.height),"#6fe0ff",1.1),this.sfx(c,"parry");continue}r.hitSet.add(c),this.applyHit(r.owner,c,r.hit,r.pos.clone().sub(r.vel.clone().normalize()),r.dmgMul,"shot:"+r.kind)==="hit"&&((i=r.onHit)==null||i.call(r,c,r)),r.kind==="bubble"&&this.explode(r.pos.clone(),2.4,r.owner,1.4),r.pierce||(r.life=0)}for(const c of this.summons)c.kind==="tank"&&r.owner.team==="player"&&c.pos.distanceTo(r.pos)<.8&&(c.hp-=1,r.life=0);(r.pos.y<0||Math.hypot(r.pos.x,r.pos.z)>this.stage.def.radius+2)&&(r.life=0);for(const c of this.stage.props)!c.destroyed&&c.pos.distanceTo(Ai.copy(r.pos).setY(0))<c.radius&&r.pos.y<c.height&&(this.damageProp(r.owner,c,r.owner.atk*r.hit.dmg),r.pierce||(r.life=0))}}for(const r of this.projectiles)r.life<=0&&(this.scene.remove(r.mesh),this.fx.burst(r.pos,r.color,6,3,.2,.3));this.projectiles=this.projectiles.filter(r=>r.life>0)}addHazard(e){return this.hazards.push(e),e.mesh&&this.scene.add(e.mesh),e}addHole(e,t,n){const i=new Fe(new ki(.5,20),new ot({color:2228241,transparent:!0,opacity:.85}));i.rotation.x=-Math.PI/2;const r=new Fe(new Ls(.5,.62,24),new ot({color:16752335,transparent:!0,opacity:.9,side:Ut}));r.rotation.x=-Math.PI/2,r.position.y=.01;const o=new xt;if(o.add(i,r),o.position.copy(t.setY(.03)),this.hazards.filter(a=>a.kind==="hole").length>5){const a=this.hazards.find(l=>l.kind==="hole");a&&(a.t=0)}return this.addHazard({kind:"hole",owner:e,pos:o.position,t:4+e.pv("holeTime"),radius:.7,mesh:o,target:n,data:{tick:0}})}explode(e,t,n,i){this.fx.burst(e,16747069,40,10,.5,.6,-2),this.fx.burst(e,4473924,20,4,.7,1,1),this.fx.ring(e.clone().setY(.1),16756848,t*1.4,.45),this.ev.shake(.7),this.ev.word("ドカン",e,"#ff8a3d",1.6),Qe.play("boom");for(const r of this.fighters)!r.alive||r===n||r.team===n.team||r.pos.distanceTo(e)<t+.4&&this.applyHit(n,r,{t0:0,t1:0,range:t,arc:360,dmg:i,kb:9,up:5,stun:.7,heavy:!0,unblockable:!1},e,1,"boom");for(const r of this.stage.props)!r.destroyed&&r.destructible&&r.pos.distanceTo(e)<t+r.radius&&this.stage.destroy(r)}stepHazards(e){var t;for(const n of this.hazards){const i=e*this.ownerScale(n.owner);if(!(i<=0))switch(n.t-=i,n.kind){case"trap":for(const r of this.enemiesOf(n.owner))if(r.pos.distanceTo(n.pos)<n.radius&&!r.airborne){this.applyHit(n.owner,r,{t0:0,t1:0,range:1,arc:360,dmg:1.2,kb:1,up:3,stun:2,heavy:!0},n.pos,1,"skill:trap"),r.status.stun=2,this.fx.burst(n.pos.clone().setY(.5),7332095,30,6),this.fx.ring(n.pos.clone().setY(.1),7332095,2.5),n.t=0;break}n.mesh&&(n.mesh.rotation.y+=i*2);break;case"vine":if((n.data.tick-=i)<=0){n.data.tick=.5;for(const r of this.enemiesOf(n.owner))r.pos.distanceTo(n.pos)<n.radius&&(r.status.root=Math.max(r.status.root,.6),this.damage(n.owner,r,n.owner.atk*.25,!0),this.fx.burst(r.pos.clone().setY(.4),5937722,5,3))}n.mesh&&n.mesh.scale.setScalar(Math.min(1,n.data.grow=(n.data.grow??0)+i*4));break;case"hole":{const r=(t=n.target)!=null&&t.alive?n.target:this.nearestEnemy(n.owner,12);if(r){const o=r.pos.clone().sub(n.pos).setY(0);o.length()>.2&&n.pos.addScaledVector(o.normalize(),i*5.5)}if(n.mesh.rotation.y+=i*8,(n.data.tick-=i)<=0){n.data.tick=.35;for(const o of this.enemiesOf(n.owner))o.pos.distanceTo(n.pos)<n.radius+.3&&(this.damage(n.owner,o,n.owner.atk*.22,!0),this.fx.burst(o.pos.clone().setY(.5),16752335,4,3,.2))}break}case"bombmark":{const r=n.target;n.pos.copy(r.pos).setY(r.height+.3),n.mesh&&(n.mesh.position.copy(n.pos),n.mesh.scale.setScalar(1+Math.sin(this.time*20)*.15)),n.t<=0&&(this.applyHit(n.owner,r,{t0:0,t1:0,range:1,arc:360,dmg:r.state==="dodge"?1.2:2.4,kb:8,up:5,stun:.8,heavy:!0,unblockable:!0},r.pos.clone().add(r.forward),1,"boom"),this.fx.burst(r.pos.clone().setY(1),16747069,40,9,.5),Qe.play("boom"),this.ev.shake(.7),this.ev.word("ドカン",r.pos.clone().setY(1.6),"#ff8a3d",1.6));break}case"pillar":{const r=n.mesh,o=n.data;o.fall=(o.fall??1.1)-i;const a=r.children[1];if(a.position.y=Math.max(2.5,2.5+o.fall*18),o.fall<=0&&!o.done){o.done=1,n.t=1.2,this.ev.shake(.9),Qe.play("break"),this.fx.burst(n.pos.clone().setY(.4),12298905,30,6,.6,.9,1);for(const l of this.enemiesOf(n.owner))l.pos.distanceTo(n.pos)<n.radius+.4&&this.applyHit(n.owner,l,{t0:0,t1:0,range:2,arc:360,dmg:2.4,kb:8,up:4,stun:.8,heavy:!0,unblockable:!0},n.pos,1,"pillar")}break}case"crystal":n.target&&(!n.target.alive||n.target.status.seal<=0)&&(n.t=0);break}}for(const n of this.hazards)n.t<=0&&n.mesh&&this.scene.remove(n.mesh);this.hazards=this.hazards.filter(n=>n.t>0)}addSummon(e){return this.summons.push(e),this.scene.add(e.mesh),e}stepSummons(e){var t;for(const n of this.summons){const i=e*this.ownerScale(n.owner);if(!(i<=0)){switch(n.t-=i,n.cd-=i,n.kind){case"sprite":{n.mesh.rotation.y+=i*1.5,n.mesh.position.y=.3+Math.sin(this.time*4+n.angle)*.1;const r=this.enemiesOf(n.owner).filter(o=>o.pos.distanceTo(n.pos)<12).sort((o,a)=>o.pos.distanceTo(n.pos)-a.pos.distanceTo(n.pos))[0];if(r&&n.cd<=0){n.cd=.55,{...n.owner,forward:r.pos.clone().sub(n.pos).setY(0).normalize()};const o=r.pos.clone().sub(n.pos).setY(0).normalize(),a=this.shoot(n.owner,"seed",0,1,n.pos.clone().setY(.8).addScaledVector(o,.4));a.vel.copy(r.pos.clone().setY(r.pos.y+1).sub(a.pos).normalize().multiplyScalar(16))}break}case"moth":{n.angle+=i*3;const r=n.owner.pos;n.pos.set(r.x+Math.cos(n.angle)*1.1,r.y+1.4+Math.sin(n.angle*2)*.2,r.z+Math.sin(n.angle)*1.1),n.mesh.position.copy(n.pos),n.mesh.rotation.y=-n.angle,n.mesh.children[0].rotation.z=Math.sin(this.time*25)*.7,n.mesh.children[1].rotation.z=-Math.sin(this.time*25)*.7;break}case"tank":{const r=this.nearestEnemy(n.owner,40);if(r){const o=r.pos.clone().sub(n.pos).setY(0);n.mesh.rotation.y=Math.atan2(o.x,o.z),n.pos.addScaledVector(o.normalize(),i*4.2),this.stage.collide(n.pos,.4)}n.mesh.position.copy(n.pos),r&&r.pos.distanceTo(n.pos)<1&&(n.hp=0,this.explode(n.pos.clone().setY(.5),2.6,n.owner,1.6));for(const o of this.enemiesOf(n.owner))o.move&&((t=o.move.def.hits)!=null&&t.length)&&o.state==="attack"&&o.pos.distanceTo(n.pos)<2.2&&o.forward.dot(n.pos.clone().sub(o.pos).normalize())>.3&&(n.hp-=i*6);n.hp<=0&&n.t>0&&(n.t=0,this.fx.burst(n.pos.clone().setY(.4),8947848,14,4),this.ev.word("파괴",n.pos.clone().setY(1),"#fff",.9));break}}n.hp<=0&&(n.t=0)}}for(const n of this.summons)n.t<=0&&(this.scene.remove(n.mesh),this.fx.burst(n.pos,11992954,8,3));this.summons=this.summons.filter(n=>n.t>0)}timeStop(e,t){if(!this.stop){this.stop={owner:e,t,total:t},this.ripple=0,Qe.play("timestop"),this.ev.flash("#fff",180,!0),this.ev.banner(e.team==="player"?"시간 정지":"시간이 멈췄다",`${t.toFixed(0)}초`);for(const n of this.fighters)n!==e&&n.def.id==="ren"&&n.res>=20&&(n.res-=20,n.stopMoveT=1,this.ev.word("멈춘 시간에 발을 들였다",n.pos.clone().setY(2.2),"#9fd3ff",.9))}}endStop(){this.stop&&(this.stop=null,this.ripple=-1,Qe.play("timeresume"),this.ev.flash("rgba(255,255,255,.4)",120))}update(e,t){var n,i;if(this.time+=e,this.hitstop>0){this.hitstop-=e,this.fx.update(e*.15,this.camera);for(const r of this.fighters)r.anim.apply(),(n=r.stand)==null||n.freeze();return}this.slow.t>0&&(this.slow.t-=e),this.stop&&(this.stop.t-=e,this.ripple>=0&&(this.ripple+=e*2.4,this.ripple>1.6&&(this.ripple=-1)),this.stop.t<=0&&this.endStop()),this.erase&&(this.erase.t-=e,this.erase.t<=0&&(this.erase=null));for(const r of[...this.fighters]){const o=this.scaleFor(r);if(r.stopMoveT>0&&(r.stopMoveT-=e),o<=0){r.anim.apply(),(i=r.stand)==null||i.freeze();continue}const a=e*o;for(const l of[...r.timers])l.t-=a,l.t<=0&&(r.timers.splice(r.timers.indexOf(l),1),l.fn());r.move&&this.stepMove(r,a),t(r,a)}this.stepProjectiles(e),this.stepHazards(e),this.stepSummons(e),this.stage.update(e),this.fx.update(this.stop?e*.05:e*(this.slow.t>0?this.slow.scale:1),this.camera)}clear(){for(const e of this.fighters)e.dispose(this.scene);for(const e of this.projectiles)this.scene.remove(e.mesh);for(const e of this.hazards)e.mesh&&this.scene.remove(e.mesh);for(const e of this.summons)this.scene.remove(e.mesh);this.fighters=[],this.projectiles=[],this.hazards=[],this.summons=[],this.stop=null,this.erase=null,this.slow={t:0,scale:1},this.hitstop=0}}const Kr=(s,e,t)=>s.enemiesOf(e).filter(n=>n.pos.distanceTo(e.pos)<t),rs=(s,e,t,n)=>{s.ev.cinematic(e,t,n),Qe.play("ult")},Yu={breathe(s,e){s.setState("charge"),s.extra.charge=1.2,e.sfx(s,"skill");const t=n=>s.after(.1,()=>{s.state==="charge"&&(s.res=Math.min(s.def.resource.max,s.res+50/12),e.fx.aura(s.pos,s.def.ripple,5,.7),n>0?t(n-1):(s.setState("idle"),e.ev.word("호흡 충전",s.pos.clone().setY(2.1),"#ffc83d",1)))});t(11)},solar_punch(s,e){e.doMove(s,le("솔라 오버드라이브","ready:0 charge:.3 wind_R:.45 straight_R:.6 straight_R:.85 ready:1",.9,[de(.5,.62,2.4,3.2,12,1.2,{heavy:!0,stop:.18})],{step:1.2,sfx:"heavy"}),"skill",1,t=>{t.status.stun=1.2,t.def.undead&&(e.damage(s,t,s.atk*3.2*2/t.defense,!1),e.ev.word("태양!",t.pos.clone().setY(2),"#ffc83d",1.6)),e.fx.burst(t.pos.clone().setY(1.2),16762941,50,12,.5,.6,0),e.ev.flash("rgba(255,200,60,.45)",160)}),s.after(.25,()=>e.fx.aura(s.pos,16762941,20,.6))},ripple_sweep(s,e){e.doMove(s,le("파동 휩쓸기","ready:0 kickPrep_R:.25 round_R:.5 round_R:.7 ready:1",.7,[de(.3,.42,4,1.8,7,.9,{arc:360,up:5,heavy:!0})],{sfx:"heavy"}),"skill"),s.after(.32,()=>{e.fx.ring(s.pos.clone().setY(.3),s.def.ripple,5,.5),e.fx.burst(s.pos.clone().setY(.4),s.def.ripple,40,9,.3,.5,0)})},sunburst(s,e){var t;(t=s.target)!=null&&t.alive?s.target:e.nearestEnemy(s,8),rs(e,s,"sunburst",2.6),s.setState("cinematic"),s.invuln=3,s.anim.play([{t:0,pose:"charge"},{t:.35,pose:"pose_B"},{t:.5,pose:"wind_R"},{t:.6,pose:"straight_R"},{t:1,pose:"straight_R"}],2.4),s.after(1.2,()=>{const n=Xn("선버스트 러시",.9,.5);n.by="self",e.doMove(s,n,"skill",1.6)}),s.after(2.2,()=>{for(const n of Kr(e,s,7))s.forward.dot(n.pos.clone().sub(s.pos).normalize())>0&&e.applyHit(s,n,{t0:0,t1:0,range:7,arc:360,dmg:n.def.undead?12:6,kb:16,up:7,stun:1.2,heavy:!0,unblockable:!0},s.pos,1,"ult");e.fx.burst(s.pos.clone().setY(1.2).addScaledVector(s.forward,2),16769658,120,18,.6,.8,0),e.fx.ring(s.pos.clone().setY(1),16762941,8,.6,!1,s.forward),e.ev.flash("#ffe27a",300),e.ev.shake(1.2),s.setState("idle")})},coil_trap(s,e){const t=e.hazards.filter(o=>o.kind==="trap"&&o.owner===s);t.length>=3&&(t[0].t=0);const n=s.pos.clone().addScaledVector(s.forward,2.2).setY(.02),i=new Fe(new mn(.5,.05,6,20),new ot({color:7332095,transparent:!0,opacity:.35}));i.rotation.x=-Math.PI/2,i.position.copy(n);const r=new xt;r.add(i),r.position.copy(n),i.position.set(0,0,0),e.addHazard({kind:"trap",owner:s,pos:n,t:20,radius:1.1,mesh:r}),s.anim.play([{t:0,pose:"ready"},{t:.4,pose:"throw_R"},{t:1,pose:"ready"}],.35,"upper"),e.sfx(s,"skill")},read_return(s,e){s.counter={t:.8,kind:"read"},s.setState("skill"),s.extra.skillT=.8,s.anim.play([{t:0,pose:"taunt"},{t:1,pose:"taunt"}],.8),e.ev.word("읽었다",s.pos.clone().setY(2.1),"#6fe0ff",1),e.sfx(s,"skill")},bluff(s,e){s.anim.play([{t:0,pose:"taunt"},{t:.5,pose:"pose_point"},{t:1,pose:"ready"}],.8),s.setState("skill"),s.extra.skillT=.6;let t=0;for(const n of Kr(e,s,8))n.status.confuse=n.def.kind==="boss"?1.5:3,n.ult=Math.max(0,n.ult-15),t++,e.ev.word("?!",n.pos.clone().setY(n.height+.3),"#fff",1.2);return s.ult=Math.min(100,s.ult+t*5),e.sfx(s,"skill"),!0},grand_gambit(s,e){rs(e,s,"gambit",2.4),s.setState("cinematic"),s.invuln=3,s.anim.play([{t:0,pose:"taunt"},{t:.5,pose:"pose_point"},{t:1,pose:"pose_point"}],2.4),e.slow={t:2.4,scale:.35},e.enemiesOf(s).forEach((n,i)=>s.after(.8+i*.3,()=>{e.fx.ring(n.pos.clone().setY(.1),7332095,3,.4),e.applyHit(s,n,{t0:0,t1:0,range:3,arc:360,dmg:5.5,kb:6,up:9,stun:1.5,heavy:!0,unblockable:!0},n.pos.clone().add(new T(0,0,.1)),1,"ult"),e.fx.burst(n.pos.clone().setY(.8),7332095,60,12,.5)})),s.after(2.4,()=>s.setState("idle"))},barrage(s,e){e.doMove(s,Xn("소버린 러시",1.4,.36),"skill")},zero_hour(s,e){var n;if(e.stop)return!1;const t=3+s.pv("stopTime");s.anim.play([{t:0,pose:"pose_A"},{t:.6,pose:"pose_B"},{t:1,pose:"ready"}],.6),(n=s.stand)==null||n.summon(!0),s.standOn=!0,e.timeStop(s,t)},precision_counter(s,e){var t,n;s.counter={t:.7,kind:"precise"},s.setState("skill"),s.extra.skillT=.7,s.anim.play([{t:0,pose:"stance_cool"},{t:1,pose:"stance_cool"}],.7),(t=s.stand)==null||t.summon(!0),(n=s.stand)==null||n.anim.play([{t:0,pose:"guard"},{t:1,pose:"guard"}],.7),e.sfx(s,"skill")},zero_finale(s,e){var t;rs(e,s,"zero",1.4),s.setState("cinematic"),s.invuln=5,(t=s.stand)==null||t.summon(!0),s.standOn=!0,s.after(1.2,()=>{var r;e.stop=null,e.timeStop(s,3.2);const n=(r=s.target)!=null&&r.alive?s.target:e.nearestEnemy(s,10);n&&(s.pos.copy(n.pos).addScaledVector(n.forward,1.6).setY(0),s.faceTo(n.pos,!0));const i=Xn("제로 피날레",2.2,1e-4);i.hits=[],e.doMove(s,i,"skill"),s.after(3.1,()=>{for(const o of Kr(e,s,5))e.applyHit(s,o,{t0:0,t1:0,range:5,arc:360,dmg:12,kb:18,up:6,stun:1.5,heavy:!0,unblockable:!0},s.pos,1,"ult"),e.fx.burst(o.pos.clone().setY(1.2),4647384,100,16,.6);e.ev.shake(1.3),e.ev.flash("#fff",200,!0),s.setState("idle")})})},restore(s,e){var o;const t=e.fx.recall(s.pos,12);let n=0;for(const a of e.stage.props)a.destroyed&&a.pos.distanceTo(s.pos)<10&&(e.stage.restore(a),n++);s.anim.play([{t:0,pose:"ready"},{t:.4,pose:"palms"},{t:1,pose:"ready"}],.6,"upper"),(o=s.stand)==null||o.play([{t:0,pose:"pose_B"},{t:.5,pose:"palms"},{t:1,pose:"pose_B"}],.8),e.fx.ring(s.pos.clone().setY(.2),6287552,10,.8);const i=new Set;for(let a=1;a<=6;a++)s.after(a*.12,()=>{for(const l of t)for(const c of e.enemiesOf(s))!i.has(c)&&c.pos.distanceTo(l.position.clone().setY(c.pos.y))<1.1&&(i.add(c),e.applyHit(s,c,{t0:0,t1:0,range:1,arc:360,dmg:1.4,kb:4,up:2,stun:.5},l.position.clone(),1,"skill:restore"))});const r=t.length||n?Math.min(.2,(t.length+n*3)*.012):.06;s.hp=Math.min(s.maxHp,s.hp+s.maxHp*r),e.ev.word(`수복 +${Math.round(r*100)}%`,s.pos.clone().setY(2.2),"#5ff0c0",1.1),e.sfx(s,"heal")},rubble_seal(s,e){e.doMove(s,le("잔해 봉인","ready:0 wind_R:.35 straight_R:.55 ready:1",.6,[de(.22,.32,2.5,1.4,0,.3,{heavy:!0})],{by:"stand",sfx:"heavy"}),"skill",1,t=>{const n=(t.def.kind==="boss"?1.2:2.5)+s.pv("sealTime");t.status.seal=n,t.vel.set(0,0,0);const i=new Fe(new Ss(t.height*.55,0),new ot({color:6287552,transparent:!0,opacity:.45,depthWrite:!1}));i.scale.set(1,1.5,1),i.position.copy(t.pos).setY(t.height*.55),e.addHazard({kind:"crystal",owner:s,pos:i.position,t:n,radius:0,mesh:i,target:t}),e.ev.word("봉인",t.pos.clone().setY(t.height+.4),"#5ff0c0",1.2)})},shard_volley(s,e){var i;const t=e.fx.recall(s.pos,8),n=Math.max(3,Math.min(9,t.length));s.anim.play([{t:0,pose:"ready"},{t:.4,pose:"throw_R"},{t:1,pose:"ready"}],.5,"upper"),(i=s.stand)==null||i.play([{t:0,pose:"throwPrep_R"},{t:.5,pose:"throw_R"},{t:1,pose:"ready"}],.5);for(let r=0;r<n;r++)s.after(.15+r*.05,()=>e.shoot(s,"shard",(r/Math.max(1,n-1)-.5)*.6,1));e.sfx(s,"skill")},mending_frenzy(s,e){var n;rs(e,s,"mend",2.8),s.setState("cinematic"),s.invuln=3.2;const t=(n=s.target)!=null&&n.alive?s.target:e.nearestEnemy(s,8);t&&s.faceTo(t.pos,!0),s.after(.9,()=>e.doMove(s,Xn("멘딩 프렌지",1.2,.6),"skill")),s.after(2.2,()=>{for(const i of Kr(e,s,6)){i.status.seal=.6;const r=new Fe(new Ss(1.4,0),new ot({color:6287552,transparent:!0,opacity:.55,depthWrite:!1}));r.scale.set(1,2.2,1),r.position.copy(i.pos).setY(1.4),e.addHazard({kind:"crystal",owner:s,pos:r.position,t:.6,radius:0,mesh:r,target:i}),s.after(.6,()=>{e.applyHit(s,i,{t0:0,t1:0,range:6,arc:360,dmg:7,kb:12,up:8,stun:1.2,heavy:!0,unblockable:!0},s.pos,1,"ult"),e.fx.shatter(i.pos.clone().setY(1.2),6287552,14,.3,9)})}s.after(.7,()=>{s.hp=Math.min(s.maxHp,s.hp+s.maxHp*.15),Qe.play("heal"),s.setState("idle")})})},bloom_sprite(s,e){const t=e.summons.filter(o=>o.owner===s&&o.kind==="sprite");t.length>=2+s.pv("maxSprite")&&(t[0].t=0);const n=s.pos.clone().addScaledVector(s.forward,1.6).setY(0);e.stage.collide(n,.4);const i=new xt,r=new Fe(new xn(.32,12,10),Jn(7327562,{emissive:1722890}));r.position.y=.4;for(let o=0;o<5;o++){const a=new Fe(new xn(.22,8,6),Jn(16765002)),l=o/5*Math.PI*2;a.scale.set(1,.35,.6),a.position.set(Math.cos(l)*.38,.55,Math.sin(l)*.38),a.rotation.y=-l,i.add(a)}i.add(r),i.position.copy(n),e.addSummon({kind:"sprite",owner:s,pos:n,t:10*(1+s.pv("summonTime")),hp:1,mesh:i,cd:.4,angle:Math.random()*6}),e.fx.burst(n.clone().setY(.5),10220139,24,4),s.anim.play([{t:0,pose:"ready"},{t:.5,pose:"palm_R"},{t:1,pose:"ready"}],.45,"upper"),e.sfx(s,"summon")},thorn_snare(s,e){var r,o;const t=(r=s.target)!=null&&r.alive?s.target:e.nearestEnemy(s,12),n=(t?t.pos.clone():s.pos.clone().addScaledVector(s.forward,4)).setY(.02),i=new xt;for(let a=0;a<9;a++){const l=new Fe(new Gt(.12,1.3,5),Jn(4099649)),c=a/9*Math.PI*2,h=.4+a%3*.6;l.position.set(Math.cos(c)*h,.6,Math.sin(c)*h),l.rotation.z=(Math.random()-.5)*.6,i.add(l)}i.position.copy(n),i.scale.setScalar(.01),e.addHazard({kind:"vine",owner:s,pos:n,t:2.2,radius:3,mesh:i,data:{tick:0}});for(const a of e.enemiesOf(s))a.pos.distanceTo(n)<3&&(a.status.root=2);(o=s.stand)==null||o.play([{t:0,pose:"palms"},{t:1,pose:"palms"}],.5),e.sfx(s,"summon")},reflect_moths(s,e){for(const t of e.summons)t.owner===s&&t.kind==="moth"&&(t.t=0);for(let t=0;t<3;t++){const n=new xt,i=new ki(.2,8),r=new ot({color:11992954,side:Ut,transparent:!0,opacity:.85}),o=new Fe(i,r),a=new Fe(i,r);o.position.x=.15,a.position.x=-.15,n.add(o,a),e.addSummon({kind:"moth",owner:s,pos:s.pos.clone(),t:20,hp:1,mesh:n,cd:0,angle:t/3*Math.PI*2})}e.sfx(s,"summon"),s.anim.play([{t:0,pose:"pose_B"},{t:1,pose:"ready"}],.5,"upper")},overgrowth(s,e){var n;rs(e,s,"overgrowth",2),s.setState("cinematic"),s.invuln=3;const t=(n=s.target)!=null&&n.alive?s.target:e.nearestEnemy(s,8);t&&s.faceTo(t.pos,!0),s.after(.9,()=>e.doMove(s,le("생명 과부하 일격","ready:0 wind_R:.3 straight_R:.5 ready:1",.5,[de(.15,.3,3,2.5,2,.5,{heavy:!0,unblockable:!0,arc:160})],{by:"stand"}),"skill",1,i=>{i.status.overload=5,e.ev.word("감각 폭주",i.pos.clone().setY(i.height+.4),"#b6ff7a",1.3)})),s.after(1.5,()=>e.doMove(s,Xn("그레이스 러시",1.6,.5),"skill",1.4)),s.after(3.2,()=>s.setState("idle"))},act_shift(s,e){if(!s.stand)return!1;const t=(s.stand.act+1)%3;s.stand.setAct(t),s.stand.summon(!0),s.standOn=!0,e.fx.aura(s.pos,16752335,30,1),e.ev.word(`ACT ${t+1}`,s.pos.clone().setY(2.3),"#ff9ecf",1.5),Qe.play("summon",{pitch:1+t*.2})},spin_burst(s,e){var n;const t=((n=s.stand)==null?void 0:n.act)??0;if(s.anim.play([{t:0,pose:"aim_R"},{t:1,pose:"aim_R"}],.5,"upper"),t===0)for(let i=0;i<5;i++)e.shoot(s,"spin",(i/4-.5)*.7,1.4);else if(t===1){const i=e.nearestEnemy(s,20);for(let r=0;r<3;r++)e.addHole(s,s.pos.clone().addScaledVector(s.forward,1.5+r).add(new T((r-1)*.8,0,0)),i)}else{const i=e.shoot(s,"spinBig",0,1.6);i.pierce=!0}e.sfx(s,"skill")},hole_warp(s,e){var n,i;if((((n=s.stand)==null?void 0:n.act)??0)===2){const r=e.hazards.filter(l=>l.kind==="hole"&&l.owner===s).sort((l,c)=>l.pos.distanceTo(s.pos)-c.pos.distanceTo(s.pos))[0],o=(i=s.target)!=null&&i.alive?s.target:e.nearestEnemy(s,15),a=r?r.pos.clone():o?o.pos.clone().addScaledVector(o.forward,-1.5):null;if(!a)return!1;e.fx.ghost(s.root,16752335),e.fx.burst(s.pos.clone().setY(1),16752335,20,5),s.pos.set(a.x,0,a.z),e.stage.collide(s.pos,.4),o&&s.faceTo(o.pos,!0),e.fx.burst(s.pos.clone().setY(1),16752335,20,5),e.doMove(s,le("워프 박차 킥","kickPrep_R:0 kick_R:.4 ready:1",.45,[de(.1,.22,2,2,9,.6,{heavy:!0})]),"skill")}else s.setState("dodge"),s.extra.dodgeT=.42,s.invuln=.35,s.vel.addScaledVector(s.forward,-9),s.after(.15,()=>{e.shoot(s,"spin",-.1),e.shoot(s,"spin",.1)});e.sfx(s,"skill")},infinite_spin(s,e){var t,n;rs(e,s,"infinite",2.4),s.setState("cinematic"),s.invuln=3,(t=s.stand)==null||t.setAct(3),(n=s.stand)==null||n.summon(!0),s.anim.play([{t:0,pose:"charge"},{t:.5,pose:"aim_R"},{t:1,pose:"aim_R"}],2.2),s.after(1.6,()=>{for(const i of e.enemiesOf(s))s.faceTo(i.pos,!0),e.shoot(s,"spinInf",0,1.5);e.enemiesOf(s).length||e.shoot(s,"spinInf"),e.ev.flash("#ffd0ec",220),e.ev.shake(1)}),s.after(3.4,()=>{var i;(i=s.stand)==null||i.setAct(2),s.setState("idle")})}},qu=s=>s.alive&&!s.disabled&&s.status.root<=99&&!["hitstun","knock","down","dead","cinematic","charge"].includes(s.state);function ul(s,e){if(qu(s)){if(s.state==="attack"||s.state==="skill"){s.queued="light",s.queuedT=.3;return}if(s.state!=="dodge"){if(s.airborne&&s.def.air){e.doMove(s,s.def.air),s.vy=Math.max(s.vy,2),s.comboIdx=99;return}s.comboIdx=0,e.doMove(s,s.def.combo[0])}}}function ju(s,e){if(!(!qu(s)||s.state==="dodge")){if(s.state==="attack"||s.state==="skill"){s.queued="heavy",s.queuedT=.3;return}e.doMove(s,s.def.heavy),s.comboIdx=99}}function Jx(s,e){if(!s.queued||!s.move||s.state!=="attack")return;const t=s.move;if(t.t/t.def.dur<(t.def.cancel??.6))return;const n=s.queued;if(s.queued=null,n==="light"){if(s.airborne&&s.def.air){e.doMove(s,s.def.air),s.vy=Math.max(s.vy,2.5);return}s.comboIdx>=0&&s.comboIdx<s.def.combo.length-1&&(s.comboIdx++,e.doMove(s,s.def.combo[s.comboIdx]))}else s.comboIdx>=1&&s.comboIdx<90&&s.def.launcher?(e.doMove(s,s.def.launcher),s.comboIdx=99,s.team==="player"&&s.after(s.def.launcher.dur*.45,()=>{s.vy=9.2})):(e.doMove(s,s.def.heavy),s.comboIdx=99)}function $u(s,e,t){var o;if(!s.alive||s.dodgeCd>0||s.disabled||["dead","cinematic","down","dodge"].includes(s.state)||s.state==="attack"&&s.move&&s.move.t/s.move.def.dur<.35)return;const n=s.def.dodge;let i=t&&t.lengthSq()>.01?t.clone().normalize():null;if(!i){const a=(o=s.target)!=null&&o.alive?s.target:e.nearestEnemy(s,10);i=a?s.pos.clone().sub(a.pos).setY(0).normalize():s.forward.multiplyScalar(-1)}s.move=null,s.queued=null,s.setState("dodge"),s.extra.dodgeT=n.dur,s.extra.perfect=0,s.invuln=n.dur*.75,s.vel.copy(i.multiplyScalar(n.dist/n.dur*1.05)),s.dodgeCd=.45*(1-s.pv("dodgeCd")),s.stats.dodges++,(n.style==="roll"||n.style==="flip")&&(s.extra.rollDir=n.style==="flip"?-1:1),s.anim.play([{t:0,pose:"dodge"},{t:.7,pose:"dodge"},{t:1,pose:"ready"}],n.dur,"full",30),n.style==="blink"&&(e.fx.burst(s.pos.clone().setY(1),s.def.hitColor,16,4),s.root.visible=!1,s.after(n.dur*.8,()=>s.root.visible=!0)),e.fx.ghost(s.root,s.def.hitColor),e.sfx(s,"dodge")}function Qx(s,e){e&&(s.state==="idle"||s.state==="move")&&s.setState("guard"),!e&&s.state==="guard"&&s.setState("idle")}function ey(s,e){!s.alive||s.busy&&s.state!=="guard"||(s.extra.parryCd??0)>0||(s.parryT=.2*(1+s.pv("parryWin")),s.extra.parryCd=.6,s.setState("guard"),s.extra.parryHold=.35,s.anim.play([{t:0,pose:"parry_R"},{t:1,pose:"guard"}],.35,"upper",34))}function ty(s,e){s.alive&&(s.standOn=!s.standOn,s.stand?(s.stand.summon(s.standOn),e.sfx(s,s.standOn?"summon":"dismiss"),s.standOn&&(e.fx.aura(s.pos,s.def.stand.color,30,.9),e.ev.word(s.def.stand.name,s.pos.clone().setY(s.height+.5),"#fff",1))):(s.breathStance=s.standOn,e.sfx(s,s.standOn?"summon":"dismiss",.6),s.standOn&&e.ev.word("호흡 자세",s.pos.clone().setY(s.height+.4),"#ffe27a",.9)))}function Ku(s,e,t){const n=s.def.skills[t];if(!n||!s.alive||s.disabled||(s.cds[n.id]??0)>0||s.res<n.cost||["hitstun","knock","down","dead","cinematic","charge","dodge"].includes(s.state)||s.state==="attack"&&s.move&&s.move.t/s.move.def.dur<.4)return!1;const i=Yu[n.id];return!i||(s.move=null,s.queued=null,s.state==="attack"&&s.setState("idle"),s.stand&&!s.standOn&&n.id!=="act_shift"&&s.stand.summon(!0),i(s,e)===!1)?!1:(s.cds[n.id]=n.cd,s.res-=n.cost,Qe.play("skill",{pitch:s.def.voice.pitch,tone:s.def.voice.tone,gain:.6}),!0)}function Zu(s,e){if(s.ult<100||!s.alive||s.disabled||["dead","cinematic","knock","down"].includes(s.state))return!1;const t=Yu[s.def.ult.id];return t?(s.move=null,s.ult=0,t(s,e),!0):!1}function ny(s){!s.airborne&&!s.busy&&(s.vy=8.5)}function nr(s,e,t,n,i=!0){var d,f,g,_;const r=s.status;for(const p of Object.keys(r))r[p]>0&&(r[p]=Math.max(0,r[p]-t));if(r.spin>0&&(s.extra.spinTick=(s.extra.spinTick??0)-t)<=0){s.extra.spinTick=.25;const p=e.fighters.find(m=>m.def.id==="wyatt")??s;e.damage(p,s,p.atk*.35,!0),e.fx.burst(s.pos.clone().setY(s.height*.6),16765164,6,4,.2)}s.invuln=Math.max(0,s.invuln-t),s.parryT=Math.max(0,s.parryT-t),s.dodgeCd=Math.max(0,s.dodgeCd-t),s.extra.parryCd=Math.max(0,(s.extra.parryCd??0)-t),s.counter&&(s.counter.t-=t,s.counter.t<=0&&(s.counter=null));for(const p in s.cds)s.cds[p]=Math.max(0,s.cds[p]-t);s.queuedT>0&&(s.queuedT-=t,s.queuedT<=0&&(s.queued=null)),s.stats.comboT>0&&(s.stats.comboT-=t,s.stats.comboT<=0&&(s.stats.combo=0)),s.stateT+=t;const o=s.def.resource;let a=o.regen*(1+s.pv("regen"));s.breathStance&&(a*=3),s.stand&&!s.standOn&&(a*=1.6),s.res=Math.min(o.max,s.res+a*t),s.def.id==="daichi"&&s.hp<s.maxHp*.3&&s.pv("lowRegen")&&(s.hp=Math.min(s.maxHp,s.hp+s.maxHp*s.pv("lowRegen")*t));let l=0;switch(s.state){case"hitstun":case"knock":s.extra.stun=(s.extra.stun??0)-t,s.extra.stun<=0&&!s.airborne&&(s.state==="knock"?(s.setState("down"),s.extra.down=.55):s.setState("idle"));break;case"down":s.extra.down=(s.extra.down??0)-t,s.extra.down<=0&&(s.setState("idle"),s.invuln=.4);break;case"dodge":s.extra.dodgeT-=t,s.extra.rollDir&&(s.anim.extraRoll=(1-Math.max(0,s.extra.dodgeT)/s.def.dodge.dur)*360*s.extra.rollDir),s.extra.dodgeT<=0&&(s.setState("idle"),s.vel.multiplyScalar(.2),s.anim.extraRoll=0,s.extra.rollDir=0);break;case"guard":s.extra.parryHold>0&&(s.extra.parryHold-=t,s.extra.parryHold<=0&&!s.guarding&&s.setState("idle"));break;case"skill":!s.move&&s.extra.skillT!==void 0?(s.extra.skillT-=t,s.extra.skillT<=0&&(s.extra.skillT=void 0,s.setState("idle"))):!s.move&&s.extra.skillT===void 0&&s.stateT>.1&&s.setState("idle");break;case"attack":s.move||s.setState("idle"),Jx(s,e);break}if(s.dead&&(s.removeT+=t),(s.state==="idle"||s.state==="move"||s.state==="guard")&&!s.disabled&&r.root<=0&&n.lengthSq()>4e-4&&!s.dead){let p=s.speed*(i?1:.5)*(s.state==="guard"?.35:1)*(s.breathStance?.7:1)*(s.stand&&!s.standOn?1.12:1);s.phase>=1&&s.def.id==="silas"&&(p*=1.35);const m=n.clone().multiplyScalar(p);if(s.pos.addScaledVector(m,t),s.state!=="guard"){s.setState(s.state==="idle"?"move":s.state);const y=s.lockOn&&((d=s.target)!=null&&d.alive)?s.target:null;if(y)s.faceTo(y.pos);else{let v=Math.atan2(n.x,n.z)-s.yaw;v=Math.atan2(Math.sin(v),Math.cos(v)),s.yaw+=v*Math.min(1,t*14)}}else(f=s.target)!=null&&f.alive&&s.faceTo(s.target.pos);l=n.length()*(i?1:.5),s.def.id==="wyatt"&&(s.res=Math.min(100,s.res+t*12*(1+s.pv("spinGain"))*l))}else s.state==="move"&&s.setState("idle");s.pos.addScaledVector(s.vel,t);const h=s.airborne?.6:s.state==="dodge"?2:8;s.vel.multiplyScalar(Math.max(0,1-h*t));const u=(s.state==="hitstun"||s.state==="knock")&&s.airborne?.55:1;s.vy-=22*u*t,s.pos.y+=s.vy*t,s.pos.y<=0&&(s.vy<-6&&(e.fx.burst(s.pos.clone().setY(.1),12298905,8,2,.4,.5,1),s.state==="knock"&&e.ev.shake(.15)),s.pos.y=0,s.vy=0),e.stage.collide(s.pos,.42*s.scale);for(const p of e.fighters)if(p!==s&&p.alive&&!s.dead){const m=s.pos.x-p.pos.x,y=s.pos.z-p.pos.z,M=Math.hypot(m,y),v=.75*Math.max(s.scale,p.scale);M<v&&M>1e-4&&(s.pos.x+=m/M*(v-M)*.5,s.pos.z+=y/M*(v-M)*.5)}s.root.rotation.y=s.yaw,s.syncAnim(l),s.anim.update(t),(_=(g=s.glb)==null?void 0:g.mixer)==null||_.update(t),s.stand&&s.stand.update(t,e.time),s.breathStance&&Math.random()<.3&&e.fx.aura(s.pos,s.def.ripple??16762941,1,.5)}const Lh=new Map,wn=(s,e)=>{let t=Lh.get(s);return t||(t=e(),Lh.set(s,t)),t};function Oe(s,e,t,n=0,i=0,r=0,o=!0){const a=new Fe(e,Jn(t,{rim:.15,spec:.1}));if(a.position.set(n,i,r),a.castShadow=!0,a.receiveShadow=!0,s.add(a),o){const l=new Fe(e,Bu(.03));l.position.copy(a.position),s.add(l)}return a}function iy(s,e,t){const n=(r,o,a)=>wn(`b${r}_${o}_${a}`,()=>new ti(r,o,a)),i=(r,o,a,l=12)=>wn(`c${r}_${o}_${a}_${l}`,()=>new qt(r,o,a,l));switch(s){case"pillar":return Oe(e,i(.7,.8,6,14),14207136,0,3),Oe(e,n(2,.5,2),13154448,0,.25),Oe(e,n(1.9,.4,1.9),13154448,0,6.1),[.9,6.3,14207136];case"column":return Oe(e,i(.45,.5,5,12),13684952,0,2.5),Oe(e,n(1.2,.4,1.2),11579576,0,.2),Oe(e,n(1.2,.3,1.2),11579576,0,5.1),[.65,5.3,13684952];case"obelisk":return Oe(e,i(.3,.9,7,4),12623984,0,3.5),Oe(e,wn("ob",()=>new Gt(.3,.8,4)),16769162,0,7.4),[.9,7.8,12623984];case"crate":return Oe(e,n(1.2,1.2,1.2),10514490,0,.6),Oe(e,n(1.25,.12,1.25),6965802,0,1.15,0,!1),Oe(e,n(1.25,.12,1.25),6965802,0,.05,0,!1),[.8,1.2,10514490];case"barrel":return Oe(e,i(.45,.42,1.1,14),9067056,0,.55),Oe(e,i(.47,.47,.08,14),3355443,0,.85,0,!1),Oe(e,i(.47,.47,.08,14),3355443,0,.25,0,!1),[.5,1.1,9067056];case"statue":return Oe(e,n(1.4,1.2,1.4),10132136,0,.6),Oe(e,i(.3,.4,1.4,8),12105928,0,1.9),Oe(e,wn("sh",()=>new xn(.32,12,10)),12105928,0,2.85),Oe(e,n(1.2,.2,.3),12105928,0,2.3),[.9,3.2,12105928];case"lamp":Oe(e,i(.08,.12,4,8),2763312,0,2),Oe(e,n(.5,.6,.5),16771232,0,4.2);{const r=new Uu(16767120,6,9,2);r.position.set(0,4,0),e.add(r)}return[.3,4.5,2763312];case"candle":return Oe(e,i(.12,.15,1.4,8),2763306,0,.7),Oe(e,wn("fl",()=>new xn(.12,8,6)),16756800,0,1.55,0,!1),[.3,1.6,2763306];case"wall":return Oe(e,n(9,1.4,.6),5921382,0,.7),[.5,1.4,5921382];case"house":return Oe(e,n(6,5,5),15259848,0,2.5),Oe(e,wn("roof",()=>{const r=new Gt(4.6,2.4,4);return r.rotateY(Math.PI/4),r}),9058874,0,6.2),Oe(e,n(1.2,2,.2),6965818,0,1,2.55,!1),[3.6,7.4,15259848];case"tree":return Oe(e,i(.25,.35,3,8),6965802,0,1.5),Oe(e,wn("tr",()=>new dr(1.6,0)),5937738,0,3.8),[.6,5.2,5937738];case"cactus":return Oe(e,i(.3,.35,3,10),5937754,0,1.5),Oe(e,i(.2,.2,1.2,8),5937754,.55,1.8),Oe(e,i(.2,.2,1,8),5937754,-.5,2.2),[.6,3,5937754];case"rock":return Oe(e,wn("rk",()=>new Nl(1.2,0)),10123866,0,.7),[1.2,1.8,10123866];case"fence":return Oe(e,n(3,.15,.12),9071178,0,.9),Oe(e,n(3,.15,.12),9071178,0,.5),Oe(e,n(.15,1.2,.15),6965802,-1.4,.6),Oe(e,n(.15,1.2,.15),6965802,1.4,.6),[.4,1.2,9071178];case"arch":return Oe(e,n(1,6,1.2),13152394,-2,3),Oe(e,n(1,6,1.2),13152394,2,3),Oe(e,n(5,1,1.4),12098170,0,6.3),[.8,6.8,13152394];case"tank":Oe(e,i(1.2,1.2,2.2,16),8030874,0,3);for(const[r,o]of[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]])Oe(e,n(.15,2,.15),4868682,r,1,o,!1);return[1.3,4.2,8030874];case"chimney":return Oe(e,n(1,2.4,1),9062970,0,1.2),[.7,2.4,9062970];case"car":Oe(e,n(2,.8,4),3828384,0,.7),Oe(e,n(1.8,.7,2.2),10535136,0,1.4,-.2);for(const[r,o]of[[-1,1.3],[1,1.3],[-1,-1.3],[1,-1.3]])Oe(e,wn("wh",()=>{const a=new qt(.35,.35,.25,12);return a.rotateZ(Math.PI/2),a}),1710618,r,.35,o,!1);return[1.6,1.8,3828384];case"bench":return Oe(e,n(2,.12,.6),9067056,0,.5),Oe(e,n(2,.5,.1),9067056,0,.8,-.28),[.8,1,9067056];case"cart":Oe(e,n(1.8,.9,2.6),9068608,0,.9);for(const r of[1,-1])Oe(e,wn("cw",()=>{const o=new mn(.5,.08,6,16);return o.rotateY(Math.PI/2),o}),4861984,r*1,.5,0,!1);return[1.3,1.6,9068608]}return[.5,1,8947848]}class sy{constructor(e,t,n){I(this,"root",new xt);I(this,"props",[]);I(this,"key");this.def=e,this.fx=n,t.background=new Me(e.sky[0]),t.fog=new Tl(e.fog,e.fogDensity);const i=new Fe(new xn(140,24,12),new Lt({uniforms:{a:{value:new Me(e.sky[0])},b:{value:new Me(e.sky[1])}},vertexShader:"varying float vY; void main(){ vY = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 a; uniform vec3 b; varying float vY; void main(){ gl_FragColor = vec4(mix(b, a, smoothstep(-0.05, 0.6, vY)), 1.0); }",side:Dt,depthWrite:!1,fog:!1}));this.root.add(i);const r=document.createElement("canvas");r.width=r.height=512;const o=r.getContext("2d");o.fillStyle="#"+new Me(e.ground).lerp(new Me(16777215),.12).getHexString(),o.fillRect(0,0,512,512),o.strokeStyle="#"+new Me(e.groundLine).lerp(new Me(e.ground),.45).getHexString(),o.lineWidth=1.2;for(let _=0;_<9;_++)o.beginPath(),o.arc(256,256,28*_+20,0,Math.PI*2),o.stroke();for(let _=0;_<16;_++){const p=_/16*Math.PI*2;o.beginPath(),o.moveTo(256+Math.cos(p)*40,256+Math.sin(p)*40),o.lineTo(256+Math.cos(p)*256,256+Math.sin(p)*256),o.stroke()}for(let _=0;_<600;_++)o.fillStyle=`rgba(0,0,0,${Math.random()*.08})`,o.fillRect(Math.random()*512,Math.random()*512,3,3);const a=new vu(r);a.colorSpace=Mt,a.anisotropy=4;const l=new Fe(new ki(e.radius*3,64),new mr({map:a,color:16777215}));l.rotation.x=-Math.PI/2,l.receiveShadow=!0,a.wrapS=a.wrapT=Pi,a.repeat.set(4,4),this.root.add(l);const c=new Fe(new Ls(e.radius-.15,e.radius+.15,96),new ot({color:e.rim,transparent:!0,opacity:.35}));c.rotation.x=-Math.PI/2,c.position.y=.02,this.root.add(c);const h=new Me(16777215);this.root.add(new Pu(new Me(e.sky[1]).lerp(h,.65),new Me(e.ground).lerp(h,.3),e.ambient*1.8));const u=new ms(new Me(e.key).lerp(h,.55),e.keyIntensity*1.1);u.position.set(12,22,10),u.castShadow=!0,u.shadow.mapSize.set(2048,2048);const d=u.shadow.camera;d.left=d.bottom=-26,d.right=d.top=26,d.near=1,d.far=70,u.shadow.bias=-8e-4,u.shadow.normalBias=.03,this.root.add(u,u.target),this.key=u;const f=new ms(e.fill,.8);f.position.set(-10,6,-4),this.root.add(f);const g=new ms(e.rim,.9);g.position.set(-6,8,-14),this.root.add(g);for(const _ of e.props)this.addProp(_);t.add(this.root)}addProp(e){const t=new xt,[n,i,r]=iy(e.type,t),o=e.s??1;t.scale.setScalar(o),t.position.set(e.x,0,e.z),t.rotation.y=e.r??0,this.root.add(t);const a=(l,c,h)=>({def:e,group:t,radius:h*o,height:i*o,color:r,hp:60*o*(i>3?2:1),maxHp:60*o*(i>3?2:1),destroyed:!1,destructible:!!e.d,bomb:!1,pop:0,pos:new T(l,0,c)});if(e.type==="wall")for(let l=-4;l<=4;l+=1.6)this.props.push(a(e.x+Math.cos(e.r??0)*l*o,e.z-Math.sin(e.r??0)*l*o,n));else this.props.push(a(e.x,e.z,n))}hitProp(e,t,n){return!e.destructible||e.destroyed||(e.hp-=t,e.group.position.x=e.pos.x+(Math.random()-.5)*.12,e.hp>0)?!1:(this.destroy(e,n),!0)}destroy(e,t){e.destroyed=!0,e.group.visible=!1;const n=e.pos.clone().setY(e.height*.4),i=t?4:7;this.fx.shatter(n,e.color,Math.min(16,6+e.height*2),Math.min(.5,.18+e.radius*.15),i),this.fx.ring(new T(n.x,.1,n.z),16777215,3,.5)}restore(e){e.destroyed&&(e.destroyed=!1,e.hp=e.maxHp,e.bomb=!1,e.group.visible=!0,e.pop=.001)}update(e){for(const t of this.props){if(t.pop>0){t.pop=Math.min(1,t.pop+e*3);const n=(t.def.s??1)*(.6+.4*ry(t.pop));t.group.scale.setScalar(n),t.pop>=1&&(t.pop=0)}t.destroyed||(t.group.position.x+=(t.pos.x-t.group.position.x)*Math.min(1,e*20))}}collide(e,t){for(const r of this.props){if(r.destroyed||e.y>r.height)continue;const o=e.x-r.pos.x,a=e.z-r.pos.z,l=Math.hypot(o,a),c=r.radius+t;l<c&&l>1e-4&&(e.x=r.pos.x+o/l*c,e.z=r.pos.z+a/l*c)}const n=this.def.radius,i=Math.hypot(e.x,e.z);i>n-t&&(e.x*=(n-t)/i,e.z*=(n-t)/i)}rayClear(e,t){let n=1;const i=t.clone().sub(e);for(const r of this.props){if(r.destroyed||r.height<2)continue;const o=e.x-r.pos.x,a=e.z-r.pos.z,l=i.x*i.x+i.z*i.z,c=2*(o*i.x+a*i.z),h=o*o+a*a-(r.radius+.3)**2,u=c*c-4*l*h;if(u<0||l<1e-6)continue;const d=(-c-Math.sqrt(u))/(2*l);d>0&&d<n&&e.y+i.y*d<r.height&&(n=d)}return Math.max(.25,n*.92)}dispose(e){e.remove(this.root)}}const ry=s=>1+2.7*Math.pow(s-1,3)+1.7*Math.pow(s-1,2);class go{constructor(e,t){I(this,"s","idle");I(this,"t",.6+Math.random()*.8);I(this,"strafe",Math.random()<.5?1:-1);I(this,"aggression");I(this,"skillCd",{});this.w=e,this.diff=t,this.aggression=.5+t*.25}pickTarget(e){if(e.status.confuse>0){const t=this.w.fighters.filter(n=>n!==e&&n.alive);return t[Math.floor(this.w.time*.7%t.length)]??null}return this.w.nearestEnemy(e,60)}move(e,t,n,i=!0){nr(e,this.w,n,t,i)}update(e,t){const n=this.w;if(!e.alive||e.disabled||e.busy){this.move(e,new T,t);return}const i=this.pickTarget(e);if(e.target=i,!i){this.move(e,new T,t);return}const r=i.pos.clone().sub(e.pos).setY(0),o=r.length();r.normalize(),this.t-=t;const a=e.def.ai==="ranged",l=a?9:1.9+(e.def.ai==="tank"?.4:0);let c=new T;if(i.state==="attack"&&o<3&&Math.random()<t*1.2*this.diff&&e.def.ai!=="tank"){$u(e,n,new T(-r.z,0,r.x).multiplyScalar(this.strafe)),this.s="recover",this.t=.6;return}switch(this.s){case"idle":this.t<=0&&(this.s="approach"),e.faceTo(i.pos);break;case"approach":{const h=n.alliesOf(e).filter(u=>u.pos.distanceTo(i.pos)<3).length;o>l?c=r.clone().add(new T(-r.z,0,r.x).multiplyScalar(h>0?.6*this.strafe:.15*this.strafe)).normalize():a&&o<4&&(c=r.clone().multiplyScalar(-1)),o<=l+.2&&this.t<=0&&(this.s="attack",this.t=0),this.t<-6&&(this.t=0);break}case"attack":{e.faceTo(i.pos,!0),Math.random()<.28*this.aggression?ju(e,n):(ul(e,n),Math.random()<.5*this.aggression&&e.after(.3,()=>ul(e,n))),this.s="recover",this.t=1.1/this.aggression+Math.random()*.8;break}case"recover":o<2.5&&!a&&(c=new T(-r.z,0,r.x).multiplyScalar(this.strafe*.5)),this.t<=0&&(this.s="approach",this.strafe*=-1),e.faceTo(i.pos);break}this.move(e,c,t,o>4)}}class oy extends go{constructor(t,n){super(t,n);I(this,"globalCd",1.5);this.aggression=.85+n*.25}ready(t){return(this.skillCd[t]??0)<=0}use(t,n){this.skillCd[t]=n/(.8+this.diff*.2),this.globalCd=1.2}update(t,n){for(const o in this.skillCd)this.skillCd[o]-=n;this.globalCd-=n;const i=this.w,r=i.nearestEnemy(t,80);if(t.alive&&!t.busy&&!t.disabled&&r&&this.globalCd<=0){const o=r.pos.distanceTo(t.pos);if(this.special(t,r,o)){nr(t,i,n,new T,!1);return}}super.update(t,n)}special(t,n,i){var l,c;const r=this.w,o=t.phase,a=(h,u)=>{t.anim.play(h.split(" ").map(d=>{const[f,g]=d.split(":");return{pose:f,t:+g}}),u),t.setState("skill"),t.extra.skillT=u};switch(t.def.id){case"vallis":if(this.ready("eye_beam")&&i>4&&i<16)return this.use("eye_beam",7),a("ready:0 pose_point:.4 pose_point:1",1),t.faceTo(n.pos,!0),r.ev.word("!",t.pos.clone().setY(t.height+.4),"#ff2a4a",1.4),t.after(.55,()=>{const h=t.pos.clone().setY(t.height*.92),u=t.forward,d=h.clone().addScaledVector(u,18);r.fx.beam(h,d,16738954,.12,.35),Qe.play("shot",{pitch:.6});for(const f of r.enemiesOf(t)){const g=f.pos.clone().sub(t.pos).setY(0),_=g.dot(u),p=Math.abs(g.x*u.z-g.z*u.x);_>0&&_<18&&p<.7&&r.applyHit(t,f,{t0:0,t1:0,range:18,arc:360,dmg:2.2,kb:6,stun:.5,heavy:!0},t.pos,1,"beam")}}),!0;if(this.ready("freeze_touch")&&i<2.6)return this.use("freeze_touch",8),r.doMove(t,t.def.heavy,"skill",1,h=>{h.status.freeze=3,r.ev.word("동결",h.pos.clone().setY(h.height+.3),"#a0e0ff",1.2),r.fx.burst(h.pos.clone().setY(1),10543359,30,4)}),!0;if(o>=1&&this.ready("night_dash")){this.use("night_dash",12);for(let h=0;h<3;h++)t.after(h*.55,()=>{if(!t.alive||!n.alive)return;r.fx.burst(t.pos.clone().setY(1),7999263,20,4);const u=new T(Math.cos(h*2.1),0,Math.sin(h*2.1)).multiplyScalar(2);t.pos.copy(n.pos).add(u).setY(0),t.faceTo(n.pos,!0),r.doMove(t,t.def.combo[h%2],"skill",1.3)});return t.setState("skill"),t.extra.skillT=1.8,!0}return!1;case"ahzar":if(this.ready("wind_blades")&&i>3)return this.use("wind_blades",o>=1?4.5:6),a("ready:0 chopPrep_R:.4 chop_R:.6 ready:1",.8),t.faceTo(n.pos,!0),t.after(.45,()=>{for(let h=0;h<5;h++)r.shoot(t,"wind",(h/4-.5)*.9)}),!0;if(o>=2&&this.ready("evolve_dive")){this.use("evolve_dive",8),a("slamPrep:0 jumpUp:.3 diveKick:.7 slam:.9 ready:1",1.6),t.vy=14;const h=n.pos.clone(),u=new Fe(new Ls(1.6,2.2,32),new ot({color:16728128,transparent:!0,opacity:.6,side:Ut}));return u.rotation.x=-Math.PI/2,u.position.copy(h).setY(.05),r.addHazard({kind:"slowfield",owner:t,pos:h,t:1.2,radius:0,mesh:u}),t.after(.9,()=>{t.pos.x=h.x,t.pos.z=h.z,t.vy=-25}),t.after(1.15,()=>{for(const d of r.enemiesOf(t))d.pos.distanceTo(h)<2.6&&r.applyHit(t,d,{t0:0,t1:0,range:3,arc:360,dmg:2.6,kb:10,up:6,stun:.8,heavy:!0},h,1,"dive");r.fx.ring(h.clone().setY(.1),16773280,6),r.ev.shake(1)}),!0}return o>=2&&this.ready("flash")&&i<4?(this.use("flash",10),a("pose_B:0 pose_B:1",.8),t.after(.4,()=>{r.ev.flash("#fff8d0",250);for(const h of r.enemiesOf(t))h.pos.distanceTo(t.pos)<5&&r.applyHit(t,h,{t0:0,t1:0,range:5,arc:360,dmg:1.6,kb:12,stun:.6,heavy:!0},t.pos,1,"flash")}),!0):!1;case"malvane":if(this.ready("meridian_stop")&&!r.stop&&i<14){this.use("meridian_stop",16-o*2);const h=2+o;(l=t.stand)==null||l.summon(!0),a("pose_A:0 pose_B:.6 ready:1",.6),r.timeStop(t,h);for(let u=0;u<2+o;u++)t.after(.5+u*.6,()=>{if(!n.alive)return;const d=Math.random()*Math.PI*2;t.pos.copy(n.pos).add(new T(Math.cos(d)*5,0,Math.sin(d)*5)),r.stage.collide(t.pos,.5),t.faceTo(n.pos,!0),t.anim.play([{t:0,pose:"throwPrep_R"},{t:.5,pose:"throw_R"},{t:1,pose:"ready"}],.4);for(let f=0;f<5;f++)r.shoot(t,"knife",(f/4-.5)*.5)});return!0}if(this.ready("knife_fan")&&i>3.5)return this.use("knife_fan",5),a("ready:0 throwPrep_R:.4 throw_R:.6 ready:1",.7),t.faceTo(n.pos,!0),t.after(.35,()=>{for(let h=0;h<7;h++)r.shoot(t,"knife",(h/6-.5)*.8)}),!0;if(o>=1&&this.ready("pillar_drop")){this.use("pillar_drop",12),a("pose_point:0 pose_point:1",.8);for(let h=0;h<2+o;h++)t.after(.2+h*.35,()=>{const u=n.pos.clone().add(new T((Math.random()-.5)*3,0,(Math.random()-.5)*3)).setY(0),d=new xt,f=new Fe(new ki(1.4,24),new ot({color:0,transparent:!0,opacity:.45}));f.rotation.x=-Math.PI/2,f.position.y=.04;const g=new Fe(new qt(1,1.1,5,12),new mr({color:11577496}));d.add(f,g),d.position.copy(u),r.addHazard({kind:"pillar",owner:t,pos:u,t:9,radius:1.4,mesh:d,data:{}})});return!0}return!1;case"keene":if(this.ready("touch_bomb")&&i<2.4&&!r.hazards.some(h=>h.kind==="bombmark"))return this.use("touch_bomb",6),r.doMove(t,t.def.heavy,"skill",.6,h=>{const u=new Fe(new Ss(.22),new ot({color:16747069}));r.addHazard({kind:"bombmark",owner:t,pos:h.pos.clone(),t:2,radius:0,mesh:u,target:h}),r.ev.word("표식",h.pos.clone().setY(h.height+.6),"#ff8a3d",1.3),Qe.play("ui")}),!0;if(this.ready("seeker_tank")){this.use("seeker_tank",10),a("ready:0 palm_R:.4 ready:1",.6);const h=new xt,u=new Fe(new dr(.35,1),new ot({color:16747069})),d=new Fe(new dr(.5,0),new ot({color:16765088,transparent:!0,opacity:.3,wireframe:!0}));return u.position.y=d.position.y=.5,h.add(u,d),r.addSummon({kind:"tank",owner:t,pos:t.pos.clone().addScaledVector(t.forward,1),t:14,hp:1,mesh:h,cd:0,angle:0}),!0}if(this.ready("prop_mine")){const h=r.stage.props.filter(u=>!u.destroyed&&u.destructible&&!u.bomb&&u.pos.distanceTo(t.pos)<14);if(h.length){this.use("prop_mine",12),a("ready:0 palm_R:.5 ready:1",.6);for(const u of h.slice(0,3))u.bomb=!0,r.fx.burst(u.pos.clone().setY(u.height),16747069,10,2);return r.ev.word("사물 지뢰",t.pos.clone().setY(t.height+.5),"#ff8a3d",1),!0}}if(o>=1&&this.ready("bubble_bombs")){this.use("bubble_bombs",11),a("ready:0 pose_B:.5 ready:1",.8);for(let h=0;h<4;h++)t.after(h*.2,()=>{const u=r.shoot(t,"bubble",(h-1.5)*.5);u.homing=n});return!0}for(const h of r.stage.props)h.bomb&&!h.destroyed&&n.pos.distanceTo(h.pos)<h.radius+1.2&&(r.explode(h.pos.clone().setY(.6),3.2,t,1.8),r.stage.destroy(h),h.bomb=!1);return!1;case"fantasma":if(this.ready("time_erase")&&!r.erase&&i<12)return this.use("time_erase",14-o*3),r.erase={owner:t,t:2.5},Qe.play("erase"),r.ev.banner("위상 이탈","공격이 닿지 않는다"),(c=t.stand)==null||c.summon(!0),t.root.visible=!1,t.setState("skill"),t.extra.skillT=2.5,t.after(1.6,()=>{n.alive&&(t.pos.copy(n.pos).addScaledVector(n.forward,-1.6).setY(0),t.faceTo(n.pos,!0),t.root.visible=!0)}),t.after(2.4,()=>{t.root.visible=!0,r.doMove(t,t.def.heavy,"skill",1.2)}),!0;if(o>=1&&this.ready("erase_chop")){this.use("erase_chop",9);for(let h=0;h<3;h++)t.after(h*.5,()=>{if(!n.alive||!t.alive)return;const u=Math.random()*Math.PI*2;r.fx.ghost(t.root,10170623),t.pos.copy(n.pos).add(new T(Math.cos(u)*1.8,0,Math.sin(u)*1.8)),r.stage.collide(t.pos,.5),t.faceTo(n.pos,!0),r.doMove(t,t.def.combo[0],"skill",1.1)});return t.setState("skill"),t.extra.skillT=1.6,!0}return!1;case"silas":if(o>=1&&!t.extra.beast)return t.extra.beast=1,t.setState("cinematic"),r.ev.banner("야수화","사일러스 크로우"),r.ev.cinematic(t,"boss_phase",1.6),t.after(.8,()=>{t.setBody({...Rh,extras:[...Rh.extras]}),t.anim.stance="beast",t.def={...t.def,combo:Xx,stance:"beast"},t.atk*=1.2,r.fx.burst(t.pos.clone().setY(1),9174874,60,8,.4),r.ev.shake(.8)}),t.after(1.6,()=>t.setState("idle")),!0;if(o>=1&&this.ready("raptor_pack")&&r.fighters.filter(h=>h.team===t.team&&h.alive).length<3){this.use("raptor_pack",14),a("pose_B:0 pose_B:1",.7);const h=Vl.find(u=>u.id==="raptor");for(let u=0;u<2;u++){const d=new mo(h,"enemy",1,0,{hp:.6*this.diff,atk:.8*this.diff});d.pos.copy(t.pos).add(new T((u?1:-1)*2,0,-1)),d.ai=new go(r,this.diff),r.add(d),r.fx.burst(d.pos.clone().setY(.5),9174874,20,4)}return!0}return this.ready("pounce")&&i>4&&i<13?(this.use("pounce",7),a("ready:0 jumpUp:.3 lunge:.7 ready:1",1),t.faceTo(n.pos,!0),t.vy=9,t.vel.copy(n.pos.clone().sub(t.pos).setY(0).multiplyScalar(1.2)),t.after(.75,()=>{for(const h of r.enemiesOf(t))h.pos.distanceTo(t.pos)<2.4&&r.applyHit(t,h,{t0:0,t1:0,range:2.4,arc:360,dmg:2,kb:8,up:4,stun:.6,heavy:!0},t.pos,1,"pounce")}),!0):!1}return!1}}class ay{constructor(e,t,n,i,r){I(this,"scene",new El);I(this,"camera",new It(55,1,.1,400));I(this,"fx");I(this,"stage");I(this,"world");I(this,"player");I(this,"wave",-1);I(this,"waveDelay",0);I(this,"phase","intro");I(this,"introT",2.2);I(this,"time",0);I(this,"camYaw",0);I(this,"camPitch",.28);I(this,"camDist",5.2);I(this,"shakeA",0);I(this,"cine",null);I(this,"paused",!1);I(this,"done",!1);I(this,"endT",0);I(this,"won",!1);I(this,"bossesDown",0);I(this,"lockIdx",-1);I(this,"camPos",new T);I(this,"camLook",new T);this.cfg=e,this.input=t,this.hud=n,this.onEnd=r,this.fx=new Xu(i),this.scene.add(this.fx.group),this.stage=new sy(e.stage,this.scene,this.fx);const o={shake:l=>this.shakeA=Math.max(this.shakeA,l),word:(l,c,h,u)=>{const d=this.toScreen(c);d&&this.fx.word(l,d.x,d.y,h,u)},banner:(l,c)=>this.hud.banner(l,c),flash:(l,c,h)=>this.fx.flash(l,c,h),speed:l=>this.fx.speedLines(l),hit:(l,c)=>{c===this.player&&this.hud.hurt()},kill:l=>{l.def.kind==="boss"&&(this.bossesDown++,this.hud.banner("격파!",l.def.name),Qe.play("hitHeavy",{gain:1.4}))},cinematic:(l,c,h)=>this.startCine(l,c,h),phase:(l,c)=>{this.hud.banner(`PHASE ${c+1}`,l.def.name),this.fx.flash("rgba(255,40,60,.35)",200),this.shakeA=.8,l.armorT=1,l.invuln=1,l.ult=100}};this.world=new Zx(this.scene,this.stage,this.fx,o),this.world.camera=this.camera,this.world.difficulty=e.difficulty;const a=new mo(e.hero,"player",e.heroLv,e.costume);a.pos.set(0,0,9),a.yaw=Math.PI,e.carry&&(a.hp=Math.max(1,Math.round(a.maxHp*e.carry.hpRatio)),a.ult=e.carry.ult,a.res=e.carry.res),this.world.add(a),this.player=a,a.stand&&(a.standOn=!0,a.stand.summon(!0)),this.hud.setup(a,this),this.hud.banner(e.stage.part,e.label??e.stage.name),this.hud.story(e.mode==="campaign"?e.stage.intro:""),this.camPos.set(0,6,22),this.camLook.set(0,1,0)}toScreen(e){const t=e.clone().project(this.camera);return t.z>1?null:{x:(t.x*.5+.5)*innerWidth,y:(-t.y*.5+.5)*innerHeight}}spawnWave(e){const t=this.cfg.waves[e],n=t.reduce((o,a)=>o+a.count,0);let i=0;for(const o of t)for(let a=0;a<o.count;a++){const l=us(o.id);if(!l)continue;const c=l.kind==="boss",h=1,u=new mo(l,"enemy",h,0,{hp:1*this.cfg.difficulty*(l.kind==="hero"?1.6:1),atk:.85+.15*this.cfg.difficulty}),d=Math.PI+(i-(n-1)/2)*.5;u.pos.set(Math.sin(d)*9,0,Math.cos(d)*9-2),u.yaw=0,u.ai=c||l.kind==="hero"?new oy(this.world,this.cfg.difficulty):new go(this.world,this.cfg.difficulty),l.kind==="hero"&&(u.ai=new ly(this.world,this.cfg.difficulty)),this.world.add(u),u.stand&&(u.standOn=!0,u.stand.summon(!0)),this.fx.burst(u.pos.clone().setY(1),l.hitColor,20,4),i++}const r=this.world.fighters.find(o=>o.def.kind==="boss"&&o.alive);r?(this.phase="bossIntro",r.pos.set(0,0,-6),this.startCine(r,"boss_intro",3.2),this.hud.bossIntro(r.def.name,r.def.title,this.cfg.mode==="campaign"?this.cfg.stage.bossLine:""),Qe.play("ult",{gain:.7})):this.hud.banner(`WAVE ${e+1}`,e===this.cfg.waves.length-1&&!this.cfg.boss?"FINAL":"")}startCine(e,t,n){this.cine={kind:t,t:0,dur:n,f:e},e===this.player&&t!=="boss_intro"&&this.hud.mangaPanels(e,t)}controlPlayer(e,t){var c;const n=this.input,i=this.cine&&this.cine.f!==this.player,r=new T(-Math.sin(this.camYaw),0,-Math.cos(this.camYaw)),o=new T(-r.z,0,r.x),a=new T().addScaledVector(r,n.move.y).addScaledVector(o,n.move.x);(i||this.phase!=="fight"&&this.phase!=="intro")&&a.set(0,0,0);const l=this.world;if(!i&&e.state!=="cinematic"){n.take("light")&&ul(e,l),n.take("heavy")&&ju(e,l),n.take("dodge")&&$u(e,l,a.lengthSq()>.01?a:null),n.take("parry")&&ey(e),n.take("stand")&&ty(e,l),n.take("jump")&&ny(e);for(let h=0;h<4;h++)n.take("skill"+(h+1))&&(Ku(e,l,h)||this.hud.deny(h));n.take("ult")&&(Zu(e,l)||this.hud.deny(-1)),e.guarding=n.isHeld("guard"),Qx(e,e.guarding)}e.lockOn&&((c=e.target)!=null&&c.alive)||(e.lockOn=!1,e.target=l.nearestEnemy(e,9)),nr(e,l,t,a,a.length()>.55||!n.touchMode)}cycleLock(){const e=this.world.enemiesOf(this.player).sort((t,n)=>t.pos.distanceTo(this.player.pos)-n.pos.distanceTo(this.player.pos));if(!e.length){this.player.lockOn=!1;return}if(!this.player.lockOn)this.lockIdx=0,this.player.lockOn=!0;else if(this.lockIdx++,this.lockIdx>=e.length){this.player.lockOn=!1,this.lockIdx=-1;return}this.player.target=e[this.lockIdx],Qe.play("ui")}tapLock(e,t){let n=null,i=70;for(const r of this.world.enemiesOf(this.player)){const o=this.toScreen(r.pos.clone().setY(r.height*.6));if(!o)continue;const a=Math.hypot(o.x-e,o.y-t);a<i&&(i=a,n=r)}n&&(this.player.target=n,this.player.lockOn=!0,Qe.play("ui"))}update(e){if(this.paused)return;e=Math.min(e,1/20),this.time+=e;const t=this.input;if(t.take("lock")&&this.cycleLock(),t.tapPoint&&this.tapLock(t.tapPoint.x,t.tapPoint.y),this.phase==="intro")this.introT-=e,this.introT<=0&&(this.phase="fight",this.wave=0,this.spawnWave(0));else if(this.phase==="bossIntro")this.cine||(this.phase="fight");else if(this.phase==="fight"){const n=this.world.fighters.filter(i=>i.team==="enemy");this.player.alive?n.every(i=>!i.alive)&&(this.waveDelay+=e,this.waveDelay>1.6&&(this.waveDelay=0,this.wave<this.cfg.waves.length-1?(this.wave++,this.spawnWave(this.wave)):this.finish(!0))):this.finish(!1)}for(const n of[...this.world.fighters])n.dead&&n.team==="enemy"&&n.removeT>2.5&&(this.fx.burst(n.pos.clone().setY(.5),8947848,10,2,.4),this.world.remove(n));this.world.update(e,(n,i)=>{n===this.player?this.controlPlayer(n,i):n.ai?this.phase==="bossIntro"||this.phase==="end"||this.cine&&this.cine.f===this.player?nr(n,this.world,i,new T,!1):n.ai.update(n,i):nr(n,this.world,i,new T)}),this.updateCamera(e),this.hud.update(e),this.phase==="end"&&(this.endT-=e,this.endT<=0&&!this.done&&(this.done=!0,this.onEnd(this.result()))),t.endFrame()}finish(e){this.phase!=="end"&&(this.phase="end",this.won=e,this.endT=e?3.2:3,e?(this.player.anim.setBase("victory"),this.player.setState("cinematic"),this.startCine(this.player,"victory",3.2),this.hud.banner(this.cfg.mode==="campaign"?"CHAPTER CLEAR":"VICTORY",""),this.cfg.mode==="campaign"&&this.hud.story(this.cfg.stage.outro)):(this.hud.banner("DEFEAT",""),this.world.slow={t:3,scale:.3}))}result(e=!1){const t=this.player.stats;return{time:this.time,dealt:t.dealt,taken:t.taken,maxCombo:t.maxCombo,kills:t.kills,parries:t.parries,dodges:t.dodges,won:this.won&&!e,bosses:this.bossesDown,hpRatio:Math.max(0,this.player.hp/this.player.maxHp),ult:this.player.ult,res:this.player.res,retired:e}}updateCamera(e){var o;const t=this.input,n=this.player;this.camYaw-=t.look.x,this.camPitch=Ui.clamp(this.camPitch+t.look.y,-.15,.9),this.camDist=Ui.clamp(this.camDist+t.zoom*.5,3.5,9);const i=this.world;if(this.cine){const a=this.cine;a.t+=e;const l=a.f,c=a.t/a.dur,h=l.forward,u=new T(-h.z,0,h.x);let d,f;if(a.kind==="boss_intro"||a.kind==="boss_phase"){const g=c*1.2-.6;d=l.pos.clone().addScaledVector(h,4.5-c*1.5).addScaledVector(u,Math.sin(g)*3).setY(l.height*(.5+c*.3)),f=l.pos.clone().setY(l.height*.8)}else if(a.kind==="victory")d=l.pos.clone().addScaledVector(h,3.2).addScaledVector(u,1.2-c).setY(1.5),f=l.pos.clone().setY(1.2);else{const g=Math.min(1,c*2.2);d=l.pos.clone().addScaledVector(h,3.4-g*.9).addScaledVector(u,-1.8+g*3.6).setY(1.3+g*.6),f=l.pos.clone().setY(l.height*.75).addScaledVector(h,.5)}a.t===e&&(this.camPos.copy(d),this.camLook.copy(f)),this.camPos.lerp(d,Math.min(1,e*6)),this.camLook.lerp(f,Math.min(1,e*8)),a.t>=a.dur&&(this.cine=null,this.camYaw=Math.atan2(n.pos.x-this.camPos.x,n.pos.z-this.camPos.z)+Math.PI)}else{const a=n.lockOn&&((o=n.target)!=null&&o.alive)?n.target:null;if(a){let M=Math.atan2(n.pos.x-a.pos.x,n.pos.z-a.pos.z)-this.camYaw;M=Math.atan2(Math.sin(M),Math.cos(M)),this.camYaw+=M*Math.min(1,e*4)}const l=i.nearestEnemy(n,30),c=a?Math.min(3,a.pos.distanceTo(n.pos)*.25):l?Math.min(1.5,Math.max(0,6-l.pos.distanceTo(n.pos))*.2):0,h=this.camDist+c,u=new T(Math.sin(this.camYaw),0,Math.cos(this.camYaw)),d=new T(u.z,0,-u.x),f=n.pos.clone().setY(n.pos.y*.6+1.55).addScaledVector(d,.55),g=f.clone().addScaledVector(u,h*Math.cos(this.camPitch)).setY(f.y+h*Math.sin(this.camPitch)),_=this.stage.rayClear(f,g),p=f.clone().lerp(g,_);p.y=Math.max(.4,p.y),this.camPos.lerp(p,Math.min(1,e*10));const m=a?f.clone().lerp(a.pos.clone().setY(1.2),.3):f.clone().addScaledVector(u,-2);this.camLook.lerp(m,Math.min(1,e*10))}this.camera.position.copy(this.camPos),this.shakeA>0&&(this.camera.position.add(new T((Math.random()-.5)*this.shakeA*.4,(Math.random()-.5)*this.shakeA*.4,0)),this.shakeA=Math.max(0,this.shakeA-e*2.5)),this.camera.lookAt(this.camLook);const r=this.cine&&this.cine.kind!=="victory"?42:i.stop?50:55;this.camera.fov+=(r-this.camera.fov)*Math.min(1,e*5),this.camera.updateProjectionMatrix(),this.stage.key.position.set(n.pos.x+12,22,n.pos.z+10),this.stage.key.target.position.copy(n.pos)}dispose(){this.world.clear(),this.fx.clear(),this.scene.clear()}}class ly extends go{constructor(){super(...arguments);I(this,"cd",2)}update(t,n){this.cd-=n,t.alive&&!t.busy&&this.cd<=0&&t.target&&(this.cd=2.5+Math.random()*2,t.ult>=100&&t.target.pos.distanceTo(t.pos)<6?Zu(t,this.w):Ku(t,this.w,Math.floor(Math.random()*t.def.skills.length))),super.update(t,n)}}class cy{constructor(e,t){I(this,"renderer");I(this,"input");I(this,"save",Wv());I(this,"hud");I(this,"preview");I(this,"screens");I(this,"battle",null);I(this,"fxLayer");I(this,"last",performance.now());I(this,"idleScene",new El);I(this,"idleCam",new It(40,1,.1,100));I(this,"scene","menu");I(this,"rush",null);I(this,"free",null);I(this,"loop",e=>{const t=Math.min(.05,(e-this.last)/1e3);if(this.last=e,requestAnimationFrame(this.loop),this.input.poll(),this.scene==="battle"&&this.battle&&this.battle.update(t),this.scene==="battle"&&this.battle){const n=this.battle.world,i=this.renderer.comic.uniforms;i.uStop.value+=((n.stop?1:0)-i.uStop.value)*Math.min(1,t*10),i.uRipple.value=n.ripple,i.uErase.value+=((n.erase?1:0)-i.uErase.value)*Math.min(1,t*6)}else{this.scene==="preview"&&this.preview.update(t),this.input.endFrame();const n=this.renderer.comic.uniforms;n.uStop.value=0,n.uRipple.value=-1,n.uErase.value=0}this.renderer.render(e/1e3)});this.ui=t,this.fxLayer=document.createElement("div"),this.fxLayer.className="fx-layer",t.appendChild(this.fxLayer),this.input=new Hv(e),this.renderer=new zv(e,this.idleScene,this.idleCam),this.renderer.setQuality(this.save.settings.quality),Qe.setVolume(this.save.settings.sfx),this.hud=new Yv(t,this.input),this.hud.onPause=()=>this.pause(),this.preview=new Gx(this.fxLayer),this.screens=new Kx(this),this.idleScene.background=new Me(1118481),addEventListener("pointerdown",()=>Qe.unlock(),{once:!1}),addEventListener("keydown",()=>Qe.unlock()),addEventListener("keydown",n=>{n.code==="Escape"&&this.battle&&(n.preventDefault(),this.pause())}),this.screens.title(),requestAnimationFrame(this.loop)}persist(){Fu(this.save)}showPreview(e,t){const n=hs(this.save,e.id).lv;this.preview.show(e,t,n),this.renderer.setScene(this.preview.scene,this.preview.camera),this.scene="preview"}showIdle(){this.renderer.setScene(this.idleScene,this.idleCam),this.scene="menu"}startBattle(e,t){this.endBattle(),this.screens.clear(),this.input.clear();const n=new ay(e,this.input,this.hud,this.fxLayer,i=>t(i));this.battle=n,this.renderer.setScene(n.scene,n.camera),this.renderer.setQuality(this.save.settings.quality),n.fx.quality={low:.4,medium:.7,high:1,ultra:1}[this.save.settings.quality],this.scene="battle"}endBattle(){this.battle&&(this.battle.dispose(),this.battle=null,this.hud.clear(),document.pointerLockElement&&document.exitPointerLock())}pause(){const e=this.battle;!e||e.done||(e.paused=!e.paused,document.pointerLockElement&&document.exitPointerLock(),e.paused?this.screens.pause():this.screens.clear())}retire(){const e=this.battle;e&&(e.paused=!1,e.done=!0,e.onEnd(e.result(!0)))}settle(e,t){const n=$x(t),i=jx(this.save,e,t.retired?0:n.exp);return this.save.stats.battles++,this.save.stats.maxCombo=Math.max(this.save.stats.maxCombo,t.maxCombo),this.persist(),{rank:t.retired?"-":n.rank,lv:i}}campaign(e,t,n){const i=Tn[n],r={mode:"campaign",stage:i,hero:e,heroLv:hs(this.save,e.id).lv,costume:t,waves:[...i.waves.map(o=>o.filter(([,a])=>a>0).map(([a,l])=>({id:a,count:l}))),[{id:i.boss,count:1}]],boss:i.boss,difficulty:.85+n*.07};this.startBattle(r,o=>{const a=this.settle(e,o);o.won&&(this.save.campaign.cleared=Math.max(this.save.campaign.cleared,n+1),this.save.bossesCleared.includes(i.boss)||this.save.bossesCleared.push(i.boss),this.persist());const l=o.won&&n<Tn.length-1?()=>this.campaign(e,t,n+1):null;this.endBattle(),this.showIdle(),this.screens.result(e,o,a,{title:o.won?`${i.part} CLEAR`:"RETIRE",next:l,nextLabel:"다음 챕터",autoNext:!!l,retry:()=>this.campaign(e,t,n),back:()=>this.screens.menu(),ending:o.won&&n===Tn.length-1})})}freeBattle(){var i;const e=this.free,n={mode:"free",stage:Tn.find(r=>r.id===e.stage)??Tn[0],hero:e.hero,heroLv:hs(this.save,e.hero.id).lv,costume:e.costume,waves:[[{id:e.opp,count:Math.max(1,Math.min(3,e.count))}]],difficulty:e.diff,label:`${(i=us(e.opp))==null?void 0:i.name} ×${e.count}`};this.startBattle(n,r=>{const o=this.settle(e.hero,r);this.endBattle(),this.showIdle(),this.screens.result(e.hero,r,o,{title:r.won?"VICTORY":"DEFEAT",retry:()=>this.freeBattle(),back:()=>this.screens.freeSetup(e.hero,e.costume)})})}bossRushStart(e,t){this.rush={hero:e,costume:t,i:0,carry:{hpRatio:1,ult:0,res:e.resource.start},total:[]},this.bossRushNext()}bossRushNext(){const e=this.rush,t=Rn[e.i],i={mode:"rush",stage:Tn.find(r=>r.chapter===t.chapter),hero:e.hero,heroLv:hs(this.save,e.hero.id).lv,costume:e.costume,waves:[[{id:t.id,count:1}]],boss:t.id,difficulty:.95+e.i*.05,carry:e.carry,label:`BOSS ${e.i+1} / ${Rn.length}`};this.startBattle(i,r=>{e.total.push(r),e.carry={hpRatio:r.hpRatio,ult:r.ult,res:r.res},this.endBattle(),this.showIdle(),r.won&&e.i<Rn.length-1?(e.i++,this.screens.rushPrep(e.hero,e.i,e.carry,()=>{e.carry.hpRatio=Math.min(1,e.carry.hpRatio+.25),this.bossRushNext()},()=>this.bossRushEnd())):this.bossRushEnd()})}bossRushEnd(){const e=this.rush,t=e.total.reduce((i,r)=>({...i,time:i.time+r.time,dealt:i.dealt+r.dealt,taken:i.taken+r.taken,maxCombo:Math.max(i.maxCombo,r.maxCombo),kills:i.kills+r.kills,parries:i.parries+r.parries,dodges:i.dodges+r.dodges,bosses:i.bosses+r.bosses}),{time:0,dealt:0,taken:0,maxCombo:0,kills:0,parries:0,dodges:0,bosses:0,won:!1,hpRatio:0,ult:0,res:0});t.won=e.total.length===Rn.length&&e.total.every(i=>i.won),t.won&&(!this.save.bossRushBest||t.time<this.save.bossRushBest)&&(this.save.bossRushBest=Math.round(t.time));const n=this.settle(e.hero,t);this.screens.result(e.hero,t,n,{title:t.won?"BOSS RUSH CLEAR":`BOSS RUSH ${t.bosses} / ${Rn.length}`,retry:()=>this.bossRushStart(e.hero,e.costume),back:()=>this.screens.menu()}),this.rush=null}heroes(){return dn}}const hy=new cy(document.getElementById("game"),document.getElementById("ui"));window.game=hy;"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(()=>{});
