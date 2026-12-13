import"./index-ClsMdkmx.js";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const rh="170",Ir={ROTATE:0,DOLLY:1,PAN:2},Sr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},z0=0,af=1,K0=2,Np=1,W0=2,En=3,gi=0,hA=1,bn=2,In=0,ci=1,mi=2,of=3,lf=4,X0=5,Ri=100,Y0=101,J0=102,Z0=103,q0=104,j0=200,$0=201,tB=202,eB=203,bc=204,Fc=205,AB=206,nB=207,iB=208,rB=209,sB=210,aB=211,oB=212,lB=213,cB=214,Tc=0,Qc=1,Ic=2,Nr=3,Rc=4,Lc=5,Dc=6,Pc=7,Gp=0,uB=1,hB=2,ui=0,kp=1,Vp=2,zp=3,sh=4,fB=5,Kp=6,Wp=7,Xp=300,Gr=301,kr=302,Hc=303,Oc=304,Yo=306,zs=1e3,Pi=1001,Nc=1002,$A=1003,dB=1004,pa=1005,FA=1006,pl=1007,ni=1008,Pn=1009,Yp=1010,Jp=1011,Ks=1012,ah=1013,Wi=1014,Tn=1015,Rn=1016,oh=1017,lh=1018,Vr=1020,Zp=35902,qp=1021,jp=1022,jA=1023,$p=1024,tg=1025,Rr=1026,zr=1027,eg=1028,ch=1029,Ag=1030,uh=1031,hh=1033,fo=33776,po=33777,go=33778,mo=33779,Gc=35840,kc=35841,Vc=35842,zc=35843,Kc=36196,Wc=37492,Xc=37496,Yc=37808,Jc=37809,Zc=37810,qc=37811,jc=37812,$c=37813,tu=37814,eu=37815,Au=37816,nu=37817,iu=37818,ru=37819,su=37820,au=37821,Bo=36492,ou=36494,lu=36495,ng=36283,cu=36284,uu=36285,hu=36286,pB=3200,gB=3201,ig=0,mB=1,ei="",tA="srgb",ts="srgb-linear",Jo="linear",ie="srgb",Ar=7680,cf=519,BB=512,_B=513,vB=514,rg=515,wB=516,CB=517,xB=518,yB=519,uf=35044,sg=35048,hf="300 es",Qn=2e3,So=2001;class qi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const A=this._listeners;A[t]===void 0&&(A[t]=[]),A[t].indexOf(e)===-1&&A[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const A=this._listeners;return A[t]!==void 0&&A[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const A=this._listeners[t.type];if(A!==void 0){t.target=this;const i=A.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,t);t.target=null}}}const Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ff=1234567;const Ts=Math.PI/180,Ws=180/Math.PI;function ji(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,A=Math.random()*4294967295|0;return(Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[A&255]+Ze[A>>8&255]+Ze[A>>16&255]+Ze[A>>24&255]).toLowerCase()}function Pe(n,t,e){return Math.max(t,Math.min(e,n))}function fh(n,t){return(n%t+t)%t}function EB(n,t,e,A,i){return A+(n-t)*(i-A)/(e-t)}function MB(n,t,e){return n!==t?(e-n)/(t-n):0}function Qs(n,t,e){return(1-e)*n+e*t}function SB(n,t,e,A){return Qs(n,t,1-Math.exp(-e*A))}function UB(n,t=1){return t-Math.abs(fh(n,t*2)-t)}function bB(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function FB(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function TB(n,t){return n+Math.floor(Math.random()*(t-n+1))}function QB(n,t){return n+Math.random()*(t-n)}function IB(n){return n*(.5-Math.random())}function RB(n){n!==void 0&&(ff=n);let t=ff+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function LB(n){return n*Ts}function DB(n){return n*Ws}function PB(n){return(n&n-1)===0&&n!==0}function HB(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function OB(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function NB(n,t,e,A,i){const r=Math.cos,s=Math.sin,a=r(e/2),o=s(e/2),l=r((t+A)/2),c=s((t+A)/2),u=r((t-A)/2),h=s((t-A)/2),f=r((A-t)/2),d=s((A-t)/2);switch(i){case"XYX":n.set(a*c,o*u,o*h,a*l);break;case"YZY":n.set(o*h,a*c,o*u,a*l);break;case"ZXZ":n.set(o*u,o*h,a*c,a*l);break;case"XZX":n.set(a*c,o*d,o*f,a*l);break;case"YXY":n.set(o*f,a*c,o*d,a*l);break;case"ZYZ":n.set(o*d,o*f,a*c,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function yr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function sA(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ai={DEG2RAD:Ts,RAD2DEG:Ws,generateUUID:ji,clamp:Pe,euclideanModulo:fh,mapLinear:EB,inverseLerp:MB,lerp:Qs,damp:SB,pingpong:UB,smoothstep:bB,smootherstep:FB,randInt:TB,randFloat:QB,randFloatSpread:IB,seededRandom:RB,degToRad:LB,radToDeg:DB,isPowerOfTwo:PB,ceilPowerOfTwo:HB,floorPowerOfTwo:OB,setQuaternionFromProperEuler:NB,normalize:sA,denormalize:yr};class ht{constructor(t=0,e=0){ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,A=this.y,i=t.elements;return this.x=i[0]*e+i[3]*A+i[6],this.y=i[1]*e+i[4]*A+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const A=this.length();return this.divideScalar(A||1).multiplyScalar(Math.max(t,Math.min(e,A)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const A=this.dot(t)/e;return Math.acos(Pe(A,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,A=this.y-t.y;return e*e+A*A}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,A){return this.x=t.x+(e.x-t.x)*A,this.y=t.y+(e.y-t.y)*A,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const A=Math.cos(e),i=Math.sin(e),r=this.x-t.x,s=this.y-t.y;return this.x=r*A-s*i+t.x,this.y=r*i+s*A+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vt{constructor(t,e,A,i,r,s,a,o,l){Vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,A,i,r,s,a,o,l)}set(t,e,A,i,r,s,a,o,l){const c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=r,c[5]=o,c[6]=A,c[7]=s,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,A=t.elements;return e[0]=A[0],e[1]=A[1],e[2]=A[2],e[3]=A[3],e[4]=A[4],e[5]=A[5],e[6]=A[6],e[7]=A[7],e[8]=A[8],this}extractBasis(t,e,A){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),A.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const A=t.elements,i=e.elements,r=this.elements,s=A[0],a=A[3],o=A[6],l=A[1],c=A[4],u=A[7],h=A[2],f=A[5],d=A[8],m=i[0],g=i[3],p=i[6],_=i[1],C=i[4],B=i[7],S=i[2],x=i[5],E=i[8];return r[0]=s*m+a*_+o*S,r[3]=s*g+a*C+o*x,r[6]=s*p+a*B+o*E,r[1]=l*m+c*_+u*S,r[4]=l*g+c*C+u*x,r[7]=l*p+c*B+u*E,r[2]=h*m+f*_+d*S,r[5]=h*g+f*C+d*x,r[8]=h*p+f*B+d*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],A=t[1],i=t[2],r=t[3],s=t[4],a=t[5],o=t[6],l=t[7],c=t[8];return e*s*c-e*a*l-A*r*c+A*a*o+i*r*l-i*s*o}invert(){const t=this.elements,e=t[0],A=t[1],i=t[2],r=t[3],s=t[4],a=t[5],o=t[6],l=t[7],c=t[8],u=c*s-a*l,h=a*o-c*r,f=l*r-s*o,d=e*u+A*h+i*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/d;return t[0]=u*m,t[1]=(i*l-c*A)*m,t[2]=(a*A-i*s)*m,t[3]=h*m,t[4]=(c*e-i*o)*m,t[5]=(i*r-a*e)*m,t[6]=f*m,t[7]=(A*o-l*e)*m,t[8]=(s*e-A*r)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,A,i,r,s,a){const o=Math.cos(r),l=Math.sin(r);return this.set(A*o,A*l,-A*(o*s+l*a)+s+t,-i*l,i*o,-i*(-l*s+o*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(gl.makeScale(t,e)),this}rotate(t){return this.premultiply(gl.makeRotation(-t)),this}translate(t,e){return this.premultiply(gl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),A=Math.sin(t);return this.set(e,-A,0,A,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,A=t.elements;for(let i=0;i<9;i++)if(e[i]!==A[i])return!1;return!0}fromArray(t,e=0){for(let A=0;A<9;A++)this.elements[A]=t[A+e];return this}toArray(t=[],e=0){const A=this.elements;return t[e]=A[0],t[e+1]=A[1],t[e+2]=A[2],t[e+3]=A[3],t[e+4]=A[4],t[e+5]=A[5],t[e+6]=A[6],t[e+7]=A[7],t[e+8]=A[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const gl=new Vt;function ag(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Uo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function GB(){const n=Uo("canvas");return n.style.display="block",n}const df={};function _s(n){n in df||(df[n]=!0,console.warn(n))}function kB(n,t,e){return new Promise(function(A,i){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:A()}}setTimeout(r,e)})}function VB(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function zB(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const jt={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ie&&(n.r=Ln(n.r),n.g=Ln(n.g),n.b=Ln(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ie&&(n.r=Lr(n.r),n.g=Lr(n.g),n.b=Lr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ei?Jo:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Ln(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Lr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const pf=[.64,.33,.3,.6,.15,.06],gf=[.2126,.7152,.0722],mf=[.3127,.329],Bf=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_f=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);jt.define({[ts]:{primaries:pf,whitePoint:mf,transfer:Jo,toXYZ:Bf,fromXYZ:_f,luminanceCoefficients:gf,workingColorSpaceConfig:{unpackColorSpace:tA},outputColorSpaceConfig:{drawingBufferColorSpace:tA}},[tA]:{primaries:pf,whitePoint:mf,transfer:ie,toXYZ:Bf,fromXYZ:_f,luminanceCoefficients:gf,outputColorSpaceConfig:{drawingBufferColorSpace:tA}}});let nr;class KB{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{nr===void 0&&(nr=Uo("canvas")),nr.width=t.width,nr.height=t.height;const A=nr.getContext("2d");t instanceof ImageData?A.putImageData(t,0,0):A.drawImage(t,0,0,t.width,t.height),e=nr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Uo("canvas");e.width=t.width,e.height=t.height;const A=e.getContext("2d");A.drawImage(t,0,0,t.width,t.height);const i=A.getImageData(0,0,t.width,t.height),r=i.data;for(let s=0;s<r.length;s++)r[s]=Ln(r[s]/255)*255;return A.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let A=0;A<e.length;A++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[A]=Math.floor(Ln(e[A]/255)*255):e[A]=Ln(e[A]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let WB=0;class og{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:WB++}),this.uuid=ji(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const A={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let s=0,a=i.length;s<a;s++)i[s].isDataTexture?r.push(ml(i[s].image)):r.push(ml(i[s]))}else r=ml(i);A.url=r}return e||(t.images[this.uuid]=A),A}}function ml(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?KB.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let XB=0;class fA extends qi{constructor(t=fA.DEFAULT_IMAGE,e=fA.DEFAULT_MAPPING,A=Pi,i=Pi,r=FA,s=ni,a=jA,o=Pn,l=fA.DEFAULT_ANISOTROPY,c=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:XB++}),this.uuid=ji(),this.name="",this.source=new og(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=A,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const A={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(A.userData=this.userData),e||(t.textures[this.uuid]=A),A}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zs:t.x=t.x-Math.floor(t.x);break;case Pi:t.x=t.x<0?0:1;break;case Nc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zs:t.y=t.y-Math.floor(t.y);break;case Pi:t.y=t.y<0?0:1;break;case Nc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}fA.DEFAULT_IMAGE=null;fA.DEFAULT_MAPPING=Xp;fA.DEFAULT_ANISOTROPY=1;class oe{constructor(t=0,e=0,A=0,i=1){oe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=A,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,A,i){return this.x=t,this.y=e,this.z=A,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,A=this.y,i=this.z,r=this.w,s=t.elements;return this.x=s[0]*e+s[4]*A+s[8]*i+s[12]*r,this.y=s[1]*e+s[5]*A+s[9]*i+s[13]*r,this.z=s[2]*e+s[6]*A+s[10]*i+s[14]*r,this.w=s[3]*e+s[7]*A+s[11]*i+s[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,A,i,r;const o=t.elements,l=o[0],c=o[4],u=o[8],h=o[1],f=o[5],d=o[9],m=o[2],g=o[6],p=o[10];if(Math.abs(c-h)<.01&&Math.abs(u-m)<.01&&Math.abs(d-g)<.01){if(Math.abs(c+h)<.1&&Math.abs(u+m)<.1&&Math.abs(d+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const C=(l+1)/2,B=(f+1)/2,S=(p+1)/2,x=(c+h)/4,E=(u+m)/4,M=(d+g)/4;return C>B&&C>S?C<.01?(A=0,i=.707106781,r=.707106781):(A=Math.sqrt(C),i=x/A,r=E/A):B>S?B<.01?(A=.707106781,i=0,r=.707106781):(i=Math.sqrt(B),A=x/i,r=M/i):S<.01?(A=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),A=E/r,i=M/r),this.set(A,i,r,e),this}let _=Math.sqrt((g-d)*(g-d)+(u-m)*(u-m)+(h-c)*(h-c));return Math.abs(_)<.001&&(_=1),this.x=(g-d)/_,this.y=(u-m)/_,this.z=(h-c)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const A=this.length();return this.divideScalar(A||1).multiplyScalar(Math.max(t,Math.min(e,A)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,A){return this.x=t.x+(e.x-t.x)*A,this.y=t.y+(e.y-t.y)*A,this.z=t.z+(e.z-t.z)*A,this.w=t.w+(e.w-t.w)*A,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class YB extends qi{constructor(t=1,e=1,A={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);const i={width:t,height:e,depth:1};A=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:FA,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},A);const r=new fA(i,A.mapping,A.wrapS,A.wrapT,A.magFilter,A.minFilter,A.format,A.type,A.anisotropy,A.colorSpace);r.flipY=!1,r.generateMipmaps=A.generateMipmaps,r.internalFormat=A.internalFormat,this.textures=[];const s=A.count;for(let a=0;a<s;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,this.depthTexture=A.depthTexture,this.samples=A.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,A=1){if(this.width!==t||this.height!==e||this.depth!==A){this.width=t,this.height=e,this.depth=A;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=A;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let A=0,i=t.textures.length;A<i;A++)this.textures[A]=t.textures[A].clone(),this.textures[A].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new og(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class tn extends YB{constructor(t=1,e=1,A={}){super(t,e,A),this.isWebGLRenderTarget=!0}}class lg extends fA{constructor(t=null,e=1,A=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:A,depth:i},this.magFilter=$A,this.minFilter=$A,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class JB extends fA{constructor(t=null,e=1,A=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:A,depth:i},this.magFilter=$A,this.minFilter=$A,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xi{constructor(t=0,e=0,A=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=A,this._w=i}static slerpFlat(t,e,A,i,r,s,a){let o=A[i+0],l=A[i+1],c=A[i+2],u=A[i+3];const h=r[s+0],f=r[s+1],d=r[s+2],m=r[s+3];if(a===0){t[e+0]=o,t[e+1]=l,t[e+2]=c,t[e+3]=u;return}if(a===1){t[e+0]=h,t[e+1]=f,t[e+2]=d,t[e+3]=m;return}if(u!==m||o!==h||l!==f||c!==d){let g=1-a;const p=o*h+l*f+c*d+u*m,_=p>=0?1:-1,C=1-p*p;if(C>Number.EPSILON){const S=Math.sqrt(C),x=Math.atan2(S,p*_);g=Math.sin(g*x)/S,a=Math.sin(a*x)/S}const B=a*_;if(o=o*g+h*B,l=l*g+f*B,c=c*g+d*B,u=u*g+m*B,g===1-a){const S=1/Math.sqrt(o*o+l*l+c*c+u*u);o*=S,l*=S,c*=S,u*=S}}t[e]=o,t[e+1]=l,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,A,i,r,s){const a=A[i],o=A[i+1],l=A[i+2],c=A[i+3],u=r[s],h=r[s+1],f=r[s+2],d=r[s+3];return t[e]=a*d+c*u+o*f-l*h,t[e+1]=o*d+c*h+l*u-a*f,t[e+2]=l*d+c*f+a*h-o*u,t[e+3]=c*d-a*u-o*h-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,A,i){return this._x=t,this._y=e,this._z=A,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const A=t._x,i=t._y,r=t._z,s=t._order,a=Math.cos,o=Math.sin,l=a(A/2),c=a(i/2),u=a(r/2),h=o(A/2),f=o(i/2),d=o(r/2);switch(s){case"XYZ":this._x=h*c*u+l*f*d,this._y=l*f*u-h*c*d,this._z=l*c*d+h*f*u,this._w=l*c*u-h*f*d;break;case"YXZ":this._x=h*c*u+l*f*d,this._y=l*f*u-h*c*d,this._z=l*c*d-h*f*u,this._w=l*c*u+h*f*d;break;case"ZXY":this._x=h*c*u-l*f*d,this._y=l*f*u+h*c*d,this._z=l*c*d+h*f*u,this._w=l*c*u-h*f*d;break;case"ZYX":this._x=h*c*u-l*f*d,this._y=l*f*u+h*c*d,this._z=l*c*d-h*f*u,this._w=l*c*u+h*f*d;break;case"YZX":this._x=h*c*u+l*f*d,this._y=l*f*u+h*c*d,this._z=l*c*d-h*f*u,this._w=l*c*u-h*f*d;break;case"XZY":this._x=h*c*u-l*f*d,this._y=l*f*u-h*c*d,this._z=l*c*d+h*f*u,this._w=l*c*u+h*f*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const A=e/2,i=Math.sin(A);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(A),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,A=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10],h=A+a+u;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(c-o)*f,this._y=(r-l)*f,this._z=(s-i)*f}else if(A>a&&A>u){const f=2*Math.sqrt(1+A-a-u);this._w=(c-o)/f,this._x=.25*f,this._y=(i+s)/f,this._z=(r+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-A-u);this._w=(r-l)/f,this._x=(i+s)/f,this._y=.25*f,this._z=(o+c)/f}else{const f=2*Math.sqrt(1+u-A-a);this._w=(s-i)/f,this._x=(r+l)/f,this._y=(o+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let A=t.dot(e)+1;return A<Number.EPSILON?(A=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=A):(this._x=0,this._y=-t.z,this._z=t.y,this._w=A)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=A),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){const A=this.angleTo(t);if(A===0)return this;const i=Math.min(1,e/A);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const A=t._x,i=t._y,r=t._z,s=t._w,a=e._x,o=e._y,l=e._z,c=e._w;return this._x=A*c+s*a+i*l-r*o,this._y=i*c+s*o+r*a-A*l,this._z=r*c+s*l+A*o-i*a,this._w=s*c-A*a-i*o-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const A=this._x,i=this._y,r=this._z,s=this._w;let a=s*t._w+A*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=s,this._x=A,this._y=i,this._z=r,this;const o=1-a*a;if(o<=Number.EPSILON){const f=1-e;return this._w=f*s+e*this._w,this._x=f*A+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(o),c=Math.atan2(l,a),u=Math.sin((1-e)*c)/l,h=Math.sin(e*c)/l;return this._w=s*u+this._w*h,this._x=A*u+this._x*h,this._y=i*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,A){return this.copy(t).slerp(e,A)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),A=Math.random(),i=Math.sqrt(1-A),r=Math.sqrt(A);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,A=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=A}set(t,e,A){return A===void 0&&(A=this.z),this.x=t,this.y=e,this.z=A,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vf.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,A=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*A+r[6]*i,this.y=r[1]*e+r[4]*A+r[7]*i,this.z=r[2]*e+r[5]*A+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,A=this.y,i=this.z,r=t.elements,s=1/(r[3]*e+r[7]*A+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*A+r[8]*i+r[12])*s,this.y=(r[1]*e+r[5]*A+r[9]*i+r[13])*s,this.z=(r[2]*e+r[6]*A+r[10]*i+r[14])*s,this}applyQuaternion(t){const e=this.x,A=this.y,i=this.z,r=t.x,s=t.y,a=t.z,o=t.w,l=2*(s*i-a*A),c=2*(a*e-r*i),u=2*(r*A-s*e);return this.x=e+o*l+s*u-a*c,this.y=A+o*c+a*l-r*u,this.z=i+o*u+r*c-s*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,A=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*A+r[8]*i,this.y=r[1]*e+r[5]*A+r[9]*i,this.z=r[2]*e+r[6]*A+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const A=this.length();return this.divideScalar(A||1).multiplyScalar(Math.max(t,Math.min(e,A)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,A){return this.x=t.x+(e.x-t.x)*A,this.y=t.y+(e.y-t.y)*A,this.z=t.z+(e.z-t.z)*A,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const A=t.x,i=t.y,r=t.z,s=e.x,a=e.y,o=e.z;return this.x=i*o-r*a,this.y=r*s-A*o,this.z=A*a-i*s,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const A=t.dot(this)/e;return this.copy(t).multiplyScalar(A)}projectOnPlane(t){return Bl.copy(this).projectOnVector(t),this.sub(Bl)}reflect(t){return this.sub(Bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const A=this.dot(t)/e;return Math.acos(Pe(A,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,A=this.y-t.y,i=this.z-t.z;return e*e+A*A+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,A){const i=Math.sin(e)*t;return this.x=i*Math.sin(A),this.y=Math.cos(e)*t,this.z=i*Math.cos(A),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,A){return this.x=t*Math.sin(e),this.y=A,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),A=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=A,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,A=Math.sqrt(1-e*e);return this.x=A*Math.cos(t),this.y=e,this.z=A*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Bl=new I,vf=new Xi;class oa{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,A=t.length;e<A;e+=3)this.expandByPoint(XA.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,A=t.count;e<A;e++)this.expandByPoint(XA.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,A=t.length;e<A;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const A=XA.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(A),this.max.copy(t).add(A),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const A=t.geometry;if(A!==void 0){const r=A.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let s=0,a=r.count;s<a;s++)t.isMesh===!0?t.getVertexPosition(s,XA):XA.fromBufferAttribute(r,s),XA.applyMatrix4(t.matrixWorld),this.expandByPoint(XA);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ga.copy(t.boundingBox)):(A.boundingBox===null&&A.computeBoundingBox(),ga.copy(A.boundingBox)),ga.applyMatrix4(t.matrixWorld),this.union(ga)}const i=t.children;for(let r=0,s=i.length;r<s;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,XA),XA.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,A;return t.normal.x>0?(e=t.normal.x*this.min.x,A=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,A=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,A+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,A+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,A+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,A+=t.normal.z*this.min.z),e<=-t.constant&&A>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(os),ma.subVectors(this.max,os),ir.subVectors(t.a,os),rr.subVectors(t.b,os),sr.subVectors(t.c,os),Vn.subVectors(rr,ir),zn.subVectors(sr,rr),xi.subVectors(ir,sr);let e=[0,-Vn.z,Vn.y,0,-zn.z,zn.y,0,-xi.z,xi.y,Vn.z,0,-Vn.x,zn.z,0,-zn.x,xi.z,0,-xi.x,-Vn.y,Vn.x,0,-zn.y,zn.x,0,-xi.y,xi.x,0];return!_l(e,ir,rr,sr,ma)||(e=[1,0,0,0,1,0,0,0,1],!_l(e,ir,rr,sr,ma))?!1:(Ba.crossVectors(Vn,zn),e=[Ba.x,Ba.y,Ba.z],_l(e,ir,rr,sr,ma))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,XA).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(XA).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Bn=[new I,new I,new I,new I,new I,new I,new I,new I],XA=new I,ga=new oa,ir=new I,rr=new I,sr=new I,Vn=new I,zn=new I,xi=new I,os=new I,ma=new I,Ba=new I,yi=new I;function _l(n,t,e,A,i){for(let r=0,s=n.length-3;r<=s;r+=3){yi.fromArray(n,r);const a=i.x*Math.abs(yi.x)+i.y*Math.abs(yi.y)+i.z*Math.abs(yi.z),o=t.dot(yi),l=e.dot(yi),c=A.dot(yi);if(Math.max(-Math.max(o,l,c),Math.min(o,l,c))>a)return!1}return!0}const ZB=new oa,ls=new I,vl=new I;class Zo{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const A=this.center;e!==void 0?A.copy(e):ZB.setFromPoints(t).getCenter(A);let i=0;for(let r=0,s=t.length;r<s;r++)i=Math.max(i,A.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const A=this.center.distanceToSquared(t);return e.copy(t),A>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ls.subVectors(t,this.center);const e=ls.lengthSq();if(e>this.radius*this.radius){const A=Math.sqrt(e),i=(A-this.radius)*.5;this.center.addScaledVector(ls,i/A),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ls.copy(t.center).add(vl)),this.expandByPoint(ls.copy(t.center).sub(vl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _n=new I,wl=new I,_a=new I,Kn=new I,Cl=new I,va=new I,xl=new I;class qo{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const A=e.dot(this.direction);return A<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,A)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=_n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_n.copy(this.origin).addScaledVector(this.direction,e),_n.distanceToSquared(t))}distanceSqToSegment(t,e,A,i){wl.copy(t).add(e).multiplyScalar(.5),_a.copy(e).sub(t).normalize(),Kn.copy(this.origin).sub(wl);const r=t.distanceTo(e)*.5,s=-this.direction.dot(_a),a=Kn.dot(this.direction),o=-Kn.dot(_a),l=Kn.lengthSq(),c=Math.abs(1-s*s);let u,h,f,d;if(c>0)if(u=s*o-a,h=s*a-o,d=r*c,u>=0)if(h>=-d)if(h<=d){const m=1/c;u*=m,h*=m,f=u*(u+s*h+2*a)+h*(s*u+h+2*o)+l}else h=r,u=Math.max(0,-(s*h+a)),f=-u*u+h*(h+2*o)+l;else h=-r,u=Math.max(0,-(s*h+a)),f=-u*u+h*(h+2*o)+l;else h<=-d?(u=Math.max(0,-(-s*r+a)),h=u>0?-r:Math.min(Math.max(-r,-o),r),f=-u*u+h*(h+2*o)+l):h<=d?(u=0,h=Math.min(Math.max(-r,-o),r),f=h*(h+2*o)+l):(u=Math.max(0,-(s*r+a)),h=u>0?r:Math.min(Math.max(-r,-o),r),f=-u*u+h*(h+2*o)+l);else h=s>0?-r:r,u=Math.max(0,-(s*h+a)),f=-u*u+h*(h+2*o)+l;return A&&A.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(wl).addScaledVector(_a,h),f}intersectSphere(t,e){_n.subVectors(t.center,this.origin);const A=_n.dot(this.direction),i=_n.dot(_n)-A*A,r=t.radius*t.radius;if(i>r)return null;const s=Math.sqrt(r-i),a=A-s,o=A+s;return o<0?null:a<0?this.at(o,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const A=-(this.origin.dot(t.normal)+t.constant)/e;return A>=0?A:null}intersectPlane(t,e){const A=this.distanceToPlane(t);return A===null?null:this.at(A,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let A,i,r,s,a,o;const l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(A=(t.min.x-h.x)*l,i=(t.max.x-h.x)*l):(A=(t.max.x-h.x)*l,i=(t.min.x-h.x)*l),c>=0?(r=(t.min.y-h.y)*c,s=(t.max.y-h.y)*c):(r=(t.max.y-h.y)*c,s=(t.min.y-h.y)*c),A>s||r>i||((r>A||isNaN(A))&&(A=r),(s<i||isNaN(i))&&(i=s),u>=0?(a=(t.min.z-h.z)*u,o=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,o=(t.min.z-h.z)*u),A>o||a>i)||((a>A||A!==A)&&(A=a),(o<i||i!==i)&&(i=o),i<0)?null:this.at(A>=0?A:i,e)}intersectsBox(t){return this.intersectBox(t,_n)!==null}intersectTriangle(t,e,A,i,r){Cl.subVectors(e,t),va.subVectors(A,t),xl.crossVectors(Cl,va);let s=this.direction.dot(xl),a;if(s>0){if(i)return null;a=1}else if(s<0)a=-1,s=-s;else return null;Kn.subVectors(this.origin,t);const o=a*this.direction.dot(va.crossVectors(Kn,va));if(o<0)return null;const l=a*this.direction.dot(Cl.cross(Kn));if(l<0||o+l>s)return null;const c=-a*Kn.dot(xl);return c<0?null:this.at(c/s,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pe{constructor(t,e,A,i,r,s,a,o,l,c,u,h,f,d,m,g){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,A,i,r,s,a,o,l,c,u,h,f,d,m,g)}set(t,e,A,i,r,s,a,o,l,c,u,h,f,d,m,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=A,p[12]=i,p[1]=r,p[5]=s,p[9]=a,p[13]=o,p[2]=l,p[6]=c,p[10]=u,p[14]=h,p[3]=f,p[7]=d,p[11]=m,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,A=t.elements;return e[0]=A[0],e[1]=A[1],e[2]=A[2],e[3]=A[3],e[4]=A[4],e[5]=A[5],e[6]=A[6],e[7]=A[7],e[8]=A[8],e[9]=A[9],e[10]=A[10],e[11]=A[11],e[12]=A[12],e[13]=A[13],e[14]=A[14],e[15]=A[15],this}copyPosition(t){const e=this.elements,A=t.elements;return e[12]=A[12],e[13]=A[13],e[14]=A[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,A){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),A.setFromMatrixColumn(this,2),this}makeBasis(t,e,A){return this.set(t.x,e.x,A.x,0,t.y,e.y,A.y,0,t.z,e.z,A.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,A=t.elements,i=1/ar.setFromMatrixColumn(t,0).length(),r=1/ar.setFromMatrixColumn(t,1).length(),s=1/ar.setFromMatrixColumn(t,2).length();return e[0]=A[0]*i,e[1]=A[1]*i,e[2]=A[2]*i,e[3]=0,e[4]=A[4]*r,e[5]=A[5]*r,e[6]=A[6]*r,e[7]=0,e[8]=A[8]*s,e[9]=A[9]*s,e[10]=A[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,A=t.x,i=t.y,r=t.z,s=Math.cos(A),a=Math.sin(A),o=Math.cos(i),l=Math.sin(i),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const h=s*c,f=s*u,d=a*c,m=a*u;e[0]=o*c,e[4]=-o*u,e[8]=l,e[1]=f+d*l,e[5]=h-m*l,e[9]=-a*o,e[2]=m-h*l,e[6]=d+f*l,e[10]=s*o}else if(t.order==="YXZ"){const h=o*c,f=o*u,d=l*c,m=l*u;e[0]=h+m*a,e[4]=d*a-f,e[8]=s*l,e[1]=s*u,e[5]=s*c,e[9]=-a,e[2]=f*a-d,e[6]=m+h*a,e[10]=s*o}else if(t.order==="ZXY"){const h=o*c,f=o*u,d=l*c,m=l*u;e[0]=h-m*a,e[4]=-s*u,e[8]=d+f*a,e[1]=f+d*a,e[5]=s*c,e[9]=m-h*a,e[2]=-s*l,e[6]=a,e[10]=s*o}else if(t.order==="ZYX"){const h=s*c,f=s*u,d=a*c,m=a*u;e[0]=o*c,e[4]=d*l-f,e[8]=h*l+m,e[1]=o*u,e[5]=m*l+h,e[9]=f*l-d,e[2]=-l,e[6]=a*o,e[10]=s*o}else if(t.order==="YZX"){const h=s*o,f=s*l,d=a*o,m=a*l;e[0]=o*c,e[4]=m-h*u,e[8]=d*u+f,e[1]=u,e[5]=s*c,e[9]=-a*c,e[2]=-l*c,e[6]=f*u+d,e[10]=h-m*u}else if(t.order==="XZY"){const h=s*o,f=s*l,d=a*o,m=a*l;e[0]=o*c,e[4]=-u,e[8]=l*c,e[1]=h*u+m,e[5]=s*c,e[9]=f*u-d,e[2]=d*u-f,e[6]=a*c,e[10]=m*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qB,t,jB)}lookAt(t,e,A){const i=this.elements;return yA.subVectors(t,e),yA.lengthSq()===0&&(yA.z=1),yA.normalize(),Wn.crossVectors(A,yA),Wn.lengthSq()===0&&(Math.abs(A.z)===1?yA.x+=1e-4:yA.z+=1e-4,yA.normalize(),Wn.crossVectors(A,yA)),Wn.normalize(),wa.crossVectors(yA,Wn),i[0]=Wn.x,i[4]=wa.x,i[8]=yA.x,i[1]=Wn.y,i[5]=wa.y,i[9]=yA.y,i[2]=Wn.z,i[6]=wa.z,i[10]=yA.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const A=t.elements,i=e.elements,r=this.elements,s=A[0],a=A[4],o=A[8],l=A[12],c=A[1],u=A[5],h=A[9],f=A[13],d=A[2],m=A[6],g=A[10],p=A[14],_=A[3],C=A[7],B=A[11],S=A[15],x=i[0],E=i[4],M=i[8],v=i[12],w=i[1],b=i[5],L=i[9],Q=i[13],R=i[2],k=i[6],D=i[10],P=i[14],H=i[3],V=i[7],Z=i[11],it=i[15];return r[0]=s*x+a*w+o*R+l*H,r[4]=s*E+a*b+o*k+l*V,r[8]=s*M+a*L+o*D+l*Z,r[12]=s*v+a*Q+o*P+l*it,r[1]=c*x+u*w+h*R+f*H,r[5]=c*E+u*b+h*k+f*V,r[9]=c*M+u*L+h*D+f*Z,r[13]=c*v+u*Q+h*P+f*it,r[2]=d*x+m*w+g*R+p*H,r[6]=d*E+m*b+g*k+p*V,r[10]=d*M+m*L+g*D+p*Z,r[14]=d*v+m*Q+g*P+p*it,r[3]=_*x+C*w+B*R+S*H,r[7]=_*E+C*b+B*k+S*V,r[11]=_*M+C*L+B*D+S*Z,r[15]=_*v+C*Q+B*P+S*it,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],A=t[4],i=t[8],r=t[12],s=t[1],a=t[5],o=t[9],l=t[13],c=t[2],u=t[6],h=t[10],f=t[14],d=t[3],m=t[7],g=t[11],p=t[15];return d*(+r*o*u-i*l*u-r*a*h+A*l*h+i*a*f-A*o*f)+m*(+e*o*f-e*l*h+r*s*h-i*s*f+i*l*c-r*o*c)+g*(+e*l*u-e*a*f-r*s*u+A*s*f+r*a*c-A*l*c)+p*(-i*a*c-e*o*u+e*a*h+i*s*u-A*s*h+A*o*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,A){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=A),this}invert(){const t=this.elements,e=t[0],A=t[1],i=t[2],r=t[3],s=t[4],a=t[5],o=t[6],l=t[7],c=t[8],u=t[9],h=t[10],f=t[11],d=t[12],m=t[13],g=t[14],p=t[15],_=u*g*l-m*h*l+m*o*f-a*g*f-u*o*p+a*h*p,C=d*h*l-c*g*l-d*o*f+s*g*f+c*o*p-s*h*p,B=c*m*l-d*u*l+d*a*f-s*m*f-c*a*p+s*u*p,S=d*u*o-c*m*o-d*a*h+s*m*h+c*a*g-s*u*g,x=e*_+A*C+i*B+r*S;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/x;return t[0]=_*E,t[1]=(m*h*r-u*g*r-m*i*f+A*g*f+u*i*p-A*h*p)*E,t[2]=(a*g*r-m*o*r+m*i*l-A*g*l-a*i*p+A*o*p)*E,t[3]=(u*o*r-a*h*r-u*i*l+A*h*l+a*i*f-A*o*f)*E,t[4]=C*E,t[5]=(c*g*r-d*h*r+d*i*f-e*g*f-c*i*p+e*h*p)*E,t[6]=(d*o*r-s*g*r-d*i*l+e*g*l+s*i*p-e*o*p)*E,t[7]=(s*h*r-c*o*r+c*i*l-e*h*l-s*i*f+e*o*f)*E,t[8]=B*E,t[9]=(d*u*r-c*m*r-d*A*f+e*m*f+c*A*p-e*u*p)*E,t[10]=(s*m*r-d*a*r+d*A*l-e*m*l-s*A*p+e*a*p)*E,t[11]=(c*a*r-s*u*r-c*A*l+e*u*l+s*A*f-e*a*f)*E,t[12]=S*E,t[13]=(c*m*i-d*u*i+d*A*h-e*m*h-c*A*g+e*u*g)*E,t[14]=(d*a*i-s*m*i-d*A*o+e*m*o+s*A*g-e*a*g)*E,t[15]=(s*u*i-c*a*i+c*A*o-e*u*o-s*A*h+e*a*h)*E,this}scale(t){const e=this.elements,A=t.x,i=t.y,r=t.z;return e[0]*=A,e[4]*=i,e[8]*=r,e[1]*=A,e[5]*=i,e[9]*=r,e[2]*=A,e[6]*=i,e[10]*=r,e[3]*=A,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],A=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,A,i))}makeTranslation(t,e,A){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,A,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),A=Math.sin(t);return this.set(1,0,0,0,0,e,-A,0,0,A,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),A=Math.sin(t);return this.set(e,0,A,0,0,1,0,0,-A,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),A=Math.sin(t);return this.set(e,-A,0,0,A,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const A=Math.cos(e),i=Math.sin(e),r=1-A,s=t.x,a=t.y,o=t.z,l=r*s,c=r*a;return this.set(l*s+A,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+A,c*o-i*s,0,l*o-i*a,c*o+i*s,r*o*o+A,0,0,0,0,1),this}makeScale(t,e,A){return this.set(t,0,0,0,0,e,0,0,0,0,A,0,0,0,0,1),this}makeShear(t,e,A,i,r,s){return this.set(1,A,r,0,t,1,s,0,e,i,1,0,0,0,0,1),this}compose(t,e,A){const i=this.elements,r=e._x,s=e._y,a=e._z,o=e._w,l=r+r,c=s+s,u=a+a,h=r*l,f=r*c,d=r*u,m=s*c,g=s*u,p=a*u,_=o*l,C=o*c,B=o*u,S=A.x,x=A.y,E=A.z;return i[0]=(1-(m+p))*S,i[1]=(f+B)*S,i[2]=(d-C)*S,i[3]=0,i[4]=(f-B)*x,i[5]=(1-(h+p))*x,i[6]=(g+_)*x,i[7]=0,i[8]=(d+C)*E,i[9]=(g-_)*E,i[10]=(1-(h+m))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,A){const i=this.elements;let r=ar.set(i[0],i[1],i[2]).length();const s=ar.set(i[4],i[5],i[6]).length(),a=ar.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],YA.copy(this);const l=1/r,c=1/s,u=1/a;return YA.elements[0]*=l,YA.elements[1]*=l,YA.elements[2]*=l,YA.elements[4]*=c,YA.elements[5]*=c,YA.elements[6]*=c,YA.elements[8]*=u,YA.elements[9]*=u,YA.elements[10]*=u,e.setFromRotationMatrix(YA),A.x=r,A.y=s,A.z=a,this}makePerspective(t,e,A,i,r,s,a=Qn){const o=this.elements,l=2*r/(e-t),c=2*r/(A-i),u=(e+t)/(e-t),h=(A+i)/(A-i);let f,d;if(a===Qn)f=-(s+r)/(s-r),d=-2*s*r/(s-r);else if(a===So)f=-s/(s-r),d=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return o[0]=l,o[4]=0,o[8]=u,o[12]=0,o[1]=0,o[5]=c,o[9]=h,o[13]=0,o[2]=0,o[6]=0,o[10]=f,o[14]=d,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,A,i,r,s,a=Qn){const o=this.elements,l=1/(e-t),c=1/(A-i),u=1/(s-r),h=(e+t)*l,f=(A+i)*c;let d,m;if(a===Qn)d=(s+r)*u,m=-2*u;else if(a===So)d=r*u,m=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return o[0]=2*l,o[4]=0,o[8]=0,o[12]=-h,o[1]=0,o[5]=2*c,o[9]=0,o[13]=-f,o[2]=0,o[6]=0,o[10]=m,o[14]=-d,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){const e=this.elements,A=t.elements;for(let i=0;i<16;i++)if(e[i]!==A[i])return!1;return!0}fromArray(t,e=0){for(let A=0;A<16;A++)this.elements[A]=t[A+e];return this}toArray(t=[],e=0){const A=this.elements;return t[e]=A[0],t[e+1]=A[1],t[e+2]=A[2],t[e+3]=A[3],t[e+4]=A[4],t[e+5]=A[5],t[e+6]=A[6],t[e+7]=A[7],t[e+8]=A[8],t[e+9]=A[9],t[e+10]=A[10],t[e+11]=A[11],t[e+12]=A[12],t[e+13]=A[13],t[e+14]=A[14],t[e+15]=A[15],t}}const ar=new I,YA=new pe,qB=new I(0,0,0),jB=new I(1,1,1),Wn=new I,wa=new I,yA=new I,wf=new pe,Cf=new Xi;class cn{constructor(t=0,e=0,A=0,i=cn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=A,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,A,i=this._order){return this._x=t,this._y=e,this._z=A,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,A=!0){const i=t.elements,r=i[0],s=i[4],a=i[8],o=i[1],l=i[5],c=i[9],u=i[2],h=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Pe(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,A===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,A){return wf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wf,e,A)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cf.setFromEuler(this),this.setFromQuaternion(Cf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}cn.DEFAULT_ORDER="XYZ";class dh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let $B=0;const xf=new I,or=new Xi,vn=new pe,Ca=new I,cs=new I,t_=new I,e_=new Xi,yf=new I(1,0,0),Ef=new I(0,1,0),Mf=new I(0,0,1),Sf={type:"added"},A_={type:"removed"},lr={type:"childadded",child:null},yl={type:"childremoved",child:null};class ze extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$B++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ze.DEFAULT_UP.clone();const t=new I,e=new cn,A=new Xi,i=new I(1,1,1);function r(){A.setFromEuler(e,!1)}function s(){e.setFromQuaternion(A,void 0,!1)}e._onChange(r),A._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:A},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pe},normalMatrix:{value:new Vt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.multiply(or),this}rotateOnWorldAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.premultiply(or),this}rotateX(t){return this.rotateOnAxis(yf,t)}rotateY(t){return this.rotateOnAxis(Ef,t)}rotateZ(t){return this.rotateOnAxis(Mf,t)}translateOnAxis(t,e){return xf.copy(t).applyQuaternion(this.quaternion),this.position.add(xf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yf,t)}translateY(t){return this.translateOnAxis(Ef,t)}translateZ(t){return this.translateOnAxis(Mf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vn.copy(this.matrixWorld).invert())}lookAt(t,e,A){t.isVector3?Ca.copy(t):Ca.set(t,e,A);const i=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vn.lookAt(cs,Ca,this.up):vn.lookAt(Ca,cs,this.up),this.quaternion.setFromRotationMatrix(vn),i&&(vn.extractRotation(i.matrixWorld),or.setFromRotationMatrix(vn),this.quaternion.premultiply(or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sf),lr.child=t,this.dispatchEvent(lr),lr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let A=0;A<arguments.length;A++)this.remove(arguments[A]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(A_),yl.child=t,this.dispatchEvent(yl),yl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sf),lr.child=t,this.dispatchEvent(lr),lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let A=0,i=this.children.length;A<i;A++){const s=this.children[A].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,A=[]){this[t]===e&&A.push(this);const i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].getObjectsByProperty(t,e,A);return A}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,t,t_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,e_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let A=0,i=e.length;A<i;A++)e[A].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let A=0,i=e.length;A<i;A++)e[A].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let A=0,i=e.length;A<i;A++)e[A].updateMatrixWorld(t)}updateWorldMatrix(t,e){const A=this.parent;if(t===!0&&A!==null&&A.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",A={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},A.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,o){return a[o.uuid]===void 0&&(a[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){const u=o[l];r(t.shapes,u)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(r(t.materials,this.material[o]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const o=this.animations[a];i.animations.push(r(t.animations,o))}}if(e){const a=s(t.geometries),o=s(t.materials),l=s(t.textures),c=s(t.images),u=s(t.shapes),h=s(t.skeletons),f=s(t.animations),d=s(t.nodes);a.length>0&&(A.geometries=a),o.length>0&&(A.materials=o),l.length>0&&(A.textures=l),c.length>0&&(A.images=c),u.length>0&&(A.shapes=u),h.length>0&&(A.skeletons=h),f.length>0&&(A.animations=f),d.length>0&&(A.nodes=d)}return A.object=i,A;function s(a){const o=[];for(const l in a){const c=a[l];delete c.metadata,o.push(c)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let A=0;A<t.children.length;A++){const i=t.children[A];this.add(i.clone())}return this}}ze.DEFAULT_UP=new I(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const JA=new I,wn=new I,El=new I,Cn=new I,cr=new I,ur=new I,Uf=new I,Ml=new I,Sl=new I,Ul=new I,bl=new oe,Fl=new oe,Tl=new oe;class qA{constructor(t=new I,e=new I,A=new I){this.a=t,this.b=e,this.c=A}static getNormal(t,e,A,i){i.subVectors(A,e),JA.subVectors(t,e),i.cross(JA);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,A,i,r){JA.subVectors(i,e),wn.subVectors(A,e),El.subVectors(t,e);const s=JA.dot(JA),a=JA.dot(wn),o=JA.dot(El),l=wn.dot(wn),c=wn.dot(El),u=s*l-a*a;if(u===0)return r.set(0,0,0),null;const h=1/u,f=(l*o-a*c)*h,d=(s*c-a*o)*h;return r.set(1-f-d,d,f)}static containsPoint(t,e,A,i){return this.getBarycoord(t,e,A,i,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(t,e,A,i,r,s,a,o){return this.getBarycoord(t,e,A,i,Cn)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Cn.x),o.addScaledVector(s,Cn.y),o.addScaledVector(a,Cn.z),o)}static getInterpolatedAttribute(t,e,A,i,r,s){return bl.setScalar(0),Fl.setScalar(0),Tl.setScalar(0),bl.fromBufferAttribute(t,e),Fl.fromBufferAttribute(t,A),Tl.fromBufferAttribute(t,i),s.setScalar(0),s.addScaledVector(bl,r.x),s.addScaledVector(Fl,r.y),s.addScaledVector(Tl,r.z),s}static isFrontFacing(t,e,A,i){return JA.subVectors(A,e),wn.subVectors(t,e),JA.cross(wn).dot(i)<0}set(t,e,A){return this.a.copy(t),this.b.copy(e),this.c.copy(A),this}setFromPointsAndIndices(t,e,A,i){return this.a.copy(t[e]),this.b.copy(t[A]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,A,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,A),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return JA.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),JA.cross(wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return qA.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return qA.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,A,i,r){return qA.getInterpolation(t,this.a,this.b,this.c,e,A,i,r)}containsPoint(t){return qA.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return qA.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const A=this.a,i=this.b,r=this.c;let s,a;cr.subVectors(i,A),ur.subVectors(r,A),Ml.subVectors(t,A);const o=cr.dot(Ml),l=ur.dot(Ml);if(o<=0&&l<=0)return e.copy(A);Sl.subVectors(t,i);const c=cr.dot(Sl),u=ur.dot(Sl);if(c>=0&&u<=c)return e.copy(i);const h=o*u-c*l;if(h<=0&&o>=0&&c<=0)return s=o/(o-c),e.copy(A).addScaledVector(cr,s);Ul.subVectors(t,r);const f=cr.dot(Ul),d=ur.dot(Ul);if(d>=0&&f<=d)return e.copy(r);const m=f*l-o*d;if(m<=0&&l>=0&&d<=0)return a=l/(l-d),e.copy(A).addScaledVector(ur,a);const g=c*d-f*u;if(g<=0&&u-c>=0&&f-d>=0)return Uf.subVectors(r,i),a=(u-c)/(u-c+(f-d)),e.copy(i).addScaledVector(Uf,a);const p=1/(g+m+h);return s=m*p,a=h*p,e.copy(A).addScaledVector(cr,s).addScaledVector(ur,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const cg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},xa={h:0,s:0,l:0};function Ql(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Ot{constructor(t,e,A){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,A)}set(t,e,A){if(e===void 0&&A===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,A);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tA){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,e),this}setRGB(t,e,A,i=jt.workingColorSpace){return this.r=t,this.g=e,this.b=A,jt.toWorkingColorSpace(this,i),this}setHSL(t,e,A,i=jt.workingColorSpace){if(t=fh(t,1),e=Pe(e,0,1),A=Pe(A,0,1),e===0)this.r=this.g=this.b=A;else{const r=A<=.5?A*(1+e):A+e-A*e,s=2*A-r;this.r=Ql(s,r,t+1/3),this.g=Ql(s,r,t),this.b=Ql(s,r,t-1/3)}return jt.toWorkingColorSpace(this,i),this}setStyle(t,e=tA){function A(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const s=i[1],a=i[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return A(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return A(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return A(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tA){const A=cg[t.toLowerCase()];return A!==void 0?this.setHex(A,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ln(t.r),this.g=Ln(t.g),this.b=Ln(t.b),this}copyLinearToSRGB(t){return this.r=Lr(t.r),this.g=Lr(t.g),this.b=Lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tA){return jt.fromWorkingColorSpace(qe.copy(this),t),Math.round(Pe(qe.r*255,0,255))*65536+Math.round(Pe(qe.g*255,0,255))*256+Math.round(Pe(qe.b*255,0,255))}getHexString(t=tA){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.fromWorkingColorSpace(qe.copy(this),e);const A=qe.r,i=qe.g,r=qe.b,s=Math.max(A,i,r),a=Math.min(A,i,r);let o,l;const c=(a+s)/2;if(a===s)o=0,l=0;else{const u=s-a;switch(l=c<=.5?u/(s+a):u/(2-s-a),s){case A:o=(i-r)/u+(i<r?6:0);break;case i:o=(r-A)/u+2;break;case r:o=(A-i)/u+4;break}o/=6}return t.h=o,t.s=l,t.l=c,t}getRGB(t,e=jt.workingColorSpace){return jt.fromWorkingColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=tA){jt.fromWorkingColorSpace(qe.copy(this),t);const e=qe.r,A=qe.g,i=qe.b;return t!==tA?`color(${t} ${e.toFixed(3)} ${A.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(A*255)},${Math.round(i*255)})`}offsetHSL(t,e,A){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+A)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,A){return this.r=t.r+(e.r-t.r)*A,this.g=t.g+(e.g-t.g)*A,this.b=t.b+(e.b-t.b)*A,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(xa);const A=Qs(Xn.h,xa.h,e),i=Qs(Xn.s,xa.s,e),r=Qs(Xn.l,xa.l,e);return this.setHSL(A,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,A=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*A+r[6]*i,this.g=r[1]*e+r[4]*A+r[7]*i,this.b=r[2]*e+r[5]*A+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qe=new Ot;Ot.NAMES=cg;let n_=0;class es extends qi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n_++}),this.uuid=ji(),this.name="",this.blending=ci,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=Fc,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ar,this.stencilZFail=Ar,this.stencilZPass=Ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const A=t[e];if(A===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(A):i&&i.isVector3&&A&&A.isVector3?i.copy(A):this[e]=A}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const A={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};A.uuid=this.uuid,A.type=this.type,this.name!==""&&(A.name=this.name),this.color&&this.color.isColor&&(A.color=this.color.getHex()),this.roughness!==void 0&&(A.roughness=this.roughness),this.metalness!==void 0&&(A.metalness=this.metalness),this.sheen!==void 0&&(A.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(A.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(A.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(A.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(A.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(A.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(A.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(A.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(A.shininess=this.shininess),this.clearcoat!==void 0&&(A.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(A.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(A.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(A.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(A.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,A.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(A.dispersion=this.dispersion),this.iridescence!==void 0&&(A.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(A.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(A.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(A.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(A.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(A.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(A.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(A.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(A.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(A.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(A.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(A.lightMap=this.lightMap.toJSON(t).uuid,A.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(A.aoMap=this.aoMap.toJSON(t).uuid,A.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(A.bumpMap=this.bumpMap.toJSON(t).uuid,A.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(A.normalMap=this.normalMap.toJSON(t).uuid,A.normalMapType=this.normalMapType,A.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(A.displacementMap=this.displacementMap.toJSON(t).uuid,A.displacementScale=this.displacementScale,A.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(A.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(A.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(A.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(A.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(A.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(A.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(A.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(A.combine=this.combine)),this.envMapRotation!==void 0&&(A.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(A.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(A.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(A.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(A.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(A.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(A.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(A.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(A.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(A.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(A.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(A.size=this.size),this.shadowSide!==null&&(A.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(A.sizeAttenuation=this.sizeAttenuation),this.blending!==ci&&(A.blending=this.blending),this.side!==gi&&(A.side=this.side),this.vertexColors===!0&&(A.vertexColors=!0),this.opacity<1&&(A.opacity=this.opacity),this.transparent===!0&&(A.transparent=!0),this.blendSrc!==bc&&(A.blendSrc=this.blendSrc),this.blendDst!==Fc&&(A.blendDst=this.blendDst),this.blendEquation!==Ri&&(A.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(A.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(A.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(A.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(A.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(A.blendAlpha=this.blendAlpha),this.depthFunc!==Nr&&(A.depthFunc=this.depthFunc),this.depthTest===!1&&(A.depthTest=this.depthTest),this.depthWrite===!1&&(A.depthWrite=this.depthWrite),this.colorWrite===!1&&(A.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(A.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cf&&(A.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(A.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(A.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ar&&(A.stencilFail=this.stencilFail),this.stencilZFail!==Ar&&(A.stencilZFail=this.stencilZFail),this.stencilZPass!==Ar&&(A.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(A.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(A.rotation=this.rotation),this.polygonOffset===!0&&(A.polygonOffset=!0),this.polygonOffsetFactor!==0&&(A.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(A.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(A.linewidth=this.linewidth),this.dashSize!==void 0&&(A.dashSize=this.dashSize),this.gapSize!==void 0&&(A.gapSize=this.gapSize),this.scale!==void 0&&(A.scale=this.scale),this.dithering===!0&&(A.dithering=!0),this.alphaTest>0&&(A.alphaTest=this.alphaTest),this.alphaHash===!0&&(A.alphaHash=!0),this.alphaToCoverage===!0&&(A.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(A.premultipliedAlpha=!0),this.forceSinglePass===!0&&(A.forceSinglePass=!0),this.wireframe===!0&&(A.wireframe=!0),this.wireframeLinewidth>1&&(A.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(A.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(A.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(A.flatShading=!0),this.visible===!1&&(A.visible=!1),this.toneMapped===!1&&(A.toneMapped=!1),this.fog===!1&&(A.fog=!1),Object.keys(this.userData).length>0&&(A.userData=this.userData);function i(r){const s=[];for(const a in r){const o=r[a];delete o.metadata,s.push(o)}return s}if(e){const r=i(t.textures),s=i(t.images);r.length>0&&(A.textures=r),s.length>0&&(A.images=s)}return A}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let A=null;if(e!==null){const i=e.length;A=new Array(i);for(let r=0;r!==i;++r)A[r]=e[r].clone()}return this.clippingPlanes=A,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class un extends es{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Gp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Fe=new I,ya=new ht;class be{constructor(t,e,A=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=A,this.usage=uf,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,A){t*=this.itemSize,A*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[A+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,A=this.count;e<A;e++)ya.fromBufferAttribute(this,e),ya.applyMatrix3(t),this.setXY(e,ya.x,ya.y);else if(this.itemSize===3)for(let e=0,A=this.count;e<A;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,A=this.count;e<A;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,A=this.count;e<A;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,A=this.count;e<A;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let A=this.array[t*this.itemSize+e];return this.normalized&&(A=yr(A,this.array)),A}setComponent(t,e,A){return this.normalized&&(A=sA(A,this.array)),this.array[t*this.itemSize+e]=A,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=yr(e,this.array)),e}setX(t,e){return this.normalized&&(e=sA(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=yr(e,this.array)),e}setY(t,e){return this.normalized&&(e=sA(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=yr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=sA(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=yr(e,this.array)),e}setW(t,e){return this.normalized&&(e=sA(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,A){return t*=this.itemSize,this.normalized&&(e=sA(e,this.array),A=sA(A,this.array)),this.array[t+0]=e,this.array[t+1]=A,this}setXYZ(t,e,A,i){return t*=this.itemSize,this.normalized&&(e=sA(e,this.array),A=sA(A,this.array),i=sA(i,this.array)),this.array[t+0]=e,this.array[t+1]=A,this.array[t+2]=i,this}setXYZW(t,e,A,i,r){return t*=this.itemSize,this.normalized&&(e=sA(e,this.array),A=sA(A,this.array),i=sA(i,this.array),r=sA(r,this.array)),this.array[t+0]=e,this.array[t+1]=A,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==uf&&(t.usage=this.usage),t}}class ug extends be{constructor(t,e,A){super(new Uint16Array(t),e,A)}}class hg extends be{constructor(t,e,A){super(new Uint32Array(t),e,A)}}class xe extends be{constructor(t,e,A){super(new Float32Array(t),e,A)}}let i_=0;const LA=new pe,Il=new ze,hr=new I,EA=new oa,us=new oa,Ge=new I;class Ke extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i_++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ag(t)?hg:ug)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,A=0){this.groups.push({start:t,count:e,materialIndex:A})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const A=this.attributes.normal;if(A!==void 0){const r=new Vt().getNormalMatrix(t);A.applyNormalMatrix(r),A.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return LA.makeRotationFromQuaternion(t),this.applyMatrix4(LA),this}rotateX(t){return LA.makeRotationX(t),this.applyMatrix4(LA),this}rotateY(t){return LA.makeRotationY(t),this.applyMatrix4(LA),this}rotateZ(t){return LA.makeRotationZ(t),this.applyMatrix4(LA),this}translate(t,e,A){return LA.makeTranslation(t,e,A),this.applyMatrix4(LA),this}scale(t,e,A){return LA.makeScale(t,e,A),this.applyMatrix4(LA),this}lookAt(t){return Il.lookAt(t),Il.updateMatrix(),this.applyMatrix4(Il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const A=[];for(let i=0,r=t.length;i<r;i++){const s=t[i];A.push(s.x,s.y,s.z||0)}this.setAttribute("position",new xe(A,3))}else{for(let A=0,i=e.count;A<i;A++){const r=t[A];e.setXYZ(A,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let A=0,i=e.length;A<i;A++){const r=e[A];EA.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,EA.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,EA.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(EA.min),this.boundingBox.expandByPoint(EA.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const A=this.boundingSphere.center;if(EA.setFromBufferAttribute(t),e)for(let r=0,s=e.length;r<s;r++){const a=e[r];us.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(EA.min,us.min),EA.expandByPoint(Ge),Ge.addVectors(EA.max,us.max),EA.expandByPoint(Ge)):(EA.expandByPoint(us.min),EA.expandByPoint(us.max))}EA.getCenter(A);let i=0;for(let r=0,s=t.count;r<s;r++)Ge.fromBufferAttribute(t,r),i=Math.max(i,A.distanceToSquared(Ge));if(e)for(let r=0,s=e.length;r<s;r++){const a=e[r],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++)Ge.fromBufferAttribute(a,l),o&&(hr.fromBufferAttribute(t,l),Ge.add(hr)),i=Math.max(i,A.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const A=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new be(new Float32Array(4*A.count),4));const s=this.getAttribute("tangent"),a=[],o=[];for(let M=0;M<A.count;M++)a[M]=new I,o[M]=new I;const l=new I,c=new I,u=new I,h=new ht,f=new ht,d=new ht,m=new I,g=new I;function p(M,v,w){l.fromBufferAttribute(A,M),c.fromBufferAttribute(A,v),u.fromBufferAttribute(A,w),h.fromBufferAttribute(r,M),f.fromBufferAttribute(r,v),d.fromBufferAttribute(r,w),c.sub(l),u.sub(l),f.sub(h),d.sub(h);const b=1/(f.x*d.y-d.x*f.y);isFinite(b)&&(m.copy(c).multiplyScalar(d.y).addScaledVector(u,-f.y).multiplyScalar(b),g.copy(u).multiplyScalar(f.x).addScaledVector(c,-d.x).multiplyScalar(b),a[M].add(m),a[v].add(m),a[w].add(m),o[M].add(g),o[v].add(g),o[w].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let M=0,v=_.length;M<v;++M){const w=_[M],b=w.start,L=w.count;for(let Q=b,R=b+L;Q<R;Q+=3)p(t.getX(Q+0),t.getX(Q+1),t.getX(Q+2))}const C=new I,B=new I,S=new I,x=new I;function E(M){S.fromBufferAttribute(i,M),x.copy(S);const v=a[M];C.copy(v),C.sub(S.multiplyScalar(S.dot(v))).normalize(),B.crossVectors(x,v);const b=B.dot(o[M])<0?-1:1;s.setXYZW(M,C.x,C.y,C.z,b)}for(let M=0,v=_.length;M<v;++M){const w=_[M],b=w.start,L=w.count;for(let Q=b,R=b+L;Q<R;Q+=3)E(t.getX(Q+0)),E(t.getX(Q+1)),E(t.getX(Q+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let A=this.getAttribute("normal");if(A===void 0)A=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",A);else for(let h=0,f=A.count;h<f;h++)A.setXYZ(h,0,0,0);const i=new I,r=new I,s=new I,a=new I,o=new I,l=new I,c=new I,u=new I;if(t)for(let h=0,f=t.count;h<f;h+=3){const d=t.getX(h+0),m=t.getX(h+1),g=t.getX(h+2);i.fromBufferAttribute(e,d),r.fromBufferAttribute(e,m),s.fromBufferAttribute(e,g),c.subVectors(s,r),u.subVectors(i,r),c.cross(u),a.fromBufferAttribute(A,d),o.fromBufferAttribute(A,m),l.fromBufferAttribute(A,g),a.add(c),o.add(c),l.add(c),A.setXYZ(d,a.x,a.y,a.z),A.setXYZ(m,o.x,o.y,o.z),A.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,f=e.count;h<f;h+=3)i.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),s.fromBufferAttribute(e,h+2),c.subVectors(s,r),u.subVectors(i,r),c.cross(u),A.setXYZ(h+0,c.x,c.y,c.z),A.setXYZ(h+1,c.x,c.y,c.z),A.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),A.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,A=t.count;e<A;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,o){const l=a.array,c=a.itemSize,u=a.normalized,h=new l.constructor(o.length*c);let f=0,d=0;for(let m=0,g=o.length;m<g;m++){a.isInterleavedBufferAttribute?f=o[m]*a.data.stride+a.offset:f=o[m]*c;for(let p=0;p<c;p++)h[d++]=l[f++]}return new be(h,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ke,A=this.index.array,i=this.attributes;for(const a in i){const o=i[a],l=t(o,A);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const o=[],l=r[a];for(let c=0,u=l.length;c<u;c++){const h=l[c],f=t(h,A);o.push(f)}e.morphAttributes[a]=o}e.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let a=0,o=s.length;a<o;a++){const l=s[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const o=this.parameters;for(const l in o)o[l]!==void 0&&(t[l]=o[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const A=this.attributes;for(const o in A){const l=A[o];t.data.attributes[o]=l.toJSON(t.data)}const i={};let r=!1;for(const o in this.morphAttributes){const l=this.morphAttributes[o],c=[];for(let u=0,h=l.length;u<h;u++){const f=l[u];c.push(f.toJSON(t.data))}c.length>0&&(i[o]=c,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const A=t.index;A!==null&&this.setIndex(A.clone(e));const i=t.attributes;for(const l in i){const c=i[l];this.setAttribute(l,c.clone(e))}const r=t.morphAttributes;for(const l in r){const c=[],u=r[l];for(let h=0,f=u.length;h<f;h++)c.push(u[h].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;const s=t.groups;for(let l=0,c=s.length;l<c;l++){const u=s[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bf=new pe,Ei=new qo,Ea=new Zo,Ff=new I,Ma=new I,Sa=new I,Ua=new I,Rl=new I,ba=new I,Tf=new I,Fa=new I;class Jt extends ze{constructor(t=new Ke,e=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,A=Object.keys(e);if(A.length>0){const i=e[A[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const A=this.geometry,i=A.attributes.position,r=A.morphAttributes.position,s=A.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){ba.set(0,0,0);for(let o=0,l=r.length;o<l;o++){const c=a[o],u=r[o];c!==0&&(Rl.fromBufferAttribute(u,t),s?ba.addScaledVector(Rl,c):ba.addScaledVector(Rl.sub(e),c))}e.add(ba)}return e}raycast(t,e){const A=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(A.boundingSphere===null&&A.computeBoundingSphere(),Ea.copy(A.boundingSphere),Ea.applyMatrix4(r),Ei.copy(t.ray).recast(t.near),!(Ea.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(Ea,Ff)===null||Ei.origin.distanceToSquared(Ff)>(t.far-t.near)**2))&&(bf.copy(r).invert(),Ei.copy(t.ray).applyMatrix4(bf),!(A.boundingBox!==null&&Ei.intersectsBox(A.boundingBox)===!1)&&this._computeIntersections(t,e,Ei)))}_computeIntersections(t,e,A){let i;const r=this.geometry,s=this.material,a=r.index,o=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(s))for(let d=0,m=h.length;d<m;d++){const g=h[d],p=s[g.materialIndex],_=Math.max(g.start,f.start),C=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let B=_,S=C;B<S;B+=3){const x=a.getX(B),E=a.getX(B+1),M=a.getX(B+2);i=Ta(this,p,t,A,l,c,u,x,E,M),i&&(i.faceIndex=Math.floor(B/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const d=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let g=d,p=m;g<p;g+=3){const _=a.getX(g),C=a.getX(g+1),B=a.getX(g+2);i=Ta(this,s,t,A,l,c,u,_,C,B),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(o!==void 0)if(Array.isArray(s))for(let d=0,m=h.length;d<m;d++){const g=h[d],p=s[g.materialIndex],_=Math.max(g.start,f.start),C=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let B=_,S=C;B<S;B+=3){const x=B,E=B+1,M=B+2;i=Ta(this,p,t,A,l,c,u,x,E,M),i&&(i.faceIndex=Math.floor(B/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const d=Math.max(0,f.start),m=Math.min(o.count,f.start+f.count);for(let g=d,p=m;g<p;g+=3){const _=g,C=g+1,B=g+2;i=Ta(this,s,t,A,l,c,u,_,C,B),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function r_(n,t,e,A,i,r,s,a){let o;if(t.side===hA?o=A.intersectTriangle(s,r,i,!0,a):o=A.intersectTriangle(i,r,s,t.side===gi,a),o===null)return null;Fa.copy(a),Fa.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Fa);return l<e.near||l>e.far?null:{distance:l,point:Fa.clone(),object:n}}function Ta(n,t,e,A,i,r,s,a,o,l){n.getVertexPosition(a,Ma),n.getVertexPosition(o,Sa),n.getVertexPosition(l,Ua);const c=r_(n,t,e,A,Ma,Sa,Ua,Tf);if(c){const u=new I;qA.getBarycoord(Tf,Ma,Sa,Ua,u),i&&(c.uv=qA.getInterpolatedAttribute(i,a,o,l,u,new ht)),r&&(c.uv1=qA.getInterpolatedAttribute(r,a,o,l,u,new ht)),s&&(c.normal=qA.getInterpolatedAttribute(s,a,o,l,u,new I),c.normal.dot(A.direction)>0&&c.normal.multiplyScalar(-1));const h={a,b:o,c:l,normal:new I,materialIndex:0};qA.getNormal(Ma,Sa,Ua,h.normal),c.face=h,c.barycoord=u}return c}class $i extends Ke{constructor(t=1,e=1,A=1,i=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:A,widthSegments:i,heightSegments:r,depthSegments:s};const a=this;i=Math.floor(i),r=Math.floor(r),s=Math.floor(s);const o=[],l=[],c=[],u=[];let h=0,f=0;d("z","y","x",-1,-1,A,e,t,s,r,0),d("z","y","x",1,-1,A,e,-t,s,r,1),d("x","z","y",1,1,t,A,e,i,s,2),d("x","z","y",1,-1,t,A,-e,i,s,3),d("x","y","z",1,-1,t,e,A,i,r,4),d("x","y","z",-1,-1,t,e,-A,i,r,5),this.setIndex(o),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(c,3)),this.setAttribute("uv",new xe(u,2));function d(m,g,p,_,C,B,S,x,E,M,v){const w=B/E,b=S/M,L=B/2,Q=S/2,R=x/2,k=E+1,D=M+1;let P=0,H=0;const V=new I;for(let Z=0;Z<D;Z++){const it=Z*b-Q;for(let mt=0;mt<k;mt++){const ft=mt*w-L;V[m]=ft*_,V[g]=it*C,V[p]=R,l.push(V.x,V.y,V.z),V[m]=0,V[g]=0,V[p]=x>0?1:-1,c.push(V.x,V.y,V.z),u.push(mt/E),u.push(1-Z/M),P+=1}}for(let Z=0;Z<M;Z++)for(let it=0;it<E;it++){const mt=h+it+k*Z,ft=h+it+k*(Z+1),K=h+(it+1)+k*(Z+1),J=h+(it+1)+k*Z;o.push(mt,ft,J),o.push(ft,K,J),H+=6}a.addGroup(f,H,v),f+=H,h+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Kr(n){const t={};for(const e in n){t[e]={};for(const A in n[e]){const i=n[e][A];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][A]=null):t[e][A]=i.clone():Array.isArray(i)?t[e][A]=i.slice():t[e][A]=i}}return t}function aA(n){const t={};for(let e=0;e<n.length;e++){const A=Kr(n[e]);for(const i in A)t[i]=A[i]}return t}function s_(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function fg(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}const Xs={clone:Kr,merge:aA};var a_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,o_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Re extends es{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a_,this.fragmentShader=o_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Kr(t.uniforms),this.uniformsGroups=s_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const s=this.uniforms[i].value;s&&s.isTexture?e.uniforms[i]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[i]={type:"m4",value:s.toArray()}:e.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const A={};for(const i in this.extensions)this.extensions[i]===!0&&(A[i]=!0);return Object.keys(A).length>0&&(e.extensions=A),e}}class dg extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Yn=new I,Qf=new ht,If=new ht;class UA extends dg{constructor(t=50,e=1,A=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=A,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ts*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(Ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,A){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),A.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,Qf,If),e.subVectors(If,Qf)}setViewOffset(t,e,A,i,r,s){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=A,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ts*.5*this.fov)/this.zoom,A=2*e,i=this.aspect*A,r=-.5*i;const s=this.view;if(this.view!==null&&this.view.enabled){const o=s.fullWidth,l=s.fullHeight;r+=s.offsetX*i/o,e-=s.offsetY*A/l,i*=s.width/o,A*=s.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-A,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const fr=-90,dr=1;class l_ extends ze{constructor(t,e,A){super(),this.type="CubeCamera",this.renderTarget=A,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new UA(fr,dr,t,e);i.layers=this.layers,this.add(i);const r=new UA(fr,dr,t,e);r.layers=this.layers,this.add(r);const s=new UA(fr,dr,t,e);s.layers=this.layers,this.add(s);const a=new UA(fr,dr,t,e);a.layers=this.layers,this.add(a);const o=new UA(fr,dr,t,e);o.layers=this.layers,this.add(o);const l=new UA(fr,dr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[A,i,r,s,a,o]=e;for(const l of e)this.remove(l);if(t===Qn)A.up.set(0,1,0),A.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===So)A.up.set(0,-1,0),A.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:A,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,s,a,o,l,c]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;const m=A.texture.generateMipmaps;A.texture.generateMipmaps=!1,t.setRenderTarget(A,0,i),t.render(e,r),t.setRenderTarget(A,1,i),t.render(e,s),t.setRenderTarget(A,2,i),t.render(e,a),t.setRenderTarget(A,3,i),t.render(e,o),t.setRenderTarget(A,4,i),t.render(e,l),A.texture.generateMipmaps=m,t.setRenderTarget(A,5,i),t.render(e,c),t.setRenderTarget(u,h,f),t.xr.enabled=d,A.texture.needsPMREMUpdate=!0}}class pg extends fA{constructor(t,e,A,i,r,s,a,o,l,c){t=t!==void 0?t:[],e=e!==void 0?e:Gr,super(t,e,A,i,r,s,a,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class c_ extends tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const A={width:t,height:t,depth:1},i=[A,A,A,A,A,A];this.texture=new pg(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:FA}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const A={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new $i(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:Kr(A.uniforms),vertexShader:A.vertexShader,fragmentShader:A.fragmentShader,side:hA,blending:In});r.uniforms.tEquirect.value=e;const s=new Jt(i,r),a=e.minFilter;return e.minFilter===ni&&(e.minFilter=FA),new l_(1,10,this).update(t,s),e.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(t,e,A,i){const r=t.getRenderTarget();for(let s=0;s<6;s++)t.setRenderTarget(this,s),t.clear(e,A,i);t.setRenderTarget(r)}}const Ll=new I,u_=new I,h_=new Vt;class $n{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,A,i){return this.normal.set(t,e,A),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,A){const i=Ll.subVectors(A,e).cross(u_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const A=t.delta(Ll),i=this.normal.dot(A);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(A,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),A=this.distanceToPoint(t.end);return e<0&&A>0||A<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const A=e||h_.getNormalMatrix(t),i=this.coplanarPoint(Ll).applyMatrix4(t),r=this.normal.applyMatrix3(A).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mi=new Zo,Qa=new I;class ph{constructor(t=new $n,e=new $n,A=new $n,i=new $n,r=new $n,s=new $n){this.planes=[t,e,A,i,r,s]}set(t,e,A,i,r,s){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(A),a[3].copy(i),a[4].copy(r),a[5].copy(s),this}copy(t){const e=this.planes;for(let A=0;A<6;A++)e[A].copy(t.planes[A]);return this}setFromProjectionMatrix(t,e=Qn){const A=this.planes,i=t.elements,r=i[0],s=i[1],a=i[2],o=i[3],l=i[4],c=i[5],u=i[6],h=i[7],f=i[8],d=i[9],m=i[10],g=i[11],p=i[12],_=i[13],C=i[14],B=i[15];if(A[0].setComponents(o-r,h-l,g-f,B-p).normalize(),A[1].setComponents(o+r,h+l,g+f,B+p).normalize(),A[2].setComponents(o+s,h+c,g+d,B+_).normalize(),A[3].setComponents(o-s,h-c,g-d,B-_).normalize(),A[4].setComponents(o-a,h-u,g-m,B-C).normalize(),e===Qn)A[5].setComponents(o+a,h+u,g+m,B+C).normalize();else if(e===So)A[5].setComponents(a,u,m,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(t){return Mi.center.set(0,0,0),Mi.radius=.7071067811865476,Mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(t){const e=this.planes,A=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(A)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let A=0;A<6;A++){const i=e[A];if(Qa.x=i.normal.x>0?t.max.x:t.min.x,Qa.y=i.normal.y>0?t.max.y:t.min.y,Qa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let A=0;A<6;A++)if(e[A].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function gg(){let n=null,t=!1,e=null,A=null;function i(r,s){e(r,s),A=n.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(A=n.requestAnimationFrame(i),t=!0)},stop:function(){n.cancelAnimationFrame(A),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function f_(n){const t=new WeakMap;function e(a,o){const l=a.array,c=a.usage,u=l.byteLength,h=n.createBuffer();n.bindBuffer(o,h),n.bufferData(o,l,c),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function A(a,o,l){const c=o.array,u=o.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,c);else{u.sort((f,d)=>f.start-d.start);let h=0;for(let f=1;f<u.length;f++){const d=u[h],m=u[f];m.start<=d.start+d.count+1?d.count=Math.max(d.count,m.start+m.count-d.start):(++h,u[h]=m)}u.length=h+1;for(let f=0,d=u.length;f<d;f++){const m=u[f];n.bufferSubData(l,m.start*c.BYTES_PER_ELEMENT,c,m.start,m.count)}o.clearUpdateRanges()}o.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const o=t.get(a);o&&(n.deleteBuffer(o.buffer),t.delete(a))}function s(a,o){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,o));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");A(l.buffer,a,o),l.version=a.version}}return{get:i,remove:r,update:s}}class As extends Ke{constructor(t=1,e=1,A=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:A,heightSegments:i};const r=t/2,s=e/2,a=Math.floor(A),o=Math.floor(i),l=a+1,c=o+1,u=t/a,h=e/o,f=[],d=[],m=[],g=[];for(let p=0;p<c;p++){const _=p*h-s;for(let C=0;C<l;C++){const B=C*u-r;d.push(B,-_,0),m.push(0,0,1),g.push(C/a),g.push(1-p/o)}}for(let p=0;p<o;p++)for(let _=0;_<a;_++){const C=_+l*p,B=_+l*(p+1),S=_+1+l*(p+1),x=_+1+l*p;f.push(C,B,x),f.push(B,S,x)}this.setIndex(f),this.setAttribute("position",new xe(d,3)),this.setAttribute("normal",new xe(m,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new As(t.width,t.height,t.widthSegments,t.heightSegments)}}var d_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p_=`#ifdef USE_ALPHAHASH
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
#endif`,g_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,__=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v_=`#ifdef USE_AOMAP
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
#endif`,w_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C_=`#ifdef USE_BATCHING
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
#endif`,x_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,S_=`#ifdef USE_IRIDESCENCE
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
#endif`,U_=`#ifdef USE_BUMPMAP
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
#endif`,b_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,F_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Q_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,R_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,L_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,D_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,P_=`#define PI 3.141592653589793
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
} // validated`,H_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,O_=`vec3 transformedNormal = objectNormal;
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
#endif`,N_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z_="gl_FragColor = linearToOutputTexel( gl_FragColor );",K_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W_=`#ifdef USE_ENVMAP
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
#endif`,X_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Y_=`#ifdef USE_ENVMAP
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
#endif`,J_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z_=`#ifdef USE_ENVMAP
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
#endif`,q_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ev=`#ifdef USE_GRADIENTMAP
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
}`,Av=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rv=`uniform bool receiveShadow;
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
#endif`,sv=`#ifdef USE_ENVMAP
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
#endif`,av=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uv=`PhysicalMaterial material;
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
#endif`,hv=`struct PhysicalMaterial {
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
}`,fv=`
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
#endif`,dv=`#if defined( RE_IndirectDiffuse )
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
#endif`,pv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_v=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xv=`#if defined( USE_POINTS_UV )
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
#endif`,yv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ev=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Uv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bv=`#ifdef USE_MORPHTARGETS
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
#endif`,Fv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Iv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dv=`#ifdef USE_NORMALMAP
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
#endif`,Pv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ov=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jv=`float getShadowMask() {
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
}`,$v=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tw=`#ifdef USE_SKINNING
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
#endif`,ew=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Aw=`#ifdef USE_SKINNING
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
#endif`,nw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,aw=`#ifdef USE_TRANSMISSION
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
#endif`,ow=`#ifdef USE_TRANSMISSION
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
#endif`,lw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const fw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dw=`uniform sampler2D t2D;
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
}`,pw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gw=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_w=`#include <common>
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
}`,vw=`#if DEPTH_PACKING == 3200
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
}`,ww=`#define DISTANCE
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
}`,Cw=`#define DISTANCE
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
}`,xw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ew=`uniform float scale;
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
}`,Mw=`uniform vec3 diffuse;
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
}`,Sw=`#include <common>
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
}`,Uw=`uniform vec3 diffuse;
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
}`,bw=`#define LAMBERT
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
}`,Fw=`#define LAMBERT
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
}`,Tw=`#define MATCAP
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
}`,Qw=`#define MATCAP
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
}`,Iw=`#define NORMAL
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
}`,Rw=`#define NORMAL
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
}`,Lw=`#define PHONG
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
}`,Dw=`#define PHONG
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
}`,Pw=`#define STANDARD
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
}`,Hw=`#define STANDARD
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
}`,Ow=`#define TOON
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
}`,Nw=`#define TOON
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
}`,Gw=`uniform float size;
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
}`,kw=`uniform vec3 diffuse;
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
}`,Vw=`#include <common>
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
}`,zw=`uniform vec3 color;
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
}`,Kw=`uniform float rotation;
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
}`,Ww=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:d_,alphahash_pars_fragment:p_,alphamap_fragment:g_,alphamap_pars_fragment:m_,alphatest_fragment:B_,alphatest_pars_fragment:__,aomap_fragment:v_,aomap_pars_fragment:w_,batching_pars_vertex:C_,batching_vertex:x_,begin_vertex:y_,beginnormal_vertex:E_,bsdfs:M_,iridescence_fragment:S_,bumpmap_pars_fragment:U_,clipping_planes_fragment:b_,clipping_planes_pars_fragment:F_,clipping_planes_pars_vertex:T_,clipping_planes_vertex:Q_,color_fragment:I_,color_pars_fragment:R_,color_pars_vertex:L_,color_vertex:D_,common:P_,cube_uv_reflection_fragment:H_,defaultnormal_vertex:O_,displacementmap_pars_vertex:N_,displacementmap_vertex:G_,emissivemap_fragment:k_,emissivemap_pars_fragment:V_,colorspace_fragment:z_,colorspace_pars_fragment:K_,envmap_fragment:W_,envmap_common_pars_fragment:X_,envmap_pars_fragment:Y_,envmap_pars_vertex:J_,envmap_physical_pars_fragment:sv,envmap_vertex:Z_,fog_vertex:q_,fog_pars_vertex:j_,fog_fragment:$_,fog_pars_fragment:tv,gradientmap_pars_fragment:ev,lightmap_pars_fragment:Av,lights_lambert_fragment:nv,lights_lambert_pars_fragment:iv,lights_pars_begin:rv,lights_toon_fragment:av,lights_toon_pars_fragment:ov,lights_phong_fragment:lv,lights_phong_pars_fragment:cv,lights_physical_fragment:uv,lights_physical_pars_fragment:hv,lights_fragment_begin:fv,lights_fragment_maps:dv,lights_fragment_end:pv,logdepthbuf_fragment:gv,logdepthbuf_pars_fragment:mv,logdepthbuf_pars_vertex:Bv,logdepthbuf_vertex:_v,map_fragment:vv,map_pars_fragment:wv,map_particle_fragment:Cv,map_particle_pars_fragment:xv,metalnessmap_fragment:yv,metalnessmap_pars_fragment:Ev,morphinstance_vertex:Mv,morphcolor_vertex:Sv,morphnormal_vertex:Uv,morphtarget_pars_vertex:bv,morphtarget_vertex:Fv,normal_fragment_begin:Tv,normal_fragment_maps:Qv,normal_pars_fragment:Iv,normal_pars_vertex:Rv,normal_vertex:Lv,normalmap_pars_fragment:Dv,clearcoat_normal_fragment_begin:Pv,clearcoat_normal_fragment_maps:Hv,clearcoat_pars_fragment:Ov,iridescence_pars_fragment:Nv,opaque_fragment:Gv,packing:kv,premultiplied_alpha_fragment:Vv,project_vertex:zv,dithering_fragment:Kv,dithering_pars_fragment:Wv,roughnessmap_fragment:Xv,roughnessmap_pars_fragment:Yv,shadowmap_pars_fragment:Jv,shadowmap_pars_vertex:Zv,shadowmap_vertex:qv,shadowmask_pars_fragment:jv,skinbase_vertex:$v,skinning_pars_vertex:tw,skinning_vertex:ew,skinnormal_vertex:Aw,specularmap_fragment:nw,specularmap_pars_fragment:iw,tonemapping_fragment:rw,tonemapping_pars_fragment:sw,transmission_fragment:aw,transmission_pars_fragment:ow,uv_pars_fragment:lw,uv_pars_vertex:cw,uv_vertex:uw,worldpos_vertex:hw,background_vert:fw,background_frag:dw,backgroundCube_vert:pw,backgroundCube_frag:gw,cube_vert:mw,cube_frag:Bw,depth_vert:_w,depth_frag:vw,distanceRGBA_vert:ww,distanceRGBA_frag:Cw,equirect_vert:xw,equirect_frag:yw,linedashed_vert:Ew,linedashed_frag:Mw,meshbasic_vert:Sw,meshbasic_frag:Uw,meshlambert_vert:bw,meshlambert_frag:Fw,meshmatcap_vert:Tw,meshmatcap_frag:Qw,meshnormal_vert:Iw,meshnormal_frag:Rw,meshphong_vert:Lw,meshphong_frag:Dw,meshphysical_vert:Pw,meshphysical_frag:Hw,meshtoon_vert:Ow,meshtoon_frag:Nw,points_vert:Gw,points_frag:kw,shadow_vert:Vw,shadow_frag:zw,sprite_vert:Kw,sprite_frag:Ww},vt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},sn={basic:{uniforms:aA([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:aA([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:aA([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:aA([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:aA([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:aA([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:aA([vt.points,vt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:aA([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:aA([vt.common,vt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:aA([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:aA([vt.sprite,vt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:aA([vt.common,vt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:aA([vt.lights,vt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};sn.physical={uniforms:aA([sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const Ia={r:0,b:0,g:0},Si=new cn,Xw=new pe;function Yw(n,t,e,A,i,r,s){const a=new Ot(0);let o=r===!0?0:1,l,c,u=null,h=0,f=null;function d(_){let C=_.isScene===!0?_.background:null;return C&&C.isTexture&&(C=(_.backgroundBlurriness>0?e:t).get(C)),C}function m(_){let C=!1;const B=d(_);B===null?p(a,o):B&&B.isColor&&(p(B,1),C=!0);const S=n.xr.getEnvironmentBlendMode();S==="additive"?A.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&A.buffers.color.setClear(0,0,0,0,s),(n.autoClear||C)&&(A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(_,C){const B=d(C);B&&(B.isCubeTexture||B.mapping===Yo)?(c===void 0&&(c=new Jt(new $i(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:Kr(sn.backgroundCube.uniforms),vertexShader:sn.backgroundCube.vertexShader,fragmentShader:sn.backgroundCube.fragmentShader,side:hA,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,x,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),Si.copy(C.backgroundRotation),Si.x*=-1,Si.y*=-1,Si.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),c.material.uniforms.envMap.value=B,c.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Xw.makeRotationFromEuler(Si)),c.material.toneMapped=jt.getTransfer(B.colorSpace)!==ie,(u!==B||h!==B.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=B,h=B.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):B&&B.isTexture&&(l===void 0&&(l=new Jt(new As(2,2),new Re({name:"BackgroundMaterial",uniforms:Kr(sn.background.uniforms),vertexShader:sn.background.vertexShader,fragmentShader:sn.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=B,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=jt.getTransfer(B.colorSpace)!==ie,B.matrixAutoUpdate===!0&&B.updateMatrix(),l.material.uniforms.uvTransform.value.copy(B.matrix),(u!==B||h!==B.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=B,h=B.version,f=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,C){_.getRGB(Ia,fg(n)),A.buffers.color.setClear(Ia.r,Ia.g,Ia.b,C,s)}return{getClearColor:function(){return a},setClearColor:function(_,C=1){a.set(_),o=C,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,p(a,o)},render:m,addToRenderList:g}}function Jw(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),A={},i=h(null);let r=i,s=!1;function a(w,b,L,Q,R){let k=!1;const D=u(Q,L,b);r!==D&&(r=D,l(r.object)),k=f(w,Q,L,R),k&&d(w,Q,L,R),R!==null&&t.update(R,n.ELEMENT_ARRAY_BUFFER),(k||s)&&(s=!1,B(w,b,L,Q),R!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function o(){return n.createVertexArray()}function l(w){return n.bindVertexArray(w)}function c(w){return n.deleteVertexArray(w)}function u(w,b,L){const Q=L.wireframe===!0;let R=A[w.id];R===void 0&&(R={},A[w.id]=R);let k=R[b.id];k===void 0&&(k={},R[b.id]=k);let D=k[Q];return D===void 0&&(D=h(o()),k[Q]=D),D}function h(w){const b=[],L=[],Q=[];for(let R=0;R<e;R++)b[R]=0,L[R]=0,Q[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:L,attributeDivisors:Q,object:w,attributes:{},index:null}}function f(w,b,L,Q){const R=r.attributes,k=b.attributes;let D=0;const P=L.getAttributes();for(const H in P)if(P[H].location>=0){const Z=R[H];let it=k[H];if(it===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(it=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(it=w.instanceColor)),Z===void 0||Z.attribute!==it||it&&Z.data!==it.data)return!0;D++}return r.attributesNum!==D||r.index!==Q}function d(w,b,L,Q){const R={},k=b.attributes;let D=0;const P=L.getAttributes();for(const H in P)if(P[H].location>=0){let Z=k[H];Z===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(Z=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(Z=w.instanceColor));const it={};it.attribute=Z,Z&&Z.data&&(it.data=Z.data),R[H]=it,D++}r.attributes=R,r.attributesNum=D,r.index=Q}function m(){const w=r.newAttributes;for(let b=0,L=w.length;b<L;b++)w[b]=0}function g(w){p(w,0)}function p(w,b){const L=r.newAttributes,Q=r.enabledAttributes,R=r.attributeDivisors;L[w]=1,Q[w]===0&&(n.enableVertexAttribArray(w),Q[w]=1),R[w]!==b&&(n.vertexAttribDivisor(w,b),R[w]=b)}function _(){const w=r.newAttributes,b=r.enabledAttributes;for(let L=0,Q=b.length;L<Q;L++)b[L]!==w[L]&&(n.disableVertexAttribArray(L),b[L]=0)}function C(w,b,L,Q,R,k,D){D===!0?n.vertexAttribIPointer(w,b,L,R,k):n.vertexAttribPointer(w,b,L,Q,R,k)}function B(w,b,L,Q){m();const R=Q.attributes,k=L.getAttributes(),D=b.defaultAttributeValues;for(const P in k){const H=k[P];if(H.location>=0){let V=R[P];if(V===void 0&&(P==="instanceMatrix"&&w.instanceMatrix&&(V=w.instanceMatrix),P==="instanceColor"&&w.instanceColor&&(V=w.instanceColor)),V!==void 0){const Z=V.normalized,it=V.itemSize,mt=t.get(V);if(mt===void 0)continue;const ft=mt.buffer,K=mt.type,J=mt.bytesPerElement,dt=K===n.INT||K===n.UNSIGNED_INT||V.gpuType===ah;if(V.isInterleavedBufferAttribute){const nt=V.data,Bt=nt.stride,Dt=V.offset;if(nt.isInstancedInterleavedBuffer){for(let At=0;At<H.locationSize;At++)p(H.location+At,nt.meshPerAttribute);w.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let At=0;At<H.locationSize;At++)g(H.location+At);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let At=0;At<H.locationSize;At++)C(H.location+At,it/H.locationSize,K,Z,Bt*J,(Dt+it/H.locationSize*At)*J,dt)}else{if(V.isInstancedBufferAttribute){for(let nt=0;nt<H.locationSize;nt++)p(H.location+nt,V.meshPerAttribute);w.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let nt=0;nt<H.locationSize;nt++)g(H.location+nt);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let nt=0;nt<H.locationSize;nt++)C(H.location+nt,it/H.locationSize,K,Z,it*J,it/H.locationSize*nt*J,dt)}}else if(D!==void 0){const Z=D[P];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(H.location,Z);break;case 3:n.vertexAttrib3fv(H.location,Z);break;case 4:n.vertexAttrib4fv(H.location,Z);break;default:n.vertexAttrib1fv(H.location,Z)}}}}_()}function S(){M();for(const w in A){const b=A[w];for(const L in b){const Q=b[L];for(const R in Q)c(Q[R].object),delete Q[R];delete b[L]}delete A[w]}}function x(w){if(A[w.id]===void 0)return;const b=A[w.id];for(const L in b){const Q=b[L];for(const R in Q)c(Q[R].object),delete Q[R];delete b[L]}delete A[w.id]}function E(w){for(const b in A){const L=A[b];if(L[w.id]===void 0)continue;const Q=L[w.id];for(const R in Q)c(Q[R].object),delete Q[R];delete L[w.id]}}function M(){v(),s=!0,r!==i&&(r=i,l(r.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:M,resetDefaultState:v,dispose:S,releaseStatesOfGeometry:x,releaseStatesOfProgram:E,initAttributes:m,enableAttribute:g,disableUnusedAttributes:_}}function Zw(n,t,e){let A;function i(l){A=l}function r(l,c){n.drawArrays(A,l,c),e.update(c,A,1)}function s(l,c,u){u!==0&&(n.drawArraysInstanced(A,l,c,u),e.update(c,A,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(A,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];e.update(f,A,1)}function o(l,c,u,h){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let d=0;d<l.length;d++)s(l[d],c[d],h[d]);else{f.multiDrawArraysInstancedWEBGL(A,l,0,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=c[m]*h[m];e.update(d,A,1)}}this.setMode=i,this.render=r,this.renderInstances=s,this.renderMultiDraw=a,this.renderMultiDrawInstances=o}function qw(n,t,e,A){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(E){return!(E!==jA&&A.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const M=E===Rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Pn&&A.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Tn&&!M)}function o(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const c=o(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);const u=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),B=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=d>0,x=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:s,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:C,maxFragmentUniforms:B,vertexTextures:S,maxSamples:x}}function jw(n){const t=this;let e=null,A=0,i=!1,r=!1;const s=new $n,a=new Vt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const f=u.length!==0||h||A!==0||i;return i=h,A=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=c(u,h,0)},this.setState=function(u,h,f){const d=u.clippingPlanes,m=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!i||d===null||d.length===0||r&&!g)r?c(null):l();else{const _=r?0:A,C=_*4;let B=p.clippingState||null;o.value=B,B=c(d,h,C,f);for(let S=0;S!==C;++S)B[S]=e[S];p.clippingState=B,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}};function l(){o.value!==e&&(o.value=e,o.needsUpdate=A>0),t.numPlanes=A,t.numIntersection=0}function c(u,h,f,d){const m=u!==null?u.length:0;let g=null;if(m!==0){if(g=o.value,d!==!0||g===null){const p=f+m*4,_=h.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let C=0,B=f;C!==m;++C,B+=4)s.copy(u[C]).applyMatrix4(_,a),s.normal.toArray(g,B),g[B+3]=s.constant}o.value=g,o.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}function $w(n){let t=new WeakMap;function e(s,a){return a===Hc?s.mapping=Gr:a===Oc&&(s.mapping=kr),s}function A(s){if(s&&s.isTexture){const a=s.mapping;if(a===Hc||a===Oc)if(t.has(s)){const o=t.get(s).texture;return e(o,s.mapping)}else{const o=s.image;if(o&&o.height>0){const l=new c_(o.height);return l.fromEquirectangularTexture(n,s),t.set(s,l),s.addEventListener("dispose",i),e(l.texture,s.mapping)}else return null}}return s}function i(s){const a=s.target;a.removeEventListener("dispose",i);const o=t.get(a);o!==void 0&&(t.delete(a),o.dispose())}function r(){t=new WeakMap}return{get:A,dispose:r}}class gh extends dg{constructor(t=-1,e=1,A=1,i=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=A,this.bottom=i,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,A,i,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=A,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),A=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=A-t,s=A+t,a=i+e,o=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,s=r+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,s,a,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ur=4,Rf=[.125,.215,.35,.446,.526,.582],Li=20,Dl=new gh,Lf=new Ot;let Pl=null,Hl=0,Ol=0,Nl=!1;const Qi=(1+Math.sqrt(5))/2,pr=1/Qi,Df=[new I(-Qi,pr,0),new I(Qi,pr,0),new I(-pr,0,Qi),new I(pr,0,Qi),new I(0,Qi,-pr),new I(0,Qi,pr),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class fu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,A=.1,i=100){Pl=this._renderer.getRenderTarget(),Hl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),Nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,A,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Pl,Hl,Ol),this._renderer.xr.enabled=Nl,t.scissorTest=!1,Ra(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gr||t.mapping===kr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Pl=this._renderer.getRenderTarget(),Hl=this._renderer.getActiveCubeFace(),Ol=this._renderer.getActiveMipmapLevel(),Nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const A=e||this._allocateTargets();return this._textureToCubeUV(t,A),this._applyPMREM(A),this._cleanup(A),A}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,A={magFilter:FA,minFilter:FA,generateMipmaps:!1,type:Rn,format:jA,colorSpace:ts,depthBuffer:!1},i=Pf(t,e,A);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pf(t,e,A);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tC(r)),this._blurMaterial=eC(r,t,e)}return i}_compileMaterial(t){const e=new Jt(this._lodPlanes[0],t);this._renderer.compile(e,Dl)}_sceneToCubeUV(t,e,A,i){const a=new UA(90,1,e,A),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,h=c.toneMapping;c.getClearColor(Lf),c.toneMapping=ui,c.autoClear=!1;const f=new un({name:"PMREM.Background",side:hA,depthWrite:!1,depthTest:!1}),d=new Jt(new $i,f);let m=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,m=!0):(f.color.copy(Lf),m=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(a.up.set(0,o[p],0),a.lookAt(l[p],0,0)):_===1?(a.up.set(0,0,o[p]),a.lookAt(0,l[p],0)):(a.up.set(0,o[p],0),a.lookAt(0,0,l[p]));const C=this._cubeSize;Ra(i,_*C,p>2?C:0,C,C),c.setRenderTarget(i),m&&c.render(d,a),c.render(t,a)}d.geometry.dispose(),d.material.dispose(),c.toneMapping=h,c.autoClear=u,t.background=g}_textureToCubeUV(t,e){const A=this._renderer,i=t.mapping===Gr||t.mapping===kr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Of()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hf());const r=i?this._cubemapMaterial:this._equirectMaterial,s=new Jt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const o=this._cubeSize;Ra(e,0,0,3*o,2*o),A.setRenderTarget(e),A.render(s,Dl)}_applyPMREM(t){const e=this._renderer,A=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Df[(i-r-1)%Df.length];this._blur(t,r-1,r,s,a)}e.autoClear=A}_blur(t,e,A,i,r){const s=this._pingPongRenderTarget;this._halfBlur(t,s,e,A,i,"latitudinal",r),this._halfBlur(s,t,A,A,i,"longitudinal",r)}_halfBlur(t,e,A,i,r,s,a){const o=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,u=new Jt(this._lodPlanes[i],l),h=l.uniforms,f=this._sizeLods[A]-1,d=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Li-1),m=r/d,g=isFinite(r)?1+Math.floor(c*m):Li;g>Li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Li}`);const p=[];let _=0;for(let E=0;E<Li;++E){const M=E/m,v=Math.exp(-M*M/2);p.push(v),E===0?_+=v:E<g&&(_+=2*v)}for(let E=0;E<p.length;E++)p[E]=p[E]/_;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=s==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:C}=this;h.dTheta.value=d,h.mipInt.value=C-A;const B=this._sizeLods[i],S=3*B*(i>C-Ur?i-C+Ur:0),x=4*(this._cubeSize-B);Ra(e,S,x,3*B,2*B),o.setRenderTarget(e),o.render(u,Dl)}}function tC(n){const t=[],e=[],A=[];let i=n;const r=n-Ur+1+Rf.length;for(let s=0;s<r;s++){const a=Math.pow(2,i);e.push(a);let o=1/a;s>n-Ur?o=Rf[s-n+Ur-1]:s===0&&(o=0),A.push(o);const l=1/(a-2),c=-l,u=1+l,h=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,d=6,m=3,g=2,p=1,_=new Float32Array(m*d*f),C=new Float32Array(g*d*f),B=new Float32Array(p*d*f);for(let x=0;x<f;x++){const E=x%3*2/3-1,M=x>2?0:-1,v=[E,M,0,E+2/3,M,0,E+2/3,M+1,0,E,M,0,E+2/3,M+1,0,E,M+1,0];_.set(v,m*d*x),C.set(h,g*d*x);const w=[x,x,x,x,x,x];B.set(w,p*d*x)}const S=new Ke;S.setAttribute("position",new be(_,m)),S.setAttribute("uv",new be(C,g)),S.setAttribute("faceIndex",new be(B,p)),t.push(S),i>Ur&&i--}return{lodPlanes:t,sizeLods:e,sigmas:A}}function Pf(n,t,e){const A=new tn(n,t,e);return A.texture.mapping=Yo,A.texture.name="PMREM.cubeUv",A.scissorTest=!0,A}function Ra(n,t,e,A,i){n.viewport.set(t,e,A,i),n.scissor.set(t,e,A,i)}function eC(n,t,e){const A=new Float32Array(Li),i=new I(0,1,0);return new Re({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:A},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:mh(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function Hf(){return new Re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mh(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function Of(){return new Re({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function mh(){return`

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
	`}function AC(n){let t=new WeakMap,e=null;function A(a){if(a&&a.isTexture){const o=a.mapping,l=o===Hc||o===Oc,c=o===Gr||o===kr;if(l||c){let u=t.get(a);const h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new fu(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||c&&f&&i(f)?(e===null&&(e=new fu(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let o=0;const l=6;for(let c=0;c<l;c++)a[c]!==void 0&&o++;return o===l}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:A,dispose:s}}function nC(n){const t={};function e(A){if(t[A]!==void 0)return t[A];let i;switch(A){case"WEBGL_depth_texture":i=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=n.getExtension(A)}return t[A]=i,i}return{has:function(A){return e(A)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(A){const i=e(A);return i===null&&_s("THREE.WebGLRenderer: "+A+" extension not supported."),i}}}function iC(n,t,e,A){const i={},r=new WeakMap;function s(u){const h=u.target;h.index!==null&&t.remove(h.index);for(const d in h.attributes)t.remove(h.attributes[d]);for(const d in h.morphAttributes){const m=h.morphAttributes[d];for(let g=0,p=m.length;g<p;g++)t.remove(m[g])}h.removeEventListener("dispose",s),delete i[h.id];const f=r.get(h);f&&(t.remove(f),r.delete(h)),A.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(u,h){return i[h.id]===!0||(h.addEventListener("dispose",s),i[h.id]=!0,e.memory.geometries++),h}function o(u){const h=u.attributes;for(const d in h)t.update(h[d],n.ARRAY_BUFFER);const f=u.morphAttributes;for(const d in f){const m=f[d];for(let g=0,p=m.length;g<p;g++)t.update(m[g],n.ARRAY_BUFFER)}}function l(u){const h=[],f=u.index,d=u.attributes.position;let m=0;if(f!==null){const _=f.array;m=f.version;for(let C=0,B=_.length;C<B;C+=3){const S=_[C+0],x=_[C+1],E=_[C+2];h.push(S,x,x,E,E,S)}}else if(d!==void 0){const _=d.array;m=d.version;for(let C=0,B=_.length/3-1;C<B;C+=3){const S=C+0,x=C+1,E=C+2;h.push(S,x,x,E,E,S)}}else return;const g=new(ag(h)?hg:ug)(h,1);g.version=m;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function c(u){const h=r.get(u);if(h){const f=u.index;f!==null&&h.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:o,getWireframeAttribute:c}}function rC(n,t,e){let A;function i(h){A=h}let r,s;function a(h){r=h.type,s=h.bytesPerElement}function o(h,f){n.drawElements(A,f,r,h*s),e.update(f,A,1)}function l(h,f,d){d!==0&&(n.drawElementsInstanced(A,f,r,h*s,d),e.update(f,A,d))}function c(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(A,f,0,r,h,0,d);let g=0;for(let p=0;p<d;p++)g+=f[p];e.update(g,A,1)}function u(h,f,d,m){if(d===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)l(h[p]/s,f[p],m[p]);else{g.multiDrawElementsInstancedWEBGL(A,f,0,r,h,0,m,0,d);let p=0;for(let _=0;_<d;_++)p+=f[_]*m[_];e.update(p,A,1)}}this.setMode=i,this.setIndex=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function sC(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function A(r,s,a){switch(e.calls++,s){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:A}}function aC(n,t,e){const A=new WeakMap,i=new oe;function r(s,a,o){const l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0;let h=A.get(a);if(h===void 0||h.count!==u){let v=function(){E.dispose(),A.delete(a),a.removeEventListener("dispose",v)};h!==void 0&&h.texture.dispose();const f=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let C=0;f===!0&&(C=1),d===!0&&(C=2),m===!0&&(C=3);let B=a.attributes.position.count*C,S=1;B>t.maxTextureSize&&(S=Math.ceil(B/t.maxTextureSize),B=t.maxTextureSize);const x=new Float32Array(B*S*4*u),E=new lg(x,B,S,u);E.type=Tn,E.needsUpdate=!0;const M=C*4;for(let w=0;w<u;w++){const b=g[w],L=p[w],Q=_[w],R=B*S*4*w;for(let k=0;k<b.count;k++){const D=k*M;f===!0&&(i.fromBufferAttribute(b,k),x[R+D+0]=i.x,x[R+D+1]=i.y,x[R+D+2]=i.z,x[R+D+3]=0),d===!0&&(i.fromBufferAttribute(L,k),x[R+D+4]=i.x,x[R+D+5]=i.y,x[R+D+6]=i.z,x[R+D+7]=0),m===!0&&(i.fromBufferAttribute(Q,k),x[R+D+8]=i.x,x[R+D+9]=i.y,x[R+D+10]=i.z,x[R+D+11]=Q.itemSize===4?i.w:1)}}h={count:u,texture:E,size:new ht(B,S)},A.set(a,h),a.addEventListener("dispose",v)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",s.morphTexture,e);else{let f=0;for(let m=0;m<l.length;m++)f+=l[m];const d=a.morphTargetsRelative?1:1-f;o.getUniforms().setValue(n,"morphTargetBaseInfluence",d),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),o.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function oC(n,t,e,A){let i=new WeakMap;function r(o){const l=A.render.frame,c=o.geometry,u=t.get(o,c);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener("dispose",a),i.get(o)!==l&&(e.update(o.instanceMatrix,n.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,n.ARRAY_BUFFER),i.set(o,l))),o.isSkinnedMesh){const h=o.skeleton;i.get(h)!==l&&(h.update(),i.set(h,l))}return u}function s(){i=new WeakMap}function a(o){const l=o.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:s}}class mg extends fA{constructor(t,e,A,i,r,s,a,o,l,c=Rr){if(c!==Rr&&c!==zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");A===void 0&&c===Rr&&(A=Wi),A===void 0&&c===zr&&(A=Vr),super(null,i,r,s,a,o,c,A,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:$A,this.minFilter=o!==void 0?o:$A,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Bg=new fA,Nf=new mg(1,1),_g=new lg,vg=new JB,wg=new pg,Gf=[],kf=[],Vf=new Float32Array(16),zf=new Float32Array(9),Kf=new Float32Array(4);function ns(n,t,e){const A=n[0];if(A<=0||A>0)return n;const i=t*e;let r=Gf[i];if(r===void 0&&(r=new Float32Array(i),Gf[i]=r),t!==0){A.toArray(r,0);for(let s=1,a=0;s!==t;++s)a+=e,n[s].toArray(r,a)}return r}function Oe(n,t){if(n.length!==t.length)return!1;for(let e=0,A=n.length;e<A;e++)if(n[e]!==t[e])return!1;return!0}function Ne(n,t){for(let e=0,A=t.length;e<A;e++)n[e]=t[e]}function jo(n,t){let e=kf[t];e===void 0&&(e=new Int32Array(t),kf[t]=e);for(let A=0;A!==t;++A)e[A]=n.allocateTextureUnit();return e}function lC(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function cC(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2fv(this.addr,t),Ne(e,t)}}function uC(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;n.uniform3fv(this.addr,t),Ne(e,t)}}function hC(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4fv(this.addr,t),Ne(e,t)}}function fC(n,t){const e=this.cache,A=t.elements;if(A===void 0){if(Oe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Oe(e,A))return;Kf.set(A),n.uniformMatrix2fv(this.addr,!1,Kf),Ne(e,A)}}function dC(n,t){const e=this.cache,A=t.elements;if(A===void 0){if(Oe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Oe(e,A))return;zf.set(A),n.uniformMatrix3fv(this.addr,!1,zf),Ne(e,A)}}function pC(n,t){const e=this.cache,A=t.elements;if(A===void 0){if(Oe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Oe(e,A))return;Vf.set(A),n.uniformMatrix4fv(this.addr,!1,Vf),Ne(e,A)}}function gC(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function mC(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2iv(this.addr,t),Ne(e,t)}}function BC(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;n.uniform3iv(this.addr,t),Ne(e,t)}}function _C(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4iv(this.addr,t),Ne(e,t)}}function vC(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function wC(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2uiv(this.addr,t),Ne(e,t)}}function CC(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;n.uniform3uiv(this.addr,t),Ne(e,t)}}function xC(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4uiv(this.addr,t),Ne(e,t)}}function yC(n,t,e){const A=this.cache,i=e.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i);let r;this.type===n.SAMPLER_2D_SHADOW?(Nf.compareFunction=rg,r=Nf):r=Bg,e.setTexture2D(t||r,i)}function EC(n,t,e){const A=this.cache,i=e.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i),e.setTexture3D(t||vg,i)}function MC(n,t,e){const A=this.cache,i=e.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i),e.setTextureCube(t||wg,i)}function SC(n,t,e){const A=this.cache,i=e.allocateTextureUnit();A[0]!==i&&(n.uniform1i(this.addr,i),A[0]=i),e.setTexture2DArray(t||_g,i)}function UC(n){switch(n){case 5126:return lC;case 35664:return cC;case 35665:return uC;case 35666:return hC;case 35674:return fC;case 35675:return dC;case 35676:return pC;case 5124:case 35670:return gC;case 35667:case 35671:return mC;case 35668:case 35672:return BC;case 35669:case 35673:return _C;case 5125:return vC;case 36294:return wC;case 36295:return CC;case 36296:return xC;case 35678:case 36198:case 36298:case 36306:case 35682:return yC;case 35679:case 36299:case 36307:return EC;case 35680:case 36300:case 36308:case 36293:return MC;case 36289:case 36303:case 36311:case 36292:return SC}}function bC(n,t){n.uniform1fv(this.addr,t)}function FC(n,t){const e=ns(t,this.size,2);n.uniform2fv(this.addr,e)}function TC(n,t){const e=ns(t,this.size,3);n.uniform3fv(this.addr,e)}function QC(n,t){const e=ns(t,this.size,4);n.uniform4fv(this.addr,e)}function IC(n,t){const e=ns(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function RC(n,t){const e=ns(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function LC(n,t){const e=ns(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function DC(n,t){n.uniform1iv(this.addr,t)}function PC(n,t){n.uniform2iv(this.addr,t)}function HC(n,t){n.uniform3iv(this.addr,t)}function OC(n,t){n.uniform4iv(this.addr,t)}function NC(n,t){n.uniform1uiv(this.addr,t)}function GC(n,t){n.uniform2uiv(this.addr,t)}function kC(n,t){n.uniform3uiv(this.addr,t)}function VC(n,t){n.uniform4uiv(this.addr,t)}function zC(n,t,e){const A=this.cache,i=t.length,r=jo(e,i);Oe(A,r)||(n.uniform1iv(this.addr,r),Ne(A,r));for(let s=0;s!==i;++s)e.setTexture2D(t[s]||Bg,r[s])}function KC(n,t,e){const A=this.cache,i=t.length,r=jo(e,i);Oe(A,r)||(n.uniform1iv(this.addr,r),Ne(A,r));for(let s=0;s!==i;++s)e.setTexture3D(t[s]||vg,r[s])}function WC(n,t,e){const A=this.cache,i=t.length,r=jo(e,i);Oe(A,r)||(n.uniform1iv(this.addr,r),Ne(A,r));for(let s=0;s!==i;++s)e.setTextureCube(t[s]||wg,r[s])}function XC(n,t,e){const A=this.cache,i=t.length,r=jo(e,i);Oe(A,r)||(n.uniform1iv(this.addr,r),Ne(A,r));for(let s=0;s!==i;++s)e.setTexture2DArray(t[s]||_g,r[s])}function YC(n){switch(n){case 5126:return bC;case 35664:return FC;case 35665:return TC;case 35666:return QC;case 35674:return IC;case 35675:return RC;case 35676:return LC;case 5124:case 35670:return DC;case 35667:case 35671:return PC;case 35668:case 35672:return HC;case 35669:case 35673:return OC;case 5125:return NC;case 36294:return GC;case 36295:return kC;case 36296:return VC;case 35678:case 36198:case 36298:case 36306:case 35682:return zC;case 35679:case 36299:case 36307:return KC;case 35680:case 36300:case 36308:case 36293:return WC;case 36289:case 36303:case 36311:case 36292:return XC}}class JC{constructor(t,e,A){this.id=t,this.addr=A,this.cache=[],this.type=e.type,this.setValue=UC(e.type)}}class ZC{constructor(t,e,A){this.id=t,this.addr=A,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=YC(e.type)}}class qC{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,A){const i=this.seq;for(let r=0,s=i.length;r!==s;++r){const a=i[r];a.setValue(t,e[a.id],A)}}}const Gl=/(\w+)(\])?(\[|\.)?/g;function Wf(n,t){n.seq.push(t),n.map[t.id]=t}function jC(n,t,e){const A=n.name,i=A.length;for(Gl.lastIndex=0;;){const r=Gl.exec(A),s=Gl.lastIndex;let a=r[1];const o=r[2]==="]",l=r[3];if(o&&(a=a|0),l===void 0||l==="["&&s+2===i){Wf(e,l===void 0?new JC(a,n,t):new ZC(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new qC(a),Wf(e,u)),e=u}}}class _o{constructor(t,e){this.seq=[],this.map={};const A=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<A;++i){const r=t.getActiveUniform(e,i),s=t.getUniformLocation(e,r.name);jC(r,s,this)}}setValue(t,e,A,i){const r=this.map[e];r!==void 0&&r.setValue(t,A,i)}setOptional(t,e,A){const i=e[A];i!==void 0&&this.setValue(t,A,i)}static upload(t,e,A,i){for(let r=0,s=e.length;r!==s;++r){const a=e[r],o=A[a.id];o.needsUpdate!==!1&&a.setValue(t,o.value,i)}}static seqWithValue(t,e){const A=[];for(let i=0,r=t.length;i!==r;++i){const s=t[i];s.id in e&&A.push(s)}return A}}function Xf(n,t,e){const A=n.createShader(t);return n.shaderSource(A,e),n.compileShader(A),A}const $C=37297;let tx=0;function ex(n,t){const e=n.split(`
`),A=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let s=i;s<r;s++){const a=s+1;A.push(`${a===t?">":" "} ${a}: ${e[s]}`)}return A.join(`
`)}const Yf=new Vt;function Ax(n){jt._getMatrix(Yf,jt.workingColorSpace,n);const t=`mat3( ${Yf.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(n)){case Jo:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Jf(n,t,e){const A=n.getShaderParameter(t,n.COMPILE_STATUS),i=n.getShaderInfoLog(t).trim();if(A&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const s=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+ex(n.getShaderSource(t),s)}else return i}function nx(n,t){const e=Ax(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ix(n,t){let e;switch(t){case kp:e="Linear";break;case Vp:e="Reinhard";break;case zp:e="Cineon";break;case sh:e="ACESFilmic";break;case Kp:e="AgX";break;case Wp:e="Neutral";break;case fB:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const La=new I;function rx(){jt.getLuminanceCoefficients(La);const n=La.x.toFixed(4),t=La.y.toFixed(4),e=La.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function ax(n){const t=[];for(const e in n){const A=n[e];A!==!1&&t.push("#define "+e+" "+A)}return t.join(`
`)}function ox(n,t){const e={},A=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let i=0;i<A;i++){const r=n.getActiveAttrib(t,i),s=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[s]={type:r.type,location:n.getAttribLocation(t,s),locationSize:a}}return e}function vs(n){return n!==""}function Zf(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const lx=/^[ \t]*#include +<([\w\d./]+)>/gm;function du(n){return n.replace(lx,ux)}const cx=new Map;function ux(n,t){let e=Kt[t];if(e===void 0){const A=cx.get(t);if(A!==void 0)e=Kt[A],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,A);else throw new Error("Can not resolve #include <"+t+">")}return du(e)}const hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jf(n){return n.replace(hx,fx)}function fx(n,t,e,A){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=A.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function $f(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function dx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Np?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===W0?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===En&&(t="SHADOWMAP_TYPE_VSM"),t}function px(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Gr:case kr:t="ENVMAP_TYPE_CUBE";break;case Yo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function gx(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case kr:t="ENVMAP_MODE_REFRACTION";break}return t}function mx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Gp:t="ENVMAP_BLENDING_MULTIPLY";break;case uB:t="ENVMAP_BLENDING_MIX";break;case hB:t="ENVMAP_BLENDING_ADD";break}return t}function Bx(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,A=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:A,maxMip:e}}function _x(n,t,e,A){const i=n.getContext(),r=e.defines;let s=e.vertexShader,a=e.fragmentShader;const o=dx(e),l=px(e),c=gx(e),u=mx(e),h=Bx(e),f=sx(e),d=ax(r),m=i.createProgram();let g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(vs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(vs).join(`
`),p.length>0&&(p+=`
`)):(g=[$f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),p=[$f(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?Kt.tonemapping_pars_fragment:"",e.toneMapping!==ui?ix("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,nx("linearToOutputTexel",e.outputColorSpace),rx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vs).join(`
`)),s=du(s),s=Zf(s,e),s=qf(s,e),a=du(a),a=Zf(a,e),a=qf(a,e),s=jf(s),a=jf(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===hf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const C=_+g+s,B=_+p+a,S=Xf(i,i.VERTEX_SHADER,C),x=Xf(i,i.FRAGMENT_SHADER,B);i.attachShader(m,S),i.attachShader(m,x),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function E(b){if(n.debug.checkShaderErrors){const L=i.getProgramInfoLog(m).trim(),Q=i.getShaderInfoLog(S).trim(),R=i.getShaderInfoLog(x).trim();let k=!0,D=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,m,S,x);else{const P=Jf(i,S,"vertex"),H=Jf(i,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+L+`
`+P+`
`+H)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(Q===""||R==="")&&(D=!1);D&&(b.diagnostics={runnable:k,programLog:L,vertexShader:{log:Q,prefix:g},fragmentShader:{log:R,prefix:p}})}i.deleteShader(S),i.deleteShader(x),M=new _o(i,m),v=ox(i,m)}let M;this.getUniforms=function(){return M===void 0&&E(this),M};let v;this.getAttributes=function(){return v===void 0&&E(this),v};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(m,$C)),w},this.destroy=function(){A.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=x,this}let vx=0;class wx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,A=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(A),s=this._getShaderCacheForMaterial(t);return s.has(i)===!1&&(s.add(i),i.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const A of e)A.usedTimes--,A.usedTimes===0&&this.shaderCache.delete(A.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let A=e.get(t);return A===void 0&&(A=new Set,e.set(t,A)),A}_getShaderStage(t){const e=this.shaderCache;let A=e.get(t);return A===void 0&&(A=new Cx(t),e.set(t,A)),A}}class Cx{constructor(t){this.id=vx++,this.code=t,this.usedTimes=0}}function xx(n,t,e,A,i,r,s){const a=new dh,o=new wx,l=new Set,c=[],u=i.logarithmicDepthBuffer,h=i.vertexTextures;let f=i.precision;const d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,w,b,L,Q){const R=L.fog,k=Q.geometry,D=v.isMeshStandardMaterial?L.environment:null,P=(v.isMeshStandardMaterial?e:t).get(v.envMap||D),H=P&&P.mapping===Yo?P.image.height:null,V=d[v.type];v.precision!==null&&(f=i.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));const Z=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,it=Z!==void 0?Z.length:0;let mt=0;k.morphAttributes.position!==void 0&&(mt=1),k.morphAttributes.normal!==void 0&&(mt=2),k.morphAttributes.color!==void 0&&(mt=3);let ft,K,J,dt;if(V){const ne=sn[V];ft=ne.vertexShader,K=ne.fragmentShader}else ft=v.vertexShader,K=v.fragmentShader,o.update(v),J=o.getVertexShaderID(v),dt=o.getFragmentShaderID(v);const nt=n.getRenderTarget(),Bt=n.state.buffers.depth.getReversed(),Dt=Q.isInstancedMesh===!0,At=Q.isBatchedMesh===!0,ct=!!v.map,W=!!v.matcap,rt=!!P,T=!!v.aoMap,_t=!!v.lightMap,at=!!v.bumpMap,j=!!v.normalMap,tt=!!v.displacementMap,ut=!!v.emissiveMap,lt=!!v.metalnessMap,F=!!v.roughnessMap,y=v.anisotropy>0,z=v.clearcoat>0,q=v.dispersion>0,st=v.iridescence>0,et=v.sheen>0,Tt=v.transmission>0,wt=y&&!!v.anisotropyMap,Ut=z&&!!v.clearcoatMap,Xt=z&&!!v.clearcoatNormalMap,pt=z&&!!v.clearcoatRoughnessMap,bt=st&&!!v.iridescenceMap,Pt=st&&!!v.iridescenceThicknessMap,Ht=et&&!!v.sheenColorMap,Ft=et&&!!v.sheenRoughnessMap,qt=!!v.specularMap,zt=!!v.specularColorMap,ue=!!v.specularIntensityMap,O=Tt&&!!v.transmissionMap,Ct=Tt&&!!v.thicknessMap,$=!!v.gradientMap,ot=!!v.alphaMap,Mt=v.alphaTest>0,yt=!!v.alphaHash,Gt=!!v.extensions;let ye=ui;v.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(ye=n.toneMapping);const Je={shaderID:V,shaderType:v.type,shaderName:v.name,vertexShader:ft,fragmentShader:K,defines:v.defines,customVertexShaderID:J,customFragmentShaderID:dt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:At,batchingColor:At&&Q._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&Q.instanceColor!==null,instancingMorph:Dt&&Q.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:nt===null?n.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ts,alphaToCoverage:!!v.alphaToCoverage,map:ct,matcap:W,envMap:rt,envMapMode:rt&&P.mapping,envMapCubeUVHeight:H,aoMap:T,lightMap:_t,bumpMap:at,normalMap:j,displacementMap:h&&tt,emissiveMap:ut,normalMapObjectSpace:j&&v.normalMapType===mB,normalMapTangentSpace:j&&v.normalMapType===ig,metalnessMap:lt,roughnessMap:F,anisotropy:y,anisotropyMap:wt,clearcoat:z,clearcoatMap:Ut,clearcoatNormalMap:Xt,clearcoatRoughnessMap:pt,dispersion:q,iridescence:st,iridescenceMap:bt,iridescenceThicknessMap:Pt,sheen:et,sheenColorMap:Ht,sheenRoughnessMap:Ft,specularMap:qt,specularColorMap:zt,specularIntensityMap:ue,transmission:Tt,transmissionMap:O,thicknessMap:Ct,gradientMap:$,opaque:v.transparent===!1&&v.blending===ci&&v.alphaToCoverage===!1,alphaMap:ot,alphaTest:Mt,alphaHash:yt,combine:v.combine,mapUv:ct&&m(v.map.channel),aoMapUv:T&&m(v.aoMap.channel),lightMapUv:_t&&m(v.lightMap.channel),bumpMapUv:at&&m(v.bumpMap.channel),normalMapUv:j&&m(v.normalMap.channel),displacementMapUv:tt&&m(v.displacementMap.channel),emissiveMapUv:ut&&m(v.emissiveMap.channel),metalnessMapUv:lt&&m(v.metalnessMap.channel),roughnessMapUv:F&&m(v.roughnessMap.channel),anisotropyMapUv:wt&&m(v.anisotropyMap.channel),clearcoatMapUv:Ut&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&m(v.sheenRoughnessMap.channel),specularMapUv:qt&&m(v.specularMap.channel),specularColorMapUv:zt&&m(v.specularColorMap.channel),specularIntensityMapUv:ue&&m(v.specularIntensityMap.channel),transmissionMapUv:O&&m(v.transmissionMap.channel),thicknessMapUv:Ct&&m(v.thicknessMap.channel),alphaMapUv:ot&&m(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(j||y),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!k.attributes.uv&&(ct||ot),fog:!!R,useFog:v.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Bt,skinning:Q.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:mt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:ye,decodeVideoTexture:ct&&v.map.isVideoTexture===!0&&jt.getTransfer(v.map.colorSpace)===ie,decodeVideoTextureEmissive:ut&&v.emissiveMap.isVideoTexture===!0&&jt.getTransfer(v.emissiveMap.colorSpace)===ie,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===bn,flipSided:v.side===hA,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Gt&&v.extensions.clipCullDistance===!0&&A.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&v.extensions.multiDraw===!0||At)&&A.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:A.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Je.vertexUv1s=l.has(1),Je.vertexUv2s=l.has(2),Je.vertexUv3s=l.has(3),l.clear(),Je}function p(v){const w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(const b in v.defines)w.push(b),w.push(v.defines[b]);return v.isRawShaderMaterial===!1&&(_(w,v),C(w,v),w.push(n.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function _(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function C(v,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),v.push(a.mask)}function B(v){const w=d[v.type];let b;if(w){const L=sn[w];b=Xs.clone(L.uniforms)}else b=v.uniforms;return b}function S(v,w){let b;for(let L=0,Q=c.length;L<Q;L++){const R=c[L];if(R.cacheKey===w){b=R,++b.usedTimes;break}}return b===void 0&&(b=new _x(n,w,v,r),c.push(b)),b}function x(v){if(--v.usedTimes===0){const w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),v.destroy()}}function E(v){o.remove(v)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:B,acquireProgram:S,releaseProgram:x,releaseShaderCache:E,programs:c,dispose:M}}function yx(){let n=new WeakMap;function t(s){return n.has(s)}function e(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function A(s){n.delete(s)}function i(s,a,o){n.get(s)[a]=o}function r(){n=new WeakMap}return{has:t,get:e,remove:A,update:i,dispose:r}}function Ex(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function td(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ed(){const n=[];let t=0;const e=[],A=[],i=[];function r(){t=0,e.length=0,A.length=0,i.length=0}function s(u,h,f,d,m,g){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:h,material:f,groupOrder:d,renderOrder:u.renderOrder,z:m,group:g},n[t]=p):(p.id=u.id,p.object=u,p.geometry=h,p.material=f,p.groupOrder=d,p.renderOrder=u.renderOrder,p.z=m,p.group=g),t++,p}function a(u,h,f,d,m,g){const p=s(u,h,f,d,m,g);f.transmission>0?A.push(p):f.transparent===!0?i.push(p):e.push(p)}function o(u,h,f,d,m,g){const p=s(u,h,f,d,m,g);f.transmission>0?A.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,h){e.length>1&&e.sort(u||Ex),A.length>1&&A.sort(h||td),i.length>1&&i.sort(h||td)}function c(){for(let u=t,h=n.length;u<h;u++){const f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:A,transparent:i,init:r,push:a,unshift:o,finish:c,sort:l}}function Mx(){let n=new WeakMap;function t(A,i){const r=n.get(A);let s;return r===void 0?(s=new ed,n.set(A,[s])):i>=r.length?(s=new ed,r.push(s)):s=r[i],s}function e(){n=new WeakMap}return{get:t,dispose:e}}function Sx(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Ot};break;case"SpotLight":e={position:new I,direction:new I,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new I,halfWidth:new I,halfHeight:new I};break}return n[t.id]=e,e}}}function Ux(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let bx=0;function Fx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Tx(n){const t=new Sx,e=Ux(),A={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)A.probe.push(new I);const i=new I,r=new pe,s=new pe;function a(l){let c=0,u=0,h=0;for(let v=0;v<9;v++)A.probe[v].set(0,0,0);let f=0,d=0,m=0,g=0,p=0,_=0,C=0,B=0,S=0,x=0,E=0;l.sort(Fx);for(let v=0,w=l.length;v<w;v++){const b=l[v],L=b.color,Q=b.intensity,R=b.distance,k=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)c+=L.r*Q,u+=L.g*Q,h+=L.b*Q;else if(b.isLightProbe){for(let D=0;D<9;D++)A.probe[D].addScaledVector(b.sh.coefficients[D],Q);E++}else if(b.isDirectionalLight){const D=t.get(b);if(D.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const P=b.shadow,H=e.get(b);H.shadowIntensity=P.intensity,H.shadowBias=P.bias,H.shadowNormalBias=P.normalBias,H.shadowRadius=P.radius,H.shadowMapSize=P.mapSize,A.directionalShadow[f]=H,A.directionalShadowMap[f]=k,A.directionalShadowMatrix[f]=b.shadow.matrix,_++}A.directional[f]=D,f++}else if(b.isSpotLight){const D=t.get(b);D.position.setFromMatrixPosition(b.matrixWorld),D.color.copy(L).multiplyScalar(Q),D.distance=R,D.coneCos=Math.cos(b.angle),D.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),D.decay=b.decay,A.spot[m]=D;const P=b.shadow;if(b.map&&(A.spotLightMap[S]=b.map,S++,P.updateMatrices(b),b.castShadow&&x++),A.spotLightMatrix[m]=P.matrix,b.castShadow){const H=e.get(b);H.shadowIntensity=P.intensity,H.shadowBias=P.bias,H.shadowNormalBias=P.normalBias,H.shadowRadius=P.radius,H.shadowMapSize=P.mapSize,A.spotShadow[m]=H,A.spotShadowMap[m]=k,B++}m++}else if(b.isRectAreaLight){const D=t.get(b);D.color.copy(L).multiplyScalar(Q),D.halfWidth.set(b.width*.5,0,0),D.halfHeight.set(0,b.height*.5,0),A.rectArea[g]=D,g++}else if(b.isPointLight){const D=t.get(b);if(D.color.copy(b.color).multiplyScalar(b.intensity),D.distance=b.distance,D.decay=b.decay,b.castShadow){const P=b.shadow,H=e.get(b);H.shadowIntensity=P.intensity,H.shadowBias=P.bias,H.shadowNormalBias=P.normalBias,H.shadowRadius=P.radius,H.shadowMapSize=P.mapSize,H.shadowCameraNear=P.camera.near,H.shadowCameraFar=P.camera.far,A.pointShadow[d]=H,A.pointShadowMap[d]=k,A.pointShadowMatrix[d]=b.shadow.matrix,C++}A.point[d]=D,d++}else if(b.isHemisphereLight){const D=t.get(b);D.skyColor.copy(b.color).multiplyScalar(Q),D.groundColor.copy(b.groundColor).multiplyScalar(Q),A.hemi[p]=D,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(A.rectAreaLTC1=vt.LTC_FLOAT_1,A.rectAreaLTC2=vt.LTC_FLOAT_2):(A.rectAreaLTC1=vt.LTC_HALF_1,A.rectAreaLTC2=vt.LTC_HALF_2)),A.ambient[0]=c,A.ambient[1]=u,A.ambient[2]=h;const M=A.hash;(M.directionalLength!==f||M.pointLength!==d||M.spotLength!==m||M.rectAreaLength!==g||M.hemiLength!==p||M.numDirectionalShadows!==_||M.numPointShadows!==C||M.numSpotShadows!==B||M.numSpotMaps!==S||M.numLightProbes!==E)&&(A.directional.length=f,A.spot.length=m,A.rectArea.length=g,A.point.length=d,A.hemi.length=p,A.directionalShadow.length=_,A.directionalShadowMap.length=_,A.pointShadow.length=C,A.pointShadowMap.length=C,A.spotShadow.length=B,A.spotShadowMap.length=B,A.directionalShadowMatrix.length=_,A.pointShadowMatrix.length=C,A.spotLightMatrix.length=B+S-x,A.spotLightMap.length=S,A.numSpotLightShadowsWithMaps=x,A.numLightProbes=E,M.directionalLength=f,M.pointLength=d,M.spotLength=m,M.rectAreaLength=g,M.hemiLength=p,M.numDirectionalShadows=_,M.numPointShadows=C,M.numSpotShadows=B,M.numSpotMaps=S,M.numLightProbes=E,A.version=bx++)}function o(l,c){let u=0,h=0,f=0,d=0,m=0;const g=c.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){const C=l[p];if(C.isDirectionalLight){const B=A.directional[u];B.direction.setFromMatrixPosition(C.matrixWorld),i.setFromMatrixPosition(C.target.matrixWorld),B.direction.sub(i),B.direction.transformDirection(g),u++}else if(C.isSpotLight){const B=A.spot[f];B.position.setFromMatrixPosition(C.matrixWorld),B.position.applyMatrix4(g),B.direction.setFromMatrixPosition(C.matrixWorld),i.setFromMatrixPosition(C.target.matrixWorld),B.direction.sub(i),B.direction.transformDirection(g),f++}else if(C.isRectAreaLight){const B=A.rectArea[d];B.position.setFromMatrixPosition(C.matrixWorld),B.position.applyMatrix4(g),s.identity(),r.copy(C.matrixWorld),r.premultiply(g),s.extractRotation(r),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),B.halfWidth.applyMatrix4(s),B.halfHeight.applyMatrix4(s),d++}else if(C.isPointLight){const B=A.point[h];B.position.setFromMatrixPosition(C.matrixWorld),B.position.applyMatrix4(g),h++}else if(C.isHemisphereLight){const B=A.hemi[m];B.direction.setFromMatrixPosition(C.matrixWorld),B.direction.transformDirection(g),m++}}}return{setup:a,setupView:o,state:A}}function Ad(n){const t=new Tx(n),e=[],A=[];function i(c){l.camera=c,e.length=0,A.length=0}function r(c){e.push(c)}function s(c){A.push(c)}function a(){t.setup(e)}function o(c){t.setupView(e,c)}const l={lightsArray:e,shadowsArray:A,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:o,pushLight:r,pushShadow:s}}function Qx(n){let t=new WeakMap;function e(i,r=0){const s=t.get(i);let a;return s===void 0?(a=new Ad(n),t.set(i,[a])):r>=s.length?(a=new Ad(n),s.push(a)):a=s[r],a}function A(){t=new WeakMap}return{get:e,dispose:A}}class Ix extends es{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=pB,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Rx extends es{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dx=`uniform sampler2D shadow_pass;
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
}`;function Px(n,t,e){let A=new ph;const i=new ht,r=new ht,s=new oe,a=new Ix({depthPacking:gB}),o=new Rx,l={},c=e.maxTextureSize,u={[gi]:hA,[hA]:gi,[bn]:bn},h=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Lx,fragmentShader:Dx}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const d=new Ke;d.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new Jt(d,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Np;let p=this.type;this.render=function(x,E,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||x.length===0)return;const v=n.getRenderTarget(),w=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),L=n.state;L.setBlending(In),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const Q=p!==En&&this.type===En,R=p===En&&this.type!==En;for(let k=0,D=x.length;k<D;k++){const P=x[k],H=P.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",P,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const V=H.getFrameExtents();if(i.multiply(V),r.copy(H.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(r.x=Math.floor(c/V.x),i.x=r.x*V.x,H.mapSize.x=r.x),i.y>c&&(r.y=Math.floor(c/V.y),i.y=r.y*V.y,H.mapSize.y=r.y)),H.map===null||Q===!0||R===!0){const it=this.type!==En?{minFilter:$A,magFilter:$A}:{};H.map!==null&&H.map.dispose(),H.map=new tn(i.x,i.y,it),H.map.texture.name=P.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();const Z=H.getViewportCount();for(let it=0;it<Z;it++){const mt=H.getViewport(it);s.set(r.x*mt.x,r.y*mt.y,r.x*mt.z,r.y*mt.w),L.viewport(s),H.updateMatrices(P,it),A=H.getFrustum(),B(E,M,H.camera,P,this.type)}H.isPointLightShadow!==!0&&this.type===En&&_(H,M),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(v,w,b)};function _(x,E){const M=t.update(m);h.defines.VSM_SAMPLES!==x.blurSamples&&(h.defines.VSM_SAMPLES=x.blurSamples,f.defines.VSM_SAMPLES=x.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new tn(i.x,i.y)),h.uniforms.shadow_pass.value=x.map.texture,h.uniforms.resolution.value=x.mapSize,h.uniforms.radius.value=x.radius,n.setRenderTarget(x.mapPass),n.clear(),n.renderBufferDirect(E,null,M,h,m,null),f.uniforms.shadow_pass.value=x.mapPass.texture,f.uniforms.resolution.value=x.mapSize,f.uniforms.radius.value=x.radius,n.setRenderTarget(x.map),n.clear(),n.renderBufferDirect(E,null,M,f,m,null)}function C(x,E,M,v){let w=null;const b=M.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(b!==void 0)w=b;else if(w=M.isPointLight===!0?o:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const L=w.uuid,Q=E.uuid;let R=l[L];R===void 0&&(R={},l[L]=R);let k=R[Q];k===void 0&&(k=w.clone(),R[Q]=k,E.addEventListener("dispose",S)),w=k}if(w.visible=E.visible,w.wireframe=E.wireframe,v===En?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:u[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,M.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const L=n.properties.get(w);L.light=M}return w}function B(x,E,M,v,w){if(x.visible===!1)return;if(x.layers.test(E.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&w===En)&&(!x.frustumCulled||A.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,x.matrixWorld);const Q=t.update(x),R=x.material;if(Array.isArray(R)){const k=Q.groups;for(let D=0,P=k.length;D<P;D++){const H=k[D],V=R[H.materialIndex];if(V&&V.visible){const Z=C(x,V,v,w);x.onBeforeShadow(n,x,E,M,Q,Z,H),n.renderBufferDirect(M,null,Q,Z,x,H),x.onAfterShadow(n,x,E,M,Q,Z,H)}}}else if(R.visible){const k=C(x,R,v,w);x.onBeforeShadow(n,x,E,M,Q,k,null),n.renderBufferDirect(M,null,Q,k,x,null),x.onAfterShadow(n,x,E,M,Q,k,null)}}const L=x.children;for(let Q=0,R=L.length;Q<R;Q++)B(L[Q],E,M,v,w)}function S(x){x.target.removeEventListener("dispose",S);for(const M in l){const v=l[M],w=x.target.uuid;w in v&&(v[w].dispose(),delete v[w])}}}const Hx={[Tc]:Qc,[Ic]:Dc,[Rc]:Pc,[Nr]:Lc,[Qc]:Tc,[Dc]:Ic,[Pc]:Rc,[Lc]:Nr};function Ox(n,t){function e(){let O=!1;const Ct=new oe;let $=null;const ot=new oe(0,0,0,0);return{setMask:function(Mt){$!==Mt&&!O&&(n.colorMask(Mt,Mt,Mt,Mt),$=Mt)},setLocked:function(Mt){O=Mt},setClear:function(Mt,yt,Gt,ye,Je){Je===!0&&(Mt*=ye,yt*=ye,Gt*=ye),Ct.set(Mt,yt,Gt,ye),ot.equals(Ct)===!1&&(n.clearColor(Mt,yt,Gt,ye),ot.copy(Ct))},reset:function(){O=!1,$=null,ot.set(-1,0,0,0)}}}function A(){let O=!1,Ct=!1,$=null,ot=null,Mt=null;return{setReversed:function(yt){if(Ct!==yt){const Gt=t.get("EXT_clip_control");Ct?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);const ye=Mt;Mt=null,this.setClear(ye)}Ct=yt},getReversed:function(){return Ct},setTest:function(yt){yt?nt(n.DEPTH_TEST):Bt(n.DEPTH_TEST)},setMask:function(yt){$!==yt&&!O&&(n.depthMask(yt),$=yt)},setFunc:function(yt){if(Ct&&(yt=Hx[yt]),ot!==yt){switch(yt){case Tc:n.depthFunc(n.NEVER);break;case Qc:n.depthFunc(n.ALWAYS);break;case Ic:n.depthFunc(n.LESS);break;case Nr:n.depthFunc(n.LEQUAL);break;case Rc:n.depthFunc(n.EQUAL);break;case Lc:n.depthFunc(n.GEQUAL);break;case Dc:n.depthFunc(n.GREATER);break;case Pc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ot=yt}},setLocked:function(yt){O=yt},setClear:function(yt){Mt!==yt&&(Ct&&(yt=1-yt),n.clearDepth(yt),Mt=yt)},reset:function(){O=!1,$=null,ot=null,Mt=null,Ct=!1}}}function i(){let O=!1,Ct=null,$=null,ot=null,Mt=null,yt=null,Gt=null,ye=null,Je=null;return{setTest:function(ne){O||(ne?nt(n.STENCIL_TEST):Bt(n.STENCIL_TEST))},setMask:function(ne){Ct!==ne&&!O&&(n.stencilMask(ne),Ct=ne)},setFunc:function(ne,KA,gn){($!==ne||ot!==KA||Mt!==gn)&&(n.stencilFunc(ne,KA,gn),$=ne,ot=KA,Mt=gn)},setOp:function(ne,KA,gn){(yt!==ne||Gt!==KA||ye!==gn)&&(n.stencilOp(ne,KA,gn),yt=ne,Gt=KA,ye=gn)},setLocked:function(ne){O=ne},setClear:function(ne){Je!==ne&&(n.clearStencil(ne),Je=ne)},reset:function(){O=!1,Ct=null,$=null,ot=null,Mt=null,yt=null,Gt=null,ye=null,Je=null}}}const r=new e,s=new A,a=new i,o=new WeakMap,l=new WeakMap;let c={},u={},h=new WeakMap,f=[],d=null,m=!1,g=null,p=null,_=null,C=null,B=null,S=null,x=null,E=new Ot(0,0,0),M=0,v=!1,w=null,b=null,L=null,Q=null,R=null;const k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,P=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(H)[1]),D=P>=1):H.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),D=P>=2);let V=null,Z={};const it=n.getParameter(n.SCISSOR_BOX),mt=n.getParameter(n.VIEWPORT),ft=new oe().fromArray(it),K=new oe().fromArray(mt);function J(O,Ct,$,ot){const Mt=new Uint8Array(4),yt=n.createTexture();n.bindTexture(O,yt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Gt=0;Gt<$;Gt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(Ct,0,n.RGBA,1,1,ot,0,n.RGBA,n.UNSIGNED_BYTE,Mt):n.texImage2D(Ct+Gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Mt);return yt}const dt={};dt[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),dt[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),dt[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),nt(n.DEPTH_TEST),s.setFunc(Nr),at(!1),j(af),nt(n.CULL_FACE),T(In);function nt(O){c[O]!==!0&&(n.enable(O),c[O]=!0)}function Bt(O){c[O]!==!1&&(n.disable(O),c[O]=!1)}function Dt(O,Ct){return u[O]!==Ct?(n.bindFramebuffer(O,Ct),u[O]=Ct,O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Ct),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Ct),!0):!1}function At(O,Ct){let $=f,ot=!1;if(O){$=h.get(Ct),$===void 0&&($=[],h.set(Ct,$));const Mt=O.textures;if($.length!==Mt.length||$[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,Gt=Mt.length;yt<Gt;yt++)$[yt]=n.COLOR_ATTACHMENT0+yt;$.length=Mt.length,ot=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,ot=!0);ot&&n.drawBuffers($)}function ct(O){return d!==O?(n.useProgram(O),d=O,!0):!1}const W={[Ri]:n.FUNC_ADD,[Y0]:n.FUNC_SUBTRACT,[J0]:n.FUNC_REVERSE_SUBTRACT};W[Z0]=n.MIN,W[q0]=n.MAX;const rt={[j0]:n.ZERO,[$0]:n.ONE,[tB]:n.SRC_COLOR,[bc]:n.SRC_ALPHA,[sB]:n.SRC_ALPHA_SATURATE,[iB]:n.DST_COLOR,[AB]:n.DST_ALPHA,[eB]:n.ONE_MINUS_SRC_COLOR,[Fc]:n.ONE_MINUS_SRC_ALPHA,[rB]:n.ONE_MINUS_DST_COLOR,[nB]:n.ONE_MINUS_DST_ALPHA,[aB]:n.CONSTANT_COLOR,[oB]:n.ONE_MINUS_CONSTANT_COLOR,[lB]:n.CONSTANT_ALPHA,[cB]:n.ONE_MINUS_CONSTANT_ALPHA};function T(O,Ct,$,ot,Mt,yt,Gt,ye,Je,ne){if(O===In){m===!0&&(Bt(n.BLEND),m=!1);return}if(m===!1&&(nt(n.BLEND),m=!0),O!==X0){if(O!==g||ne!==v){if((p!==Ri||B!==Ri)&&(n.blendEquation(n.FUNC_ADD),p=Ri,B=Ri),ne)switch(O){case ci:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mi:n.blendFunc(n.ONE,n.ONE);break;case of:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ci:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mi:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case of:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case lf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}_=null,C=null,S=null,x=null,E.set(0,0,0),M=0,g=O,v=ne}return}Mt=Mt||Ct,yt=yt||$,Gt=Gt||ot,(Ct!==p||Mt!==B)&&(n.blendEquationSeparate(W[Ct],W[Mt]),p=Ct,B=Mt),($!==_||ot!==C||yt!==S||Gt!==x)&&(n.blendFuncSeparate(rt[$],rt[ot],rt[yt],rt[Gt]),_=$,C=ot,S=yt,x=Gt),(ye.equals(E)===!1||Je!==M)&&(n.blendColor(ye.r,ye.g,ye.b,Je),E.copy(ye),M=Je),g=O,v=!1}function _t(O,Ct){O.side===bn?Bt(n.CULL_FACE):nt(n.CULL_FACE);let $=O.side===hA;Ct&&($=!$),at($),O.blending===ci&&O.transparent===!1?T(In):T(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),s.setFunc(O.depthFunc),s.setTest(O.depthTest),s.setMask(O.depthWrite),r.setMask(O.colorWrite);const ot=O.stencilWrite;a.setTest(ot),ot&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ut(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?nt(n.SAMPLE_ALPHA_TO_COVERAGE):Bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function at(O){w!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),w=O)}function j(O){O!==z0?(nt(n.CULL_FACE),O!==b&&(O===af?n.cullFace(n.BACK):O===K0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Bt(n.CULL_FACE),b=O}function tt(O){O!==L&&(D&&n.lineWidth(O),L=O)}function ut(O,Ct,$){O?(nt(n.POLYGON_OFFSET_FILL),(Q!==Ct||R!==$)&&(n.polygonOffset(Ct,$),Q=Ct,R=$)):Bt(n.POLYGON_OFFSET_FILL)}function lt(O){O?nt(n.SCISSOR_TEST):Bt(n.SCISSOR_TEST)}function F(O){O===void 0&&(O=n.TEXTURE0+k-1),V!==O&&(n.activeTexture(O),V=O)}function y(O,Ct,$){$===void 0&&(V===null?$=n.TEXTURE0+k-1:$=V);let ot=Z[$];ot===void 0&&(ot={type:void 0,texture:void 0},Z[$]=ot),(ot.type!==O||ot.texture!==Ct)&&(V!==$&&(n.activeTexture($),V=$),n.bindTexture(O,Ct||dt[O]),ot.type=O,ot.texture=Ct)}function z(){const O=Z[V];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function st(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function et(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Tt(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function wt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ut(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Xt(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pt(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function bt(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pt(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ht(O){ft.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),ft.copy(O))}function Ft(O){K.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),K.copy(O))}function qt(O,Ct){let $=l.get(Ct);$===void 0&&($=new WeakMap,l.set(Ct,$));let ot=$.get(O);ot===void 0&&(ot=n.getUniformBlockIndex(Ct,O.name),$.set(O,ot))}function zt(O,Ct){const ot=l.get(Ct).get(O);o.get(Ct)!==ot&&(n.uniformBlockBinding(Ct,ot,O.__bindingPointIndex),o.set(Ct,ot))}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},V=null,Z={},u={},h=new WeakMap,f=[],d=null,m=!1,g=null,p=null,_=null,C=null,B=null,S=null,x=null,E=new Ot(0,0,0),M=0,v=!1,w=null,b=null,L=null,Q=null,R=null,ft.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),a.reset()}return{buffers:{color:r,depth:s,stencil:a},enable:nt,disable:Bt,bindFramebuffer:Dt,drawBuffers:At,useProgram:ct,setBlending:T,setMaterial:_t,setFlipSided:at,setCullFace:j,setLineWidth:tt,setPolygonOffset:ut,setScissorTest:lt,activeTexture:F,bindTexture:y,unbindTexture:z,compressedTexImage2D:q,compressedTexImage3D:st,texImage2D:bt,texImage3D:Pt,updateUBOMapping:qt,uniformBlockBinding:zt,texStorage2D:Xt,texStorage3D:pt,texSubImage2D:et,texSubImage3D:Tt,compressedTexSubImage2D:wt,compressedTexSubImage3D:Ut,scissor:Ht,viewport:Ft,reset:ue}}function nd(n,t,e,A){const i=Nx(A);switch(e){case qp:return n*t;case $p:return n*t;case tg:return n*t*2;case eg:return n*t/i.components*i.byteLength;case ch:return n*t/i.components*i.byteLength;case Ag:return n*t*2/i.components*i.byteLength;case uh:return n*t*2/i.components*i.byteLength;case jp:return n*t*3/i.components*i.byteLength;case jA:return n*t*4/i.components*i.byteLength;case hh:return n*t*4/i.components*i.byteLength;case fo:case po:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case go:case mo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case kc:case zc:return Math.max(n,16)*Math.max(t,8)/4;case Gc:case Vc:return Math.max(n,8)*Math.max(t,8)/2;case Kc:case Wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case qc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case jc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case $c:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case tu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case eu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Au:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case nu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case iu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ru:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case su:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case au:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Bo:case ou:case lu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ng:case cu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case uu:case hu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Nx(n){switch(n){case Pn:case Yp:return{byteLength:1,components:1};case Ks:case Jp:case Rn:return{byteLength:2,components:1};case oh:case lh:return{byteLength:2,components:4};case Wi:case ah:case Tn:return{byteLength:4,components:1};case Zp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Gx(n,t,e,A,i,r,s){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ht,c=new WeakMap;let u;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(F,y){return f?new OffscreenCanvas(F,y):Uo("canvas")}function m(F,y,z){let q=1;const st=lt(F);if((st.width>z||st.height>z)&&(q=z/Math.max(st.width,st.height)),q<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const et=Math.floor(q*st.width),Tt=Math.floor(q*st.height);u===void 0&&(u=d(et,Tt));const wt=y?d(et,Tt):u;return wt.width=et,wt.height=Tt,wt.getContext("2d").drawImage(F,0,0,et,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+et+"x"+Tt+")."),wt}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),F;return F}function g(F){return F.generateMipmaps}function p(F){n.generateMipmap(F)}function _(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function C(F,y,z,q,st=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let et=y;if(y===n.RED&&(z===n.FLOAT&&(et=n.R32F),z===n.HALF_FLOAT&&(et=n.R16F),z===n.UNSIGNED_BYTE&&(et=n.R8)),y===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(et=n.R8UI),z===n.UNSIGNED_SHORT&&(et=n.R16UI),z===n.UNSIGNED_INT&&(et=n.R32UI),z===n.BYTE&&(et=n.R8I),z===n.SHORT&&(et=n.R16I),z===n.INT&&(et=n.R32I)),y===n.RG&&(z===n.FLOAT&&(et=n.RG32F),z===n.HALF_FLOAT&&(et=n.RG16F),z===n.UNSIGNED_BYTE&&(et=n.RG8)),y===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(et=n.RG8UI),z===n.UNSIGNED_SHORT&&(et=n.RG16UI),z===n.UNSIGNED_INT&&(et=n.RG32UI),z===n.BYTE&&(et=n.RG8I),z===n.SHORT&&(et=n.RG16I),z===n.INT&&(et=n.RG32I)),y===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(et=n.RGB8UI),z===n.UNSIGNED_SHORT&&(et=n.RGB16UI),z===n.UNSIGNED_INT&&(et=n.RGB32UI),z===n.BYTE&&(et=n.RGB8I),z===n.SHORT&&(et=n.RGB16I),z===n.INT&&(et=n.RGB32I)),y===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),z===n.UNSIGNED_INT&&(et=n.RGBA32UI),z===n.BYTE&&(et=n.RGBA8I),z===n.SHORT&&(et=n.RGBA16I),z===n.INT&&(et=n.RGBA32I)),y===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),y===n.RGBA){const Tt=st?Jo:jt.getTransfer(q);z===n.FLOAT&&(et=n.RGBA32F),z===n.HALF_FLOAT&&(et=n.RGBA16F),z===n.UNSIGNED_BYTE&&(et=Tt===ie?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function B(F,y){let z;return F?y===null||y===Wi||y===Vr?z=n.DEPTH24_STENCIL8:y===Tn?z=n.DEPTH32F_STENCIL8:y===Ks&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Wi||y===Vr?z=n.DEPTH_COMPONENT24:y===Tn?z=n.DEPTH_COMPONENT32F:y===Ks&&(z=n.DEPTH_COMPONENT16),z}function S(F,y){return g(F)===!0||F.isFramebufferTexture&&F.minFilter!==$A&&F.minFilter!==FA?Math.log2(Math.max(y.width,y.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?y.mipmaps.length:1}function x(F){const y=F.target;y.removeEventListener("dispose",x),M(y),y.isVideoTexture&&c.delete(y)}function E(F){const y=F.target;y.removeEventListener("dispose",E),w(y)}function M(F){const y=A.get(F);if(y.__webglInit===void 0)return;const z=F.source,q=h.get(z);if(q){const st=q[y.__cacheKey];st.usedTimes--,st.usedTimes===0&&v(F),Object.keys(q).length===0&&h.delete(z)}A.remove(F)}function v(F){const y=A.get(F);n.deleteTexture(y.__webglTexture);const z=F.source,q=h.get(z);delete q[y.__cacheKey],s.memory.textures--}function w(F){const y=A.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),A.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(y.__webglFramebuffer[q]))for(let st=0;st<y.__webglFramebuffer[q].length;st++)n.deleteFramebuffer(y.__webglFramebuffer[q][st]);else n.deleteFramebuffer(y.__webglFramebuffer[q]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[q])}else{if(Array.isArray(y.__webglFramebuffer))for(let q=0;q<y.__webglFramebuffer.length;q++)n.deleteFramebuffer(y.__webglFramebuffer[q]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let q=0;q<y.__webglColorRenderbuffer.length;q++)y.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[q]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const z=F.textures;for(let q=0,st=z.length;q<st;q++){const et=A.get(z[q]);et.__webglTexture&&(n.deleteTexture(et.__webglTexture),s.memory.textures--),A.remove(z[q])}A.remove(F)}let b=0;function L(){b=0}function Q(){const F=b;return F>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+i.maxTextures),b+=1,F}function R(F){const y=[];return y.push(F.wrapS),y.push(F.wrapT),y.push(F.wrapR||0),y.push(F.magFilter),y.push(F.minFilter),y.push(F.anisotropy),y.push(F.internalFormat),y.push(F.format),y.push(F.type),y.push(F.generateMipmaps),y.push(F.premultiplyAlpha),y.push(F.flipY),y.push(F.unpackAlignment),y.push(F.colorSpace),y.join()}function k(F,y){const z=A.get(F);if(F.isVideoTexture&&tt(F),F.isRenderTargetTexture===!1&&F.version>0&&z.__version!==F.version){const q=F.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(z,F,y);return}}e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+y)}function D(F,y){const z=A.get(F);if(F.version>0&&z.__version!==F.version){K(z,F,y);return}e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+y)}function P(F,y){const z=A.get(F);if(F.version>0&&z.__version!==F.version){K(z,F,y);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+y)}function H(F,y){const z=A.get(F);if(F.version>0&&z.__version!==F.version){J(z,F,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+y)}const V={[zs]:n.REPEAT,[Pi]:n.CLAMP_TO_EDGE,[Nc]:n.MIRRORED_REPEAT},Z={[$A]:n.NEAREST,[dB]:n.NEAREST_MIPMAP_NEAREST,[pa]:n.NEAREST_MIPMAP_LINEAR,[FA]:n.LINEAR,[pl]:n.LINEAR_MIPMAP_NEAREST,[ni]:n.LINEAR_MIPMAP_LINEAR},it={[BB]:n.NEVER,[yB]:n.ALWAYS,[_B]:n.LESS,[rg]:n.LEQUAL,[vB]:n.EQUAL,[xB]:n.GEQUAL,[wB]:n.GREATER,[CB]:n.NOTEQUAL};function mt(F,y){if(y.type===Tn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===FA||y.magFilter===pl||y.magFilter===pa||y.magFilter===ni||y.minFilter===FA||y.minFilter===pl||y.minFilter===pa||y.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,V[y.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,V[y.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,V[y.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,Z[y.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,Z[y.minFilter]),y.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,it[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===$A||y.minFilter!==pa&&y.minFilter!==ni||y.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||A.get(y).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),A.get(y).__currentAnisotropy=y.anisotropy}}}function ft(F,y){let z=!1;F.__webglInit===void 0&&(F.__webglInit=!0,y.addEventListener("dispose",x));const q=y.source;let st=h.get(q);st===void 0&&(st={},h.set(q,st));const et=R(y);if(et!==F.__cacheKey){st[et]===void 0&&(st[et]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,z=!0),st[et].usedTimes++;const Tt=st[F.__cacheKey];Tt!==void 0&&(st[F.__cacheKey].usedTimes--,Tt.usedTimes===0&&v(y)),F.__cacheKey=et,F.__webglTexture=st[et].texture}return z}function K(F,y,z){let q=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(q=n.TEXTURE_3D);const st=ft(F,y),et=y.source;e.bindTexture(q,F.__webglTexture,n.TEXTURE0+z);const Tt=A.get(et);if(et.version!==Tt.__version||st===!0){e.activeTexture(n.TEXTURE0+z);const wt=jt.getPrimaries(jt.workingColorSpace),Ut=y.colorSpace===ei?null:jt.getPrimaries(y.colorSpace),Xt=y.colorSpace===ei||wt===Ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let pt=m(y.image,!1,i.maxTextureSize);pt=ut(y,pt);const bt=r.convert(y.format,y.colorSpace),Pt=r.convert(y.type);let Ht=C(y.internalFormat,bt,Pt,y.colorSpace,y.isVideoTexture);mt(q,y);let Ft;const qt=y.mipmaps,zt=y.isVideoTexture!==!0,ue=Tt.__version===void 0||st===!0,O=et.dataReady,Ct=S(y,pt);if(y.isDepthTexture)Ht=B(y.format===zr,y.type),ue&&(zt?e.texStorage2D(n.TEXTURE_2D,1,Ht,pt.width,pt.height):e.texImage2D(n.TEXTURE_2D,0,Ht,pt.width,pt.height,0,bt,Pt,null));else if(y.isDataTexture)if(qt.length>0){zt&&ue&&e.texStorage2D(n.TEXTURE_2D,Ct,Ht,qt[0].width,qt[0].height);for(let $=0,ot=qt.length;$<ot;$++)Ft=qt[$],zt?O&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,Ft.width,Ft.height,bt,Pt,Ft.data):e.texImage2D(n.TEXTURE_2D,$,Ht,Ft.width,Ft.height,0,bt,Pt,Ft.data);y.generateMipmaps=!1}else zt?(ue&&e.texStorage2D(n.TEXTURE_2D,Ct,Ht,pt.width,pt.height),O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt.width,pt.height,bt,Pt,pt.data)):e.texImage2D(n.TEXTURE_2D,0,Ht,pt.width,pt.height,0,bt,Pt,pt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){zt&&ue&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,Ht,qt[0].width,qt[0].height,pt.depth);for(let $=0,ot=qt.length;$<ot;$++)if(Ft=qt[$],y.format!==jA)if(bt!==null)if(zt){if(O)if(y.layerUpdates.size>0){const Mt=nd(Ft.width,Ft.height,y.format,y.type);for(const yt of y.layerUpdates){const Gt=Ft.data.subarray(yt*Mt/Ft.data.BYTES_PER_ELEMENT,(yt+1)*Mt/Ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,yt,Ft.width,Ft.height,1,bt,Gt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,Ft.width,Ft.height,pt.depth,bt,Ft.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,Ht,Ft.width,Ft.height,pt.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?O&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,Ft.width,Ft.height,pt.depth,bt,Pt,Ft.data):e.texImage3D(n.TEXTURE_2D_ARRAY,$,Ht,Ft.width,Ft.height,pt.depth,0,bt,Pt,Ft.data)}else{zt&&ue&&e.texStorage2D(n.TEXTURE_2D,Ct,Ht,qt[0].width,qt[0].height);for(let $=0,ot=qt.length;$<ot;$++)Ft=qt[$],y.format!==jA?bt!==null?zt?O&&e.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,Ft.width,Ft.height,bt,Ft.data):e.compressedTexImage2D(n.TEXTURE_2D,$,Ht,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?O&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,Ft.width,Ft.height,bt,Pt,Ft.data):e.texImage2D(n.TEXTURE_2D,$,Ht,Ft.width,Ft.height,0,bt,Pt,Ft.data)}else if(y.isDataArrayTexture)if(zt){if(ue&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ct,Ht,pt.width,pt.height,pt.depth),O)if(y.layerUpdates.size>0){const $=nd(pt.width,pt.height,y.format,y.type);for(const ot of y.layerUpdates){const Mt=pt.data.subarray(ot*$/pt.data.BYTES_PER_ELEMENT,(ot+1)*$/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ot,pt.width,pt.height,1,bt,Pt,Mt)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,bt,Pt,pt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ht,pt.width,pt.height,pt.depth,0,bt,Pt,pt.data);else if(y.isData3DTexture)zt?(ue&&e.texStorage3D(n.TEXTURE_3D,Ct,Ht,pt.width,pt.height,pt.depth),O&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,bt,Pt,pt.data)):e.texImage3D(n.TEXTURE_3D,0,Ht,pt.width,pt.height,pt.depth,0,bt,Pt,pt.data);else if(y.isFramebufferTexture){if(ue)if(zt)e.texStorage2D(n.TEXTURE_2D,Ct,Ht,pt.width,pt.height);else{let $=pt.width,ot=pt.height;for(let Mt=0;Mt<Ct;Mt++)e.texImage2D(n.TEXTURE_2D,Mt,Ht,$,ot,0,bt,Pt,null),$>>=1,ot>>=1}}else if(qt.length>0){if(zt&&ue){const $=lt(qt[0]);e.texStorage2D(n.TEXTURE_2D,Ct,Ht,$.width,$.height)}for(let $=0,ot=qt.length;$<ot;$++)Ft=qt[$],zt?O&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,bt,Pt,Ft):e.texImage2D(n.TEXTURE_2D,$,Ht,bt,Pt,Ft);y.generateMipmaps=!1}else if(zt){if(ue){const $=lt(pt);e.texStorage2D(n.TEXTURE_2D,Ct,Ht,$.width,$.height)}O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt,Pt,pt)}else e.texImage2D(n.TEXTURE_2D,0,Ht,bt,Pt,pt);g(y)&&p(q),Tt.__version=et.version,y.onUpdate&&y.onUpdate(y)}F.__version=y.version}function J(F,y,z){if(y.image.length!==6)return;const q=ft(F,y),st=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+z);const et=A.get(st);if(st.version!==et.__version||q===!0){e.activeTexture(n.TEXTURE0+z);const Tt=jt.getPrimaries(jt.workingColorSpace),wt=y.colorSpace===ei?null:jt.getPrimaries(y.colorSpace),Ut=y.colorSpace===ei||Tt===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);const Xt=y.isCompressedTexture||y.image[0].isCompressedTexture,pt=y.image[0]&&y.image[0].isDataTexture,bt=[];for(let ot=0;ot<6;ot++)!Xt&&!pt?bt[ot]=m(y.image[ot],!0,i.maxCubemapSize):bt[ot]=pt?y.image[ot].image:y.image[ot],bt[ot]=ut(y,bt[ot]);const Pt=bt[0],Ht=r.convert(y.format,y.colorSpace),Ft=r.convert(y.type),qt=C(y.internalFormat,Ht,Ft,y.colorSpace),zt=y.isVideoTexture!==!0,ue=et.__version===void 0||q===!0,O=st.dataReady;let Ct=S(y,Pt);mt(n.TEXTURE_CUBE_MAP,y);let $;if(Xt){zt&&ue&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,qt,Pt.width,Pt.height);for(let ot=0;ot<6;ot++){$=bt[ot].mipmaps;for(let Mt=0;Mt<$.length;Mt++){const yt=$[Mt];y.format!==jA?Ht!==null?zt?O&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Mt,0,0,yt.width,yt.height,Ht,yt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Mt,qt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Mt,0,0,yt.width,yt.height,Ht,Ft,yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Mt,qt,yt.width,yt.height,0,Ht,Ft,yt.data)}}}else{if($=y.mipmaps,zt&&ue){$.length>0&&Ct++;const ot=lt(bt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,qt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(pt){zt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,bt[ot].width,bt[ot].height,Ht,Ft,bt[ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,qt,bt[ot].width,bt[ot].height,0,Ht,Ft,bt[ot].data);for(let Mt=0;Mt<$.length;Mt++){const Gt=$[Mt].image[ot].image;zt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Mt+1,0,0,Gt.width,Gt.height,Ht,Ft,Gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Mt+1,qt,Gt.width,Gt.height,0,Ht,Ft,Gt.data)}}else{zt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Ht,Ft,bt[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,qt,Ht,Ft,bt[ot]);for(let Mt=0;Mt<$.length;Mt++){const yt=$[Mt];zt?O&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Mt+1,0,0,Ht,Ft,yt.image[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Mt+1,qt,Ht,Ft,yt.image[ot])}}}g(y)&&p(n.TEXTURE_CUBE_MAP),et.__version=st.version,y.onUpdate&&y.onUpdate(y)}F.__version=y.version}function dt(F,y,z,q,st,et){const Tt=r.convert(z.format,z.colorSpace),wt=r.convert(z.type),Ut=C(z.internalFormat,Tt,wt,z.colorSpace),Xt=A.get(y),pt=A.get(z);if(pt.__renderTarget=y,!Xt.__hasExternalTextures){const bt=Math.max(1,y.width>>et),Pt=Math.max(1,y.height>>et);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,et,Ut,bt,Pt,y.depth,0,Tt,wt,null):e.texImage2D(st,et,Ut,bt,Pt,0,Tt,wt,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),j(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,st,pt.__webglTexture,0,at(y)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,st,pt.__webglTexture,et),e.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(F,y,z){if(n.bindRenderbuffer(n.RENDERBUFFER,F),y.depthBuffer){const q=y.depthTexture,st=q&&q.isDepthTexture?q.type:null,et=B(y.stencilBuffer,st),Tt=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=at(y);j(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt,et,y.width,y.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt,et,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,et,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Tt,n.RENDERBUFFER,F)}else{const q=y.textures;for(let st=0;st<q.length;st++){const et=q[st],Tt=r.convert(et.format,et.colorSpace),wt=r.convert(et.type),Ut=C(et.internalFormat,Tt,wt,et.colorSpace),Xt=at(y);z&&j(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt,Ut,y.width,y.height):j(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xt,Ut,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Ut,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Bt(F,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=A.get(y.depthTexture);q.__renderTarget=y,(!q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),k(y.depthTexture,0);const st=q.__webglTexture,et=at(y);if(y.depthTexture.format===Rr)j(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(y.depthTexture.format===zr)j(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Dt(F){const y=A.get(F),z=F.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==F.depthTexture){const q=F.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),q){const st=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,q.removeEventListener("dispose",st)};q.addEventListener("dispose",st),y.__depthDisposeCallback=st}y.__boundDepthTexture=q}if(F.depthTexture&&!y.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Bt(y.__webglFramebuffer,F)}else if(z){y.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[q]),y.__webglDepthbuffer[q]===void 0)y.__webglDepthbuffer[q]=n.createRenderbuffer(),nt(y.__webglDepthbuffer[q],F,!1);else{const st=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=y.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,et)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),nt(y.__webglDepthbuffer,F,!1);else{const q=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,st)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function At(F,y,z){const q=A.get(F);y!==void 0&&dt(q.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Dt(F)}function ct(F){const y=F.texture,z=A.get(F),q=A.get(y);F.addEventListener("dispose",E);const st=F.textures,et=F.isWebGLCubeRenderTarget===!0,Tt=st.length>1;if(Tt||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=y.version,s.memory.textures++),et){z.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer[wt]=[];for(let Ut=0;Ut<y.mipmaps.length;Ut++)z.__webglFramebuffer[wt][Ut]=n.createFramebuffer()}else z.__webglFramebuffer[wt]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer=[];for(let wt=0;wt<y.mipmaps.length;wt++)z.__webglFramebuffer[wt]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Tt)for(let wt=0,Ut=st.length;wt<Ut;wt++){const Xt=A.get(st[wt]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=n.createTexture(),s.memory.textures++)}if(F.samples>0&&j(F)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let wt=0;wt<st.length;wt++){const Ut=st[wt];z.__webglColorRenderbuffer[wt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[wt]);const Xt=r.convert(Ut.format,Ut.colorSpace),pt=r.convert(Ut.type),bt=C(Ut.internalFormat,Xt,pt,Ut.colorSpace,F.isXRRenderTarget===!0),Pt=at(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,bt,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,z.__webglColorRenderbuffer[wt])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),nt(z.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(et){e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),mt(n.TEXTURE_CUBE_MAP,y);for(let wt=0;wt<6;wt++)if(y.mipmaps&&y.mipmaps.length>0)for(let Ut=0;Ut<y.mipmaps.length;Ut++)dt(z.__webglFramebuffer[wt][Ut],F,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ut);else dt(z.__webglFramebuffer[wt],F,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);g(y)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let wt=0,Ut=st.length;wt<Ut;wt++){const Xt=st[wt],pt=A.get(Xt);e.bindTexture(n.TEXTURE_2D,pt.__webglTexture),mt(n.TEXTURE_2D,Xt),dt(z.__webglFramebuffer,F,Xt,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,0),g(Xt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let wt=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(wt=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(wt,q.__webglTexture),mt(wt,y),y.mipmaps&&y.mipmaps.length>0)for(let Ut=0;Ut<y.mipmaps.length;Ut++)dt(z.__webglFramebuffer[Ut],F,y,n.COLOR_ATTACHMENT0,wt,Ut);else dt(z.__webglFramebuffer,F,y,n.COLOR_ATTACHMENT0,wt,0);g(y)&&p(wt),e.unbindTexture()}F.depthBuffer&&Dt(F)}function W(F){const y=F.textures;for(let z=0,q=y.length;z<q;z++){const st=y[z];if(g(st)){const et=_(F),Tt=A.get(st).__webglTexture;e.bindTexture(et,Tt),p(et),e.unbindTexture()}}}const rt=[],T=[];function _t(F){if(F.samples>0){if(j(F)===!1){const y=F.textures,z=F.width,q=F.height;let st=n.COLOR_BUFFER_BIT;const et=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=A.get(F),wt=y.length>1;if(wt)for(let Ut=0;Ut<y.length;Ut++)e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Ut=0;Ut<y.length;Ut++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),wt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[Ut]);const Xt=A.get(y[Ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Xt,0)}n.blitFramebuffer(0,0,z,q,0,0,z,q,st,n.NEAREST),o===!0&&(rt.length=0,T.length=0,rt.push(n.COLOR_ATTACHMENT0+Ut),F.depthBuffer&&F.resolveDepthBuffer===!1&&(rt.push(et),T.push(et),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,T)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),wt)for(let Ut=0;Ut<y.length;Ut++){e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[Ut]);const Xt=A.get(y[Ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,Xt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&o){const y=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function at(F){return Math.min(i.maxSamples,F.samples)}function j(F){const y=A.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function tt(F){const y=s.render.frame;c.get(F)!==y&&(c.set(F,y),F.update())}function ut(F,y){const z=F.colorSpace,q=F.format,st=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||z!==ts&&z!==ei&&(jt.getTransfer(z)===ie?(q!==jA||st!==Pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),y}function lt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=Q,this.resetTextureUnits=L,this.setTexture2D=k,this.setTexture2DArray=D,this.setTexture3D=P,this.setTextureCube=H,this.rebindTextures=At,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=j}function kx(n,t){function e(A,i=ei){let r;const s=jt.getTransfer(i);if(A===Pn)return n.UNSIGNED_BYTE;if(A===oh)return n.UNSIGNED_SHORT_4_4_4_4;if(A===lh)return n.UNSIGNED_SHORT_5_5_5_1;if(A===Zp)return n.UNSIGNED_INT_5_9_9_9_REV;if(A===Yp)return n.BYTE;if(A===Jp)return n.SHORT;if(A===Ks)return n.UNSIGNED_SHORT;if(A===ah)return n.INT;if(A===Wi)return n.UNSIGNED_INT;if(A===Tn)return n.FLOAT;if(A===Rn)return n.HALF_FLOAT;if(A===qp)return n.ALPHA;if(A===jp)return n.RGB;if(A===jA)return n.RGBA;if(A===$p)return n.LUMINANCE;if(A===tg)return n.LUMINANCE_ALPHA;if(A===Rr)return n.DEPTH_COMPONENT;if(A===zr)return n.DEPTH_STENCIL;if(A===eg)return n.RED;if(A===ch)return n.RED_INTEGER;if(A===Ag)return n.RG;if(A===uh)return n.RG_INTEGER;if(A===hh)return n.RGBA_INTEGER;if(A===fo||A===po||A===go||A===mo)if(s===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(A===fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(A===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(A===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(A===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(A===fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(A===po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(A===go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(A===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(A===Gc||A===kc||A===Vc||A===zc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(A===Gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(A===kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(A===Vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(A===zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(A===Kc||A===Wc||A===Xc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(A===Kc||A===Wc)return s===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(A===Xc)return s===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(A===Yc||A===Jc||A===Zc||A===qc||A===jc||A===$c||A===tu||A===eu||A===Au||A===nu||A===iu||A===ru||A===su||A===au)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(A===Yc)return s===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(A===Jc)return s===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(A===Zc)return s===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(A===qc)return s===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(A===jc)return s===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(A===$c)return s===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(A===tu)return s===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(A===eu)return s===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(A===Au)return s===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(A===nu)return s===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(A===iu)return s===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(A===ru)return s===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(A===su)return s===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(A===au)return s===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(A===Bo||A===ou||A===lu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(A===Bo)return s===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(A===ou)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(A===lu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(A===ng||A===cu||A===uu||A===hu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(A===Bo)return r.COMPRESSED_RED_RGTC1_EXT;if(A===cu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(A===uu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(A===hu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return A===Vr?n.UNSIGNED_INT_24_8:n[A]!==void 0?n[A]:null}return{convert:e}}class Vx extends UA{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class nA extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zx={type:"move"};class kl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nA,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nA,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nA,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const A of t.hand.values())this._getHandJoint(e,A)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,A){let i=null,r=null,s=null;const a=this._targetRay,o=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){s=!0;for(const m of t.hand.values()){const g=e.getJointPose(m,A),p=this._getHandJoint(l,m);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=c.position.distanceTo(u.position),f=.02,d=.005;l.inputState.pinching&&h>f+d?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=f-d&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,A),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,A),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zx)))}return a!==null&&(a.visible=i!==null),o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const A=new nA;A.matrixAutoUpdate=!1,A.visible=!1,t.joints[e.jointName]=A,t.add(A)}return t.joints[e.jointName]}}const Kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wx=`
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

}`;class Xx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,A){if(this.texture===null){const i=new fA,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=A.depthNear||e.depthFar!=A.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,A=new Re({vertexShader:Kx,fragmentShader:Wx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new As(20,20),A)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Yx extends qi{constructor(t,e){super();const A=this;let i=null,r=1,s=null,a="local-floor",o=1,l=null,c=null,u=null,h=null,f=null,d=null;const m=new Xx,g=e.getContextAttributes();let p=null,_=null;const C=[],B=[],S=new ht;let x=null;const E=new UA;E.viewport=new oe;const M=new UA;M.viewport=new oe;const v=[E,M],w=new Vx;let b=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let J=C[K];return J===void 0&&(J=new kl,C[K]=J),J.getTargetRaySpace()},this.getControllerGrip=function(K){let J=C[K];return J===void 0&&(J=new kl,C[K]=J),J.getGripSpace()},this.getHand=function(K){let J=C[K];return J===void 0&&(J=new kl,C[K]=J),J.getHandSpace()};function Q(K){const J=B.indexOf(K.inputSource);if(J===-1)return;const dt=C[J];dt!==void 0&&(dt.update(K.inputSource,K.frame,l||s),dt.dispatchEvent({type:K.type,data:K.inputSource}))}function R(){i.removeEventListener("select",Q),i.removeEventListener("selectstart",Q),i.removeEventListener("selectend",Q),i.removeEventListener("squeeze",Q),i.removeEventListener("squeezestart",Q),i.removeEventListener("squeezeend",Q),i.removeEventListener("end",R),i.removeEventListener("inputsourceschange",k);for(let K=0;K<C.length;K++){const J=B[K];J!==null&&(B[K]=null,C[K].disconnect(J))}b=null,L=null,m.reset(),t.setRenderTarget(p),f=null,h=null,u=null,i=null,_=null,ft.stop(),A.isPresenting=!1,t.setPixelRatio(x),t.setSize(S.width,S.height,!1),A.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,A.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,A.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",Q),i.addEventListener("selectstart",Q),i.addEventListener("selectend",Q),i.addEventListener("squeeze",Q),i.addEventListener("squeezestart",Q),i.addEventListener("squeezeend",Q),i.addEventListener("end",R),i.addEventListener("inputsourceschange",k),g.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(S),i.renderState.layers===void 0){const J={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,J),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new tn(f.framebufferWidth,f.framebufferHeight,{format:jA,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let J=null,dt=null,nt=null;g.depth&&(nt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=g.stencil?zr:Rr,dt=g.stencil?Vr:Wi);const Bt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};u=new XRWebGLBinding(i,e),h=u.createProjectionLayer(Bt),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),_=new tn(h.textureWidth,h.textureHeight,{format:jA,type:Pn,depthTexture:new mg(h.textureWidth,h.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(o),l=null,s=await i.requestReferenceSpace(a),ft.setContext(i),ft.start(),A.isPresenting=!0,A.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(K){for(let J=0;J<K.removed.length;J++){const dt=K.removed[J],nt=B.indexOf(dt);nt>=0&&(B[nt]=null,C[nt].disconnect(dt))}for(let J=0;J<K.added.length;J++){const dt=K.added[J];let nt=B.indexOf(dt);if(nt===-1){for(let Dt=0;Dt<C.length;Dt++)if(Dt>=B.length){B.push(dt),nt=Dt;break}else if(B[Dt]===null){B[Dt]=dt,nt=Dt;break}if(nt===-1)break}const Bt=C[nt];Bt&&Bt.connect(dt)}}const D=new I,P=new I;function H(K,J,dt){D.setFromMatrixPosition(J.matrixWorld),P.setFromMatrixPosition(dt.matrixWorld);const nt=D.distanceTo(P),Bt=J.projectionMatrix.elements,Dt=dt.projectionMatrix.elements,At=Bt[14]/(Bt[10]-1),ct=Bt[14]/(Bt[10]+1),W=(Bt[9]+1)/Bt[5],rt=(Bt[9]-1)/Bt[5],T=(Bt[8]-1)/Bt[0],_t=(Dt[8]+1)/Dt[0],at=At*T,j=At*_t,tt=nt/(-T+_t),ut=tt*-T;if(J.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ut),K.translateZ(tt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Bt[10]===-1)K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const lt=At+tt,F=ct+tt,y=at-ut,z=j+(nt-ut),q=W*ct/F*lt,st=rt*ct/F*lt;K.projectionMatrix.makePerspective(y,z,q,st,lt,F),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function V(K,J){J===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(J.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let J=K.near,dt=K.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(dt=m.depthFar)),w.near=M.near=E.near=J,w.far=M.far=E.far=dt,(b!==w.near||L!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),b=w.near,L=w.far),E.layers.mask=K.layers.mask|2,M.layers.mask=K.layers.mask|4,w.layers.mask=E.layers.mask|M.layers.mask;const nt=K.parent,Bt=w.cameras;V(w,nt);for(let Dt=0;Dt<Bt.length;Dt++)V(Bt[Dt],nt);Bt.length===2?H(w,E,M):w.projectionMatrix.copy(E.projectionMatrix),Z(K,w,nt)};function Z(K,J,dt){dt===null?K.matrix.copy(J.matrixWorld):(K.matrix.copy(dt.matrixWorld),K.matrix.invert(),K.matrix.multiply(J.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(J.projectionMatrix),K.projectionMatrixInverse.copy(J.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ws*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(h===null&&f===null))return o},this.setFoveation=function(K){o=K,h!==null&&(h.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(w)};let it=null;function mt(K,J){if(c=J.getViewerPose(l||s),d=J,c!==null){const dt=c.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let nt=!1;dt.length!==w.cameras.length&&(w.cameras.length=0,nt=!0);for(let Dt=0;Dt<dt.length;Dt++){const At=dt[Dt];let ct=null;if(f!==null)ct=f.getViewport(At);else{const rt=u.getViewSubImage(h,At);ct=rt.viewport,Dt===0&&(t.setRenderTargetTextures(_,rt.colorTexture,h.ignoreDepthValues?void 0:rt.depthStencilTexture),t.setRenderTarget(_))}let W=v[Dt];W===void 0&&(W=new UA,W.layers.enable(Dt),W.viewport=new oe,v[Dt]=W),W.matrix.fromArray(At.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(At.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(ct.x,ct.y,ct.width,ct.height),Dt===0&&(w.matrix.copy(W.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),nt===!0&&w.cameras.push(W)}const Bt=i.enabledFeatures;if(Bt&&Bt.includes("depth-sensing")){const Dt=u.getDepthInformation(dt[0]);Dt&&Dt.isValid&&Dt.texture&&m.init(t,Dt,i.renderState)}}for(let dt=0;dt<C.length;dt++){const nt=B[dt],Bt=C[dt];nt!==null&&Bt!==void 0&&Bt.update(nt,J,l||s)}it&&it(K,J),J.detectedPlanes&&A.dispatchEvent({type:"planesdetected",data:J}),d=null}const ft=new gg;ft.setAnimationLoop(mt),this.setAnimationLoop=function(K){it=K},this.dispose=function(){}}}const Ui=new cn,Jx=new pe;function Zx(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function A(g,p){p.color.getRGB(g.fogColor.value,fg(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,_,C,B){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),c(g,p)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&f(g,p,B)):p.isMeshMatcapMaterial?(r(g,p),d(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),m(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(s(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?o(g,p,_,C):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===hA&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===hA&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const _=t.get(p),C=_.envMap,B=_.envMapRotation;C&&(g.envMap.value=C,Ui.copy(B),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),g.envMapRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(Ui)),g.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function s(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function o(g,p,_,C){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=C*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hA&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,p){p.matcap&&(g.matcap.value=p.matcap)}function m(g,p){const _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:A,refreshMaterialUniforms:i}}function qx(n,t,e,A){let i={},r={},s=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function o(_,C){const B=C.program;A.uniformBlockBinding(_,B)}function l(_,C){let B=i[_.id];B===void 0&&(d(_),B=c(_),i[_.id]=B,_.addEventListener("dispose",g));const S=C.program;A.updateUBOMapping(_,S);const x=t.render.frame;r[_.id]!==x&&(h(_),r[_.id]=x)}function c(_){const C=u();_.__bindingPointIndex=C;const B=n.createBuffer(),S=_.__size,x=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,B),n.bufferData(n.UNIFORM_BUFFER,S,x),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,C,B),B}function u(){for(let _=0;_<a;_++)if(s.indexOf(_)===-1)return s.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){const C=i[_.id],B=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let x=0,E=B.length;x<E;x++){const M=Array.isArray(B[x])?B[x]:[B[x]];for(let v=0,w=M.length;v<w;v++){const b=M[v];if(f(b,x,v,S)===!0){const L=b.__offset,Q=Array.isArray(b.value)?b.value:[b.value];let R=0;for(let k=0;k<Q.length;k++){const D=Q[k],P=m(D);typeof D=="number"||typeof D=="boolean"?(b.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,L+R,b.__data)):D.isMatrix3?(b.__data[0]=D.elements[0],b.__data[1]=D.elements[1],b.__data[2]=D.elements[2],b.__data[3]=0,b.__data[4]=D.elements[3],b.__data[5]=D.elements[4],b.__data[6]=D.elements[5],b.__data[7]=0,b.__data[8]=D.elements[6],b.__data[9]=D.elements[7],b.__data[10]=D.elements[8],b.__data[11]=0):(D.toArray(b.__data,R),R+=P.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,C,B,S){const x=_.value,E=C+"_"+B;if(S[E]===void 0)return typeof x=="number"||typeof x=="boolean"?S[E]=x:S[E]=x.clone(),!0;{const M=S[E];if(typeof x=="number"||typeof x=="boolean"){if(M!==x)return S[E]=x,!0}else if(M.equals(x)===!1)return M.copy(x),!0}return!1}function d(_){const C=_.uniforms;let B=0;const S=16;for(let E=0,M=C.length;E<M;E++){const v=Array.isArray(C[E])?C[E]:[C[E]];for(let w=0,b=v.length;w<b;w++){const L=v[w],Q=Array.isArray(L.value)?L.value:[L.value];for(let R=0,k=Q.length;R<k;R++){const D=Q[R],P=m(D),H=B%S,V=H%P.boundary,Z=H+V;B+=V,Z!==0&&S-Z<P.storage&&(B+=S-Z),L.__data=new Float32Array(P.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=B,B+=P.storage}}}const x=B%S;return x>0&&(B+=S-x),_.__size=B,_.__cache={},this}function m(_){const C={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(C.boundary=4,C.storage=4):_.isVector2?(C.boundary=8,C.storage=8):_.isVector3||_.isColor?(C.boundary=16,C.storage=12):_.isVector4?(C.boundary=16,C.storage=16):_.isMatrix3?(C.boundary=48,C.storage=48):_.isMatrix4?(C.boundary=64,C.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),C}function g(_){const C=_.target;C.removeEventListener("dispose",g);const B=s.indexOf(C.__bindingPointIndex);s.splice(B,1),n.deleteBuffer(i[C.id]),delete i[C.id],delete r[C.id]}function p(){for(const _ in i)n.deleteBuffer(i[_]);s=[],i={},r={}}return{bind:o,update:l,dispose:p}}class jx{constructor(t={}){const{canvas:e=GB(),context:A=null,depth:i=!0,stencil:r=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let f;if(A!==null){if(typeof WebGLRenderingContext<"u"&&A instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=A.getContextAttributes().alpha}else f=s;const d=new Uint32Array(4),m=new Int32Array(4);let g=null,p=null;const _=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=tA,this.toneMapping=ui,this.toneMappingExposure=1;const B=this;let S=!1,x=0,E=0,M=null,v=-1,w=null;const b=new oe,L=new oe;let Q=null;const R=new Ot(0);let k=0,D=e.width,P=e.height,H=1,V=null,Z=null;const it=new oe(0,0,D,P),mt=new oe(0,0,D,P);let ft=!1;const K=new ph;let J=!1,dt=!1;const nt=new pe,Bt=new pe,Dt=new I,At=new oe,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let W=!1;function rt(){return M===null?H:1}let T=A;function _t(U,N){return e.getContext(U,N)}try{const U={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${rh}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),T===null){const N="webgl2";if(T=_t(N,U),T===null)throw _t(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let at,j,tt,ut,lt,F,y,z,q,st,et,Tt,wt,Ut,Xt,pt,bt,Pt,Ht,Ft,qt,zt,ue,O;function Ct(){at=new nC(T),at.init(),zt=new kx(T,at),j=new qw(T,at,t,zt),tt=new Ox(T,at),j.reverseDepthBuffer&&h&&tt.buffers.depth.setReversed(!0),ut=new sC(T),lt=new yx,F=new Gx(T,at,tt,lt,j,zt,ut),y=new $w(B),z=new AC(B),q=new f_(T),ue=new Jw(T,q),st=new iC(T,q,ut,ue),et=new oC(T,st,q,ut),Ht=new aC(T,j,F),pt=new jw(lt),Tt=new xx(B,y,z,at,j,ue,pt),wt=new Zx(B,lt),Ut=new Mx,Xt=new Qx(at),Pt=new Yw(B,y,z,tt,et,f,o),bt=new Px(B,et,j),O=new qx(T,ut,j,tt),Ft=new Zw(T,at,ut),qt=new rC(T,at,ut),ut.programs=Tt.programs,B.capabilities=j,B.extensions=at,B.properties=lt,B.renderLists=Ut,B.shadowMap=bt,B.state=tt,B.info=ut}Ct();const $=new Yx(B,T);this.xr=$,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const U=at.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){const U=at.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(U){U!==void 0&&(H=U,this.setSize(D,P,!1))},this.getSize=function(U){return U.set(D,P)},this.setSize=function(U,N,X=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=U,P=N,e.width=Math.floor(U*H),e.height=Math.floor(N*H),X===!0&&(e.style.width=U+"px",e.style.height=N+"px"),this.setViewport(0,0,U,N)},this.getDrawingBufferSize=function(U){return U.set(D*H,P*H).floor()},this.setDrawingBufferSize=function(U,N,X){D=U,P=N,H=X,e.width=Math.floor(U*X),e.height=Math.floor(N*X),this.setViewport(0,0,U,N)},this.getCurrentViewport=function(U){return U.copy(b)},this.getViewport=function(U){return U.copy(it)},this.setViewport=function(U,N,X,Y){U.isVector4?it.set(U.x,U.y,U.z,U.w):it.set(U,N,X,Y),tt.viewport(b.copy(it).multiplyScalar(H).round())},this.getScissor=function(U){return U.copy(mt)},this.setScissor=function(U,N,X,Y){U.isVector4?mt.set(U.x,U.y,U.z,U.w):mt.set(U,N,X,Y),tt.scissor(L.copy(mt).multiplyScalar(H).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(U){tt.setScissorTest(ft=U)},this.setOpaqueSort=function(U){V=U},this.setTransparentSort=function(U){Z=U},this.getClearColor=function(U){return U.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(U=!0,N=!0,X=!0){let Y=0;if(U){let G=!1;if(M!==null){const gt=M.texture.format;G=gt===hh||gt===uh||gt===ch}if(G){const gt=M.texture.type,Et=gt===Pn||gt===Wi||gt===Ks||gt===Vr||gt===oh||gt===lh,Qt=Pt.getClearColor(),It=Pt.getClearAlpha(),Nt=Qt.r,kt=Qt.g,Rt=Qt.b;Et?(d[0]=Nt,d[1]=kt,d[2]=Rt,d[3]=It,T.clearBufferuiv(T.COLOR,0,d)):(m[0]=Nt,m[1]=kt,m[2]=Rt,m[3]=It,T.clearBufferiv(T.COLOR,0,m))}else Y|=T.COLOR_BUFFER_BIT}N&&(Y|=T.DEPTH_BUFFER_BIT),X&&(Y|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Ut.dispose(),Xt.dispose(),lt.dispose(),y.dispose(),z.dispose(),et.dispose(),ue.dispose(),O.dispose(),Tt.dispose(),$.dispose(),$.removeEventListener("sessionstart",jh),$.removeEventListener("sessionend",$h),Ci.stop()};function ot(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const U=ut.autoReset,N=bt.enabled,X=bt.autoUpdate,Y=bt.needsUpdate,G=bt.type;Ct(),ut.autoReset=U,bt.enabled=N,bt.autoUpdate=X,bt.needsUpdate=Y,bt.type=G}function yt(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Gt(U){const N=U.target;N.removeEventListener("dispose",Gt),ye(N)}function ye(U){Je(U),lt.remove(U)}function Je(U){const N=lt.get(U).programs;N!==void 0&&(N.forEach(function(X){Tt.releaseProgram(X)}),U.isShaderMaterial&&Tt.releaseShaderCache(U))}this.renderBufferDirect=function(U,N,X,Y,G,gt){N===null&&(N=ct);const Et=G.isMesh&&G.matrixWorld.determinant()<0,Qt=G0(U,N,X,Y,G);tt.setMaterial(Y,Et);let It=X.index,Nt=1;if(Y.wireframe===!0){if(It=st.getWireframeAttribute(X),It===void 0)return;Nt=2}const kt=X.drawRange,Rt=X.attributes.position;let $t=kt.start*Nt,he=(kt.start+kt.count)*Nt;gt!==null&&($t=Math.max($t,gt.start*Nt),he=Math.min(he,(gt.start+gt.count)*Nt)),It!==null?($t=Math.max($t,0),he=Math.min(he,It.count)):Rt!=null&&($t=Math.max($t,0),he=Math.min(he,Rt.count));const ge=he-$t;if(ge<0||ge===1/0)return;ue.setup(G,Y,Qt,X,It);let dA,te=Ft;if(It!==null&&(dA=q.get(It),te=qt,te.setIndex(dA)),G.isMesh)Y.wireframe===!0?(tt.setLineWidth(Y.wireframeLinewidth*rt()),te.setMode(T.LINES)):te.setMode(T.TRIANGLES);else if(G.isLine){let Lt=Y.linewidth;Lt===void 0&&(Lt=1),tt.setLineWidth(Lt*rt()),G.isLineSegments?te.setMode(T.LINES):G.isLineLoop?te.setMode(T.LINE_LOOP):te.setMode(T.LINE_STRIP)}else G.isPoints?te.setMode(T.POINTS):G.isSprite&&te.setMode(T.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)te.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))te.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Lt=G._multiDrawStarts,mn=G._multiDrawCounts,ee=G._multiDrawCount,WA=It?q.get(It).bytesPerElement:1,er=lt.get(Y).currentProgram.getUniforms();for(let xA=0;xA<ee;xA++)er.setValue(T,"_gl_DrawID",xA),te.render(Lt[xA]/WA,mn[xA])}else if(G.isInstancedMesh)te.renderInstances($t,ge,G.count);else if(X.isInstancedBufferGeometry){const Lt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,mn=Math.min(X.instanceCount,Lt);te.renderInstances($t,ge,mn)}else te.render($t,ge)};function ne(U,N,X){U.transparent===!0&&U.side===bn&&U.forceSinglePass===!1?(U.side=hA,U.needsUpdate=!0,da(U,N,X),U.side=gi,U.needsUpdate=!0,da(U,N,X),U.side=bn):da(U,N,X)}this.compile=function(U,N,X=null){X===null&&(X=U),p=Xt.get(X),p.init(N),C.push(p),X.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),U!==X&&U.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const Y=new Set;return U.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const gt=G.material;if(gt)if(Array.isArray(gt))for(let Et=0;Et<gt.length;Et++){const Qt=gt[Et];ne(Qt,X,G),Y.add(Qt)}else ne(gt,X,G),Y.add(gt)}),C.pop(),p=null,Y},this.compileAsync=function(U,N,X=null){const Y=this.compile(U,N,X);return new Promise(G=>{function gt(){if(Y.forEach(function(Et){lt.get(Et).currentProgram.isReady()&&Y.delete(Et)}),Y.size===0){G(U);return}setTimeout(gt,10)}at.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let KA=null;function gn(U){KA&&KA(U)}function jh(){Ci.stop()}function $h(){Ci.start()}const Ci=new gg;Ci.setAnimationLoop(gn),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(U){KA=U,$.setAnimationLoop(U),U===null?Ci.stop():Ci.start()},$.addEventListener("sessionstart",jh),$.addEventListener("sessionend",$h),this.render=function(U,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(N),N=$.getCamera()),U.isScene===!0&&U.onBeforeRender(B,U,N,M),p=Xt.get(U,C.length),p.init(N),C.push(p),Bt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),K.setFromProjectionMatrix(Bt),dt=this.localClippingEnabled,J=pt.init(this.clippingPlanes,dt),g=Ut.get(U,_.length),g.init(),_.push(g),$.enabled===!0&&$.isPresenting===!0){const gt=B.xr.getDepthSensingMesh();gt!==null&&dl(gt,N,-1/0,B.sortObjects)}dl(U,N,0,B.sortObjects),g.finish(),B.sortObjects===!0&&g.sort(V,Z),W=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,W&&Pt.addToRenderList(g,U),this.info.render.frame++,J===!0&&pt.beginShadows();const X=p.state.shadowsArray;bt.render(X,U,N),J===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=g.opaque,G=g.transmissive;if(p.setupLights(),N.isArrayCamera){const gt=N.cameras;if(G.length>0)for(let Et=0,Qt=gt.length;Et<Qt;Et++){const It=gt[Et];ef(Y,G,U,It)}W&&Pt.render(U);for(let Et=0,Qt=gt.length;Et<Qt;Et++){const It=gt[Et];tf(g,U,It,It.viewport)}}else G.length>0&&ef(Y,G,U,N),W&&Pt.render(U),tf(g,U,N);M!==null&&(F.updateMultisampleRenderTarget(M),F.updateRenderTargetMipmap(M)),U.isScene===!0&&U.onAfterRender(B,U,N),ue.resetDefaultState(),v=-1,w=null,C.pop(),C.length>0?(p=C[C.length-1],J===!0&&pt.setGlobalState(B.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function dl(U,N,X,Y){if(U.visible===!1)return;if(U.layers.test(N.layers)){if(U.isGroup)X=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(N);else if(U.isLight)p.pushLight(U),U.castShadow&&p.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||K.intersectsSprite(U)){Y&&At.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Bt);const Et=et.update(U),Qt=U.material;Qt.visible&&g.push(U,Et,Qt,X,At.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||K.intersectsObject(U))){const Et=et.update(U),Qt=U.material;if(Y&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),At.copy(U.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),At.copy(Et.boundingSphere.center)),At.applyMatrix4(U.matrixWorld).applyMatrix4(Bt)),Array.isArray(Qt)){const It=Et.groups;for(let Nt=0,kt=It.length;Nt<kt;Nt++){const Rt=It[Nt],$t=Qt[Rt.materialIndex];$t&&$t.visible&&g.push(U,Et,$t,X,At.z,Rt)}}else Qt.visible&&g.push(U,Et,Qt,X,At.z,null)}}const gt=U.children;for(let Et=0,Qt=gt.length;Et<Qt;Et++)dl(gt[Et],N,X,Y)}function tf(U,N,X,Y){const G=U.opaque,gt=U.transmissive,Et=U.transparent;p.setupLightsView(X),J===!0&&pt.setGlobalState(B.clippingPlanes,X),Y&&tt.viewport(b.copy(Y)),G.length>0&&fa(G,N,X),gt.length>0&&fa(gt,N,X),Et.length>0&&fa(Et,N,X),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function ef(U,N,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new tn(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Rn:Pn,minFilter:ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));const gt=p.state.transmissionRenderTarget[Y.id],Et=Y.viewport||b;gt.setSize(Et.z,Et.w);const Qt=B.getRenderTarget();B.setRenderTarget(gt),B.getClearColor(R),k=B.getClearAlpha(),k<1&&B.setClearColor(16777215,.5),B.clear(),W&&Pt.render(X);const It=B.toneMapping;B.toneMapping=ui;const Nt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),J===!0&&pt.setGlobalState(B.clippingPlanes,Y),fa(U,X,Y),F.updateMultisampleRenderTarget(gt),F.updateRenderTargetMipmap(gt),at.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Rt=0,$t=N.length;Rt<$t;Rt++){const he=N[Rt],ge=he.object,dA=he.geometry,te=he.material,Lt=he.group;if(te.side===bn&&ge.layers.test(Y.layers)){const mn=te.side;te.side=hA,te.needsUpdate=!0,Af(ge,X,Y,dA,te,Lt),te.side=mn,te.needsUpdate=!0,kt=!0}}kt===!0&&(F.updateMultisampleRenderTarget(gt),F.updateRenderTargetMipmap(gt))}B.setRenderTarget(Qt),B.setClearColor(R,k),Nt!==void 0&&(Y.viewport=Nt),B.toneMapping=It}function fa(U,N,X){const Y=N.isScene===!0?N.overrideMaterial:null;for(let G=0,gt=U.length;G<gt;G++){const Et=U[G],Qt=Et.object,It=Et.geometry,Nt=Y===null?Et.material:Y,kt=Et.group;Qt.layers.test(X.layers)&&Af(Qt,N,X,It,Nt,kt)}}function Af(U,N,X,Y,G,gt){U.onBeforeRender(B,N,X,Y,G,gt),U.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),G.onBeforeRender(B,N,X,Y,U,gt),G.transparent===!0&&G.side===bn&&G.forceSinglePass===!1?(G.side=hA,G.needsUpdate=!0,B.renderBufferDirect(X,N,Y,G,U,gt),G.side=gi,G.needsUpdate=!0,B.renderBufferDirect(X,N,Y,G,U,gt),G.side=bn):B.renderBufferDirect(X,N,Y,G,U,gt),U.onAfterRender(B,N,X,Y,G,gt)}function da(U,N,X){N.isScene!==!0&&(N=ct);const Y=lt.get(U),G=p.state.lights,gt=p.state.shadowsArray,Et=G.state.version,Qt=Tt.getParameters(U,G.state,gt,N,X),It=Tt.getProgramCacheKey(Qt);let Nt=Y.programs;Y.environment=U.isMeshStandardMaterial?N.environment:null,Y.fog=N.fog,Y.envMap=(U.isMeshStandardMaterial?z:y).get(U.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&U.envMap===null?N.environmentRotation:U.envMapRotation,Nt===void 0&&(U.addEventListener("dispose",Gt),Nt=new Map,Y.programs=Nt);let kt=Nt.get(It);if(kt!==void 0){if(Y.currentProgram===kt&&Y.lightsStateVersion===Et)return rf(U,Qt),kt}else Qt.uniforms=Tt.getUniforms(U),U.onBeforeCompile(Qt,B),kt=Tt.acquireProgram(Qt,It),Nt.set(It,kt),Y.uniforms=Qt.uniforms;const Rt=Y.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Rt.clippingPlanes=pt.uniform),rf(U,Qt),Y.needsLights=V0(U),Y.lightsStateVersion=Et,Y.needsLights&&(Rt.ambientLightColor.value=G.state.ambient,Rt.lightProbe.value=G.state.probe,Rt.directionalLights.value=G.state.directional,Rt.directionalLightShadows.value=G.state.directionalShadow,Rt.spotLights.value=G.state.spot,Rt.spotLightShadows.value=G.state.spotShadow,Rt.rectAreaLights.value=G.state.rectArea,Rt.ltc_1.value=G.state.rectAreaLTC1,Rt.ltc_2.value=G.state.rectAreaLTC2,Rt.pointLights.value=G.state.point,Rt.pointLightShadows.value=G.state.pointShadow,Rt.hemisphereLights.value=G.state.hemi,Rt.directionalShadowMap.value=G.state.directionalShadowMap,Rt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Rt.spotShadowMap.value=G.state.spotShadowMap,Rt.spotLightMatrix.value=G.state.spotLightMatrix,Rt.spotLightMap.value=G.state.spotLightMap,Rt.pointShadowMap.value=G.state.pointShadowMap,Rt.pointShadowMatrix.value=G.state.pointShadowMatrix),Y.currentProgram=kt,Y.uniformsList=null,kt}function nf(U){if(U.uniformsList===null){const N=U.currentProgram.getUniforms();U.uniformsList=_o.seqWithValue(N.seq,U.uniforms)}return U.uniformsList}function rf(U,N){const X=lt.get(U);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function G0(U,N,X,Y,G){N.isScene!==!0&&(N=ct),F.resetTextureUnits();const gt=N.fog,Et=Y.isMeshStandardMaterial?N.environment:null,Qt=M===null?B.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:ts,It=(Y.isMeshStandardMaterial?z:y).get(Y.envMap||Et),Nt=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,kt=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Rt=!!X.morphAttributes.position,$t=!!X.morphAttributes.normal,he=!!X.morphAttributes.color;let ge=ui;Y.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(ge=B.toneMapping);const dA=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,te=dA!==void 0?dA.length:0,Lt=lt.get(Y),mn=p.state.lights;if(J===!0&&(dt===!0||U!==w)){const RA=U===w&&Y.id===v;pt.setState(Y,U,RA)}let ee=!1;Y.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==mn.state.version||Lt.outputColorSpace!==Qt||G.isBatchedMesh&&Lt.batching===!1||!G.isBatchedMesh&&Lt.batching===!0||G.isBatchedMesh&&Lt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Lt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Lt.instancing===!1||!G.isInstancedMesh&&Lt.instancing===!0||G.isSkinnedMesh&&Lt.skinning===!1||!G.isSkinnedMesh&&Lt.skinning===!0||G.isInstancedMesh&&Lt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Lt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Lt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Lt.instancingMorph===!1&&G.morphTexture!==null||Lt.envMap!==It||Y.fog===!0&&Lt.fog!==gt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==pt.numPlanes||Lt.numIntersection!==pt.numIntersection)||Lt.vertexAlphas!==Nt||Lt.vertexTangents!==kt||Lt.morphTargets!==Rt||Lt.morphNormals!==$t||Lt.morphColors!==he||Lt.toneMapping!==ge||Lt.morphTargetsCount!==te)&&(ee=!0):(ee=!0,Lt.__version=Y.version);let WA=Lt.currentProgram;ee===!0&&(WA=da(Y,N,G));let er=!1,xA=!1,ss=!1;const me=WA.getUniforms(),An=Lt.uniforms;if(tt.useProgram(WA.program)&&(er=!0,xA=!0,ss=!0),Y.id!==v&&(v=Y.id,xA=!0),er||w!==U){tt.buffers.depth.getReversed()?(nt.copy(U.projectionMatrix),VB(nt),zB(nt),me.setValue(T,"projectionMatrix",nt)):me.setValue(T,"projectionMatrix",U.projectionMatrix),me.setValue(T,"viewMatrix",U.matrixWorldInverse);const Gn=me.map.cameraPosition;Gn!==void 0&&Gn.setValue(T,Dt.setFromMatrixPosition(U.matrixWorld)),j.logarithmicDepthBuffer&&me.setValue(T,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&me.setValue(T,"isOrthographic",U.isOrthographicCamera===!0),w!==U&&(w=U,xA=!0,ss=!0)}if(G.isSkinnedMesh){me.setOptional(T,G,"bindMatrix"),me.setOptional(T,G,"bindMatrixInverse");const RA=G.skeleton;RA&&(RA.boneTexture===null&&RA.computeBoneTexture(),me.setValue(T,"boneTexture",RA.boneTexture,F))}G.isBatchedMesh&&(me.setOptional(T,G,"batchingTexture"),me.setValue(T,"batchingTexture",G._matricesTexture,F),me.setOptional(T,G,"batchingIdTexture"),me.setValue(T,"batchingIdTexture",G._indirectTexture,F),me.setOptional(T,G,"batchingColorTexture"),G._colorsTexture!==null&&me.setValue(T,"batchingColorTexture",G._colorsTexture,F));const as=X.morphAttributes;if((as.position!==void 0||as.normal!==void 0||as.color!==void 0)&&Ht.update(G,X,WA),(xA||Lt.receiveShadow!==G.receiveShadow)&&(Lt.receiveShadow=G.receiveShadow,me.setValue(T,"receiveShadow",G.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(An.envMap.value=It,An.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&N.environment!==null&&(An.envMapIntensity.value=N.environmentIntensity),xA&&(me.setValue(T,"toneMappingExposure",B.toneMappingExposure),Lt.needsLights&&k0(An,ss),gt&&Y.fog===!0&&wt.refreshFogUniforms(An,gt),wt.refreshMaterialUniforms(An,Y,H,P,p.state.transmissionRenderTarget[U.id]),_o.upload(T,nf(Lt),An,F)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(_o.upload(T,nf(Lt),An,F),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&me.setValue(T,"center",G.center),me.setValue(T,"modelViewMatrix",G.modelViewMatrix),me.setValue(T,"normalMatrix",G.normalMatrix),me.setValue(T,"modelMatrix",G.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const RA=Y.uniformsGroups;for(let Gn=0,kn=RA.length;Gn<kn;Gn++){const sf=RA[Gn];O.update(sf,WA),O.bind(sf,WA)}}return WA}function k0(U,N){U.ambientLightColor.needsUpdate=N,U.lightProbe.needsUpdate=N,U.directionalLights.needsUpdate=N,U.directionalLightShadows.needsUpdate=N,U.pointLights.needsUpdate=N,U.pointLightShadows.needsUpdate=N,U.spotLights.needsUpdate=N,U.spotLightShadows.needsUpdate=N,U.rectAreaLights.needsUpdate=N,U.hemisphereLights.needsUpdate=N}function V0(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return x},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(U,N,X){lt.get(U.texture).__webglTexture=N,lt.get(U.depthTexture).__webglTexture=X;const Y=lt.get(U);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(U,N){const X=lt.get(U);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(U,N=0,X=0){M=U,x=N,E=X;let Y=!0,G=null,gt=!1,Et=!1;if(U){const It=lt.get(U);if(It.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(T.FRAMEBUFFER,null),Y=!1;else if(It.__webglFramebuffer===void 0)F.setupRenderTarget(U);else if(It.__hasExternalTextures)F.rebindTextures(U,lt.get(U.texture).__webglTexture,lt.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){const Rt=U.depthTexture;if(It.__boundDepthTexture!==Rt){if(Rt!==null&&lt.has(Rt)&&(U.width!==Rt.image.width||U.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(U)}}const Nt=U.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(Et=!0);const kt=lt.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(kt[N])?G=kt[N][X]:G=kt[N],gt=!0):U.samples>0&&F.useMultisampledRTT(U)===!1?G=lt.get(U).__webglMultisampledFramebuffer:Array.isArray(kt)?G=kt[X]:G=kt,b.copy(U.viewport),L.copy(U.scissor),Q=U.scissorTest}else b.copy(it).multiplyScalar(H).floor(),L.copy(mt).multiplyScalar(H).floor(),Q=ft;if(tt.bindFramebuffer(T.FRAMEBUFFER,G)&&Y&&tt.drawBuffers(U,G),tt.viewport(b),tt.scissor(L),tt.setScissorTest(Q),gt){const It=lt.get(U.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+N,It.__webglTexture,X)}else if(Et){const It=lt.get(U.texture),Nt=N||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,It.__webglTexture,X||0,Nt)}v=-1},this.readRenderTargetPixels=function(U,N,X,Y,G,gt,Et){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qt=lt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Et!==void 0&&(Qt=Qt[Et]),Qt){tt.bindFramebuffer(T.FRAMEBUFFER,Qt);try{const It=U.texture,Nt=It.format,kt=It.type;if(!j.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=U.width-Y&&X>=0&&X<=U.height-G&&T.readPixels(N,X,Y,G,zt.convert(Nt),zt.convert(kt),gt)}finally{const It=M!==null?lt.get(M).__webglFramebuffer:null;tt.bindFramebuffer(T.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(U,N,X,Y,G,gt,Et){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qt=lt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Et!==void 0&&(Qt=Qt[Et]),Qt){const It=U.texture,Nt=It.format,kt=It.type;if(!j.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=U.width-Y&&X>=0&&X<=U.height-G){tt.bindFramebuffer(T.FRAMEBUFFER,Qt);const Rt=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Rt),T.bufferData(T.PIXEL_PACK_BUFFER,gt.byteLength,T.STREAM_READ),T.readPixels(N,X,Y,G,zt.convert(Nt),zt.convert(kt),0);const $t=M!==null?lt.get(M).__webglFramebuffer:null;tt.bindFramebuffer(T.FRAMEBUFFER,$t);const he=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await kB(T,he,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Rt),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,gt),T.deleteBuffer(Rt),T.deleteSync(he),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(U,N=null,X=0){U.isTexture!==!0&&(_s("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,U=arguments[1]);const Y=Math.pow(2,-X),G=Math.floor(U.image.width*Y),gt=Math.floor(U.image.height*Y),Et=N!==null?N.x:0,Qt=N!==null?N.y:0;F.setTexture2D(U,0),T.copyTexSubImage2D(T.TEXTURE_2D,X,0,0,Et,Qt,G,gt),tt.unbindTexture()},this.copyTextureToTexture=function(U,N,X=null,Y=null,G=0){U.isTexture!==!0&&(_s("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,U=arguments[1],N=arguments[2],G=arguments[3]||0,X=null);let gt,Et,Qt,It,Nt,kt,Rt,$t,he;const ge=U.isCompressedTexture?U.mipmaps[G]:U.image;X!==null?(gt=X.max.x-X.min.x,Et=X.max.y-X.min.y,Qt=X.isBox3?X.max.z-X.min.z:1,It=X.min.x,Nt=X.min.y,kt=X.isBox3?X.min.z:0):(gt=ge.width,Et=ge.height,Qt=ge.depth||1,It=0,Nt=0,kt=0),Y!==null?(Rt=Y.x,$t=Y.y,he=Y.z):(Rt=0,$t=0,he=0);const dA=zt.convert(N.format),te=zt.convert(N.type);let Lt;N.isData3DTexture?(F.setTexture3D(N,0),Lt=T.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(F.setTexture2DArray(N,0),Lt=T.TEXTURE_2D_ARRAY):(F.setTexture2D(N,0),Lt=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,N.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,N.unpackAlignment);const mn=T.getParameter(T.UNPACK_ROW_LENGTH),ee=T.getParameter(T.UNPACK_IMAGE_HEIGHT),WA=T.getParameter(T.UNPACK_SKIP_PIXELS),er=T.getParameter(T.UNPACK_SKIP_ROWS),xA=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,ge.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ge.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,It),T.pixelStorei(T.UNPACK_SKIP_ROWS,Nt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,kt);const ss=U.isDataArrayTexture||U.isData3DTexture,me=N.isDataArrayTexture||N.isData3DTexture;if(U.isRenderTargetTexture||U.isDepthTexture){const An=lt.get(U),as=lt.get(N),RA=lt.get(An.__renderTarget),Gn=lt.get(as.__renderTarget);tt.bindFramebuffer(T.READ_FRAMEBUFFER,RA.__webglFramebuffer),tt.bindFramebuffer(T.DRAW_FRAMEBUFFER,Gn.__webglFramebuffer);for(let kn=0;kn<Qt;kn++)ss&&T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,lt.get(U).__webglTexture,G,kt+kn),U.isDepthTexture?(me&&T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,lt.get(N).__webglTexture,G,he+kn),T.blitFramebuffer(It,Nt,gt,Et,Rt,$t,gt,Et,T.DEPTH_BUFFER_BIT,T.NEAREST)):me?T.copyTexSubImage3D(Lt,G,Rt,$t,he+kn,It,Nt,gt,Et):T.copyTexSubImage2D(Lt,G,Rt,$t,he+kn,It,Nt,gt,Et);tt.bindFramebuffer(T.READ_FRAMEBUFFER,null),tt.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else me?U.isDataTexture||U.isData3DTexture?T.texSubImage3D(Lt,G,Rt,$t,he,gt,Et,Qt,dA,te,ge.data):N.isCompressedArrayTexture?T.compressedTexSubImage3D(Lt,G,Rt,$t,he,gt,Et,Qt,dA,ge.data):T.texSubImage3D(Lt,G,Rt,$t,he,gt,Et,Qt,dA,te,ge):U.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,G,Rt,$t,gt,Et,dA,te,ge.data):U.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,G,Rt,$t,ge.width,ge.height,dA,ge.data):T.texSubImage2D(T.TEXTURE_2D,G,Rt,$t,gt,Et,dA,te,ge);T.pixelStorei(T.UNPACK_ROW_LENGTH,mn),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ee),T.pixelStorei(T.UNPACK_SKIP_PIXELS,WA),T.pixelStorei(T.UNPACK_SKIP_ROWS,er),T.pixelStorei(T.UNPACK_SKIP_IMAGES,xA),G===0&&N.generateMipmaps&&T.generateMipmap(Lt),tt.unbindTexture()},this.copyTextureToTexture3D=function(U,N,X=null,Y=null,G=0){return U.isTexture!==!0&&(_s("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,U=arguments[2],N=arguments[3],G=arguments[4]||0),_s('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(U,N,X,Y,G)},this.initRenderTarget=function(U){lt.get(U).__webglFramebuffer===void 0&&F.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?F.setTextureCube(U,0):U.isData3DTexture?F.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?F.setTexture2DArray(U,0):F.setTexture2D(U,0),tt.unbindTexture()},this.resetState=function(){x=0,E=0,M=null,tt.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}}class Bh{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ot(t),this.density=e}clone(){return new Bh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Cg extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class $x extends es{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const id=new pe,pu=new qo,Da=new Zo,Pa=new I;class bo extends ze{constructor(t=new Ke,e=new $x){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const A=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,s=A.drawRange;if(A.boundingSphere===null&&A.computeBoundingSphere(),Da.copy(A.boundingSphere),Da.applyMatrix4(i),Da.radius+=r,t.ray.intersectsSphere(Da)===!1)return;id.copy(i).invert(),pu.copy(t.ray).applyMatrix4(id);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,l=A.index,u=A.attributes.position;if(l!==null){const h=Math.max(0,s.start),f=Math.min(l.count,s.start+s.count);for(let d=h,m=f;d<m;d++){const g=l.getX(d);Pa.fromBufferAttribute(u,g),rd(Pa,g,o,i,t,e,this)}}else{const h=Math.max(0,s.start),f=Math.min(u.count,s.start+s.count);for(let d=h,m=f;d<m;d++)Pa.fromBufferAttribute(u,d),rd(Pa,d,o,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,A=Object.keys(e);if(A.length>0){const i=e[A[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function rd(n,t,e,A,i,r,s){const a=pu.distanceSqToPoint(n);if(a<e){const o=new I;pu.closestPointToPoint(n,o),o.applyMatrix4(A);const l=i.ray.origin.distanceTo(o);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:o,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}class la extends fA{constructor(t,e,A,i,r,s,a,o,l){super(t,e,A,i,r,s,a,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const A=this.getUtoTmapping(t);return this.getPoint(A,e)}getPoints(t=5){const e=[];for(let A=0;A<=t;A++)e.push(this.getPoint(A/t));return e}getSpacedPoints(t=5){const e=[];for(let A=0;A<=t;A++)e.push(this.getPointAt(A/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let A,i=this.getPoint(0),r=0;e.push(0);for(let s=1;s<=t;s++)A=this.getPoint(s/t),r+=A.distanceTo(i),e.push(r),i=A;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const A=this.getLengths();let i=0;const r=A.length;let s;e?s=e:s=t*A[r-1];let a=0,o=r-1,l;for(;a<=o;)if(i=Math.floor(a+(o-a)/2),l=A[i]-s,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,A[i]===s)return i/(r-1);const c=A[i],h=A[i+1]-c,f=(s-c)/h;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const s=this.getPoint(i),a=this.getPoint(r),o=e||(s.isVector2?new ht:new I);return o.copy(a).sub(s).normalize(),o}getTangentAt(t,e){const A=this.getUtoTmapping(t);return this.getTangent(A,e)}computeFrenetFrames(t,e){const A=new I,i=[],r=[],s=[],a=new I,o=new pe;for(let f=0;f<=t;f++){const d=f/t;i[f]=this.getTangentAt(d,new I)}r[0]=new I,s[0]=new I;let l=Number.MAX_VALUE;const c=Math.abs(i[0].x),u=Math.abs(i[0].y),h=Math.abs(i[0].z);c<=l&&(l=c,A.set(1,0,0)),u<=l&&(l=u,A.set(0,1,0)),h<=l&&A.set(0,0,1),a.crossVectors(i[0],A).normalize(),r[0].crossVectors(i[0],a),s[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),s[f]=s[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const d=Math.acos(Pe(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(o.makeRotationAxis(a,d))}s[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Pe(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let d=1;d<=t;d++)r[d].applyMatrix4(o.makeRotationAxis(i[d],f*d)),s[d].crossVectors(i[d],r[d])}return{tangents:i,normals:r,binormals:s}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class _h extends fn{constructor(t=0,e=0,A=1,i=1,r=0,s=Math.PI*2,a=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=A,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=a,this.aRotation=o}getPoint(t,e=new ht){const A=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(s?r=0:r=i),this.aClockwise===!0&&!s&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=o-this.aX,f=l-this.aY;o=h*c-f*u+this.aX,l=h*u+f*c+this.aY}return A.set(o,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ty extends _h{constructor(t,e,A,i,r,s){super(t,e,A,A,i,r,s),this.isArcCurve=!0,this.type="ArcCurve"}}function vh(){let n=0,t=0,e=0,A=0;function i(r,s,a,o){n=r,t=a,e=-3*r+3*s-2*a-o,A=2*r-2*s+a+o}return{initCatmullRom:function(r,s,a,o,l){i(s,a,l*(a-r),l*(o-s))},initNonuniformCatmullRom:function(r,s,a,o,l,c,u){let h=(s-r)/l-(a-r)/(l+c)+(a-s)/c,f=(a-s)/c-(o-s)/(c+u)+(o-a)/u;h*=c,f*=c,i(s,a,h,f)},calc:function(r){const s=r*r,a=s*r;return n+t*r+e*s+A*a}}}const Ha=new I,Vl=new vh,zl=new vh,Kl=new vh;class xg extends fn{constructor(t=[],e=!1,A="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=A,this.tension=i}getPoint(t,e=new I){const A=e,i=this.points,r=i.length,s=(r-(this.closed?0:1))*t;let a=Math.floor(s),o=s-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1);let l,c;this.closed||a>0?l=i[(a-1)%r]:(Ha.subVectors(i[0],i[1]).add(i[0]),l=Ha);const u=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?c=i[(a+2)%r]:(Ha.subVectors(i[r-1],i[r-2]).add(i[r-1]),c=Ha),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let d=Math.pow(l.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(c),f);m<1e-4&&(m=1),d<1e-4&&(d=m),g<1e-4&&(g=m),Vl.initNonuniformCatmullRom(l.x,u.x,h.x,c.x,d,m,g),zl.initNonuniformCatmullRom(l.y,u.y,h.y,c.y,d,m,g),Kl.initNonuniformCatmullRom(l.z,u.z,h.z,c.z,d,m,g)}else this.curveType==="catmullrom"&&(Vl.initCatmullRom(l.x,u.x,h.x,c.x,this.tension),zl.initCatmullRom(l.y,u.y,h.y,c.y,this.tension),Kl.initCatmullRom(l.z,u.z,h.z,c.z,this.tension));return A.set(Vl.calc(o),zl.calc(o),Kl.calc(o)),A}copy(t){super.copy(t),this.points=[];for(let e=0,A=t.points.length;e<A;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,A=this.points.length;e<A;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,A=t.points.length;e<A;e++){const i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function sd(n,t,e,A,i){const r=(A-t)*.5,s=(i-e)*.5,a=n*n,o=n*a;return(2*e-2*A+r+s)*o+(-3*e+3*A-2*r-s)*a+r*n+e}function ey(n,t){const e=1-n;return e*e*t}function Ay(n,t){return 2*(1-n)*n*t}function ny(n,t){return n*n*t}function Is(n,t,e,A){return ey(n,t)+Ay(n,e)+ny(n,A)}function iy(n,t){const e=1-n;return e*e*e*t}function ry(n,t){const e=1-n;return 3*e*e*n*t}function sy(n,t){return 3*(1-n)*n*n*t}function ay(n,t){return n*n*n*t}function Rs(n,t,e,A,i){return iy(n,t)+ry(n,e)+sy(n,A)+ay(n,i)}class yg extends fn{constructor(t=new ht,e=new ht,A=new ht,i=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=A,this.v3=i}getPoint(t,e=new ht){const A=e,i=this.v0,r=this.v1,s=this.v2,a=this.v3;return A.set(Rs(t,i.x,r.x,s.x,a.x),Rs(t,i.y,r.y,s.y,a.y)),A}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class oy extends fn{constructor(t=new I,e=new I,A=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=A,this.v3=i}getPoint(t,e=new I){const A=e,i=this.v0,r=this.v1,s=this.v2,a=this.v3;return A.set(Rs(t,i.x,r.x,s.x,a.x),Rs(t,i.y,r.y,s.y,a.y),Rs(t,i.z,r.z,s.z,a.z)),A}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Eg extends fn{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const A=e;return t===1?A.copy(this.v2):(A.copy(this.v2).sub(this.v1),A.multiplyScalar(t).add(this.v1)),A}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ly extends fn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const A=e;return t===1?A.copy(this.v2):(A.copy(this.v2).sub(this.v1),A.multiplyScalar(t).add(this.v1)),A}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mg extends fn{constructor(t=new ht,e=new ht,A=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=A}getPoint(t,e=new ht){const A=e,i=this.v0,r=this.v1,s=this.v2;return A.set(Is(t,i.x,r.x,s.x),Is(t,i.y,r.y,s.y)),A}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sg extends fn{constructor(t=new I,e=new I,A=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=A}getPoint(t,e=new I){const A=e,i=this.v0,r=this.v1,s=this.v2;return A.set(Is(t,i.x,r.x,s.x),Is(t,i.y,r.y,s.y),Is(t,i.z,r.z,s.z)),A}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ug extends fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const A=e,i=this.points,r=(i.length-1)*t,s=Math.floor(r),a=r-s,o=i[s===0?s:s-1],l=i[s],c=i[s>i.length-2?i.length-1:s+1],u=i[s>i.length-3?i.length-1:s+2];return A.set(sd(a,o.x,l.x,c.x,u.x),sd(a,o.y,l.y,c.y,u.y)),A}copy(t){super.copy(t),this.points=[];for(let e=0,A=t.points.length;e<A;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,A=this.points.length;e<A;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,A=t.points.length;e<A;e++){const i=t.points[e];this.points.push(new ht().fromArray(i))}return this}}var Fo=Object.freeze({__proto__:null,ArcCurve:ty,CatmullRomCurve3:xg,CubicBezierCurve:yg,CubicBezierCurve3:oy,EllipseCurve:_h,LineCurve:Eg,LineCurve3:ly,QuadraticBezierCurve:Mg,QuadraticBezierCurve3:Sg,SplineCurve:Ug});class cy extends fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const A=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fo[A](e,t))}return this}getPoint(t,e){const A=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=A){const s=i[r]-A,a=this.curves[r],o=a.getLength(),l=o===0?0:1-s/o;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let A=0,i=this.curves.length;A<i;A++)e+=this.curves[A].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let A=0;A<=t;A++)e.push(this.getPoint(A/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let A;for(let i=0,r=this.curves;i<r.length;i++){const s=r[i],a=s.isEllipseCurve?t*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?t*s.points.length:t,o=s.getPoints(a);for(let l=0;l<o.length;l++){const c=o[l];A&&A.equals(c)||(e.push(c),A=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,A=t.curves.length;e<A;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,A=this.curves.length;e<A;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,A=t.curves.length;e<A;e++){const i=t.curves[e];this.curves.push(new Fo[i.type]().fromJSON(i))}return this}}class ad extends cy{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,A=t.length;e<A;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const A=new Eg(this.currentPoint.clone(),new ht(t,e));return this.curves.push(A),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,A,i){const r=new Mg(this.currentPoint.clone(),new ht(t,e),new ht(A,i));return this.curves.push(r),this.currentPoint.set(A,i),this}bezierCurveTo(t,e,A,i,r,s){const a=new yg(this.currentPoint.clone(),new ht(t,e),new ht(A,i),new ht(r,s));return this.curves.push(a),this.currentPoint.set(r,s),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),A=new Ug(e);return this.curves.push(A),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,A,i,r,s){const a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+a,e+o,A,i,r,s),this}absarc(t,e,A,i,r,s){return this.absellipse(t,e,A,A,i,r,s),this}ellipse(t,e,A,i,r,s,a,o){const l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,A,i,r,s,a,o),this}absellipse(t,e,A,i,r,s,a,o){const l=new _h(t,e,A,i,r,s,a,o);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ys extends Ke{constructor(t=1,e=1,A=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:A,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o};const l=this;i=Math.floor(i),r=Math.floor(r);const c=[],u=[],h=[],f=[];let d=0;const m=[],g=A/2;let p=0;_(),s===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(c),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(f,2));function _(){const B=new I,S=new I;let x=0;const E=(e-t)/A;for(let M=0;M<=r;M++){const v=[],w=M/r,b=w*(e-t)+t;for(let L=0;L<=i;L++){const Q=L/i,R=Q*o+a,k=Math.sin(R),D=Math.cos(R);S.x=b*k,S.y=-w*A+g,S.z=b*D,u.push(S.x,S.y,S.z),B.set(k,E,D).normalize(),h.push(B.x,B.y,B.z),f.push(Q,1-w),v.push(d++)}m.push(v)}for(let M=0;M<i;M++)for(let v=0;v<r;v++){const w=m[v][M],b=m[v+1][M],L=m[v+1][M+1],Q=m[v][M+1];(t>0||v!==0)&&(c.push(w,b,Q),x+=3),(e>0||v!==r-1)&&(c.push(b,L,Q),x+=3)}l.addGroup(p,x,0),p+=x}function C(B){const S=d,x=new ht,E=new I;let M=0;const v=B===!0?t:e,w=B===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,g*w,0),h.push(0,w,0),f.push(.5,.5),d++;const b=d;for(let L=0;L<=i;L++){const R=L/i*o+a,k=Math.cos(R),D=Math.sin(R);E.x=v*D,E.y=g*w,E.z=v*k,u.push(E.x,E.y,E.z),h.push(0,w,0),x.x=k*.5+.5,x.y=D*.5*w+.5,f.push(x.x,x.y),d++}for(let L=0;L<i;L++){const Q=S+L,R=b+L;B===!0?c.push(R,R+1,Q):c.push(R+1,R,Q),M+=3}l.addGroup(p,M,B===!0?1:2),p+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ys(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class wh extends Ys{constructor(t=1,e=1,A=32,i=1,r=!1,s=0,a=Math.PI*2){super(0,t,e,A,i,r,s,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:A,heightSegments:i,openEnded:r,thetaStart:s,thetaLength:a}}static fromJSON(t){return new wh(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class bg extends ad{constructor(t){super(t),this.uuid=ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let A=0,i=this.holes.length;A<i;A++)e[A]=this.holes[A].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,A=t.holes.length;e<A;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,A=this.holes.length;e<A;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,A=t.holes.length;e<A;e++){const i=t.holes[e];this.holes.push(new ad().fromJSON(i))}return this}}const uy={triangulate:function(n,t,e=2){const A=t&&t.length,i=A?t[0]*e:n.length;let r=Fg(n,0,i,e,!0);const s=[];if(!r||r.next===r.prev)return s;let a,o,l,c,u,h,f;if(A&&(r=gy(n,t,r,e)),n.length>80*e){a=l=n[0],o=c=n[1];for(let d=e;d<i;d+=e)u=n[d],h=n[d+1],u<a&&(a=u),h<o&&(o=h),u>l&&(l=u),h>c&&(c=h);f=Math.max(l-a,c-o),f=f!==0?32767/f:0}return Js(r,s,e,a,o,f,0),s}};function Fg(n,t,e,A,i){let r,s;if(i===Sy(n,t,e,A)>0)for(r=t;r<e;r+=A)s=od(r,n[r],n[r+1],s);else for(r=e-A;r>=t;r-=A)s=od(r,n[r],n[r+1],s);return s&&$o(s,s.next)&&(qs(s),s=s.next),s}function Yi(n,t){if(!n)return n;t||(t=n);let e=n,A;do if(A=!1,!e.steiner&&($o(e,e.next)||we(e.prev,e,e.next)===0)){if(qs(e),e=t=e.prev,e===e.next)break;A=!0}else e=e.next;while(A||e!==t);return t}function Js(n,t,e,A,i,r,s){if(!n)return;!s&&r&&wy(n,A,i,r);let a=n,o,l;for(;n.prev!==n.next;){if(o=n.prev,l=n.next,r?fy(n,A,i,r):hy(n)){t.push(o.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),qs(n),n=l.next,a=l.next;continue}if(n=l,n===a){s?s===1?(n=dy(Yi(n),t,e),Js(n,t,e,A,i,r,2)):s===2&&py(n,t,e,A,i,r):Js(Yi(n),t,e,A,i,r,1);break}}}function hy(n){const t=n.prev,e=n,A=n.next;if(we(t,e,A)>=0)return!1;const i=t.x,r=e.x,s=A.x,a=t.y,o=e.y,l=A.y,c=i<r?i<s?i:s:r<s?r:s,u=a<o?a<l?a:l:o<l?o:l,h=i>r?i>s?i:s:r>s?r:s,f=a>o?a>l?a:l:o>l?o:l;let d=A.next;for(;d!==t;){if(d.x>=c&&d.x<=h&&d.y>=u&&d.y<=f&&br(i,a,r,o,s,l,d.x,d.y)&&we(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function fy(n,t,e,A){const i=n.prev,r=n,s=n.next;if(we(i,r,s)>=0)return!1;const a=i.x,o=r.x,l=s.x,c=i.y,u=r.y,h=s.y,f=a<o?a<l?a:l:o<l?o:l,d=c<u?c<h?c:h:u<h?u:h,m=a>o?a>l?a:l:o>l?o:l,g=c>u?c>h?c:h:u>h?u:h,p=gu(f,d,t,e,A),_=gu(m,g,t,e,A);let C=n.prevZ,B=n.nextZ;for(;C&&C.z>=p&&B&&B.z<=_;){if(C.x>=f&&C.x<=m&&C.y>=d&&C.y<=g&&C!==i&&C!==s&&br(a,c,o,u,l,h,C.x,C.y)&&we(C.prev,C,C.next)>=0||(C=C.prevZ,B.x>=f&&B.x<=m&&B.y>=d&&B.y<=g&&B!==i&&B!==s&&br(a,c,o,u,l,h,B.x,B.y)&&we(B.prev,B,B.next)>=0))return!1;B=B.nextZ}for(;C&&C.z>=p;){if(C.x>=f&&C.x<=m&&C.y>=d&&C.y<=g&&C!==i&&C!==s&&br(a,c,o,u,l,h,C.x,C.y)&&we(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;B&&B.z<=_;){if(B.x>=f&&B.x<=m&&B.y>=d&&B.y<=g&&B!==i&&B!==s&&br(a,c,o,u,l,h,B.x,B.y)&&we(B.prev,B,B.next)>=0)return!1;B=B.nextZ}return!0}function dy(n,t,e){let A=n;do{const i=A.prev,r=A.next.next;!$o(i,r)&&Tg(i,A,A.next,r)&&Zs(i,r)&&Zs(r,i)&&(t.push(i.i/e|0),t.push(A.i/e|0),t.push(r.i/e|0),qs(A),qs(A.next),A=n=r),A=A.next}while(A!==n);return Yi(A)}function py(n,t,e,A,i,r){let s=n;do{let a=s.next.next;for(;a!==s.prev;){if(s.i!==a.i&&yy(s,a)){let o=Qg(s,a);s=Yi(s,s.next),o=Yi(o,o.next),Js(s,t,e,A,i,r,0),Js(o,t,e,A,i,r,0);return}a=a.next}s=s.next}while(s!==n)}function gy(n,t,e,A){const i=[];let r,s,a,o,l;for(r=0,s=t.length;r<s;r++)a=t[r]*A,o=r<s-1?t[r+1]*A:n.length,l=Fg(n,a,o,A,!1),l===l.next&&(l.steiner=!0),i.push(xy(l));for(i.sort(my),r=0;r<i.length;r++)e=By(i[r],e);return e}function my(n,t){return n.x-t.x}function By(n,t){const e=_y(n,t);if(!e)return t;const A=Qg(e,n);return Yi(A,A.next),Yi(e,e.next)}function _y(n,t){let e=t,A=-1/0,i;const r=n.x,s=n.y;do{if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=r&&h>A&&(A=h,i=e.x<e.next.x?e:e.next,h===r))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,o=i.x,l=i.y;let c=1/0,u;e=i;do r>=e.x&&e.x>=o&&r!==e.x&&br(s<l?r:A,s,o,l,s<l?A:r,s,e.x,e.y)&&(u=Math.abs(s-e.y)/(r-e.x),Zs(e,n)&&(u<c||u===c&&(e.x>i.x||e.x===i.x&&vy(i,e)))&&(i=e,c=u)),e=e.next;while(e!==a);return i}function vy(n,t){return we(n.prev,n,t.prev)<0&&we(t.next,n,n.next)<0}function wy(n,t,e,A){let i=n;do i.z===0&&(i.z=gu(i.x,i.y,t,e,A)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==n);i.prevZ.nextZ=null,i.prevZ=null,Cy(i)}function Cy(n){let t,e,A,i,r,s,a,o,l=1;do{for(e=n,n=null,r=null,s=0;e;){for(s++,A=e,a=0,t=0;t<l&&(a++,A=A.nextZ,!!A);t++);for(o=l;a>0||o>0&&A;)a!==0&&(o===0||!A||e.z<=A.z)?(i=e,e=e.nextZ,a--):(i=A,A=A.nextZ,o--),r?r.nextZ=i:n=i,i.prevZ=r,r=i;e=A}r.nextZ=null,l*=2}while(s>1);return n}function gu(n,t,e,A,i){return n=(n-e)*i|0,t=(t-A)*i|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function xy(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function br(n,t,e,A,i,r,s,a){return(i-s)*(t-a)>=(n-s)*(r-a)&&(n-s)*(A-a)>=(e-s)*(t-a)&&(e-s)*(r-a)>=(i-s)*(A-a)}function yy(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Ey(n,t)&&(Zs(n,t)&&Zs(t,n)&&My(n,t)&&(we(n.prev,n,t.prev)||we(n,t.prev,t))||$o(n,t)&&we(n.prev,n,n.next)>0&&we(t.prev,t,t.next)>0)}function we(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function $o(n,t){return n.x===t.x&&n.y===t.y}function Tg(n,t,e,A){const i=Na(we(n,t,e)),r=Na(we(n,t,A)),s=Na(we(e,A,n)),a=Na(we(e,A,t));return!!(i!==r&&s!==a||i===0&&Oa(n,e,t)||r===0&&Oa(n,A,t)||s===0&&Oa(e,n,A)||a===0&&Oa(e,t,A))}function Oa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Na(n){return n>0?1:n<0?-1:0}function Ey(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Tg(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Zs(n,t){return we(n.prev,n,n.next)<0?we(n,t,n.next)>=0&&we(n,n.prev,t)>=0:we(n,t,n.prev)<0||we(n,n.next,t)<0}function My(n,t){let e=n,A=!1;const i=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(A=!A),e=e.next;while(e!==n);return A}function Qg(n,t){const e=new mu(n.i,n.x,n.y),A=new mu(t.i,t.x,t.y),i=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=i,i.prev=e,A.next=e,e.prev=A,r.next=A,A.prev=r,A}function od(n,t,e,A){const i=new mu(n,t,e);return A?(i.next=A.next,i.prev=A,A.next.prev=i,A.next=i):(i.prev=i,i.next=i),i}function qs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function mu(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Sy(n,t,e,A){let i=0;for(let r=t,s=e-A;r<e;r+=A)i+=(n[s]-n[r])*(n[r+1]+n[s+1]),s=r;return i}class Ls{static area(t){const e=t.length;let A=0;for(let i=e-1,r=0;r<e;i=r++)A+=t[i].x*t[r].y-t[r].x*t[i].y;return A*.5}static isClockWise(t){return Ls.area(t)<0}static triangulateShape(t,e){const A=[],i=[],r=[];ld(t),cd(A,t);let s=t.length;e.forEach(ld);for(let o=0;o<e.length;o++)i.push(s),s+=e[o].length,cd(A,e[o]);const a=uy.triangulate(A,i);for(let o=0;o<a.length;o+=3)r.push(a.slice(o,o+3));return r}}function ld(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function cd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Ch extends Ke{constructor(t=new bg([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const A=this,i=[],r=[];for(let a=0,o=t.length;a<o;a++){const l=t[a];s(l)}this.setAttribute("position",new xe(i,3)),this.setAttribute("uv",new xe(r,2)),this.computeVertexNormals();function s(a){const o=[],l=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:f-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Uy;let C,B=!1,S,x,E,M;p&&(C=p.getSpacedPoints(c),B=!0,h=!1,S=p.computeFrenetFrames(c,!1),x=new I,E=new I,M=new I),h||(g=0,f=0,d=0,m=0);const v=a.extractPoints(l);let w=v.shape;const b=v.holes;if(!Ls.isClockWise(w)){w=w.reverse();for(let W=0,rt=b.length;W<rt;W++){const T=b[W];Ls.isClockWise(T)&&(b[W]=T.reverse())}}const Q=Ls.triangulateShape(w,b),R=w;for(let W=0,rt=b.length;W<rt;W++){const T=b[W];w=w.concat(T)}function k(W,rt,T){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(rt,T)}const D=w.length,P=Q.length;function H(W,rt,T){let _t,at,j;const tt=W.x-rt.x,ut=W.y-rt.y,lt=T.x-W.x,F=T.y-W.y,y=tt*tt+ut*ut,z=tt*F-ut*lt;if(Math.abs(z)>Number.EPSILON){const q=Math.sqrt(y),st=Math.sqrt(lt*lt+F*F),et=rt.x-ut/q,Tt=rt.y+tt/q,wt=T.x-F/st,Ut=T.y+lt/st,Xt=((wt-et)*F-(Ut-Tt)*lt)/(tt*F-ut*lt);_t=et+tt*Xt-W.x,at=Tt+ut*Xt-W.y;const pt=_t*_t+at*at;if(pt<=2)return new ht(_t,at);j=Math.sqrt(pt/2)}else{let q=!1;tt>Number.EPSILON?lt>Number.EPSILON&&(q=!0):tt<-Number.EPSILON?lt<-Number.EPSILON&&(q=!0):Math.sign(ut)===Math.sign(F)&&(q=!0),q?(_t=-ut,at=tt,j=Math.sqrt(y)):(_t=tt,at=ut,j=Math.sqrt(y/2))}return new ht(_t/j,at/j)}const V=[];for(let W=0,rt=R.length,T=rt-1,_t=W+1;W<rt;W++,T++,_t++)T===rt&&(T=0),_t===rt&&(_t=0),V[W]=H(R[W],R[T],R[_t]);const Z=[];let it,mt=V.concat();for(let W=0,rt=b.length;W<rt;W++){const T=b[W];it=[];for(let _t=0,at=T.length,j=at-1,tt=_t+1;_t<at;_t++,j++,tt++)j===at&&(j=0),tt===at&&(tt=0),it[_t]=H(T[_t],T[j],T[tt]);Z.push(it),mt=mt.concat(it)}for(let W=0;W<g;W++){const rt=W/g,T=f*Math.cos(rt*Math.PI/2),_t=d*Math.sin(rt*Math.PI/2)+m;for(let at=0,j=R.length;at<j;at++){const tt=k(R[at],V[at],_t);nt(tt.x,tt.y,-T)}for(let at=0,j=b.length;at<j;at++){const tt=b[at];it=Z[at];for(let ut=0,lt=tt.length;ut<lt;ut++){const F=k(tt[ut],it[ut],_t);nt(F.x,F.y,-T)}}}const ft=d+m;for(let W=0;W<D;W++){const rt=h?k(w[W],mt[W],ft):w[W];B?(E.copy(S.normals[0]).multiplyScalar(rt.x),x.copy(S.binormals[0]).multiplyScalar(rt.y),M.copy(C[0]).add(E).add(x),nt(M.x,M.y,M.z)):nt(rt.x,rt.y,0)}for(let W=1;W<=c;W++)for(let rt=0;rt<D;rt++){const T=h?k(w[rt],mt[rt],ft):w[rt];B?(E.copy(S.normals[W]).multiplyScalar(T.x),x.copy(S.binormals[W]).multiplyScalar(T.y),M.copy(C[W]).add(E).add(x),nt(M.x,M.y,M.z)):nt(T.x,T.y,u/c*W)}for(let W=g-1;W>=0;W--){const rt=W/g,T=f*Math.cos(rt*Math.PI/2),_t=d*Math.sin(rt*Math.PI/2)+m;for(let at=0,j=R.length;at<j;at++){const tt=k(R[at],V[at],_t);nt(tt.x,tt.y,u+T)}for(let at=0,j=b.length;at<j;at++){const tt=b[at];it=Z[at];for(let ut=0,lt=tt.length;ut<lt;ut++){const F=k(tt[ut],it[ut],_t);B?nt(F.x,F.y+C[c-1].y,C[c-1].x+T):nt(F.x,F.y,u+T)}}}K(),J();function K(){const W=i.length/3;if(h){let rt=0,T=D*rt;for(let _t=0;_t<P;_t++){const at=Q[_t];Bt(at[2]+T,at[1]+T,at[0]+T)}rt=c+g*2,T=D*rt;for(let _t=0;_t<P;_t++){const at=Q[_t];Bt(at[0]+T,at[1]+T,at[2]+T)}}else{for(let rt=0;rt<P;rt++){const T=Q[rt];Bt(T[2],T[1],T[0])}for(let rt=0;rt<P;rt++){const T=Q[rt];Bt(T[0]+D*c,T[1]+D*c,T[2]+D*c)}}A.addGroup(W,i.length/3-W,0)}function J(){const W=i.length/3;let rt=0;dt(R,rt),rt+=R.length;for(let T=0,_t=b.length;T<_t;T++){const at=b[T];dt(at,rt),rt+=at.length}A.addGroup(W,i.length/3-W,1)}function dt(W,rt){let T=W.length;for(;--T>=0;){const _t=T;let at=T-1;at<0&&(at=W.length-1);for(let j=0,tt=c+g*2;j<tt;j++){const ut=D*j,lt=D*(j+1),F=rt+_t+ut,y=rt+at+ut,z=rt+at+lt,q=rt+_t+lt;Dt(F,y,z,q)}}}function nt(W,rt,T){o.push(W),o.push(rt),o.push(T)}function Bt(W,rt,T){At(W),At(rt),At(T);const _t=i.length/3,at=_.generateTopUV(A,i,_t-3,_t-2,_t-1);ct(at[0]),ct(at[1]),ct(at[2])}function Dt(W,rt,T,_t){At(W),At(rt),At(_t),At(rt),At(T),At(_t);const at=i.length/3,j=_.generateSideWallUV(A,i,at-6,at-3,at-2,at-1);ct(j[0]),ct(j[1]),ct(j[3]),ct(j[1]),ct(j[2]),ct(j[3])}function At(W){i.push(o[W*3+0]),i.push(o[W*3+1]),i.push(o[W*3+2])}function ct(W){r.push(W.x),r.push(W.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,A=this.parameters.options;return by(e,A,t)}static fromJSON(t,e){const A=[];for(let r=0,s=t.shapes.length;r<s;r++){const a=e[t.shapes[r]];A.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Fo[i.type]().fromJSON(i)),new Ch(A,t.options)}}const Uy={generateTopUV:function(n,t,e,A,i){const r=t[e*3],s=t[e*3+1],a=t[A*3],o=t[A*3+1],l=t[i*3],c=t[i*3+1];return[new ht(r,s),new ht(a,o),new ht(l,c)]},generateSideWallUV:function(n,t,e,A,i,r){const s=t[e*3],a=t[e*3+1],o=t[e*3+2],l=t[A*3],c=t[A*3+1],u=t[A*3+2],h=t[i*3],f=t[i*3+1],d=t[i*3+2],m=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-c)<Math.abs(s-l)?[new ht(s,1-o),new ht(l,1-u),new ht(h,1-d),new ht(m,1-p)]:[new ht(a,1-o),new ht(c,1-u),new ht(f,1-d),new ht(g,1-p)]}};function by(n,t,e){if(e.shapes=[],Array.isArray(n))for(let A=0,i=n.length;A<i;A++){const r=n[A];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Wr extends Ke{constructor(t=1,e=32,A=16,i=0,r=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:A,phiStart:i,phiLength:r,thetaStart:s,thetaLength:a},e=Math.max(3,Math.floor(e)),A=Math.max(2,Math.floor(A));const o=Math.min(s+a,Math.PI);let l=0;const c=[],u=new I,h=new I,f=[],d=[],m=[],g=[];for(let p=0;p<=A;p++){const _=[],C=p/A;let B=0;p===0&&s===0?B=.5/e:p===A&&o===Math.PI&&(B=-.5/e);for(let S=0;S<=e;S++){const x=S/e;u.x=-t*Math.cos(i+x*r)*Math.sin(s+C*a),u.y=t*Math.cos(s+C*a),u.z=t*Math.sin(i+x*r)*Math.sin(s+C*a),d.push(u.x,u.y,u.z),h.copy(u).normalize(),m.push(h.x,h.y,h.z),g.push(x+B,1-C),_.push(l++)}c.push(_)}for(let p=0;p<A;p++)for(let _=0;_<e;_++){const C=c[p][_+1],B=c[p][_],S=c[p+1][_],x=c[p+1][_+1];(p!==0||s>0)&&f.push(C,B,x),(p!==A-1||o<Math.PI)&&f.push(B,S,x)}this.setIndex(f),this.setAttribute("position",new xe(d,3)),this.setAttribute("normal",new xe(m,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class xh extends Ke{constructor(t=1,e=.4,A=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:A,tubularSegments:i,arc:r},A=Math.floor(A),i=Math.floor(i);const s=[],a=[],o=[],l=[],c=new I,u=new I,h=new I;for(let f=0;f<=A;f++)for(let d=0;d<=i;d++){const m=d/i*r,g=f/A*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(m),u.y=(t+e*Math.cos(g))*Math.sin(m),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),c.x=t*Math.cos(m),c.y=t*Math.sin(m),h.subVectors(u,c).normalize(),o.push(h.x,h.y,h.z),l.push(d/i),l.push(f/A)}for(let f=1;f<=A;f++)for(let d=1;d<=i;d++){const m=(i+1)*f+d-1,g=(i+1)*(f-1)+d-1,p=(i+1)*(f-1)+d,_=(i+1)*f+d;s.push(m,g,_),s.push(g,p,_)}this.setIndex(s),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(o,3)),this.setAttribute("uv",new xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xh(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class yh extends Ke{constructor(t=new Sg(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,A=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:A,radialSegments:i,closed:r};const s=t.computeFrenetFrames(e,r);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;const a=new I,o=new I,l=new ht;let c=new I;const u=[],h=[],f=[],d=[];m(),this.setIndex(d),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(f,2));function m(){for(let C=0;C<e;C++)g(C);g(r===!1?e:0),_(),p()}function g(C){c=t.getPointAt(C/e,c);const B=s.normals[C],S=s.binormals[C];for(let x=0;x<=i;x++){const E=x/i*Math.PI*2,M=Math.sin(E),v=-Math.cos(E);o.x=v*B.x+M*S.x,o.y=v*B.y+M*S.y,o.z=v*B.z+M*S.z,o.normalize(),h.push(o.x,o.y,o.z),a.x=c.x+A*o.x,a.y=c.y+A*o.y,a.z=c.z+A*o.z,u.push(a.x,a.y,a.z)}}function p(){for(let C=1;C<=e;C++)for(let B=1;B<=i;B++){const S=(i+1)*(C-1)+(B-1),x=(i+1)*C+(B-1),E=(i+1)*C+B,M=(i+1)*(C-1)+B;d.push(S,x,M),d.push(x,E,M)}}function _(){for(let C=0;C<=e;C++)for(let B=0;B<=i;B++)l.x=C/e,l.y=B/i,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new yh(new Fo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Fy extends Re{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class uA extends es{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ig,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ud extends uA{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Eh extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Ty extends Eh{constructor(t,e,A){super(t,A),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Wl=new pe,hd=new I,fd=new I;class Ig{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ph,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,A=this.matrix;hd.setFromMatrixPosition(t.matrixWorld),e.position.copy(hd),fd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fd),e.updateMatrixWorld(),Wl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wl),A.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),A.multiply(Wl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const dd=new pe,hs=new I,Xl=new I;class Qy extends Ig{constructor(){super(new UA(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const A=this.camera,i=this.matrix,r=t.distance||A.far;r!==A.far&&(A.far=r,A.updateProjectionMatrix()),hs.setFromMatrixPosition(t.matrixWorld),A.position.copy(hs),Xl.copy(A.position),Xl.add(this._cubeDirections[e]),A.up.copy(this._cubeUps[e]),A.lookAt(Xl),A.updateMatrixWorld(),i.makeTranslation(-hs.x,-hs.y,-hs.z),dd.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dd)}}class tl extends Eh{constructor(t,e,A=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=A,this.decay=i,this.shadow=new Qy}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Iy extends Ig{constructor(){super(new gh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class pd extends Eh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new Iy}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ry{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=gd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=gd();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function gd(){return performance.now()}const md=new pe;class Ly{constructor(t,e,A=0,i=1/0){this.ray=new qo(t,e),this.near=A,this.far=i,this.camera=null,this.layers=new dh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return md.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(md),this}intersectObject(t,e=!0,A=[]){return Bu(t,this,A,e),A.sort(Bd),A}intersectObjects(t,e=!0,A=[]){for(let i=0,r=t.length;i<r;i++)Bu(t[i],this,A,e);return A.sort(Bd),A}}function Bd(n,t){return n.distance-t.distance}function Bu(n,t,e,A){let i=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(i=!1),i===!0&&A===!0){const r=n.children;for(let s=0,a=r.length;s<a;s++)Bu(r[s],t,e,!0)}}class _d{constructor(t=1,e=0,A=0){return this.radius=t,this.phi=e,this.theta=A,this}set(t,e,A){return this.radius=t,this.phi=e,this.theta=A,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,A){return this.radius=Math.sqrt(t*t+e*e+A*A),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,A),this.phi=Math.acos(Pe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Dy extends qi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rh);const Te={firstDelay:6,flightDuration:10,repeatDelay:18,waveHeight:22,tilt:3,treeRange:90,emitterX:.26,emitterY:.52,emissionRate:280,maxParticles:1500,gravity:65,wind:32,minSize:.5,maxSize:4.2,minLife:2.5,maxLife:5.5,starChance:.28,minBurstSpeed:25,maxBurstSpeed:120},Yl=["#FFD700","#FFD700","#FFB733","#FFC85C","#FFE8A3","#FFF5D0","#FF3030","#FF1744","#FF6038","#FF4545"],Le=(n,t)=>n+Math.random()*(t-n);function Py(n){const t=document.querySelector("#noel-flight-layer"),e=document.querySelector("#noel-flight"),A=document.querySelector("#noel-sprite");if(!t||!e||!A)return console.warn("Không tìm thấy hiệu ứng Santa."),{update(){},reset(){}};const i=window.matchMedia("(prefers-reduced-motion: reduce)"),r=document.createElement("canvas");r.id="noel-stardust",r.setAttribute("aria-hidden","true"),t.prepend(r);const s=r.getContext("2d");if(!s)return console.warn("Không thể khởi tạo Canvas 2D."),r.remove(),{update(){},reset(){}};const a=[];let o=0,l=Te.firstDelay,c=!1,u=!1,h=!1,f=0,d=0,m=1,g=0,p=null;const _=new I;function C(){f=window.innerWidth,d=window.innerHeight,m=Math.min(window.devicePixelRatio||1,1.5),r.width=Math.round(f*m),r.height=Math.round(d*m),r.style.width=`${f}px`,r.style.height=`${d}px`,s.setTransform(m,0,0,m,0,0),p=null}C(),window.addEventListener("resize",C);function B(P){const H=document.createElement("canvas");H.width=64,H.height=64;const V=H.getContext("2d"),Z=V.createRadialGradient(32,32,0,32,32,32);return Z.addColorStop(0,"#FFFFFF"),Z.addColorStop(.06,"#FFFFFF"),Z.addColorStop(.16,P),Z.addColorStop(.3,P+"B0"),Z.addColorStop(.5,P+"45"),Z.addColorStop(.75,P+"15"),Z.addColorStop(1,P+"00"),V.fillStyle=Z,V.fillRect(0,0,64,64),H}const S=Yl.map(B);function x(P,H){if(a.length>=Te.maxParticles)return;const V=Le(Te.minLife,Te.maxLife),Z=Le(Te.minSize,Te.maxSize),it=Math.floor(Math.random()*Yl.length),mt=Le(Math.PI*.2,Math.PI*1.22),ft=Le(Te.minBurstSpeed,Te.maxBurstSpeed),K=Math.cos(mt)*ft-20,J=Math.sin(mt)*ft;a.push({x:P+Le(-5,5),y:H+Le(-5,5),vx:K,vy:J,gravity:Te.gravity*Le(.45,1.35),maxFallSpeed:Le(110,240),swayAmp:Le(35,85),swayFreq:Le(2.5,5.5),swayAmp2:Le(12,35),swayFreq2:Le(4,8),driftBias:Le(-18,18),windPhase:Le(0,Math.PI*2),phase:Le(0,Math.PI*2),size:Z,life:V,maxLife:V,color:Yl[it],texture:S[it],brightness:Le(.6,1),twinkleSpeed:Le(3,13),isStar:Math.random()<Te.starChance,rotation:Le(0,Math.PI*2),rotationSpeed:Le(-2.5,2.5)})}function E(P,H,V){const Z=f<=650,it=Te.emissionRate*(Z?.6:1),mt=p||{x:P,y:H};if(P<-100||P>f+100){p={x:P,y:H},g=0;return}const ft=1+Math.sin(o*5)*.15;g+=it*V*ft;const K=Math.floor(g);g-=K;for(let J=0;J<K;J++){const dt=Math.random(),nt=Ai.lerp(mt.x,P,dt),Bt=Ai.lerp(mt.y,H,dt);x(nt,Bt)}p={x:P,y:H}}function M(P,H){const V=P;s.save(),s.translate(V.x,V.y),s.rotate(V.rotation),s.globalAlpha=H;const Z=V.size*3.2,it=Z*.2;s.fillStyle=V.color,s.beginPath(),s.moveTo(0,-Z),s.lineTo(it,-it),s.lineTo(Z,0),s.lineTo(it,it),s.lineTo(0,Z),s.lineTo(-it,it),s.lineTo(-Z,0),s.lineTo(-it,-it),s.closePath(),s.fill(),s.fillStyle="#FFF8E6",s.beginPath(),s.arc(0,0,V.size*.45,0,Math.PI*2),s.fill(),s.restore()}function v(P){s.clearRect(0,0,f,d),s.globalCompositeOperation="lighter";for(let H=a.length-1;H>=0;H--){const V=a[H];if(V.life-=P,V.life<=0||V.y>d+80||V.x<-200||V.x>f+200){a[H]=a[a.length-1],a.pop();continue}const Z=V.maxLife-V.life,it=V.life/V.maxLife;V.vy+=V.gravity*P,V.vy=Math.min(V.vy,V.maxFallSpeed),V.vx*=Math.exp(-.45*P);const mt=Math.min(Z/.7,1),ft=Math.sin(Z*1.5+V.windPhase)*Te.wind,K=Math.sin(Z*V.swayFreq+V.phase)*V.swayAmp*mt,J=Math.sin(Z*V.swayFreq2+V.phase*1.7)*V.swayAmp2*mt,dt=Math.cos(Z*V.swayFreq*.8+V.phase)*14*mt;V.x+=(V.vx+ft+K+J+V.driftBias)*P,V.y+=(V.vy+dt)*P,V.rotation+=V.rotationSpeed*P;const nt=.6+.4*Math.sin(Z*V.twinkleSpeed+V.phase),Bt=.6+.4*Math.min(Z/.025,1),Dt=Math.pow(it,.8),At=Math.max(0,Math.min(1,Bt*Dt*nt*V.brightness)),ct=V.size*(.4+it*.6);s.globalAlpha=At;const W=ct*6;s.drawImage(V.texture,V.x-W/2,V.y-W/2,W,W),s.fillStyle=V.color,s.beginPath(),s.arc(V.x,V.y,ct*.55,0,Math.PI*2),s.fill(),V.isStar&&nt>.68&&M(V,At)}s.globalAlpha=1,s.globalCompositeOperation="source-over"}function w(P,H){const Z=36*(.85+Math.sin(o*10)*.15);s.save(),s.globalCompositeOperation="lighter",s.globalAlpha=.65,s.drawImage(S[0],P-Z/2,H-Z/2,Z,Z),s.globalAlpha=.35,s.drawImage(S[7],P-Z*.7,H-Z*.7,Z*1.4,Z*1.4),s.restore()}function b(P){u!==P&&(u=P,e.classList.toggle("passing-tree",P),n.setLights(!P))}function L(){const P=a.length>0,H=!t.hidden;o=0,l=Te.firstDelay,c=!1,a.length=0,p=null,g=0,e.hidden=!0,t.hidden=!0,b(!1),(P||H)&&s.clearRect(0,0,f,d)}function Q(){c=!0,o=0,p=null,g=0,t.hidden=!1,e.hidden=!1}function R(){c=!1,o=0,l=Te.repeatDelay,e.hidden=!0,p=null,g=0,b(!1)}function k(P,H,V=!0){if(!V||h||i.matches){L();return}if(!A.complete||!A.naturalWidth)return;if(P=Math.min(.05,Math.max(0,P)),!c)if(l-=P,l<=0)Q();else{a.length>0&&v(P),a.length===0&&(t.hidden=!0);return}o+=P;const Z=Math.min(o/Te.flightDuration,1),it=e.clientWidth,mt=e.clientHeight;H.updateMatrixWorld(),n.star.getWorldPosition(_),_.project(H);const ft=(_.x*.5+.5)*f,K=(.5-_.y*.5)*d,J=-it-40,dt=f+it*.55+40,nt=Ai.lerp(J,dt,Z),Bt=Math.sin(Z*Math.PI*4)*Te.waveHeight,At=Ai.clamp(K-mt*.6-5,10,Math.max(10,d-mt-30))+Bt,ct=Math.sin(Z*Math.PI*4)*Te.tilt;e.style.transform=`translate3d(${nt}px, ${At}px, 0) rotate(${ct}deg)`;const W=Ai.degToRad(ct),rt=it*Te.emitterX-it/2,T=mt*Te.emitterY-mt/2,_t=nt+it/2+rt*Math.cos(W)-T*Math.sin(W),at=At+mt/2+rt*Math.sin(W)+T*Math.cos(W);E(_t,at,P);const j=Te.treeRange,tt=nt+it*.04,ut=nt+it*.96,lt=_.z>=-1&&_.z<=1&&ft>=0&&ft<=f&&K>=0&&K<=d;u?nt>ft+j+700&&b(!1):lt&&ut>=ft-j&&tt<=ft+j&&b(!0),v(P),w(_t,at),Z>=1&&R()}function D(){h=!0,L(),console.warn("Không tìm thấy /images/onggianoel.gif")}return A.addEventListener("error",D),A.complete&&A.naturalWidth===0&&D(),L(),{update:k,reset:L}}function Mn(n){if(n===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return n}function Rg(n,t){n.prototype=Object.create(t.prototype),n.prototype.constructor=n,n.__proto__=t}/*!
 * GSAP 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var QA={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Xr={duration:.5,overwrite:!1,delay:0},Mh,iA,_e,NA=1e8,fe=1/NA,_u=Math.PI*2,Hy=_u/4,Oy=0,Lg=Math.sqrt,Ny=Math.cos,Gy=Math.sin,We=function(t){return typeof t=="string"},Ee=function(t){return typeof t=="function"},Hn=function(t){return typeof t=="number"},Sh=function(t){return typeof t>"u"},hn=function(t){return typeof t=="object"},BA=function(t){return t!==!1},Uh=function(){return typeof window<"u"},Ga=function(t){return Ee(t)||We(t)},Dg=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},rA=Array.isArray,vu=/(?:-?\.?\d|\.)+/gi,Pg=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Fr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Jl=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Hg=/[+-]=-?[.\d]+/,Og=/[^,'"\[\]\s]+/gi,ky=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,ve,rn,wu,bh,IA={},To={},Ng,Gg=function(t){return(To=Ji(t,IA))&&CA},Fh=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},js=function(t,e){return!e&&console.warn(t)},kg=function(t,e){return t&&(IA[t]=e)&&To&&(To[t]=e)||IA},$s=function(){return 0},Vy={suppressEvents:!0,isStart:!0,kill:!1},vo={suppressEvents:!0,kill:!1},zy={suppressEvents:!0},Th={},hi=[],Cu={},Vg,SA={},Zl={},vd=30,wo=[],Qh="",Ih=function(t){var e=t[0],A,i;if(hn(e)||Ee(e)||(t=[t]),!(A=(e._gsap||{}).harness)){for(i=wo.length;i--&&!wo[i].targetTest(e););A=wo[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new fm(t[i],A)))||t.splice(i,1);return t},Ni=function(t){return t._gsap||Ih(GA(t))[0]._gsap},zg=function(t,e,A){return(A=t[e])&&Ee(A)?t[e]():Sh(A)&&t.getAttribute&&t.getAttribute(e)||A},_A=function(t,e){return(t=t.split(",")).forEach(e)||t},Ue=function(t){return Math.round(t*1e5)/1e5||0},Ve=function(t){return Math.round(t*1e7)/1e7||0},Dr=function(t,e){var A=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),A==="+"?t+i:A==="-"?t-i:A==="*"?t*i:t/i},Ky=function(t,e){for(var A=e.length,i=0;t.indexOf(e[i])<0&&++i<A;);return i<A},Qo=function(){var t=hi.length,e=hi.slice(0),A,i;for(Cu={},hi.length=0,A=0;A<t;A++)i=e[A],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Kg=function(t,e,A,i){hi.length&&!iA&&Qo(),t.render(e,A,iA&&e<0&&(t._initted||t._startAt)),hi.length&&!iA&&Qo()},Wg=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(Og).length<2?e:We(t)?t.trim():t},Xg=function(t){return t},zA=function(t,e){for(var A in e)A in t||(t[A]=e[A]);return t},Wy=function(t){return function(e,A){for(var i in A)i in e||i==="duration"&&t||i==="ease"||(e[i]=A[i])}},Ji=function(t,e){for(var A in e)t[A]=e[A];return t},wd=function n(t,e){for(var A in e)A!=="__proto__"&&A!=="constructor"&&A!=="prototype"&&(t[A]=hn(e[A])?n(t[A]||(t[A]={}),e[A]):e[A]);return t},Io=function(t,e){var A={},i;for(i in t)i in e||(A[i]=t[i]);return A},Ds=function(t){var e=t.parent||ve,A=t.keyframes?Wy(rA(t.keyframes)):zA;if(BA(t.inherit))for(;e;)A(t,e.vars.defaults),e=e.parent||e._dp;return t},Xy=function(t,e){for(var A=t.length,i=A===e.length;i&&A--&&t[A]===e[A];);return A<0},Yg=function(t,e,A,i,r){var s=t[i],a;if(r)for(a=e[r];s&&s[r]>a;)s=s._prev;return s?(e._next=s._next,s._next=e):(e._next=t[A],t[A]=e),e._next?e._next._prev=e:t[i]=e,e._prev=s,e.parent=e._dp=t,e},el=function(t,e,A,i){A===void 0&&(A="_first"),i===void 0&&(i="_last");var r=e._prev,s=e._next;r?r._next=s:t[A]===e&&(t[A]=s),s?s._prev=r:t[i]===e&&(t[i]=r),e._next=e._prev=e.parent=null},Bi=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Gi=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var A=t;A;)A._dirty=1,A=A.parent;return t},Yy=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},xu=function(t,e,A,i){return t._startAt&&(iA?t._startAt.revert(vo):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},Jy=function n(t){return!t||t._ts&&n(t.parent)},Cd=function(t){return t._repeat?Yr(t._tTime,t=t.duration()+t._rDelay)*t:0},Yr=function(t,e){var A=Math.floor(t/=e);return t&&A===t?A-1:A},Ro=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Al=function(t){return t._end=Ve(t._start+(t._tDur/Math.abs(t._ts||t._rts||fe)||0))},nl=function(t,e){var A=t._dp;return A&&A.smoothChildTiming&&t._ts&&(t._start=Ve(A._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Al(t),A._dirty||Gi(A,t)),t},Jg=function(t,e){var A;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(A=Ro(t.rawTime(),e),(!e._dur||ca(0,e.totalDuration(),A)-e._tTime>fe)&&e.render(A,!0)),Gi(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(A=t;A._dp;)A.rawTime()>=0&&A.totalTime(A._tTime),A=A._dp;t._zTime=-fe}},an=function(t,e,A,i){return e.parent&&Bi(e),e._start=Ve((Hn(A)?A:A||t!==ve?DA(t,A,e):t._time)+e._delay),e._end=Ve(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Yg(t,e,"_first","_last",t._sort?"_start":0),yu(e)||(t._recent=e),i||Jg(t,e),t._ts<0&&nl(t,t._tTime),t},Zg=function(t,e){return(IA.ScrollTrigger||Fh("scrollTrigger",e))&&IA.ScrollTrigger.create(e,t)},qg=function(t,e,A,i,r){if(Lh(t,e,r),!t._initted)return 1;if(!A&&t._pt&&!iA&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Vg!==bA.frame)return hi.push(t),t._lazy=[r,i],1},Zy=function n(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||n(e))},yu=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},qy=function(t,e,A,i){var r=t.ratio,s=e<0||!e&&(!t._start&&Zy(t)&&!(!t._initted&&yu(t))||(t._ts<0||t._dp._ts<0)&&!yu(t))?0:1,a=t._rDelay,o=0,l,c,u;if(a&&t._repeat&&(o=ca(0,t._tDur,e),c=Yr(o,a),t._yoyo&&c&1&&(s=1-s),c!==Yr(t._tTime,a)&&(r=1-s,t.vars.repeatRefresh&&t._initted&&t.invalidate())),s!==r||iA||i||t._zTime===fe||!e&&t._zTime){if(!t._initted&&qg(t,e,i,A,o))return;for(u=t._zTime,t._zTime=e||(A?fe:0),A||(A=e&&!u),t.ratio=s,t._from&&(s=1-s),t._time=0,t._tTime=o,l=t._pt;l;)l.r(s,l.d),l=l._next;e<0&&xu(t,e,A,!0),t._onUpdate&&!A&&TA(t,"onUpdate"),o&&t._repeat&&!A&&t.parent&&TA(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===s&&(s&&Bi(t,1),!A&&!iA&&(TA(t,s?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},jy=function(t,e,A){var i;if(A>e)for(i=t._first;i&&i._start<=A;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=A;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},Jr=function(t,e,A,i){var r=t._repeat,s=Ve(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=s/t._dur),t._dur=s,t._tDur=r?r<0?1e10:Ve(s*(r+1)+t._rDelay*r):s,a>0&&!i&&nl(t,t._tTime=t._tDur*a),t.parent&&Al(t),A||Gi(t.parent,t),t},xd=function(t){return t instanceof cA?Gi(t):Jr(t,t._dur)},$y={_start:0,endTime:$s,totalDuration:$s},DA=function n(t,e,A){var i=t.labels,r=t._recent||$y,s=t.duration()>=NA?r.endTime(!1):t._dur,a,o,l;return We(e)&&(isNaN(e)||e in i)?(o=e.charAt(0),l=e.substr(-1)==="%",a=e.indexOf("="),o==="<"||o===">"?(a>=0&&(e=e.replace(/=/,"")),(o==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(l?(a<0?r:A).totalDuration()/100:1)):a<0?(e in i||(i[e]=s),i[e]):(o=parseFloat(e.charAt(a-1)+e.substr(a+1)),l&&A&&(o=o/100*(rA(A)?A[0]:A).totalDuration()),a>1?n(t,e.substr(0,a-1),A)+o:s+o)):e==null?s:+e},Ps=function(t,e,A){var i=Hn(e[1]),r=(i?2:1)+(t<2?0:1),s=e[r],a,o;if(i&&(s.duration=e[1]),s.parent=A,t){for(a=s,o=A;o&&!("immediateRender"in a);)a=o.vars.defaults||{},o=BA(o.vars.inherit)&&o.parent;s.immediateRender=BA(a.immediateRender),t<2?s.runBackwards=1:s.startAt=e[r-1]}return new Qe(e[0],s,e[r+1])},wi=function(t,e){return t||t===0?e(t):e},ca=function(t,e,A){return A<t?t:A>e?e:A},AA=function(t,e){return!We(t)||!(e=ky.exec(t))?"":e[1]},tE=function(t,e,A){return wi(A,function(i){return ca(t,e,i)})},Eu=[].slice,jg=function(t,e){return t&&hn(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&hn(t[0]))&&!t.nodeType&&t!==rn},eE=function(t,e,A){return A===void 0&&(A=[]),t.forEach(function(i){var r;return We(i)&&!e||jg(i,1)?(r=A).push.apply(r,GA(i)):A.push(i)})||A},GA=function(t,e,A){return _e&&!e&&_e.selector?_e.selector(t):We(t)&&!A&&(wu||!Zr())?Eu.call((e||bh).querySelectorAll(t),0):rA(t)?eE(t,A):jg(t)?Eu.call(t,0):t?[t]:[]},Mu=function(t){return t=GA(t)[0]||js("Invalid scope")||{},function(e){var A=t.current||t.nativeElement||t;return GA(e,A.querySelectorAll?A:A===t?js("Invalid scope")||bh.createElement("div"):t)}},$g=function(t){return t.sort(function(){return .5-Math.random()})},tm=function(t){if(Ee(t))return t;var e=hn(t)?t:{each:t},A=ki(e.ease),i=e.from||0,r=parseFloat(e.base)||0,s={},a=i>0&&i<1,o=isNaN(i)||a,l=e.axis,c=i,u=i;return We(i)?c=u={center:.5,edges:.5,end:1}[i]||0:!a&&o&&(c=i[0],u=i[1]),function(h,f,d){var m=(d||e).length,g=s[m],p,_,C,B,S,x,E,M,v;if(!g){if(v=e.grid==="auto"?0:(e.grid||[1,NA])[1],!v){for(E=-NA;E<(E=d[v++].getBoundingClientRect().left)&&v<m;);v<m&&v--}for(g=s[m]=[],p=o?Math.min(v,m)*c-.5:i%v,_=v===NA?0:o?m*u/v-.5:i/v|0,E=0,M=NA,x=0;x<m;x++)C=x%v-p,B=_-(x/v|0),g[x]=S=l?Math.abs(l==="y"?B:C):Lg(C*C+B*B),S>E&&(E=S),S<M&&(M=S);i==="random"&&$g(g),g.max=E-M,g.min=M,g.v=m=(parseFloat(e.amount)||parseFloat(e.each)*(v>m?m-1:l?l==="y"?m/v:v:Math.max(v,m/v))||0)*(i==="edges"?-1:1),g.b=m<0?r-m:r,g.u=AA(e.amount||e.each)||0,A=A&&m<0?cm(A):A}return m=(g[h]-g.min)/g.max||0,Ve(g.b+(A?A(m):m)*g.v)+g.u}},Su=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(A){var i=Ve(Math.round(parseFloat(A)/t)*t*e);return(i-i%1)/e+(Hn(A)?0:AA(A))}},em=function(t,e){var A=rA(t),i,r;return!A&&hn(t)&&(i=A=t.radius||NA,t.values?(t=GA(t.values),(r=!Hn(t[0]))&&(i*=i)):t=Su(t.increment)),wi(e,A?Ee(t)?function(s){return r=t(s),Math.abs(r-s)<=i?r:s}:function(s){for(var a=parseFloat(r?s.x:s),o=parseFloat(r?s.y:0),l=NA,c=0,u=t.length,h,f;u--;)r?(h=t[u].x-a,f=t[u].y-o,h=h*h+f*f):h=Math.abs(t[u]-a),h<l&&(l=h,c=u);return c=!i||l<=i?t[c]:s,r||c===s||Hn(s)?c:c+AA(s)}:Su(t))},Am=function(t,e,A,i){return wi(rA(t)?!e:A===!0?!!(A=0):!i,function(){return rA(t)?t[~~(Math.random()*t.length)]:(A=A||1e-5)&&(i=A<1?Math.pow(10,(A+"").length-2):1)&&Math.floor(Math.round((t-A/2+Math.random()*(e-t+A*.99))/A)*A*i)/i})},AE=function(){for(var t=arguments.length,e=new Array(t),A=0;A<t;A++)e[A]=arguments[A];return function(i){return e.reduce(function(r,s){return s(r)},i)}},nE=function(t,e){return function(A){return t(parseFloat(A))+(e||AA(A))}},iE=function(t,e,A){return im(t,e,0,1,A)},nm=function(t,e,A){return wi(A,function(i){return t[~~e(i)]})},rE=function n(t,e,A){var i=e-t;return rA(t)?nm(t,n(0,t.length),e):wi(A,function(r){return(i+(r-t)%i)%i+t})},sE=function n(t,e,A){var i=e-t,r=i*2;return rA(t)?nm(t,n(0,t.length-1),e):wi(A,function(s){return s=(r+(s-t)%r)%r||0,t+(s>i?r-s:s)})},ta=function(t){for(var e=0,A="",i,r,s,a;~(i=t.indexOf("random(",e));)s=t.indexOf(")",i),a=t.charAt(i+7)==="[",r=t.substr(i+7,s-i-7).match(a?Og:vu),A+=t.substr(e,i-e)+Am(a?r:+r[0],a?0:+r[1],+r[2]||1e-5),e=s+1;return A+t.substr(e,t.length-e)},im=function(t,e,A,i,r){var s=e-t,a=i-A;return wi(r,function(o){return A+((o-t)/s*a||0)})},aE=function n(t,e,A,i){var r=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!r){var s=We(t),a={},o,l,c,u,h;if(A===!0&&(i=1)&&(A=null),s)t={p:t},e={p:e};else if(rA(t)&&!rA(e)){for(c=[],u=t.length,h=u-2,l=1;l<u;l++)c.push(n(t[l-1],t[l]));u--,r=function(d){d*=u;var m=Math.min(h,~~d);return c[m](d-m)},A=e}else i||(t=Ji(rA(t)?[]:{},t));if(!c){for(o in e)Rh.call(a,t,o,"get",e[o]);r=function(d){return Hh(d,a)||(s?t.p:t)}}}return wi(A,r)},yd=function(t,e,A){var i=t.labels,r=NA,s,a,o;for(s in i)a=i[s]-e,a<0==!!A&&a&&r>(a=Math.abs(a))&&(o=s,r=a);return o},TA=function(t,e,A){var i=t.vars,r=i[e],s=_e,a=t._ctx,o,l,c;if(r)return o=i[e+"Params"],l=i.callbackScope||t,A&&hi.length&&Qo(),a&&(_e=a),c=o?r.apply(l,o):r.call(l),_e=s,c},ws=function(t){return Bi(t),t.scrollTrigger&&t.scrollTrigger.kill(!!iA),t.progress()<1&&TA(t,"onInterrupt"),t},Tr,rm=[],sm=function(t){if(t)if(t=!t.name&&t.default||t,Uh()||t.headless){var e=t.name,A=Ee(t),i=e&&!A&&t.init?function(){this._props=[]}:t,r={init:$s,render:Hh,add:Rh,kill:xE,modifier:CE,rawVars:0},s={targetTest:0,get:0,getSetter:Ph,aliases:{},register:0};if(Zr(),t!==i){if(SA[e])return;zA(i,zA(Io(t,r),s)),Ji(i.prototype,Ji(r,Io(t,s))),SA[i.prop=e]=i,t.targetTest&&(wo.push(i),Th[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}kg(e,i),t.register&&t.register(CA,i,vA)}else rm.push(t)},ce=255,Cs={aqua:[0,ce,ce],lime:[0,ce,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,ce],navy:[0,0,128],white:[ce,ce,ce],olive:[128,128,0],yellow:[ce,ce,0],orange:[ce,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[ce,0,0],pink:[ce,192,203],cyan:[0,ce,ce],transparent:[ce,ce,ce,0]},ql=function(t,e,A){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(A-e)*t*6:t<.5?A:t*3<2?e+(A-e)*(2/3-t)*6:e)*ce+.5|0},am=function(t,e,A){var i=t?Hn(t)?[t>>16,t>>8&ce,t&ce]:0:Cs.black,r,s,a,o,l,c,u,h,f,d;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Cs[t])i=Cs[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),s=t.charAt(2),a=t.charAt(3),t="#"+r+r+s+s+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&ce,i&ce,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&ce,t&ce]}else if(t.substr(0,3)==="hsl"){if(i=d=t.match(vu),!e)o=+i[0]%360/360,l=+i[1]/100,c=+i[2]/100,s=c<=.5?c*(l+1):c+l-c*l,r=c*2-s,i.length>3&&(i[3]*=1),i[0]=ql(o+1/3,r,s),i[1]=ql(o,r,s),i[2]=ql(o-1/3,r,s);else if(~t.indexOf("="))return i=t.match(Pg),A&&i.length<4&&(i[3]=1),i}else i=t.match(vu)||Cs.transparent;i=i.map(Number)}return e&&!d&&(r=i[0]/ce,s=i[1]/ce,a=i[2]/ce,u=Math.max(r,s,a),h=Math.min(r,s,a),c=(u+h)/2,u===h?o=l=0:(f=u-h,l=c>.5?f/(2-u-h):f/(u+h),o=u===r?(s-a)/f+(s<a?6:0):u===s?(a-r)/f+2:(r-s)/f+4,o*=60),i[0]=~~(o+.5),i[1]=~~(l*100+.5),i[2]=~~(c*100+.5)),A&&i.length<4&&(i[3]=1),i},om=function(t){var e=[],A=[],i=-1;return t.split(fi).forEach(function(r){var s=r.match(Fr)||[];e.push.apply(e,s),A.push(i+=s.length+1)}),e.c=A,e},Ed=function(t,e,A){var i="",r=(t+i).match(fi),s=e?"hsla(":"rgba(",a=0,o,l,c,u;if(!r)return t;if(r=r.map(function(h){return(h=am(h,e,1))&&s+(e?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),A&&(c=om(t),o=A.c,o.join(i)!==c.c.join(i)))for(l=t.replace(fi,"1").split(Fr),u=l.length-1;a<u;a++)i+=l[a]+(~o.indexOf(a)?r.shift()||s+"0,0,0,0)":(c.length?c:r.length?r:A).shift());if(!l)for(l=t.split(fi),u=l.length-1;a<u;a++)i+=l[a]+r[a];return i+l[u]},fi=function(){var n="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Cs)n+="|"+t+"\\b";return new RegExp(n+")","gi")}(),oE=/hsl[a]?\(/,lm=function(t){var e=t.join(" "),A;if(fi.lastIndex=0,fi.test(e))return A=oE.test(e),t[1]=Ed(t[1],A),t[0]=Ed(t[0],A,om(t[1])),!0},ea,bA=function(){var n=Date.now,t=500,e=33,A=n(),i=A,r=1e3/240,s=r,a=[],o,l,c,u,h,f,d=function m(g){var p=n()-i,_=g===!0,C,B,S,x;if((p>t||p<0)&&(A+=p-e),i+=p,S=i-A,C=S-s,(C>0||_)&&(x=++u.frame,h=S-u.time*1e3,u.time=S=S/1e3,s+=C+(C>=r?4:r-C),B=1),_||(o=l(m)),B)for(f=0;f<a.length;f++)a[f](S,h,x,g)};return u={time:0,frame:0,tick:function(){d(!0)},deltaRatio:function(g){return h/(1e3/(g||60))},wake:function(){Ng&&(!wu&&Uh()&&(rn=wu=window,bh=rn.document||{},IA.gsap=CA,(rn.gsapVersions||(rn.gsapVersions=[])).push(CA.version),Gg(To||rn.GreenSockGlobals||!rn.gsap&&rn||{}),rm.forEach(sm)),c=typeof requestAnimationFrame<"u"&&requestAnimationFrame,o&&u.sleep(),l=c||function(g){return setTimeout(g,s-u.time*1e3+1|0)},ea=1,d(2))},sleep:function(){(c?cancelAnimationFrame:clearTimeout)(o),ea=0,l=$s},lagSmoothing:function(g,p){t=g||1/0,e=Math.min(p||33,t)},fps:function(g){r=1e3/(g||240),s=u.time*1e3+r},add:function(g,p,_){var C=p?function(B,S,x,E){g(B,S,x,E),u.remove(C)}:g;return u.remove(g),a[_?"unshift":"push"](C),Zr(),C},remove:function(g,p){~(p=a.indexOf(g))&&a.splice(p,1)&&f>=p&&f--},_listeners:a},u}(),Zr=function(){return!ea&&bA.wake()},Zt={},lE=/^[\d.\-M][\d.\-,\s]/,cE=/["']/g,uE=function(t){for(var e={},A=t.substr(1,t.length-3).split(":"),i=A[0],r=1,s=A.length,a,o,l;r<s;r++)o=A[r],a=r!==s-1?o.lastIndexOf(","):o.length,l=o.substr(0,a),e[i]=isNaN(l)?l.replace(cE,"").trim():+l,i=o.substr(a+1).trim();return e},hE=function(t){var e=t.indexOf("(")+1,A=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<A?t.indexOf(")",A+1):A)},fE=function(t){var e=(t+"").split("("),A=Zt[e[0]];return A&&e.length>1&&A.config?A.config.apply(null,~t.indexOf("{")?[uE(e[1])]:hE(t).split(",").map(Wg)):Zt._CE&&lE.test(t)?Zt._CE("",t):A},cm=function(t){return function(e){return 1-t(1-e)}},um=function n(t,e){for(var A=t._first,i;A;)A instanceof cA?n(A,e):A.vars.yoyoEase&&(!A._yoyo||!A._repeat)&&A._yoyo!==e&&(A.timeline?n(A.timeline,e):(i=A._ease,A._ease=A._yEase,A._yEase=i,A._yoyo=e)),A=A._next},ki=function(t,e){return t&&(Ee(t)?t:Zt[t]||fE(t))||e},tr=function(t,e,A,i){A===void 0&&(A=function(o){return 1-e(1-o)}),i===void 0&&(i=function(o){return o<.5?e(o*2)/2:1-e((1-o)*2)/2});var r={easeIn:e,easeOut:A,easeInOut:i},s;return _A(t,function(a){Zt[a]=IA[a]=r,Zt[s=a.toLowerCase()]=A;for(var o in r)Zt[s+(o==="easeIn"?".in":o==="easeOut"?".out":".inOut")]=Zt[a+"."+o]=r[o]}),r},hm=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},jl=function n(t,e,A){var i=e>=1?e:1,r=(A||(t?.3:.45))/(e<1?e:1),s=r/_u*(Math.asin(1/i)||0),a=function(c){return c===1?1:i*Math.pow(2,-10*c)*Gy((c-s)*r)+1},o=t==="out"?a:t==="in"?function(l){return 1-a(1-l)}:hm(a);return r=_u/r,o.config=function(l,c){return n(t,l,c)},o},$l=function n(t,e){e===void 0&&(e=1.70158);var A=function(s){return s?--s*s*((e+1)*s+e)+1:0},i=t==="out"?A:t==="in"?function(r){return 1-A(1-r)}:hm(A);return i.config=function(r){return n(t,r)},i};_A("Linear,Quad,Cubic,Quart,Quint,Strong",function(n,t){var e=t<5?t+1:t;tr(n+",Power"+(e-1),t?function(A){return Math.pow(A,e)}:function(A){return A},function(A){return 1-Math.pow(1-A,e)},function(A){return A<.5?Math.pow(A*2,e)/2:1-Math.pow((1-A)*2,e)/2})});Zt.Linear.easeNone=Zt.none=Zt.Linear.easeIn;tr("Elastic",jl("in"),jl("out"),jl());(function(n,t){var e=1/t,A=2*e,i=2.5*e,r=function(a){return a<e?n*a*a:a<A?n*Math.pow(a-1.5/t,2)+.75:a<i?n*(a-=2.25/t)*a+.9375:n*Math.pow(a-2.625/t,2)+.984375};tr("Bounce",function(s){return 1-r(1-s)},r)})(7.5625,2.75);tr("Expo",function(n){return n?Math.pow(2,10*(n-1)):0});tr("Circ",function(n){return-(Lg(1-n*n)-1)});tr("Sine",function(n){return n===1?1:-Ny(n*Hy)+1});tr("Back",$l("in"),$l("out"),$l());Zt.SteppedEase=Zt.steps=IA.SteppedEase={config:function(t,e){t===void 0&&(t=1);var A=1/t,i=t+(e?0:1),r=e?1:0,s=1-fe;return function(a){return((i*ca(0,s,a)|0)+r)*A}}};Xr.ease=Zt["quad.out"];_A("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(n){return Qh+=n+","+n+"Params,"});var fm=function(t,e){this.id=Oy++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:zg,this.set=e?e.getSetter:Ph},Aa=function(){function n(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Jr(this,+e.duration,1,1),this.data=e.data,_e&&(this._ctx=_e,_e.data.push(this)),ea||bA.wake()}var t=n.prototype;return t.delay=function(A){return A||A===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+A-this._delay),this._delay=A,this):this._delay},t.duration=function(A){return arguments.length?this.totalDuration(this._repeat>0?A+(A+this._rDelay)*this._repeat:A):this.totalDuration()&&this._dur},t.totalDuration=function(A){return arguments.length?(this._dirty=0,Jr(this,this._repeat<0?A:(A-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(A,i){if(Zr(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(nl(this,A),!r._dp||r.parent||Jg(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&A<this._tDur||this._ts<0&&A>0||!this._tDur&&!A)&&an(this._dp,this,this._start-this._delay)}return(this._tTime!==A||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===fe||!A&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=A),Kg(this,A,i)),this},t.time=function(A,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),A+Cd(this))%(this._dur+this._rDelay)||(A?this._dur:0),i):this._time},t.totalProgress=function(A,i){return arguments.length?this.totalTime(this.totalDuration()*A,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>0?1:0},t.progress=function(A,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-A:A)+Cd(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(A,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(A-1)*r,i):this._repeat?Yr(this._tTime,r)+1:1},t.timeScale=function(A,i){if(!arguments.length)return this._rts===-fe?0:this._rts;if(this._rts===A)return this;var r=this.parent&&this._ts?Ro(this.parent._time,this):this._tTime;return this._rts=+A||0,this._ts=this._ps||A===-fe?0:this._rts,this.totalTime(ca(-Math.abs(this._delay),this._tDur,r),i!==!1),Al(this),Yy(this)},t.paused=function(A){return arguments.length?(this._ps!==A&&(this._ps=A,A?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Zr(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==fe&&(this._tTime-=fe)))),this):this._ps},t.startTime=function(A){if(arguments.length){this._start=A;var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&an(i,this,A-this._delay),this}return this._start},t.endTime=function(A){return this._start+(BA(A)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(A){var i=this.parent||this._dp;return i?A&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Ro(i.rawTime(A),this):this._tTime:this._tTime},t.revert=function(A){A===void 0&&(A=zy);var i=iA;return iA=A,(this._initted||this._startAt)&&(this.timeline&&this.timeline.revert(A),this.totalTime(-.01,A.suppressEvents)),this.data!=="nested"&&A.kill!==!1&&this.kill(),iA=i,this},t.globalTime=function(A){for(var i=this,r=arguments.length?A:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(A):r},t.repeat=function(A){return arguments.length?(this._repeat=A===1/0?-2:A,xd(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(A){if(arguments.length){var i=this._time;return this._rDelay=A,xd(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(A){return arguments.length?(this._yoyo=A,this):this._yoyo},t.seek=function(A,i){return this.totalTime(DA(this,A),BA(i))},t.restart=function(A,i){return this.play().totalTime(A?-this._delay:0,BA(i))},t.play=function(A,i){return A!=null&&this.seek(A,i),this.reversed(!1).paused(!1)},t.reverse=function(A,i){return A!=null&&this.seek(A||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(A,i){return A!=null&&this.seek(A,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(A){return arguments.length?(!!A!==this.reversed()&&this.timeScale(-this._rts||(A?-fe:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-fe,this},t.isActive=function(){var A=this.parent||this._dp,i=this._start,r;return!!(!A||this._ts&&this._initted&&A.isActive()&&(r=A.rawTime(!0))>=i&&r<this.endTime(!0)-fe)},t.eventCallback=function(A,i,r){var s=this.vars;return arguments.length>1?(i?(s[A]=i,r&&(s[A+"Params"]=r),A==="onUpdate"&&(this._onUpdate=i)):delete s[A],this):s[A]},t.then=function(A){var i=this;return new Promise(function(r){var s=Ee(A)?A:Xg,a=function(){var l=i.then;i.then=null,Ee(s)&&(s=s(i))&&(s.then||s===i)&&(i.then=l),r(s),i.then=l};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?a():i._prom=a})},t.kill=function(){ws(this)},n}();zA(Aa.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-fe,_prom:0,_ps:!1,_rts:1});var cA=function(n){Rg(t,n);function t(A,i){var r;return A===void 0&&(A={}),r=n.call(this,A)||this,r.labels={},r.smoothChildTiming=!!A.smoothChildTiming,r.autoRemoveChildren=!!A.autoRemoveChildren,r._sort=BA(A.sortChildren),ve&&an(A.parent||ve,Mn(r),i),A.reversed&&r.reverse(),A.paused&&r.paused(!0),A.scrollTrigger&&Zg(Mn(r),A.scrollTrigger),r}var e=t.prototype;return e.to=function(i,r,s){return Ps(0,arguments,this),this},e.from=function(i,r,s){return Ps(1,arguments,this),this},e.fromTo=function(i,r,s,a){return Ps(2,arguments,this),this},e.set=function(i,r,s){return r.duration=0,r.parent=this,Ds(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Qe(i,r,DA(this,s),1),this},e.call=function(i,r,s){return an(this,Qe.delayedCall(0,i,r),s)},e.staggerTo=function(i,r,s,a,o,l,c){return s.duration=r,s.stagger=s.stagger||a,s.onComplete=l,s.onCompleteParams=c,s.parent=this,new Qe(i,s,DA(this,o)),this},e.staggerFrom=function(i,r,s,a,o,l,c){return s.runBackwards=1,Ds(s).immediateRender=BA(s.immediateRender),this.staggerTo(i,r,s,a,o,l,c)},e.staggerFromTo=function(i,r,s,a,o,l,c,u){return a.startAt=s,Ds(a).immediateRender=BA(a.immediateRender),this.staggerTo(i,r,a,o,l,c,u)},e.render=function(i,r,s){var a=this._time,o=this._dirty?this.totalDuration():this._tDur,l=this._dur,c=i<=0?0:Ve(i),u=this._zTime<0!=i<0&&(this._initted||!l),h,f,d,m,g,p,_,C,B,S,x,E;if(this!==ve&&c>o&&i>=0&&(c=o),c!==this._tTime||s||u){if(a!==this._time&&l&&(c+=this._time-a,i+=this._time-a),h=c,B=this._start,C=this._ts,p=!C,u&&(l||(a=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(x=this._yoyo,g=l+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(g*100+i,r,s);if(h=Ve(c%g),c===o?(m=this._repeat,h=l):(m=~~(c/g),m&&m===c/g&&(h=l,m--),h>l&&(h=l)),S=Yr(this._tTime,g),!a&&this._tTime&&S!==m&&this._tTime-S*g-this._dur<=0&&(S=m),x&&m&1&&(h=l-h,E=1),m!==S&&!this._lock){var M=x&&S&1,v=M===(x&&m&1);if(m<S&&(M=!M),a=M?0:c%l?l:c,this._lock=1,this.render(a||(E?0:Ve(m*g)),r,!l)._lock=0,this._tTime=c,!r&&this.parent&&TA(this,"onRepeat"),this.vars.repeatRefresh&&!E&&(this.invalidate()._lock=1),a&&a!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(l=this._dur,o=this._tDur,v&&(this._lock=2,a=M?l:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!E&&this.invalidate()),this._lock=0,!this._ts&&!p)return this;um(this,E)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(_=jy(this,Ve(a),Ve(h)),_&&(c-=h-(h=_._start))),this._tTime=c,this._time=h,this._act=!C,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&h&&!r&&!m&&(TA(this,"onStart"),this._tTime!==c))return this;if(h>=a&&i>=0)for(f=this._first;f;){if(d=f._next,(f._act||h>=f._start)&&f._ts&&_!==f){if(f.parent!==this)return this.render(i,r,s);if(f.render(f._ts>0?(h-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(h-f._start)*f._ts,r,s),h!==this._time||!this._ts&&!p){_=0,d&&(c+=this._zTime=-fe);break}}f=d}else{f=this._last;for(var w=i<0?i:h;f;){if(d=f._prev,(f._act||w<=f._end)&&f._ts&&_!==f){if(f.parent!==this)return this.render(i,r,s);if(f.render(f._ts>0?(w-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(w-f._start)*f._ts,r,s||iA&&(f._initted||f._startAt)),h!==this._time||!this._ts&&!p){_=0,d&&(c+=this._zTime=w?-fe:fe);break}}f=d}}if(_&&!r&&(this.pause(),_.render(h>=a?0:-fe)._zTime=h>=a?1:-1,this._ts))return this._start=B,Al(this),this.render(i,r,s);this._onUpdate&&!r&&TA(this,"onUpdate",!0),(c===o&&this._tTime>=this.totalDuration()||!c&&a)&&(B===this._start||Math.abs(C)!==Math.abs(this._ts))&&(this._lock||((i||!l)&&(c===o&&this._ts>0||!c&&this._ts<0)&&Bi(this,1),!r&&!(i<0&&!a)&&(c||a||!o)&&(TA(this,c===o&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(c<o&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,r){var s=this;if(Hn(r)||(r=DA(this,r,i)),!(i instanceof Aa)){if(rA(i))return i.forEach(function(a){return s.add(a,r)}),this;if(We(i))return this.addLabel(i,r);if(Ee(i))i=Qe.delayedCall(0,i);else return this}return this!==i?an(this,i,r):this},e.getChildren=function(i,r,s,a){i===void 0&&(i=!0),r===void 0&&(r=!0),s===void 0&&(s=!0),a===void 0&&(a=-NA);for(var o=[],l=this._first;l;)l._start>=a&&(l instanceof Qe?r&&o.push(l):(s&&o.push(l),i&&o.push.apply(o,l.getChildren(!0,r,s)))),l=l._next;return o},e.getById=function(i){for(var r=this.getChildren(1,1,1),s=r.length;s--;)if(r[s].vars.id===i)return r[s]},e.remove=function(i){return We(i)?this.removeLabel(i):Ee(i)?this.killTweensOf(i):(el(this,i),i===this._recent&&(this._recent=this._last),Gi(this))},e.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ve(bA.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),n.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},e.addLabel=function(i,r){return this.labels[i]=DA(this,r),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,r,s){var a=Qe.delayedCall(0,r||$s,s);return a.data="isPause",this._hasPause=1,an(this,a,DA(this,i))},e.removePause=function(i){var r=this._first;for(i=DA(this,i);r;)r._start===i&&r.data==="isPause"&&Bi(r),r=r._next},e.killTweensOf=function(i,r,s){for(var a=this.getTweensOf(i,s),o=a.length;o--;)ii!==a[o]&&a[o].kill(i,r);return this},e.getTweensOf=function(i,r){for(var s=[],a=GA(i),o=this._first,l=Hn(r),c;o;)o instanceof Qe?Ky(o._targets,a)&&(l?(!ii||o._initted&&o._ts)&&o.globalTime(0)<=r&&o.globalTime(o.totalDuration())>r:!r||o.isActive())&&s.push(o):(c=o.getTweensOf(a,r)).length&&s.push.apply(s,c),o=o._next;return s},e.tweenTo=function(i,r){r=r||{};var s=this,a=DA(s,i),o=r,l=o.startAt,c=o.onStart,u=o.onStartParams,h=o.immediateRender,f,d=Qe.to(s,zA({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(l&&"time"in l?l.time:s._time))/s.timeScale())||fe,onStart:function(){if(s.pause(),!f){var g=r.duration||Math.abs((a-(l&&"time"in l?l.time:s._time))/s.timeScale());d._dur!==g&&Jr(d,g,0,1).render(d._time,!0,!0),f=1}c&&c.apply(d,u||[])}},r));return h?d.render(0):d},e.tweenFromTo=function(i,r,s){return this.tweenTo(r,zA({startAt:{time:DA(this,i)}},s))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),yd(this,DA(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),yd(this,DA(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+fe)},e.shiftChildren=function(i,r,s){s===void 0&&(s=0);for(var a=this._first,o=this.labels,l;a;)a._start>=s&&(a._start+=i,a._end+=i),a=a._next;if(r)for(l in o)o[l]>=s&&(o[l]+=i);return Gi(this)},e.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return n.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,s;r;)s=r._next,this.remove(r),r=s;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Gi(this)},e.totalDuration=function(i){var r=0,s=this,a=s._last,o=NA,l,c,u;if(arguments.length)return s.timeScale((s._repeat<0?s.duration():s.totalDuration())/(s.reversed()?-i:i));if(s._dirty){for(u=s.parent;a;)l=a._prev,a._dirty&&a.totalDuration(),c=a._start,c>o&&s._sort&&a._ts&&!s._lock?(s._lock=1,an(s,a,c-a._delay,1)._lock=0):o=c,c<0&&a._ts&&(r-=c,(!u&&!s._dp||u&&u.smoothChildTiming)&&(s._start+=c/s._ts,s._time-=c,s._tTime-=c),s.shiftChildren(-c,!1,-1/0),o=0),a._end>r&&a._ts&&(r=a._end),a=l;Jr(s,s===ve&&s._time>r?s._time:r,1,1),s._dirty=0}return s._tDur},t.updateRoot=function(i){if(ve._ts&&(Kg(ve,Ro(i,ve)),Vg=bA.frame),bA.frame>=vd){vd+=QA.autoSleep||120;var r=ve._first;if((!r||!r._ts)&&QA.autoSleep&&bA._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||bA.sleep()}}},t}(Aa);zA(cA.prototype,{_lock:0,_hasPause:0,_forcing:0});var dE=function(t,e,A,i,r,s,a){var o=new vA(this._pt,t,e,0,1,_m,null,r),l=0,c=0,u,h,f,d,m,g,p,_;for(o.b=A,o.e=i,A+="",i+="",(p=~i.indexOf("random("))&&(i=ta(i)),s&&(_=[A,i],s(_,t,e),A=_[0],i=_[1]),h=A.match(Jl)||[];u=Jl.exec(i);)d=u[0],m=i.substring(l,u.index),f?f=(f+1)%5:m.substr(-5)==="rgba("&&(f=1),d!==h[c++]&&(g=parseFloat(h[c-1])||0,o._pt={_next:o._pt,p:m||c===1?m:",",s:g,c:d.charAt(1)==="="?Dr(g,d)-g:parseFloat(d)-g,m:f&&f<4?Math.round:0},l=Jl.lastIndex);return o.c=l<i.length?i.substring(l,i.length):"",o.fp=a,(Hg.test(i)||p)&&(o.e=0),this._pt=o,o},Rh=function(t,e,A,i,r,s,a,o,l,c){Ee(i)&&(i=i(r||0,t,s));var u=t[e],h=A!=="get"?A:Ee(u)?l?t[e.indexOf("set")||!Ee(t["get"+e.substr(3)])?e:"get"+e.substr(3)](l):t[e]():u,f=Ee(u)?l?_E:mm:Dh,d;if(We(i)&&(~i.indexOf("random(")&&(i=ta(i)),i.charAt(1)==="="&&(d=Dr(h,i)+(AA(h)||0),(d||d===0)&&(i=d))),!c||h!==i||Uu)return!isNaN(h*i)&&i!==""?(d=new vA(this._pt,t,e,+h||0,i-(h||0),typeof u=="boolean"?wE:Bm,0,f),l&&(d.fp=l),a&&d.modifier(a,this,t),this._pt=d):(!u&&!(e in t)&&Fh(e,i),dE.call(this,t,e,h,i,f,o||QA.stringFilter,l))},pE=function(t,e,A,i,r){if(Ee(t)&&(t=Hs(t,r,e,A,i)),!hn(t)||t.style&&t.nodeType||rA(t)||Dg(t))return We(t)?Hs(t,r,e,A,i):t;var s={},a;for(a in t)s[a]=Hs(t[a],r,e,A,i);return s},dm=function(t,e,A,i,r,s){var a,o,l,c;if(SA[t]&&(a=new SA[t]).init(r,a.rawVars?e[t]:pE(e[t],i,r,s,A),A,i,s)!==!1&&(A._pt=o=new vA(A._pt,r,t,0,1,a.render,a,0,a.priority),A!==Tr))for(l=A._ptLookup[A._targets.indexOf(r)],c=a._props.length;c--;)l[a._props[c]]=o;return a},ii,Uu,Lh=function n(t,e,A){var i=t.vars,r=i.ease,s=i.startAt,a=i.immediateRender,o=i.lazy,l=i.onUpdate,c=i.runBackwards,u=i.yoyoEase,h=i.keyframes,f=i.autoRevert,d=t._dur,m=t._startAt,g=t._targets,p=t.parent,_=p&&p.data==="nested"?p.vars.targets:g,C=t._overwrite==="auto"&&!Mh,B=t.timeline,S,x,E,M,v,w,b,L,Q,R,k,D,P;if(B&&(!h||!r)&&(r="none"),t._ease=ki(r,Xr.ease),t._yEase=u?cm(ki(u===!0?r:u,Xr.ease)):0,u&&t._yoyo&&!t._repeat&&(u=t._yEase,t._yEase=t._ease,t._ease=u),t._from=!B&&!!i.runBackwards,!B||h&&!i.stagger){if(L=g[0]?Ni(g[0]).harness:0,D=L&&i[L.prop],S=Io(i,Th),m&&(m._zTime<0&&m.progress(1),e<0&&c&&a&&!f?m.render(-1,!0):m.revert(c&&d?vo:Vy),m._lazy=0),s){if(Bi(t._startAt=Qe.set(g,zA({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!m&&BA(o),startAt:null,delay:0,onUpdate:l&&function(){return TA(t,"onUpdate")},stagger:0},s))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(iA||!a&&!f)&&t._startAt.revert(vo),a&&d&&e<=0&&A<=0){e&&(t._zTime=e);return}}else if(c&&d&&!m){if(e&&(a=!1),E=zA({overwrite:!1,data:"isFromStart",lazy:a&&!m&&BA(o),immediateRender:a,stagger:0,parent:p},S),D&&(E[L.prop]=D),Bi(t._startAt=Qe.set(g,E)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(iA?t._startAt.revert(vo):t._startAt.render(-1,!0)),t._zTime=e,!a)n(t._startAt,fe,fe);else if(!e)return}for(t._pt=t._ptCache=0,o=d&&BA(o)||o&&!d,x=0;x<g.length;x++){if(v=g[x],b=v._gsap||Ih(g)[x]._gsap,t._ptLookup[x]=R={},Cu[b.id]&&hi.length&&Qo(),k=_===g?x:_.indexOf(v),L&&(Q=new L).init(v,D||S,t,k,_)!==!1&&(t._pt=M=new vA(t._pt,v,Q.name,0,1,Q.render,Q,0,Q.priority),Q._props.forEach(function(H){R[H]=M}),Q.priority&&(w=1)),!L||D)for(E in S)SA[E]&&(Q=dm(E,S,t,k,v,_))?Q.priority&&(w=1):R[E]=M=Rh.call(t,v,E,"get",S[E],k,_,0,i.stringFilter);t._op&&t._op[x]&&t.kill(v,t._op[x]),C&&t._pt&&(ii=t,ve.killTweensOf(v,R,t.globalTime(e)),P=!t.parent,ii=0),t._pt&&o&&(Cu[b.id]=1)}w&&vm(t),t._onInit&&t._onInit(t)}t._onUpdate=l,t._initted=(!t._op||t._pt)&&!P,h&&e<=0&&B.render(NA,!0,!0)},gE=function(t,e,A,i,r,s,a,o){var l=(t._pt&&t._ptCache||(t._ptCache={}))[e],c,u,h,f;if(!l)for(l=t._ptCache[e]=[],h=t._ptLookup,f=t._targets.length;f--;){if(c=h[f][e],c&&c.d&&c.d._pt)for(c=c.d._pt;c&&c.p!==e&&c.fp!==e;)c=c._next;if(!c)return Uu=1,t.vars[e]="+=0",Lh(t,a),Uu=0,o?js(e+" not eligible for reset"):1;l.push(c)}for(f=l.length;f--;)u=l[f],c=u._pt||u,c.s=(i||i===0)&&!r?i:c.s+(i||0)+s*c.c,c.c=A-c.s,u.e&&(u.e=Ue(A)+AA(u.e)),u.b&&(u.b=c.s+AA(u.b))},mE=function(t,e){var A=t[0]?Ni(t[0]).harness:0,i=A&&A.aliases,r,s,a,o;if(!i)return e;r=Ji({},e);for(s in i)if(s in r)for(o=i[s].split(","),a=o.length;a--;)r[o[a]]=r[s];return r},BE=function(t,e,A,i){var r=e.ease||i||"power1.inOut",s,a;if(rA(e))a=A[t]||(A[t]=[]),e.forEach(function(o,l){return a.push({t:l/(e.length-1)*100,v:o,e:r})});else for(s in e)a=A[s]||(A[s]=[]),s==="ease"||a.push({t:parseFloat(t),v:e[s],e:r})},Hs=function(t,e,A,i,r){return Ee(t)?t.call(e,A,i,r):We(t)&&~t.indexOf("random(")?ta(t):t},pm=Qh+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",gm={};_A(pm+",id,stagger,delay,duration,paused,scrollTrigger",function(n){return gm[n]=1});var Qe=function(n){Rg(t,n);function t(A,i,r,s){var a;typeof i=="number"&&(r.duration=i,i=r,r=null),a=n.call(this,s?i:Ds(i))||this;var o=a.vars,l=o.duration,c=o.delay,u=o.immediateRender,h=o.stagger,f=o.overwrite,d=o.keyframes,m=o.defaults,g=o.scrollTrigger,p=o.yoyoEase,_=i.parent||ve,C=(rA(A)||Dg(A)?Hn(A[0]):"length"in i)?[A]:GA(A),B,S,x,E,M,v,w,b;if(a._targets=C.length?Ih(C):js("GSAP target "+A+" not found. https://gsap.com",!QA.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,d||h||Ga(l)||Ga(c)){if(i=a.vars,B=a.timeline=new cA({data:"nested",defaults:m||{},targets:_&&_.data==="nested"?_.vars.targets:C}),B.kill(),B.parent=B._dp=Mn(a),B._start=0,h||Ga(l)||Ga(c)){if(E=C.length,w=h&&tm(h),hn(h))for(M in h)~pm.indexOf(M)&&(b||(b={}),b[M]=h[M]);for(S=0;S<E;S++)x=Io(i,gm),x.stagger=0,p&&(x.yoyoEase=p),b&&Ji(x,b),v=C[S],x.duration=+Hs(l,Mn(a),S,v,C),x.delay=(+Hs(c,Mn(a),S,v,C)||0)-a._delay,!h&&E===1&&x.delay&&(a._delay=c=x.delay,a._start+=c,x.delay=0),B.to(v,x,w?w(S,v,C):0),B._ease=Zt.none;B.duration()?l=c=0:a.timeline=0}else if(d){Ds(zA(B.vars.defaults,{ease:"none"})),B._ease=ki(d.ease||i.ease||"none");var L=0,Q,R,k;if(rA(d))d.forEach(function(D){return B.to(C,D,">")}),B.duration();else{x={};for(M in d)M==="ease"||M==="easeEach"||BE(M,d[M],x,d.easeEach);for(M in x)for(Q=x[M].sort(function(D,P){return D.t-P.t}),L=0,S=0;S<Q.length;S++)R=Q[S],k={ease:R.e,duration:(R.t-(S?Q[S-1].t:0))/100*l},k[M]=R.v,B.to(C,k,L),L+=k.duration;B.duration()<l&&B.to({},{duration:l-B.duration()})}}l||a.duration(l=B.duration())}else a.timeline=0;return f===!0&&!Mh&&(ii=Mn(a),ve.killTweensOf(C),ii=0),an(_,Mn(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(u||!l&&!d&&a._start===Ve(_._time)&&BA(u)&&Jy(Mn(a))&&_.data!=="nested")&&(a._tTime=-fe,a.render(Math.max(0,-c)||0)),g&&Zg(Mn(a),g),a}var e=t.prototype;return e.render=function(i,r,s){var a=this._time,o=this._tDur,l=this._dur,c=i<0,u=i>o-fe&&!c?o:i<fe?0:i,h,f,d,m,g,p,_,C,B;if(!l)qy(this,i,r,s);else if(u!==this._tTime||!i||s||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==c){if(h=u,C=this.timeline,this._repeat){if(m=l+this._rDelay,this._repeat<-1&&c)return this.totalTime(m*100+i,r,s);if(h=Ve(u%m),u===o?(d=this._repeat,h=l):(d=~~(u/m),d&&d===Ve(u/m)&&(h=l,d--),h>l&&(h=l)),p=this._yoyo&&d&1,p&&(B=this._yEase,h=l-h),g=Yr(this._tTime,m),h===a&&!s&&this._initted&&d===g)return this._tTime=u,this;d!==g&&(C&&this._yEase&&um(C,p),this.vars.repeatRefresh&&!p&&!this._lock&&this._time!==m&&this._initted&&(this._lock=s=1,this.render(Ve(m*d),!0).invalidate()._lock=0))}if(!this._initted){if(qg(this,c?i:h,s,r,u))return this._tTime=0,this;if(a!==this._time&&!(s&&this.vars.repeatRefresh&&d!==g))return this;if(l!==this._dur)return this.render(i,r,s)}if(this._tTime=u,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=_=(B||this._ease)(h/l),this._from&&(this.ratio=_=1-_),h&&!a&&!r&&!d&&(TA(this,"onStart"),this._tTime!==u))return this;for(f=this._pt;f;)f.r(_,f.d),f=f._next;C&&C.render(i<0?i:C._dur*C._ease(h/this._dur),r,s)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(c&&xu(this,i,r,s),TA(this,"onUpdate")),this._repeat&&d!==g&&this.vars.onRepeat&&!r&&this.parent&&TA(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(c&&!this._onUpdate&&xu(this,i,!0,!0),(i||!l)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&Bi(this,1),!r&&!(c&&!a)&&(u||a||p)&&(TA(this,u===o?"onComplete":"onReverseComplete",!0),this._prom&&!(u<o&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),n.prototype.invalidate.call(this,i)},e.resetTo=function(i,r,s,a,o){ea||bA.wake(),this._ts||this.play();var l=Math.min(this._dur,(this._dp._time-this._start)*this._ts),c;return this._initted||Lh(this,l),c=this._ease(l/this._dur),gE(this,i,r,s,a,c,l,o)?this.resetTo(i,r,s,a,1):(nl(this,0),this.parent||Yg(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?ws(this):this;if(this.timeline){var s=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,ii&&ii.vars.overwrite!==!0)._first||ws(this),this.parent&&s!==this.timeline.totalDuration()&&Jr(this,this._dur*this.timeline._tDur/s,0,1),this}var a=this._targets,o=i?GA(i):a,l=this._ptLookup,c=this._pt,u,h,f,d,m,g,p;if((!r||r==="all")&&Xy(a,o))return r==="all"&&(this._pt=0),ws(this);for(u=this._op=this._op||[],r!=="all"&&(We(r)&&(m={},_A(r,function(_){return m[_]=1}),r=m),r=mE(a,r)),p=a.length;p--;)if(~o.indexOf(a[p])){h=l[p],r==="all"?(u[p]=r,d=h,f={}):(f=u[p]=u[p]||{},d=r);for(m in d)g=h&&h[m],g&&((!("kill"in g.d)||g.d.kill(m)===!0)&&el(this,g,"_pt"),delete h[m]),f!=="all"&&(f[m]=1)}return this._initted&&!this._pt&&c&&ws(this),this},t.to=function(i,r){return new t(i,r,arguments[2])},t.from=function(i,r){return Ps(1,arguments)},t.delayedCall=function(i,r,s,a){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:s,onReverseCompleteParams:s,callbackScope:a})},t.fromTo=function(i,r,s){return Ps(2,arguments)},t.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(i,r)},t.killTweensOf=function(i,r,s){return ve.killTweensOf(i,r,s)},t}(Aa);zA(Qe.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});_A("staggerTo,staggerFrom,staggerFromTo",function(n){Qe[n]=function(){var t=new cA,e=Eu.call(arguments,0);return e.splice(n==="staggerFromTo"?5:4,0,0),t[n].apply(t,e)}});var Dh=function(t,e,A){return t[e]=A},mm=function(t,e,A){return t[e](A)},_E=function(t,e,A,i){return t[e](i.fp,A)},vE=function(t,e,A){return t.setAttribute(e,A)},Ph=function(t,e){return Ee(t[e])?mm:Sh(t[e])&&t.setAttribute?vE:Dh},Bm=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},wE=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},_m=function(t,e){var A=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;A;)i=A.p+(A.m?A.m(A.s+A.c*t):Math.round((A.s+A.c*t)*1e4)/1e4)+i,A=A._next;i+=e.c}e.set(e.t,e.p,i,e)},Hh=function(t,e){for(var A=e._pt;A;)A.r(t,A.d),A=A._next},CE=function(t,e,A,i){for(var r=this._pt,s;r;)s=r._next,r.p===i&&r.modifier(t,e,A),r=s},xE=function(t){for(var e=this._pt,A,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?el(this,e,"_pt"):e.dep||(A=1),e=i;return!A},yE=function(t,e,A,i){i.mSet(t,e,i.m.call(i.tween,A,i.mt),i)},vm=function(t){for(var e=t._pt,A,i,r,s;e;){for(A=e._next,i=r;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:s)?e._prev._next=e:r=e,(e._next=i)?i._prev=e:s=e,e=A}t._pt=r},vA=function(){function n(e,A,i,r,s,a,o,l,c){this.t=A,this.s=r,this.c=s,this.p=i,this.r=a||Bm,this.d=o||this,this.set=l||Dh,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=n.prototype;return t.modifier=function(A,i,r){this.mSet=this.mSet||this.set,this.set=yE,this.m=A,this.mt=r,this.tween=i},n}();_A(Qh+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(n){return Th[n]=1});IA.TweenMax=IA.TweenLite=Qe;IA.TimelineLite=IA.TimelineMax=cA;ve=new cA({sortChildren:!1,defaults:Xr,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});QA.stringFilter=lm;var Vi=[],Co={},EE=[],Md=0,ME=0,tc=function(t){return(Co[t]||EE).map(function(e){return e()})},bu=function(){var t=Date.now(),e=[];t-Md>2&&(tc("matchMediaInit"),Vi.forEach(function(A){var i=A.queries,r=A.conditions,s,a,o,l;for(a in i)s=rn.matchMedia(i[a]).matches,s&&(o=1),s!==r[a]&&(r[a]=s,l=1);l&&(A.revert(),o&&e.push(A))}),tc("matchMediaRevert"),e.forEach(function(A){return A.onMatch(A,function(i){return A.add(null,i)})}),Md=t,tc("matchMedia"))},wm=function(){function n(e,A){this.selector=A&&Mu(A),this.data=[],this._r=[],this.isReverted=!1,this.id=ME++,e&&this.add(e)}var t=n.prototype;return t.add=function(A,i,r){Ee(A)&&(r=i,i=A,A=Ee);var s=this,a=function(){var l=_e,c=s.selector,u;return l&&l!==s&&l.data.push(s),r&&(s.selector=Mu(r)),_e=s,u=i.apply(s,arguments),Ee(u)&&s._r.push(u),_e=l,s.selector=c,s.isReverted=!1,u};return s.last=a,A===Ee?a(s,function(o){return s.add(null,o)}):A?s[A]=a:a},t.ignore=function(A){var i=_e;_e=null,A(this),_e=i},t.getTweens=function(){var A=[];return this.data.forEach(function(i){return i instanceof n?A.push.apply(A,i.getTweens()):i instanceof Qe&&!(i.parent&&i.parent.data==="nested")&&A.push(i)}),A},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(A,i){var r=this;if(A?function(){for(var a=r.getTweens(),o=r.data.length,l;o--;)l=r.data[o],l.data==="isFlip"&&(l.revert(),l.getChildren(!0,!0,!1).forEach(function(c){return a.splice(a.indexOf(c),1)}));for(a.map(function(c){return{g:c._dur||c._delay||c._sat&&!c._sat.vars.immediateRender?c.globalTime(0):-1/0,t:c}}).sort(function(c,u){return u.g-c.g||-1/0}).forEach(function(c){return c.t.revert(A)}),o=r.data.length;o--;)l=r.data[o],l instanceof cA?l.data!=="nested"&&(l.scrollTrigger&&l.scrollTrigger.revert(),l.kill()):!(l instanceof Qe)&&l.revert&&l.revert(A);r._r.forEach(function(c){return c(A,r)}),r.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i)for(var s=Vi.length;s--;)Vi[s].id===this.id&&Vi.splice(s,1)},t.revert=function(A){this.kill(A||{})},n}(),SE=function(){function n(e){this.contexts=[],this.scope=e,_e&&_e.data.push(this)}var t=n.prototype;return t.add=function(A,i,r){hn(A)||(A={matches:A});var s=new wm(0,r||this.scope),a=s.conditions={},o,l,c;_e&&!s.selector&&(s.selector=_e.selector),this.contexts.push(s),i=s.add("onMatch",i),s.queries=A;for(l in A)l==="all"?c=1:(o=rn.matchMedia(A[l]),o&&(Vi.indexOf(s)<0&&Vi.push(s),(a[l]=o.matches)&&(c=1),o.addListener?o.addListener(bu):o.addEventListener("change",bu)));return c&&i(s,function(u){return s.add(null,u)}),this},t.revert=function(A){this.kill(A||{})},t.kill=function(A){this.contexts.forEach(function(i){return i.kill(A,!0)})},n}(),Lo={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),A=0;A<t;A++)e[A]=arguments[A];e.forEach(function(i){return sm(i)})},timeline:function(t){return new cA(t)},getTweensOf:function(t,e){return ve.getTweensOf(t,e)},getProperty:function(t,e,A,i){We(t)&&(t=GA(t)[0]);var r=Ni(t||{}).get,s=A?Xg:Wg;return A==="native"&&(A=""),t&&(e?s((SA[e]&&SA[e].get||r)(t,e,A,i)):function(a,o,l){return s((SA[a]&&SA[a].get||r)(t,a,o,l))})},quickSetter:function(t,e,A){if(t=GA(t),t.length>1){var i=t.map(function(c){return CA.quickSetter(c,e,A)}),r=i.length;return function(c){for(var u=r;u--;)i[u](c)}}t=t[0]||{};var s=SA[e],a=Ni(t),o=a.harness&&(a.harness.aliases||{})[e]||e,l=s?function(c){var u=new s;Tr._pt=0,u.init(t,A?c+A:c,Tr,0,[t]),u.render(1,u),Tr._pt&&Hh(1,Tr)}:a.set(t,o);return s?l:function(c){return l(t,o,A?c+A:c,a,1)}},quickTo:function(t,e,A){var i,r=CA.to(t,Ji((i={},i[e]="+=0.1",i.paused=!0,i),A||{})),s=function(o,l,c){return r.resetTo(e,o,l,c)};return s.tween=r,s},isTweening:function(t){return ve.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=ki(t.ease,Xr.ease)),wd(Xr,t||{})},config:function(t){return wd(QA,t||{})},registerEffect:function(t){var e=t.name,A=t.effect,i=t.plugins,r=t.defaults,s=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!SA[a]&&!IA[a]&&js(e+" effect requires "+a+" plugin.")}),Zl[e]=function(a,o,l){return A(GA(a),zA(o||{},r),l)},s&&(cA.prototype[e]=function(a,o,l){return this.add(Zl[e](a,hn(o)?o:(l=o)&&{},this),l)})},registerEase:function(t,e){Zt[t]=ki(e)},parseEase:function(t,e){return arguments.length?ki(t,e):Zt},getById:function(t){return ve.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var A=new cA(t),i,r;for(A.smoothChildTiming=BA(t.smoothChildTiming),ve.remove(A),A._dp=0,A._time=A._tTime=ve._time,i=ve._first;i;)r=i._next,(e||!(!i._dur&&i instanceof Qe&&i.vars.onComplete===i._targets[0]))&&an(A,i,i._start-i._delay),i=r;return an(ve,A,0),A},context:function(t,e){return t?new wm(t,e):_e},matchMedia:function(t){return new SE(t)},matchMediaRefresh:function(){return Vi.forEach(function(t){var e=t.conditions,A,i;for(i in e)e[i]&&(e[i]=!1,A=1);A&&t.revert()})||bu()},addEventListener:function(t,e){var A=Co[t]||(Co[t]=[]);~A.indexOf(e)||A.push(e)},removeEventListener:function(t,e){var A=Co[t],i=A&&A.indexOf(e);i>=0&&A.splice(i,1)},utils:{wrap:rE,wrapYoyo:sE,distribute:tm,random:Am,snap:em,normalize:iE,getUnit:AA,clamp:tE,splitColor:am,toArray:GA,selector:Mu,mapRange:im,pipe:AE,unitize:nE,interpolate:aE,shuffle:$g},install:Gg,effects:Zl,ticker:bA,updateRoot:cA.updateRoot,plugins:SA,globalTimeline:ve,core:{PropTween:vA,globals:kg,Tween:Qe,Timeline:cA,Animation:Aa,getCache:Ni,_removeLinkedListItem:el,reverting:function(){return iA},context:function(t){return t&&_e&&(_e.data.push(t),t._ctx=_e),_e},suppressOverwrites:function(t){return Mh=t}}};_A("to,from,fromTo,delayedCall,set,killTweensOf",function(n){return Lo[n]=Qe[n]});bA.add(cA.updateRoot);Tr=Lo.to({},{duration:0});var UE=function(t,e){for(var A=t._pt;A&&A.p!==e&&A.op!==e&&A.fp!==e;)A=A._next;return A},bE=function(t,e){var A=t._targets,i,r,s;for(i in e)for(r=A.length;r--;)s=t._ptLookup[r][i],s&&(s=s.d)&&(s._pt&&(s=UE(s,i)),s&&s.modifier&&s.modifier(e[i],t,A[r],i))},ec=function(t,e){return{name:t,rawVars:1,init:function(i,r,s){s._onInit=function(a){var o,l;if(We(r)&&(o={},_A(r,function(c){return o[c]=1}),r=o),e){o={};for(l in r)o[l]=e(r[l]);r=o}bE(a,r)}}}},CA=Lo.registerPlugin({name:"attr",init:function(t,e,A,i,r){var s,a,o;this.tween=A;for(s in e)o=t.getAttribute(s)||"",a=this.add(t,"setAttribute",(o||0)+"",e[s],i,r,0,0,s),a.op=s,a.b=o,this._props.push(s)},render:function(t,e){for(var A=e._pt;A;)iA?A.set(A.t,A.p,A.b,A):A.r(t,A.d),A=A._next}},{name:"endArray",init:function(t,e){for(var A=e.length;A--;)this.add(t,A,t[A]||0,e[A],0,0,0,0,0,1)}},ec("roundProps",Su),ec("modifiers"),ec("snap",em))||Lo;Qe.version=cA.version=CA.version="3.12.5";Ng=1;Uh()&&Zr();Zt.Power0;Zt.Power1;Zt.Power2;Zt.Power3;Zt.Power4;Zt.Linear;Zt.Quad;Zt.Cubic;Zt.Quart;Zt.Quint;Zt.Strong;Zt.Elastic;Zt.Back;Zt.SteppedEase;Zt.Bounce;Zt.Sine;Zt.Expo;Zt.Circ;/*!
 * CSSPlugin 3.12.5
 * https://gsap.com
 *
 * Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var Sd,ri,Pr,Oh,Hi,Ud,Nh,FE=function(){return typeof window<"u"},On={},Ii=180/Math.PI,Hr=Math.PI/180,gr=Math.atan2,bd=1e8,Gh=/([A-Z])/g,TE=/(left|right|width|margin|padding|x)/i,QE=/[\s,\(]\S/,on={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Fu=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},IE=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},RE=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},LE=function(t,e){var A=e.s+e.c*t;e.set(e.t,e.p,~~(A+(A<0?-.5:.5))+e.u,e)},Cm=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},xm=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},DE=function(t,e,A){return t.style[e]=A},PE=function(t,e,A){return t.style.setProperty(e,A)},HE=function(t,e,A){return t._gsap[e]=A},OE=function(t,e,A){return t._gsap.scaleX=t._gsap.scaleY=A},NE=function(t,e,A,i,r){var s=t._gsap;s.scaleX=s.scaleY=A,s.renderTransform(r,s)},GE=function(t,e,A,i,r){var s=t._gsap;s[e]=A,s.renderTransform(r,s)},Ce="transform",wA=Ce+"Origin",kE=function n(t,e){var A=this,i=this.target,r=i.style,s=i._gsap;if(t in On&&r){if(this.tfm=this.tfm||{},t!=="transform")t=on[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return A.tfm[a]=Un(i,a)}):this.tfm[t]=s.x?s[t]:Un(i,t),t===wA&&(this.tfm.zOrigin=s.zOrigin);else return on.transform.split(",").forEach(function(a){return n.call(A,a,e)});if(this.props.indexOf(Ce)>=0)return;s.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(wA,e,"")),t=Ce}(r||e)&&this.props.push(t,e,r[t])},ym=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},VE=function(){var t=this.props,e=this.target,A=e.style,i=e._gsap,r,s;for(r=0;r<t.length;r+=3)t[r+1]?e[t[r]]=t[r+2]:t[r+2]?A[t[r]]=t[r+2]:A.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(Gh,"-$1").toLowerCase());if(this.tfm){for(s in this.tfm)i[s]=this.tfm[s];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=Nh(),(!r||!r.isStart)&&!A[Ce]&&(ym(A),i.zOrigin&&A[wA]&&(A[wA]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Em=function(t,e){var A={target:t,props:[],revert:VE,save:kE};return t._gsap||CA.core.getCache(t),e&&e.split(",").forEach(function(i){return A.save(i)}),A},Mm,Tu=function(t,e){var A=ri.createElementNS?ri.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):ri.createElement(t);return A&&A.style?A:ri.createElement(t)},ln=function n(t,e,A){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(Gh,"-$1").toLowerCase())||i.getPropertyValue(e)||!A&&n(t,qr(e)||e,1)||""},Fd="O,Moz,ms,Ms,Webkit".split(","),qr=function(t,e,A){var i=e||Hi,r=i.style,s=5;if(t in r&&!A)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);s--&&!(Fd[s]+t in r););return s<0?null:(s===3?"ms":s>=0?Fd[s]:"")+t},Qu=function(){FE()&&window.document&&(Sd=window,ri=Sd.document,Pr=ri.documentElement,Hi=Tu("div")||{style:{}},Tu("div"),Ce=qr(Ce),wA=Ce+"Origin",Hi.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Mm=!!qr("perspective"),Nh=CA.core.reverting,Oh=1)},Ac=function n(t){var e=Tu("svg",this.ownerSVGElement&&this.ownerSVGElement.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),A=this.parentNode,i=this.nextSibling,r=this.style.cssText,s;if(Pr.appendChild(e),e.appendChild(this),this.style.display="block",t)try{s=this.getBBox(),this._gsapBBox=this.getBBox,this.getBBox=n}catch{}else this._gsapBBox&&(s=this._gsapBBox());return A&&(i?A.insertBefore(this,i):A.appendChild(this)),Pr.removeChild(e),this.style.cssText=r,s},Td=function(t,e){for(var A=e.length;A--;)if(t.hasAttribute(e[A]))return t.getAttribute(e[A])},Sm=function(t){var e;try{e=t.getBBox()}catch{e=Ac.call(t,!0)}return e&&(e.width||e.height)||t.getBBox===Ac||(e=Ac.call(t,!0)),e&&!e.width&&!e.x&&!e.y?{x:+Td(t,["x","cx","x1"])||0,y:+Td(t,["y","cy","y1"])||0,width:0,height:0}:e},Um=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Sm(t))},Zi=function(t,e){if(e){var A=t.style,i;e in On&&e!==wA&&(e=Ce),A.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),A.removeProperty(i==="--"?e:e.replace(Gh,"-$1").toLowerCase())):A.removeAttribute(e)}},si=function(t,e,A,i,r,s){var a=new vA(t._pt,e,A,0,1,s?xm:Cm);return t._pt=a,a.b=i,a.e=r,t._props.push(A),a},Qd={deg:1,rad:1,turn:1},zE={grid:1,flex:1},_i=function n(t,e,A,i){var r=parseFloat(A)||0,s=(A+"").trim().substr((r+"").length)||"px",a=Hi.style,o=TE.test(e),l=t.tagName.toLowerCase()==="svg",c=(l?"client":"offset")+(o?"Width":"Height"),u=100,h=i==="px",f=i==="%",d,m,g,p;if(i===s||!r||Qd[i]||Qd[s])return r;if(s!=="px"&&!h&&(r=n(t,e,A,"px")),p=t.getCTM&&Um(t),(f||s==="%")&&(On[e]||~e.indexOf("adius")))return d=p?t.getBBox()[o?"width":"height"]:t[c],Ue(f?r/d*u:r/100*d);if(a[o?"width":"height"]=u+(h?s:i),m=~e.indexOf("adius")||i==="em"&&t.appendChild&&!l?t:t.parentNode,p&&(m=(t.ownerSVGElement||{}).parentNode),(!m||m===ri||!m.appendChild)&&(m=ri.body),g=m._gsap,g&&f&&g.width&&o&&g.time===bA.time&&!g.uncache)return Ue(r/g.width*u);if(f&&(e==="height"||e==="width")){var _=t.style[e];t.style[e]=u+i,d=t[c],_?t.style[e]=_:Zi(t,e)}else(f||s==="%")&&!zE[ln(m,"display")]&&(a.position=ln(t,"position")),m===t&&(a.position="static"),m.appendChild(Hi),d=Hi[c],m.removeChild(Hi),a.position="absolute";return o&&f&&(g=Ni(m),g.time=bA.time,g.width=m[c]),Ue(h?d*r/u:d&&r?u/d*r:0)},Un=function(t,e,A,i){var r;return Oh||Qu(),e in on&&e!=="transform"&&(e=on[e],~e.indexOf(",")&&(e=e.split(",")[0])),On[e]&&e!=="transform"?(r=ia(t,i),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:Po(ln(t,wA))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=Do[e]&&Do[e](t,e,A)||ln(t,e)||zg(t,e)||(e==="opacity"?1:0))),A&&!~(r+"").trim().indexOf(" ")?_i(t,e,r,A)+A:r},KE=function(t,e,A,i){if(!A||A==="none"){var r=qr(e,t,1),s=r&&ln(t,r,1);s&&s!==A?(e=r,A=s):e==="borderColor"&&(A=ln(t,"borderTopColor"))}var a=new vA(this._pt,t.style,e,0,1,_m),o=0,l=0,c,u,h,f,d,m,g,p,_,C,B,S;if(a.b=A,a.e=i,A+="",i+="",i==="auto"&&(m=t.style[e],t.style[e]=i,i=ln(t,e)||i,m?t.style[e]=m:Zi(t,e)),c=[A,i],lm(c),A=c[0],i=c[1],h=A.match(Fr)||[],S=i.match(Fr)||[],S.length){for(;u=Fr.exec(i);)g=u[0],_=i.substring(o,u.index),d?d=(d+1)%5:(_.substr(-5)==="rgba("||_.substr(-5)==="hsla(")&&(d=1),g!==(m=h[l++]||"")&&(f=parseFloat(m)||0,B=m.substr((f+"").length),g.charAt(1)==="="&&(g=Dr(f,g)+B),p=parseFloat(g),C=g.substr((p+"").length),o=Fr.lastIndex-C.length,C||(C=C||QA.units[e]||B,o===i.length&&(i+=C,a.e+=C)),B!==C&&(f=_i(t,e,m,C)||0),a._pt={_next:a._pt,p:_||l===1?_:",",s:f,c:p-f,m:d&&d<4||e==="zIndex"?Math.round:0});a.c=o<i.length?i.substring(o,i.length):""}else a.r=e==="display"&&i==="none"?xm:Cm;return Hg.test(i)&&(a.e=0),this._pt=a,a},Id={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},WE=function(t){var e=t.split(" "),A=e[0],i=e[1]||"50%";return(A==="top"||A==="bottom"||i==="left"||i==="right")&&(t=A,A=i,i=t),e[0]=Id[A]||A,e[1]=Id[i]||i,e.join(" ")},XE=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var A=e.t,i=A.style,r=e.u,s=A._gsap,a,o,l;if(r==="all"||r===!0)i.cssText="",o=1;else for(r=r.split(","),l=r.length;--l>-1;)a=r[l],On[a]&&(o=1,a=a==="transformOrigin"?wA:Ce),Zi(A,a);o&&(Zi(A,Ce),s&&(s.svg&&A.removeAttribute("transform"),ia(A,1),s.uncache=1,ym(i)))}},Do={clearProps:function(t,e,A,i,r){if(r.data!=="isFromStart"){var s=t._pt=new vA(t._pt,e,A,0,0,XE);return s.u=i,s.pr=-10,s.tween=r,t._props.push(A),1}}},na=[1,0,0,1,0,0],bm={},Fm=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Rd=function(t){var e=ln(t,Ce);return Fm(e)?na:e.substr(7).match(Pg).map(Ue)},kh=function(t,e){var A=t._gsap||Ni(t),i=t.style,r=Rd(t),s,a,o,l;return A.svg&&t.getAttribute("transform")?(o=t.transform.baseVal.consolidate().matrix,r=[o.a,o.b,o.c,o.d,o.e,o.f],r.join(",")==="1,0,0,1,0,0"?na:r):(r===na&&!t.offsetParent&&t!==Pr&&!A.svg&&(o=i.display,i.display="block",s=t.parentNode,(!s||!t.offsetParent)&&(l=1,a=t.nextElementSibling,Pr.appendChild(t)),r=Rd(t),o?i.display=o:Zi(t,"display"),l&&(a?s.insertBefore(t,a):s?s.appendChild(t):Pr.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Iu=function(t,e,A,i,r,s){var a=t._gsap,o=r||kh(t,!0),l=a.xOrigin||0,c=a.yOrigin||0,u=a.xOffset||0,h=a.yOffset||0,f=o[0],d=o[1],m=o[2],g=o[3],p=o[4],_=o[5],C=e.split(" "),B=parseFloat(C[0])||0,S=parseFloat(C[1])||0,x,E,M,v;A?o!==na&&(E=f*g-d*m)&&(M=B*(g/E)+S*(-m/E)+(m*_-g*p)/E,v=B*(-d/E)+S*(f/E)-(f*_-d*p)/E,B=M,S=v):(x=Sm(t),B=x.x+(~C[0].indexOf("%")?B/100*x.width:B),S=x.y+(~(C[1]||C[0]).indexOf("%")?S/100*x.height:S)),i||i!==!1&&a.smooth?(p=B-l,_=S-c,a.xOffset=u+(p*f+_*m)-p,a.yOffset=h+(p*d+_*g)-_):a.xOffset=a.yOffset=0,a.xOrigin=B,a.yOrigin=S,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!A,t.style[wA]="0px 0px",s&&(si(s,a,"xOrigin",l,B),si(s,a,"yOrigin",c,S),si(s,a,"xOffset",u,a.xOffset),si(s,a,"yOffset",h,a.yOffset)),t.setAttribute("data-svg-origin",B+" "+S)},ia=function(t,e){var A=t._gsap||new fm(t);if("x"in A&&!e&&!A.uncache)return A;var i=t.style,r=A.scaleX<0,s="px",a="deg",o=getComputedStyle(t),l=ln(t,wA)||"0",c,u,h,f,d,m,g,p,_,C,B,S,x,E,M,v,w,b,L,Q,R,k,D,P,H,V,Z,it,mt,ft,K,J;return c=u=h=m=g=p=_=C=B=0,f=d=1,A.svg=!!(t.getCTM&&Um(t)),o.translate&&((o.translate!=="none"||o.scale!=="none"||o.rotate!=="none")&&(i[Ce]=(o.translate!=="none"?"translate3d("+(o.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(o.rotate!=="none"?"rotate("+o.rotate+") ":"")+(o.scale!=="none"?"scale("+o.scale.split(" ").join(",")+") ":"")+(o[Ce]!=="none"?o[Ce]:"")),i.scale=i.rotate=i.translate="none"),E=kh(t,A.svg),A.svg&&(A.uncache?(H=t.getBBox(),l=A.xOrigin-H.x+"px "+(A.yOrigin-H.y)+"px",P=""):P=!e&&t.getAttribute("data-svg-origin"),Iu(t,P||l,!!P||A.originIsAbsolute,A.smooth!==!1,E)),S=A.xOrigin||0,x=A.yOrigin||0,E!==na&&(b=E[0],L=E[1],Q=E[2],R=E[3],c=k=E[4],u=D=E[5],E.length===6?(f=Math.sqrt(b*b+L*L),d=Math.sqrt(R*R+Q*Q),m=b||L?gr(L,b)*Ii:0,_=Q||R?gr(Q,R)*Ii+m:0,_&&(d*=Math.abs(Math.cos(_*Hr))),A.svg&&(c-=S-(S*b+x*Q),u-=x-(S*L+x*R))):(J=E[6],ft=E[7],Z=E[8],it=E[9],mt=E[10],K=E[11],c=E[12],u=E[13],h=E[14],M=gr(J,mt),g=M*Ii,M&&(v=Math.cos(-M),w=Math.sin(-M),P=k*v+Z*w,H=D*v+it*w,V=J*v+mt*w,Z=k*-w+Z*v,it=D*-w+it*v,mt=J*-w+mt*v,K=ft*-w+K*v,k=P,D=H,J=V),M=gr(-Q,mt),p=M*Ii,M&&(v=Math.cos(-M),w=Math.sin(-M),P=b*v-Z*w,H=L*v-it*w,V=Q*v-mt*w,K=R*w+K*v,b=P,L=H,Q=V),M=gr(L,b),m=M*Ii,M&&(v=Math.cos(M),w=Math.sin(M),P=b*v+L*w,H=k*v+D*w,L=L*v-b*w,D=D*v-k*w,b=P,k=H),g&&Math.abs(g)+Math.abs(m)>359.9&&(g=m=0,p=180-p),f=Ue(Math.sqrt(b*b+L*L+Q*Q)),d=Ue(Math.sqrt(D*D+J*J)),M=gr(k,D),_=Math.abs(M)>2e-4?M*Ii:0,B=K?1/(K<0?-K:K):0),A.svg&&(P=t.getAttribute("transform"),A.forceCSS=t.setAttribute("transform","")||!Fm(ln(t,Ce)),P&&t.setAttribute("transform",P))),Math.abs(_)>90&&Math.abs(_)<270&&(r?(f*=-1,_+=m<=0?180:-180,m+=m<=0?180:-180):(d*=-1,_+=_<=0?180:-180)),e=e||A.uncache,A.x=c-((A.xPercent=c&&(!e&&A.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-c)?-50:0)))?t.offsetWidth*A.xPercent/100:0)+s,A.y=u-((A.yPercent=u&&(!e&&A.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-u)?-50:0)))?t.offsetHeight*A.yPercent/100:0)+s,A.z=h+s,A.scaleX=Ue(f),A.scaleY=Ue(d),A.rotation=Ue(m)+a,A.rotationX=Ue(g)+a,A.rotationY=Ue(p)+a,A.skewX=_+a,A.skewY=C+a,A.transformPerspective=B+s,(A.zOrigin=parseFloat(l.split(" ")[2])||!e&&A.zOrigin||0)&&(i[wA]=Po(l)),A.xOffset=A.yOffset=0,A.force3D=QA.force3D,A.renderTransform=A.svg?JE:Mm?Tm:YE,A.uncache=0,A},Po=function(t){return(t=t.split(" "))[0]+" "+t[1]},nc=function(t,e,A){var i=AA(e);return Ue(parseFloat(e)+parseFloat(_i(t,"x",A+"px",i)))+i},YE=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Tm(t,e)},bi="0deg",fs="0px",Fi=") ",Tm=function(t,e){var A=e||this,i=A.xPercent,r=A.yPercent,s=A.x,a=A.y,o=A.z,l=A.rotation,c=A.rotationY,u=A.rotationX,h=A.skewX,f=A.skewY,d=A.scaleX,m=A.scaleY,g=A.transformPerspective,p=A.force3D,_=A.target,C=A.zOrigin,B="",S=p==="auto"&&t&&t!==1||p===!0;if(C&&(u!==bi||c!==bi)){var x=parseFloat(c)*Hr,E=Math.sin(x),M=Math.cos(x),v;x=parseFloat(u)*Hr,v=Math.cos(x),s=nc(_,s,E*v*-C),a=nc(_,a,-Math.sin(x)*-C),o=nc(_,o,M*v*-C+C)}g!==fs&&(B+="perspective("+g+Fi),(i||r)&&(B+="translate("+i+"%, "+r+"%) "),(S||s!==fs||a!==fs||o!==fs)&&(B+=o!==fs||S?"translate3d("+s+", "+a+", "+o+") ":"translate("+s+", "+a+Fi),l!==bi&&(B+="rotate("+l+Fi),c!==bi&&(B+="rotateY("+c+Fi),u!==bi&&(B+="rotateX("+u+Fi),(h!==bi||f!==bi)&&(B+="skew("+h+", "+f+Fi),(d!==1||m!==1)&&(B+="scale("+d+", "+m+Fi),_.style[Ce]=B||"translate(0, 0)"},JE=function(t,e){var A=e||this,i=A.xPercent,r=A.yPercent,s=A.x,a=A.y,o=A.rotation,l=A.skewX,c=A.skewY,u=A.scaleX,h=A.scaleY,f=A.target,d=A.xOrigin,m=A.yOrigin,g=A.xOffset,p=A.yOffset,_=A.forceCSS,C=parseFloat(s),B=parseFloat(a),S,x,E,M,v;o=parseFloat(o),l=parseFloat(l),c=parseFloat(c),c&&(c=parseFloat(c),l+=c,o+=c),o||l?(o*=Hr,l*=Hr,S=Math.cos(o)*u,x=Math.sin(o)*u,E=Math.sin(o-l)*-h,M=Math.cos(o-l)*h,l&&(c*=Hr,v=Math.tan(l-c),v=Math.sqrt(1+v*v),E*=v,M*=v,c&&(v=Math.tan(c),v=Math.sqrt(1+v*v),S*=v,x*=v)),S=Ue(S),x=Ue(x),E=Ue(E),M=Ue(M)):(S=u,M=h,x=E=0),(C&&!~(s+"").indexOf("px")||B&&!~(a+"").indexOf("px"))&&(C=_i(f,"x",s,"px"),B=_i(f,"y",a,"px")),(d||m||g||p)&&(C=Ue(C+d-(d*S+m*E)+g),B=Ue(B+m-(d*x+m*M)+p)),(i||r)&&(v=f.getBBox(),C=Ue(C+i/100*v.width),B=Ue(B+r/100*v.height)),v="matrix("+S+","+x+","+E+","+M+","+C+","+B+")",f.setAttribute("transform",v),_&&(f.style[Ce]=v)},ZE=function(t,e,A,i,r){var s=360,a=We(r),o=parseFloat(r)*(a&&~r.indexOf("rad")?Ii:1),l=o-i,c=i+l+"deg",u,h;return a&&(u=r.split("_")[1],u==="short"&&(l%=s,l!==l%(s/2)&&(l+=l<0?s:-s)),u==="cw"&&l<0?l=(l+s*bd)%s-~~(l/s)*s:u==="ccw"&&l>0&&(l=(l-s*bd)%s-~~(l/s)*s)),t._pt=h=new vA(t._pt,e,A,i,l,IE),h.e=c,h.u="deg",t._props.push(A),h},Ld=function(t,e){for(var A in e)t[A]=e[A];return t},qE=function(t,e,A){var i=Ld({},A._gsap),r="perspective,force3D,transformOrigin,svgOrigin",s=A.style,a,o,l,c,u,h,f,d;i.svg?(l=A.getAttribute("transform"),A.setAttribute("transform",""),s[Ce]=e,a=ia(A,1),Zi(A,Ce),A.setAttribute("transform",l)):(l=getComputedStyle(A)[Ce],s[Ce]=e,a=ia(A,1),s[Ce]=l);for(o in On)l=i[o],c=a[o],l!==c&&r.indexOf(o)<0&&(f=AA(l),d=AA(c),u=f!==d?_i(A,o,l,d):parseFloat(l),h=parseFloat(c),t._pt=new vA(t._pt,a,o,u,h-u,Fu),t._pt.u=d||0,t._props.push(o));Ld(a,i)};_A("padding,margin,Width,Radius",function(n,t){var e="Top",A="Right",i="Bottom",r="Left",s=(t<3?[e,A,i,r]:[e+r,e+A,i+A,i+r]).map(function(a){return t<2?n+a:"border"+a+n});Do[t>1?"border"+n:n]=function(a,o,l,c,u){var h,f;if(arguments.length<4)return h=s.map(function(d){return Un(a,d,l)}),f=h.join(" "),f.split(h[0]).length===5?h[0]:f;h=(c+"").split(" "),f={},s.forEach(function(d,m){return f[d]=h[m]=h[m]||h[(m-1)/2|0]}),a.init(o,f,u)}});var Qm={name:"css",register:Qu,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,A,i,r){var s=this._props,a=t.style,o=A.vars.startAt,l,c,u,h,f,d,m,g,p,_,C,B,S,x,E,M;Oh||Qu(),this.styles=this.styles||Em(t),M=this.styles.props,this.tween=A;for(m in e)if(m!=="autoRound"&&(c=e[m],!(SA[m]&&dm(m,e,A,i,t,r)))){if(f=typeof c,d=Do[m],f==="function"&&(c=c.call(A,i,t,r),f=typeof c),f==="string"&&~c.indexOf("random(")&&(c=ta(c)),d)d(this,t,m,c,A)&&(E=1);else if(m.substr(0,2)==="--")l=(getComputedStyle(t).getPropertyValue(m)+"").trim(),c+="",fi.lastIndex=0,fi.test(l)||(g=AA(l),p=AA(c)),p?g!==p&&(l=_i(t,m,l,p)+p):g&&(c+=g),this.add(a,"setProperty",l,c,i,r,0,0,m),s.push(m),M.push(m,0,a[m]);else if(f!=="undefined"){if(o&&m in o?(l=typeof o[m]=="function"?o[m].call(A,i,t,r):o[m],We(l)&&~l.indexOf("random(")&&(l=ta(l)),AA(l+"")||l==="auto"||(l+=QA.units[m]||AA(Un(t,m))||""),(l+"").charAt(1)==="="&&(l=Un(t,m))):l=Un(t,m),h=parseFloat(l),_=f==="string"&&c.charAt(1)==="="&&c.substr(0,2),_&&(c=c.substr(2)),u=parseFloat(c),m in on&&(m==="autoAlpha"&&(h===1&&Un(t,"visibility")==="hidden"&&u&&(h=0),M.push("visibility",0,a.visibility),si(this,a,"visibility",h?"inherit":"hidden",u?"inherit":"hidden",!u)),m!=="scale"&&m!=="transform"&&(m=on[m],~m.indexOf(",")&&(m=m.split(",")[0]))),C=m in On,C){if(this.styles.save(m),B||(S=t._gsap,S.renderTransform&&!e.parseTransform||ia(t,e.parseTransform),x=e.smoothOrigin!==!1&&S.smooth,B=this._pt=new vA(this._pt,a,Ce,0,1,S.renderTransform,S,0,-1),B.dep=1),m==="scale")this._pt=new vA(this._pt,S,"scaleY",S.scaleY,(_?Dr(S.scaleY,_+u):u)-S.scaleY||0,Fu),this._pt.u=0,s.push("scaleY",m),m+="X";else if(m==="transformOrigin"){M.push(wA,0,a[wA]),c=WE(c),S.svg?Iu(t,c,0,x,0,this):(p=parseFloat(c.split(" ")[2])||0,p!==S.zOrigin&&si(this,S,"zOrigin",S.zOrigin,p),si(this,a,m,Po(l),Po(c)));continue}else if(m==="svgOrigin"){Iu(t,c,1,x,0,this);continue}else if(m in bm){ZE(this,S,m,h,_?Dr(h,_+c):c);continue}else if(m==="smoothOrigin"){si(this,S,"smooth",S.smooth,c);continue}else if(m==="force3D"){S[m]=c;continue}else if(m==="transform"){qE(this,c,t);continue}}else m in a||(m=qr(m)||m);if(C||(u||u===0)&&(h||h===0)&&!QE.test(c)&&m in a)g=(l+"").substr((h+"").length),u||(u=0),p=AA(c)||(m in QA.units?QA.units[m]:g),g!==p&&(h=_i(t,m,l,p)),this._pt=new vA(this._pt,C?S:a,m,h,(_?Dr(h,_+u):u)-h,!C&&(p==="px"||m==="zIndex")&&e.autoRound!==!1?LE:Fu),this._pt.u=p||0,g!==p&&p!=="%"&&(this._pt.b=l,this._pt.r=RE);else if(m in a)KE.call(this,t,m,l,_?_+c:c);else if(m in t)this.add(t,m,l||t[m],_?_+c:c,i,r);else if(m!=="parseTransform"){Fh(m,c);continue}C||(m in a?M.push(m,0,a[m]):M.push(m,1,l||t[m])),s.push(m)}}E&&vm(this)},render:function(t,e){if(e.tween._time||!Nh())for(var A=e._pt;A;)A.r(t,A.d),A=A._next;else e.styles.revert()},get:Un,aliases:on,getSetter:function(t,e,A){var i=on[e];return i&&i.indexOf(",")<0&&(e=i),e in On&&e!==wA&&(t._gsap.x||Un(t,"x"))?A&&Ud===A?e==="scale"?OE:HE:(Ud=A||{})&&(e==="scale"?NE:GE):t.style&&!Sh(t.style[e])?DE:~e.indexOf("-")?PE:Ph(t,e)},core:{_removeProperty:Zi,_getMatrix:kh}};CA.utils.checkPrefix=qr;CA.core.getStyleSaver=Em;(function(n,t,e,A){var i=_A(n+","+t+","+e,function(r){On[r]=1});_A(t,function(r){QA.units[r]="deg",bm[r]=1}),on[i[13]]=n+","+t,_A(A,function(r){var s=r.split(":");on[s[1]]=i[s[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");_A("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(n){QA.units[n]="px"});CA.registerPlugin(Qm);var re=CA.registerPlugin(Qm)||CA;re.core.Tween;const $e={tree:{particles:26e3,height:6.45,baseRadius:2.42,baseY:.6,assembleDuration:3.1,motionSpeed:1,lights:780},snow:{count:2100,speed:.8},stars:950,fireworks:{maxParticles:3600,burst:280},bloom:{strength:.18,radius:.25,threshold:.95},lighting:{exposure:.85,hemisphere:.9,key:1.5,rim:.9,fill:5,environment:.5},autoRotateSpeed:.36,maxPixelRatio:3,gifts:{duration:1.85}},xs=[{name:"Noel",foliage:[482102,1154403,3266711,9956268],lights:[16763760,16728922,16774108,5498272]},{name:"Băng",foliage:[1460880,2854578,6343652,11987711],lights:[13170943,7842559,16777215,13349119]},{name:"Hoàng kim",foliage:[4936478,10976297,14791500,16374663],lights:[16757319,16773821,16768887,16777215]},{name:"Cực quang",foliage:[3430050,2009734,7948983,4840630],lights:[16745956,7798750,11380735,16773047]}],se=matchMedia("(prefers-reduced-motion: reduce)").matches,jE=matchMedia("(max-width: 650px)").matches||(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4,Fn=jE?.62:1,Wt=(n,t)=>n+Math.random()*(t-n),Dd={type:"change"},Vh={type:"start"},Im={type:"end"},ka=new qo,Pd=new $n,$E=Math.cos(70*Ai.DEG2RAD),De=new I,pA=2*Math.PI,ae={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ic=1e-6;class tM extends Dy{constructor(t,e=null){super(t,e),this.state=ae.NONE,this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ir.ROTATE,MIDDLE:Ir.DOLLY,RIGHT:Ir.PAN},this.touches={ONE:Sr.ROTATE,TWO:Sr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new Xi,this._lastTargetPosition=new I,this._quat=new Xi().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new _d,this._sphericalDelta=new _d,this._scale=1,this._panOffset=new I,this._rotateStart=new ht,this._rotateEnd=new ht,this._rotateDelta=new ht,this._panStart=new ht,this._panEnd=new ht,this._panDelta=new ht,this._dollyStart=new ht,this._dollyEnd=new ht,this._dollyDelta=new ht,this._dollyDirection=new I,this._mouse=new ht,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=AM.bind(this),this._onPointerDown=eM.bind(this),this._onPointerUp=nM.bind(this),this._onContextMenu=cM.bind(this),this._onMouseWheel=sM.bind(this),this._onKeyDown=aM.bind(this),this._onTouchStart=oM.bind(this),this._onTouchMove=lM.bind(this),this._onMouseDown=iM.bind(this),this._onMouseMove=rM.bind(this),this._interceptControlDown=uM.bind(this),this._interceptControlUp=hM.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Dd),this.update(),this.state=ae.NONE}update(t=null){const e=this.object.position;De.copy(e).sub(this.target),De.applyQuaternion(this._quat),this._spherical.setFromVector3(De),this.autoRotate&&this.state===ae.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let A=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(A)&&isFinite(i)&&(A<-Math.PI?A+=pA:A>Math.PI&&(A-=pA),i<-Math.PI?i+=pA:i>Math.PI&&(i-=pA),A<=i?this._spherical.theta=Math.max(A,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(A+i)/2?Math.max(A,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=s!=this._spherical.radius}if(De.setFromSpherical(this._spherical),De.applyQuaternion(this._quatInverse),e.copy(this.target).add(De),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){const a=De.length();s=this._clampDistance(a*this._scale);const o=a-s;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),r=!!o}else if(this.object.isOrthographicCamera){const a=new I(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=o!==this.object.zoom;const l=new I(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),s=De.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(ka.origin.copy(this.object.position),ka.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ka.direction))<$E?this.object.lookAt(this.target):(Pd.setFromNormalAndCoplanarPoint(this.object.up,this.target),ka.intersectPlane(Pd,this.target))))}else if(this.object.isOrthographicCamera){const s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ic||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ic||this._lastTargetPosition.distanceToSquared(this.target)>ic?(this.dispatchEvent(Dd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?pA/60*this.autoRotateSpeed*t:pA/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){De.setFromMatrixColumn(e,0),De.multiplyScalar(-t),this._panOffset.add(De)}_panUp(t,e){this.screenSpacePanning===!0?De.setFromMatrixColumn(e,1):(De.setFromMatrixColumn(e,0),De.crossVectors(this.object.up,De)),De.multiplyScalar(t),this._panOffset.add(De)}_pan(t,e){const A=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;De.copy(i).sub(this.target);let r=De.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/A.clientHeight,this.object.matrix),this._panUp(2*e*r/A.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/A.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/A.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const A=this.domElement.getBoundingClientRect(),i=t-A.left,r=e-A.top,s=A.width,a=A.height;this._mouse.x=i/s*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(pA*this._rotateDelta.x/e.clientHeight),this._rotateUp(pA*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(pA*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-pA*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(pA*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-pA*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),A=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(A,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),A=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(A,i)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),A=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(A*A+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const A=this._getSecondPointerPosition(t),i=.5*(t.pageX+A.x),r=.5*(t.pageY+A.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(pA*this._rotateDelta.x/e.clientHeight),this._rotateUp(pA*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),A=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(A,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),A=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(A*A+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const s=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(s,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ht,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,A={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:A.deltaY*=16;break;case 2:A.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(A.deltaY*=10),A}}function eM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function AM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function nM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Im),this.state=ae.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function iM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ir.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ae.DOLLY;break;case Ir.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ae.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ae.ROTATE}break;case Ir.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ae.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ae.PAN}break;default:this.state=ae.NONE}this.state!==ae.NONE&&this.dispatchEvent(Vh)}function rM(n){switch(this.state){case ae.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ae.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ae.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function sM(n){this.enabled===!1||this.enableZoom===!1||this.state!==ae.NONE||(n.preventDefault(),this.dispatchEvent(Vh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Im))}function aM(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function oM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Sr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=ae.TOUCH_ROTATE;break;case Sr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=ae.TOUCH_PAN;break;default:this.state=ae.NONE}break;case 2:switch(this.touches.TWO){case Sr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ae.TOUCH_DOLLY_PAN;break;case Sr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ae.TOUCH_DOLLY_ROTATE;break;default:this.state=ae.NONE}break;default:this.state=ae.NONE}this.state!==ae.NONE&&this.dispatchEvent(Vh)}function lM(n){switch(this._trackPointer(n),this.state){case ae.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ae.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ae.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ae.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ae.NONE}}function cM(n){this.enabled!==!1&&n.preventDefault()}function uM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function hM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Rm={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class is{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const fM=new gh(-1,1,1,-1,0,1);class dM extends Ke{constructor(){super(),this.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new xe([0,2,0,0,2,0],2))}}const pM=new dM;class zh{constructor(t){this._mesh=new Jt(pM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,fM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class gM extends is{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Re?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Xs.clone(t.uniforms),this.material=new Re({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new zh(this.material)}render(t,e,A){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=A.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Hd extends is{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,A){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let s,a;this.inverse?(s=0,a=1):(s=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,s,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(A),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class mM extends is{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class BM{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const A=t.getSize(new ht);this._width=A.width,this._height=A.height,e=new tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Rn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new gM(Rm),this.copyPass.material.blending=In,this.clock=new Ry}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let A=!1;for(let i=0,r=this.passes.length;i<r;i++){const s=this.passes[i];if(s.enabled!==!1){if(s.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),s.render(this.renderer,this.writeBuffer,this.readBuffer,t,A),s.needsSwap){if(A){const a=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),o.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Hd!==void 0&&(s instanceof Hd?A=!0:s instanceof mM&&(A=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ht);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const A=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(A,i),this.renderTarget2.setSize(A,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(A,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class _M extends is{constructor(t,e,A=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=A,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ot}render(t,e,A){const i=t.autoClear;t.autoClear=!1;let r,s;this.overrideMaterial!==null&&(s=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:A),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=s),t.autoClear=i}}const vM={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ot(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class jr extends is{constructor(t,e,A,i){super(),this.strength=e!==void 0?e:1,this.radius=A,this.threshold=i,this.resolution=t!==void 0?new ht(t.x,t.y):new ht(256,256),this.clearColor=new Ot(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new tn(r,s,{type:Rn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new tn(r,s,{type:Rn});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new tn(r,s,{type:Rn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),s=Math.round(s/2)}const a=vM;this.highPassUniforms=Xs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Re({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const o=[3,5,7,9,11];r=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(o[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ht(1/r,1/s),r=Math.round(r/2),s=Math.round(s/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const c=Rm;this.copyUniforms=Xs.clone(c.uniforms),this.blendMaterial=new Re({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:mi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ot,this.oldClearAlpha=1,this.basic=new un,this.fsQuad=new zh(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let A=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(A,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(A,i),this.renderTargetsVertical[r].setSize(A,i),this.separableBlurMaterials[r].uniforms.invSize.value=new ht(1/A,1/i),A=Math.round(A/2),i=Math.round(i/2)}render(t,e,A,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const s=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=A.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=A.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this.fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[o].uniforms.direction.value=jr.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[o]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=jr.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[o]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[o];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(A),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=s}getSeperableBlurMaterial(t){const e=[];for(let A=0;A<t;A++)e.push(.39894*Math.exp(-.5*A*A/(t*t))/t);return new Re({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ht(.5,.5)},direction:{value:new ht(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Re({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}jr.BlurDirectionX=new ht(1,0);jr.BlurDirectionY=new ht(0,1);const wM={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class CM extends is{constructor(){super();const t=wM;this.uniforms=Xs.clone(t.uniforms),this.material=new Fy({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new zh(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,A){this.uniforms.tDiffuse.value=A.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},jt.getTransfer(this._outputColorSpace)===ie&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===kp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Vp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===zp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===sh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Kp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Wp&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class xM extends Cg{constructor(){super();const t=new $i;t.deleteAttribute("uv");const e=new uA({side:hA}),A=new uA,i=new tl(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const r=new Jt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const s=new Jt(t,A);s.position.set(-10.906,2.009,1.846),s.rotation.set(0,-.195,0),s.scale.set(2.328,7.905,4.651),this.add(s);const a=new Jt(t,A);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const o=new Jt(t,A);o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),this.add(o);const l=new Jt(t,A);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const c=new Jt(t,A);c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),this.add(c);const u=new Jt(t,A);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const h=new Jt(t,mr(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);const f=new Jt(t,mr(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const d=new Jt(t,mr(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);const m=new Jt(t,mr(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);const g=new Jt(t,mr(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);const p=new Jt(t,mr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function mr(n){const t=new un;return t.color.setScalar(n),t}function yM(){const n=document.createElement("canvas");n.width=1024,n.height=1024;const t=n.getContext("2d");t.fillStyle="#050913",t.fillRect(0,0,n.width,n.height);const e=t.createRadialGradient(512,470,0,512,470,720);e.addColorStop(0,"#183B39"),e.addColorStop(.2,"#12302F"),e.addColorStop(.4,"#0C2025"),e.addColorStop(.65,"#08131D"),e.addColorStop(.85,"#050B15"),e.addColorStop(1,"#03070F"),t.fillStyle=e,t.fillRect(0,0,n.width,n.height);const A=new la(n);return A.colorSpace=tA,A.minFilter=FA,A.magFilter=FA,A.generateMipmaps=!1,A}function EM(n){const t=new Cg,e=$e.lighting;t.background=yM(),t.fog=new Bh(529181,.014);const A=new jx({antialias:!0,powerPreference:"high-performance",alpha:!1});A.outputColorSpace=tA,A.toneMapping=sh,A.toneMappingExposure=e.exposure,n.appendChild(A.domElement),A.domElement.setAttribute("aria-label","Kéo để xoay cây thông, chạm vào hộp quà để mở");const i=new UA(42,1,.1,110),r=new tM(i,A.domElement);r.enableDamping=!0,r.dampingFactor=.065,r.enablePan=!1,r.minDistance=4,r.maxDistance=45,r.minPolarAngle=.48,r.maxPolarAngle=Math.PI*.51,r.autoRotate=!se,r.autoRotateSpeed=$e.autoRotateSpeed;const s=new BM(A);"samples"in s.renderTarget1&&(s.renderTarget1.samples=4),"samples"in s.renderTarget2&&(s.renderTarget2.samples=4);const a=new _M(t,i);s.addPass(a);const o=new jr(new ht(1,1),$e.bloom.strength,$e.bloom.radius,$e.bloom.threshold);s.addPass(o),s.addPass(new CM);const l=new Ty(12180991,4403238,e.hemisphere);t.add(l);const c=new pd(16769451,e.key);c.position.set(3,9,5),t.add(c);const u=new pd(5686783,e.rim);u.position.set(-6,4,-6),t.add(u);const h=new tl(16760695,e.fill,12,2);h.position.set(0,3.4,2),t.add(h);const f=new fu(A),d=new xM,m=f.fromScene(d,.04);t.environment=m.texture,"environmentIntensity"in t&&(t.environmentIntensity=e.environment),d.dispose(),f.dispose();const g=new Jt(new As(100,100),new Re({transparent:!0,depthWrite:!1,depthTest:!0,blending:ci,uniforms:{},vertexShader:`
        varying vec3 vWorld;

        void main() {
          vec4 worldPosition =
            modelMatrix *
            vec4(position, 1.0);

          vWorld = worldPosition.xyz;

          gl_Position =
            projectionMatrix *
            viewMatrix *
            worldPosition;
        }
      `,fragmentShader:`
        varying vec3 vWorld;

        void main() {

          // Khoảng cách tính từ tâm cây

          float d = length(vWorld.xz);

          // Quầng sáng nhẹ dưới chân cây

          float halo =
            exp(-d * d * 0.095);

          // Vòng sáng trang trí dưới cây

          float q =
            (d - 3.8) * 2.7;

          float ring =
            exp(-q * q);

          // Làm mờ sàn từ tâm ra ngoài

          float fade =
            1.0 - smoothstep(
              5.0,
              18.0,
              d
            );

          // Màu sàn tối, không gây cháy sáng

          vec3 c = mix(
            vec3(
              0.003,
              0.008,
              0.014
            ),

            vec3(
              0.018,
              0.045,
              0.042
            ),

            halo
          );

          // Ánh sáng nhẹ quanh gốc cây

          c += vec3(
            0.025,
            0.038,
            0.029
          ) * ring * 0.2;

          // Độ trong suốt giảm dần
          // giúp sàn hòa vào nền trời

          float alpha =
            fade * 0.8;

          if (alpha < 0.001) {
            discard;
          }

          gl_FragColor =
            vec4(c, alpha);
        }
      `}));g.rotation.x=-Math.PI/2,g.position.y=-.055,g.renderOrder=-1,t.add(g);let p=Fn,_=1,C=1;const B=new I,S=new I(0,4.9,0);function x(){const v=_/C,w=v<.8?Math.min(43,Math.max(16,10.6/v)):16.4;i.fov=v<.8?47:43,B.set(w*.25,S.y+1.7,w*.968)}function E({reset:v=!1}={}){_=n.clientWidth||innerWidth,C=n.clientHeight||innerHeight,_=Math.max(1,_),C=Math.max(1,C),i.aspect=_/C,x(),i.updateProjectionMatrix();const w=Math.min(devicePixelRatio||1,$e.maxPixelRatio)*Math.max(.65,p);A.setPixelRatio(w),A.setSize(_,C,!1),s.setPixelRatio(w),s.setSize(_,C),v&&(i.position.copy(B),r.target.copy(S),r.update())}function M(v){p=v,E(),o.strength=$e.bloom.strength*(v<.7?.85:1),o.radius=$e.bloom.radius,o.threshold=$e.bloom.threshold,A.toneMappingExposure=e.exposure}return E({reset:!0}),r.saveState(),{scene:t,camera:i,controls:r,renderer:A,composer:s,bloom:o,resize:E,setQuality:M,homePosition:B,homeTarget:S,env:m}}const ds=Math.PI*2,Jn={duration:5,tail:.19,brightness:3,baseBrightness:.2,starBrightness:3,turns:6.8,particles:620,particleSize:.64},MM=`
attribute vec3 aStart;
attribute vec3 aColor;

attribute float aSize;
attribute float aSeed;
attribute float aLight;

uniform float uTime;
uniform float uProgress;
uniform float uDpr;
uniform float uSpeed;

varying vec3 vColor;

varying float vLight;
varying float vTwinkle;
varying float vAlpha;

void main() {

  float p = smoothstep(
    0.,
    1.,
    clamp(
      (uProgress - aSeed * .28) / .72,
      0.,
      1.
    )
  );

  vec3 pos = mix(aStart, position, p);

  float angle = (1. - p) * 3.6;

  pos.xz = mat2(
    cos(angle),
    -sin(angle),
    sin(angle),
    cos(angle)
  ) * pos.xz;

  // Chuyển động nhẹ của particles

  pos += vec3(
    sin(uTime * .7 * uSpeed + aSeed * 41.),
    cos(uTime * .9 * uSpeed + aSeed * 51.),
    sin(uTime * .6 * uSpeed + aSeed * 23.)
  ) * .038 * p * uSpeed;

  vec4 mv = modelViewMatrix * vec4(pos, 1.);

  gl_Position = projectionMatrix * mv;

  gl_PointSize = clamp(
    aSize * uDpr * 105. / max(1., -mv.z),
    .65,
    20.
  );

  vColor = aColor;

  vLight = aLight;

  vTwinkle = .64 + .36 * sin(
    uTime * (1.4 + aSeed * 3.) * uSpeed
    + aSeed * 95.
  );

  vAlpha = .38 + .62 * p;
}
`,SM=`
uniform float uLights;

varying vec3 vColor;

varying float vLight;
varying float vTwinkle;
varying float vAlpha;

void main() {

  float d = length(gl_PointCoord - .5) * 2.;

  if (d > 1.) discard;

  float core = exp(-d * d * 5.8);

  float a = pow(
    max(0., 1. - d),
    1.4
  );

  // Giữ ánh sáng vừa phải,
  // tránh cây thông bị cháy sáng.

  vec3 c = vColor * (
    .55 +
    vTwinkle * .35 +
    vLight * .8
  );

  c += vec3(.55, .43, .24)
       * vLight
       * core
       * .4;

  // Xác định hạt phát sáng

  float isLamp = step(.1, vLight);

  // Khi tắt đèn vẫn giữ hình dáng cây

  float dim = mix(.22, 1., uLights);

  float lamp = mix(
    1.,
    uLights,
    isLamp
  );

  gl_FragColor = vec4(
    c * dim,

    a *
    vAlpha *
    (.68 + vLight * .3) *
    lamp
  );
}
`,UM=`
attribute vec3 aColor;

attribute float aSize;
attribute float aSeed;

uniform float uTime;
uniform float uProgress;
uniform float uDpr;

uniform float uSpiralHead;
uniform float uTail;

varying vec3 vColor;

varying float vPulse;
varying float vAlpha;

void main() {

  vec3 pos = position;

  // Khoảng cách giữa hạt và đầu dòng sáng

  float distanceToHead =
    uSpiralHead - aSeed;

  // Phần đầu của dòng sáng

  float front = smoothstep(
    -.05,
    0.,
    distanceToHead
  );

  // Phần đuôi mờ dần

  float tail = 1. - smoothstep(
    .015,
    uTail,
    distanceToHead
  );

  // Cường độ ánh sáng tại từng hạt

  float pulse = front * tail;

  vec4 mv =
    modelViewMatrix * vec4(pos, 1.);

  gl_Position =
    projectionMatrix * mv;

  // Hạt sáng lớn hơn nhẹ khi dòng sáng chạy qua

  gl_PointSize = clamp(
    aSize *
    (1. + pulse * .35) *
    uDpr *
    105. /
    max(1., -mv.z),

    .65,
    20.
  );

  vColor = aColor;

  vPulse = pulse;

  vAlpha = smoothstep(
    .75,
    1.,
    uProgress
  );
}
`,bM=`
uniform float uLights;

uniform float uBrightness;
uniform float uBaseBrightness;

varying vec3 vColor;

varying float vPulse;
varying float vAlpha;

void main() {

  float d =
    length(gl_PointCoord - .5) * 2.;

  if (d > 1.) discard;

  float core =
    exp(-d * d * 5.8);

  float alpha =
    pow(
      max(0., 1. - d),
      1.4
    );

  float pulse = vPulse;

  // Ánh sáng nền cộng với dòng sáng

  float brightness =
    uBaseBrightness +
    pulse * uBrightness;

  // Giữ nguyên màu của bảng màu hiện tại

  vec3 c =
    vColor * (
      .65 +
      pulse * 1.25
    );

  // Lõi sáng vàng ấm

  c += vec3(.55, .43, .24)
       * core
       * pulse
       * .6;

  gl_FragColor = vec4(
    c,

    alpha *
    brightness *
    vAlpha *
    uLights
  );
}
`;function FM(n){const t=new nA;n.add(t);const e=$e.tree,A=Math.round(e.particles*Fn),i=Math.round(e.lights*Fn),r=A+i,s=new Float32Array(r*3),a=new Float32Array(r*3),o=new Float32Array(r*3),l=new Float32Array(r),c=new Float32Array(r),u=new Float32Array(r),h=new nA;t.add(h);const f=[],d=[],m=[],g=new Ot;let p=!0,_=1,C=0,B=null,S=0,x=null;for(let j=0;j<r;j++){const tt=j>=A;let ut,lt,F;if(tt)ut=(j-A+.5)/i,lt=ut*ds*7.2+Wt(-.055,.055),F=e.baseRadius*Math.pow(1-ut,.86)+.06;else{ut=Math.pow(Math.random(),1.08),lt=Wt(0,ds);const et=1-ut*9%1,Tt=.75+.25*Math.pow(Math.abs(Math.sin(lt*6+ut*17)),.65);F=e.baseRadius*Math.pow(1-ut,.84)*(.76+.24*et)*Tt*(Math.random()<.78?Wt(.64,1.04):Math.sqrt(Math.random())*.9)}const y=e.baseY+ut*e.height+(tt?0:Wt(-.12,.12)),z=j*3;s[z]=Math.cos(lt)*F,s[z+1]=y,s[z+2]=Math.sin(lt)*F;const q=Wt(0,ds),st=Wt(6,21);a[z]=Math.cos(q)*st,a[z+1]=Wt(-3,17),a[z+2]=Math.sin(q)*st,c[j]=Math.random(),u[j]=tt?1:Math.random()<.065?.65:0,l[j]=tt?Wt(.65,1.35):Wt(.19,.65)*(u[j]?1.6:1)}for(let j=r-1;j>0;j--){const tt=Math.floor(Math.random()*(j+1));for(const ut of[s,a])for(let lt=0;lt<3;lt++){const F=j*3+lt,y=tt*3+lt,z=ut[F];ut[F]=ut[y],ut[y]=z}for(const ut of[l,c,u]){const lt=ut[j];ut[j]=ut[tt],ut[tt]=lt}}const E=new Ke;E.setAttribute("position",new be(s,3)),E.setAttribute("aStart",new be(a,3)),E.setAttribute("aColor",new be(o,3)),E.setAttribute("aSize",new be(l,1)),E.setAttribute("aSeed",new be(c,1)),E.setAttribute("aLight",new be(u,1));const M={uTime:{value:0},uProgress:{value:0},uDpr:{value:1},uSpeed:{value:se?0:e.motionSpeed},uLights:{value:1}},v=new Re({uniforms:M,vertexShader:MM,fragmentShader:SM,transparent:!0,depthWrite:!1,depthTest:!0,blending:ci}),w=new bo(E,v);w.frustumCulled=!1,t.add(w);const b=new Jt(new Ys(.13,.25,.75,14),new uA({color:4665371,roughness:.92}));b.position.y=.38,h.add(b);const L=Jn.particles,Q=new Float32Array(L*3),R=new Float32Array(L*3),k=new Float32Array(L),D=new Float32Array(L);for(let j=0;j<L;j++){const tt=j/(L-1),ut=tt*ds*Jn.turns+.6,lt=e.baseRadius*Math.pow(1-tt,.86)+.14;Q.set([Math.cos(ut)*lt,e.baseY+tt*e.height,Math.sin(ut)*lt],j*3),k[j]=tt,D[j]=Jn.particleSize}const P=new Ke;for(const[j,tt,ut]of[["position",Q,3],["aColor",R,3],["aSize",D,1],["aSeed",k,1]])P.setAttribute(j,new be(tt,ut));const H={...M,uSpiralHead:{value:-.05},uTail:{value:Jn.tail},uBrightness:{value:Jn.brightness},uBaseBrightness:{value:Jn.baseBrightness}},V=new Re({uniforms:H,vertexShader:UM,fragmentShader:bM,transparent:!0,depthWrite:!1,depthTest:!0,blending:mi}),Z=new bo(P,V);Z.frustumCulled=!1,h.add(Z);const it=new Wr(1,20,14),mt=new Ys(.035,.044,.04,10),ft=new uA({color:15317606,metalness:.85,roughness:.24});for(let j=0;j<49;j++){const tt=Wt(.07,.85),ut=j*2.39996,lt=e.baseRadius*Math.pow(1-tt,.84)*.91,F=new uA({color:16758848,metalness:.75,roughness:.22,emissive:4464905,emissiveIntensity:.12});d.push(F);const y=new nA,z=new Jt(it,F),q=Wt(.07,.135);z.scale.setScalar(q),y.add(z);const st=new Jt(mt,ft);st.position.y=q+.013,y.add(st),y.position.set(Math.cos(ut)*lt,e.baseY+tt*e.height,Math.sin(ut)*lt),h.add(y)}const K=new Wr(.041,8,6);for(let j=0;j<108;j++){const tt=(j+.5)/108,ut=tt*ds*7.2,lt=e.baseRadius*Math.pow(1-tt,.86)+.06,F=new un({color:16777215});f.push(F);const y=new Jt(K,F);y.position.set(Math.cos(ut)*lt,e.baseY+tt*e.height,Math.sin(ut)*lt),h.add(y),m.push(y)}const J=new bg;for(let j=0;j<10;j++){const tt=Math.PI/2+j*Math.PI/5,ut=j%2?.25:.55,lt=Math.cos(tt)*ut,F=Math.sin(tt)*ut;j?J.lineTo(lt,F):J.moveTo(lt,F)}J.closePath();const dt=new Ch(J,{depth:.12,bevelEnabled:!0,bevelThickness:.055,bevelSize:.042,bevelSegments:2,steps:1});dt.translate(0,0,-.06);const nt=new uA({color:16766720,emissive:16753920,emissiveIntensity:.25,metalness:.45,roughness:.35}),Bt=new nA;Bt.position.y=e.baseY+e.height+.37;const Dt=new Jt(dt,nt);Bt.add(Dt),h.add(Bt);const At=new tl(16762741,0,5,2);Bt.add(At);const ct=new Jt(new wh(e.baseRadius,e.height,24),new un({colorWrite:!1,depthWrite:!1}));ct.position.y=e.baseY+e.height/2,t.add(ct);function W(j){const tt=!!j;p!==tt&&(p=tt,C=0,B=null,H.uSpiralHead.value=-.05,tt||(_=0,M.uLights.value=0))}function rt(j){S=(j%xs.length+xs.length)%xs.length;const tt=xs[S];for(let ut=0;ut<r;ut++){const lt=u[ut]?tt.lights:tt.foliage;g.set(lt[Math.floor(c[ut]*lt.length)]),o.set([g.r,g.g,g.b],ut*3)}E.attributes.aColor.needsUpdate=!0;for(let ut=0;ut<L;ut++)g.set(tt.lights[Math.floor(ut/14)%tt.lights.length]),R.set([g.r,g.g,g.b],ut*3);return P.attributes.aColor.needsUpdate=!0,f.forEach((ut,lt)=>{ut.color.set(tt.lights[lt%tt.lights.length]).multiplyScalar(.8)}),d.forEach((ut,lt)=>{ut.color.set(tt.lights[lt%tt.lights.length])}),tt.name}rt(0);function T(j){return x==null||x.kill(),p=!0,_=1,C=0,B=null,M.uLights.value=1,M.uProgress.value=0,H.uSpiralHead.value=-.05,h.scale.setScalar(.001),ct.visible=!1,x=re.timeline({onComplete:()=>{ct.visible=!0,C=0,B=null,j==null||j()}}),x.to(M.uProgress,{value:1,duration:se?.35:e.assembleDuration,ease:"power2.inOut"}),x.to(h.scale,{x:1,y:1,z:1,duration:se?.15:.7,ease:"back.out(1.2)"},"-=.28"),x}function _t(j,tt){M.uTime.value=j,M.uDpr.value=tt;const ut=B===null?0:Math.min(.05,Math.max(0,j-B));B=j;const lt=p?1:0;_+=(lt-_)*.12,Math.abs(lt-_)<.005&&(_=lt),M.uLights.value=_;const F=M.uProgress.value>=.999&&ct.visible;!p||!F?C=0:se||(C+=ut);const y=C/Jn.duration%1.25;H.uSpiralHead.value=se||!p||!F?-1:y;let z=0;if(p&&F&&!se){const q=Ai.smoothstep(y,.94,1.015),st=1-Ai.smoothstep(y,1.07,1.24);z=q*st}Bt.rotation.y=se?0:j*.42,nt.emissiveIntensity=(.25+z*Jn.starBrightness)*_,At.intensity=(.8+z*.65)*_,m.forEach((q,st)=>{const et=se?.85:.65+.42*(1+Math.sin(j*2.6+st*1.8));q.visible=_>.02,q.scale.setScalar(et*Math.max(.001,_))}),d.forEach(q=>{q.emissiveIntensity=.17*_})}function at(j){E.setDrawRange(0,Math.max(0,Math.min(r,Math.round(r*j))))}return{group:t,points:w,star:Bt,hit:ct,ornaments:h,assemble:T,update:_t,setPalette:rt,quality:at,setLights:W,stop:()=>x==null?void 0:x.kill()}}const TM="attribute float aSize; attribute float aSeed; uniform float uTime,uDpr; varying float vSeed,vTwinkle; void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(aSize*uDpr*100./max(1.,-mv.z),.8,14.);vSeed=aSeed;vTwinkle=.65+.35*sin(uTime*1.8+aSeed*53.);}",QM="varying float vSeed,vTwinkle;uniform vec3 uColor;uniform float uOpacity;void main(){vec2 p=gl_PointCoord-.5;float d=length(p)*2.;if(d>1.)discard;float a=pow(1.-d,1.35);float ray=exp(-abs(p.x)*65.)*exp(-abs(p.y)*7.)+exp(-abs(p.y)*65.)*exp(-abs(p.x)*7.);gl_FragColor=vec4(uColor*(.7+vTwinkle*.65),max(a,ray*.38)*uOpacity);}";function rc(n,t,e,A,i){const r=new Float32Array(t*3),s=new Float32Array(t),a=new Float32Array(t);for(let h=0;h<t;h++){const[f,d,m,g]=e(h);r.set([f,d,m],h*3),s[h]=g,a[h]=Math.random()}const o=new Ke;o.setAttribute("position",new be(r,3).setUsage(sg)),o.setAttribute("aSize",new be(s,1)),o.setAttribute("aSeed",new be(a,1));const l={uTime:{value:0},uDpr:{value:1},uColor:{value:new Ot(A)},uOpacity:{value:i}},c=new Re({uniforms:l,vertexShader:TM,fragmentShader:QM,transparent:!0,depthWrite:!1,blending:mi}),u=new bo(o,c);return u.frustumCulled=!1,n.add(u),{obj:u,geo:o,p:r,seed:a,uniforms:l,count:t}}function IM(n){const t=rc(n,Math.round($e.snow.count*Fn),w=>[Wt(-16,16),Wt(-1,17),Wt(-16,16),Wt(.14,.53)],14085887,.85),e=Float32Array.from({length:t.count},()=>Wt(.38,1.75)),A=rc(n,Math.round($e.stars*Fn),()=>{const w=Wt(0,Math.PI*2),b=Wt(25,48);return[Math.cos(w)*b,Wt(1,29),Math.sin(w)*b,Wt(.25,1.1)]},13230079,.7),i=rc(n,Math.round(400*Fn),()=>{const w=Wt(0,Math.PI*2),b=Wt(2.7,6);return[Math.cos(w)*b,Wt(.15,9),Math.sin(w)*b,Wt(.15,.6)]},16767886,.75),r=Math.round($e.fireworks.maxParticles*Fn),s=new Float32Array(r*3),a=new Float32Array(r*3),o=new Float32Array(r*3),l=new Float32Array(r),c=new Float32Array(r),u=new Float32Array(r);let h=0;const f=new Ke;for(const[w,b,L]of[["position",s,3],["aColor",o,3],["aLife",l,1],["aInitial",c,1],["aSize",u,1]])f.setAttribute(w,new be(b,L).setUsage(sg));const d={uDpr:{value:1}},m=new Re({uniforms:d,transparent:!0,depthWrite:!1,blending:mi,vertexShader:"attribute vec3 aColor;attribute float aLife,aInitial,aSize;uniform float uDpr;varying vec3 vColor;varying float vLife;void main(){vColor=aColor;vLife=clamp(aLife/max(.001,aInitial),0.,1.);vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=aLife>0.?clamp(aSize*uDpr*105./max(1.,-mv.z),1.,19.):0.;}",fragmentShader:"varying vec3 vColor;varying float vLife;void main(){if(vLife<=0.)discard;vec2 p=gl_PointCoord-.5;float d=length(p)*2.;if(d>1.)discard;float a=pow(1.-d,1.5);float sparkle=(exp(-abs(p.x)*70.)+exp(-abs(p.y)*70.))*max(0.,1.-d);gl_FragColor=vec4(vColor*3.3,max(a,sparkle*.65)*min(1.,vLife*2.));}"}),g=new bo(f,m);g.frustumCulled=!1,n.add(g);const p=new Ot,_=[16762731,16773315,16730473,7530684,8567551];function C(w,{count:b=$e.fireworks.burst,power:L=4.1,gold:Q=!1,up:R=!1}={}){b=Math.round(b*Fn*(se?.5:1));for(let k=0;k<b;k++){const D=h++%r,P=D*3;s[P]=w.x,s[P+1]=w.y,s[P+2]=w.z;const H=Wt(0,Math.PI*2),V=Wt(-1,1),Z=Math.sqrt(1-V*V),it=Wt(L*.22,L);a[P]=Math.cos(H)*Z*it,a[P+1]=V*it+(R?L*.55:0),a[P+2]=Math.sin(H)*Z*it,p.set(Q?[16760149,16768913,16777215][k%3]:_[k%_.length]),o.set([p.r,p.g,p.b],P),l[D]=c[D]=Wt(.65,2.1),u[D]=Wt(.32,1.15)}for(const k of["position","aColor","aLife","aInitial","aSize"])f.attributes[k].needsUpdate=!0}function B(){for(let w=0;w<5;w++){const b=w*Math.PI*2/5;C(new I(Math.cos(b)*3.4,Wt(3.8,8.2),Math.sin(b)*3.4),{power:4.7,count:330})}}const S=[];for(let w=0;w<5;w++){const b=new Jt(new xh(1,.018,6,80),new un({color:new Ot(16767115).multiplyScalar(2),transparent:!0,opacity:0,depthWrite:!1,blending:mi}));b.rotation.x=Math.PI/2,b.visible=!1,n.add(b),S.push({mesh:b,age:0,active:!1})}function x(w){const b=S.find(L=>!L.active)||S[0];b.active=!0,b.age=0,b.mesh.position.copy(w),b.mesh.visible=!0,b.mesh.scale.setScalar(.12),b.mesh.material.opacity=.85}function E(w,b,L){for(const R of[t,A,i])R.uniforms.uTime.value=b,R.uniforms.uDpr.value=L;if(d.uDpr.value=L,t.obj.visible){for(let R=0;R<t.count;R++){const k=R*3;t.p[k+1]-=e[R]*w*$e.snow.speed,t.p[k]+=Math.sin(b*.6+t.seed[R]*43)*w*.38,t.p[k+1]<-.2&&(t.p[k+1]=17,t.p[k]=Wt(-16,16),t.p[k+2]=Wt(-16,16)),t.p[k]>17&&(t.p[k]=-17),t.p[k]<-17&&(t.p[k]=17)}t.geo.attributes.position.needsUpdate=!0}se||(i.obj.rotation.y=b*.045,i.obj.position.y=Math.sin(b*.4)*.2);let Q=!1;for(let R=0;R<r;R++){if(l[R]<=0)continue;Q=!0,l[R]=Math.max(0,l[R]-w);const k=R*3;a[k+1]-=w*2.1;for(let D=0;D<3;D++)s[k+D]+=a[k+D]*w,a[k+D]*=Math.pow(.78,w)}Q&&(f.attributes.position.needsUpdate=!0,f.attributes.aLife.needsUpdate=!0);for(const R of S){if(!R.active)continue;R.age+=w;const k=R.age/1.4;R.mesh.scale.setScalar(.12+k*4.3),R.mesh.material.opacity=Math.max(0,(1-k)*.7),k>=1&&(R.active=!1,R.mesh.visible=!1)}}function M(){l.fill(0),f.attributes.aLife.needsUpdate=!0;for(const w of S)w.active=!1,w.mesh.visible=!1}function v(w){t.geo.setDrawRange(0,Math.round(t.count*w)),i.geo.setDrawRange(0,Math.round(i.count*w))}return{update:E,burst:C,celebration:B,ring:x,reset:M,quality:v,setSnow:w=>t.obj.visible=w}}const sc={x:1.5,y:.02,z:1.5},Zn={width:.82,height:.62,depth:.78,thickness:.03,rotation:-.32,openLight:3,hoverScale:1.04,variant:"red"},OA={scale:1.2,x:-.02,z:.015,rotation:.12,color:11634011,cream:14730400,innerEar:12818549},ac=new Map;function Ru(n,t,e,A,i){n.save(),n.translate(t,e),n.fillStyle=i;for(let r=0;r<3;r++){const s=A*(.28+r*.12),a=-A*.55+r*A*.2;n.beginPath(),n.moveTo(0,a),n.lineTo(-s,a+A*.42),n.lineTo(s,a+A*.42),n.closePath(),n.fill()}n.fillRect(-A*.06,A*.28,A*.12,A*.16),n.restore()}function RM(n,t,e,A,i){n.save(),n.translate(t,e),n.strokeStyle=i,n.lineWidth=A*.035,n.lineJoin="round",n.beginPath(),n.moveTo(0,-A*.58),n.lineTo(-A*.22,-A*.18),n.lineTo(-A*.1,-A*.18),n.lineTo(-A*.35,A*.08),n.lineTo(-A*.18,A*.08),n.lineTo(-A*.43,A*.34),n.lineTo(A*.43,A*.34),n.lineTo(A*.18,A*.08),n.lineTo(A*.35,A*.08),n.lineTo(A*.1,-A*.18),n.lineTo(A*.22,-A*.18),n.closePath(),n.stroke(),n.beginPath(),n.moveTo(0,A*.34),n.lineTo(0,A*.52),n.stroke(),n.restore()}function LM(n,t,e,A,i){n.save(),n.translate(t,e),n.strokeStyle=i,n.lineWidth=A*.035,n.lineCap="round",n.beginPath(),n.moveTo(0,-A*.55),n.lineTo(0,A*.5),n.stroke();for(let r=0;r<6;r++){const s=-A*.38+r*A*.12,a=A*(.08+r*.05);n.beginPath(),n.moveTo(0,s+A*.1),n.lineTo(-a,s),n.moveTo(0,s+A*.1),n.lineTo(a,s),n.stroke()}n.restore()}function DM(n,t,e,A,i){n.save(),n.translate(t,e),n.strokeStyle=i,n.lineWidth=A*.065,n.lineCap="round";for(let r=0;r<6;r++)n.save(),n.rotate(r*Math.PI/3),n.beginPath(),n.moveTo(0,0),n.lineTo(0,-A),n.moveTo(0,-A*.6),n.lineTo(-A*.2,-A*.82),n.moveTo(0,-A*.6),n.lineTo(A*.2,-A*.82),n.stroke(),n.restore();n.restore()}function PM(n,t,e,A,i){n.save(),n.translate(t,e),n.fillStyle=i,n.fillRect(-A/2,-A/3,A,A*.72),n.strokeStyle="#F1E4CF",n.lineWidth=A*.08,n.beginPath(),n.moveTo(0,-A/3),n.lineTo(0,A*.39),n.moveTo(-A/2,0),n.lineTo(A/2,0),n.stroke(),n.restore()}function HM(n="red"){if(ac.has(n))return ac.get(n);const t=document.createElement("canvas");t.width=2048,t.height=2048;const e=t.getContext("2d");e.scale(2,2);const A={yellow:{bg:"#E8B83E",fg:"#FFF5D6"},red:{bg:"#B61E32",fg:"#F5E8D3"},blue:{bg:"#2864AD",fg:"#E4F2FF"},cream:{bg:"#E9DDCA",fg:"#A12B3B"},pink:{bg:"#E8A0B5",fg:"#FFF5ED"}},i=A[n]||A.red,r=i.bg,s=i.fg;e.fillStyle=r,e.fillRect(0,0,1024,1024);for(let o=0;o<28e3;o++)e.fillStyle=Math.random()>.5?"rgba(255,255,255,0.035)":"rgba(0,0,0,0.025)",e.fillRect(Math.random()*1024,Math.random()*1024,Math.random()*1.4+.2,Math.random()*1.4+.2);if(n==="red"){e.strokeStyle="rgba(60,8,16,0.18)",e.lineWidth=1.8;for(let o=0;o<=6;o++){const l=o*170.67;e.beginPath(),e.moveTo(l,0),e.lineTo(l,1024),e.moveTo(0,l),e.lineTo(1024,l),e.stroke()}}for(let o=0;o<5;o++)for(let l=0;l<5;l++){const c=102+l*204,u=102+o*204,h=48+Math.random()*18;switch((o*2+l)%5){case 0:Ru(e,c,u,h,s);break;case 1:RM(e,c,u,h,s);break;case 2:LM(e,c,u,h,s);break;case 3:DM(e,c,u,h*.55,s);break;case 4:n==="cream"?PM(e,c,u,h,s):Ru(e,c,u,h*.85,s);break}}e.fillStyle=s,e.globalAlpha=.42;for(let o=0;o<110;o++)e.beginPath(),e.arc(Math.random()*1024,Math.random()*1024,1+Math.random()*1.5,0,Math.PI*2),e.fill();e.globalAlpha=1;const a=new la(t);return a.colorSpace=tA,a.anisotropy=16,a.minFilter=ni,a.magFilter=FA,a.generateMipmaps=!0,a.needsUpdate=!0,ac.set(n,a),a}function OM(){const n=document.createElement("canvas");n.width=1024,n.height=768;const t=n.getContext("2d");t.fillStyle="#F3E7CE",t.fillRect(0,0,1024,768),t.strokeStyle="#B28A43",t.lineWidth=8,t.strokeRect(30,30,964,708),t.lineWidth=2,t.strokeRect(48,48,928,672),t.textAlign="center",t.textBaseline="middle",t.fillStyle="#A51E30",t.font="italic bold 106px Georgia",t.fillText("Merry",512,300),t.font="italic bold 96px Georgia",t.fillText("Christmas",512,440),Ru(t,512,590,90,"#316747");const e=new la(n);return e.colorSpace=tA,e.anisotropy=16,e}function gA(n,t,e,A,i,r=0,s=0,a=0){const o=new Jt(new $i(e,A,i),t);return o.position.set(r,s,a),n.add(o),o}function Lm(n){const t={yellow:{inside:12884530,edge:13870382,ribbon:16115132},blue:{inside:1985669,edge:2117521,ribbon:14083573},red:{inside:10295850,edge:9639718,ribbon:13283466},cream:{inside:13351328,edge:13023650,ribbon:11770485},pink:{inside:13732769,edge:13929635,ribbon:15916761}},e=t[n]||t.red;return{paperMat:new uA({map:HM(n),color:16777215,roughness:.94,metalness:0,envMapIntensity:.08}),insideMat:new uA({color:e.inside,roughness:1,metalness:0,envMapIntensity:.05}),edgeMat:new uA({color:e.edge,roughness:.95,metalness:0}),twineMat:new uA({color:e.ribbon,roughness:1,metalness:0,envMapIntensity:.05})}}function Dm(n,t,e,A,i){for(const a of[A/2+.006/2,-A/2-.006/2])gA(n,i,.018,e,.006,0,e/2,a);for(const a of[t/2+.006/2,-t/2-.006/2])gA(n,i,.006,e,.018,a,e/2,0)}function Pm(n,t,e,A,i,r){gA(n,r,t,.004,.018,0,A+.004/2,i),gA(n,r,.018,.004,e,0,A+.004/2+.001,i)}function NM(){const n=document.createElement("canvas");n.width=1024,n.height=1024;const t=n.getContext("2d");t.fillStyle="#808080",t.fillRect(0,0,1024,1024);for(let A=0;A<85e3;A++){const i=Math.random()*1024,r=Math.random()*1024,s=2+Math.random()*7,a=Math.random()*Math.PI*2,o=65+Math.floor(Math.random()*125);t.strokeStyle=`rgb(${o},${o},${o})`,t.lineWidth=.4+Math.random()*1.4,t.beginPath(),t.moveTo(i,r),t.quadraticCurveTo(i+Math.cos(a)*s*.5,r+Math.sin(a)*s*.5-2,i+Math.cos(a)*s,r+Math.sin(a)*s),t.stroke()}const e=new la(n);return e.wrapS=zs,e.wrapT=zs,e.repeat.set(2,2),e.anisotropy=16,e}function GM(n){const t=new nA;n.add(t),t.scale.setScalar(OA.scale);const e=NM(),A=new ud({color:OA.color,roughness:1,metalness:0,bumpMap:e,bumpScale:.005,sheen:.8,sheenColor:14202255,sheenRoughness:.9,envMapIntensity:.12}),i=new ud({color:OA.cream,roughness:1,metalness:0,bumpMap:e,bumpScale:.003,sheen:.65,sheenColor:15259069,sheenRoughness:1,envMapIntensity:.08}),r=new uA({color:OA.innerEar,roughness:1,bumpMap:e,bumpScale:.003}),s=new uA({color:1839629,roughness:.25,metalness:0}),a=new uA({color:4796453,roughness:.85,metalness:0}),o=new un({color:16777215}),l=new Wr(1,64,48);function c(g,p,_,C,B,S,x,E){const M=new Jt(l,p);return M.position.set(_,C,B),M.scale.set(S,x,E),g.add(M),M}c(t,A,0,.155,0,.145,.155,.125),c(t,i,0,.155,.106,.097,.116,.025);const u=new nA;u.position.set(0,.345,.012),t.add(u),c(u,A,0,0,0,.166,.146,.139);for(const g of[-1,1]){const p=c(u,A,g*.133,.106,-.015,.067,.073,.047);p.rotation.z=g*-.18,c(u,r,g*.133,.106,.02,.043,.048,.018)}c(u,i,0,-.048,.12,.09,.064,.047);for(const g of[-1,1])c(u,s,g*.067,.029,.125,.017,.02,.015),c(u,o,g*.067-.004,.036,.137,.0035,.004,.0025);const h=c(u,a,0,-.027,.162,.031,.02,.017);h.rotation.x=-.12;function f(g,p=.003){const _=new xg(g.map(B=>new I(...B))),C=new Jt(new yh(_,32,p,10,!1),a);u.add(C)}f([[0,-.041,.169],[0,-.059,.165],[0,-.069,.163]]),f([[-.038,-.065,.153],[-.021,-.078,.159],[0,-.069,.163],[.021,-.078,.159],[.038,-.065,.153]]);const d=c(t,A,-.147,.164,.03,.068,.113,.07);d.rotation.z=-.48,d.rotation.x=-.15;const m=c(t,A,.147,.164,.03,.068,.113,.07);m.rotation.z=.48,m.rotation.x=-.15;for(const g of[-1,1]){const p=c(t,A,g*.105,.078,.103,.088,.078,.117);p.rotation.y=g*.22,c(t,i,g*.116,.08,.202,.057,.05,.024);for(let _=0;_<3;_++)c(t,i,g*.116+(_-1)*.027,.123,.187,.013,.016,.013)}return c(t,A,0,.075,-.122,.047,.047,.045),t.rotation.y=OA.rotation,{group:t,head:u,leftArm:d,rightArm:m}}function Va(n,t){const{x:e,y:A,z:i,w:r,h:s,d:a,rotation:o,variant:l,ribbon:c=!0}=t,u=Lm(l),h=new nA;return h.position.set(e,A,i),h.rotation.y=o,n.add(h),gA(h,u.paperMat,r,s,a,0,s/2,0),c&&(Dm(h,r,s,a,u.twineMat),Pm(h,r,a,s,0,u.twineMat)),{group:h,topY:A+s+(c?.005:0)}}function kM(n,t){const{x:e,y:A,z:i,w:r,h:s,d:a,thickness:o,rotation:l,variant:c}=t,u=Lm(c),h=new nA;h.position.set(e,A,i),h.rotation.y=l,n.add(h);const f=new nA;h.add(f),gA(f,[u.edgeMat,u.edgeMat,u.edgeMat,u.edgeMat,u.paperMat,u.insideMat],r,s,o,0,s/2,a/2-o/2),gA(f,[u.edgeMat,u.edgeMat,u.edgeMat,u.edgeMat,u.insideMat,u.paperMat],r,s,o,0,s/2,-a/2+o/2),gA(f,[u.insideMat,u.paperMat,u.edgeMat,u.edgeMat,u.edgeMat,u.edgeMat],o,s,a-o*2,-r/2+o/2,s/2,0),gA(f,[u.paperMat,u.insideMat,u.edgeMat,u.edgeMat,u.edgeMat,u.edgeMat],o,s,a-o*2,r/2-o/2,s/2,0),gA(f,u.insideMat,r-o*2,o,a-o*2,0,o/2,0),Dm(f,r,s-.06,a,u.twineMat);const d=new nA,m=r+.08,g=a+.08,p=.13,_=a/2,C=p/2+o;d.position.set(0,s,-a/2),h.add(d),gA(d,[u.edgeMat,u.edgeMat,u.paperMat,u.insideMat,u.edgeMat,u.edgeMat],m,o,g,0,p/2+o/2,_);for(const L of[_+g/2-o/2,_-g/2+o/2])gA(d,u.paperMat,m,p,o,0,0,L);for(const L of[-m/2+o/2,m/2-o/2])gA(d,u.paperMat,o,p,g-o*2,L,0,_);Pm(d,m,g,C,_,u.twineMat);const B=GM(h),S=new I(OA.x,s+C+.005,OA.z);B.group.position.copy(S);const x=new I(-.02,0,.87),E=new tl(16761707,0,3.8,2);E.position.y=s*.84,h.add(E);const M=new un({color:16763780,transparent:!0,opacity:0,depthWrite:!1,blending:mi}),v=new Jt(new Wr(.2,24,16),M);v.scale.set(1,.6,1),v.position.y=s*.76,v.visible=!1,h.add(v);const w=new nA,b=new uA({map:OM(),roughness:.92,metalness:0,envMapIntensity:.06,emissive:16767392,emissiveIntensity:.02});return gA(w,b,.65,.48,.02),w.position.y=s*.45,w.visible=!1,h.add(w),{index:0,group:h,body:f,lid:d,light:E,glow:v,card:w,teddy:B,teddyHome:S,teddyLanding:x,mat:u.paperMat,w:r,h:s,d:a,baseY:A,baseRot:l,scale:1}}function VM(n){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),A=e.createRadialGradient(128,128,0,128,128,128);A.addColorStop(0,"rgba(0,0,0,0.65)"),A.addColorStop(.48,"rgba(0,0,0,0.35)"),A.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=A,e.fillRect(0,0,256,256);const i=new la(t),r=new Jt(new As(3.1,2.4),new un({map:i,transparent:!0,opacity:.75,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.set(.1,-.015,-.15),r.renderOrder=0,n.add(r)}function zM(n){const t=new nA;t.position.set(sc.x,sc.y,sc.z),n.add(t),VM(t);const e=[];let A=null,i=null,r=null;const s=kM(t,{x:0,y:0,z:0,w:Zn.width,h:Zn.height,d:Zn.depth,thickness:Zn.thickness,rotation:Zn.rotation,variant:Zn.variant});Va(t,{x:-.96,y:0,z:-.1,w:.6,h:.38,d:.58,rotation:.18,variant:"cream",ribbon:!0}),Va(t,{x:-.1,y:0,z:-.98,w:.55,h:.38,d:.48,rotation:.25,variant:"yellow",ribbon:!0}),Va(t,{x:.58,y:0,z:-.8,w:.43,h:.42,d:.39,rotation:-.15,variant:"blue",ribbon:!0}),Va(t,{x:1.08,y:0,z:.24,w:.58,h:.46,d:.52,rotation:-.25,variant:"pink",ribbon:!0}),s.group.traverse(d=>{d.userData.gift=s}),e.push(s);function a(d){A&&(d=null),i!==d&&(i&&re.to(i,{scale:1,duration:.22,overwrite:!0}),i=d,d&&re.to(d,{scale:se?1:Zn.hoverScale,duration:.24,ease:"power2.out",overwrite:!0}))}function o(d,m){for(const g of e)g!==A&&(g.group.position.y=g.baseY,g.group.scale.setScalar(g.scale),se||(g.teddy.head.rotation.z=Math.sin(d*.75)*.045,g.teddy.head.rotation.y=Math.sin(d*.5)*.07,g.teddy.leftArm.rotation.z=-.48+Math.sin(d*1.1)*.025,g.teddy.rightArm.rotation.z=.48+Math.sin(d*.9)*.025)),g.card.visible&&g.card.lookAt(m.position)}function l(d){var g;const m=d.intersectObject(t,!0);for(const p of m){const _=p.object;let C=!0,B=_;for(;B;){if(!B.visible){C=!1;break}B=B.parent}if(C&&!((g=_.material)!=null&&g.transparent&&!_.userData.gift))return _.userData.gift?{gift:_.userData.gift,distance:p.distance}:null}return null}function c(d,{onBurst:m,onCard:g}={}){if(A||!d)return!1;a(null),re.killTweensOf(d),A=d,d.scale=1,d.group.scale.setScalar(1),d.card.visible=!1,d.glow.visible=!0;const p=se?.45:$e.gifts.duration;r=re.timeline({onComplete:()=>{g==null||g(d)}}),se?d.teddy.group.position.copy(d.teddyLanding):(r.to(d.teddy.group.position,{y:d.teddyHome.y+.3,duration:.24,ease:"power2.out"},0),r.to(d.teddy.group.position,{x:d.teddyLanding.x,z:d.teddyLanding.z,duration:.4,ease:"sine.inOut"},.04),r.to(d.teddy.group.position,{y:d.teddyLanding.y,duration:.36,ease:"power2.in"},.44),r.to(d.teddy.group.scale,{x:OA.scale*1.04,y:OA.scale*.94,z:OA.scale*1.04,duration:.1,yoyo:!0,repeat:1,ease:"sine.inOut"},.8));const _=se?0:1;return r.to(d.group.rotation,{y:d.baseRot+.03,duration:p*.08,repeat:3,yoyo:!0,ease:"sine.inOut"},_),r.to(d.light,{intensity:Zn.openLight,duration:p*.4},_+p*.1),r.to(d.glow.material,{opacity:.16,duration:p*.4},_+p*.1),r.to(d.lid.position,{y:d.h+.13,duration:p*.42,ease:"power2.out"},_+p*.18),r.to(d.lid.rotation,{x:-1.85,duration:p*.65,ease:"power3.out"},_+p*.28),r.call(()=>m==null?void 0:m(d),[],_+p*.54),r.call(()=>{d.card.visible=!0,d.card.scale.setScalar(.3)},[],_+p*.65),r.to(d.card.position,{y:d.h+1,duration:p*.65,ease:"power3.out"},_+p*.65),r.to(d.card.scale,{x:1.12,y:1.12,z:1.12,duration:p*.55,ease:"back.out(1.12)"},_+p*.65),r.to(d.glow.material,{opacity:.05,duration:p*.45},_+p*.85),r.to(d.light,{intensity:.7,duration:p*.45},_+p*.85),!0}function u(d){re.killTweensOf(d),d.scale=1,d.group.scale.setScalar(1),d.group.rotation.y=d.baseRot,d.group.position.y=d.baseY,d.lid.position.set(0,d.h,-d.d/2),d.lid.rotation.set(0,0,0),d.light.intensity=0,d.glow.material.opacity=0,d.glow.visible=!1,d.card.visible=!1,d.card.position.set(0,d.h*.45,0),d.card.rotation.set(0,0,0),d.card.scale.setScalar(1),d.teddy.group.position.copy(d.teddyHome),d.teddy.group.scale.setScalar(OA.scale),d.teddy.group.rotation.y=OA.rotation,d.teddy.head.rotation.set(0,0,0),d.teddy.leftArm.rotation.z=-.48,d.teddy.rightArm.rotation.z=.48}function h(d,m=!1){if(r==null||r.kill(),r=null,!A){d==null||d();return}const g=A;if(m){u(g),A=null,d==null||d();return}const p=se?.15:.8;r=re.timeline({onComplete:()=>{u(g),A=null,r=null,d==null||d()}}),r.to(g.card.position,{y:g.h*.45,duration:p*.55,ease:"power2.in"},0),r.to(g.card.scale,{x:.2,y:.2,z:.2,duration:p*.55},0),r.call(()=>{g.card.visible=!1},[],p*.55),r.to(g.lid.rotation,{x:0,duration:p*.65,ease:"power2.inOut"},p*.3),r.to(g.lid.position,{y:g.h,duration:p*.4,ease:"power2.inOut"},p*.6),r.to(g.light,{intensity:0,duration:p},0),r.to(g.glow.material,{opacity:0,duration:p},0),se||(r.to(g.teddy.group.position,{y:g.teddyHome.y+.3,duration:.4,ease:"power2.out"},p),r.to(g.teddy.group.position,{x:g.teddyHome.x,z:g.teddyHome.z,duration:.3,ease:"sine.inOut"},p+.4),r.to(g.teddy.group.position,{y:g.teddyHome.y,duration:.25,ease:"power2.inOut"},p+.7))}function f(){r==null||r.kill(),r=null,A=null,i=null;for(const d of e)u(d)}return{root:t,gifts:e,update:o,hit:l,open:c,close:h,reset:f,setHover:a}}const Od=[[64,1],[64,1],[64,2],[64,1],[64,1],[64,2],[64,1],[67,1],[60,1.5],[62,.5],[64,4],[65,1],[65,1],[65,1.5],[65,.5],[65,1],[64,1],[64,1],[64,.5],[64,.5],[64,1],[62,1],[62,1],[64,1],[62,2],[67,2],[64,1],[64,1],[64,2],[64,1],[64,1],[64,2],[64,1],[67,1],[60,1.5],[62,.5],[64,4],[65,1],[65,1],[65,1.5],[65,.5],[65,1],[64,1],[64,1],[64,.5],[67,.5],[67,1],[65,1],[62,1],[60,4]];function KM(){let n=null,t=null,e=null,A=!1,i=null,r=0,s=0;const a=new Set;async function o(){try{if(!n){const d=window.AudioContext||window.webkitAudioContext;if(!d)return!1;n=new d,t=n.createGain(),t.gain.value=0,t.connect(n.destination),e=n.createGain(),e.gain.value=.32,e.connect(n.destination)}return n.state==="suspended"&&await n.resume(),n.state==="running"}catch(d){return console.warn("Audio unavailable",d),!1}}function l(d,m,g=.6,p=.12,_=e){if(!n||n.state!=="running"||!_)return;const C=440*Math.pow(2,(d-69)/12);for(const[B,S]of[[1,1],[2,.23],[3.01,.08]]){const x=n.createOscillator(),E=n.createGain();x.type="sine",x.frequency.value=C*B,E.gain.setValueAtTime(1e-4,m),E.gain.exponentialRampToValueAtTime(Math.max(2e-4,p*S),m+.018),E.gain.exponentialRampToValueAtTime(1e-4,m+g),x.connect(E),E.connect(_),x.start(m),x.stop(m+g+.02);const M={o:x,bus:_};a.add(M),x.onended=()=>{x.disconnect(),E.disconnect(),a.delete(M)}}}function c(){if(!A||!n)return;const d=.37;for(s<n.currentTime-.5&&(s=n.currentTime+.05);s<n.currentTime+.22;){const[m,g]=Od[r%Od.length];l(m,s,Math.max(.3,g*d*.94),.16,t),r%4===0&&l(r%8===0?48:55,s,.9,.065,t),s+=g*d,r++}}async function u(){return A?(h(),!1):await o()?(A=!0,t.gain.cancelScheduledValues(n.currentTime),t.gain.setTargetAtTime(.4,n.currentTime,.12),s=n.currentTime+.05,c(),i=setInterval(c,80),!0):!1}function h(){if(A=!1,clearInterval(i),i=null,n){t.gain.cancelScheduledValues(n.currentTime),t.gain.setTargetAtTime(0,n.currentTime,.06);for(const d of a)if(d.bus===t)try{d.o.stop(n.currentTime+.12)}catch{}}}function f(d="open"){if(!n||n.state!=="running")return;const m=d==="click"?[79,84]:d==="intro"?[60,64,67,72,76,79,84]:[72,76,79,83,86,91],g=n.currentTime+.02;m.forEach((p,_)=>l(p,g+_*(d==="click"?.08:.075),.85,.18))}return{unlock:o,toggle:u,stop:h,magic:f,get playing(){return A},get available(){return(n==null?void 0:n.state)==="running"}}}const Nd="Y4gkFu1mQl8";function WM({audio:n,toast:t}){const e=document.querySelector("#music"),A=document.querySelector("#music-label"),i=document.querySelector("#youtube-panel"),r=document.querySelector("#youtube-close"),s=document.querySelector("#youtube-status");let a=null,o=!1,l=!0;function c(f){A.textContent=f?"Tắt nhạc":"Bật nhạc",e.setAttribute("aria-pressed",String(f))}function u(){if(!o){t("Đang tải nhạc...");return}i.hidden=!1,a.playVideo()}function h(){l=!1,o&&a.pauseVideo(),i.hidden=!0,c(!1)}if(window.onYouTubeIframeAPIReady=function(){a=new YT.Player("youtube-player",{width:"200",height:"200",videoId:Nd,playerVars:{autoplay:0,controls:0,loop:1,playlist:Nd,playsinline:1,rel:0,origin:window.location.origin},events:{onReady:function(f){o=!0,f.target.setVolume(50),s.textContent="Christmas Music",l&&u()},onStateChange:function(f){f.data===YT.PlayerState.PLAYING&&(l=!1,c(!0),s.textContent="Đang phát nhạc"),(f.data===YT.PlayerState.PAUSED||f.data===YT.PlayerState.ENDED)&&(c(!1),s.textContent="Đã tạm dừng")},onAutoplayBlocked:function(){s.textContent="Nhấn bật nhạc để phát",c(!1)},onError:function(f){l=!1,c(!1),s.textContent="Không thể phát nhạc",t("Không thể phát nhạc YouTube"),console.error("YouTube Error:",f.data)}}})},window.YT&&window.YT.Player)window.onYouTubeIframeAPIReady();else{const f=document.createElement("script");f.src="https://www.youtube.com/iframe_api",f.setAttribute("data-youtube-script","true"),f.onerror=function(){l=!1,s.textContent="Không tải được YouTube",t("Không tải được YouTube API")},document.head.appendChild(f)}return e.addEventListener("click",()=>{if(n.unlock(),!o){t("Đang tải nhạc...");return}a.getPlayerState()===YT.PlayerState.PLAYING?h():u()}),r.addEventListener("click",h),document.addEventListener("click",f=>{l&&o&&!e.contains(f.target)&&!i.contains(f.target)&&(n.unlock(),u())}),{stop:h}}/*!
 * html2canvas 1.4.1 <https://html2canvas.hertzen.com>
 * Copyright (c) 2022 Niklas von Hertzen <https://hertzen.com>
 * Released under MIT License
 *//*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */var Lu=function(n,t){return Lu=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(e,A){e.__proto__=A}||function(e,A){for(var i in A)Object.prototype.hasOwnProperty.call(A,i)&&(e[i]=A[i])},Lu(n,t)};function en(n,t){if(typeof t!="function"&&t!==null)throw new TypeError("Class extends value "+String(t)+" is not a constructor or null");Lu(n,t);function e(){this.constructor=n}n.prototype=t===null?Object.create(t):(e.prototype=t.prototype,new e)}var Du=function(){return Du=Object.assign||function(t){for(var e,A=1,i=arguments.length;A<i;A++){e=arguments[A];for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r])}return t},Du.apply(this,arguments)};function lA(n,t,e,A){function i(r){return r instanceof e?r:new e(function(s){s(r)})}return new(e||(e=Promise))(function(r,s){function a(c){try{l(A.next(c))}catch(u){s(u)}}function o(c){try{l(A.throw(c))}catch(u){s(u)}}function l(c){c.done?r(c.value):i(c.value).then(a,o)}l((A=A.apply(n,[])).next())})}function je(n,t){var e={label:0,sent:function(){if(r[0]&1)throw r[1];return r[1]},trys:[],ops:[]},A,i,r,s;return s={next:a(0),throw:a(1),return:a(2)},typeof Symbol=="function"&&(s[Symbol.iterator]=function(){return this}),s;function a(l){return function(c){return o([l,c])}}function o(l){if(A)throw new TypeError("Generator is already executing.");for(;e;)try{if(A=1,i&&(r=l[0]&2?i.return:l[0]?i.throw||((r=i.return)&&r.call(i),0):i.next)&&!(r=r.call(i,l[1])).done)return r;switch(i=0,r&&(l=[l[0]&2,r.value]),l[0]){case 0:case 1:r=l;break;case 4:return e.label++,{value:l[1],done:!1};case 5:e.label++,i=l[1],l=[0];continue;case 7:l=e.ops.pop(),e.trys.pop();continue;default:if(r=e.trys,!(r=r.length>0&&r[r.length-1])&&(l[0]===6||l[0]===2)){e=0;continue}if(l[0]===3&&(!r||l[1]>r[0]&&l[1]<r[3])){e.label=l[1];break}if(l[0]===6&&e.label<r[1]){e.label=r[1],r=l;break}if(r&&e.label<r[2]){e.label=r[2],e.ops.push(l);break}r[2]&&e.ops.pop(),e.trys.pop();continue}l=t.call(n,e)}catch(c){l=[6,c],i=0}finally{A=r=0}if(l[0]&5)throw l[1];return{value:l[0]?l[1]:void 0,done:!0}}}function za(n,t,e){if(arguments.length===2)for(var A=0,i=t.length,r;A<i;A++)(r||!(A in t))&&(r||(r=Array.prototype.slice.call(t,0,A)),r[A]=t[A]);return n.concat(r||t)}var Nn=function(){function n(t,e,A,i){this.left=t,this.top=e,this.width=A,this.height=i}return n.prototype.add=function(t,e,A,i){return new n(this.left+t,this.top+e,this.width+A,this.height+i)},n.fromClientRect=function(t,e){return new n(e.left+t.windowBounds.left,e.top+t.windowBounds.top,e.width,e.height)},n.fromDOMRectList=function(t,e){var A=Array.from(e).find(function(i){return i.width!==0});return A?new n(A.left+t.windowBounds.left,A.top+t.windowBounds.top,A.width,A.height):n.EMPTY},n.EMPTY=new n(0,0,0,0),n}(),il=function(n,t){return Nn.fromClientRect(n,t.getBoundingClientRect())},XM=function(n){var t=n.body,e=n.documentElement;if(!t||!e)throw new Error("Unable to get document size");var A=Math.max(Math.max(t.scrollWidth,e.scrollWidth),Math.max(t.offsetWidth,e.offsetWidth),Math.max(t.clientWidth,e.clientWidth)),i=Math.max(Math.max(t.scrollHeight,e.scrollHeight),Math.max(t.offsetHeight,e.offsetHeight),Math.max(t.clientHeight,e.clientHeight));return new Nn(0,0,A,i)},rl=function(n){for(var t=[],e=0,A=n.length;e<A;){var i=n.charCodeAt(e++);if(i>=55296&&i<=56319&&e<A){var r=n.charCodeAt(e++);(r&64512)===56320?t.push(((i&1023)<<10)+(r&1023)+65536):(t.push(i),e--)}else t.push(i)}return t},Se=function(){for(var n=[],t=0;t<arguments.length;t++)n[t]=arguments[t];if(String.fromCodePoint)return String.fromCodePoint.apply(String,n);var e=n.length;if(!e)return"";for(var A=[],i=-1,r="";++i<e;){var s=n[i];s<=65535?A.push(s):(s-=65536,A.push((s>>10)+55296,s%1024+56320)),(i+1===e||A.length>16384)&&(r+=String.fromCharCode.apply(String,A),A.length=0)}return r},Gd="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",YM=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(var Ka=0;Ka<Gd.length;Ka++)YM[Gd.charCodeAt(Ka)]=Ka;var kd="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",ys=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(var Wa=0;Wa<kd.length;Wa++)ys[kd.charCodeAt(Wa)]=Wa;var JM=function(n){var t=n.length*.75,e=n.length,A,i=0,r,s,a,o;n[n.length-1]==="="&&(t--,n[n.length-2]==="="&&t--);var l=typeof ArrayBuffer<"u"&&typeof Uint8Array<"u"&&typeof Uint8Array.prototype.slice<"u"?new ArrayBuffer(t):new Array(t),c=Array.isArray(l)?l:new Uint8Array(l);for(A=0;A<e;A+=4)r=ys[n.charCodeAt(A)],s=ys[n.charCodeAt(A+1)],a=ys[n.charCodeAt(A+2)],o=ys[n.charCodeAt(A+3)],c[i++]=r<<2|s>>4,c[i++]=(s&15)<<4|a>>2,c[i++]=(a&3)<<6|o&63;return l},ZM=function(n){for(var t=n.length,e=[],A=0;A<t;A+=2)e.push(n[A+1]<<8|n[A]);return e},qM=function(n){for(var t=n.length,e=[],A=0;A<t;A+=4)e.push(n[A+3]<<24|n[A+2]<<16|n[A+1]<<8|n[A]);return e},zi=5,Kh=11,oc=2,jM=Kh-zi,Hm=65536>>zi,$M=1<<zi,lc=$M-1,tS=1024>>zi,eS=Hm+tS,AS=eS,nS=32,iS=AS+nS,rS=65536>>Kh,sS=1<<jM,aS=sS-1,Vd=function(n,t,e){return n.slice?n.slice(t,e):new Uint16Array(Array.prototype.slice.call(n,t,e))},oS=function(n,t,e){return n.slice?n.slice(t,e):new Uint32Array(Array.prototype.slice.call(n,t,e))},lS=function(n,t){var e=JM(n),A=Array.isArray(e)?qM(e):new Uint32Array(e),i=Array.isArray(e)?ZM(e):new Uint16Array(e),r=24,s=Vd(i,r/2,A[4]/2),a=A[5]===2?Vd(i,(r+A[4])/2):oS(A,Math.ceil((r+A[4])/4));return new cS(A[0],A[1],A[2],A[3],s,a)},cS=function(){function n(t,e,A,i,r,s){this.initialValue=t,this.errorValue=e,this.highStart=A,this.highValueIndex=i,this.index=r,this.data=s}return n.prototype.get=function(t){var e;if(t>=0){if(t<55296||t>56319&&t<=65535)return e=this.index[t>>zi],e=(e<<oc)+(t&lc),this.data[e];if(t<=65535)return e=this.index[Hm+(t-55296>>zi)],e=(e<<oc)+(t&lc),this.data[e];if(t<this.highStart)return e=iS-rS+(t>>Kh),e=this.index[e],e+=t>>zi&aS,e=this.index[e],e=(e<<oc)+(t&lc),this.data[e];if(t<=1114111)return this.data[this.highValueIndex]}return this.errorValue},n}(),zd="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",uS=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(var Xa=0;Xa<zd.length;Xa++)uS[zd.charCodeAt(Xa)]=Xa;var hS="KwAAAAAAAAAACA4AUD0AADAgAAACAAAAAAAIABAAGABAAEgAUABYAGAAaABgAGgAYgBqAF8AZwBgAGgAcQB5AHUAfQCFAI0AlQCdAKIAqgCyALoAYABoAGAAaABgAGgAwgDKAGAAaADGAM4A0wDbAOEA6QDxAPkAAQEJAQ8BFwF1AH0AHAEkASwBNAE6AUIBQQFJAVEBWQFhAWgBcAF4ATAAgAGGAY4BlQGXAZ8BpwGvAbUBvQHFAc0B0wHbAeMB6wHxAfkBAQIJAvEBEQIZAiECKQIxAjgCQAJGAk4CVgJeAmQCbAJ0AnwCgQKJApECmQKgAqgCsAK4ArwCxAIwAMwC0wLbAjAA4wLrAvMC+AIAAwcDDwMwABcDHQMlAy0DNQN1AD0DQQNJA0kDSQNRA1EDVwNZA1kDdQB1AGEDdQBpA20DdQN1AHsDdQCBA4kDkQN1AHUAmQOhA3UAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AKYDrgN1AHUAtgO+A8YDzgPWAxcD3gPjA+sD8wN1AHUA+wMDBAkEdQANBBUEHQQlBCoEFwMyBDgEYABABBcDSARQBFgEYARoBDAAcAQzAXgEgASIBJAEdQCXBHUAnwSnBK4EtgS6BMIEyAR1AHUAdQB1AHUAdQCVANAEYABgAGAAYABgAGAAYABgANgEYADcBOQEYADsBPQE/AQEBQwFFAUcBSQFLAU0BWQEPAVEBUsFUwVbBWAAYgVgAGoFcgV6BYIFigWRBWAAmQWfBaYFYABgAGAAYABgAKoFYACxBbAFuQW6BcEFwQXHBcEFwQXPBdMF2wXjBeoF8gX6BQIGCgYSBhoGIgYqBjIGOgZgAD4GRgZMBmAAUwZaBmAAYABgAGAAYABgAGAAYABgAGAAYABgAGIGYABpBnAGYABgAGAAYABgAGAAYABgAGAAYAB4Bn8GhQZgAGAAYAB1AHcDFQSLBmAAYABgAJMGdQA9A3UAmwajBqsGqwaVALMGuwbDBjAAywbSBtIG1QbSBtIG0gbSBtIG0gbdBuMG6wbzBvsGAwcLBxMHAwcbByMHJwcsBywHMQcsB9IGOAdAB0gHTgfSBkgHVgfSBtIG0gbSBtIG0gbSBtIG0gbSBiwHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAdgAGAALAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAdbB2MHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsB2kH0gZwB64EdQB1AHUAdQB1AHUAdQB1AHUHfQdgAIUHjQd1AHUAlQedB2AAYAClB6sHYACzB7YHvgfGB3UAzgfWBzMB3gfmB1EB7gf1B/0HlQENAQUIDQh1ABUIHQglCBcDLQg1CD0IRQhNCEEDUwh1AHUAdQBbCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIcAh3CHoIMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwAIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIgggwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAALAcsBywHLAcsBywHLAcsBywHLAcsB4oILAcsB44I0gaWCJ4Ipgh1AHUAqgiyCHUAdQB1AHUAdQB1AHUAdQB1AHUAtwh8AXUAvwh1AMUIyQjRCNkI4AjoCHUAdQB1AO4I9gj+CAYJDgkTCS0HGwkjCYIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiAAIAAAAFAAYABgAGIAXwBgAHEAdQBFAJUAogCyAKAAYABgAEIA4ABGANMA4QDxAMEBDwE1AFwBLAE6AQEBUQF4QkhCmEKoQrhCgAHIQsAB0MLAAcABwAHAAeDC6ABoAHDCwMMAAcABwAHAAdDDGMMAAcAB6MM4wwjDWMNow3jDaABoAGgAaABoAGgAaABoAGgAaABoAGgAaABoAGgAaABoAGgAaABoAEjDqABWw6bDqABpg6gAaABoAHcDvwOPA+gAaABfA/8DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DpcPAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcAB9cPKwkyCToJMAB1AHUAdQBCCUoJTQl1AFUJXAljCWcJawkwADAAMAAwAHMJdQB2CX4JdQCECYoJjgmWCXUAngkwAGAAYABxAHUApgn3A64JtAl1ALkJdQDACTAAMAAwADAAdQB1AHUAdQB1AHUAdQB1AHUAowYNBMUIMAAwADAAMADICcsJ0wnZCRUE4QkwAOkJ8An4CTAAMAB1AAAKvwh1AAgKDwoXCh8KdQAwACcKLgp1ADYKqAmICT4KRgowADAAdQB1AE4KMAB1AFYKdQBeCnUAZQowADAAMAAwADAAMAAwADAAMAAVBHUAbQowADAAdQC5CXUKMAAwAHwBxAijBogEMgF9CoQKiASMCpQKmgqIBKIKqgquCogEDQG2Cr4KxgrLCjAAMADTCtsKCgHjCusK8Qr5CgELMAAwADAAMAB1AIsECQsRC3UANAEZCzAAMAAwADAAMAB1ACELKQswAHUANAExCzkLdQBBC0kLMABRC1kLMAAwADAAMAAwADAAdQBhCzAAMAAwAGAAYABpC3ELdwt/CzAAMACHC4sLkwubC58Lpwt1AK4Ltgt1APsDMAAwADAAMAAwADAAMAAwAL4LwwvLC9IL1wvdCzAAMADlC+kL8Qv5C/8LSQswADAAMAAwADAAMAAwADAAMAAHDDAAMAAwADAAMAAODBYMHgx1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1ACYMMAAwADAAdQB1AHUALgx1AHUAdQB1AHUAdQA2DDAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwAHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AD4MdQBGDHUAdQB1AHUAdQB1AEkMdQB1AHUAdQB1AFAMMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwAHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQBYDHUAdQB1AF8MMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUA+wMVBGcMMAAwAHwBbwx1AHcMfwyHDI8MMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAYABgAJcMMAAwADAAdQB1AJ8MlQClDDAAMACtDCwHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsB7UMLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AA0EMAC9DDAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAsBywHLAcsBywHLAcsBywHLQcwAMEMyAwsBywHLAcsBywHLAcsBywHLAcsBywHzAwwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwAHUAdQB1ANQM2QzhDDAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMABgAGAAYABgAGAAYABgAOkMYADxDGAA+AwADQYNYABhCWAAYAAODTAAMAAwADAAFg1gAGAAHg37AzAAMAAwADAAYABgACYNYAAsDTQNPA1gAEMNPg1LDWAAYABgAGAAYABgAGAAYABgAGAAUg1aDYsGVglhDV0NcQBnDW0NdQ15DWAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAlQCBDZUAiA2PDZcNMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAnw2nDTAAMAAwADAAMAAwAHUArw23DTAAMAAwADAAMAAwADAAMAAwADAAMAB1AL8NMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAB1AHUAdQB1AHUAdQDHDTAAYABgAM8NMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAA1w11ANwNMAAwAD0B5A0wADAAMAAwADAAMADsDfQN/A0EDgwOFA4wABsOMAAwADAAMAAwADAAMAAwANIG0gbSBtIG0gbSBtIG0gYjDigOwQUuDsEFMw7SBjoO0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIGQg5KDlIOVg7SBtIGXg5lDm0OdQ7SBtIGfQ6EDooOjQ6UDtIGmg6hDtIG0gaoDqwO0ga0DrwO0gZgAGAAYADEDmAAYAAkBtIGzA5gANIOYADaDokO0gbSBt8O5w7SBu8O0gb1DvwO0gZgAGAAxA7SBtIG0gbSBtIGYABgAGAAYAAED2AAsAUMD9IG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIGFA8sBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAccD9IGLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHJA8sBywHLAcsBywHLAccDywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywPLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAc0D9IG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIGLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAccD9IG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIGFA8sBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHPA/SBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gYUD0QPlQCVAJUAMAAwADAAMACVAJUAlQCVAJUAlQCVAEwPMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAA//8EAAQABAAEAAQABAAEAAQABAANAAMAAQABAAIABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQACgATABcAHgAbABoAHgAXABYAEgAeABsAGAAPABgAHABLAEsASwBLAEsASwBLAEsASwBLABgAGAAeAB4AHgATAB4AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQABYAGwASAB4AHgAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAWAA0AEQAeAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAAQABAAEAAQABAAFAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAJABYAGgAbABsAGwAeAB0AHQAeAE8AFwAeAA0AHgAeABoAGwBPAE8ADgBQAB0AHQAdAE8ATwAXAE8ATwBPABYAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAFAAUABQAFAAUABQAFAAUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAeAB4AHgAeAFAATwBAAE8ATwBPAEAATwBQAFAATwBQAB4AHgAeAB4AHgAeAB0AHQAdAB0AHgAdAB4ADgBQAFAAUABQAFAAHgAeAB4AHgAeAB4AHgBQAB4AUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAJAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAkACQAJAAkACQAJAAkABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAeAB4AHgAeAFAAHgAeAB4AKwArAFAAUABQAFAAGABQACsAKwArACsAHgAeAFAAHgBQAFAAUAArAFAAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQABAAEAAQABAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAUAAeAB4AHgAeAB4AHgBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAYAA0AKwArAB4AHgAbACsABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQADQAEAB4ABAAEAB4ABAAEABMABAArACsAKwArACsAKwArACsAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAKwArACsAKwBWAFYAVgBWAB4AHgArACsAKwArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AGgAaABoAGAAYAB4AHgAEAAQABAAEAAQABAAEAAQABAAEAAQAEwAEACsAEwATAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABABLAEsASwBLAEsASwBLAEsASwBLABoAGQAZAB4AUABQAAQAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQABMAUAAEAAQABAAEAAQABAAEAB4AHgAEAAQABAAEAAQABABQAFAABAAEAB4ABAAEAAQABABQAFAASwBLAEsASwBLAEsASwBLAEsASwBQAFAAUAAeAB4AUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwAeAFAABABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAFAAKwArACsAKwArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQAUABQAB4AHgAYABMAUAArACsABAAbABsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAFAABAAEAAQABAAEAFAABAAEAAQAUAAEAAQABAAEAAQAKwArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAArACsAHgArAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArACsAKwArACsAKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAB4ABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAUAAEAAQABAAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQAFAABAAEAA0ADQBLAEsASwBLAEsASwBLAEsASwBLAB4AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAArAFAAUABQAFAAUABQAFAAUAArACsAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUAArACsAKwBQAFAAUABQACsAKwAEAFAABAAEAAQABAAEAAQABAArACsABAAEACsAKwAEAAQABABQACsAKwArACsAKwArACsAKwAEACsAKwArACsAUABQACsAUABQAFAABAAEACsAKwBLAEsASwBLAEsASwBLAEsASwBLAFAAUAAaABoAUABQAFAAUABQAEwAHgAbAFAAHgAEACsAKwAEAAQABAArAFAAUABQAFAAUABQACsAKwArACsAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQACsAUABQACsAUABQACsAKwAEACsABAAEAAQABAAEACsAKwArACsABAAEACsAKwAEAAQABAArACsAKwAEACsAKwArACsAKwArACsAUABQAFAAUAArAFAAKwArACsAKwArACsAKwBLAEsASwBLAEsASwBLAEsASwBLAAQABABQAFAAUAAEAB4AKwArACsAKwArACsAKwArACsAKwAEAAQABAArAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQACsAUABQAFAAUABQACsAKwAEAFAABAAEAAQABAAEAAQABAAEACsABAAEAAQAKwAEAAQABAArACsAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAABAAEACsAKwBLAEsASwBLAEsASwBLAEsASwBLAB4AGwArACsAKwArACsAKwArAFAABAAEAAQABAAEAAQAKwAEAAQABAArAFAAUABQAFAAUABQAFAAUAArACsAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAArACsABAAEACsAKwAEAAQABAArACsAKwArACsAKwArAAQABAAEACsAKwArACsAUABQACsAUABQAFAABAAEACsAKwBLAEsASwBLAEsASwBLAEsASwBLAB4AUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArAAQAUAArAFAAUABQAFAAUABQACsAKwArAFAAUABQACsAUABQAFAAUAArACsAKwBQAFAAKwBQACsAUABQACsAKwArAFAAUAArACsAKwBQAFAAUAArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArAAQABAAEAAQABAArACsAKwAEAAQABAArAAQABAAEAAQAKwArAFAAKwArACsAKwArACsABAArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAUABQAFAAHgAeAB4AHgAeAB4AGwAeACsAKwArACsAKwAEAAQABAAEAAQAUABQAFAAUABQAFAAUABQACsAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAUAAEAAQABAAEAAQABAAEACsABAAEAAQAKwAEAAQABAAEACsAKwArACsAKwArACsABAAEACsAUABQAFAAKwArACsAKwArAFAAUAAEAAQAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAKwAOAFAAUABQAFAAUABQAFAAHgBQAAQABAAEAA4AUABQAFAAUABQAFAAUABQACsAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAKwArAAQAUAAEAAQABAAEAAQABAAEACsABAAEAAQAKwAEAAQABAAEACsAKwArACsAKwArACsABAAEACsAKwArACsAKwArACsAUAArAFAAUAAEAAQAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwBQAFAAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAFAABAAEAAQABAAEAAQABAArAAQABAAEACsABAAEAAQABABQAB4AKwArACsAKwBQAFAAUAAEAFAAUABQAFAAUABQAFAAUABQAFAABAAEACsAKwBLAEsASwBLAEsASwBLAEsASwBLAFAAUABQAFAAUABQAFAAUABQABoAUABQAFAAUABQAFAAKwAEAAQABAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQACsAUAArACsAUABQAFAAUABQAFAAUAArACsAKwAEACsAKwArACsABAAEAAQABAAEAAQAKwAEACsABAAEAAQABAAEAAQABAAEACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArAAQABAAeACsAKwArACsAKwArACsAKwArACsAKwArAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXAAqAFwAXAAqACoAKgAqACoAKgAqACsAKwArACsAGwBcAFwAXABcAFwAXABcACoAKgAqACoAKgAqACoAKgAeAEsASwBLAEsASwBLAEsASwBLAEsADQANACsAKwArACsAKwBcAFwAKwBcACsAXABcAFwAXABcACsAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACsAXAArAFwAXABcAFwAXABcAFwAXABcAFwAKgBcAFwAKgAqACoAKgAqACoAKgAqACoAXAArACsAXABcAFwAXABcACsAXAArACoAKgAqACoAKgAqACsAKwBLAEsASwBLAEsASwBLAEsASwBLACsAKwBcAFwAXABcAFAADgAOAA4ADgAeAA4ADgAJAA4ADgANAAkAEwATABMAEwATAAkAHgATAB4AHgAeAAQABAAeAB4AHgAeAB4AHgBLAEsASwBLAEsASwBLAEsASwBLAFAAUABQAFAAUABQAFAAUABQAFAADQAEAB4ABAAeAAQAFgARABYAEQAEAAQAUABQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQADQAEAAQABAAEAAQADQAEAAQAUABQAFAAUABQAAQABAAEAAQABAAEAAQABAAEAAQABAArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAArAA0ADQAeAB4AHgAeAB4AHgAEAB4AHgAeAB4AHgAeACsAHgAeAA4ADgANAA4AHgAeAB4AHgAeAAkACQArACsAKwArACsAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgBcAEsASwBLAEsASwBLAEsASwBLAEsADQANAB4AHgAeAB4AXABcAFwAXABcAFwAKgAqACoAKgBcAFwAXABcACoAKgAqAFwAKgAqACoAXABcACoAKgAqACoAKgAqACoAXABcAFwAKgAqACoAKgBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACoAKgAqACoAKgAqACoAKgAqACoAKgAqAFwAKgBLAEsASwBLAEsASwBLAEsASwBLACoAKgAqACoAKgAqAFAAUABQAFAAUABQACsAUAArACsAKwArACsAUAArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgBQAFAAUABQAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAUAArACsAUABQAFAAUABQAFAAUAArAFAAKwBQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAKwArAFAAUABQAFAAUABQAFAAKwBQACsAUABQAFAAUAArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsABAAEAAQAHgANAB4AHgAeAB4AHgAeAB4AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUAArACsADQBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAANAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAWABEAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAA0ADQANAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAAQABAAEACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAANAA0AKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUAArAAQABAArACsAKwArACsAKwArACsAKwArACsAKwBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqAA0ADQAVAFwADQAeAA0AGwBcACoAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwAeAB4AEwATAA0ADQAOAB4AEwATAB4ABAAEAAQACQArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUAAEAAQAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQAUAArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAArACsAKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArACsAHgArACsAKwATABMASwBLAEsASwBLAEsASwBLAEsASwBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXAArACsAXABcAFwAXABcACsAKwArACsAKwArACsAKwArACsAKwBcAFwAXABcAFwAXABcAFwAXABcAFwAXAArACsAKwArAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAXAArACsAKwAqACoAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAArACsAHgAeAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACoAKgAqACoAKgAqACoAKgAqACoAKwAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKwArAAQASwBLAEsASwBLAEsASwBLAEsASwArACsAKwArACsAKwBLAEsASwBLAEsASwBLAEsASwBLACsAKwArACsAKwArACoAKgAqACoAKgAqACoAXAAqACoAKgAqACoAKgArACsABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsABAAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABABQAFAAUABQAFAAUABQACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwANAA0AHgANAA0ADQANAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQABAAEAAQABAAEAAQAHgAeAB4AHgAeAB4AHgAeAB4AKwArACsABAAEAAQAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABABQAFAASwBLAEsASwBLAEsASwBLAEsASwBQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwAeAB4AHgAeAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArAA0ADQANAA0ADQBLAEsASwBLAEsASwBLAEsASwBLACsAKwArAFAAUABQAEsASwBLAEsASwBLAEsASwBLAEsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAA0ADQBQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUAAeAB4AHgAeAB4AHgAeAB4AKwArACsAKwArACsAKwArAAQABAAEAB4ABAAEAAQABAAEAAQABAAEAAQABAAEAAQABABQAFAAUABQAAQAUABQAFAAUABQAFAABABQAFAABAAEAAQAUAArACsAKwArACsABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsABAAEAAQABAAEAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwArAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAKwBQACsAUAArAFAAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACsAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArAB4AHgAeAB4AHgAeAB4AHgBQAB4AHgAeAFAAUABQACsAHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAUABQACsAKwAeAB4AHgAeAB4AHgArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwArAFAAUABQACsAHgAeAB4AHgAeAB4AHgAOAB4AKwANAA0ADQANAA0ADQANAAkADQANAA0ACAAEAAsABAAEAA0ACQANAA0ADAAdAB0AHgAXABcAFgAXABcAFwAWABcAHQAdAB4AHgAUABQAFAANAAEAAQAEAAQABAAEAAQACQAaABoAGgAaABoAGgAaABoAHgAXABcAHQAVABUAHgAeAB4AHgAeAB4AGAAWABEAFQAVABUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ADQAeAA0ADQANAA0AHgANAA0ADQAHAB4AHgAeAB4AKwAEAAQABAAEAAQABAAEAAQABAAEAFAAUAArACsATwBQAFAAUABQAFAAHgAeAB4AFgARAE8AUABPAE8ATwBPAFAAUABQAFAAUAAeAB4AHgAWABEAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArABsAGwAbABsAGwAbABsAGgAbABsAGwAbABsAGwAbABsAGwAbABsAGwAbABsAGgAbABsAGwAbABoAGwAbABoAGwAbABsAGwAbABsAGwAbABsAGwAbABsAGwAbABsAGwAbAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAHgAeAFAAGgAeAB0AHgBQAB4AGgAeAB4AHgAeAB4AHgAeAB4AHgBPAB4AUAAbAB4AHgBQAFAAUABQAFAAHgAeAB4AHQAdAB4AUAAeAFAAHgBQAB4AUABPAFAAUAAeAB4AHgAeAB4AHgAeAFAAUABQAFAAUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAFAAHgBQAFAAUABQAE8ATwBQAFAAUABQAFAATwBQAFAATwBQAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAFAAUABQAFAATwBPAE8ATwBPAE8ATwBPAE8ATwBQAFAAUABQAFAAUABQAFAAUAAeAB4AUABQAFAAUABPAB4AHgArACsAKwArAB0AHQAdAB0AHQAdAB0AHQAdAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHgAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB4AHQAdAB4AHgAeAB0AHQAeAB4AHQAeAB4AHgAdAB4AHQAbABsAHgAdAB4AHgAeAB4AHQAeAB4AHQAdAB0AHQAeAB4AHQAeAB0AHgAdAB0AHQAdAB0AHQAeAB0AHgAeAB4AHgAeAB0AHQAdAB0AHgAeAB4AHgAdAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB4AHgAeAB0AHgAeAB4AHgAeAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB0AHgAeAB0AHQAdAB0AHgAeAB0AHQAeAB4AHQAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHQAeAB4AHQAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHQAeAB4AHgAdAB4AHgAeAB4AHgAeAB4AHQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AFAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeABYAEQAWABEAHgAeAB4AHgAeAB4AHQAeAB4AHgAeAB4AHgAeACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAWABEAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAFAAHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHgAeAB4AHgAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAeAB4AHQAdAB0AHQAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHQAeAB0AHQAdAB0AHQAdAB0AHgAeAB4AHgAeAB4AHgAeAB0AHQAeAB4AHQAdAB4AHgAeAB4AHQAdAB4AHgAeAB4AHQAdAB0AHgAeAB0AHgAeAB0AHQAdAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB0AHQAdAB4AHgAeAB4AHgAeAB4AHgAeAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAlAB4AHQAdAB4AHgAdAB4AHgAeAB4AHQAdAB4AHgAeAB4AJQAlAB0AHQAlAB4AJQAlACUAIAAlACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAeAB4AHgAeAB0AHgAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB0AHgAdAB0AHQAeAB0AJQAdAB0AHgAdAB0AHgAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHQAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAlACUAJQAlACUAJQAlACUAJQAdAB0AHQAdACUAHgAlACUAJQAdACUAJQAdAB0AHQAlACUAHQAdACUAHQAdACUAJQAlAB4AHQAeAB4AHgAeAB0AHQAlAB0AHQAdAB0AHQAdACUAJQAlACUAJQAdACUAJQAgACUAHQAdACUAJQAlACUAJQAlACUAJQAeAB4AHgAlACUAIAAgACAAIAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHgAeAB4AFwAXABcAFwAXABcAHgATABMAJQAeAB4AHgAWABEAFgARABYAEQAWABEAFgARABYAEQAWABEATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeABYAEQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAWABEAFgARABYAEQAWABEAFgARAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AFgARABYAEQAWABEAFgARABYAEQAWABEAFgARABYAEQAWABEAFgARABYAEQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAWABEAFgARAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AFgARAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB0AHQAdAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AUABQAFAAUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAEAAQABAAeAB4AKwArACsAKwArABMADQANAA0AUAATAA0AUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAUAANACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXAA0ADQANAA0ADQANAA0ADQAeAA0AFgANAB4AHgAXABcAHgAeABcAFwAWABEAFgARABYAEQAWABEADQANAA0ADQATAFAADQANAB4ADQANAB4AHgAeAB4AHgAMAAwADQANAA0AHgANAA0AFgANAA0ADQANAA0ADQANAA0AHgANAB4ADQANAB4AHgAeACsAKwArACsAKwArACsAKwArACsAKwArACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAKwArACsAKwArACsAKwArACsAKwArACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAlACUAJQAlACUAJQAlACUAJQAlACUAJQArACsAKwArAA0AEQARACUAJQBHAFcAVwAWABEAFgARABYAEQAWABEAFgARACUAJQAWABEAFgARABYAEQAWABEAFQAWABEAEQAlAFcAVwBXAFcAVwBXAFcAVwBXAAQABAAEAAQABAAEACUAVwBXAFcAVwA2ACUAJQBXAFcAVwBHAEcAJQAlACUAKwBRAFcAUQBXAFEAVwBRAFcAUQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFEAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBRAFcAUQBXAFEAVwBXAFcAVwBXAFcAUQBXAFcAVwBXAFcAVwBRAFEAKwArAAQABAAVABUARwBHAFcAFQBRAFcAUQBXAFEAVwBRAFcAUQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFEAVwBRAFcAUQBXAFcAVwBXAFcAVwBRAFcAVwBXAFcAVwBXAFEAUQBXAFcAVwBXABUAUQBHAEcAVwArACsAKwArACsAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAKwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAKwAlACUAVwBXAFcAVwAlACUAJQAlACUAJQAlACUAJQAlACsAKwArACsAKwArACsAKwArACsAKwArAFEAUQBRAFEAUQBRAFEAUQBRAFEAUQBRAFEAUQBRAFEAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQArAFcAVwBXAFcAVwBXAFcAVwBXAFcAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQBPAE8ATwBPAE8ATwBPAE8AJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACUAJQAlAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAEcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAKwArACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAADQATAA0AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABLAEsASwBLAEsASwBLAEsASwBLAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAFAABAAEAAQABAAeAAQABAAEAAQABAAEAAQABAAEAAQAHgBQAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AUABQAAQABABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAeAA0ADQANAA0ADQArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAB4AHgAeAB4AHgAeAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAHgAeAB4AHgAeAB4AHgAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAeAB4AUABQAFAAUABQAFAAUABQAFAAUABQAAQAUABQAFAABABQAFAAUABQAAQAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAAeAB4AHgAeAAQAKwArACsAUABQAFAAUABQAFAAHgAeABoAHgArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAADgAOABMAEwArACsAKwArACsAKwArACsABAAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwANAA0ASwBLAEsASwBLAEsASwBLAEsASwArACsAKwArACsAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABABQAFAAUABQAFAAUAAeAB4AHgBQAA4AUABQAAQAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAA0ADQBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArACsAKwArACsAKwArACsAKwArAB4AWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYACsAKwArAAQAHgAeAB4AHgAeAB4ADQANAA0AHgAeAB4AHgArAFAASwBLAEsASwBLAEsASwBLAEsASwArACsAKwArAB4AHgBcAFwAXABcAFwAKgBcAFwAXABcAFwAXABcAFwAXABcAEsASwBLAEsASwBLAEsASwBLAEsAXABcAFwAXABcACsAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwArAFAAUABQAAQAUABQAFAAUABQAFAAUABQAAQABAArACsASwBLAEsASwBLAEsASwBLAEsASwArACsAHgANAA0ADQBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAKgAqACoAXAAqACoAKgBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXAAqAFwAKgAqACoAXABcACoAKgBcAFwAXABcAFwAKgAqAFwAKgBcACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFwAXABcACoAKgBQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAA0ADQBQAFAAUAAEAAQAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUAArACsAUABQAFAAUABQAFAAKwArAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQADQAEAAQAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAVABVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBUAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVACsAKwArACsAKwArACsAKwArACsAKwArAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAKwArACsAKwBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAKwArACsAKwAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACUAJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAJQAlACUAJQAlACUAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAKwArACsAKwArAFYABABWAFYAVgBWAFYAVgBWAFYAVgBWAB4AVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgArAFYAVgBWAFYAVgArAFYAKwBWAFYAKwBWAFYAKwBWAFYAVgBWAFYAVgBWAFYAVgBWAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAEQAWAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUAAaAB4AKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAGAARABEAGAAYABMAEwAWABEAFAArACsAKwArACsAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACUAJQAlACUAJQAWABEAFgARABYAEQAWABEAFgARABYAEQAlACUAFgARACUAJQAlACUAJQAlACUAEQAlABEAKwAVABUAEwATACUAFgARABYAEQAWABEAJQAlACUAJQAlACUAJQAlACsAJQAbABoAJQArACsAKwArAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAAcAKwATACUAJQAbABoAJQAlABYAEQAlACUAEQAlABEAJQBXAFcAVwBXAFcAVwBXAFcAVwBXABUAFQAlACUAJQATACUAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXABYAJQARACUAJQAlAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwAWACUAEQAlABYAEQARABYAEQARABUAVwBRAFEAUQBRAFEAUQBRAFEAUQBRAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAEcARwArACsAVwBXAFcAVwBXAFcAKwArAFcAVwBXAFcAVwBXACsAKwBXAFcAVwBXAFcAVwArACsAVwBXAFcAKwArACsAGgAbACUAJQAlABsAGwArAB4AHgAeAB4AHgAeAB4AKwArACsAKwArACsAKwArACsAKwAEAAQABAAQAB0AKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsADQANAA0AKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArAB4AHgAeAB4AHgAeAB4AHgAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAHgAeAB4AKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAAQAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAA0AUABQAFAAUAArACsAKwArAFAAUABQAFAAUABQAFAAUAANAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwAeACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAKwArAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUAArACsAKwBQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwANAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAeAB4AUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUAArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArAA0AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAUABQAFAAUABQAAQABAAEACsABAAEACsAKwArACsAKwAEAAQABAAEAFAAUABQAFAAKwBQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAAQABAAEACsAKwArACsABABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAA0ADQANAA0ADQANAA0ADQAeACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAeAFAAUABQAFAAUABQAFAAUAAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAArACsAKwArAFAAUABQAFAAUAANAA0ADQANAA0ADQAUACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsADQANAA0ADQANAA0ADQBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAB4AHgAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAAQABAAEAAQAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUAArAAQABAANACsAKwBQAFAAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAAQABAAEAAQABAAEAAQABAAEAAQABABQAFAAUABQAB4AHgAeAB4AHgArACsAKwArACsAKwAEAAQABAAEAAQABAAEAA0ADQAeAB4AHgAeAB4AKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsABABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAAEAAQABAAEAAQABAAeAB4AHgANAA0ADQANACsAKwArACsAKwArACsAKwArACsAKwAeACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArACsAKwBLAEsASwBLAEsASwBLAEsASwBLACsAKwArACsAKwArAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsASwBLAEsASwBLAEsASwBLAEsASwANAA0ADQANAFAABAAEAFAAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAeAA4AUAArACsAKwArACsAKwArACsAKwAEAFAAUABQAFAADQANAB4ADQAEAAQABAAEAB4ABAAEAEsASwBLAEsASwBLAEsASwBLAEsAUAAOAFAADQANAA0AKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAANAA0AHgANAA0AHgAEACsAUABQAFAAUABQAFAAUAArAFAAKwBQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAA0AKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsABAAEAAQABAArAFAAUABQAFAAUABQAFAAUAArACsAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQACsAUABQAFAAUABQACsABAAEAFAABAAEAAQABAAEAAQABAArACsABAAEACsAKwAEAAQABAArACsAUAArACsAKwArACsAKwAEACsAKwArACsAKwBQAFAAUABQAFAABAAEACsAKwAEAAQABAAEAAQABAAEACsAKwArAAQABAAEAAQABAArACsAKwArACsAKwArACsAKwArACsABAAEAAQABAAEAAQABABQAFAAUABQAA0ADQANAA0AHgBLAEsASwBLAEsASwBLAEsASwBLAA0ADQArAB4ABABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAAQABAAEAFAAUAAeAFAAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAArACsABAAEAAQABAAEAAQABAAEAAQADgANAA0AEwATAB4AHgAeAA0ADQANAA0ADQANAA0ADQANAA0ADQANAA0ADQANAFAAUABQAFAABAAEACsAKwAEAA0ADQAeAFAAKwArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAFAAKwArACsAKwArACsAKwBLAEsASwBLAEsASwBLAEsASwBLACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAKwArACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwBcAFwADQANAA0AKgBQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAeACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwBQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAKwArAFAAKwArAFAAUABQAFAAUABQAFAAUAArAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQAKwAEAAQAKwArAAQABAAEAAQAUAAEAFAABAAEAA0ADQANACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAArACsABAAEAAQABAAEAAQABABQAA4AUAAEACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAABAAEAAQABAAEAAQABAAEAAQABABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAFAABAAEAAQABAAOAB4ADQANAA0ADQAOAB4ABAArACsAKwArACsAKwArACsAUAAEAAQABAAEAAQABAAEAAQABAAEAAQAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAA0ADQANAFAADgAOAA4ADQANACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEACsABAAEAAQABAAEAAQABAAEAFAADQANAA0ADQANACsAKwArACsAKwArACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwAOABMAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQACsAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAArACsAKwAEACsABAAEACsABAAEAAQABAAEAAQABABQAAQAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAKwBQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQAKwAEAAQAKwAEAAQABAAEAAQAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAaABoAGgAaAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwArACsAKwArAA0AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsADQANAA0ADQANACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAASABIAEgAQwBDAEMAUABQAFAAUABDAFAAUABQAEgAQwBIAEMAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAASABDAEMAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwAJAAkACQAJAAkACQAJABYAEQArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABIAEMAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwANAA0AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAAQABAAEAAQABAANACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAA0ADQANAB4AHgAeAB4AHgAeAFAAUABQAFAADQAeACsAKwArACsAKwArACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwArAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAANAA0AHgAeACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwAEAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArACsAKwArACsAKwAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAARwBHABUARwAJACsAKwArACsAKwArACsAKwArACsAKwAEAAQAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACsAKwArACsAKwArACsAKwBXAFcAVwBXAFcAVwBXAFcAVwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUQBRAFEAKwArACsAKwArACsAKwArACsAKwArACsAKwBRAFEAUQBRACsAKwArACsAKwArACsAKwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUAArACsAHgAEAAQADQAEAAQABAAEACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwArAB4AHgAeAB4AHgAeAB4AKwArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAAQABAAEAAQABAAeAB4AHgAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAB4AHgAEAAQABAAEAAQABAAEAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQABAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQAHgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwBQAFAAKwArAFAAKwArAFAAUAArACsAUABQAFAAUAArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACsAUAArAFAAUABQAFAAUABQAFAAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwBQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAHgAeAFAAUABQAFAAUAArAFAAKwArACsAUABQAFAAUABQAFAAUAArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAeACsAKwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAeAB4AHgAeAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAeAB4AHgAeAB4AHgAeAB4ABAAeAB4AHgAeAB4AHgAeAB4AHgAeAAQAHgAeAA0ADQANAA0AHgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAAQABAAEAAQAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAAQABAAEAAQABAAEAAQAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArAAQABAAEAAQABAAEAAQAKwAEAAQAKwAEAAQABAAEAAQAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwAEAAQABAAEAAQABAAEAFAAUABQAFAAUABQAFAAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwBQAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArABsAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwArAB4AHgAeAB4ABAAEAAQABAAEAAQABABQACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwArACsAKwArABYAFgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAGgBQAFAAUAAaAFAAUABQAFAAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAKwBQACsAKwBQACsAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAKwBQACsAUAArACsAKwArACsAKwBQACsAKwArACsAUAArAFAAKwBQACsAUABQAFAAKwBQAFAAKwBQACsAKwBQACsAUAArAFAAKwBQACsAUAArAFAAUAArAFAAKwArAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQAFAAUAArAFAAUABQAFAAKwBQACsAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAUABQAFAAKwBQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8AJQAlACUAHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHgAeAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB4AHgAeACUAJQAlAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQApACkAKQApACkAKQApACkAKQApACkAKQApACkAKQApACkAKQApACkAKQApACkAKQApACkAJQAlACUAJQAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAeAB4AJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlAB4AHgAlACUAJQAlACUAHgAlACUAJQAlACUAIAAgACAAJQAlACAAJQAlACAAIAAgACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACEAIQAhACEAIQAlACUAIAAgACUAJQAgACAAIAAgACAAIAAgACAAIAAgACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAJQAlACUAIAAlACUAJQAlACAAIAAgACUAIAAgACAAJQAlACUAJQAlACUAJQAgACUAIAAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAHgAlAB4AJQAeACUAJQAlACUAJQAgACUAJQAlACUAHgAlAB4AHgAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlAB4AHgAeAB4AHgAeAB4AJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAIAAlACUAJQAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAJQAlACUAJQAgACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAHgAeAB4AHgAeAB4AHgAeACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAeAB4AHgAeAB4AHgAlACUAJQAlACUAJQAlACAAIAAgACUAJQAlACAAIAAgACAAIAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeABcAFwAXABUAFQAVAB4AHgAeAB4AJQAlACUAIAAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAIAAgACUAJQAlACUAJQAlACUAJQAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AJQAlACUAJQAlACUAJQAlACUAJQAlACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACUAJQAlACUAJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeACUAJQAlACUAJQAlAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAlACUAJQAlACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAgACUAJQAgACUAJQAlACUAJQAlACUAJQAgACAAIAAgACAAIAAgACAAJQAlACUAJQAlACUAIAAlACUAJQAlACUAJQAlACUAJQAgACAAIAAgACAAIAAgACAAIAAgACUAJQAgACAAIAAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAgACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAIAAlACAAIAAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAgACAAIAAlACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAJQAlAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAKwArAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACUAJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwAlACUAJQAlACUAJQAlACUAJQAlACUAVwBXACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAKwAEACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAA==",Kd=50,fS=1,Om=2,Nm=3,dS=4,pS=5,Wd=7,Gm=8,Xd=9,ai=10,Pu=11,Yd=12,Hu=13,gS=14,Es=15,Ou=16,Ya=17,ps=18,mS=19,Jd=20,Nu=21,gs=22,cc=23,Br=24,MA=25,Ms=26,Ss=27,_r=28,BS=29,Di=30,_S=31,Ja=32,Za=33,Gu=34,ku=35,Vu=36,ra=37,zu=38,xo=39,yo=40,uc=41,km=42,vS=43,wS=[9001,65288],Vm="!",Yt="×",qa="÷",Ku=lS(hS),xn=[Di,Vu],Wu=[fS,Om,Nm,pS],zm=[ai,Gm],Zd=[Ss,Ms],CS=Wu.concat(zm),qd=[zu,xo,yo,Gu,ku],xS=[Es,Hu],yS=function(n,t){t===void 0&&(t="strict");var e=[],A=[],i=[];return n.forEach(function(r,s){var a=Ku.get(r);if(a>Kd?(i.push(!0),a-=Kd):i.push(!1),["normal","auto","loose"].indexOf(t)!==-1&&[8208,8211,12316,12448].indexOf(r)!==-1)return A.push(s),e.push(Ou);if(a===dS||a===Pu){if(s===0)return A.push(s),e.push(Di);var o=e[s-1];return CS.indexOf(o)===-1?(A.push(A[s-1]),e.push(o)):(A.push(s),e.push(Di))}if(A.push(s),a===_S)return e.push(t==="strict"?Nu:ra);if(a===km||a===BS)return e.push(Di);if(a===vS)return r>=131072&&r<=196605||r>=196608&&r<=262141?e.push(ra):e.push(Di);e.push(a)}),[A,e,i]},hc=function(n,t,e,A){var i=A[e];if(Array.isArray(n)?n.indexOf(i)!==-1:n===i)for(var r=e;r<=A.length;){r++;var s=A[r];if(s===t)return!0;if(s!==ai)break}if(i===ai)for(var r=e;r>0;){r--;var a=A[r];if(Array.isArray(n)?n.indexOf(a)!==-1:n===a)for(var o=e;o<=A.length;){o++;var s=A[o];if(s===t)return!0;if(s!==ai)break}if(a!==ai)break}return!1},jd=function(n,t){for(var e=n;e>=0;){var A=t[e];if(A===ai)e--;else return A}return 0},ES=function(n,t,e,A,i){if(e[A]===0)return Yt;var r=A-1;if(Array.isArray(i)&&i[r]===!0)return Yt;var s=r-1,a=r+1,o=t[r],l=s>=0?t[s]:0,c=t[a];if(o===Om&&c===Nm)return Yt;if(Wu.indexOf(o)!==-1)return Vm;if(Wu.indexOf(c)!==-1||zm.indexOf(c)!==-1)return Yt;if(jd(r,t)===Gm)return qa;if(Ku.get(n[r])===Pu||(o===Ja||o===Za)&&Ku.get(n[a])===Pu||o===Wd||c===Wd||o===Xd||[ai,Hu,Es].indexOf(o)===-1&&c===Xd||[Ya,ps,mS,Br,_r].indexOf(c)!==-1||jd(r,t)===gs||hc(cc,gs,r,t)||hc([Ya,ps],Nu,r,t)||hc(Yd,Yd,r,t))return Yt;if(o===ai)return qa;if(o===cc||c===cc)return Yt;if(c===Ou||o===Ou)return qa;if([Hu,Es,Nu].indexOf(c)!==-1||o===gS||l===Vu&&xS.indexOf(o)!==-1||o===_r&&c===Vu||c===Jd||xn.indexOf(c)!==-1&&o===MA||xn.indexOf(o)!==-1&&c===MA||o===Ss&&[ra,Ja,Za].indexOf(c)!==-1||[ra,Ja,Za].indexOf(o)!==-1&&c===Ms||xn.indexOf(o)!==-1&&Zd.indexOf(c)!==-1||Zd.indexOf(o)!==-1&&xn.indexOf(c)!==-1||[Ss,Ms].indexOf(o)!==-1&&(c===MA||[gs,Es].indexOf(c)!==-1&&t[a+1]===MA)||[gs,Es].indexOf(o)!==-1&&c===MA||o===MA&&[MA,_r,Br].indexOf(c)!==-1)return Yt;if([MA,_r,Br,Ya,ps].indexOf(c)!==-1)for(var u=r;u>=0;){var h=t[u];if(h===MA)return Yt;if([_r,Br].indexOf(h)!==-1)u--;else break}if([Ss,Ms].indexOf(c)!==-1)for(var u=[Ya,ps].indexOf(o)!==-1?s:r;u>=0;){var h=t[u];if(h===MA)return Yt;if([_r,Br].indexOf(h)!==-1)u--;else break}if(zu===o&&[zu,xo,Gu,ku].indexOf(c)!==-1||[xo,Gu].indexOf(o)!==-1&&[xo,yo].indexOf(c)!==-1||[yo,ku].indexOf(o)!==-1&&c===yo||qd.indexOf(o)!==-1&&[Jd,Ms].indexOf(c)!==-1||qd.indexOf(c)!==-1&&o===Ss||xn.indexOf(o)!==-1&&xn.indexOf(c)!==-1||o===Br&&xn.indexOf(c)!==-1||xn.concat(MA).indexOf(o)!==-1&&c===gs&&wS.indexOf(n[a])===-1||xn.concat(MA).indexOf(c)!==-1&&o===ps)return Yt;if(o===uc&&c===uc){for(var f=e[r],d=1;f>0&&(f--,t[f]===uc);)d++;if(d%2!==0)return Yt}return o===Ja&&c===Za?Yt:qa},MS=function(n,t){t||(t={lineBreak:"normal",wordBreak:"normal"});var e=yS(n,t.lineBreak),A=e[0],i=e[1],r=e[2];(t.wordBreak==="break-all"||t.wordBreak==="break-word")&&(i=i.map(function(a){return[MA,Di,km].indexOf(a)!==-1?ra:a}));var s=t.wordBreak==="keep-all"?r.map(function(a,o){return a&&n[o]>=19968&&n[o]<=40959}):void 0;return[A,i,s]},SS=function(){function n(t,e,A,i){this.codePoints=t,this.required=e===Vm,this.start=A,this.end=i}return n.prototype.slice=function(){return Se.apply(void 0,this.codePoints.slice(this.start,this.end))},n}(),US=function(n,t){var e=rl(n),A=MS(e,t),i=A[0],r=A[1],s=A[2],a=e.length,o=0,l=0;return{next:function(){if(l>=a)return{done:!0,value:null};for(var c=Yt;l<a&&(c=ES(e,r,i,++l,s))===Yt;);if(c!==Yt||l===a){var u=new SS(e,c,o,l);return o=l,{value:u,done:!1}}return{done:!0,value:null}}}},bS=1,FS=2,ua=4,$d=8,Ho=10,tp=47,Os=92,TS=9,QS=32,ja=34,ms=61,IS=35,RS=36,LS=37,$a=39,to=40,Bs=41,DS=95,mA=45,PS=33,HS=60,OS=62,NS=64,GS=91,kS=93,VS=61,zS=123,eo=63,KS=125,ep=124,WS=126,XS=128,Ap=65533,fc=42,Oi=43,YS=44,JS=58,ZS=59,sa=46,qS=0,jS=8,$S=11,tU=14,eU=31,AU=127,nn=-1,Km=48,Wm=97,Xm=101,nU=102,iU=117,rU=122,Ym=65,Jm=69,Zm=70,sU=85,aU=90,eA=function(n){return n>=Km&&n<=57},oU=function(n){return n>=55296&&n<=57343},vr=function(n){return eA(n)||n>=Ym&&n<=Zm||n>=Wm&&n<=nU},lU=function(n){return n>=Wm&&n<=rU},cU=function(n){return n>=Ym&&n<=aU},uU=function(n){return lU(n)||cU(n)},hU=function(n){return n>=XS},Ao=function(n){return n===Ho||n===TS||n===QS},Oo=function(n){return uU(n)||hU(n)||n===DS},np=function(n){return Oo(n)||eA(n)||n===mA},fU=function(n){return n>=qS&&n<=jS||n===$S||n>=tU&&n<=eU||n===AU},ti=function(n,t){return n!==Os?!1:t!==Ho},no=function(n,t,e){return n===mA?Oo(t)||ti(t,e):Oo(n)?!0:!!(n===Os&&ti(n,t))},dc=function(n,t,e){return n===Oi||n===mA?eA(t)?!0:t===sa&&eA(e):eA(n===sa?t:n)},dU=function(n){var t=0,e=1;(n[t]===Oi||n[t]===mA)&&(n[t]===mA&&(e=-1),t++);for(var A=[];eA(n[t]);)A.push(n[t++]);var i=A.length?parseInt(Se.apply(void 0,A),10):0;n[t]===sa&&t++;for(var r=[];eA(n[t]);)r.push(n[t++]);var s=r.length,a=s?parseInt(Se.apply(void 0,r),10):0;(n[t]===Jm||n[t]===Xm)&&t++;var o=1;(n[t]===Oi||n[t]===mA)&&(n[t]===mA&&(o=-1),t++);for(var l=[];eA(n[t]);)l.push(n[t++]);var c=l.length?parseInt(Se.apply(void 0,l),10):0;return e*(i+a*Math.pow(10,-s))*Math.pow(10,o*c)},pU={type:2},gU={type:3},mU={type:4},BU={type:13},_U={type:8},vU={type:21},wU={type:9},CU={type:10},xU={type:11},yU={type:12},EU={type:14},io={type:23},MU={type:1},SU={type:25},UU={type:24},bU={type:26},FU={type:27},TU={type:28},QU={type:29},IU={type:31},Xu={type:32},qm=function(){function n(){this._value=[]}return n.prototype.write=function(t){this._value=this._value.concat(rl(t))},n.prototype.read=function(){for(var t=[],e=this.consumeToken();e!==Xu;)t.push(e),e=this.consumeToken();return t},n.prototype.consumeToken=function(){var t=this.consumeCodePoint();switch(t){case ja:return this.consumeStringToken(ja);case IS:var e=this.peekCodePoint(0),A=this.peekCodePoint(1),i=this.peekCodePoint(2);if(np(e)||ti(A,i)){var r=no(e,A,i)?FS:bS,s=this.consumeName();return{type:5,value:s,flags:r}}break;case RS:if(this.peekCodePoint(0)===ms)return this.consumeCodePoint(),BU;break;case $a:return this.consumeStringToken($a);case to:return pU;case Bs:return gU;case fc:if(this.peekCodePoint(0)===ms)return this.consumeCodePoint(),EU;break;case Oi:if(dc(t,this.peekCodePoint(0),this.peekCodePoint(1)))return this.reconsumeCodePoint(t),this.consumeNumericToken();break;case YS:return mU;case mA:var a=t,o=this.peekCodePoint(0),l=this.peekCodePoint(1);if(dc(a,o,l))return this.reconsumeCodePoint(t),this.consumeNumericToken();if(no(a,o,l))return this.reconsumeCodePoint(t),this.consumeIdentLikeToken();if(o===mA&&l===OS)return this.consumeCodePoint(),this.consumeCodePoint(),UU;break;case sa:if(dc(t,this.peekCodePoint(0),this.peekCodePoint(1)))return this.reconsumeCodePoint(t),this.consumeNumericToken();break;case tp:if(this.peekCodePoint(0)===fc)for(this.consumeCodePoint();;){var c=this.consumeCodePoint();if(c===fc&&(c=this.consumeCodePoint(),c===tp))return this.consumeToken();if(c===nn)return this.consumeToken()}break;case JS:return bU;case ZS:return FU;case HS:if(this.peekCodePoint(0)===PS&&this.peekCodePoint(1)===mA&&this.peekCodePoint(2)===mA)return this.consumeCodePoint(),this.consumeCodePoint(),SU;break;case NS:var u=this.peekCodePoint(0),h=this.peekCodePoint(1),f=this.peekCodePoint(2);if(no(u,h,f)){var s=this.consumeName();return{type:7,value:s}}break;case GS:return TU;case Os:if(ti(t,this.peekCodePoint(0)))return this.reconsumeCodePoint(t),this.consumeIdentLikeToken();break;case kS:return QU;case VS:if(this.peekCodePoint(0)===ms)return this.consumeCodePoint(),_U;break;case zS:return xU;case KS:return yU;case iU:case sU:var d=this.peekCodePoint(0),m=this.peekCodePoint(1);return d===Oi&&(vr(m)||m===eo)&&(this.consumeCodePoint(),this.consumeUnicodeRangeToken()),this.reconsumeCodePoint(t),this.consumeIdentLikeToken();case ep:if(this.peekCodePoint(0)===ms)return this.consumeCodePoint(),wU;if(this.peekCodePoint(0)===ep)return this.consumeCodePoint(),vU;break;case WS:if(this.peekCodePoint(0)===ms)return this.consumeCodePoint(),CU;break;case nn:return Xu}return Ao(t)?(this.consumeWhiteSpace(),IU):eA(t)?(this.reconsumeCodePoint(t),this.consumeNumericToken()):Oo(t)?(this.reconsumeCodePoint(t),this.consumeIdentLikeToken()):{type:6,value:Se(t)}},n.prototype.consumeCodePoint=function(){var t=this._value.shift();return typeof t>"u"?-1:t},n.prototype.reconsumeCodePoint=function(t){this._value.unshift(t)},n.prototype.peekCodePoint=function(t){return t>=this._value.length?-1:this._value[t]},n.prototype.consumeUnicodeRangeToken=function(){for(var t=[],e=this.consumeCodePoint();vr(e)&&t.length<6;)t.push(e),e=this.consumeCodePoint();for(var A=!1;e===eo&&t.length<6;)t.push(e),e=this.consumeCodePoint(),A=!0;if(A){var i=parseInt(Se.apply(void 0,t.map(function(o){return o===eo?Km:o})),16),r=parseInt(Se.apply(void 0,t.map(function(o){return o===eo?Zm:o})),16);return{type:30,start:i,end:r}}var s=parseInt(Se.apply(void 0,t),16);if(this.peekCodePoint(0)===mA&&vr(this.peekCodePoint(1))){this.consumeCodePoint(),e=this.consumeCodePoint();for(var a=[];vr(e)&&a.length<6;)a.push(e),e=this.consumeCodePoint();var r=parseInt(Se.apply(void 0,a),16);return{type:30,start:s,end:r}}else return{type:30,start:s,end:s}},n.prototype.consumeIdentLikeToken=function(){var t=this.consumeName();return t.toLowerCase()==="url"&&this.peekCodePoint(0)===to?(this.consumeCodePoint(),this.consumeUrlToken()):this.peekCodePoint(0)===to?(this.consumeCodePoint(),{type:19,value:t}):{type:20,value:t}},n.prototype.consumeUrlToken=function(){var t=[];if(this.consumeWhiteSpace(),this.peekCodePoint(0)===nn)return{type:22,value:""};var e=this.peekCodePoint(0);if(e===$a||e===ja){var A=this.consumeStringToken(this.consumeCodePoint());return A.type===0&&(this.consumeWhiteSpace(),this.peekCodePoint(0)===nn||this.peekCodePoint(0)===Bs)?(this.consumeCodePoint(),{type:22,value:A.value}):(this.consumeBadUrlRemnants(),io)}for(;;){var i=this.consumeCodePoint();if(i===nn||i===Bs)return{type:22,value:Se.apply(void 0,t)};if(Ao(i))return this.consumeWhiteSpace(),this.peekCodePoint(0)===nn||this.peekCodePoint(0)===Bs?(this.consumeCodePoint(),{type:22,value:Se.apply(void 0,t)}):(this.consumeBadUrlRemnants(),io);if(i===ja||i===$a||i===to||fU(i))return this.consumeBadUrlRemnants(),io;if(i===Os)if(ti(i,this.peekCodePoint(0)))t.push(this.consumeEscapedCodePoint());else return this.consumeBadUrlRemnants(),io;else t.push(i)}},n.prototype.consumeWhiteSpace=function(){for(;Ao(this.peekCodePoint(0));)this.consumeCodePoint()},n.prototype.consumeBadUrlRemnants=function(){for(;;){var t=this.consumeCodePoint();if(t===Bs||t===nn)return;ti(t,this.peekCodePoint(0))&&this.consumeEscapedCodePoint()}},n.prototype.consumeStringSlice=function(t){for(var e=5e4,A="";t>0;){var i=Math.min(e,t);A+=Se.apply(void 0,this._value.splice(0,i)),t-=i}return this._value.shift(),A},n.prototype.consumeStringToken=function(t){var e="",A=0;do{var i=this._value[A];if(i===nn||i===void 0||i===t)return e+=this.consumeStringSlice(A),{type:0,value:e};if(i===Ho)return this._value.splice(0,A),MU;if(i===Os){var r=this._value[A+1];r!==nn&&r!==void 0&&(r===Ho?(e+=this.consumeStringSlice(A),A=-1,this._value.shift()):ti(i,r)&&(e+=this.consumeStringSlice(A),e+=Se(this.consumeEscapedCodePoint()),A=-1))}A++}while(!0)},n.prototype.consumeNumber=function(){var t=[],e=ua,A=this.peekCodePoint(0);for((A===Oi||A===mA)&&t.push(this.consumeCodePoint());eA(this.peekCodePoint(0));)t.push(this.consumeCodePoint());A=this.peekCodePoint(0);var i=this.peekCodePoint(1);if(A===sa&&eA(i))for(t.push(this.consumeCodePoint(),this.consumeCodePoint()),e=$d;eA(this.peekCodePoint(0));)t.push(this.consumeCodePoint());A=this.peekCodePoint(0),i=this.peekCodePoint(1);var r=this.peekCodePoint(2);if((A===Jm||A===Xm)&&((i===Oi||i===mA)&&eA(r)||eA(i)))for(t.push(this.consumeCodePoint(),this.consumeCodePoint()),e=$d;eA(this.peekCodePoint(0));)t.push(this.consumeCodePoint());return[dU(t),e]},n.prototype.consumeNumericToken=function(){var t=this.consumeNumber(),e=t[0],A=t[1],i=this.peekCodePoint(0),r=this.peekCodePoint(1),s=this.peekCodePoint(2);if(no(i,r,s)){var a=this.consumeName();return{type:15,number:e,flags:A,unit:a}}return i===LS?(this.consumeCodePoint(),{type:16,number:e,flags:A}):{type:17,number:e,flags:A}},n.prototype.consumeEscapedCodePoint=function(){var t=this.consumeCodePoint();if(vr(t)){for(var e=Se(t);vr(this.peekCodePoint(0))&&e.length<6;)e+=Se(this.consumeCodePoint());Ao(this.peekCodePoint(0))&&this.consumeCodePoint();var A=parseInt(e,16);return A===0||oU(A)||A>1114111?Ap:A}return t===nn?Ap:t},n.prototype.consumeName=function(){for(var t="";;){var e=this.consumeCodePoint();if(np(e))t+=Se(e);else if(ti(e,this.peekCodePoint(0)))t+=Se(this.consumeEscapedCodePoint());else return this.reconsumeCodePoint(e),t}},n}(),jm=function(){function n(t){this._tokens=t}return n.create=function(t){var e=new qm;return e.write(t),new n(e.read())},n.parseValue=function(t){return n.create(t).parseComponentValue()},n.parseValues=function(t){return n.create(t).parseComponentValues()},n.prototype.parseComponentValue=function(){for(var t=this.consumeToken();t.type===31;)t=this.consumeToken();if(t.type===32)throw new SyntaxError("Error parsing CSS component value, unexpected EOF");this.reconsumeToken(t);var e=this.consumeComponentValue();do t=this.consumeToken();while(t.type===31);if(t.type===32)return e;throw new SyntaxError("Error parsing CSS component value, multiple values found when expecting only one")},n.prototype.parseComponentValues=function(){for(var t=[];;){var e=this.consumeComponentValue();if(e.type===32)return t;t.push(e),t.push()}},n.prototype.consumeComponentValue=function(){var t=this.consumeToken();switch(t.type){case 11:case 28:case 2:return this.consumeSimpleBlock(t.type);case 19:return this.consumeFunction(t)}return t},n.prototype.consumeSimpleBlock=function(t){for(var e={type:t,values:[]},A=this.consumeToken();;){if(A.type===32||LU(A,t))return e;this.reconsumeToken(A),e.values.push(this.consumeComponentValue()),A=this.consumeToken()}},n.prototype.consumeFunction=function(t){for(var e={name:t.value,values:[],type:18};;){var A=this.consumeToken();if(A.type===32||A.type===3)return e;this.reconsumeToken(A),e.values.push(this.consumeComponentValue())}},n.prototype.consumeToken=function(){var t=this._tokens.shift();return typeof t>"u"?Xu:t},n.prototype.reconsumeToken=function(t){this._tokens.unshift(t)},n}(),ha=function(n){return n.type===15},rs=function(n){return n.type===17},le=function(n){return n.type===20},RU=function(n){return n.type===0},Yu=function(n,t){return le(n)&&n.value===t},$m=function(n){return n.type!==31},$r=function(n){return n.type!==31&&n.type!==4},dn=function(n){var t=[],e=[];return n.forEach(function(A){if(A.type===4){if(e.length===0)throw new Error("Error parsing function args, zero tokens for arg");t.push(e),e=[];return}A.type!==31&&e.push(A)}),e.length&&t.push(e),t},LU=function(n,t){return t===11&&n.type===12||t===28&&n.type===29?!0:t===2&&n.type===3},vi=function(n){return n.type===17||n.type===15},Ie=function(n){return n.type===16||vi(n)},t0=function(n){return n.length>1?[n[0],n[1]]:[n[0]]},Ye={type:17,number:0,flags:ua},Wh={type:16,number:50,flags:ua},oi={type:16,number:100,flags:ua},Us=function(n,t,e){var A=n[0],i=n[1];return[de(A,t),de(typeof i<"u"?i:A,e)]},de=function(n,t){if(n.type===16)return n.number/100*t;if(ha(n))switch(n.unit){case"rem":case"em":return 16*n.number;case"px":default:return n.number}return n.number},e0="deg",A0="grad",n0="rad",i0="turn",sl={name:"angle",parse:function(n,t){if(t.type===15)switch(t.unit){case e0:return Math.PI*t.number/180;case A0:return Math.PI/200*t.number;case n0:return t.number;case i0:return Math.PI*2*t.number}throw new Error("Unsupported angle type")}},r0=function(n){return n.type===15&&(n.unit===e0||n.unit===A0||n.unit===n0||n.unit===i0)},s0=function(n){var t=n.filter(le).map(function(e){return e.value}).join(" ");switch(t){case"to bottom right":case"to right bottom":case"left top":case"top left":return[Ye,Ye];case"to top":case"bottom":return kA(0);case"to bottom left":case"to left bottom":case"right top":case"top right":return[Ye,oi];case"to right":case"left":return kA(90);case"to top left":case"to left top":case"right bottom":case"bottom right":return[oi,oi];case"to bottom":case"top":return kA(180);case"to top right":case"to right top":case"left bottom":case"bottom left":return[oi,Ye];case"to left":case"right":return kA(270)}return 0},kA=function(n){return Math.PI*n/180},di={name:"color",parse:function(n,t){if(t.type===18){var e=DU[t.name];if(typeof e>"u")throw new Error('Attempting to parse an unsupported color function "'+t.name+'"');return e(n,t.values)}if(t.type===5){if(t.value.length===3){var A=t.value.substring(0,1),i=t.value.substring(1,2),r=t.value.substring(2,3);return li(parseInt(A+A,16),parseInt(i+i,16),parseInt(r+r,16),1)}if(t.value.length===4){var A=t.value.substring(0,1),i=t.value.substring(1,2),r=t.value.substring(2,3),s=t.value.substring(3,4);return li(parseInt(A+A,16),parseInt(i+i,16),parseInt(r+r,16),parseInt(s+s,16)/255)}if(t.value.length===6){var A=t.value.substring(0,2),i=t.value.substring(2,4),r=t.value.substring(4,6);return li(parseInt(A,16),parseInt(i,16),parseInt(r,16),1)}if(t.value.length===8){var A=t.value.substring(0,2),i=t.value.substring(2,4),r=t.value.substring(4,6),s=t.value.substring(6,8);return li(parseInt(A,16),parseInt(i,16),parseInt(r,16),parseInt(s,16)/255)}}if(t.type===20){var a=Dn[t.value.toUpperCase()];if(typeof a<"u")return a}return Dn.TRANSPARENT}},pi=function(n){return(255&n)===0},ke=function(n){var t=255&n,e=255&n>>8,A=255&n>>16,i=255&n>>24;return t<255?"rgba("+i+","+A+","+e+","+t/255+")":"rgb("+i+","+A+","+e+")"},li=function(n,t,e,A){return(n<<24|t<<16|e<<8|Math.round(A*255)<<0)>>>0},ip=function(n,t){if(n.type===17)return n.number;if(n.type===16){var e=t===3?1:255;return t===3?n.number/100*e:Math.round(n.number/100*e)}return 0},rp=function(n,t){var e=t.filter($r);if(e.length===3){var A=e.map(ip),i=A[0],r=A[1],s=A[2];return li(i,r,s,1)}if(e.length===4){var a=e.map(ip),i=a[0],r=a[1],s=a[2],o=a[3];return li(i,r,s,o)}return 0};function pc(n,t,e){return e<0&&(e+=1),e>=1&&(e-=1),e<1/6?(t-n)*e*6+n:e<1/2?t:e<2/3?(t-n)*6*(2/3-e)+n:n}var sp=function(n,t){var e=t.filter($r),A=e[0],i=e[1],r=e[2],s=e[3],a=(A.type===17?kA(A.number):sl.parse(n,A))/(Math.PI*2),o=Ie(i)?i.number/100:0,l=Ie(r)?r.number/100:0,c=typeof s<"u"&&Ie(s)?de(s,1):1;if(o===0)return li(l*255,l*255,l*255,1);var u=l<=.5?l*(o+1):l+o-l*o,h=l*2-u,f=pc(h,u,a+1/3),d=pc(h,u,a),m=pc(h,u,a-1/3);return li(f*255,d*255,m*255,c)},DU={hsl:sp,hsla:sp,rgb:rp,rgba:rp},Ns=function(n,t){return di.parse(n,jm.create(t).parseComponentValue())},Dn={ALICEBLUE:4042850303,ANTIQUEWHITE:4209760255,AQUA:16777215,AQUAMARINE:2147472639,AZURE:4043309055,BEIGE:4126530815,BISQUE:4293182719,BLACK:255,BLANCHEDALMOND:4293643775,BLUE:65535,BLUEVIOLET:2318131967,BROWN:2771004159,BURLYWOOD:3736635391,CADETBLUE:1604231423,CHARTREUSE:2147418367,CHOCOLATE:3530104575,CORAL:4286533887,CORNFLOWERBLUE:1687547391,CORNSILK:4294499583,CRIMSON:3692313855,CYAN:16777215,DARKBLUE:35839,DARKCYAN:9145343,DARKGOLDENROD:3095837695,DARKGRAY:2846468607,DARKGREEN:6553855,DARKGREY:2846468607,DARKKHAKI:3182914559,DARKMAGENTA:2332068863,DARKOLIVEGREEN:1433087999,DARKORANGE:4287365375,DARKORCHID:2570243327,DARKRED:2332033279,DARKSALMON:3918953215,DARKSEAGREEN:2411499519,DARKSLATEBLUE:1211993087,DARKSLATEGRAY:793726975,DARKSLATEGREY:793726975,DARKTURQUOISE:13554175,DARKVIOLET:2483082239,DEEPPINK:4279538687,DEEPSKYBLUE:12582911,DIMGRAY:1768516095,DIMGREY:1768516095,DODGERBLUE:512819199,FIREBRICK:2988581631,FLORALWHITE:4294635775,FORESTGREEN:579543807,FUCHSIA:4278255615,GAINSBORO:3705462015,GHOSTWHITE:4177068031,GOLD:4292280575,GOLDENROD:3668254975,GRAY:2155905279,GREEN:8388863,GREENYELLOW:2919182335,GREY:2155905279,HONEYDEW:4043305215,HOTPINK:4285117695,INDIANRED:3445382399,INDIGO:1258324735,IVORY:4294963455,KHAKI:4041641215,LAVENDER:3873897215,LAVENDERBLUSH:4293981695,LAWNGREEN:2096890111,LEMONCHIFFON:4294626815,LIGHTBLUE:2916673279,LIGHTCORAL:4034953471,LIGHTCYAN:3774873599,LIGHTGOLDENRODYELLOW:4210742015,LIGHTGRAY:3553874943,LIGHTGREEN:2431553791,LIGHTGREY:3553874943,LIGHTPINK:4290167295,LIGHTSALMON:4288707327,LIGHTSEAGREEN:548580095,LIGHTSKYBLUE:2278488831,LIGHTSLATEGRAY:2005441023,LIGHTSLATEGREY:2005441023,LIGHTSTEELBLUE:2965692159,LIGHTYELLOW:4294959359,LIME:16711935,LIMEGREEN:852308735,LINEN:4210091775,MAGENTA:4278255615,MAROON:2147483903,MEDIUMAQUAMARINE:1724754687,MEDIUMBLUE:52735,MEDIUMORCHID:3126187007,MEDIUMPURPLE:2473647103,MEDIUMSEAGREEN:1018393087,MEDIUMSLATEBLUE:2070474495,MEDIUMSPRINGGREEN:16423679,MEDIUMTURQUOISE:1221709055,MEDIUMVIOLETRED:3340076543,MIDNIGHTBLUE:421097727,MINTCREAM:4127193855,MISTYROSE:4293190143,MOCCASIN:4293178879,NAVAJOWHITE:4292783615,NAVY:33023,OLDLACE:4260751103,OLIVE:2155872511,OLIVEDRAB:1804477439,ORANGE:4289003775,ORANGERED:4282712319,ORCHID:3664828159,PALEGOLDENROD:4008225535,PALEGREEN:2566625535,PALETURQUOISE:2951671551,PALEVIOLETRED:3681588223,PAPAYAWHIP:4293907967,PEACHPUFF:4292524543,PERU:3448061951,PINK:4290825215,PLUM:3718307327,POWDERBLUE:2967529215,PURPLE:2147516671,REBECCAPURPLE:1714657791,RED:4278190335,ROSYBROWN:3163525119,ROYALBLUE:1097458175,SADDLEBROWN:2336560127,SALMON:4202722047,SANDYBROWN:4104413439,SEAGREEN:780883967,SEASHELL:4294307583,SIENNA:2689740287,SILVER:3233857791,SKYBLUE:2278484991,SLATEBLUE:1784335871,SLATEGRAY:1887473919,SLATEGREY:1887473919,SNOW:4294638335,SPRINGGREEN:16744447,STEELBLUE:1182971135,TAN:3535047935,TEAL:8421631,THISTLE:3636451583,TOMATO:4284696575,TRANSPARENT:0,TURQUOISE:1088475391,VIOLET:4001558271,WHEAT:4125012991,WHITE:4294967295,WHITESMOKE:4126537215,YELLOW:4294902015,YELLOWGREEN:2597139199},PU={name:"background-clip",initialValue:"border-box",prefix:!1,type:1,parse:function(n,t){return t.map(function(e){if(le(e))switch(e.value){case"padding-box":return 1;case"content-box":return 2}return 0})}},HU={name:"background-color",initialValue:"transparent",prefix:!1,type:3,format:"color"},al=function(n,t){var e=di.parse(n,t[0]),A=t[1];return A&&Ie(A)?{color:e,stop:A}:{color:e,stop:null}},ap=function(n,t){var e=n[0],A=n[n.length-1];e.stop===null&&(e.stop=Ye),A.stop===null&&(A.stop=oi);for(var i=[],r=0,s=0;s<n.length;s++){var a=n[s].stop;if(a!==null){var o=de(a,t);o>r?i.push(o):i.push(r),r=o}else i.push(null)}for(var l=null,s=0;s<i.length;s++){var c=i[s];if(c===null)l===null&&(l=s);else if(l!==null){for(var u=s-l,h=i[l-1],f=(c-h)/(u+1),d=1;d<=u;d++)i[l+d-1]=f*d;l=null}}return n.map(function(m,g){var p=m.color;return{color:p,stop:Math.max(Math.min(1,i[g]/t),0)}})},OU=function(n,t,e){var A=t/2,i=e/2,r=de(n[0],t)-A,s=i-de(n[1],e);return(Math.atan2(s,r)+Math.PI*2)%(Math.PI*2)},NU=function(n,t,e){var A=typeof n=="number"?n:OU(n,t,e),i=Math.abs(t*Math.sin(A))+Math.abs(e*Math.cos(A)),r=t/2,s=e/2,a=i/2,o=Math.sin(A-Math.PI/2)*a,l=Math.cos(A-Math.PI/2)*a;return[i,r-l,r+l,s-o,s+o]},ZA=function(n,t){return Math.sqrt(n*n+t*t)},op=function(n,t,e,A,i){var r=[[0,0],[0,t],[n,0],[n,t]];return r.reduce(function(s,a){var o=a[0],l=a[1],c=ZA(e-o,A-l);return(i?c<s.optimumDistance:c>s.optimumDistance)?{optimumCorner:a,optimumDistance:c}:s},{optimumDistance:i?1/0:-1/0,optimumCorner:null}).optimumCorner},GU=function(n,t,e,A,i){var r=0,s=0;switch(n.size){case 0:n.shape===0?r=s=Math.min(Math.abs(t),Math.abs(t-A),Math.abs(e),Math.abs(e-i)):n.shape===1&&(r=Math.min(Math.abs(t),Math.abs(t-A)),s=Math.min(Math.abs(e),Math.abs(e-i)));break;case 2:if(n.shape===0)r=s=Math.min(ZA(t,e),ZA(t,e-i),ZA(t-A,e),ZA(t-A,e-i));else if(n.shape===1){var a=Math.min(Math.abs(e),Math.abs(e-i))/Math.min(Math.abs(t),Math.abs(t-A)),o=op(A,i,t,e,!0),l=o[0],c=o[1];r=ZA(l-t,(c-e)/a),s=a*r}break;case 1:n.shape===0?r=s=Math.max(Math.abs(t),Math.abs(t-A),Math.abs(e),Math.abs(e-i)):n.shape===1&&(r=Math.max(Math.abs(t),Math.abs(t-A)),s=Math.max(Math.abs(e),Math.abs(e-i)));break;case 3:if(n.shape===0)r=s=Math.max(ZA(t,e),ZA(t,e-i),ZA(t-A,e),ZA(t-A,e-i));else if(n.shape===1){var a=Math.max(Math.abs(e),Math.abs(e-i))/Math.max(Math.abs(t),Math.abs(t-A)),u=op(A,i,t,e,!1),l=u[0],c=u[1];r=ZA(l-t,(c-e)/a),s=a*r}break}return Array.isArray(n.size)&&(r=de(n.size[0],A),s=n.size.length===2?de(n.size[1],i):r),[r,s]},kU=function(n,t){var e=kA(180),A=[];return dn(t).forEach(function(i,r){if(r===0){var s=i[0];if(s.type===20&&s.value==="to"){e=s0(i);return}else if(r0(s)){e=sl.parse(n,s);return}}var a=al(n,i);A.push(a)}),{angle:e,stops:A,type:1}},ro=function(n,t){var e=kA(180),A=[];return dn(t).forEach(function(i,r){if(r===0){var s=i[0];if(s.type===20&&["top","left","right","bottom"].indexOf(s.value)!==-1){e=s0(i);return}else if(r0(s)){e=(sl.parse(n,s)+kA(270))%kA(360);return}}var a=al(n,i);A.push(a)}),{angle:e,stops:A,type:1}},VU=function(n,t){var e=kA(180),A=[],i=1,r=0,s=3,a=[];return dn(t).forEach(function(o,l){var c=o[0];if(l===0){if(le(c)&&c.value==="linear"){i=1;return}else if(le(c)&&c.value==="radial"){i=2;return}}if(c.type===18){if(c.name==="from"){var u=di.parse(n,c.values[0]);A.push({stop:Ye,color:u})}else if(c.name==="to"){var u=di.parse(n,c.values[0]);A.push({stop:oi,color:u})}else if(c.name==="color-stop"){var h=c.values.filter($r);if(h.length===2){var u=di.parse(n,h[1]),f=h[0];rs(f)&&A.push({stop:{type:16,number:f.number*100,flags:f.flags},color:u})}}}}),i===1?{angle:(e+kA(180))%kA(360),stops:A,type:i}:{size:s,shape:r,stops:A,position:a,type:i}},a0="closest-side",o0="farthest-side",l0="closest-corner",c0="farthest-corner",u0="circle",h0="ellipse",f0="cover",d0="contain",zU=function(n,t){var e=0,A=3,i=[],r=[];return dn(t).forEach(function(s,a){var o=!0;if(a===0){var l=!1;o=s.reduce(function(u,h){if(l)if(le(h))switch(h.value){case"center":return r.push(Wh),u;case"top":case"left":return r.push(Ye),u;case"right":case"bottom":return r.push(oi),u}else(Ie(h)||vi(h))&&r.push(h);else if(le(h))switch(h.value){case u0:return e=0,!1;case h0:return e=1,!1;case"at":return l=!0,!1;case a0:return A=0,!1;case f0:case o0:return A=1,!1;case d0:case l0:return A=2,!1;case c0:return A=3,!1}else if(vi(h)||Ie(h))return Array.isArray(A)||(A=[]),A.push(h),!1;return u},o)}if(o){var c=al(n,s);i.push(c)}}),{size:A,shape:e,stops:i,position:r,type:2}},so=function(n,t){var e=0,A=3,i=[],r=[];return dn(t).forEach(function(s,a){var o=!0;if(a===0?o=s.reduce(function(c,u){if(le(u))switch(u.value){case"center":return r.push(Wh),!1;case"top":case"left":return r.push(Ye),!1;case"right":case"bottom":return r.push(oi),!1}else if(Ie(u)||vi(u))return r.push(u),!1;return c},o):a===1&&(o=s.reduce(function(c,u){if(le(u))switch(u.value){case u0:return e=0,!1;case h0:return e=1,!1;case d0:case a0:return A=0,!1;case o0:return A=1,!1;case l0:return A=2,!1;case f0:case c0:return A=3,!1}else if(vi(u)||Ie(u))return Array.isArray(A)||(A=[]),A.push(u),!1;return c},o)),o){var l=al(n,s);i.push(l)}}),{size:A,shape:e,stops:i,position:r,type:2}},KU=function(n){return n.type===1},WU=function(n){return n.type===2},Xh={name:"image",parse:function(n,t){if(t.type===22){var e={url:t.value,type:0};return n.cache.addImage(t.value),e}if(t.type===18){var A=p0[t.name];if(typeof A>"u")throw new Error('Attempting to parse an unsupported image function "'+t.name+'"');return A(n,t.values)}throw new Error("Unsupported image type "+t.type)}};function XU(n){return!(n.type===20&&n.value==="none")&&(n.type!==18||!!p0[n.name])}var p0={"linear-gradient":kU,"-moz-linear-gradient":ro,"-ms-linear-gradient":ro,"-o-linear-gradient":ro,"-webkit-linear-gradient":ro,"radial-gradient":zU,"-moz-radial-gradient":so,"-ms-radial-gradient":so,"-o-radial-gradient":so,"-webkit-radial-gradient":so,"-webkit-gradient":VU},YU={name:"background-image",initialValue:"none",type:1,prefix:!1,parse:function(n,t){if(t.length===0)return[];var e=t[0];return e.type===20&&e.value==="none"?[]:t.filter(function(A){return $r(A)&&XU(A)}).map(function(A){return Xh.parse(n,A)})}},JU={name:"background-origin",initialValue:"border-box",prefix:!1,type:1,parse:function(n,t){return t.map(function(e){if(le(e))switch(e.value){case"padding-box":return 1;case"content-box":return 2}return 0})}},ZU={name:"background-position",initialValue:"0% 0%",type:1,prefix:!1,parse:function(n,t){return dn(t).map(function(e){return e.filter(Ie)}).map(t0)}},qU={name:"background-repeat",initialValue:"repeat",prefix:!1,type:1,parse:function(n,t){return dn(t).map(function(e){return e.filter(le).map(function(A){return A.value}).join(" ")}).map(jU)}},jU=function(n){switch(n){case"no-repeat":return 1;case"repeat-x":case"repeat no-repeat":return 2;case"repeat-y":case"no-repeat repeat":return 3;case"repeat":default:return 0}},Or;(function(n){n.AUTO="auto",n.CONTAIN="contain",n.COVER="cover"})(Or||(Or={}));var $U={name:"background-size",initialValue:"0",prefix:!1,type:1,parse:function(n,t){return dn(t).map(function(e){return e.filter(tb)})}},tb=function(n){return le(n)||Ie(n)},ol=function(n){return{name:"border-"+n+"-color",initialValue:"transparent",prefix:!1,type:3,format:"color"}},eb=ol("top"),Ab=ol("right"),nb=ol("bottom"),ib=ol("left"),ll=function(n){return{name:"border-radius-"+n,initialValue:"0 0",prefix:!1,type:1,parse:function(t,e){return t0(e.filter(Ie))}}},rb=ll("top-left"),sb=ll("top-right"),ab=ll("bottom-right"),ob=ll("bottom-left"),cl=function(n){return{name:"border-"+n+"-style",initialValue:"solid",prefix:!1,type:2,parse:function(t,e){switch(e){case"none":return 0;case"dashed":return 2;case"dotted":return 3;case"double":return 4}return 1}}},lb=cl("top"),cb=cl("right"),ub=cl("bottom"),hb=cl("left"),ul=function(n){return{name:"border-"+n+"-width",initialValue:"0",type:0,prefix:!1,parse:function(t,e){return ha(e)?e.number:0}}},fb=ul("top"),db=ul("right"),pb=ul("bottom"),gb=ul("left"),mb={name:"color",initialValue:"transparent",prefix:!1,type:3,format:"color"},Bb={name:"direction",initialValue:"ltr",prefix:!1,type:2,parse:function(n,t){switch(t){case"rtl":return 1;case"ltr":default:return 0}}},_b={name:"display",initialValue:"inline-block",prefix:!1,type:1,parse:function(n,t){return t.filter(le).reduce(function(e,A){return e|vb(A.value)},0)}},vb=function(n){switch(n){case"block":case"-webkit-box":return 2;case"inline":return 4;case"run-in":return 8;case"flow":return 16;case"flow-root":return 32;case"table":return 64;case"flex":case"-webkit-flex":return 128;case"grid":case"-ms-grid":return 256;case"ruby":return 512;case"subgrid":return 1024;case"list-item":return 2048;case"table-row-group":return 4096;case"table-header-group":return 8192;case"table-footer-group":return 16384;case"table-row":return 32768;case"table-cell":return 65536;case"table-column-group":return 131072;case"table-column":return 262144;case"table-caption":return 524288;case"ruby-base":return 1048576;case"ruby-text":return 2097152;case"ruby-base-container":return 4194304;case"ruby-text-container":return 8388608;case"contents":return 16777216;case"inline-block":return 33554432;case"inline-list-item":return 67108864;case"inline-table":return 134217728;case"inline-flex":return 268435456;case"inline-grid":return 536870912}return 0},wb={name:"float",initialValue:"none",prefix:!1,type:2,parse:function(n,t){switch(t){case"left":return 1;case"right":return 2;case"inline-start":return 3;case"inline-end":return 4}return 0}},Cb={name:"letter-spacing",initialValue:"0",prefix:!1,type:0,parse:function(n,t){return t.type===20&&t.value==="normal"?0:t.type===17||t.type===15?t.number:0}},No;(function(n){n.NORMAL="normal",n.STRICT="strict"})(No||(No={}));var xb={name:"line-break",initialValue:"normal",prefix:!1,type:2,parse:function(n,t){switch(t){case"strict":return No.STRICT;case"normal":default:return No.NORMAL}}},yb={name:"line-height",initialValue:"normal",prefix:!1,type:4},lp=function(n,t){return le(n)&&n.value==="normal"?1.2*t:n.type===17?t*n.number:Ie(n)?de(n,t):t},Eb={name:"list-style-image",initialValue:"none",type:0,prefix:!1,parse:function(n,t){return t.type===20&&t.value==="none"?null:Xh.parse(n,t)}},Mb={name:"list-style-position",initialValue:"outside",prefix:!1,type:2,parse:function(n,t){switch(t){case"inside":return 0;case"outside":default:return 1}}},Ju={name:"list-style-type",initialValue:"none",prefix:!1,type:2,parse:function(n,t){switch(t){case"disc":return 0;case"circle":return 1;case"square":return 2;case"decimal":return 3;case"cjk-decimal":return 4;case"decimal-leading-zero":return 5;case"lower-roman":return 6;case"upper-roman":return 7;case"lower-greek":return 8;case"lower-alpha":return 9;case"upper-alpha":return 10;case"arabic-indic":return 11;case"armenian":return 12;case"bengali":return 13;case"cambodian":return 14;case"cjk-earthly-branch":return 15;case"cjk-heavenly-stem":return 16;case"cjk-ideographic":return 17;case"devanagari":return 18;case"ethiopic-numeric":return 19;case"georgian":return 20;case"gujarati":return 21;case"gurmukhi":return 22;case"hebrew":return 22;case"hiragana":return 23;case"hiragana-iroha":return 24;case"japanese-formal":return 25;case"japanese-informal":return 26;case"kannada":return 27;case"katakana":return 28;case"katakana-iroha":return 29;case"khmer":return 30;case"korean-hangul-formal":return 31;case"korean-hanja-formal":return 32;case"korean-hanja-informal":return 33;case"lao":return 34;case"lower-armenian":return 35;case"malayalam":return 36;case"mongolian":return 37;case"myanmar":return 38;case"oriya":return 39;case"persian":return 40;case"simp-chinese-formal":return 41;case"simp-chinese-informal":return 42;case"tamil":return 43;case"telugu":return 44;case"thai":return 45;case"tibetan":return 46;case"trad-chinese-formal":return 47;case"trad-chinese-informal":return 48;case"upper-armenian":return 49;case"disclosure-open":return 50;case"disclosure-closed":return 51;case"none":default:return-1}}},hl=function(n){return{name:"margin-"+n,initialValue:"0",prefix:!1,type:4}},Sb=hl("top"),Ub=hl("right"),bb=hl("bottom"),Fb=hl("left"),Tb={name:"overflow",initialValue:"visible",prefix:!1,type:1,parse:function(n,t){return t.filter(le).map(function(e){switch(e.value){case"hidden":return 1;case"scroll":return 2;case"clip":return 3;case"auto":return 4;case"visible":default:return 0}})}},Qb={name:"overflow-wrap",initialValue:"normal",prefix:!1,type:2,parse:function(n,t){switch(t){case"break-word":return"break-word";case"normal":default:return"normal"}}},fl=function(n){return{name:"padding-"+n,initialValue:"0",prefix:!1,type:3,format:"length-percentage"}},Ib=fl("top"),Rb=fl("right"),Lb=fl("bottom"),Db=fl("left"),Pb={name:"text-align",initialValue:"left",prefix:!1,type:2,parse:function(n,t){switch(t){case"right":return 2;case"center":case"justify":return 1;case"left":default:return 0}}},Hb={name:"position",initialValue:"static",prefix:!1,type:2,parse:function(n,t){switch(t){case"relative":return 1;case"absolute":return 2;case"fixed":return 3;case"sticky":return 4}return 0}},Ob={name:"text-shadow",initialValue:"none",type:1,prefix:!1,parse:function(n,t){return t.length===1&&Yu(t[0],"none")?[]:dn(t).map(function(e){for(var A={color:Dn.TRANSPARENT,offsetX:Ye,offsetY:Ye,blur:Ye},i=0,r=0;r<e.length;r++){var s=e[r];vi(s)?(i===0?A.offsetX=s:i===1?A.offsetY=s:A.blur=s,i++):A.color=di.parse(n,s)}return A})}},Nb={name:"text-transform",initialValue:"none",prefix:!1,type:2,parse:function(n,t){switch(t){case"uppercase":return 2;case"lowercase":return 1;case"capitalize":return 3}return 0}},Gb={name:"transform",initialValue:"none",prefix:!0,type:0,parse:function(n,t){if(t.type===20&&t.value==="none")return null;if(t.type===18){var e=zb[t.name];if(typeof e>"u")throw new Error('Attempting to parse an unsupported transform function "'+t.name+'"');return e(t.values)}return null}},kb=function(n){var t=n.filter(function(e){return e.type===17}).map(function(e){return e.number});return t.length===6?t:null},Vb=function(n){var t=n.filter(function(o){return o.type===17}).map(function(o){return o.number}),e=t[0],A=t[1];t[2],t[3];var i=t[4],r=t[5];t[6],t[7],t[8],t[9],t[10],t[11];var s=t[12],a=t[13];return t[14],t[15],t.length===16?[e,A,i,r,s,a]:null},zb={matrix:kb,matrix3d:Vb},cp={type:16,number:50,flags:ua},Kb=[cp,cp],Wb={name:"transform-origin",initialValue:"50% 50%",prefix:!0,type:1,parse:function(n,t){var e=t.filter(Ie);return e.length!==2?Kb:[e[0],e[1]]}},Xb={name:"visible",initialValue:"none",prefix:!1,type:2,parse:function(n,t){switch(t){case"hidden":return 1;case"collapse":return 2;case"visible":default:return 0}}},Gs;(function(n){n.NORMAL="normal",n.BREAK_ALL="break-all",n.KEEP_ALL="keep-all"})(Gs||(Gs={}));var Yb={name:"word-break",initialValue:"normal",prefix:!1,type:2,parse:function(n,t){switch(t){case"break-all":return Gs.BREAK_ALL;case"keep-all":return Gs.KEEP_ALL;case"normal":default:return Gs.NORMAL}}},Jb={name:"z-index",initialValue:"auto",prefix:!1,type:0,parse:function(n,t){if(t.type===20)return{auto:!0,order:0};if(rs(t))return{auto:!1,order:t.number};throw new Error("Invalid z-index number parsed")}},g0={name:"time",parse:function(n,t){if(t.type===15)switch(t.unit.toLowerCase()){case"s":return 1e3*t.number;case"ms":return t.number}throw new Error("Unsupported time type")}},Zb={name:"opacity",initialValue:"1",type:0,prefix:!1,parse:function(n,t){return rs(t)?t.number:1}},qb={name:"text-decoration-color",initialValue:"transparent",prefix:!1,type:3,format:"color"},jb={name:"text-decoration-line",initialValue:"none",prefix:!1,type:1,parse:function(n,t){return t.filter(le).map(function(e){switch(e.value){case"underline":return 1;case"overline":return 2;case"line-through":return 3;case"none":return 4}return 0}).filter(function(e){return e!==0})}},$b={name:"font-family",initialValue:"",prefix:!1,type:1,parse:function(n,t){var e=[],A=[];return t.forEach(function(i){switch(i.type){case 20:case 0:e.push(i.value);break;case 17:e.push(i.number.toString());break;case 4:A.push(e.join(" ")),e.length=0;break}}),e.length&&A.push(e.join(" ")),A.map(function(i){return i.indexOf(" ")===-1?i:"'"+i+"'"})}},tF={name:"font-size",initialValue:"0",prefix:!1,type:3,format:"length"},eF={name:"font-weight",initialValue:"normal",type:0,prefix:!1,parse:function(n,t){if(rs(t))return t.number;if(le(t))switch(t.value){case"bold":return 700;case"normal":default:return 400}return 400}},AF={name:"font-variant",initialValue:"none",type:1,prefix:!1,parse:function(n,t){return t.filter(le).map(function(e){return e.value})}},nF={name:"font-style",initialValue:"normal",prefix:!1,type:2,parse:function(n,t){switch(t){case"oblique":return"oblique";case"italic":return"italic";case"normal":default:return"normal"}}},He=function(n,t){return(n&t)!==0},iF={name:"content",initialValue:"none",type:1,prefix:!1,parse:function(n,t){if(t.length===0)return[];var e=t[0];return e.type===20&&e.value==="none"?[]:t}},rF={name:"counter-increment",initialValue:"none",prefix:!0,type:1,parse:function(n,t){if(t.length===0)return null;var e=t[0];if(e.type===20&&e.value==="none")return null;for(var A=[],i=t.filter($m),r=0;r<i.length;r++){var s=i[r],a=i[r+1];if(s.type===20){var o=a&&rs(a)?a.number:1;A.push({counter:s.value,increment:o})}}return A}},sF={name:"counter-reset",initialValue:"none",prefix:!0,type:1,parse:function(n,t){if(t.length===0)return[];for(var e=[],A=t.filter($m),i=0;i<A.length;i++){var r=A[i],s=A[i+1];if(le(r)&&r.value!=="none"){var a=s&&rs(s)?s.number:0;e.push({counter:r.value,reset:a})}}return e}},aF={name:"duration",initialValue:"0s",prefix:!1,type:1,parse:function(n,t){return t.filter(ha).map(function(e){return g0.parse(n,e)})}},oF={name:"quotes",initialValue:"none",prefix:!0,type:1,parse:function(n,t){if(t.length===0)return null;var e=t[0];if(e.type===20&&e.value==="none")return null;var A=[],i=t.filter(RU);if(i.length%2!==0)return null;for(var r=0;r<i.length;r+=2){var s=i[r].value,a=i[r+1].value;A.push({open:s,close:a})}return A}},up=function(n,t,e){if(!n)return"";var A=n[Math.min(t,n.length-1)];return A?e?A.open:A.close:""},lF={name:"box-shadow",initialValue:"none",type:1,prefix:!1,parse:function(n,t){return t.length===1&&Yu(t[0],"none")?[]:dn(t).map(function(e){for(var A={color:255,offsetX:Ye,offsetY:Ye,blur:Ye,spread:Ye,inset:!1},i=0,r=0;r<e.length;r++){var s=e[r];Yu(s,"inset")?A.inset=!0:vi(s)?(i===0?A.offsetX=s:i===1?A.offsetY=s:i===2?A.blur=s:A.spread=s,i++):A.color=di.parse(n,s)}return A})}},cF={name:"paint-order",initialValue:"normal",prefix:!1,type:1,parse:function(n,t){var e=[0,1,2],A=[];return t.filter(le).forEach(function(i){switch(i.value){case"stroke":A.push(1);break;case"fill":A.push(0);break;case"markers":A.push(2);break}}),e.forEach(function(i){A.indexOf(i)===-1&&A.push(i)}),A}},uF={name:"-webkit-text-stroke-color",initialValue:"currentcolor",prefix:!1,type:3,format:"color"},hF={name:"-webkit-text-stroke-width",initialValue:"0",type:0,prefix:!1,parse:function(n,t){return ha(t)?t.number:0}},fF=function(){function n(t,e){var A,i;this.animationDuration=St(t,aF,e.animationDuration),this.backgroundClip=St(t,PU,e.backgroundClip),this.backgroundColor=St(t,HU,e.backgroundColor),this.backgroundImage=St(t,YU,e.backgroundImage),this.backgroundOrigin=St(t,JU,e.backgroundOrigin),this.backgroundPosition=St(t,ZU,e.backgroundPosition),this.backgroundRepeat=St(t,qU,e.backgroundRepeat),this.backgroundSize=St(t,$U,e.backgroundSize),this.borderTopColor=St(t,eb,e.borderTopColor),this.borderRightColor=St(t,Ab,e.borderRightColor),this.borderBottomColor=St(t,nb,e.borderBottomColor),this.borderLeftColor=St(t,ib,e.borderLeftColor),this.borderTopLeftRadius=St(t,rb,e.borderTopLeftRadius),this.borderTopRightRadius=St(t,sb,e.borderTopRightRadius),this.borderBottomRightRadius=St(t,ab,e.borderBottomRightRadius),this.borderBottomLeftRadius=St(t,ob,e.borderBottomLeftRadius),this.borderTopStyle=St(t,lb,e.borderTopStyle),this.borderRightStyle=St(t,cb,e.borderRightStyle),this.borderBottomStyle=St(t,ub,e.borderBottomStyle),this.borderLeftStyle=St(t,hb,e.borderLeftStyle),this.borderTopWidth=St(t,fb,e.borderTopWidth),this.borderRightWidth=St(t,db,e.borderRightWidth),this.borderBottomWidth=St(t,pb,e.borderBottomWidth),this.borderLeftWidth=St(t,gb,e.borderLeftWidth),this.boxShadow=St(t,lF,e.boxShadow),this.color=St(t,mb,e.color),this.direction=St(t,Bb,e.direction),this.display=St(t,_b,e.display),this.float=St(t,wb,e.cssFloat),this.fontFamily=St(t,$b,e.fontFamily),this.fontSize=St(t,tF,e.fontSize),this.fontStyle=St(t,nF,e.fontStyle),this.fontVariant=St(t,AF,e.fontVariant),this.fontWeight=St(t,eF,e.fontWeight),this.letterSpacing=St(t,Cb,e.letterSpacing),this.lineBreak=St(t,xb,e.lineBreak),this.lineHeight=St(t,yb,e.lineHeight),this.listStyleImage=St(t,Eb,e.listStyleImage),this.listStylePosition=St(t,Mb,e.listStylePosition),this.listStyleType=St(t,Ju,e.listStyleType),this.marginTop=St(t,Sb,e.marginTop),this.marginRight=St(t,Ub,e.marginRight),this.marginBottom=St(t,bb,e.marginBottom),this.marginLeft=St(t,Fb,e.marginLeft),this.opacity=St(t,Zb,e.opacity);var r=St(t,Tb,e.overflow);this.overflowX=r[0],this.overflowY=r[r.length>1?1:0],this.overflowWrap=St(t,Qb,e.overflowWrap),this.paddingTop=St(t,Ib,e.paddingTop),this.paddingRight=St(t,Rb,e.paddingRight),this.paddingBottom=St(t,Lb,e.paddingBottom),this.paddingLeft=St(t,Db,e.paddingLeft),this.paintOrder=St(t,cF,e.paintOrder),this.position=St(t,Hb,e.position),this.textAlign=St(t,Pb,e.textAlign),this.textDecorationColor=St(t,qb,(A=e.textDecorationColor)!==null&&A!==void 0?A:e.color),this.textDecorationLine=St(t,jb,(i=e.textDecorationLine)!==null&&i!==void 0?i:e.textDecoration),this.textShadow=St(t,Ob,e.textShadow),this.textTransform=St(t,Nb,e.textTransform),this.transform=St(t,Gb,e.transform),this.transformOrigin=St(t,Wb,e.transformOrigin),this.visibility=St(t,Xb,e.visibility),this.webkitTextStrokeColor=St(t,uF,e.webkitTextStrokeColor),this.webkitTextStrokeWidth=St(t,hF,e.webkitTextStrokeWidth),this.wordBreak=St(t,Yb,e.wordBreak),this.zIndex=St(t,Jb,e.zIndex)}return n.prototype.isVisible=function(){return this.display>0&&this.opacity>0&&this.visibility===0},n.prototype.isTransparent=function(){return pi(this.backgroundColor)},n.prototype.isTransformed=function(){return this.transform!==null},n.prototype.isPositioned=function(){return this.position!==0},n.prototype.isPositionedWithZIndex=function(){return this.isPositioned()&&!this.zIndex.auto},n.prototype.isFloating=function(){return this.float!==0},n.prototype.isInlineLevel=function(){return He(this.display,4)||He(this.display,33554432)||He(this.display,268435456)||He(this.display,536870912)||He(this.display,67108864)||He(this.display,134217728)},n}(),dF=function(){function n(t,e){this.content=St(t,iF,e.content),this.quotes=St(t,oF,e.quotes)}return n}(),hp=function(){function n(t,e){this.counterIncrement=St(t,rF,e.counterIncrement),this.counterReset=St(t,sF,e.counterReset)}return n}(),St=function(n,t,e){var A=new qm,i=e!==null&&typeof e<"u"?e.toString():t.initialValue;A.write(i);var r=new jm(A.read());switch(t.type){case 2:var s=r.parseComponentValue();return t.parse(n,le(s)?s.value:t.initialValue);case 0:return t.parse(n,r.parseComponentValue());case 1:return t.parse(n,r.parseComponentValues());case 4:return r.parseComponentValue();case 3:switch(t.format){case"angle":return sl.parse(n,r.parseComponentValue());case"color":return di.parse(n,r.parseComponentValue());case"image":return Xh.parse(n,r.parseComponentValue());case"length":var a=r.parseComponentValue();return vi(a)?a:Ye;case"length-percentage":var o=r.parseComponentValue();return Ie(o)?o:Ye;case"time":return g0.parse(n,r.parseComponentValue())}break}},pF="data-html2canvas-debug",gF=function(n){var t=n.getAttribute(pF);switch(t){case"all":return 1;case"clone":return 2;case"parse":return 3;case"render":return 4;default:return 0}},Zu=function(n,t){var e=gF(n);return e===1||t===e},pn=function(){function n(t,e){if(this.context=t,this.textNodes=[],this.elements=[],this.flags=0,Zu(e,3))debugger;this.styles=new fF(t,window.getComputedStyle(e,null)),$u(e)&&(this.styles.animationDuration.some(function(A){return A>0})&&(e.style.animationDuration="0s"),this.styles.transform!==null&&(e.style.transform="none")),this.bounds=il(this.context,e),Zu(e,4)&&(this.flags|=16)}return n}(),mF="AAAAAAAAAAAAEA4AGBkAAFAaAAACAAAAAAAIABAAGAAwADgACAAQAAgAEAAIABAACAAQAAgAEAAIABAACAAQAAgAEAAIABAAQABIAEQATAAIABAACAAQAAgAEAAIABAAVABcAAgAEAAIABAACAAQAGAAaABwAHgAgACIAI4AlgAIABAAmwCjAKgAsAC2AL4AvQDFAMoA0gBPAVYBWgEIAAgACACMANoAYgFkAWwBdAF8AX0BhQGNAZUBlgGeAaMBlQGWAasBswF8AbsBwwF0AcsBYwHTAQgA2wG/AOMBdAF8AekB8QF0AfkB+wHiAHQBfAEIAAMC5gQIAAsCEgIIAAgAFgIeAggAIgIpAggAMQI5AkACygEIAAgASAJQAlgCYAIIAAgACAAKBQoFCgUTBRMFGQUrBSsFCAAIAAgACAAIAAgACAAIAAgACABdAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABoAmgCrwGvAQgAbgJ2AggAHgEIAAgACADnAXsCCAAIAAgAgwIIAAgACAAIAAgACACKAggAkQKZAggAPADJAAgAoQKkAqwCsgK6AsICCADJAggA0AIIAAgACAAIANYC3gIIAAgACAAIAAgACABAAOYCCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAkASoB+QIEAAgACAA8AEMCCABCBQgACABJBVAFCAAIAAgACAAIAAgACAAIAAgACABTBVoFCAAIAFoFCABfBWUFCAAIAAgACAAIAAgAbQUIAAgACAAIAAgACABzBXsFfQWFBYoFigWKBZEFigWKBYoFmAWfBaYFrgWxBbkFCAAIAAgACAAIAAgACAAIAAgACAAIAMEFCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAMgFCADQBQgACAAIAAgACAAIAAgACAAIAAgACAAIAO4CCAAIAAgAiQAIAAgACABAAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAD0AggACAD8AggACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIANYFCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAMDvwAIAAgAJAIIAAgACAAIAAgACAAIAAgACwMTAwgACAB9BOsEGwMjAwgAKwMyAwsFYgE3A/MEPwMIAEUDTQNRAwgAWQOsAGEDCAAIAAgACAAIAAgACABpAzQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFIQUoBSwFCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABtAwgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABMAEwACAAIAAgACAAIABgACAAIAAgACAC/AAgACAAyAQgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACACAAIAAwAAgACAAIAAgACAAIAAgACAAIAAAARABIAAgACAAIABQASAAIAAgAIABwAEAAjgCIABsAqAC2AL0AigDQAtwC+IJIQqVAZUBWQqVAZUBlQGVAZUBlQGrC5UBlQGVAZUBlQGVAZUBlQGVAXsKlQGVAbAK6wsrDGUMpQzlDJUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAfAKAAuZA64AtwCJALoC6ADwAAgAuACgA/oEpgO6AqsD+AAIAAgAswMIAAgACAAIAIkAuwP5AfsBwwPLAwgACAAIAAgACADRA9kDCAAIAOED6QMIAAgACAAIAAgACADuA/YDCAAIAP4DyQAIAAgABgQIAAgAXQAOBAgACAAIAAgACAAIABMECAAIAAgACAAIAAgACAD8AAQBCAAIAAgAGgQiBCoECAExBAgAEAEIAAgACAAIAAgACAAIAAgACAAIAAgACAA4BAgACABABEYECAAIAAgATAQYAQgAVAQIAAgACAAIAAgACAAIAAgACAAIAFoECAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAOQEIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAB+BAcACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAEABhgSMBAgACAAIAAgAlAQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAwAEAAQABAADAAMAAwADAAQABAAEAAQABAAEAAQABHATAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAdQMIAAgACAAIAAgACAAIAMkACAAIAAgAfQMIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACACFA4kDCAAIAAgACAAIAOcBCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAIcDCAAIAAgACAAIAAgACAAIAAgACAAIAJEDCAAIAAgACADFAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABgBAgAZgQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAbAQCBXIECAAIAHkECAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABAAJwEQACjBKoEsgQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAC6BMIECAAIAAgACAAIAAgACABmBAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAxwQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAGYECAAIAAgAzgQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAigWKBYoFigWKBYoFigWKBd0FXwUIAOIF6gXxBYoF3gT5BQAGCAaKBYoFigWKBYoFigWKBYoFigWKBYoFigXWBIoFigWKBYoFigWKBYoFigWKBYsFEAaKBYoFigWKBYoFigWKBRQGCACKBYoFigWKBQgACAAIANEECAAIABgGigUgBggAJgYIAC4GMwaKBYoF0wQ3Bj4GigWKBYoFigWKBYoFigWKBYoFigWKBYoFigUIAAgACAAIAAgACAAIAAgAigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWLBf///////wQABAAEAAQABAAEAAQABAAEAAQAAwAEAAQAAgAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAQADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAUAAAAFAAUAAAAFAAUAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUAAQAAAAUABQAFAAUABQAFAAAAAAAFAAUAAAAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAFAAUAAQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABwAFAAUABQAFAAAABwAHAAcAAAAHAAcABwAFAAEAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAFAAcABwAFAAUAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAQABAAAAAAAAAAAAAAAFAAUABQAFAAAABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAHAAcABwAHAAcAAAAHAAcAAAAAAAUABQAHAAUAAQAHAAEABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABwABAAUABQAFAAUAAAAAAAAAAAAAAAEAAQABAAEAAQABAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABwAFAAUAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUAAQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABQANAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAEAAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAABQAHAAUABQAFAAAAAAAAAAcABQAFAAUABQAFAAQABAAEAAQABAAEAAQABAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUAAAAFAAUABQAFAAUAAAAFAAUABQAAAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAAAAAAAAAAAAUABQAFAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAHAAUAAAAHAAcABwAFAAUABQAFAAUABQAFAAUABwAHAAcABwAFAAcABwAAAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABwAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAUABwAHAAUABQAFAAUAAAAAAAcABwAAAAAABwAHAAUAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAABQAFAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAABwAHAAcABQAFAAAAAAAAAAAABQAFAAAAAAAFAAUABQAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAFAAUABQAFAAUAAAAFAAUABwAAAAcABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAFAAUABwAFAAUABQAFAAAAAAAHAAcAAAAAAAcABwAFAAAAAAAAAAAAAAAAAAAABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAcABwAAAAAAAAAHAAcABwAAAAcABwAHAAUAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAABQAHAAcABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABwAHAAcABwAAAAUABQAFAAAABQAFAAUABQAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAcABQAHAAcABQAHAAcAAAAFAAcABwAAAAcABwAFAAUAAAAAAAAAAAAAAAAAAAAFAAUAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAUABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAFAAcABwAFAAUABQAAAAUAAAAHAAcABwAHAAcABwAHAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAHAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAABwAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAUAAAAFAAAAAAAAAAAABwAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABwAFAAUABQAFAAUAAAAFAAUAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABwAFAAUABQAFAAUABQAAAAUABQAHAAcABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABQAFAAAAAAAAAAAABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAcABQAFAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAHAAUABQAFAAUABQAFAAUABwAHAAcABwAHAAcABwAHAAUABwAHAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABwAHAAcABwAFAAUABwAHAAcAAAAAAAAAAAAHAAcABQAHAAcABwAHAAcABwAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAcABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABQAHAAUABQAFAAUABQAFAAUAAAAFAAAABQAAAAAABQAFAAUABQAFAAUABQAFAAcABwAHAAcABwAHAAUABQAFAAUABQAFAAUABQAFAAUAAAAAAAUABQAFAAUABQAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABwAFAAcABwAHAAcABwAFAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAUABQAFAAUABwAHAAUABQAHAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAcABQAFAAcABwAHAAUABwAFAAUABQAHAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAcABwAHAAcABwAHAAUABQAFAAUABQAFAAUABQAHAAcABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAcABQAFAAUABQAFAAUABQAAAAAAAAAAAAUAAAAAAAAAAAAAAAAABQAAAAAABwAFAAUAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUAAAAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAABQAAAAAAAAAFAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAUABQAHAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAHAAcABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAHAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAcABwAFAAUABQAFAAcABwAFAAUABwAHAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAcABwAFAAUABwAHAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAFAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAFAAUABQAAAAAABQAFAAAAAAAAAAAAAAAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABQAFAAcABwAAAAAAAAAAAAAABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAFAAcABwAFAAcABwAAAAcABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAAAAAAAAAAAAAAAAAFAAUABQAAAAUABQAAAAAAAAAAAAAABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABQAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABwAFAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAcABQAFAAUABQAFAAUABQAFAAUABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAHAAcABQAHAAUABQAAAAAAAAAAAAAAAAAFAAAABwAHAAcABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABwAHAAcABwAAAAAABwAHAAAAAAAHAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAAAAAAFAAUABQAFAAUABQAFAAAAAAAAAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAFAAUABQAFAAUABwAHAAUABQAFAAcABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAHAAcABQAFAAUABQAFAAUABwAFAAcABwAFAAcABQAFAAcABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAHAAcABQAFAAUABQAAAAAABwAHAAcABwAFAAUABwAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAHAAUABQAFAAUABQAFAAUABQAHAAcABQAHAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABwAFAAcABwAFAAUABQAFAAUABQAHAAUAAAAAAAAAAAAAAAAAAAAAAAcABwAFAAUABQAFAAcABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAFAAUABQAFAAUABQAHAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAFAAAAAAAFAAUABwAHAAcABwAFAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABwAHAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABQAFAAUABQAFAAUABQAAAAUABQAFAAUABQAFAAcABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAAAHAAUABQAFAAUABQAFAAUABwAFAAUABwAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUAAAAAAAAABQAAAAUABQAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAHAAcAAAAFAAUAAAAHAAcABQAHAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABwAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAAAAAAAAAAAAAAAAAAABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAUABQAFAAAAAAAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAABQAFAAUABQAFAAUABQAAAAUABQAAAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAFAAUABQAFAAUADgAOAA4ADgAOAA4ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAAAAAAAAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAMAAwADAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkAAAAAAAAAAAAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAAAAAAAAAAAAsADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwACwAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAADgAOAA4AAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAAAA4ADgAOAA4ADgAOAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAAAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAAAA4AAAAOAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAADgAAAAAAAAAAAA4AAAAOAAAAAAAAAAAADgAOAA4AAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAAAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAA4ADgAOAA4ADgAOAA4ADgAOAAAADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4AAAAAAAAAAAAAAAAAAAAAAA4ADgAOAA4ADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAOAA4ADgAOAA4ADgAAAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAAAAAAAAA=",fp="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",bs=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(var ao=0;ao<fp.length;ao++)bs[fp.charCodeAt(ao)]=ao;var BF=function(n){var t=n.length*.75,e=n.length,A,i=0,r,s,a,o;n[n.length-1]==="="&&(t--,n[n.length-2]==="="&&t--);var l=typeof ArrayBuffer<"u"&&typeof Uint8Array<"u"&&typeof Uint8Array.prototype.slice<"u"?new ArrayBuffer(t):new Array(t),c=Array.isArray(l)?l:new Uint8Array(l);for(A=0;A<e;A+=4)r=bs[n.charCodeAt(A)],s=bs[n.charCodeAt(A+1)],a=bs[n.charCodeAt(A+2)],o=bs[n.charCodeAt(A+3)],c[i++]=r<<2|s>>4,c[i++]=(s&15)<<4|a>>2,c[i++]=(a&3)<<6|o&63;return l},_F=function(n){for(var t=n.length,e=[],A=0;A<t;A+=2)e.push(n[A+1]<<8|n[A]);return e},vF=function(n){for(var t=n.length,e=[],A=0;A<t;A+=4)e.push(n[A+3]<<24|n[A+2]<<16|n[A+1]<<8|n[A]);return e},Ki=5,Yh=11,gc=2,wF=Yh-Ki,m0=65536>>Ki,CF=1<<Ki,mc=CF-1,xF=1024>>Ki,yF=m0+xF,EF=yF,MF=32,SF=EF+MF,UF=65536>>Yh,bF=1<<wF,FF=bF-1,dp=function(n,t,e){return n.slice?n.slice(t,e):new Uint16Array(Array.prototype.slice.call(n,t,e))},TF=function(n,t,e){return n.slice?n.slice(t,e):new Uint32Array(Array.prototype.slice.call(n,t,e))},QF=function(n,t){var e=BF(n),A=Array.isArray(e)?vF(e):new Uint32Array(e),i=Array.isArray(e)?_F(e):new Uint16Array(e),r=24,s=dp(i,r/2,A[4]/2),a=A[5]===2?dp(i,(r+A[4])/2):TF(A,Math.ceil((r+A[4])/4));return new IF(A[0],A[1],A[2],A[3],s,a)},IF=function(){function n(t,e,A,i,r,s){this.initialValue=t,this.errorValue=e,this.highStart=A,this.highValueIndex=i,this.index=r,this.data=s}return n.prototype.get=function(t){var e;if(t>=0){if(t<55296||t>56319&&t<=65535)return e=this.index[t>>Ki],e=(e<<gc)+(t&mc),this.data[e];if(t<=65535)return e=this.index[m0+(t-55296>>Ki)],e=(e<<gc)+(t&mc),this.data[e];if(t<this.highStart)return e=SF-UF+(t>>Yh),e=this.index[e],e+=t>>Ki&FF,e=this.index[e],e=(e<<gc)+(t&mc),this.data[e];if(t<=1114111)return this.data[this.highValueIndex]}return this.errorValue},n}(),pp="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",RF=typeof Uint8Array>"u"?[]:new Uint8Array(256);for(var oo=0;oo<pp.length;oo++)RF[pp.charCodeAt(oo)]=oo;var LF=1,Bc=2,_c=3,gp=4,mp=5,DF=7,Bp=8,vc=9,wc=10,_p=11,vp=12,wp=13,Cp=14,Cc=15,PF=function(n){for(var t=[],e=0,A=n.length;e<A;){var i=n.charCodeAt(e++);if(i>=55296&&i<=56319&&e<A){var r=n.charCodeAt(e++);(r&64512)===56320?t.push(((i&1023)<<10)+(r&1023)+65536):(t.push(i),e--)}else t.push(i)}return t},HF=function(){for(var n=[],t=0;t<arguments.length;t++)n[t]=arguments[t];if(String.fromCodePoint)return String.fromCodePoint.apply(String,n);var e=n.length;if(!e)return"";for(var A=[],i=-1,r="";++i<e;){var s=n[i];s<=65535?A.push(s):(s-=65536,A.push((s>>10)+55296,s%1024+56320)),(i+1===e||A.length>16384)&&(r+=String.fromCharCode.apply(String,A),A.length=0)}return r},OF=QF(mF),PA="×",xc="÷",NF=function(n){return OF.get(n)},GF=function(n,t,e){var A=e-2,i=t[A],r=t[e-1],s=t[e];if(r===Bc&&s===_c)return PA;if(r===Bc||r===_c||r===gp||s===Bc||s===_c||s===gp)return xc;if(r===Bp&&[Bp,vc,_p,vp].indexOf(s)!==-1||(r===_p||r===vc)&&(s===vc||s===wc)||(r===vp||r===wc)&&s===wc||s===wp||s===mp||s===DF||r===LF)return PA;if(r===wp&&s===Cp){for(;i===mp;)i=t[--A];if(i===Cp)return PA}if(r===Cc&&s===Cc){for(var a=0;i===Cc;)a++,i=t[--A];if(a%2===0)return PA}return xc},kF=function(n){var t=PF(n),e=t.length,A=0,i=0,r=t.map(NF);return{next:function(){if(A>=e)return{done:!0,value:null};for(var s=PA;A<e&&(s=GF(t,r,++A))===PA;);if(s!==PA||A===e){var a=HF.apply(null,t.slice(i,A));return i=A,{value:a,done:!1}}return{done:!0,value:null}}}},VF=function(n){for(var t=kF(n),e=[],A;!(A=t.next()).done;)A.value&&e.push(A.value.slice());return e},zF=function(n){var t=123;if(n.createRange){var e=n.createRange();if(e.getBoundingClientRect){var A=n.createElement("boundtest");A.style.height=t+"px",A.style.display="block",n.body.appendChild(A),e.selectNode(A);var i=e.getBoundingClientRect(),r=Math.round(i.height);if(n.body.removeChild(A),r===t)return!0}}return!1},KF=function(n){var t=n.createElement("boundtest");t.style.width="50px",t.style.display="block",t.style.fontSize="12px",t.style.letterSpacing="0px",t.style.wordSpacing="0px",n.body.appendChild(t);var e=n.createRange();t.innerHTML=typeof"".repeat=="function"?"&#128104;".repeat(10):"";var A=t.firstChild,i=rl(A.data).map(function(o){return Se(o)}),r=0,s={},a=i.every(function(o,l){e.setStart(A,r),e.setEnd(A,r+o.length);var c=e.getBoundingClientRect();r+=o.length;var u=c.x>s.x||c.y>s.y;return s=c,l===0?!0:u});return n.body.removeChild(t),a},WF=function(){return typeof new Image().crossOrigin<"u"},XF=function(){return typeof new XMLHttpRequest().responseType=="string"},YF=function(n){var t=new Image,e=n.createElement("canvas"),A=e.getContext("2d");if(!A)return!1;t.src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'></svg>";try{A.drawImage(t,0,0),e.toDataURL()}catch{return!1}return!0},xp=function(n){return n[0]===0&&n[1]===255&&n[2]===0&&n[3]===255},JF=function(n){var t=n.createElement("canvas"),e=100;t.width=e,t.height=e;var A=t.getContext("2d");if(!A)return Promise.reject(!1);A.fillStyle="rgb(0, 255, 0)",A.fillRect(0,0,e,e);var i=new Image,r=t.toDataURL();i.src=r;var s=qu(e,e,0,0,i);return A.fillStyle="red",A.fillRect(0,0,e,e),yp(s).then(function(a){A.drawImage(a,0,0);var o=A.getImageData(0,0,e,e).data;A.fillStyle="red",A.fillRect(0,0,e,e);var l=n.createElement("div");return l.style.backgroundImage="url("+r+")",l.style.height=e+"px",xp(o)?yp(qu(e,e,0,0,l)):Promise.reject(!1)}).then(function(a){return A.drawImage(a,0,0),xp(A.getImageData(0,0,e,e).data)}).catch(function(){return!1})},qu=function(n,t,e,A,i){var r="http://www.w3.org/2000/svg",s=document.createElementNS(r,"svg"),a=document.createElementNS(r,"foreignObject");return s.setAttributeNS(null,"width",n.toString()),s.setAttributeNS(null,"height",t.toString()),a.setAttributeNS(null,"width","100%"),a.setAttributeNS(null,"height","100%"),a.setAttributeNS(null,"x",e.toString()),a.setAttributeNS(null,"y",A.toString()),a.setAttributeNS(null,"externalResourcesRequired","true"),s.appendChild(a),a.appendChild(i),s},yp=function(n){return new Promise(function(t,e){var A=new Image;A.onload=function(){return t(A)},A.onerror=e,A.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(new XMLSerializer().serializeToString(n))})},Xe={get SUPPORT_RANGE_BOUNDS(){var n=zF(document);return Object.defineProperty(Xe,"SUPPORT_RANGE_BOUNDS",{value:n}),n},get SUPPORT_WORD_BREAKING(){var n=Xe.SUPPORT_RANGE_BOUNDS&&KF(document);return Object.defineProperty(Xe,"SUPPORT_WORD_BREAKING",{value:n}),n},get SUPPORT_SVG_DRAWING(){var n=YF(document);return Object.defineProperty(Xe,"SUPPORT_SVG_DRAWING",{value:n}),n},get SUPPORT_FOREIGNOBJECT_DRAWING(){var n=typeof Array.from=="function"&&typeof window.fetch=="function"?JF(document):Promise.resolve(!1);return Object.defineProperty(Xe,"SUPPORT_FOREIGNOBJECT_DRAWING",{value:n}),n},get SUPPORT_CORS_IMAGES(){var n=WF();return Object.defineProperty(Xe,"SUPPORT_CORS_IMAGES",{value:n}),n},get SUPPORT_RESPONSE_TYPE(){var n=XF();return Object.defineProperty(Xe,"SUPPORT_RESPONSE_TYPE",{value:n}),n},get SUPPORT_CORS_XHR(){var n="withCredentials"in new XMLHttpRequest;return Object.defineProperty(Xe,"SUPPORT_CORS_XHR",{value:n}),n},get SUPPORT_NATIVE_TEXT_SEGMENTATION(){var n=!!(typeof Intl<"u"&&Intl.Segmenter);return Object.defineProperty(Xe,"SUPPORT_NATIVE_TEXT_SEGMENTATION",{value:n}),n}},ks=function(){function n(t,e){this.text=t,this.bounds=e}return n}(),ZF=function(n,t,e,A){var i=$F(t,e),r=[],s=0;return i.forEach(function(a){if(e.textDecorationLine.length||a.trim().length>0)if(Xe.SUPPORT_RANGE_BOUNDS){var o=Ep(A,s,a.length).getClientRects();if(o.length>1){var l=Jh(a),c=0;l.forEach(function(h){r.push(new ks(h,Nn.fromDOMRectList(n,Ep(A,c+s,h.length).getClientRects()))),c+=h.length})}else r.push(new ks(a,Nn.fromDOMRectList(n,o)))}else{var u=A.splitText(a.length);r.push(new ks(a,qF(n,A))),A=u}else Xe.SUPPORT_RANGE_BOUNDS||(A=A.splitText(a.length));s+=a.length}),r},qF=function(n,t){var e=t.ownerDocument;if(e){var A=e.createElement("html2canvaswrapper");A.appendChild(t.cloneNode(!0));var i=t.parentNode;if(i){i.replaceChild(A,t);var r=il(n,A);return A.firstChild&&i.replaceChild(A.firstChild,A),r}}return Nn.EMPTY},Ep=function(n,t,e){var A=n.ownerDocument;if(!A)throw new Error("Node has no owner document");var i=A.createRange();return i.setStart(n,t),i.setEnd(n,t+e),i},Jh=function(n){if(Xe.SUPPORT_NATIVE_TEXT_SEGMENTATION){var t=new Intl.Segmenter(void 0,{granularity:"grapheme"});return Array.from(t.segment(n)).map(function(e){return e.segment})}return VF(n)},jF=function(n,t){if(Xe.SUPPORT_NATIVE_TEXT_SEGMENTATION){var e=new Intl.Segmenter(void 0,{granularity:"word"});return Array.from(e.segment(n)).map(function(A){return A.segment})}return eT(n,t)},$F=function(n,t){return t.letterSpacing!==0?Jh(n):jF(n,t)},tT=[32,160,4961,65792,65793,4153,4241],eT=function(n,t){for(var e=US(n,{lineBreak:t.lineBreak,wordBreak:t.overflowWrap==="break-word"?"break-word":t.wordBreak}),A=[],i,r=function(){if(i.value){var s=i.value.slice(),a=rl(s),o="";a.forEach(function(l){tT.indexOf(l)===-1?o+=Se(l):(o.length&&A.push(o),A.push(Se(l)),o="")}),o.length&&A.push(o)}};!(i=e.next()).done;)r();return A},AT=function(){function n(t,e,A){this.text=nT(e.data,A.textTransform),this.textBounds=ZF(t,this.text,A,e)}return n}(),nT=function(n,t){switch(t){case 1:return n.toLowerCase();case 3:return n.replace(iT,rT);case 2:return n.toUpperCase();default:return n}},iT=/(^|\s|:|-|\(|\))([a-z])/g,rT=function(n,t,e){return n.length>0?t+e.toUpperCase():n},B0=function(n){en(t,n);function t(e,A){var i=n.call(this,e,A)||this;return i.src=A.currentSrc||A.src,i.intrinsicWidth=A.naturalWidth,i.intrinsicHeight=A.naturalHeight,i.context.cache.addImage(i.src),i}return t}(pn),_0=function(n){en(t,n);function t(e,A){var i=n.call(this,e,A)||this;return i.canvas=A,i.intrinsicWidth=A.width,i.intrinsicHeight=A.height,i}return t}(pn),v0=function(n){en(t,n);function t(e,A){var i=n.call(this,e,A)||this,r=new XMLSerializer,s=il(e,A);return A.setAttribute("width",s.width+"px"),A.setAttribute("height",s.height+"px"),i.svg="data:image/svg+xml,"+encodeURIComponent(r.serializeToString(A)),i.intrinsicWidth=A.width.baseVal.value,i.intrinsicHeight=A.height.baseVal.value,i.context.cache.addImage(i.svg),i}return t}(pn),w0=function(n){en(t,n);function t(e,A){var i=n.call(this,e,A)||this;return i.value=A.value,i}return t}(pn),ju=function(n){en(t,n);function t(e,A){var i=n.call(this,e,A)||this;return i.start=A.start,i.reversed=typeof A.reversed=="boolean"&&A.reversed===!0,i}return t}(pn),sT=[{type:15,flags:0,unit:"px",number:3}],aT=[{type:16,flags:0,number:50}],oT=function(n){return n.width>n.height?new Nn(n.left+(n.width-n.height)/2,n.top,n.height,n.height):n.width<n.height?new Nn(n.left,n.top+(n.height-n.width)/2,n.width,n.width):n},lT=function(n){var t=n.type===cT?new Array(n.value.length+1).join("•"):n.value;return t.length===0?n.placeholder||"":t},Go="checkbox",ko="radio",cT="password",Mp=707406591,Zh=function(n){en(t,n);function t(e,A){var i=n.call(this,e,A)||this;switch(i.type=A.type.toLowerCase(),i.checked=A.checked,i.value=lT(A),(i.type===Go||i.type===ko)&&(i.styles.backgroundColor=3739148031,i.styles.borderTopColor=i.styles.borderRightColor=i.styles.borderBottomColor=i.styles.borderLeftColor=2779096575,i.styles.borderTopWidth=i.styles.borderRightWidth=i.styles.borderBottomWidth=i.styles.borderLeftWidth=1,i.styles.borderTopStyle=i.styles.borderRightStyle=i.styles.borderBottomStyle=i.styles.borderLeftStyle=1,i.styles.backgroundClip=[0],i.styles.backgroundOrigin=[0],i.bounds=oT(i.bounds)),i.type){case Go:i.styles.borderTopRightRadius=i.styles.borderTopLeftRadius=i.styles.borderBottomRightRadius=i.styles.borderBottomLeftRadius=sT;break;case ko:i.styles.borderTopRightRadius=i.styles.borderTopLeftRadius=i.styles.borderBottomRightRadius=i.styles.borderBottomLeftRadius=aT;break}return i}return t}(pn),C0=function(n){en(t,n);function t(e,A){var i=n.call(this,e,A)||this,r=A.options[A.selectedIndex||0];return i.value=r&&r.text||"",i}return t}(pn),x0=function(n){en(t,n);function t(e,A){var i=n.call(this,e,A)||this;return i.value=A.value,i}return t}(pn),y0=function(n){en(t,n);function t(e,A){var i=n.call(this,e,A)||this;i.src=A.src,i.width=parseInt(A.width,10)||0,i.height=parseInt(A.height,10)||0,i.backgroundColor=i.styles.backgroundColor;try{if(A.contentWindow&&A.contentWindow.document&&A.contentWindow.document.documentElement){i.tree=M0(e,A.contentWindow.document.documentElement);var r=A.contentWindow.document.documentElement?Ns(e,getComputedStyle(A.contentWindow.document.documentElement).backgroundColor):Dn.TRANSPARENT,s=A.contentWindow.document.body?Ns(e,getComputedStyle(A.contentWindow.document.body).backgroundColor):Dn.TRANSPARENT;i.backgroundColor=pi(r)?pi(s)?i.styles.backgroundColor:s:r}}catch{}return i}return t}(pn),uT=["OL","UL","MENU"],Eo=function(n,t,e,A){for(var i=t.firstChild,r=void 0;i;i=r)if(r=i.nextSibling,S0(i)&&i.data.trim().length>0)e.textNodes.push(new AT(n,i,e.styles));else if(Qr(i))if(T0(i)&&i.assignedNodes)i.assignedNodes().forEach(function(a){return Eo(n,a,e,A)});else{var s=E0(n,i);s.styles.isVisible()&&(hT(i,s,A)?s.flags|=4:fT(s.styles)&&(s.flags|=2),uT.indexOf(i.tagName)!==-1&&(s.flags|=8),e.elements.push(s),i.slot,i.shadowRoot?Eo(n,i.shadowRoot,s,A):!Vo(i)&&!U0(i)&&!zo(i)&&Eo(n,i,s,A))}},E0=function(n,t){return th(t)?new B0(n,t):b0(t)?new _0(n,t):U0(t)?new v0(n,t):dT(t)?new w0(n,t):pT(t)?new ju(n,t):gT(t)?new Zh(n,t):zo(t)?new C0(n,t):Vo(t)?new x0(n,t):F0(t)?new y0(n,t):new pn(n,t)},M0=function(n,t){var e=E0(n,t);return e.flags|=4,Eo(n,t,e,e),e},hT=function(n,t,e){return t.styles.isPositionedWithZIndex()||t.styles.opacity<1||t.styles.isTransformed()||qh(n)&&e.styles.isTransparent()},fT=function(n){return n.isPositioned()||n.isFloating()},S0=function(n){return n.nodeType===Node.TEXT_NODE},Qr=function(n){return n.nodeType===Node.ELEMENT_NODE},$u=function(n){return Qr(n)&&typeof n.style<"u"&&!Mo(n)},Mo=function(n){return typeof n.className=="object"},dT=function(n){return n.tagName==="LI"},pT=function(n){return n.tagName==="OL"},gT=function(n){return n.tagName==="INPUT"},mT=function(n){return n.tagName==="HTML"},U0=function(n){return n.tagName==="svg"},qh=function(n){return n.tagName==="BODY"},b0=function(n){return n.tagName==="CANVAS"},Sp=function(n){return n.tagName==="VIDEO"},th=function(n){return n.tagName==="IMG"},F0=function(n){return n.tagName==="IFRAME"},Up=function(n){return n.tagName==="STYLE"},BT=function(n){return n.tagName==="SCRIPT"},Vo=function(n){return n.tagName==="TEXTAREA"},zo=function(n){return n.tagName==="SELECT"},T0=function(n){return n.tagName==="SLOT"},bp=function(n){return n.tagName.indexOf("-")>0},_T=function(){function n(){this.counters={}}return n.prototype.getCounterValue=function(t){var e=this.counters[t];return e&&e.length?e[e.length-1]:1},n.prototype.getCounterValues=function(t){var e=this.counters[t];return e||[]},n.prototype.pop=function(t){var e=this;t.forEach(function(A){return e.counters[A].pop()})},n.prototype.parse=function(t){var e=this,A=t.counterIncrement,i=t.counterReset,r=!0;A!==null&&A.forEach(function(a){var o=e.counters[a.counter];o&&a.increment!==0&&(r=!1,o.length||o.push(1),o[Math.max(0,o.length-1)]+=a.increment)});var s=[];return r&&i.forEach(function(a){var o=e.counters[a.counter];s.push(a.counter),o||(o=e.counters[a.counter]=[]),o.push(a.reset)}),s},n}(),Fp={integers:[1e3,900,500,400,100,90,50,40,10,9,5,4,1],values:["M","CM","D","CD","C","XC","L","XL","X","IX","V","IV","I"]},Tp={integers:[9e3,8e3,7e3,6e3,5e3,4e3,3e3,2e3,1e3,900,800,700,600,500,400,300,200,100,90,80,70,60,50,40,30,20,10,9,8,7,6,5,4,3,2,1],values:["Ք","Փ","Ւ","Ց","Ր","Տ","Վ","Ս","Ռ","Ջ","Պ","Չ","Ո","Շ","Ն","Յ","Մ","Ճ","Ղ","Ձ","Հ","Կ","Ծ","Խ","Լ","Ի","Ժ","Թ","Ը","Է","Զ","Ե","Դ","Գ","Բ","Ա"]},vT={integers:[1e4,9e3,8e3,7e3,6e3,5e3,4e3,3e3,2e3,1e3,400,300,200,100,90,80,70,60,50,40,30,20,19,18,17,16,15,10,9,8,7,6,5,4,3,2,1],values:["י׳","ט׳","ח׳","ז׳","ו׳","ה׳","ד׳","ג׳","ב׳","א׳","ת","ש","ר","ק","צ","פ","ע","ס","נ","מ","ל","כ","יט","יח","יז","טז","טו","י","ט","ח","ז","ו","ה","ד","ג","ב","א"]},wT={integers:[1e4,9e3,8e3,7e3,6e3,5e3,4e3,3e3,2e3,1e3,900,800,700,600,500,400,300,200,100,90,80,70,60,50,40,30,20,10,9,8,7,6,5,4,3,2,1],values:["ჵ","ჰ","ჯ","ჴ","ხ","ჭ","წ","ძ","ც","ჩ","შ","ყ","ღ","ქ","ფ","ჳ","ტ","ს","რ","ჟ","პ","ო","ჲ","ნ","მ","ლ","კ","ი","თ","ჱ","ზ","ვ","ე","დ","გ","ბ","ა"]},wr=function(n,t,e,A,i,r){return n<t||n>e?aa(n,i,r.length>0):A.integers.reduce(function(s,a,o){for(;n>=a;)n-=a,s+=A.values[o];return s},"")+r},Q0=function(n,t,e,A){var i="";do e||n--,i=A(n)+i,n/=t;while(n*t>=t);return i},Me=function(n,t,e,A,i){var r=e-t+1;return(n<0?"-":"")+(Q0(Math.abs(n),r,A,function(s){return Se(Math.floor(s%r)+t)})+i)},Ti=function(n,t,e){e===void 0&&(e=". ");var A=t.length;return Q0(Math.abs(n),A,!1,function(i){return t[Math.floor(i%A)]})+e},Er=1,qn=2,jn=4,Fs=8,yn=function(n,t,e,A,i,r){if(n<-9999||n>9999)return aa(n,4,i.length>0);var s=Math.abs(n),a=i;if(s===0)return t[0]+a;for(var o=0;s>0&&o<=4;o++){var l=s%10;l===0&&He(r,Er)&&a!==""?a=t[l]+a:l>1||l===1&&o===0||l===1&&o===1&&He(r,qn)||l===1&&o===1&&He(r,jn)&&n>100||l===1&&o>1&&He(r,Fs)?a=t[l]+(o>0?e[o-1]:"")+a:l===1&&o>0&&(a=e[o-1]+a),s=Math.floor(s/10)}return(n<0?A:"")+a},Qp="十百千萬",Ip="拾佰仟萬",Rp="マイナス",yc="마이너스",aa=function(n,t,e){var A=e?". ":"",i=e?"、":"",r=e?", ":"",s=e?" ":"";switch(t){case 0:return"•"+s;case 1:return"◦"+s;case 2:return"◾"+s;case 5:var a=Me(n,48,57,!0,A);return a.length<4?"0"+a:a;case 4:return Ti(n,"〇一二三四五六七八九",i);case 6:return wr(n,1,3999,Fp,3,A).toLowerCase();case 7:return wr(n,1,3999,Fp,3,A);case 8:return Me(n,945,969,!1,A);case 9:return Me(n,97,122,!1,A);case 10:return Me(n,65,90,!1,A);case 11:return Me(n,1632,1641,!0,A);case 12:case 49:return wr(n,1,9999,Tp,3,A);case 35:return wr(n,1,9999,Tp,3,A).toLowerCase();case 13:return Me(n,2534,2543,!0,A);case 14:case 30:return Me(n,6112,6121,!0,A);case 15:return Ti(n,"子丑寅卯辰巳午未申酉戌亥",i);case 16:return Ti(n,"甲乙丙丁戊己庚辛壬癸",i);case 17:case 48:return yn(n,"零一二三四五六七八九",Qp,"負",i,qn|jn|Fs);case 47:return yn(n,"零壹貳參肆伍陸柒捌玖",Ip,"負",i,Er|qn|jn|Fs);case 42:return yn(n,"零一二三四五六七八九",Qp,"负",i,qn|jn|Fs);case 41:return yn(n,"零壹贰叁肆伍陆柒捌玖",Ip,"负",i,Er|qn|jn|Fs);case 26:return yn(n,"〇一二三四五六七八九","十百千万",Rp,i,0);case 25:return yn(n,"零壱弐参四伍六七八九","拾百千万",Rp,i,Er|qn|jn);case 31:return yn(n,"영일이삼사오육칠팔구","십백천만",yc,r,Er|qn|jn);case 33:return yn(n,"零一二三四五六七八九","十百千萬",yc,r,0);case 32:return yn(n,"零壹貳參四五六七八九","拾百千",yc,r,Er|qn|jn);case 18:return Me(n,2406,2415,!0,A);case 20:return wr(n,1,19999,wT,3,A);case 21:return Me(n,2790,2799,!0,A);case 22:return Me(n,2662,2671,!0,A);case 22:return wr(n,1,10999,vT,3,A);case 23:return Ti(n,"あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわゐゑをん");case 24:return Ti(n,"いろはにほへとちりぬるをわかよたれそつねならむうゐのおくやまけふこえてあさきゆめみしゑひもせす");case 27:return Me(n,3302,3311,!0,A);case 28:return Ti(n,"アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヰヱヲン",i);case 29:return Ti(n,"イロハニホヘトチリヌルヲワカヨタレソツネナラムウヰノオクヤマケフコエテアサキユメミシヱヒモセス",i);case 34:return Me(n,3792,3801,!0,A);case 37:return Me(n,6160,6169,!0,A);case 38:return Me(n,4160,4169,!0,A);case 39:return Me(n,2918,2927,!0,A);case 40:return Me(n,1776,1785,!0,A);case 43:return Me(n,3046,3055,!0,A);case 44:return Me(n,3174,3183,!0,A);case 45:return Me(n,3664,3673,!0,A);case 46:return Me(n,3872,3881,!0,A);case 3:default:return Me(n,48,57,!0,A)}},I0="data-html2canvas-ignore",Lp=function(){function n(t,e,A){if(this.context=t,this.options=A,this.scrolledElements=[],this.referenceElement=e,this.counters=new _T,this.quoteDepth=0,!e.ownerDocument)throw new Error("Cloned element does not have an owner document");this.documentElement=this.cloneNode(e.ownerDocument.documentElement,!1)}return n.prototype.toIFrame=function(t,e){var A=this,i=CT(t,e);if(!i.contentWindow)return Promise.reject("Unable to find iframe window");var r=t.defaultView.pageXOffset,s=t.defaultView.pageYOffset,a=i.contentWindow,o=a.document,l=ET(i).then(function(){return lA(A,void 0,void 0,function(){var c,u;return je(this,function(h){switch(h.label){case 0:return this.scrolledElements.forEach(bT),a&&(a.scrollTo(e.left,e.top),/(iPad|iPhone|iPod)/g.test(navigator.userAgent)&&(a.scrollY!==e.top||a.scrollX!==e.left)&&(this.context.logger.warn("Unable to restore scroll position for cloned document"),this.context.windowBounds=this.context.windowBounds.add(a.scrollX-e.left,a.scrollY-e.top,0,0))),c=this.options.onclone,u=this.clonedReferenceElement,typeof u>"u"?[2,Promise.reject("Error finding the "+this.referenceElement.nodeName+" in the cloned document")]:o.fonts&&o.fonts.ready?[4,o.fonts.ready]:[3,2];case 1:h.sent(),h.label=2;case 2:return/(AppleWebKit)/g.test(navigator.userAgent)?[4,yT(o)]:[3,4];case 3:h.sent(),h.label=4;case 4:return typeof c=="function"?[2,Promise.resolve().then(function(){return c(o,u)}).then(function(){return i})]:[2,i]}})})});return o.open(),o.write(ST(document.doctype)+"<html></html>"),UT(this.referenceElement.ownerDocument,r,s),o.replaceChild(o.adoptNode(this.documentElement),o.documentElement),o.close(),l},n.prototype.createElementClone=function(t){if(Zu(t,2))debugger;if(b0(t))return this.createCanvasClone(t);if(Sp(t))return this.createVideoClone(t);if(Up(t))return this.createStyleClone(t);var e=t.cloneNode(!1);return th(e)&&(th(t)&&t.currentSrc&&t.currentSrc!==t.src&&(e.src=t.currentSrc,e.srcset=""),e.loading==="lazy"&&(e.loading="eager")),bp(e)?this.createCustomElementClone(e):e},n.prototype.createCustomElementClone=function(t){var e=document.createElement("html2canvascustomelement");return Ec(t.style,e),e},n.prototype.createStyleClone=function(t){try{var e=t.sheet;if(e&&e.cssRules){var A=[].slice.call(e.cssRules,0).reduce(function(r,s){return s&&typeof s.cssText=="string"?r+s.cssText:r},""),i=t.cloneNode(!1);return i.textContent=A,i}}catch(r){if(this.context.logger.error("Unable to access cssRules property",r),r.name!=="SecurityError")throw r}return t.cloneNode(!1)},n.prototype.createCanvasClone=function(t){var e;if(this.options.inlineImages&&t.ownerDocument){var A=t.ownerDocument.createElement("img");try{return A.src=t.toDataURL(),A}catch{this.context.logger.info("Unable to inline canvas contents, canvas is tainted",t)}}var i=t.cloneNode(!1);try{i.width=t.width,i.height=t.height;var r=t.getContext("2d"),s=i.getContext("2d");if(s)if(!this.options.allowTaint&&r)s.putImageData(r.getImageData(0,0,t.width,t.height),0,0);else{var a=(e=t.getContext("webgl2"))!==null&&e!==void 0?e:t.getContext("webgl");if(a){var o=a.getContextAttributes();(o==null?void 0:o.preserveDrawingBuffer)===!1&&this.context.logger.warn("Unable to clone WebGL context as it has preserveDrawingBuffer=false",t)}s.drawImage(t,0,0)}return i}catch{this.context.logger.info("Unable to clone canvas as it is tainted",t)}return i},n.prototype.createVideoClone=function(t){var e=t.ownerDocument.createElement("canvas");e.width=t.offsetWidth,e.height=t.offsetHeight;var A=e.getContext("2d");try{return A&&(A.drawImage(t,0,0,e.width,e.height),this.options.allowTaint||A.getImageData(0,0,e.width,e.height)),e}catch{this.context.logger.info("Unable to clone video as it is tainted",t)}var i=t.ownerDocument.createElement("canvas");return i.width=t.offsetWidth,i.height=t.offsetHeight,i},n.prototype.appendChildNode=function(t,e,A){(!Qr(e)||!BT(e)&&!e.hasAttribute(I0)&&(typeof this.options.ignoreElements!="function"||!this.options.ignoreElements(e)))&&(!this.options.copyStyles||!Qr(e)||!Up(e))&&t.appendChild(this.cloneNode(e,A))},n.prototype.cloneChildNodes=function(t,e,A){for(var i=this,r=t.shadowRoot?t.shadowRoot.firstChild:t.firstChild;r;r=r.nextSibling)if(Qr(r)&&T0(r)&&typeof r.assignedNodes=="function"){var s=r.assignedNodes();s.length&&s.forEach(function(a){return i.appendChildNode(e,a,A)})}else this.appendChildNode(e,r,A)},n.prototype.cloneNode=function(t,e){if(S0(t))return document.createTextNode(t.data);if(!t.ownerDocument)return t.cloneNode(!1);var A=t.ownerDocument.defaultView;if(A&&Qr(t)&&($u(t)||Mo(t))){var i=this.createElementClone(t);i.style.transitionProperty="none";var r=A.getComputedStyle(t),s=A.getComputedStyle(t,":before"),a=A.getComputedStyle(t,":after");this.referenceElement===t&&$u(i)&&(this.clonedReferenceElement=i),qh(i)&&QT(i);var o=this.counters.parse(new hp(this.context,r)),l=this.resolvePseudoContent(t,i,s,Vs.BEFORE);bp(t)&&(e=!0),Sp(t)||this.cloneChildNodes(t,i,e),l&&i.insertBefore(l,i.firstChild);var c=this.resolvePseudoContent(t,i,a,Vs.AFTER);return c&&i.appendChild(c),this.counters.pop(o),(r&&(this.options.copyStyles||Mo(t))&&!F0(t)||e)&&Ec(r,i),(t.scrollTop!==0||t.scrollLeft!==0)&&this.scrolledElements.push([i,t.scrollLeft,t.scrollTop]),(Vo(t)||zo(t))&&(Vo(i)||zo(i))&&(i.value=t.value),i}return t.cloneNode(!1)},n.prototype.resolvePseudoContent=function(t,e,A,i){var r=this;if(A){var s=A.content,a=e.ownerDocument;if(!(!a||!s||s==="none"||s==="-moz-alt-content"||A.display==="none")){this.counters.parse(new hp(this.context,A));var o=new dF(this.context,A),l=a.createElement("html2canvaspseudoelement");Ec(A,l),o.content.forEach(function(u){if(u.type===0)l.appendChild(a.createTextNode(u.value));else if(u.type===22){var h=a.createElement("img");h.src=u.value,h.style.opacity="1",l.appendChild(h)}else if(u.type===18){if(u.name==="attr"){var f=u.values.filter(le);f.length&&l.appendChild(a.createTextNode(t.getAttribute(f[0].value)||""))}else if(u.name==="counter"){var d=u.values.filter($r),m=d[0],g=d[1];if(m&&le(m)){var p=r.counters.getCounterValue(m.value),_=g&&le(g)?Ju.parse(r.context,g.value):3;l.appendChild(a.createTextNode(aa(p,_,!1)))}}else if(u.name==="counters"){var C=u.values.filter($r),m=C[0],B=C[1],g=C[2];if(m&&le(m)){var S=r.counters.getCounterValues(m.value),x=g&&le(g)?Ju.parse(r.context,g.value):3,E=B&&B.type===0?B.value:"",M=S.map(function(b){return aa(b,x,!1)}).join(E);l.appendChild(a.createTextNode(M))}}}else if(u.type===20)switch(u.value){case"open-quote":l.appendChild(a.createTextNode(up(o.quotes,r.quoteDepth++,!0)));break;case"close-quote":l.appendChild(a.createTextNode(up(o.quotes,--r.quoteDepth,!1)));break;default:l.appendChild(a.createTextNode(u.value))}}),l.className=eh+" "+Ah;var c=i===Vs.BEFORE?" "+eh:" "+Ah;return Mo(e)?e.className.baseValue+=c:e.className+=c,l}}},n.destroy=function(t){return t.parentNode?(t.parentNode.removeChild(t),!0):!1},n}(),Vs;(function(n){n[n.BEFORE=0]="BEFORE",n[n.AFTER=1]="AFTER"})(Vs||(Vs={}));var CT=function(n,t){var e=n.createElement("iframe");return e.className="html2canvas-container",e.style.visibility="hidden",e.style.position="fixed",e.style.left="-10000px",e.style.top="0px",e.style.border="0",e.width=t.width.toString(),e.height=t.height.toString(),e.scrolling="no",e.setAttribute(I0,"true"),n.body.appendChild(e),e},xT=function(n){return new Promise(function(t){if(n.complete){t();return}if(!n.src){t();return}n.onload=t,n.onerror=t})},yT=function(n){return Promise.all([].slice.call(n.images,0).map(xT))},ET=function(n){return new Promise(function(t,e){var A=n.contentWindow;if(!A)return e("No window assigned for iframe");var i=A.document;A.onload=n.onload=function(){A.onload=n.onload=null;var r=setInterval(function(){i.body.childNodes.length>0&&i.readyState==="complete"&&(clearInterval(r),t(n))},50)}})},MT=["all","d","content"],Ec=function(n,t){for(var e=n.length-1;e>=0;e--){var A=n.item(e);MT.indexOf(A)===-1&&t.style.setProperty(A,n.getPropertyValue(A))}return t},ST=function(n){var t="";return n&&(t+="<!DOCTYPE ",n.name&&(t+=n.name),n.internalSubset&&(t+=n.internalSubset),n.publicId&&(t+='"'+n.publicId+'"'),n.systemId&&(t+='"'+n.systemId+'"'),t+=">"),t},UT=function(n,t,e){n&&n.defaultView&&(t!==n.defaultView.pageXOffset||e!==n.defaultView.pageYOffset)&&n.defaultView.scrollTo(t,e)},bT=function(n){var t=n[0],e=n[1],A=n[2];t.scrollLeft=e,t.scrollTop=A},FT=":before",TT=":after",eh="___html2canvas___pseudoelement_before",Ah="___html2canvas___pseudoelement_after",Dp=`{
    content: "" !important;
    display: none !important;
}`,QT=function(n){IT(n,"."+eh+FT+Dp+`
         .`+Ah+TT+Dp)},IT=function(n,t){var e=n.ownerDocument;if(e){var A=e.createElement("style");A.textContent=t,n.appendChild(A)}},R0=function(){function n(){}return n.getOrigin=function(t){var e=n._link;return e?(e.href=t,e.href=e.href,e.protocol+e.hostname+e.port):"about:blank"},n.isSameOrigin=function(t){return n.getOrigin(t)===n._origin},n.setContext=function(t){n._link=t.document.createElement("a"),n._origin=n.getOrigin(t.location.href)},n._origin="about:blank",n}(),RT=function(){function n(t,e){this.context=t,this._options=e,this._cache={}}return n.prototype.addImage=function(t){var e=Promise.resolve();return this.has(t)||(Sc(t)||HT(t))&&(this._cache[t]=this.loadImage(t)).catch(function(){}),e},n.prototype.match=function(t){return this._cache[t]},n.prototype.loadImage=function(t){return lA(this,void 0,void 0,function(){var e,A,i,r,s=this;return je(this,function(a){switch(a.label){case 0:return e=R0.isSameOrigin(t),A=!Mc(t)&&this._options.useCORS===!0&&Xe.SUPPORT_CORS_IMAGES&&!e,i=!Mc(t)&&!e&&!Sc(t)&&typeof this._options.proxy=="string"&&Xe.SUPPORT_CORS_XHR&&!A,!e&&this._options.allowTaint===!1&&!Mc(t)&&!Sc(t)&&!i&&!A?[2]:(r=t,i?[4,this.proxy(r)]:[3,2]);case 1:r=a.sent(),a.label=2;case 2:return this.context.logger.debug("Added image "+t.substring(0,256)),[4,new Promise(function(o,l){var c=new Image;c.onload=function(){return o(c)},c.onerror=l,(OT(r)||A)&&(c.crossOrigin="anonymous"),c.src=r,c.complete===!0&&setTimeout(function(){return o(c)},500),s._options.imageTimeout>0&&setTimeout(function(){return l("Timed out ("+s._options.imageTimeout+"ms) loading image")},s._options.imageTimeout)})];case 3:return[2,a.sent()]}})})},n.prototype.has=function(t){return typeof this._cache[t]<"u"},n.prototype.keys=function(){return Promise.resolve(Object.keys(this._cache))},n.prototype.proxy=function(t){var e=this,A=this._options.proxy;if(!A)throw new Error("No proxy defined");var i=t.substring(0,256);return new Promise(function(r,s){var a=Xe.SUPPORT_RESPONSE_TYPE?"blob":"text",o=new XMLHttpRequest;o.onload=function(){if(o.status===200)if(a==="text")r(o.response);else{var u=new FileReader;u.addEventListener("load",function(){return r(u.result)},!1),u.addEventListener("error",function(h){return s(h)},!1),u.readAsDataURL(o.response)}else s("Failed to proxy resource "+i+" with status code "+o.status)},o.onerror=s;var l=A.indexOf("?")>-1?"&":"?";if(o.open("GET",""+A+l+"url="+encodeURIComponent(t)+"&responseType="+a),a!=="text"&&o instanceof XMLHttpRequest&&(o.responseType=a),e._options.imageTimeout){var c=e._options.imageTimeout;o.timeout=c,o.ontimeout=function(){return s("Timed out ("+c+"ms) proxying "+i)}}o.send()})},n}(),LT=/^data:image\/svg\+xml/i,DT=/^data:image\/.*;base64,/i,PT=/^data:image\/.*/i,HT=function(n){return Xe.SUPPORT_SVG_DRAWING||!NT(n)},Mc=function(n){return PT.test(n)},OT=function(n){return DT.test(n)},Sc=function(n){return n.substr(0,4)==="blob"},NT=function(n){return n.substr(-3).toLowerCase()==="svg"||LT.test(n)},xt=function(){function n(t,e){this.type=0,this.x=t,this.y=e}return n.prototype.add=function(t,e){return new n(this.x+t,this.y+e)},n}(),Cr=function(n,t,e){return new xt(n.x+(t.x-n.x)*e,n.y+(t.y-n.y)*e)},lo=function(){function n(t,e,A,i){this.type=1,this.start=t,this.startControl=e,this.endControl=A,this.end=i}return n.prototype.subdivide=function(t,e){var A=Cr(this.start,this.startControl,t),i=Cr(this.startControl,this.endControl,t),r=Cr(this.endControl,this.end,t),s=Cr(A,i,t),a=Cr(i,r,t),o=Cr(s,a,t);return e?new n(this.start,A,s,o):new n(o,a,r,this.end)},n.prototype.add=function(t,e){return new n(this.start.add(t,e),this.startControl.add(t,e),this.endControl.add(t,e),this.end.add(t,e))},n.prototype.reverse=function(){return new n(this.end,this.endControl,this.startControl,this.start)},n}(),HA=function(n){return n.type===1},GT=function(){function n(t){var e=t.styles,A=t.bounds,i=Us(e.borderTopLeftRadius,A.width,A.height),r=i[0],s=i[1],a=Us(e.borderTopRightRadius,A.width,A.height),o=a[0],l=a[1],c=Us(e.borderBottomRightRadius,A.width,A.height),u=c[0],h=c[1],f=Us(e.borderBottomLeftRadius,A.width,A.height),d=f[0],m=f[1],g=[];g.push((r+o)/A.width),g.push((d+u)/A.width),g.push((s+m)/A.height),g.push((l+h)/A.height);var p=Math.max.apply(Math,g);p>1&&(r/=p,s/=p,o/=p,l/=p,u/=p,h/=p,d/=p,m/=p);var _=A.width-o,C=A.height-h,B=A.width-u,S=A.height-m,x=e.borderTopWidth,E=e.borderRightWidth,M=e.borderBottomWidth,v=e.borderLeftWidth,w=de(e.paddingTop,t.bounds.width),b=de(e.paddingRight,t.bounds.width),L=de(e.paddingBottom,t.bounds.width),Q=de(e.paddingLeft,t.bounds.width);this.topLeftBorderDoubleOuterBox=r>0||s>0?Be(A.left+v/3,A.top+x/3,r-v/3,s-x/3,Ae.TOP_LEFT):new xt(A.left+v/3,A.top+x/3),this.topRightBorderDoubleOuterBox=r>0||s>0?Be(A.left+_,A.top+x/3,o-E/3,l-x/3,Ae.TOP_RIGHT):new xt(A.left+A.width-E/3,A.top+x/3),this.bottomRightBorderDoubleOuterBox=u>0||h>0?Be(A.left+B,A.top+C,u-E/3,h-M/3,Ae.BOTTOM_RIGHT):new xt(A.left+A.width-E/3,A.top+A.height-M/3),this.bottomLeftBorderDoubleOuterBox=d>0||m>0?Be(A.left+v/3,A.top+S,d-v/3,m-M/3,Ae.BOTTOM_LEFT):new xt(A.left+v/3,A.top+A.height-M/3),this.topLeftBorderDoubleInnerBox=r>0||s>0?Be(A.left+v*2/3,A.top+x*2/3,r-v*2/3,s-x*2/3,Ae.TOP_LEFT):new xt(A.left+v*2/3,A.top+x*2/3),this.topRightBorderDoubleInnerBox=r>0||s>0?Be(A.left+_,A.top+x*2/3,o-E*2/3,l-x*2/3,Ae.TOP_RIGHT):new xt(A.left+A.width-E*2/3,A.top+x*2/3),this.bottomRightBorderDoubleInnerBox=u>0||h>0?Be(A.left+B,A.top+C,u-E*2/3,h-M*2/3,Ae.BOTTOM_RIGHT):new xt(A.left+A.width-E*2/3,A.top+A.height-M*2/3),this.bottomLeftBorderDoubleInnerBox=d>0||m>0?Be(A.left+v*2/3,A.top+S,d-v*2/3,m-M*2/3,Ae.BOTTOM_LEFT):new xt(A.left+v*2/3,A.top+A.height-M*2/3),this.topLeftBorderStroke=r>0||s>0?Be(A.left+v/2,A.top+x/2,r-v/2,s-x/2,Ae.TOP_LEFT):new xt(A.left+v/2,A.top+x/2),this.topRightBorderStroke=r>0||s>0?Be(A.left+_,A.top+x/2,o-E/2,l-x/2,Ae.TOP_RIGHT):new xt(A.left+A.width-E/2,A.top+x/2),this.bottomRightBorderStroke=u>0||h>0?Be(A.left+B,A.top+C,u-E/2,h-M/2,Ae.BOTTOM_RIGHT):new xt(A.left+A.width-E/2,A.top+A.height-M/2),this.bottomLeftBorderStroke=d>0||m>0?Be(A.left+v/2,A.top+S,d-v/2,m-M/2,Ae.BOTTOM_LEFT):new xt(A.left+v/2,A.top+A.height-M/2),this.topLeftBorderBox=r>0||s>0?Be(A.left,A.top,r,s,Ae.TOP_LEFT):new xt(A.left,A.top),this.topRightBorderBox=o>0||l>0?Be(A.left+_,A.top,o,l,Ae.TOP_RIGHT):new xt(A.left+A.width,A.top),this.bottomRightBorderBox=u>0||h>0?Be(A.left+B,A.top+C,u,h,Ae.BOTTOM_RIGHT):new xt(A.left+A.width,A.top+A.height),this.bottomLeftBorderBox=d>0||m>0?Be(A.left,A.top+S,d,m,Ae.BOTTOM_LEFT):new xt(A.left,A.top+A.height),this.topLeftPaddingBox=r>0||s>0?Be(A.left+v,A.top+x,Math.max(0,r-v),Math.max(0,s-x),Ae.TOP_LEFT):new xt(A.left+v,A.top+x),this.topRightPaddingBox=o>0||l>0?Be(A.left+Math.min(_,A.width-E),A.top+x,_>A.width+E?0:Math.max(0,o-E),Math.max(0,l-x),Ae.TOP_RIGHT):new xt(A.left+A.width-E,A.top+x),this.bottomRightPaddingBox=u>0||h>0?Be(A.left+Math.min(B,A.width-v),A.top+Math.min(C,A.height-M),Math.max(0,u-E),Math.max(0,h-M),Ae.BOTTOM_RIGHT):new xt(A.left+A.width-E,A.top+A.height-M),this.bottomLeftPaddingBox=d>0||m>0?Be(A.left+v,A.top+Math.min(S,A.height-M),Math.max(0,d-v),Math.max(0,m-M),Ae.BOTTOM_LEFT):new xt(A.left+v,A.top+A.height-M),this.topLeftContentBox=r>0||s>0?Be(A.left+v+Q,A.top+x+w,Math.max(0,r-(v+Q)),Math.max(0,s-(x+w)),Ae.TOP_LEFT):new xt(A.left+v+Q,A.top+x+w),this.topRightContentBox=o>0||l>0?Be(A.left+Math.min(_,A.width+v+Q),A.top+x+w,_>A.width+v+Q?0:o-v+Q,l-(x+w),Ae.TOP_RIGHT):new xt(A.left+A.width-(E+b),A.top+x+w),this.bottomRightContentBox=u>0||h>0?Be(A.left+Math.min(B,A.width-(v+Q)),A.top+Math.min(C,A.height+x+w),Math.max(0,u-(E+b)),h-(M+L),Ae.BOTTOM_RIGHT):new xt(A.left+A.width-(E+b),A.top+A.height-(M+L)),this.bottomLeftContentBox=d>0||m>0?Be(A.left+v+Q,A.top+S,Math.max(0,d-(v+Q)),m-(M+L),Ae.BOTTOM_LEFT):new xt(A.left+v+Q,A.top+A.height-(M+L))}return n}(),Ae;(function(n){n[n.TOP_LEFT=0]="TOP_LEFT",n[n.TOP_RIGHT=1]="TOP_RIGHT",n[n.BOTTOM_RIGHT=2]="BOTTOM_RIGHT",n[n.BOTTOM_LEFT=3]="BOTTOM_LEFT"})(Ae||(Ae={}));var Be=function(n,t,e,A,i){var r=4*((Math.sqrt(2)-1)/3),s=e*r,a=A*r,o=n+e,l=t+A;switch(i){case Ae.TOP_LEFT:return new lo(new xt(n,l),new xt(n,l-a),new xt(o-s,t),new xt(o,t));case Ae.TOP_RIGHT:return new lo(new xt(n,t),new xt(n+s,t),new xt(o,l-a),new xt(o,l));case Ae.BOTTOM_RIGHT:return new lo(new xt(o,t),new xt(o,t+a),new xt(n+s,l),new xt(n,l));case Ae.BOTTOM_LEFT:default:return new lo(new xt(o,l),new xt(o-s,l),new xt(n,t+a),new xt(n,t))}},Ko=function(n){return[n.topLeftBorderBox,n.topRightBorderBox,n.bottomRightBorderBox,n.bottomLeftBorderBox]},kT=function(n){return[n.topLeftContentBox,n.topRightContentBox,n.bottomRightContentBox,n.bottomLeftContentBox]},Wo=function(n){return[n.topLeftPaddingBox,n.topRightPaddingBox,n.bottomRightPaddingBox,n.bottomLeftPaddingBox]},VT=function(){function n(t,e,A){this.offsetX=t,this.offsetY=e,this.matrix=A,this.type=0,this.target=6}return n}(),co=function(){function n(t,e){this.path=t,this.target=e,this.type=1}return n}(),zT=function(){function n(t){this.opacity=t,this.type=2,this.target=6}return n}(),KT=function(n){return n.type===0},L0=function(n){return n.type===1},WT=function(n){return n.type===2},Pp=function(n,t){return n.length===t.length?n.some(function(e,A){return e===t[A]}):!1},XT=function(n,t,e,A,i){return n.map(function(r,s){switch(s){case 0:return r.add(t,e);case 1:return r.add(t+A,e);case 2:return r.add(t+A,e+i);case 3:return r.add(t,e+i)}return r})},D0=function(){function n(t){this.element=t,this.inlineLevel=[],this.nonInlineLevel=[],this.negativeZIndex=[],this.zeroOrAutoZIndexOrTransformedOrOpacity=[],this.positiveZIndex=[],this.nonPositionedFloats=[],this.nonPositionedInlineLevel=[]}return n}(),P0=function(){function n(t,e){if(this.container=t,this.parent=e,this.effects=[],this.curves=new GT(this.container),this.container.styles.opacity<1&&this.effects.push(new zT(this.container.styles.opacity)),this.container.styles.transform!==null){var A=this.container.bounds.left+this.container.styles.transformOrigin[0].number,i=this.container.bounds.top+this.container.styles.transformOrigin[1].number,r=this.container.styles.transform;this.effects.push(new VT(A,i,r))}if(this.container.styles.overflowX!==0){var s=Ko(this.curves),a=Wo(this.curves);Pp(s,a)?this.effects.push(new co(s,6)):(this.effects.push(new co(s,2)),this.effects.push(new co(a,4)))}}return n.prototype.getEffects=function(t){for(var e=[2,3].indexOf(this.container.styles.position)===-1,A=this.parent,i=this.effects.slice(0);A;){var r=A.effects.filter(function(o){return!L0(o)});if(e||A.container.styles.position!==0||!A.parent){if(i.unshift.apply(i,r),e=[2,3].indexOf(A.container.styles.position)===-1,A.container.styles.overflowX!==0){var s=Ko(A.curves),a=Wo(A.curves);Pp(s,a)||i.unshift(new co(a,6))}}else i.unshift.apply(i,r);A=A.parent}return i.filter(function(o){return He(o.target,t)})},n}(),nh=function(n,t,e,A){n.container.elements.forEach(function(i){var r=He(i.flags,4),s=He(i.flags,2),a=new P0(i,n);He(i.styles.display,2048)&&A.push(a);var o=He(i.flags,8)?[]:A;if(r||s){var l=r||i.styles.isPositioned()?e:t,c=new D0(a);if(i.styles.isPositioned()||i.styles.opacity<1||i.styles.isTransformed()){var u=i.styles.zIndex.order;if(u<0){var h=0;l.negativeZIndex.some(function(d,m){return u>d.element.container.styles.zIndex.order?(h=m,!1):h>0}),l.negativeZIndex.splice(h,0,c)}else if(u>0){var f=0;l.positiveZIndex.some(function(d,m){return u>=d.element.container.styles.zIndex.order?(f=m+1,!1):f>0}),l.positiveZIndex.splice(f,0,c)}else l.zeroOrAutoZIndexOrTransformedOrOpacity.push(c)}else i.styles.isFloating()?l.nonPositionedFloats.push(c):l.nonPositionedInlineLevel.push(c);nh(a,c,r?c:e,o)}else i.styles.isInlineLevel()?t.inlineLevel.push(a):t.nonInlineLevel.push(a),nh(a,t,e,o);He(i.flags,8)&&H0(i,o)})},H0=function(n,t){for(var e=n instanceof ju?n.start:1,A=n instanceof ju?n.reversed:!1,i=0;i<t.length;i++){var r=t[i];r.container instanceof w0&&typeof r.container.value=="number"&&r.container.value!==0&&(e=r.container.value),r.listValue=aa(e,r.container.styles.listStyleType,!0),e+=A?-1:1}},JT=function(n){var t=new P0(n,null),e=new D0(t),A=[];return nh(t,e,e,A),H0(t.container,A),e},Hp=function(n,t){switch(t){case 0:return VA(n.topLeftBorderBox,n.topLeftPaddingBox,n.topRightBorderBox,n.topRightPaddingBox);case 1:return VA(n.topRightBorderBox,n.topRightPaddingBox,n.bottomRightBorderBox,n.bottomRightPaddingBox);case 2:return VA(n.bottomRightBorderBox,n.bottomRightPaddingBox,n.bottomLeftBorderBox,n.bottomLeftPaddingBox);case 3:default:return VA(n.bottomLeftBorderBox,n.bottomLeftPaddingBox,n.topLeftBorderBox,n.topLeftPaddingBox)}},ZT=function(n,t){switch(t){case 0:return VA(n.topLeftBorderBox,n.topLeftBorderDoubleOuterBox,n.topRightBorderBox,n.topRightBorderDoubleOuterBox);case 1:return VA(n.topRightBorderBox,n.topRightBorderDoubleOuterBox,n.bottomRightBorderBox,n.bottomRightBorderDoubleOuterBox);case 2:return VA(n.bottomRightBorderBox,n.bottomRightBorderDoubleOuterBox,n.bottomLeftBorderBox,n.bottomLeftBorderDoubleOuterBox);case 3:default:return VA(n.bottomLeftBorderBox,n.bottomLeftBorderDoubleOuterBox,n.topLeftBorderBox,n.topLeftBorderDoubleOuterBox)}},qT=function(n,t){switch(t){case 0:return VA(n.topLeftBorderDoubleInnerBox,n.topLeftPaddingBox,n.topRightBorderDoubleInnerBox,n.topRightPaddingBox);case 1:return VA(n.topRightBorderDoubleInnerBox,n.topRightPaddingBox,n.bottomRightBorderDoubleInnerBox,n.bottomRightPaddingBox);case 2:return VA(n.bottomRightBorderDoubleInnerBox,n.bottomRightPaddingBox,n.bottomLeftBorderDoubleInnerBox,n.bottomLeftPaddingBox);case 3:default:return VA(n.bottomLeftBorderDoubleInnerBox,n.bottomLeftPaddingBox,n.topLeftBorderDoubleInnerBox,n.topLeftPaddingBox)}},jT=function(n,t){switch(t){case 0:return uo(n.topLeftBorderStroke,n.topRightBorderStroke);case 1:return uo(n.topRightBorderStroke,n.bottomRightBorderStroke);case 2:return uo(n.bottomRightBorderStroke,n.bottomLeftBorderStroke);case 3:default:return uo(n.bottomLeftBorderStroke,n.topLeftBorderStroke)}},uo=function(n,t){var e=[];return HA(n)?e.push(n.subdivide(.5,!1)):e.push(n),HA(t)?e.push(t.subdivide(.5,!0)):e.push(t),e},VA=function(n,t,e,A){var i=[];return HA(n)?i.push(n.subdivide(.5,!1)):i.push(n),HA(e)?i.push(e.subdivide(.5,!0)):i.push(e),HA(A)?i.push(A.subdivide(.5,!0).reverse()):i.push(A),HA(t)?i.push(t.subdivide(.5,!1).reverse()):i.push(t),i},O0=function(n){var t=n.bounds,e=n.styles;return t.add(e.borderLeftWidth,e.borderTopWidth,-(e.borderRightWidth+e.borderLeftWidth),-(e.borderTopWidth+e.borderBottomWidth))},Xo=function(n){var t=n.styles,e=n.bounds,A=de(t.paddingLeft,e.width),i=de(t.paddingRight,e.width),r=de(t.paddingTop,e.width),s=de(t.paddingBottom,e.width);return e.add(A+t.borderLeftWidth,r+t.borderTopWidth,-(t.borderRightWidth+t.borderLeftWidth+A+i),-(t.borderTopWidth+t.borderBottomWidth+r+s))},$T=function(n,t){return n===0?t.bounds:n===2?Xo(t):O0(t)},t1=function(n,t){return n===0?t.bounds:n===2?Xo(t):O0(t)},Uc=function(n,t,e){var A=$T(Mr(n.styles.backgroundOrigin,t),n),i=t1(Mr(n.styles.backgroundClip,t),n),r=e1(Mr(n.styles.backgroundSize,t),e,A),s=r[0],a=r[1],o=Us(Mr(n.styles.backgroundPosition,t),A.width-s,A.height-a),l=A1(Mr(n.styles.backgroundRepeat,t),o,r,A,i),c=Math.round(A.left+o[0]),u=Math.round(A.top+o[1]);return[l,c,u,s,a]},xr=function(n){return le(n)&&n.value===Or.AUTO},ho=function(n){return typeof n=="number"},e1=function(n,t,e){var A=t[0],i=t[1],r=t[2],s=n[0],a=n[1];if(!s)return[0,0];if(Ie(s)&&a&&Ie(a))return[de(s,e.width),de(a,e.height)];var o=ho(r);if(le(s)&&(s.value===Or.CONTAIN||s.value===Or.COVER)){if(ho(r)){var l=e.width/e.height;return l<r!=(s.value===Or.COVER)?[e.width,e.width/r]:[e.height*r,e.height]}return[e.width,e.height]}var c=ho(A),u=ho(i),h=c||u;if(xr(s)&&(!a||xr(a))){if(c&&u)return[A,i];if(!o&&!h)return[e.width,e.height];if(h&&o){var f=c?A:i*r,d=u?i:A/r;return[f,d]}var m=c?A:e.width,g=u?i:e.height;return[m,g]}if(o){var p=0,_=0;return Ie(s)?p=de(s,e.width):Ie(a)&&(_=de(a,e.height)),xr(s)?p=_*r:(!a||xr(a))&&(_=p/r),[p,_]}var C=null,B=null;if(Ie(s)?C=de(s,e.width):a&&Ie(a)&&(B=de(a,e.height)),C!==null&&(!a||xr(a))&&(B=c&&u?C/A*i:e.height),B!==null&&xr(s)&&(C=c&&u?B/i*A:e.width),C!==null&&B!==null)return[C,B];throw new Error("Unable to calculate background-size for element")},Mr=function(n,t){var e=n[t];return typeof e>"u"?n[0]:e},A1=function(n,t,e,A,i){var r=t[0],s=t[1],a=e[0],o=e[1];switch(n){case 2:return[new xt(Math.round(A.left),Math.round(A.top+s)),new xt(Math.round(A.left+A.width),Math.round(A.top+s)),new xt(Math.round(A.left+A.width),Math.round(o+A.top+s)),new xt(Math.round(A.left),Math.round(o+A.top+s))];case 3:return[new xt(Math.round(A.left+r),Math.round(A.top)),new xt(Math.round(A.left+r+a),Math.round(A.top)),new xt(Math.round(A.left+r+a),Math.round(A.height+A.top)),new xt(Math.round(A.left+r),Math.round(A.height+A.top))];case 1:return[new xt(Math.round(A.left+r),Math.round(A.top+s)),new xt(Math.round(A.left+r+a),Math.round(A.top+s)),new xt(Math.round(A.left+r+a),Math.round(A.top+s+o)),new xt(Math.round(A.left+r),Math.round(A.top+s+o))];default:return[new xt(Math.round(i.left),Math.round(i.top)),new xt(Math.round(i.left+i.width),Math.round(i.top)),new xt(Math.round(i.left+i.width),Math.round(i.height+i.top)),new xt(Math.round(i.left),Math.round(i.height+i.top))]}},n1="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",Op="Hidden Text",i1=function(){function n(t){this._data={},this._document=t}return n.prototype.parseMetrics=function(t,e){var A=this._document.createElement("div"),i=this._document.createElement("img"),r=this._document.createElement("span"),s=this._document.body;A.style.visibility="hidden",A.style.fontFamily=t,A.style.fontSize=e,A.style.margin="0",A.style.padding="0",A.style.whiteSpace="nowrap",s.appendChild(A),i.src=n1,i.width=1,i.height=1,i.style.margin="0",i.style.padding="0",i.style.verticalAlign="baseline",r.style.fontFamily=t,r.style.fontSize=e,r.style.margin="0",r.style.padding="0",r.appendChild(this._document.createTextNode(Op)),A.appendChild(r),A.appendChild(i);var a=i.offsetTop-r.offsetTop+2;A.removeChild(r),A.appendChild(this._document.createTextNode(Op)),A.style.lineHeight="normal",i.style.verticalAlign="super";var o=i.offsetTop-A.offsetTop+2;return s.removeChild(A),{baseline:a,middle:o}},n.prototype.getMetrics=function(t,e){var A=t+" "+e;return typeof this._data[A]>"u"&&(this._data[A]=this.parseMetrics(t,e)),this._data[A]},n}(),N0=function(){function n(t,e){this.context=t,this.options=e}return n}(),r1=1e4,s1=function(n){en(t,n);function t(e,A){var i=n.call(this,e,A)||this;return i._activeEffects=[],i.canvas=A.canvas?A.canvas:document.createElement("canvas"),i.ctx=i.canvas.getContext("2d"),A.canvas||(i.canvas.width=Math.floor(A.width*A.scale),i.canvas.height=Math.floor(A.height*A.scale),i.canvas.style.width=A.width+"px",i.canvas.style.height=A.height+"px"),i.fontMetrics=new i1(document),i.ctx.scale(i.options.scale,i.options.scale),i.ctx.translate(-A.x,-A.y),i.ctx.textBaseline="bottom",i._activeEffects=[],i.context.logger.debug("Canvas renderer initialized ("+A.width+"x"+A.height+") with scale "+A.scale),i}return t.prototype.applyEffects=function(e){for(var A=this;this._activeEffects.length;)this.popEffect();e.forEach(function(i){return A.applyEffect(i)})},t.prototype.applyEffect=function(e){this.ctx.save(),WT(e)&&(this.ctx.globalAlpha=e.opacity),KT(e)&&(this.ctx.translate(e.offsetX,e.offsetY),this.ctx.transform(e.matrix[0],e.matrix[1],e.matrix[2],e.matrix[3],e.matrix[4],e.matrix[5]),this.ctx.translate(-e.offsetX,-e.offsetY)),L0(e)&&(this.path(e.path),this.ctx.clip()),this._activeEffects.push(e)},t.prototype.popEffect=function(){this._activeEffects.pop(),this.ctx.restore()},t.prototype.renderStack=function(e){return lA(this,void 0,void 0,function(){var A;return je(this,function(i){switch(i.label){case 0:return A=e.element.container.styles,A.isVisible()?[4,this.renderStackContent(e)]:[3,2];case 1:i.sent(),i.label=2;case 2:return[2]}})})},t.prototype.renderNode=function(e){return lA(this,void 0,void 0,function(){return je(this,function(A){switch(A.label){case 0:if(He(e.container.flags,16))debugger;return e.container.styles.isVisible()?[4,this.renderNodeBackgroundAndBorders(e)]:[3,3];case 1:return A.sent(),[4,this.renderNodeContent(e)];case 2:A.sent(),A.label=3;case 3:return[2]}})})},t.prototype.renderTextWithLetterSpacing=function(e,A,i){var r=this;if(A===0)this.ctx.fillText(e.text,e.bounds.left,e.bounds.top+i);else{var s=Jh(e.text);s.reduce(function(a,o){return r.ctx.fillText(o,a,e.bounds.top+i),a+r.ctx.measureText(o).width},e.bounds.left)}},t.prototype.createFontStyle=function(e){var A=e.fontVariant.filter(function(s){return s==="normal"||s==="small-caps"}).join(""),i=u1(e.fontFamily).join(", "),r=ha(e.fontSize)?""+e.fontSize.number+e.fontSize.unit:e.fontSize.number+"px";return[[e.fontStyle,A,e.fontWeight,r,i].join(" "),i,r]},t.prototype.renderTextNode=function(e,A){return lA(this,void 0,void 0,function(){var i,r,s,a,o,l,c,u,h=this;return je(this,function(f){return i=this.createFontStyle(A),r=i[0],s=i[1],a=i[2],this.ctx.font=r,this.ctx.direction=A.direction===1?"rtl":"ltr",this.ctx.textAlign="left",this.ctx.textBaseline="alphabetic",o=this.fontMetrics.getMetrics(s,a),l=o.baseline,c=o.middle,u=A.paintOrder,e.textBounds.forEach(function(d){u.forEach(function(m){switch(m){case 0:h.ctx.fillStyle=ke(A.color),h.renderTextWithLetterSpacing(d,A.letterSpacing,l);var g=A.textShadow;g.length&&d.text.trim().length&&(g.slice(0).reverse().forEach(function(p){h.ctx.shadowColor=ke(p.color),h.ctx.shadowOffsetX=p.offsetX.number*h.options.scale,h.ctx.shadowOffsetY=p.offsetY.number*h.options.scale,h.ctx.shadowBlur=p.blur.number,h.renderTextWithLetterSpacing(d,A.letterSpacing,l)}),h.ctx.shadowColor="",h.ctx.shadowOffsetX=0,h.ctx.shadowOffsetY=0,h.ctx.shadowBlur=0),A.textDecorationLine.length&&(h.ctx.fillStyle=ke(A.textDecorationColor||A.color),A.textDecorationLine.forEach(function(p){switch(p){case 1:h.ctx.fillRect(d.bounds.left,Math.round(d.bounds.top+l),d.bounds.width,1);break;case 2:h.ctx.fillRect(d.bounds.left,Math.round(d.bounds.top),d.bounds.width,1);break;case 3:h.ctx.fillRect(d.bounds.left,Math.ceil(d.bounds.top+c),d.bounds.width,1);break}}));break;case 1:A.webkitTextStrokeWidth&&d.text.trim().length&&(h.ctx.strokeStyle=ke(A.webkitTextStrokeColor),h.ctx.lineWidth=A.webkitTextStrokeWidth,h.ctx.lineJoin=window.chrome?"miter":"round",h.ctx.strokeText(d.text,d.bounds.left,d.bounds.top+l)),h.ctx.strokeStyle="",h.ctx.lineWidth=0,h.ctx.lineJoin="miter";break}})}),[2]})})},t.prototype.renderReplacedElement=function(e,A,i){if(i&&e.intrinsicWidth>0&&e.intrinsicHeight>0){var r=Xo(e),s=Wo(A);this.path(s),this.ctx.save(),this.ctx.clip(),this.ctx.drawImage(i,0,0,e.intrinsicWidth,e.intrinsicHeight,r.left,r.top,r.width,r.height),this.ctx.restore()}},t.prototype.renderNodeContent=function(e){return lA(this,void 0,void 0,function(){var A,i,r,s,a,o,_,_,l,c,u,h,B,f,d,S,m,g,p,_,C,B,S;return je(this,function(x){switch(x.label){case 0:this.applyEffects(e.getEffects(4)),A=e.container,i=e.curves,r=A.styles,s=0,a=A.textNodes,x.label=1;case 1:return s<a.length?(o=a[s],[4,this.renderTextNode(o,r)]):[3,4];case 2:x.sent(),x.label=3;case 3:return s++,[3,1];case 4:if(!(A instanceof B0))return[3,8];x.label=5;case 5:return x.trys.push([5,7,,8]),[4,this.context.cache.match(A.src)];case 6:return _=x.sent(),this.renderReplacedElement(A,i,_),[3,8];case 7:return x.sent(),this.context.logger.error("Error loading image "+A.src),[3,8];case 8:if(A instanceof _0&&this.renderReplacedElement(A,i,A.canvas),!(A instanceof v0))return[3,12];x.label=9;case 9:return x.trys.push([9,11,,12]),[4,this.context.cache.match(A.svg)];case 10:return _=x.sent(),this.renderReplacedElement(A,i,_),[3,12];case 11:return x.sent(),this.context.logger.error("Error loading svg "+A.svg.substring(0,255)),[3,12];case 12:return A instanceof y0&&A.tree?(l=new t(this.context,{scale:this.options.scale,backgroundColor:A.backgroundColor,x:0,y:0,width:A.width,height:A.height}),[4,l.render(A.tree)]):[3,14];case 13:c=x.sent(),A.width&&A.height&&this.ctx.drawImage(c,0,0,A.width,A.height,A.bounds.left,A.bounds.top,A.bounds.width,A.bounds.height),x.label=14;case 14:if(A instanceof Zh&&(u=Math.min(A.bounds.width,A.bounds.height),A.type===Go?A.checked&&(this.ctx.save(),this.path([new xt(A.bounds.left+u*.39363,A.bounds.top+u*.79),new xt(A.bounds.left+u*.16,A.bounds.top+u*.5549),new xt(A.bounds.left+u*.27347,A.bounds.top+u*.44071),new xt(A.bounds.left+u*.39694,A.bounds.top+u*.5649),new xt(A.bounds.left+u*.72983,A.bounds.top+u*.23),new xt(A.bounds.left+u*.84,A.bounds.top+u*.34085),new xt(A.bounds.left+u*.39363,A.bounds.top+u*.79)]),this.ctx.fillStyle=ke(Mp),this.ctx.fill(),this.ctx.restore()):A.type===ko&&A.checked&&(this.ctx.save(),this.ctx.beginPath(),this.ctx.arc(A.bounds.left+u/2,A.bounds.top+u/2,u/4,0,Math.PI*2,!0),this.ctx.fillStyle=ke(Mp),this.ctx.fill(),this.ctx.restore())),a1(A)&&A.value.length){switch(h=this.createFontStyle(r),B=h[0],f=h[1],d=this.fontMetrics.getMetrics(B,f).baseline,this.ctx.font=B,this.ctx.fillStyle=ke(r.color),this.ctx.textBaseline="alphabetic",this.ctx.textAlign=l1(A.styles.textAlign),S=Xo(A),m=0,A.styles.textAlign){case 1:m+=S.width/2;break;case 2:m+=S.width;break}g=S.add(m,0,0,-S.height/2+1),this.ctx.save(),this.path([new xt(S.left,S.top),new xt(S.left+S.width,S.top),new xt(S.left+S.width,S.top+S.height),new xt(S.left,S.top+S.height)]),this.ctx.clip(),this.renderTextWithLetterSpacing(new ks(A.value,g),r.letterSpacing,d),this.ctx.restore(),this.ctx.textBaseline="alphabetic",this.ctx.textAlign="left"}if(!He(A.styles.display,2048))return[3,20];if(A.styles.listStyleImage===null)return[3,19];if(p=A.styles.listStyleImage,p.type!==0)return[3,18];_=void 0,C=p.url,x.label=15;case 15:return x.trys.push([15,17,,18]),[4,this.context.cache.match(C)];case 16:return _=x.sent(),this.ctx.drawImage(_,A.bounds.left-(_.width+10),A.bounds.top),[3,18];case 17:return x.sent(),this.context.logger.error("Error loading list-style-image "+C),[3,18];case 18:return[3,20];case 19:e.listValue&&A.styles.listStyleType!==-1&&(B=this.createFontStyle(r)[0],this.ctx.font=B,this.ctx.fillStyle=ke(r.color),this.ctx.textBaseline="middle",this.ctx.textAlign="right",S=new Nn(A.bounds.left,A.bounds.top+de(A.styles.paddingTop,A.bounds.width),A.bounds.width,lp(r.lineHeight,r.fontSize.number)/2+1),this.renderTextWithLetterSpacing(new ks(e.listValue,S),r.letterSpacing,lp(r.lineHeight,r.fontSize.number)/2+2),this.ctx.textBaseline="bottom",this.ctx.textAlign="left"),x.label=20;case 20:return[2]}})})},t.prototype.renderStackContent=function(e){return lA(this,void 0,void 0,function(){var A,i,p,r,s,p,a,o,p,l,c,p,u,h,p,f,d,p,m,g,p;return je(this,function(_){switch(_.label){case 0:if(He(e.element.container.flags,16))debugger;return[4,this.renderNodeBackgroundAndBorders(e.element)];case 1:_.sent(),A=0,i=e.negativeZIndex,_.label=2;case 2:return A<i.length?(p=i[A],[4,this.renderStack(p)]):[3,5];case 3:_.sent(),_.label=4;case 4:return A++,[3,2];case 5:return[4,this.renderNodeContent(e.element)];case 6:_.sent(),r=0,s=e.nonInlineLevel,_.label=7;case 7:return r<s.length?(p=s[r],[4,this.renderNode(p)]):[3,10];case 8:_.sent(),_.label=9;case 9:return r++,[3,7];case 10:a=0,o=e.nonPositionedFloats,_.label=11;case 11:return a<o.length?(p=o[a],[4,this.renderStack(p)]):[3,14];case 12:_.sent(),_.label=13;case 13:return a++,[3,11];case 14:l=0,c=e.nonPositionedInlineLevel,_.label=15;case 15:return l<c.length?(p=c[l],[4,this.renderStack(p)]):[3,18];case 16:_.sent(),_.label=17;case 17:return l++,[3,15];case 18:u=0,h=e.inlineLevel,_.label=19;case 19:return u<h.length?(p=h[u],[4,this.renderNode(p)]):[3,22];case 20:_.sent(),_.label=21;case 21:return u++,[3,19];case 22:f=0,d=e.zeroOrAutoZIndexOrTransformedOrOpacity,_.label=23;case 23:return f<d.length?(p=d[f],[4,this.renderStack(p)]):[3,26];case 24:_.sent(),_.label=25;case 25:return f++,[3,23];case 26:m=0,g=e.positiveZIndex,_.label=27;case 27:return m<g.length?(p=g[m],[4,this.renderStack(p)]):[3,30];case 28:_.sent(),_.label=29;case 29:return m++,[3,27];case 30:return[2]}})})},t.prototype.mask=function(e){this.ctx.beginPath(),this.ctx.moveTo(0,0),this.ctx.lineTo(this.canvas.width,0),this.ctx.lineTo(this.canvas.width,this.canvas.height),this.ctx.lineTo(0,this.canvas.height),this.ctx.lineTo(0,0),this.formatPath(e.slice(0).reverse()),this.ctx.closePath()},t.prototype.path=function(e){this.ctx.beginPath(),this.formatPath(e),this.ctx.closePath()},t.prototype.formatPath=function(e){var A=this;e.forEach(function(i,r){var s=HA(i)?i.start:i;r===0?A.ctx.moveTo(s.x,s.y):A.ctx.lineTo(s.x,s.y),HA(i)&&A.ctx.bezierCurveTo(i.startControl.x,i.startControl.y,i.endControl.x,i.endControl.y,i.end.x,i.end.y)})},t.prototype.renderRepeat=function(e,A,i,r){this.path(e),this.ctx.fillStyle=A,this.ctx.translate(i,r),this.ctx.fill(),this.ctx.translate(-i,-r)},t.prototype.resizeImage=function(e,A,i){var r;if(e.width===A&&e.height===i)return e;var s=(r=this.canvas.ownerDocument)!==null&&r!==void 0?r:document,a=s.createElement("canvas");a.width=Math.max(1,A),a.height=Math.max(1,i);var o=a.getContext("2d");return o.drawImage(e,0,0,e.width,e.height,0,0,A,i),a},t.prototype.renderBackgroundImage=function(e){return lA(this,void 0,void 0,function(){var A,i,r,s,a,o;return je(this,function(l){switch(l.label){case 0:A=e.styles.backgroundImage.length-1,i=function(c){var u,h,f,w,D,P,Q,R,M,d,w,D,P,Q,R,m,g,p,_,C,B,S,x,E,M,v,w,b,L,Q,R,k,D,P,H,V,Z,it,mt,ft,K,J;return je(this,function(dt){switch(dt.label){case 0:if(c.type!==0)return[3,5];u=void 0,h=c.url,dt.label=1;case 1:return dt.trys.push([1,3,,4]),[4,r.context.cache.match(h)];case 2:return u=dt.sent(),[3,4];case 3:return dt.sent(),r.context.logger.error("Error loading background-image "+h),[3,4];case 4:return u&&(f=Uc(e,A,[u.width,u.height,u.width/u.height]),w=f[0],D=f[1],P=f[2],Q=f[3],R=f[4],M=r.ctx.createPattern(r.resizeImage(u,Q,R),"repeat"),r.renderRepeat(w,M,D,P)),[3,6];case 5:KU(c)?(d=Uc(e,A,[null,null,null]),w=d[0],D=d[1],P=d[2],Q=d[3],R=d[4],m=NU(c.angle,Q,R),g=m[0],p=m[1],_=m[2],C=m[3],B=m[4],S=document.createElement("canvas"),S.width=Q,S.height=R,x=S.getContext("2d"),E=x.createLinearGradient(p,C,_,B),ap(c.stops,g).forEach(function(nt){return E.addColorStop(nt.stop,ke(nt.color))}),x.fillStyle=E,x.fillRect(0,0,Q,R),Q>0&&R>0&&(M=r.ctx.createPattern(S,"repeat"),r.renderRepeat(w,M,D,P))):WU(c)&&(v=Uc(e,A,[null,null,null]),w=v[0],b=v[1],L=v[2],Q=v[3],R=v[4],k=c.position.length===0?[Wh]:c.position,D=de(k[0],Q),P=de(k[k.length-1],R),H=GU(c,D,P,Q,R),V=H[0],Z=H[1],V>0&&Z>0&&(it=r.ctx.createRadialGradient(b+D,L+P,0,b+D,L+P,V),ap(c.stops,V*2).forEach(function(nt){return it.addColorStop(nt.stop,ke(nt.color))}),r.path(w),r.ctx.fillStyle=it,V!==Z?(mt=e.bounds.left+.5*e.bounds.width,ft=e.bounds.top+.5*e.bounds.height,K=Z/V,J=1/K,r.ctx.save(),r.ctx.translate(mt,ft),r.ctx.transform(1,0,0,K,0,0),r.ctx.translate(-mt,-ft),r.ctx.fillRect(b,J*(L-ft)+ft,Q,R*J),r.ctx.restore()):r.ctx.fill())),dt.label=6;case 6:return A--,[2]}})},r=this,s=0,a=e.styles.backgroundImage.slice(0).reverse(),l.label=1;case 1:return s<a.length?(o=a[s],[5,i(o)]):[3,4];case 2:l.sent(),l.label=3;case 3:return s++,[3,1];case 4:return[2]}})})},t.prototype.renderSolidBorder=function(e,A,i){return lA(this,void 0,void 0,function(){return je(this,function(r){return this.path(Hp(i,A)),this.ctx.fillStyle=ke(e),this.ctx.fill(),[2]})})},t.prototype.renderDoubleBorder=function(e,A,i,r){return lA(this,void 0,void 0,function(){var s,a;return je(this,function(o){switch(o.label){case 0:return A<3?[4,this.renderSolidBorder(e,i,r)]:[3,2];case 1:return o.sent(),[2];case 2:return s=ZT(r,i),this.path(s),this.ctx.fillStyle=ke(e),this.ctx.fill(),a=qT(r,i),this.path(a),this.ctx.fill(),[2]}})})},t.prototype.renderNodeBackgroundAndBorders=function(e){return lA(this,void 0,void 0,function(){var A,i,r,s,a,o,l,c,u=this;return je(this,function(h){switch(h.label){case 0:return this.applyEffects(e.getEffects(2)),A=e.container.styles,i=!pi(A.backgroundColor)||A.backgroundImage.length,r=[{style:A.borderTopStyle,color:A.borderTopColor,width:A.borderTopWidth},{style:A.borderRightStyle,color:A.borderRightColor,width:A.borderRightWidth},{style:A.borderBottomStyle,color:A.borderBottomColor,width:A.borderBottomWidth},{style:A.borderLeftStyle,color:A.borderLeftColor,width:A.borderLeftWidth}],s=o1(Mr(A.backgroundClip,0),e.curves),i||A.boxShadow.length?(this.ctx.save(),this.path(s),this.ctx.clip(),pi(A.backgroundColor)||(this.ctx.fillStyle=ke(A.backgroundColor),this.ctx.fill()),[4,this.renderBackgroundImage(e.container)]):[3,2];case 1:h.sent(),this.ctx.restore(),A.boxShadow.slice(0).reverse().forEach(function(f){u.ctx.save();var d=Ko(e.curves),m=f.inset?0:r1,g=XT(d,-m+(f.inset?1:-1)*f.spread.number,(f.inset?1:-1)*f.spread.number,f.spread.number*(f.inset?-2:2),f.spread.number*(f.inset?-2:2));f.inset?(u.path(d),u.ctx.clip(),u.mask(g)):(u.mask(d),u.ctx.clip(),u.path(g)),u.ctx.shadowOffsetX=f.offsetX.number+m,u.ctx.shadowOffsetY=f.offsetY.number,u.ctx.shadowColor=ke(f.color),u.ctx.shadowBlur=f.blur.number,u.ctx.fillStyle=f.inset?ke(f.color):"rgba(0,0,0,1)",u.ctx.fill(),u.ctx.restore()}),h.label=2;case 2:a=0,o=0,l=r,h.label=3;case 3:return o<l.length?(c=l[o],c.style!==0&&!pi(c.color)&&c.width>0?c.style!==2?[3,5]:[4,this.renderDashedDottedBorder(c.color,c.width,a,e.curves,2)]:[3,11]):[3,13];case 4:return h.sent(),[3,11];case 5:return c.style!==3?[3,7]:[4,this.renderDashedDottedBorder(c.color,c.width,a,e.curves,3)];case 6:return h.sent(),[3,11];case 7:return c.style!==4?[3,9]:[4,this.renderDoubleBorder(c.color,c.width,a,e.curves)];case 8:return h.sent(),[3,11];case 9:return[4,this.renderSolidBorder(c.color,a,e.curves)];case 10:h.sent(),h.label=11;case 11:a++,h.label=12;case 12:return o++,[3,3];case 13:return[2]}})})},t.prototype.renderDashedDottedBorder=function(e,A,i,r,s){return lA(this,void 0,void 0,function(){var a,o,l,c,u,h,f,d,m,g,p,_,C,B,S,x,S,x;return je(this,function(E){return this.ctx.save(),a=jT(r,i),o=Hp(r,i),s===2&&(this.path(o),this.ctx.clip()),HA(o[0])?(l=o[0].start.x,c=o[0].start.y):(l=o[0].x,c=o[0].y),HA(o[1])?(u=o[1].end.x,h=o[1].end.y):(u=o[1].x,h=o[1].y),i===0||i===2?f=Math.abs(l-u):f=Math.abs(c-h),this.ctx.beginPath(),s===3?this.formatPath(a):this.formatPath(o.slice(0,2)),d=A<3?A*3:A*2,m=A<3?A*2:A,s===3&&(d=A,m=A),g=!0,f<=d*2?g=!1:f<=d*2+m?(p=f/(2*d+m),d*=p,m*=p):(_=Math.floor((f+m)/(d+m)),C=(f-_*d)/(_-1),B=(f-(_+1)*d)/_,m=B<=0||Math.abs(m-C)<Math.abs(m-B)?C:B),g&&(s===3?this.ctx.setLineDash([0,d+m]):this.ctx.setLineDash([d,m])),s===3?(this.ctx.lineCap="round",this.ctx.lineWidth=A):this.ctx.lineWidth=A*2+1.1,this.ctx.strokeStyle=ke(e),this.ctx.stroke(),this.ctx.setLineDash([]),s===2&&(HA(o[0])&&(S=o[3],x=o[0],this.ctx.beginPath(),this.formatPath([new xt(S.end.x,S.end.y),new xt(x.start.x,x.start.y)]),this.ctx.stroke()),HA(o[1])&&(S=o[1],x=o[2],this.ctx.beginPath(),this.formatPath([new xt(S.end.x,S.end.y),new xt(x.start.x,x.start.y)]),this.ctx.stroke())),this.ctx.restore(),[2]})})},t.prototype.render=function(e){return lA(this,void 0,void 0,function(){var A;return je(this,function(i){switch(i.label){case 0:return this.options.backgroundColor&&(this.ctx.fillStyle=ke(this.options.backgroundColor),this.ctx.fillRect(this.options.x,this.options.y,this.options.width,this.options.height)),A=JT(e),[4,this.renderStack(A)];case 1:return i.sent(),this.applyEffects([]),[2,this.canvas]}})})},t}(N0),a1=function(n){return n instanceof x0||n instanceof C0?!0:n instanceof Zh&&n.type!==ko&&n.type!==Go},o1=function(n,t){switch(n){case 0:return Ko(t);case 2:return kT(t);case 1:default:return Wo(t)}},l1=function(n){switch(n){case 1:return"center";case 2:return"right";case 0:default:return"left"}},c1=["-apple-system","system-ui"],u1=function(n){return/iPhone OS 15_(0|1)/.test(window.navigator.userAgent)?n.filter(function(t){return c1.indexOf(t)===-1}):n},h1=function(n){en(t,n);function t(e,A){var i=n.call(this,e,A)||this;return i.canvas=A.canvas?A.canvas:document.createElement("canvas"),i.ctx=i.canvas.getContext("2d"),i.options=A,i.canvas.width=Math.floor(A.width*A.scale),i.canvas.height=Math.floor(A.height*A.scale),i.canvas.style.width=A.width+"px",i.canvas.style.height=A.height+"px",i.ctx.scale(i.options.scale,i.options.scale),i.ctx.translate(-A.x,-A.y),i.context.logger.debug("EXPERIMENTAL ForeignObject renderer initialized ("+A.width+"x"+A.height+" at "+A.x+","+A.y+") with scale "+A.scale),i}return t.prototype.render=function(e){return lA(this,void 0,void 0,function(){var A,i;return je(this,function(r){switch(r.label){case 0:return A=qu(this.options.width*this.options.scale,this.options.height*this.options.scale,this.options.scale,this.options.scale,e),[4,f1(A)];case 1:return i=r.sent(),this.options.backgroundColor&&(this.ctx.fillStyle=ke(this.options.backgroundColor),this.ctx.fillRect(0,0,this.options.width*this.options.scale,this.options.height*this.options.scale)),this.ctx.drawImage(i,-this.options.x*this.options.scale,-this.options.y*this.options.scale),[2,this.canvas]}})})},t}(N0),f1=function(n){return new Promise(function(t,e){var A=new Image;A.onload=function(){t(A)},A.onerror=e,A.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(new XMLSerializer().serializeToString(n))})},d1=function(){function n(t){var e=t.id,A=t.enabled;this.id=e,this.enabled=A,this.start=Date.now()}return n.prototype.debug=function(){for(var t=[],e=0;e<arguments.length;e++)t[e]=arguments[e];this.enabled&&(typeof window<"u"&&window.console&&typeof console.debug=="function"?console.debug.apply(console,za([this.id,this.getTime()+"ms"],t)):this.info.apply(this,t))},n.prototype.getTime=function(){return Date.now()-this.start},n.prototype.info=function(){for(var t=[],e=0;e<arguments.length;e++)t[e]=arguments[e];this.enabled&&typeof window<"u"&&window.console&&typeof console.info=="function"&&console.info.apply(console,za([this.id,this.getTime()+"ms"],t))},n.prototype.warn=function(){for(var t=[],e=0;e<arguments.length;e++)t[e]=arguments[e];this.enabled&&(typeof window<"u"&&window.console&&typeof console.warn=="function"?console.warn.apply(console,za([this.id,this.getTime()+"ms"],t)):this.info.apply(this,t))},n.prototype.error=function(){for(var t=[],e=0;e<arguments.length;e++)t[e]=arguments[e];this.enabled&&(typeof window<"u"&&window.console&&typeof console.error=="function"?console.error.apply(console,za([this.id,this.getTime()+"ms"],t)):this.info.apply(this,t))},n.instances={},n}(),p1=function(){function n(t,e){var A;this.windowBounds=e,this.instanceName="#"+n.instanceCount++,this.logger=new d1({id:this.instanceName,enabled:t.logging}),this.cache=(A=t.cache)!==null&&A!==void 0?A:new RT(this,t)}return n.instanceCount=1,n}(),g1=function(n,t){return t===void 0&&(t={}),m1(n,t)};typeof window<"u"&&R0.setContext(window);var m1=function(n,t){return lA(void 0,void 0,void 0,function(){var e,A,i,r,s,a,o,l,c,u,h,f,d,m,g,p,_,C,B,S,E,x,E,M,v,w,b,L,Q,R,k,D,P,H,V,Z,it,mt,ft,K;return je(this,function(J){switch(J.label){case 0:if(!n||typeof n!="object")return[2,Promise.reject("Invalid element provided as first argument")];if(e=n.ownerDocument,!e)throw new Error("Element is not attached to a Document");if(A=e.defaultView,!A)throw new Error("Document is not attached to a Window");return i={allowTaint:(M=t.allowTaint)!==null&&M!==void 0?M:!1,imageTimeout:(v=t.imageTimeout)!==null&&v!==void 0?v:15e3,proxy:t.proxy,useCORS:(w=t.useCORS)!==null&&w!==void 0?w:!1},r=Du({logging:(b=t.logging)!==null&&b!==void 0?b:!0,cache:t.cache},i),s={windowWidth:(L=t.windowWidth)!==null&&L!==void 0?L:A.innerWidth,windowHeight:(Q=t.windowHeight)!==null&&Q!==void 0?Q:A.innerHeight,scrollX:(R=t.scrollX)!==null&&R!==void 0?R:A.pageXOffset,scrollY:(k=t.scrollY)!==null&&k!==void 0?k:A.pageYOffset},a=new Nn(s.scrollX,s.scrollY,s.windowWidth,s.windowHeight),o=new p1(r,a),l=(D=t.foreignObjectRendering)!==null&&D!==void 0?D:!1,c={allowTaint:(P=t.allowTaint)!==null&&P!==void 0?P:!1,onclone:t.onclone,ignoreElements:t.ignoreElements,inlineImages:l,copyStyles:l},o.logger.debug("Starting document clone with size "+a.width+"x"+a.height+" scrolled to "+-a.left+","+-a.top),u=new Lp(o,n,c),h=u.clonedReferenceElement,h?[4,u.toIFrame(e,a)]:[2,Promise.reject("Unable to find element in cloned iframe")];case 1:return f=J.sent(),d=qh(h)||mT(h)?XM(h.ownerDocument):il(o,h),m=d.width,g=d.height,p=d.left,_=d.top,C=B1(o,h,t.backgroundColor),B={canvas:t.canvas,backgroundColor:C,scale:(V=(H=t.scale)!==null&&H!==void 0?H:A.devicePixelRatio)!==null&&V!==void 0?V:1,x:((Z=t.x)!==null&&Z!==void 0?Z:0)+p,y:((it=t.y)!==null&&it!==void 0?it:0)+_,width:(mt=t.width)!==null&&mt!==void 0?mt:Math.ceil(m),height:(ft=t.height)!==null&&ft!==void 0?ft:Math.ceil(g)},l?(o.logger.debug("Document cloned, using foreign object rendering"),E=new h1(o,B),[4,E.render(h)]):[3,3];case 2:return S=J.sent(),[3,5];case 3:return o.logger.debug("Document cloned, element located at "+p+","+_+" with size "+m+"x"+g+" using computed rendering"),o.logger.debug("Starting DOM parsing"),x=M0(o,h),C===x.styles.backgroundColor&&(x.styles.backgroundColor=Dn.TRANSPARENT),o.logger.debug("Starting renderer for element at "+B.x+","+B.y+" with size "+B.width+"x"+B.height),E=new s1(o,B),[4,E.render(x)];case 4:S=J.sent(),J.label=5;case 5:return(!((K=t.removeContainer)!==null&&K!==void 0)||K)&&(Lp.destroy(f)||o.logger.error("Cannot detach cloned iframe as it is not in the DOM anymore")),o.logger.debug("Finished rendering"),[2,S]}})})},B1=function(n,t,e){var A=t.ownerDocument,i=A.documentElement?Ns(n,getComputedStyle(A.documentElement).backgroundColor):Dn.TRANSPARENT,r=A.body?Ns(n,getComputedStyle(A.body).backgroundColor):Dn.TRANSPARENT,s=typeof e=="string"?Ns(n,e):e===null?Dn.TRANSPARENT:4294967295;return t===A.documentElement?pi(i)?pi(r)?s:r:i:s};const _1=["🎄 Chúc bạn một mùa Giáng sinh an lành, hạnh phúc và tràn đầy yêu thương!","🎁 Mong rằng mọi điều ước của bạn sẽ trở thành hiện thực!","✨ Chúc bạn luôn vui vẻ, may mắn và gặp thật nhiều điều tốt đẹp!","❤️ Giáng sinh này, mong bạn luôn được yêu thương và trân trọng!","🌟 Chúc bạn có một mùa Noel thật ấm áp bên những người thân yêu!","❄️ Mong mọi muộn phiền sẽ tan biến, nhường chỗ cho những điều tuyệt vời!","🎅 Ông già Noel gửi đến bạn một món quà đặc biệt: Hạnh phúc!","💖 Chúc bạn luôn mỉm cười, vì nụ cười của bạn rất đẹp!","🕯️ Mong ánh nến đêm Noel sưởi ấm trái tim và soi sáng những ước mơ của bạn.","🌙 Chúc bạn có những đêm ngủ thật ngon và những buổi sáng tràn đầy hy vọng.","🎀 Mong mỗi ngày sắp tới đều mang đến một lý do để bạn mỉm cười.","💫 Chúc những nỗ lực thầm lặng của bạn được đền đáp bằng những thành quả xứng đáng.","☃️ Mong bạn tìm thấy bình yên ngay cả trong những ngày bận rộn nhất.","🔔 Tiếng chuông Noel mang đến niềm vui, sức khỏe và thật nhiều may mắn cho bạn!","🌲 Chúc bạn đủ dũng cảm theo đuổi điều mình yêu và đủ kiên nhẫn để chờ trái ngọt.","🍪 Mong mùa đông này có thật nhiều bánh ngon, những cái ôm và những cuộc trò chuyện ấm áp.","💌 Chúc bạn luôn có một nơi để trở về và những người chân thành để sẻ chia.","⭐ Mong bạn tỏa sáng theo cách riêng, không cần trở thành bất kỳ ai khác.","🧣 Chúc bạn được bao bọc bởi sự dịu dàng trong từng khoảnh khắc của mùa đông.","🌈 Mong năm mới mở ra những cánh cửa mà bạn từng mơ ước bước qua.","🦌 Chúc bạn có một hành trình đầy bất ngờ dễ thương và những kỷ niệm đáng nhớ.","🎶 Mong cuộc sống của bạn luôn ngân vang những giai điệu vui tươi.","🤍 Chúc bạn đủ sức khỏe để làm những điều mình thích và thời gian cho người mình thương.","🎉 Mong những khó khăn của năm cũ trở thành sức mạnh cho hành trình mới.","🌻 Chúc bạn giữ được sự hồn nhiên, lòng tốt và niềm tin vào những điều đẹp đẽ.","🍀 Mong may mắn ghé thăm bạn thường xuyên hơn cả những bông tuyết mùa đông.","🏡 Chúc gia đình bạn luôn sum vầy, bình an và đầy ắp tiếng cười.","🌠 Mong những ước mơ nhỏ bé hôm nay sẽ trở thành kỳ tích của ngày mai.","🎊 Chúc bạn một năm mới nhiều cơ hội, ít lo âu và thật nhiều niềm vui.","🫶 Mong bạn biết rằng sự hiện diện của bạn là một món quà quý giá.","☕ Chúc bạn có đủ những phút giây chậm rãi để tận hưởng cuộc sống.","💝 Mong bạn được nhận lại tất cả sự tử tế mà bạn đã trao đi.","🕊️ Chúc trái tim bạn luôn thanh thản, dù thế giới ngoài kia có đổi thay.","✨ Mong mỗi bước chân của bạn đều đưa bạn gần hơn với phiên bản mình mong muốn.","🎇 Chúc đêm Giáng sinh rực rỡ và một năm mới ngập tràn những khởi đầu tốt đẹp!","🎄 Hãy dành một điều ước cho chính mình hôm nay. Chúc bạn sớm chạm tới điều ước ấy!"],Sn={recipient:"Người đặc biệt",sender:"Someone special",exportScale:2,photoWidth:800,photoHeight:1e3,maxPhotoSize:20*1024*1024,openingDuration:1.2,typingDuration:2.35};function v1(n=_1,t=Math.random){let e=[],A=null;return function(){if(!e.length){e=[...n];for(let r=e.length-1;r>0;r--){const s=Math.floor(t()*(r+1));[e[r],e[s]]=[e[s],e[r]]}e.length>1&&e.at(-1)===A&&([e[0],e[e.length-1]]=[e[e.length-1],e[0]])}return A=e.pop(),A}}function w1(){let n=document.querySelector("#wish-overlay");return n||(n=document.createElement("div"),n.id="wish-overlay",document.body.appendChild(n)),n.classList.add("book-overlay-v2"),n.hidden=!0,n.innerHTML=`
    <div
      class="xmas-card-stars"
      id="card-stars"
      aria-hidden="true"
    ></div>

    <section
      id="wish-card"
      class="xmas-book-dialog"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wish-title"
      tabindex="-1"
    >

      <button
        type="button"
        id="close-card"
        class="xmas-close"
        aria-label="Đóng thiệp"
      >
        ×
      </button>

      <!-- TOÀN BỘ PHẦN THIỆP XUẤT ẢNH -->
      <div id="export-card" class="xmas-book">

        <!-- TRANG BÊN TRÁI -->
        <div class="xmas-book-page xmas-page-left">

          <div class="xmas-page-border"></div>

          <div class="xmas-corner corner-tl">❧</div>
          <div class="xmas-corner corner-tr">❧</div>
          <div class="xmas-corner corner-bl">❧</div>
          <div class="xmas-corner corner-br">❧</div>

          <div class="xmas-page-content">

            <div class="xmas-small-title">
              OUR CHRISTMAS MEMORY
            </div>

            <div class="xmas-photo-decoration">
              ✦ &nbsp; ❄ &nbsp; ✦
            </div>

            <!-- KHUNG ẢNH CÁ NHÂN -->
            <div class="xmas-polaroid">

              <div class="xmas-photo-slot">

                <img
                  id="book-photo-preview"
                  alt="Ảnh kỷ niệm Giáng sinh"
                  hidden
                />

                <button
                  id="book-photo-placeholder"
                  class="xmas-photo-placeholder"
                  type="button"
                >
                  <span class="xmas-camera-icon">📷</span>

                  <strong>Thêm ảnh của bạn</strong>

                  <small>Chọn ảnh cá nhân</small>
                </button>

              </div>

              <div class="xmas-photo-caption">
                A beautiful memory
              </div>

            </div>

            <p class="xmas-memory-text">
              A little moment, a forever memory.
            </p>

            <div class="xmas-page-number">
              — 01 —
            </div>

          </div>

        </div>

        <!-- GÁY QUYỂN SÁCH -->
        <div class="xmas-book-spine" aria-hidden="true"></div>

        <!-- TRANG BÊN PHẢI -->
        <div class="xmas-book-page xmas-page-right">

          <div class="xmas-page-border"></div>

          <div class="xmas-corner corner-tl">❧</div>
          <div class="xmas-corner corner-tr">❧</div>
          <div class="xmas-corner corner-bl">❧</div>
          <div class="xmas-corner corner-br">❧</div>

          <div class="xmas-page-content">

            <div class="xmas-top-stars">
              ✧ &nbsp; ❄ &nbsp; ✧
            </div>

            <p class="xmas-small-title">
              A GIFT JUST FOR YOU
            </p>

            <h2 id="wish-title">
              <span>Merry</span>
              <span>Christmas</span>
            </h2>

            <div class="xmas-divider">
              <span></span>
              ✦
              <span></span>
            </div>

            <p class="xmas-recipient">
              Gửi đến
              <strong id="book-recipient-preview">
                Người đặc biệt
              </strong>
            </p>

            <!-- NỘI DUNG LỜI CHÚC -->
            <p id="wish-text"></p>

            <span
              id="wish-live"
              class="sr-only"
              aria-live="polite"
            ></span>

            <div class="xmas-signature">

              <span>With love,</span>

              <strong id="book-sender-preview">
                Someone special
              </strong>

            </div>

            <div class="xmas-bottom-decoration">
              ✦ ─── ✦
            </div>

            <div class="xmas-page-number">
              — 02 —
            </div>

          </div>

        </div>

      </div>

      <!-- THANH ĐIỀU KHIỂN NGOÀI THIỆP -->
      <div class="xmas-book-toolbar">

        <input
          id="book-photo-input"
          type="file"
          accept="image/*"
          hidden
        />

        <div class="xmas-form-row">

          <button
            type="button"
            id="book-choose-photo"
            class="xmas-toolbar-button"
          >
            🖼 Chọn ảnh cá nhân
          </button>

          <div class="xmas-input-group">
            <label for="book-recipient">
              Người nhận
            </label>

            <input
              id="book-recipient"
              type="text"
              maxlength="40"
              placeholder="Tên người nhận"
            />
          </div>

          <div class="xmas-input-group">
            <label for="book-sender">
              Người gửi
            </label>

            <input
              id="book-sender"
              type="text"
              maxlength="40"
              placeholder="Tên người gửi"
            />
          </div>

        </div>

        <div class="xmas-action-row">

          <button
            id="next-wish"
            type="button"
            class="xmas-toolbar-button"
          >
            🎁 Lời chúc khác
          </button>

          <button
            id="book-save-card"
            type="button"
            class="xmas-toolbar-button xmas-save-button"
          >
            ↓ Lưu ảnh thiệp
          </button>

          <button
            id="reopen-gift"
            type="button"
            class="xmas-toolbar-button"
          >
            ✨ Mở quà lần nữa
          </button>

        </div>

        <p id="card-status" role="status"></p>

      </div>

    </section>
  `,n}function C1(n){n.innerHTML="";for(let t=0;t<35;t++){const e=document.createElement("span");e.textContent=t%4===0?"❄":"✦",e.style.left=`${Wt(1,99)}%`,e.style.top=`${Wt(1,99)}%`,e.style.fontSize=`${Wt(8,24)}px`,e.style.setProperty("--star-duration",`${Wt(2,6)}s`),e.style.setProperty("--star-delay",`${-Wt(0,5)}s`),e.style.opacity=Wt(.3,.9),n.appendChild(e)}}function x1(n){return new Promise((t,e)=>{const A=new FileReader;A.onload=()=>{const i=new Image;i.onload=()=>t(i),i.onerror=()=>{e(new Error("Không đọc được ảnh."))},i.src=A.result},A.onerror=e,A.readAsDataURL(n)})}function y1(n){const t=document.createElement("canvas");t.width=Sn.photoWidth,t.height=Sn.photoHeight;const e=t.getContext("2d"),A=Math.max(t.width/n.naturalWidth,t.height/n.naturalHeight),i=n.naturalWidth*A,r=n.naturalHeight*A,s=(t.width-i)/2,a=(t.height-r)/2;return e.fillStyle="#ffffff",e.fillRect(0,0,t.width,t.height),e.imageSmoothingEnabled=!0,e.imageSmoothingQuality="high",e.drawImage(n,s,a,i,r),t.toDataURL("image/jpeg",.96)}function E1(n,t){return new Promise((e,A)=>{n.toBlob(i=>{if(!i){A(new Error("Không thể tạo ảnh PNG."));return}const r=URL.createObjectURL(i),s=document.createElement("a");s.href=r,s.download=t,document.body.appendChild(s),s.click(),s.remove(),setTimeout(()=>{URL.revokeObjectURL(r)},3e3),e()},"image/png")})}function M1({onClose:n,onReopen:t,onSound:e}){const A=w1(),i=ft=>A.querySelector(ft),r=i("#wish-card"),s=i("#export-card"),a=i(".xmas-page-left"),o=i(".xmas-page-right"),l=i("#wish-text"),c=i("#wish-live"),u=i("#card-status"),h=i("#book-photo-input"),f=i("#book-photo-preview"),d=i("#book-photo-placeholder"),m=i("#book-choose-photo"),g=i("#book-recipient"),p=i("#book-sender"),_=i("#book-recipient-preview"),C=i("#book-sender-preview"),B=i("#book-save-card"),S=v1();let x="",E=null,M=null,v=null,w=!1,b=!1,L=!1,Q=0;C1(i("#card-stars"));function R(ft=""){u.textContent=ft}function k(){_.textContent=g.value.trim().normalize("NFC")||Sn.recipient}function D(){C.textContent=p.value.trim().normalize("NFC")||Sn.sender}g.addEventListener("input",k),p.addEventListener("input",D),k(),D();function P(){h.click()}m.addEventListener("click",P),d.addEventListener("click",P),f.addEventListener("click",P),h.addEventListener("change",async ft=>{var dt;const K=(dt=ft.target.files)==null?void 0:dt[0];if(!K)return;if(!K.type.startsWith("image/")){R("Vui lòng chọn một file ảnh hợp lệ.");return}if(K.size>Sn.maxPhotoSize){R("Vui lòng chọn ảnh nhỏ hơn 20 MB.");return}const J=++Q;try{L=!0,B.disabled=!0,R("Đang xử lý ảnh...");const nt=await x1(K);if(J!==Q)return;const Bt=y1(nt);if(f.src=Bt,f.decode&&await f.decode(),J!==Q)return;f.hidden=!1,d.hidden=!0,R("Đã cập nhật ảnh cá nhân."),se||re.fromTo(f,{opacity:0,scale:1.06},{opacity:1,scale:1,duration:.6,ease:"power2.out",clearProps:"transform,opacity"})}catch(nt){J===Q&&(console.error(nt),R("Không thể đọc ảnh này."))}finally{J===Q&&(L=!1,B.disabled=b,h.value="")}});function H(){E==null||E.kill(),E=null,l.textContent=x}function V(){if(E==null||E.kill(),x=(S()||"").normalize("NFC"),R(""),c.textContent=x,l.setAttribute("aria-hidden","true"),se){l.textContent=x;return}const ft=typeof Intl.Segmenter=="function"?[...new Intl.Segmenter("vi",{granularity:"grapheme"}).segment(x)].map(J=>J.segment):Array.from(x),K={n:0};l.textContent="",E=re.to(K,{n:ft.length,duration:Math.min(Sn.typingDuration,ft.length*.026),ease:"none",onUpdate:()=>{l.textContent=ft.slice(0,Math.floor(K.n)).join("")},onComplete:()=>{l.textContent=x}})}function Z(ft){if(w)return;w=!0,v=document.activeElement,M==null||M.kill(),re.killTweensOf([r,a,o]),A.hidden=!1,A.scrollTop=0,V();const K=ft?ft.x-innerWidth/2:0,J=ft?ft.y-innerHeight/2:40;if(se){re.set(A,{opacity:1}),re.set(r,{x:0,y:0,scale:1,opacity:1,rotation:0}),re.set([a,o],{clearProps:"transform,opacity"}),r.focus({preventScroll:!0});return}re.set(A,{opacity:0}),re.set(r,{x:K,y:J,scale:.15,opacity:0,rotation:-5,transformOrigin:"center center"}),re.set(a,{rotationY:-75,transformOrigin:"right center",opacity:.5}),re.set(o,{rotationY:75,transformOrigin:"left center",opacity:.5}),M=re.timeline(),M.to(A,{opacity:1,duration:.35},0),M.to(r,{x:0,y:0,scale:1,opacity:1,rotation:0,duration:.7,ease:"power3.out"},0),M.to(a,{rotationY:0,opacity:1,duration:Sn.openingDuration,ease:"power3.out"},.2),M.to(o,{rotationY:0,opacity:1,duration:Sn.openingDuration,ease:"power3.out"},.28),M.set([a,o],{clearProps:"transform,opacity"}),M.set(r,{clearProps:"transform,opacity"}),r.focus({preventScroll:!0})}function it(ft,K=!1){var J;if(E==null||E.kill(),M==null||M.kill(),!w||K){w=!1,A.hidden=!0,re.set(r,{clearProps:"transform,opacity"}),re.set([a,o],{clearProps:"transform,opacity"}),(J=v==null?void 0:v.focus)==null||J.call(v,{preventScroll:!0}),ft==null||ft();return}w=!1,M=re.timeline({onComplete:()=>{var dt;A.hidden=!0,re.set(r,{clearProps:"transform,opacity"}),re.set([a,o],{clearProps:"transform,opacity"}),(dt=v==null?void 0:v.focus)==null||dt.call(v,{preventScroll:!0}),ft==null||ft()}}),se||(M.to(a,{rotationY:-45,duration:.3},0),M.to(o,{rotationY:45,duration:.3},0)),M.to(r,{scale:.86,y:24,opacity:0,duration:.3},0),M.to(A,{opacity:0,duration:.35},0)}async function mt(){if(b||L)return;b=!0,B.disabled=!0;const ft=B.textContent;B.textContent="Đang tạo ảnh...",R("Đang tạo ảnh thiệp chất lượng cao...");try{H(),await Promise.all([document.fonts.load('400 19px "Noto Serif"',"Chúc bạn nhiều niềm vui và hạnh phúc"),document.fonts.load('italic 700 16px "Noto Serif"',"Gửi đến người đặc biệt"),document.fonts.load('italic 600 21px "Noto Serif"',"Người gửi yêu thương")]),await document.fonts.ready;const K=await g1(s,{scale:Sn.exportScale,backgroundColor:null,useCORS:!0,logging:!1,windowWidth:1200,windowHeight:900,onclone:dt=>{const nt=dt.getElementById("export-card"),Bt=dt.getElementById("wish-card"),Dt=dt.getElementById("wish-overlay");Dt.style.opacity="1",Bt.style.transform="none",Bt.style.opacity="1",Bt.style.width="900px",Bt.style.maxWidth="none",nt.classList.add("book-exporting"),nt.style.transform="none",nt.querySelectorAll(".xmas-book-page, #book-photo-preview").forEach(At=>{At.style.transform="none",At.style.opacity="1"})}}),J=(g.value.trim()||"merry-christmas").toLowerCase().replace(/[<>:"/\\|?*]/g,"").replace(/\s+/g,"-");await E1(K,`thiep-noel-${J}.png`),R("Đã tạo ảnh thiệp PNG."),e==null||e()}catch(K){console.error(K),R("Không thể lưu ảnh thiệp. Vui lòng thử lại.")}finally{b=!1,B.disabled=L,B.textContent=ft}}return B.addEventListener("click",mt),i("#close-card").addEventListener("click",()=>{w&&(n==null||n())}),i("#reopen-gift").addEventListener("click",()=>{w&&(t==null||t())}),i("#next-wish").addEventListener("click",()=>{!w||b||(V(),e==null||e())}),A.addEventListener("click",ft=>{ft.target===A&&w&&(n==null||n())}),document.addEventListener("keydown",ft=>{if(!w)return;if(ft.key==="Escape"){ft.preventDefault(),n==null||n();return}if(ft.key!=="Tab")return;const K=[...r.querySelectorAll("button:not(:disabled), input:not([type='file']):not(:disabled)")].filter(nt=>!nt.hidden&&nt.getClientRects().length>0);if(!K.length)return;const J=K[0],dt=K.at(-1);ft.shiftKey&&(document.activeElement===J||document.activeElement===r)?(ft.preventDefault(),dt.focus()):!ft.shiftKey&&document.activeElement===dt&&(ft.preventDefault(),J.focus())}),{show:Z,hide:it,newWish:V,get shown(){return w}}}const oA=n=>document.querySelector(n);function ih(n){console.error(n),oA("#loading").hidden=!0,oA("#fatal").hidden=!1,oA("#fatal-text").textContent="Hãy kiểm tra WebGL 2, tăng tốc phần cứng và các thư viện npm. Chi tiết: "+((n==null?void 0:n.message)||n)}function S1(){const n=EM(oA("#world")),{scene:t,camera:e,controls:A,renderer:i,composer:r}=n,s=FM(t),a=IM(t),o=zM(t),l=KM(),c=Py(s),u=i.domElement,h=new Ly,f=new ht,d=new I;let m="intro",g=null,p=null,_=null,C=0,B=!0,S=null,x=null,E=1,M=0,v=0,w=performance.now(),b=0,L=!1,Q=0;const R=oA("#gift-picker"),k=[];for(const At of o.gifts){const ct=document.createElement("button");ct.type="button",ct.textContent="🎁",ct.title=`Mở quà ${At.index+1}`,ct.setAttribute("aria-label",ct.title),ct.style.borderColor=`#${At.mat.color.getHexString()}aa`,ct.addEventListener("click",()=>ft(At)),R.appendChild(ct),k.push(ct)}const D=[oA("#palette"),oA("#fireworks"),...k];function P(At){m=At;const ct=At==="ready";A.enabled=ct,A.autoRotate=ct&&!se,A.enableDamping=ct,D.forEach(W=>W.disabled=!ct),ct||(c.reset(),o.setHover(null),u.style.cursor="default")}function H(At){const ct=oA("#toast");ct.textContent=At,S==null||S.kill(),S=re.timeline().to(ct,{opacity:1,duration:.18}).to(ct,{opacity:0,duration:.35,delay:2})}const V=M1({onClose:()=>K(!1),onReopen:()=>K(!0),onSound:()=>l.magic("click")});function Z(){for(const At of document.querySelectorAll(".word"))if(!At.querySelector(".letter")){const ct=At.textContent;At.textContent="";for(const W of ct){const rt=document.createElement("span");rt.className="letter",rt.textContent=W,At.appendChild(rt)}}re.fromTo(".letter",{opacity:0,y:22,filter:"blur(8px)"},{opacity:1,y:0,filter:"blur(0px)",stagger:se?0:.055,duration:se?.1:1.1,ease:"power3.out",overwrite:!0})}function it(){const At=++Q;P("intro"),a.reset(),o.root.scale.setScalar(.001),re.killTweensOf(o.root.scale),Z(),s.assemble(()=>{At===Q&&(re.to(o.root.scale,{x:1,y:1,z:1,duration:se?.1:.85,ease:"back.out(1.3)",onComplete:()=>{At===Q&&(P("ready"),H("Cây thông đã sáng! Chọn một món quà nhé."))}}),a.burst(new I(0,3.4,0),{count:730,power:5.5,gold:!0}),a.ring(new I(0,.17,0)),l.magic("intro"))})}function mt(At,ct,W=.85,rt){p==null||p.kill(),p=re.timeline({onComplete:rt}),p.to(e.position,{x:At.x,y:At.y,z:At.z,duration:se?.12:W,ease:"power2.inOut"},0).to(A.target,{x:ct.x,y:ct.y,z:ct.z,duration:se?.12:W,ease:"power2.inOut"},0)}async function ft(At){if(m!=="ready")return;P("opening"),g=At,_={position:e.position.clone(),target:A.target.clone()},l.unlock().then(_t=>{_t&&m==="opening"&&g===At&&l.magic("open")});const ct=At.group.getWorldPosition(new I);ct.y+=At.h*.8;const W=new I(ct.x,0,ct.z).normalize(),rt=e.aspect<.8?5.9:4.8,T=ct.clone().addScaledVector(W,rt);T.y=ct.y+1.5,mt(T,ct,.9),o.open(At,{onBurst:_t=>{const at=_t.group.getWorldPosition(new I);at.y+=_t.h,a.burst(at,{count:420,power:3.4,gold:!0,up:!0}),a.ring(at),l.magic("open")},onCard:_t=>{if(m!=="opening")return;P("card");const at=_t.card.getWorldPosition(new I).project(e);V.show({x:(at.x*.5+.5)*innerWidth,y:(.5-at.y*.5)*innerHeight})}})}function K(At){if(m!=="card")return;const ct=g,W=Q;P("closing"),V.hide(()=>{W===Q&&o.close(()=>{if(W!==Q)return;const rt=_||{position:n.homePosition,target:n.homeTarget};mt(rt.position,rt.target,.7,()=>{W===Q&&(g=null,P("ready"),At&&ft(ct))})})})}function J(){++Q,p==null||p.kill(),s.stop(),V.hide(null,!0),o.reset(),g=null,_=null,A.reset(),n.resize({reset:!0}),it()}function dt(At){const ct=u.getBoundingClientRect();f.set((At.clientX-ct.left)/ct.width*2-1,-(At.clientY-ct.top)/ct.height*2+1),h.setFromCamera(f,e);const W=o.hit(h),rt=h.intersectObject(s.star,!0)[0],T=h.intersectObject(s.hit,!1)[0],_t=[];return W&&_t.push({type:"gift",distance:W.distance,gift:W.gift}),rt&&_t.push({type:"star",distance:rt.distance,point:rt.point}),T&&_t.push({type:"tree",distance:T.distance,point:T.point}),_t.sort((at,j)=>at.distance-j.distance),_t[0]}u.addEventListener("pointerdown",At=>{if(m!=="ready"||!At.isPrimary||At.button>0){x=null;return}x={id:At.pointerId,x:At.clientX,y:At.clientY,moved:!1},u.style.cursor="grabbing"}),u.addEventListener("pointermove",At=>{if(x&&x.id===At.pointerId&&Math.hypot(At.clientX-x.x,At.clientY-x.y)>8&&(x.moved=!0),m!=="ready"||x||At.pointerType==="touch")return;const ct=dt(At);o.setHover((ct==null?void 0:ct.type)==="gift"?ct.gift:null),u.style.cursor=ct?"pointer":"grab"}),u.addEventListener("pointerup",At=>{if(!x||x.id!==At.pointerId)return;const ct=x;if(x=null,u.style.cursor="grab",ct.moved||Math.hypot(At.clientX-ct.x,At.clientY-ct.y)>8||m!=="ready")return;const W=dt(At);if(W){if(W.type==="gift"){ft(W.gift);return}l.unlock().then(rt=>{rt&&l.magic("click")}),W.type==="star"?(a.burst(s.star.getWorldPosition(d),{count:600,power:5.5,gold:!0}),a.celebration()):a.burst(W.point,{count:320,power:3.8})}}),u.addEventListener("pointercancel",()=>{x=null,o.setHover(null)}),u.addEventListener("pointerleave",()=>{x||o.setHover(null)}),oA("#snow").addEventListener("click",()=>{B=!B,a.setSnow(B),oA("#snow").setAttribute("aria-pressed",String(B))}),oA("#palette").addEventListener("click",()=>{m==="ready"&&(C=(C+1)%xs.length,oA("#palette-label").textContent="Đèn: "+s.setPalette(C),l.unlock().then(At=>{At&&l.magic("click")}))}),oA("#fireworks").addEventListener("click",()=>{m==="ready"&&(a.celebration(),l.unlock().then(At=>{At&&l.magic("open")}))}),oA("#reset").addEventListener("click",()=>{l.unlock(),J()});const nt=WM({audio:l,toast:H});document.addEventListener("pointerdown",()=>l.unlock(),{once:!0}),document.addEventListener("keydown",()=>l.unlock(),{once:!0});let Bt=e.aspect;window.addEventListener("resize",()=>{n.resize(),(m==="intro"||m==="ready"&&Math.abs(e.aspect-Bt)>.35)&&n.resize({reset:!0}),Bt=e.aspect}),u.addEventListener("webglcontextlost",At=>{At.preventDefault(),L=!0,c.reset(),l.stop(),nt.stop(),ih(new Error("WebGL context bị mất. Hãy tải lại trang."))});function Dt(At){if(L)return;requestAnimationFrame(Dt);const ct=(At-w)/1e3;w=At;const W=Math.min(.05,Math.max(0,ct));if(document.hidden)return;b+=W,A.update(W);const rt=i.getPixelRatio();try{c.update(W,e,m==="ready"),s.update(b,rt),a.update(W,b,rt),o.update(b,e),r.render(W)}catch(T){L=!0,c.reset(),l.stop(),nt.stop(),ih(T);return}ct<.25&&(v+=ct,M++),v>=3&&(M/v<43&&E>.53&&(E=Math.max(.52,E*.82),n.setQuality(Fn*E),s.quality(E),a.quality(E)),v=0,M=0)}oA("#loading").hidden=!0,it(),requestAnimationFrame(Dt)}try{S1()}catch(n){ih(n)}function U1(){const n=document.getElementById("photo-input"),t=document.getElementById("photo-upload-trigger"),e=document.getElementById("photo-preview"),A=document.getElementById("photo-placeholder"),i=document.getElementById("recipient-name"),r=document.getElementById("sender-name"),s=document.getElementById("recipient-preview"),a=document.getElementById("sender-preview");!n||!t||(t.addEventListener("click",()=>{n.click()}),n.addEventListener("change",o=>{var u;const l=(u=o.target.files)==null?void 0:u[0];if(!l||!l.type.startsWith("image/"))return;const c=new FileReader;c.onload=()=>{e.src=c.result,e.hidden=!1,A.hidden=!0},c.readAsDataURL(l)}),i==null||i.addEventListener("input",()=>{const o=i.value.trim();s.textContent=o||"người đặc biệt"}),r==null||r.addEventListener("input",()=>{const o=r.value.trim();a.textContent=o||"someone special"}))}U1();
