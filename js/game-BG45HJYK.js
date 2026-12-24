import{$ as Te,A as rd,B as Xt,C as ui,D as oo,E as ad,F as wn,G as od,H as ld,I as qe,J as lo,K as Qc,L as Qe,M as di,N as co,O as cd,P as hd,Q as gr,R as li,S as ae,T as cn,U as he,V as xr,W as Ks,X as te,Y as Js,Z as Sn,_ as ud,a as Se,aa as ho,b as $t,ba as dd,c as Di,ca as Ui,d as yn,da as Pi,e as vi,ea as na,f as xs,fa as yr,g as so,ga as uo,h as Ve,ha as sa,i as nd,ia as le,j as Ni,ja as Jt,k as re,ka as Fi,l as vn,la as fd,m as _n,ma as zn,n as mr,na as ys,oa as vs,p as ro,pa as _s,q as _i,qa as pd,r as On,ra as fo,s as bn,sa as ra,t as Mn,ta as md,u as $s,v as Zs,w as Bn,x as sd,y as ao,z as B}from"./chunk-GAVFNW7J.js";var jd=0,Nh=1,Qd=2;var rr=1,tf=2,Gr=3,$n=0,ni=1,Ze=2,ar=0,Ns=1,Da=2,Uh=3,Fh=4,Zn=5;var us=100,ef=101,nf=102,sf=103,rf=104,Sl=200,fn=201,af=202,of=203,Oh=204,ds=205,lf=206,cf=207,hf=208,uf=209,df=210,ff=211,pf=212,mf=213,gf=214,qo=0,Xo=1,Yo=2,Dr=3,$o=4,Zo=5,Ko=6,Jo=7,Bh=0,xf=1,yf=2,Bi=0,zh=1,Hh=2,Gh=3,Na=4,Vh=5,Wh=6,qh=7,Th="attached",vf="detached",Xh=300,fs=301,Us=302,Ua=303,Fa=304,Wn=1e3,un=1001,jo=1002,ze=1003,El=1004;var Yh=1005;var ke=1006,_f=1007;var Ei=1008;var zi=1009,$h=1010,Zh=1011,Vr=1012,Tl=1013,Ln=1014,Hi=1015,Ti=1016,Al=1017,Rl=1018,or=1020,Kh=35902,Jh=35899,jh=1021,Qh=1022,Gi=1023,qn=1026,Kn=1027,Wr=1028,Cl=1029,Fs=1030,Pl=1031;var kl=1033,Oa=33776,Ba=33777,za=33778,Ha=33779,Ll=35840,Il=35841,Dl=35842,Nl=35843,Ul=36196,Fl=37492,Ol=37496,Bl=37488,zl=37489,Ga=37490,Hl=37491,Gl=37808,Vl=37809,Wl=37810,ql=37811,Xl=37812,Yl=37813,$l=37814,Zl=37815,Kl=37816,Jl=37817,jl=37818,Ql=37819,tc=37820,ec=37821,ic=36492,nc=36494,sc=36495,rc=36283,ac=36284,Va=36285,oc=36286;var pa=2300,Qo=2301,Vo=2302,Ah=2303,Rh=2400,Ch=2401,Ph=2402;var bf=3200;var lc=0,Mf=1,ps="",fi="srgb",ma="srgb-linear",ga="linear",_e="srgb";var Wo=7680;var wf=519,Sf=512,Ef=513,Tf=514,tu=515,Af=516,Rf=517,eu=518,iu=519,nu=35044,Os=35048;var su="300 es",dn=2e3,Nr=2001;function ep(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var ip={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ip.Float16Array=Float16Array);function np(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function xa(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Cf(){let r=xa("canvas");return r.style.display="block",r}var gd={},Ur=null;function ya(...r){let t="THREE."+r.shift();Ur?Ur("log",t,...r):console.log(t,...r)}function Pf(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Bt(...r){r=Pf(r);let t="THREE."+r.shift();if(Ur)Ur("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Vt(...r){r=Pf(r);let t="THREE."+r.shift();if(Ur)Ur("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function Vn(...r){let t=r.join(" ");t in gd||(gd[t]=!0,Bt(...r))}function kf(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var Lf={[qo]:qo,[Yo]:Ko,[$o]:$o,[Dr]:Zo,[Xo]:Xo,[Ko]:Yo,[Jo]:Jo,[Zo]:Dr},Xn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,a=n.length;s<a;s++)n[s].call(this,t);t.target=null}}},bi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var th=Math.PI/180,tl=180/Math.PI;function Bs(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bi[r&255]+bi[r>>8&255]+bi[r>>16&255]+bi[r>>24&255]+"-"+bi[t&255]+bi[t>>8&255]+"-"+bi[t>>16&15|64]+bi[t>>24&255]+"-"+bi[e&63|128]+bi[e>>8&255]+"-"+bi[e>>16&255]+bi[e>>24&255]+bi[i&255]+bi[i>>8&255]+bi[i>>16&255]+bi[i>>24&255]).toLowerCase()}function ue(r,t,e){return Math.max(t,Math.min(e,r))}function sp(r,t){return(r%t+t)%t}function eh(r,t,e){return(1-e)*r+e*t}function cc(r){return Math.pow(2,Math.floor(Math.log2(r)))}function hc(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function If(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=hc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function Df(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=hc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var cu=class cu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*n+t.x,this.y=s*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};cu.prototype.isVector2=!0;var Nt=cu,mi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],f=i[n+3],u=s[a+0],p=s[a+1],d=s[a+2],x=s[a+3];if(f!==x||l!==u||c!==p||h!==d){let g=l*u+c*p+h*d+f*x;g<0&&(u=-u,p=-p,d=-d,x=-x,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),b=Math.sin(v);m=Math.sin(m*v)/b,o=Math.sin(o*v)/b,l=l*m+u*o,c=c*m+p*o,h=h*m+d*o,f=f*m+x*o}else{l=l*m+u*o,c=c*m+p*o,h=h*m+d*o,f=f*m+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],f=s[a],u=s[a+1],p=s[a+2],d=s[a+3];return t[e]=o*d+h*f+l*p-c*u,t[e+1]=l*d+h*u+c*f-o*p,t[e+2]=c*d+h*p+o*u-l*f,t[e+3]=h*d-o*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),f=o(s/2),u=l(i/2),p=l(n/2),d=l(s/2);switch(a){case"XYZ":this._x=u*h*f+c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f-u*p*d;break;case"YXZ":this._x=u*h*f+c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f+u*p*d;break;case"ZXY":this._x=u*h*f-c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f-u*p*d;break;case"ZYX":this._x=u*h*f-c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f+u*p*d;break;case"YZX":this._x=u*h*f+c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f-u*p*d;break;case"XZY":this._x=u*h*f-c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f+u*p*d;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-n)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(s+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(s-c)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(a-n)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,s=-s,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},hu=class hu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-s*n),f=2*(s*i-a*e);return this.x=e+l*c+a*f-o*h,this.y=i+l*h+o*c-s*f,this.z=n+l*f+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ih.copy(this).projectOnVector(t),this.sub(ih)}reflect(t){return this.sub(ih.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hu.prototype.isVector3=!0;var N=hu,ih=new N,xd=new mi,uu=class uu{constructor(t,e,i,n,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c)}set(t,e,i,n,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],p=i[5],d=i[8],x=n[0],g=n[3],m=n[6],v=n[1],b=n[4],_=n[7],M=n[2],w=n[5],y=n[8];return s[0]=a*x+o*v+l*M,s[3]=a*g+o*b+l*w,s[6]=a*m+o*_+l*y,s[1]=c*x+h*v+f*M,s[4]=c*g+h*b+f*w,s[7]=c*m+h*_+f*y,s[2]=u*x+p*v+d*M,s[5]=u*g+p*b+d*w,s[8]=u*m+p*_+d*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*s,p=c*s-a*l,d=e*f+i*u+n*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=f*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=u*x,t[4]=(h*e-n*l)*x,t[5]=(n*s-o*e)*x,t[6]=p*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nh.makeScale(t,e)),this}rotate(t){return Vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nh.makeRotation(-t)),this}translate(t,e){return Vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};uu.prototype.isMatrix3=!0;var Zt=uu,nh=new Zt,yd=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vd=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rp(){let r={enabled:!0,workingColorSpace:ma,spaces:{},convert:function(n,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===_e&&(n.r=os(n.r),n.g=os(n.g),n.b=os(n.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_e&&(n.r=Ir(n.r),n.g=Ir(n.g),n.b=Ir(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ps?ga:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[ma]:{primaries:t,whitePoint:i,transfer:ga,toXYZ:yd,fromXYZ:vd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fi},outputColorSpaceConfig:{drawingBufferColorSpace:fi}},[fi]:{primaries:t,whitePoint:i,transfer:_e,toXYZ:yd,fromXYZ:vd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fi}}}),r}var pe=rp();function os(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ir(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var vr,el=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{vr===void 0&&(vr=xa("canvas")),vr.width=t.width,vr.height=t.height;let n=vr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=vr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=os(s[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(os(e[i]/255)*255):e[i]=os(e[i]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ap=0,Fr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Bs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(sh(n[a].image)):s.push(sh(n[a]))}else s=sh(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function sh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?el.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var op=0,rh=new N,wi=class r extends Xn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=un,n=un,s=ke,a=Ei,o=Gi,l=zi,c=r.DEFAULT_ANISOTROPY,h=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Bs(),this.name="",this.source=new Fr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rh).x}get height(){return this.source.getSize(rh).y}get depth(){return this.source.getSize(rh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wn:t.x=t.x-Math.floor(t.x);break;case un:t.x=t.x<0?0:1;break;case jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wn:t.y=t.y-Math.floor(t.y);break;case un:t.y=t.y<0?0:1;break;case jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wi.DEFAULT_IMAGE=null;wi.DEFAULT_MAPPING=Xh;wi.DEFAULT_ANISOTROPY=1;var du=class du{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],d=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(d+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,_=(p+1)/2,M=(m+1)/2,w=(h+u)/4,y=(f+x)/4,S=(d+g)/4;return b>_&&b>M?b<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(b),n=w/i,s=y/i):_>M?_<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(_),i=w/n,s=S/n):M<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(M),i=y/s,n=S/s),this.set(i,n,s,e),this}let v=Math.sqrt((g-d)*(g-d)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-d)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};du.prototype.isVector4=!0;var jt=du,il=class extends Xn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new jt(0,0,t,e),this.scissorTest=!1,this.viewport=new jt(0,0,t,e),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new wi({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Fr(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends il{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},va=class extends wi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ze,this.minFilter=ze,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var nl=class extends wi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ze,this.minFilter=ze,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var wl=class wl{constructor(t,e,i,n,s,a,o,l,c,h,f,u,p,d,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,a,o,l,c,h,f,u,p,d,x,g)}set(t,e,i,n,s,a,o,l,c,h,f,u,p,d,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=p,m[7]=d,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/_r.setFromMatrixColumn(t,0).length(),s=1/_r.setFromMatrixColumn(t,1).length(),a=1/_r.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let u=a*h,p=a*f,d=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+d*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=d+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,d=c*h,x=c*f;e[0]=u+x*o,e[4]=d*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-d,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,d=c*h,x=c*f;e[0]=u-x*o,e[4]=-a*f,e[8]=d+p*o,e[1]=p+d*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,p=a*f,d=o*h,x=o*f;e[0]=l*h,e[4]=d*c-p,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=p*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,d=o*l,x=o*c;e[0]=l*h,e[4]=x-u*f,e[8]=d*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*f+d,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*l,p=a*c,d=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=a*h,e[9]=p*f-d,e[2]=d*f-p,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lp,t,cp)}lookAt(t,e,i){let n=this.elements;return Xi.subVectors(t,e),Xi.lengthSq()===0&&(Xi.z=1),Xi.normalize(),bs.crossVectors(i,Xi),bs.lengthSq()===0&&(Math.abs(i.z)===1?Xi.x+=1e-4:Xi.z+=1e-4,Xi.normalize(),bs.crossVectors(i,Xi)),bs.normalize(),po.crossVectors(Xi,bs),n[0]=bs.x,n[4]=po.x,n[8]=Xi.x,n[1]=bs.y,n[5]=po.y,n[9]=Xi.y,n[2]=bs.z,n[6]=po.z,n[10]=Xi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],p=i[13],d=i[2],x=i[6],g=i[10],m=i[14],v=i[3],b=i[7],_=i[11],M=i[15],w=n[0],y=n[4],S=n[8],C=n[12],A=n[1],P=n[5],F=n[9],L=n[13],z=n[2],Y=n[6],q=n[10],O=n[14],J=n[3],X=n[7],Z=n[11],lt=n[15];return s[0]=a*w+o*A+l*z+c*J,s[4]=a*y+o*P+l*Y+c*X,s[8]=a*S+o*F+l*q+c*Z,s[12]=a*C+o*L+l*O+c*lt,s[1]=h*w+f*A+u*z+p*J,s[5]=h*y+f*P+u*Y+p*X,s[9]=h*S+f*F+u*q+p*Z,s[13]=h*C+f*L+u*O+p*lt,s[2]=d*w+x*A+g*z+m*J,s[6]=d*y+x*P+g*Y+m*X,s[10]=d*S+x*F+g*q+m*Z,s[14]=d*C+x*L+g*O+m*lt,s[3]=v*w+b*A+_*z+M*J,s[7]=v*y+b*P+_*Y+M*X,s[11]=v*S+b*F+_*q+M*Z,s[15]=v*C+b*L+_*O+M*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],d=t[3],x=t[7],g=t[11],m=t[15],v=l*p-c*u,b=o*p-c*f,_=o*u-l*f,M=a*p-c*h,w=a*u-l*h,y=a*f-o*h;return e*(x*v-g*b+m*_)-i*(d*v-g*M+m*w)+n*(d*b-x*M+m*y)-s*(d*_-x*w+g*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(s*h-o*l)+n*(s*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],d=t[12],x=t[13],g=t[14],m=t[15],v=e*o-i*a,b=e*l-n*a,_=e*c-s*a,M=i*l-n*o,w=i*c-s*o,y=n*c-s*l,S=h*x-f*d,C=h*g-u*d,A=h*m-p*d,P=f*g-u*x,F=f*m-p*x,L=u*m-p*g,z=v*L-b*F+_*P+M*A-w*C+y*S;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/z;return t[0]=(o*L-l*F+c*P)*Y,t[1]=(n*F-i*L-s*P)*Y,t[2]=(x*y-g*w+m*M)*Y,t[3]=(u*w-f*y-p*M)*Y,t[4]=(l*A-a*L-c*C)*Y,t[5]=(e*L-n*A+s*C)*Y,t[6]=(g*_-d*y-m*b)*Y,t[7]=(h*y-u*_+p*b)*Y,t[8]=(a*F-o*A+c*S)*Y,t[9]=(i*A-e*F-s*S)*Y,t[10]=(d*w-x*_+m*v)*Y,t[11]=(f*_-h*w-p*v)*Y,t[12]=(o*C-a*P-l*S)*Y,t[13]=(e*P-i*C+n*S)*Y,t[14]=(x*b-d*M-g*v)*Y,t[15]=(h*M-f*b+u*v)*Y,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,a){return this.set(1,i,s,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,f=o+o,u=s*c,p=s*h,d=s*f,x=a*h,g=a*f,m=o*f,v=l*c,b=l*h,_=l*f,M=i.x,w=i.y,y=i.z;return n[0]=(1-(x+m))*M,n[1]=(p+_)*M,n[2]=(d-b)*M,n[3]=0,n[4]=(p-_)*w,n[5]=(1-(u+m))*w,n[6]=(g+v)*w,n[7]=0,n[8]=(d+b)*y,n[9]=(g-v)*y,n[10]=(1-(u+x))*y,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let a=_r.set(n[0],n[1],n[2]).length(),o=_r.set(n[4],n[5],n[6]).length(),l=_r.set(n[8],n[9],n[10]).length();s<0&&(a=-a),En.copy(this);let c=1/a,h=1/o,f=1/l;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=f,En.elements[9]*=f,En.elements[10]*=f,e.setFromRotationMatrix(En),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,s,a,o=dn,l=!1){let c=this.elements,h=2*s/(e-t),f=2*s/(i-n),u=(e+t)/(e-t),p=(i+n)/(i-n),d,x;if(l)d=s/(a-s),x=a*s/(a-s);else if(o===dn)d=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Nr)d=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,a,o=dn,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-n),u=-(e+t)/(e-t),p=-(i+n)/(i-n),d,x;if(l)d=1/(a-s),x=a/(a-s);else if(o===dn)d=-2/(a-s),x=-(a+s)/(a-s);else if(o===Nr)d=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};wl.prototype.isMatrix4=!0;var oe=wl,_r=new N,En=new oe,lp=new N(0,0,0),cp=new N(1,1,1),bs=new N,po=new N,Xi=new N,_d=new oe,bd=new mi,kn=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],f=n[2],u=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ue(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return _d.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_d,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bd.setFromEuler(this),this.setFromQuaternion(bd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var _a=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hp=0,Md=new N,br=new mi,is=new oe,mo=new N,aa=new N,up=new N,dp=new mi,wd=new N(1,0,0),Sd=new N(0,1,0),Ed=new N(0,0,1),Td={type:"added"},fp={type:"removed"},Mr={type:"childadded",child:null},ah={type:"childremoved",child:null},oh=!0,lh=!0,Li=class r extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new N,e=new kn,i=new mi,n=new N(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new oe},normalMatrix:{value:new Zt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=oh,this.matrixWorldAutoUpdate=lh,this.matrixWorldNeedsUpdate=!1,this.layers=new _a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.multiply(br),this}rotateOnWorldAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.premultiply(br),this}rotateX(t){return this.rotateOnAxis(wd,t)}rotateY(t){return this.rotateOnAxis(Sd,t)}rotateZ(t){return this.rotateOnAxis(Ed,t)}translateOnAxis(t,e){return Md.copy(t).applyQuaternion(this.quaternion),this.position.add(Md.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wd,t)}translateY(t){return this.translateOnAxis(Sd,t)}translateZ(t){return this.translateOnAxis(Ed,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?mo.copy(t):mo.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(aa,mo,this.up):is.lookAt(mo,aa,this.up),this.quaternion.setFromRotationMatrix(is),n&&(is.extractRotation(n.matrixWorld),br.setFromRotationMatrix(is),this.quaternion.premultiply(br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Td),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fp),ah.child=t,this.dispatchEvent(ah),ah.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),is.multiply(t.parent.matrixWorld)),t.applyMatrix4(is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Td),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,t,up),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,dp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),d=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),d.length>0&&(i.nodes=d)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lh=t}};Li.DEFAULT_UP=new N(0,1,0);var Pn=class extends Li{constructor(){super(),this.isGroup=!0,this.type="Group"}},pp={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,d=.005;c.inputState.pinching&&u>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pp)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Pn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tn={h:0,s:0,l:0},js={h:0,s:0,l:0};function ch(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Ft=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,pe.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=pe.workingColorSpace){if(t=sp(t,1),e=ue(e,0,1),i=ue(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=ch(a,s,t+1/3),this.g=ch(a,s,t),this.b=ch(a,s,t-1/3)}return pe.colorSpaceToWorking(this,n),this}setStyle(t,e=fi){function i(s){s!==void 0&&parseFloat(s)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fi){let i=Nf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=os(t.r),this.g=os(t.g),this.b=os(t.b),this}copyLinearToSRGB(t){return this.r=Ir(t.r),this.g=Ir(t.g),this.b=Ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fi){return pe.workingToColorSpace(Mi.copy(this),t),Math.round(ue(Mi.r*255,0,255))*65536+Math.round(ue(Mi.g*255,0,255))*256+Math.round(ue(Mi.b*255,0,255))}getHexString(t=fi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(Mi.copy(this),e);let i=Mi.r,n=Mi.g,s=Mi.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(n-s)/f+(n<s?6:0);break;case n:l=(s-i)/f+2;break;case s:l=(i-n)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(Mi.copy(this),e),t.r=Mi.r,t.g=Mi.g,t.b=Mi.b,t}getStyle(t=fi){pe.workingToColorSpace(Mi.copy(this),t);let e=Mi.r,i=Mi.g,n=Mi.b;return t!==fi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Tn),this.setHSL(Tn.h+t,Tn.s+e,Tn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Tn),t.getHSL(js),Tn.s===0&&(Tn.h=js.h),js.s===0&&(js.h=Tn.h);let i=eh(Tn.h,js.h,e),n=eh(Tn.s,js.s,e),s=eh(Tn.l,js.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mi=new Ft;Ft.NAMES=Nf;var $i=class extends Li{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},An=new N,ns=new N,hh=new N,ss=new N,wr=new N,Sr=new N,Ad=new N,uh=new N,dh=new N,fh=new N,ph=new jt,mh=new jt,gh=new jt,ba=class r{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),An.subVectors(t,e),n.cross(An);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){An.subVectors(n,e),ns.subVectors(i,e),hh.subVectors(t,e);let a=An.dot(An),o=An.dot(ns),l=An.dot(hh),c=ns.dot(ns),h=ns.dot(hh),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let u=1/f,p=(c*l-o*h)*u,d=(a*h-o*l)*u;return s.set(1-p-d,d,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(t,e,i,n,s,a,o,l){return this.getBarycoord(t,e,i,n,ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ss.x),l.addScaledVector(a,ss.y),l.addScaledVector(o,ss.z),l)}static getInterpolatedAttribute(t,e,i,n,s,a){return ph.setScalar(0),mh.setScalar(0),gh.setScalar(0),ph.fromBufferAttribute(t,e),mh.fromBufferAttribute(t,i),gh.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(ph,s.x),a.addScaledVector(mh,s.y),a.addScaledVector(gh,s.z),a}static isFrontFacing(t,e,i,n){return An.subVectors(i,e),ns.subVectors(t,e),An.cross(ns).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),An.cross(ns).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,a,o;wr.subVectors(n,i),Sr.subVectors(s,i),uh.subVectors(t,i);let l=wr.dot(uh),c=Sr.dot(uh);if(l<=0&&c<=0)return e.copy(i);dh.subVectors(t,n);let h=wr.dot(dh),f=Sr.dot(dh);if(h>=0&&f<=h)return e.copy(n);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(wr,a);fh.subVectors(t,s);let p=wr.dot(fh),d=Sr.dot(fh);if(d>=0&&p<=d)return e.copy(s);let x=p*c-l*d;if(x<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(i).addScaledVector(Sr,o);let g=h*d-p*f;if(g<=0&&f-h>=0&&p-d>=0)return Ad.subVectors(s,n),o=(f-h)/(f-h+(p-d)),e.copy(n).addScaledVector(Ad,o);let m=1/(g+x+u);return a=x*m,o=u*m,e.copy(i).addScaledVector(wr,a).addScaledVector(Sr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Si=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Rn):Rn.fromBufferAttribute(s,a),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),go.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),go.copy(i.boundingBox)),go.applyMatrix4(t.matrixWorld),this.union(go)}let n=t.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(oa),xo.subVectors(this.max,oa),Er.subVectors(t.a,oa),Tr.subVectors(t.b,oa),Ar.subVectors(t.c,oa),!xh(mp,Er,Tr,Ar,xo)))return!1;Ms.subVectors(Tr,Er),ws.subVectors(Ar,Tr),Qs.subVectors(Er,Ar);let e=[0,-Ms.z,Ms.y,0,-ws.z,ws.y,0,-Qs.z,Qs.y,Ms.z,0,-Ms.x,ws.z,0,-ws.x,Qs.z,0,-Qs.x,-Ms.y,Ms.x,0,-ws.y,ws.x,0,-Qs.y,Qs.x,0];return xh(e,Er,Tr,Ar,xo)?(yo.crossVectors(Ms,ws),e=[yo.x,yo.y,yo.z],xh(e,Er,Tr,Ar,xo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},rs=[new N,new N,new N,new N,new N,new N,new N,new N],Rn=new N,go=new Si,Er=new N,Tr=new N,Ar=new N,Ms=new N,ws=new N,Qs=new N,oa=new N,xo=new N,yo=new N,tr=new N,mp=[1,0,0,0,1,0,0,0,1];function xh(r,t,e,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){tr.fromArray(r,s);let o=n.x*Math.abs(tr.x)+n.y*Math.abs(tr.y)+n.z*Math.abs(tr.z),l=t.dot(tr),c=e.dot(tr),h=i.dot(tr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var $e=new N,vo=new Nt,gp=0,ne=class extends Xn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=nu,this.updateRanges=[],this.gpuType=Hi,this.version=0,this._normalizationScale=t!==void 0?hc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)vo.fromBufferAttribute(this,e),vo.applyMatrix3(t),this.setXY(e,vo.x,vo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):If(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Df(t,this.array)}};var Ma=class extends ne{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var wa=class extends ne{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Xe=class extends ne{constructor(t,e,i){super(new Float32Array(t),e,i)}},xp=new Si,la=new N,yh=new N,ei=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):xp.setFromPoints(t).getCenter(i);let n=0;for(let s=0,a=t.length;s<a;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;la.subVectors(t,this.center);let e=la.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(la,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(la.copy(t.center).add(yh)),this.expandByPoint(la.copy(t.center).sub(yh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},yp=0,hn=new oe,vh=new Li,Rr=new N,Yi=new Si,ca=new Si,Hn=new N,_o=new N,bo=new N,We=class r extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ep(t)?wa:Ma)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Zt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,i){return hn.makeTranslation(t,e,i),this.applyMatrix4(hn),this}scale(t,e,i){return hn.makeScale(t,e,i),this.applyMatrix4(hn),this}lookAt(t){return vh.lookAt(t),vh.updateMatrix(),this.applyMatrix4(vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xe(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];Yi.setFromBufferAttribute(s),this.morphTargetsRelative?(_o.addVectors(this.boundingBox.min,Yi.min),bo.addVectors(this.boundingBox.max,Yi.max),this.boundingBox.expandByPoint(_o),this.boundingBox.expandByPoint(bo)):(this.boundingBox.expandByPoint(Yi.min),this.boundingBox.expandByPoint(Yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(Yi.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];ca.setFromBufferAttribute(o),this.morphTargetsRelative?(_o.addVectors(Yi.min,ca.min),bo.addVectors(Yi.max,ca.max),Yi.expandByPoint(_o),Yi.expandByPoint(bo)):(Yi.expandByPoint(ca.min),Yi.expandByPoint(ca.max))}Yi.getCenter(i);let n=0;for(let s=0,a=t.count;s<a;s++)Hn.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Hn));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Hn.fromBufferAttribute(o,c),l&&(Rr.fromBufferAttribute(t,c),Hn.add(Rr)),n=Math.max(n,i.distanceToSquared(Hn))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ne(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new N,l[C]=new N;let h=new N,f=new N,u=new N,p=new Nt,d=new Nt,x=new Nt,g=new N,m=new N;function v(C,A,P){c[C]=c[A]=c[P]=1,h.fromBufferAttribute(i,C),f.fromBufferAttribute(i,A),u.fromBufferAttribute(i,P),p.fromBufferAttribute(s,C),d.fromBufferAttribute(s,A),x.fromBufferAttribute(s,P),f.sub(h),u.sub(h),d.sub(p),x.sub(p);let F=1/(d.x*x.y-x.x*d.y);isFinite(F)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(F),m.copy(u).multiplyScalar(d.x).addScaledVector(f,-x.x).multiplyScalar(F),o[C].add(g),o[A].add(g),o[P].add(g),l[C].add(m),l[A].add(m),l[P].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,A=b.length;C<A;++C){let P=b[C],F=P.start,L=P.count;for(let z=F,Y=Math.min(t.count,F+L);z<Y;z+=3)v(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let _=new N,M=new N,w=new N,y=new N;function S(C){w.fromBufferAttribute(n,C),y.copy(w);let A=o[C];_.copy(A),_.sub(w.multiplyScalar(w.dot(A))).normalize(),_.lengthSq()===0&&(Math.abs(y.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(y,_).normalize()),M.crossVectors(y,A);let F=M.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,F)}for(let C=0,A=i.count;C<A;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ne(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let n=new N,s=new N,a=new N,o=new N,l=new N,c=new N,h=new N,f=new N;if(t)for(let u=0,p=t.count;u<p;u+=3){let d=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);n.fromBufferAttribute(e,d),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,s),f.subVectors(n,s),h.cross(f),o.fromBufferAttribute(i,d),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)n.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,s),f.subVectors(n,s),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Hn.fromBufferAttribute(t,e),Hn.normalize(),t.setXYZ(e,Hn.x,Hn.y,Hn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),p=0,d=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let m=0;m<h;m++)u[d++]=c[p++]}return new ne(u,h,f)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],f=s[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Es=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=nu,this.updateRanges=[],this.version=0,this.uuid=Bs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Rd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Rd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Rd(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=Bs()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var ki=new N,ii=class r{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?hc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ki.fromBufferAttribute(this,e),ki.applyMatrix4(t),this.setXYZ(e,ki.x,ki.y,ki.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ki.fromBufferAttribute(this,e),ki.applyNormalMatrix(t),this.setXYZ(e,ki.x,ki.y,ki.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ki.fromBufferAttribute(this,e),ki.transformDirection(t),this.setXYZ(e,ki.x,ki.y,ki.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){ya("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new ne(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ya("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):If(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Df(t,this.data.array)}},_h=new N,vp=new N,_p=new Zt,Cn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=_h.subVectors(i,e).cross(vp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(_h),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||_p.getNormalMatrix(t),n=this.coplanarPoint(_h).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},bp=0,ls=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Bs(),this.name="",this.type="Material",this.blending=Ns,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oh,this.blendDst=ds,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wo,this.stencilZFail=Wo,this.stencilZPass=Wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=n(t.textures),a=n(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Cn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Nt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var as=new N,bh=new N,Mo=new N,wo=new N,Br=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,as)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=as.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(as.copy(this.origin).addScaledVector(this.direction,e),as.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){bh.copy(t).add(e).multiplyScalar(.5),Mo.copy(e).sub(t).normalize(),wo.copy(this.origin).sub(bh);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Mo),o=wo.dot(this.direction),l=-wo.dot(Mo),c=wo.lengthSq(),h=Math.abs(1-a*a),f,u,p,d;if(h>0)if(f=a*l-o,u=a*o-l,d=s*h,f>=0)if(u>=-d)if(u<=d){let x=1/h;f*=x,u*=x,p=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=s,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-d?(f=Math.max(0,-(-a*s+o)),u=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+u*(u+2*l)+c):u<=d?(f=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(f=Math.max(0,-(a*s+o)),u=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+u*(u+2*l)+c);else u=a>0?-s:s,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(bh).addScaledVector(Mo,u),p}intersectSphere(t,e){if(t.radius<0)return null;as.subVectors(t.center,this.origin);let i=as.dot(this.direction),n=as.dot(as)-i*i,s=t.radius*t.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||s>n||((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,as)!==null}intersectTriangle(t,e,i,n,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,p=t.z-a.z,d=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=i.x-a.x,v=i.y-a.y,b=i.z-a.z,_=Math.abs(l),M=Math.abs(c),w=Math.abs(h),y,S,C,A,P,F,L,z,Y,q,O,J;if(_>=M&&_>=w?(C=l,F=f,Y=d,J=m,l>=0?(y=c,S=h,A=u,P=p,L=x,z=g,q=v,O=b):(y=h,S=c,A=p,P=u,L=g,z=x,q=b,O=v)):M>=w?(C=c,F=u,Y=x,J=v,c>=0?(y=h,S=l,A=p,P=f,L=g,z=d,q=b,O=m):(y=l,S=h,A=f,P=p,L=d,z=g,q=m,O=b)):(C=h,F=p,Y=g,J=b,h>=0?(y=l,S=c,A=f,P=u,L=d,z=x,q=m,O=v):(y=c,S=l,A=u,P=f,L=x,z=d,q=v,O=m)),C===0)return null;let X=y/C,Z=S/C,lt=1/C,ct=A-X*F,Dt=P-Z*F,K=L-X*Y,xt=z-Z*Y,St=q-X*J,Mt=O-Z*J,ht=St*xt-Mt*K,Ot=ct*Mt-Dt*St,De=K*Dt-xt*ct;if(n){if(ht<0||Ot<0||De<0)return null}else if((ht<0||Ot<0||De<0)&&(ht>0||Ot>0||De>0))return null;let zt=ht+Ot+De;if(zt===0)return null;let be=lt*(ht*F+Ot*Y+De*J);return(zt>0?be<0:be>0)?null:this.at(be/zt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sl=class extends ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Cd=new oe,er=new Br,So=new ei,Pd=new N,Eo=new N,To=new N,Ao=new N,kd=new N,Ld=new N,Id=new N,Ro=new Nt,Co=new Nt,Po=new Nt,Mh=new jt,ko=new jt,Dd=new N,Lo=new N,me=class extends Li{constructor(t=new We,e=new sl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,s=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(a&&l){ko.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Mh.fromBufferAttribute(a[c],e),o?ko.addScaledVector(Mh,f):ko.addScaledVector(Mh.sub(i),f))}i.add(ko)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),So.copy(i.boundingSphere),So.applyMatrix4(s),er.copy(t.ray).recast(t.near),!(So.containsPoint(er.origin)===!1&&(er.intersectSphere(So,Pd)===null||er.origin.distanceToSquared(Pd)>(t.far-t.near)**2))&&(Cd.copy(s).invert(),er.copy(t.ray).applyMatrix4(Cd),!(i.boundingBox!==null&&er.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,er)))}_computeIntersections(t,e,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,x=u.length;d<x;d++){let g=u[d],m=a[g.materialIndex],v=Math.max(g.start,p.start),b=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let _=v,M=b;_<M;_+=3){let w=o.getX(_),y=o.getX(_+1),S=o.getX(_+2);n=Io(this,m,t,i,c,h,f,w,y,S),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let d=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=d,m=x;g<m;g+=3){let v=o.getX(g),b=o.getX(g+1),_=o.getX(g+2);n=Io(this,a,t,i,c,h,f,v,b,_),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,x=u.length;d<x;d++){let g=u[d],m=a[g.materialIndex],v=Math.max(g.start,p.start),b=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let _=v,M=b;_<M;_+=3){let w=_,y=_+1,S=_+2;n=Io(this,m,t,i,c,h,f,w,y,S),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let d=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=d,m=x;g<m;g+=3){let v=g,b=g+1,_=g+2;n=Io(this,a,t,i,c,h,f,v,b,_),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function Mp(r,t,e,i,n,s,a,o){let l;if(t.side===ni?l=i.intersectTriangle(a,s,n,!0,o):l=i.intersectTriangle(n,s,a,t.side===$n,o),l===null)return null;Lo.copy(o),Lo.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Lo);return c<e.near||c>e.far?null:{distance:c,point:Lo.clone(),object:r}}function Io(r,t,e,i,n,s,a,o,l,c){r.getVertexAttribute("position",o,Eo),r.getVertexAttribute("position",l,To),r.getVertexAttribute("position",c,Ao);let h=Mp(r,t,e,i,Eo,To,Ao,Dd);if(h){let f=new N;ba.getBarycoord(Dd,Eo,To,Ao,f),n&&(r.getVertexAttribute("uv",o,Ro),r.getVertexAttribute("uv",l,Co),r.getVertexAttribute("uv",c,Po),h.uv=new Nt().addScaledVector(Ro,f.x).addScaledVector(Co,f.y).addScaledVector(Po,f.z)),s&&(r.getVertexAttribute("uv1",o,Ro),r.getVertexAttribute("uv1",l,Co),r.getVertexAttribute("uv1",c,Po),h.uv1=new Nt().addScaledVector(Ro,f.x).addScaledVector(Co,f.y).addScaledVector(Po,f.z)),a&&(r.getVertexAttribute("normal",o,kd),r.getVertexAttribute("normal",l,Ld),r.getVertexAttribute("normal",c,Id),h.normal=new N().addScaledVector(kd,f.x).addScaledVector(Ld,f.y).addScaledVector(Id,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};ba.getNormal(Eo,To,Ao,u.normal),h.face=u,h.barycoord=f}return h}var ha=new jt,Nd=new jt,Ud=new jt,Fd=new jt,ua=new jt,Do=new N,wh=new ei,Od=new oe,Sh=new Br,Sa=class extends me{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Th,this.bindMatrix=new oe,this.bindMatrixInverse=new oe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Si),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Do),this.boundingBox.expandByPoint(Do)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ei),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Do),this.boundingSphere.expandByPoint(Do)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wh.copy(this.boundingSphere),wh.applyMatrix4(n),t.ray.intersectsSphere(wh)!==!1&&(Od.copy(n).invert(),Sh.copy(t.ray).applyMatrix4(Od),!(this.boundingBox!==null&&Sh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Sh)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(ua.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,ua),i.x=ua.x,i.y=ua.y,i.z=ua.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new jt,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Th?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Bt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,n=this.geometry;Nd.fromBufferAttribute(n.attributes.skinIndex,t),Ud.fromBufferAttribute(n.attributes.skinWeight,t),e.isVector4?(ha.copy(e),e.set(0,0,0,0)):(ha.set(e.x,e.y,e.z,1),e.set(0,0,0)),ha.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=Ud.getComponent(s);if(a!==0){let o=Nd.getComponent(s);Fd.copy(ha).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector(Fd,a)}}return e.isVector4&&(e.w=ha.w),e.applyMatrix4(this.bindMatrixInverse)}},zr=class extends Li{constructor(){super(),this.isBone=!0,this.type="Bone"}},Oi=class extends wi{constructor(t=null,e=1,i=1,n,s,a,o,l,c=ze,h=ze,f,u){super(null,a,o,l,c,h,n,s,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Bd=new oe,wp=new oe,Ea=class r{constructor(t=[],e=[]){this.uuid=Bs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Bt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new oe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new oe;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,a=t.length;s<a;s++){let o=t[s]?t[s].matrixWorld:wp;Bd.multiplyMatrices(o,e[s]),Bd.toArray(i,s*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Oi(e,t,t,Gi,Hi);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){let s=t.bones[i],a=e[s];a===void 0&&(Bt("Skeleton: No bone found with UUID:",s),a=new zr),this.bones.push(a),this.boneInverses.push(new oe().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let n=0,s=e.length;n<s;n++){let a=e[n];t.bones.push(a.uuid);let o=i[n];t.boneInverses.push(o.toArray())}return t}},Ts=class extends ne{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cr=new oe,zd=new oe,No=[],Hd=new Si,Sp=new oe,da=new me,fa=new ei,Ta=class extends me{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ts(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Sp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cr),Hd.copy(t.boundingBox).applyMatrix4(Cr),this.boundingBox.union(Hd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cr),fa.copy(t.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(fa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(da.geometry=this.geometry,da.material=this.material,da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(i),t.ray.intersectsSphere(fa)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Cr),zd.multiplyMatrices(i,Cr),da.matrixWorld=zd,da.raycast(t,No);for(let a=0,o=No.length;a<o;a++){let l=No[a];l.instanceId=s,l.object=this,e.push(l)}No.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Oi(new Float32Array(n*this.count),n,this.count,Wr,Hi));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ir=new ei,Ep=new Nt(.5,.5),Uo=new N,As=class{constructor(t=new Cn,e=new Cn,i=new Cn,n=new Cn,s=new Cn,a=new Cn){this.planes=[t,e,i,n,s,a]}set(t,e,i,n,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=dn,i=!1){let n=this.planes,s=t.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],f=s[5],u=s[6],p=s[7],d=s[8],x=s[9],g=s[10],m=s[11],v=s[12],b=s[13],_=s[14],M=s[15];if(n[0].setComponents(c-a,p-h,m-d,M-v).normalize(),n[1].setComponents(c+a,p+h,m+d,M+v).normalize(),n[2].setComponents(c+o,p+f,m+x,M+b).normalize(),n[3].setComponents(c-o,p-f,m-x,M-b).normalize(),i)n[4].setComponents(l,u,g,_).normalize(),n[5].setComponents(c-l,p-u,m-g,M-_).normalize();else if(n[4].setComponents(c-l,p-u,m-g,M-_).normalize(),e===dn)n[5].setComponents(c+l,p+u,m+g,M+_).normalize();else if(e===Nr)n[5].setComponents(l,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(t){ir.center.set(0,0,0);let e=Ep.distanceTo(t.center);return ir.radius=.7071067811865476+e,ir.applyMatrix4(t.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Uo.x=n.normal.x>0?t.max.x:t.min.x,Uo.y=n.normal.y>0?t.max.y:t.min.y,Uo.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gd=new oe,rl=class r{constructor(){this.coordinateSystem=dn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let s=e[n];Gd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new As),i[n].setFromProjectionMatrix(Gd,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new As),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new r().copy(this)}};var al=class extends ls{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vd=new oe,kh=new Br,Fo=new ei,Oo=new N,Aa=class extends Li{constructor(t=new We,e=new al){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fo.copy(i.boundingSphere),Fo.applyMatrix4(n),Fo.radius+=s,t.ray.intersectsSphere(Fo)===!1)return;Vd.copy(n).invert(),kh.copy(t.ray).applyMatrix4(Vd);let o=s/n.getMaxScaleOnAxis(),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let d=u,x=p;d<x;d++){let g=c.getX(d);Oo.fromBufferAttribute(f,g),Wd(Oo,g,l,n,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let d=u,x=p;d<x;d++)Oo.fromBufferAttribute(f,d),Wd(Oo,d,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=n.length;s<a;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Wd(r,t,e,i,n,s,a){let o=kh.distanceSqToPoint(r);if(o<e){let l=new N;kh.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ra=class extends wi{constructor(t=[],e=fs,i,n,s,a,o,l,c,h){super(t,e,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var cs=class extends wi{constructor(t,e,i=Ln,n,s,a,o=ze,l=ze,c,h=qn,f=1){if(h!==qn&&h!==Kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ca=class extends cs{constructor(t,e=Ln,i=fs,n,s,a=ze,o=ze,l,c=qn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,n,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Pa=class extends wi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Hr=class r extends We{constructor(t=1,e=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,p=0;d("z","y","x",-1,-1,i,e,t,a,s,0),d("z","y","x",1,-1,i,e,-t,a,s,1),d("x","z","y",1,1,t,i,e,n,a,2),d("x","z","y",1,-1,t,i,-e,n,a,3),d("x","y","z",1,-1,t,e,i,n,s,4),d("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(f,2));function d(x,g,m,v,b,_,M,w,y,S,C){let A=_/y,P=M/S,F=_/2,L=M/2,z=w/2,Y=y+1,q=S+1,O=0,J=0,X=new N;for(let Z=0;Z<q;Z++){let lt=Z*P-L;for(let ct=0;ct<Y;ct++){let Dt=ct*A-F;X[x]=Dt*v,X[g]=lt*b,X[m]=z,c.push(X.x,X.y,X.z),X[x]=0,X[g]=0,X[m]=w>0?1:-1,h.push(X.x,X.y,X.z),f.push(ct/y),f.push(1-Z/S),O+=1}}for(let Z=0;Z<S;Z++)for(let lt=0;lt<y;lt++){let ct=u+lt+Y*Z,Dt=u+lt+Y*(Z+1),K=u+(lt+1)+Y*(Z+1),xt=u+(lt+1)+Y*Z;l.push(ct,Dt,xt),l.push(Dt,K,xt),J+=6}o.addGroup(p,J,C),p+=J,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ka=class r extends We{constructor(t=[new Nt(0,-.5),new Nt(.5,0),new Nt(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=ue(n,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],h=1/e,f=new N,u=new Nt,p=new N,d=new N,x=new N,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,p.x=m*1,p.y=-g,p.z=m*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,p.x=m*1,p.y=-g,p.z=m*0,d.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(d)}for(let v=0;v<=e;v++){let b=i+v*h*n,_=Math.sin(b),M=Math.cos(b);for(let w=0;w<=t.length-1;w++){f.x=t[w].x*_,f.y=t[w].y,f.z=t[w].x*M,a.push(f.x,f.y,f.z),u.x=v/e,u.y=w/(t.length-1),o.push(u.x,u.y);let y=l[3*w+0]*_,S=l[3*w+1],C=l[3*w+0]*M;c.push(y,S,C)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){let _=b+v*t.length,M=_,w=_+t.length,y=_+t.length+1,S=_+1;s.push(M,w,S),s.push(y,S,w)}this.setIndex(s),this.setAttribute("position",new Xe(a,3)),this.setAttribute("uv",new Xe(o,2)),this.setAttribute("normal",new Xe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}};var Zi=class r extends We{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,f=t/o,u=e/l,p=[],d=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*u-a;for(let b=0;b<c;b++){let _=b*f-s;d.push(_,-v,0),x.push(0,0,1),g.push(b/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let b=v+c*m,_=v+c*(m+1),M=v+1+c*(m+1),w=v+1+c*m;p.push(b,_,w),p.push(_,M,w)}this.setIndex(p),this.setAttribute("position",new Xe(d,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},La=class r extends We{constructor(t=.5,e=1,i=32,n=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],h=[],f=t,u=(e-t)/n,p=new N,d=new Nt;for(let x=0;x<=n;x++){for(let g=0;g<=i;g++){let m=s+g/i*a;p.x=f*Math.cos(m),p.y=f*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/e+1)/2,d.y=(p.y/e+1)/2,h.push(d.x,d.y)}f+=u}for(let x=0;x<n;x++){let g=x*(i+1);for(let m=0;m<i;m++){let v=m+g,b=v,_=v+i+1,M=v+i+2,w=v+1;o.push(b,_,w),o.push(_,M,w)}}this.setIndex(o),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var nr=class r extends We{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new N,u=new N,p=[],d=[],x=[],g=[];for(let m=0;m<=i;m++){let v=[],b=m/i,_=a+b*o,M=t*Math.cos(_),w=Math.sqrt(t*t-M*M),y=0;m===0&&a===0?y=.5/e:m===i&&l===Math.PI&&(y=-.5/e);for(let S=0;S<=e;S++){let C=S/e,A=n+C*s;f.x=-w*Math.cos(A),f.y=M,f.z=w*Math.sin(A),d.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),g.push(C+y,1-b),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let b=h[m][v+1],_=h[m][v],M=h[m+1][v],w=h[m+1][v+1];(m!==0||a>0)&&p.push(b,_,w),(m!==i-1||l<Math.PI)&&p.push(_,M,w)}this.setIndex(p),this.setAttribute("position",new Xe(d,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function lr(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];if(qd(n))n.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(qd(n[0])){let s=[];for(let a=0,o=n.length;a<o;a++)s[a]=n[a].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Ai(r){let t={};for(let e=0;e<r.length;e++){let i=lr(r[e]);for(let n in i)t[n]=i[n]}return t}function qd(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Tp(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function ru(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var uc={clone:lr,merge:Ai},Ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Me=class extends ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ap,this.fragmentShader=Rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=Tp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Ft().setHex(n.value);break;case"v2":this.uniforms[i].value=new Nt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new N().fromArray(n.value);break;case"v4":this.uniforms[i].value=new jt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Zt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new oe().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ol=class extends Me{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Rs=class extends ls{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lc,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ll=class extends ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cl=class extends ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Pr(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function Bo(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var Cs=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let a=0;a!==n;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hl=class extends Cs{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rh,endingEnd:Rh}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,a=t+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ch:s=t,o=2*e-i;break;case Ph:s=n.length-2,o=e+n[s]-n[s+1];break;default:s=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ch:a=t,l=2*i-e;break;case Ph:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,d=(i-e)/(n-e),x=d*d,g=x*d,m=-u*g+2*u*x-u*d,v=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*d+1,b=(-1-p)*g+(1.5+p)*x+.5*d,_=p*g-p*x;for(let M=0;M!==o;++M)s[M]=m*a[h+M]+v*a[c+M]+b*a[l+M]+_*a[f+M];return s}},ul=class extends Cs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),f=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*f+a[l+u]*h;return s}},dl=class extends Cs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},fl=class extends Cs{interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(i-e)/(n-e),x=1-d;for(let g=0;g!==o;++g)s[g]=a[c+g]*x+a[l+g]*d;return s}let u=o*2,p=t-1;for(let d=0;d!==o;++d){let x=a[c+d],g=a[l+d],m=p*u+d*2,v=f[m],b=f[m+1],_=t*u+d*2,M=h[_],w=h[_+1],y=Pp(i,e,v,M,n);s[d]=Uf(y,x,b,w,g)}return s}};function Uf(r,t,e,i,n){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*i+r*r*r*n}function Cp(r,t,e,i,n){let s=1-r;return 3*s*s*(e-t)+6*s*r*(i-e)+3*r*r*(n-i)}function Pp(r,t,e,i,n){let s=(r-t)/(n-t);for(let a=0;a<8;a++){let o=Uf(s,t,e,i,n)-r;if(Math.abs(o)<1e-10)break;let l=Cp(s,t,e,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Ki=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pr(e,this.TimeBufferType),this.values=Pr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Pr(t.times,Array),values:Pr(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Bo(t.settings)&&(i.settings={inTangents:Pr(t.settings.inTangents,Array),outTangents:Pr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new fl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case pa:e=this.InterpolantFactoryMethodDiscrete;break;case Qo:e=this.InterpolantFactoryMethodLinear;break;case Vo:e=this.InterpolantFactoryMethodSmooth;break;case Ah:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Bt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pa;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return Vo;case this.InterpolantFactoryMethodBezier:return Ah}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Bo(this.settings)&&(Xd(this.settings.inTangents,t),Xd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Bo(this.settings)&&(Yd(this.settings.inTangents,t),Yd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Vt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Vt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&np(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Vt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Vo,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let f=o*i,u=f-i,p=f+i;for(let d=0;d!==i;++d){let x=e[f+d];if(x!==e[u+d]||x!==e[p+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let p=0;p!==i;++p)e[u+p]=e[f+p]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Bo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Xd(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]+=t}function Yd(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]*=t}Ki.prototype.ValueTypeName="";Ki.prototype.TimeBufferType=Float32Array;Ki.prototype.ValueBufferType=Float32Array;Ki.prototype.DefaultInterpolation=Qo;var Ps=class extends Ki{constructor(t,e,i){super(t,e,i)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=pa;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends Ki{constructor(t,e,i,n){super(t,e,i,n)}};pl.prototype.ValueTypeName="color";var ml=class extends Ki{constructor(t,e,i,n){super(t,e,i,n)}};ml.prototype.ValueTypeName="number";var gl=class extends Cs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)mi.slerpFlat(s,0,a,c-o,a,c,l);return s}},Ia=class extends Ki{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}};Ia.prototype.ValueTypeName="quaternion";Ia.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends Ki{constructor(t,e,i){super(t,e,i)}};ks.prototype.ValueTypeName="string";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=pa;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends Ki{constructor(t,e,i,n){super(t,e,i,n)}};xl.prototype.ValueTypeName="vector";var yl=class{constructor(t,e,i){let n=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&n.onStart!==void 0&&n.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],d=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ff=new yl,vl=class{constructor(t){this.manager=t!==void 0?t:Ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};vl.DEFAULT_MATERIAL_NAME="__DEFAULT";var _l=class extends Li{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Eh=new oe,$d=new N,Zd=new N,bl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=zi,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;$d.setFromMatrixPosition(t.matrixWorld),e.position.copy($d),Zd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Eh,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=n?n.z/s.x:1,o=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;t.coordinateSystem===Nr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Eh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},zo=new N,Ho=new mi,Gn=new N,sr=class extends Li{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(zo,Ho,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,Ho,Gn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(zo,Ho,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,Ho,Gn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Ss=new N,Kd=new Nt,Jd=new Nt,pi=class extends sr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=tl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(th*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tl*2*Math.atan(Math.tan(th*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z)}getViewSize(t,e){return this.getViewBounds(t,Kd,Jd),e.subVectors(Jd,Kd)}setViewOffset(t,e,i,n,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(th*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var hs=class extends sr{constructor(t=-1,e=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Lh=class extends bl{constructor(){super(new hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ls=class extends _l{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Li.DEFAULT_UP),this.updateMatrix(),this.target=new Li,this.shadow=new Lh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Yn=class extends We{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Is=class extends Es{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var kr=-90,Lr=1,Ds=class extends Li{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new pi(kr,Lr,t,e);n.layers=this.layers,this.add(n);let s=new pi(kr,Lr,t,e);s.layers=this.layers,this.add(s);let a=new pi(kr,Lr,t,e);a.layers=this.layers,this.add(a);let o=new pi(kr,Lr,t,e);o.layers=this.layers,this.add(o);let l=new pi(kr,Lr,t,e);l.layers=this.layers,this.add(l);let c=new pi(kr,Lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===dn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Nr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},Ml=class extends pi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var au="\\[\\]\\.:\\/",kp=new RegExp("["+au+"]","g"),ou="[^"+au+"]",Lp="[^"+au.replace("\\.","")+"]",Ip=/((?:WC+[\/:])*)/.source.replace("WC",ou),Dp=/(WCOD+)?/.source.replace("WCOD",Lp),Np=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ou),Up=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ou),Fp=new RegExp("^"+Ip+Dp+Np+Up+"$"),Op=["material","materials","bones","map"],Go=["__proto__","constructor","prototype"],Ih=class{constructor(t,e,i){let n=i||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Pe=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(kp,"")}static parseTrackName(t){let e=Fp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);Op.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Go.includes(i)||Go.includes(e.objectIndex)||Go.includes(n)||Go.includes(s)){Vt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(a[s]===void 0){Vt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=Ih;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uv=new Float32Array(1);var fu=class fu{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=n,this}};fu.prototype.isMatrix2=!0;var Dh=fu;function lu(r,t,e,i){let n=Bp(i);switch(e){case jh:return r*t;case Wr:return r*t/n.components*n.byteLength;case Cl:return r*t/n.components*n.byteLength;case Fs:return r*t*2/n.components*n.byteLength;case Pl:return r*t*2/n.components*n.byteLength;case Qh:return r*t*3/n.components*n.byteLength;case Gi:return r*t*4/n.components*n.byteLength;case kl:return r*t*4/n.components*n.byteLength;case Oa:case Ba:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case za:case Ha:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Il:case Nl:return Math.max(r,16)*Math.max(t,8)/4;case Ll:case Dl:return Math.max(r,8)*Math.max(t,8)/2;case Ul:case Fl:case Bl:case zl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ol:case Ga:case Hl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case ql:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case $l:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Kl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case jl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Ql:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case tc:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case ec:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case ic:case nc:case sc:return Math.ceil(r/4)*Math.ceil(t/4)*16;case rc:case ac:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Va:case oc:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bp(r){switch(r){case zi:case $h:return{byteLength:1,components:1};case Vr:case Zh:case Ti:return{byteLength:2,components:1};case Al:case Rl:return{byteLength:2,components:4};case Ln:case Tl:case Hi:return{byteLength:4,components:1};case Kh:case Jh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function r0(){let r=null,t=!1,e=null,i=null;function n(s,a){i=r.requestAnimationFrame(n),e(s,a)}return{start:function(){t!==!0&&e!==null&&r!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Hp(r){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,p=r.createBuffer();r.bindBuffer(c,p),r.bufferData(c,h,f),l.onUploadCallback();let d;if(h instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=r.HALF_FLOAT;else if(h instanceof Uint16Array)d=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=r.SHORT;else if(h instanceof Uint32Array)d=r.UNSIGNED_INT;else if(h instanceof Int32Array)d=r.INT;else if(h instanceof Int8Array)d=r.BYTE;else if(h instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(r.bindBuffer(h,l),u.length===0)r.bufferSubData(h,0,f);else{u.sort(n);let p=0;for(let d=1;d<u.length;d++){let x=u[p],g=u[d];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++p,u[p]=g)}u.length=p+1;for(let d=0,x=u.length;d<x;d++){let g=u[d];r.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(r.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}var Gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vp=`#ifdef USE_ALPHAHASH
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
#endif`,Wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$p=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Zp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kp=`#ifdef USE_BATCHING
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
#endif`,Jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,em=`#ifdef USE_IRIDESCENCE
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
#endif`,im=`#ifdef USE_BUMPMAP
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,um=`#define PI 3.141592653589793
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
} // validated`,dm=`vec3 transformedNormal = objectNormal;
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
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vm=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Im=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Dm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Om=`PhysicalMaterial material;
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
#endif`,Bm=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,zm=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$m=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Km=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jm=`#if defined( USE_POINTS_UV )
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
#endif`,jm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eg=`#if defined( USE_MORPHCOLORS )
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
#endif`,ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ng=`#ifdef USE_MORPHTARGETS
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
#endif`,sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ag=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hg=`#ifdef USE_NORMALMAP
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
#endif`,ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_g=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tg=`float getShadowMask() {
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
}`,Ag=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rg=`#ifdef USE_SKINNING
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
#endif`,Cg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pg=`#ifdef USE_SKINNING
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
#endif`,kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ig=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ng=`#ifdef USE_TRANSMISSION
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
#endif`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gg=`uniform sampler2D t2D;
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`#include <common>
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
}`,$g=`#if DEPTH_PACKING == 3200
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
}`,Zg=`#define DISTANCE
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
}`,Kg=`#define DISTANCE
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`uniform float scale;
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
}`,t1=`uniform vec3 diffuse;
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
}`,e1=`#include <common>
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
}`,i1=`uniform vec3 diffuse;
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
}`,n1=`#define LAMBERT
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
}`,s1=`#define LAMBERT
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
}`,r1=`#define MATCAP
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
}`,a1=`#define MATCAP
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
}`,o1=`#define NORMAL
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
}`,l1=`#define NORMAL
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
}`,c1=`#define PHONG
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
}`,h1=`#define PHONG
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
}`,u1=`#define STANDARD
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
}`,d1=`#define STANDARD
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
}`,f1=`#define TOON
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
}`,p1=`#define TOON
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
}`,m1=`uniform float size;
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
}`,g1=`uniform vec3 diffuse;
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
}`,x1=`#include <common>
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
}`,y1=`uniform vec3 color;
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
}`,v1=`uniform float rotation;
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
}`,_1=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:Gp,alphahash_pars_fragment:Vp,alphamap_fragment:Wp,alphamap_pars_fragment:qp,alphatest_fragment:Xp,alphatest_pars_fragment:Yp,aomap_fragment:$p,aomap_pars_fragment:Zp,batching_pars_vertex:Kp,batching_vertex:Jp,begin_vertex:jp,beginnormal_vertex:Qp,bsdfs:tm,iridescence_fragment:em,bumpmap_pars_fragment:im,clipping_planes_fragment:nm,clipping_planes_pars_fragment:sm,clipping_planes_pars_vertex:rm,clipping_planes_vertex:am,color_fragment:om,color_pars_fragment:lm,color_pars_vertex:cm,color_vertex:hm,common:um,defaultnormal_vertex:dm,displacementmap_pars_vertex:fm,displacementmap_vertex:pm,emissivemap_fragment:mm,emissivemap_pars_fragment:gm,colorspace_fragment:xm,colorspace_pars_fragment:ym,envmap_fragment:vm,envmap_common_pars_fragment:_m,envmap_pars_fragment:bm,envmap_pars_vertex:Mm,envmap_physical_pars_fragment:Im,envmap_vertex:wm,fog_vertex:Sm,fog_pars_vertex:Em,fog_fragment:Tm,fog_pars_fragment:Am,gradientmap_pars_fragment:Rm,lightmap_pars_fragment:Cm,lights_lambert_fragment:Pm,lights_lambert_pars_fragment:km,lights_pars_begin:Lm,lights_toon_fragment:Dm,lights_toon_pars_fragment:Nm,lights_phong_fragment:Um,lights_phong_pars_fragment:Fm,lights_physical_fragment:Om,lights_physical_pars_fragment:Bm,lights_fragment_begin:zm,lights_fragment_maps:Hm,lights_fragment_end:Gm,lightprobes_pars_fragment:Vm,logdepthbuf_fragment:Wm,logdepthbuf_pars_fragment:qm,logdepthbuf_pars_vertex:Xm,logdepthbuf_vertex:Ym,map_fragment:$m,map_pars_fragment:Zm,map_particle_fragment:Km,map_particle_pars_fragment:Jm,metalnessmap_fragment:jm,metalnessmap_pars_fragment:Qm,morphinstance_vertex:tg,morphcolor_vertex:eg,morphnormal_vertex:ig,morphtarget_pars_vertex:ng,morphtarget_vertex:sg,normal_fragment_begin:rg,normal_fragment_maps:ag,normal_pars_fragment:og,normal_pars_vertex:lg,normal_vertex:cg,normalmap_pars_fragment:hg,clearcoat_normal_fragment_begin:ug,clearcoat_normal_fragment_maps:dg,clearcoat_pars_fragment:fg,iridescence_pars_fragment:pg,opaque_fragment:mg,packing:gg,premultiplied_alpha_fragment:xg,project_vertex:yg,dithering_fragment:vg,dithering_pars_fragment:_g,roughnessmap_fragment:bg,roughnessmap_pars_fragment:Mg,shadowmap_pars_fragment:wg,shadowmap_pars_vertex:Sg,shadowmap_vertex:Eg,shadowmask_pars_fragment:Tg,skinbase_vertex:Ag,skinning_pars_vertex:Rg,skinning_vertex:Cg,skinnormal_vertex:Pg,specularmap_fragment:kg,specularmap_pars_fragment:Lg,tonemapping_fragment:Ig,tonemapping_pars_fragment:Dg,transmission_fragment:Ng,transmission_pars_fragment:Ug,uv_pars_fragment:Fg,uv_pars_vertex:Og,uv_vertex:Bg,worldpos_vertex:zg,background_vert:Hg,background_frag:Gg,backgroundCube_vert:Vg,backgroundCube_frag:Wg,cube_vert:qg,cube_frag:Xg,depth_vert:Yg,depth_frag:$g,distance_vert:Zg,distance_frag:Kg,equirect_vert:Jg,equirect_frag:jg,linedashed_vert:Qg,linedashed_frag:t1,meshbasic_vert:e1,meshbasic_frag:i1,meshlambert_vert:n1,meshlambert_frag:s1,meshmatcap_vert:r1,meshmatcap_frag:a1,meshnormal_vert:o1,meshnormal_frag:l1,meshphong_vert:c1,meshphong_frag:h1,meshphysical_vert:u1,meshphysical_frag:d1,meshtoon_vert:f1,meshtoon_frag:p1,points_vert:m1,points_frag:g1,shadow_vert:x1,shadow_frag:y1,sprite_vert:v1,sprite_frag:_1},cr=class extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Ra(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Hr(5,5,5),s=new Me({name:"CubemapFromEquirect",uniforms:lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ni,blending:ar});s.uniforms.tEquirect.value=e;let a=new me(n,s),o=e.minFilter;return e.minFilter===Ei&&(e.minFilter=ke),new Ds(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(s)}},pc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ds(1,10,null),this._boxMesh=new me(new Hr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===fs||t.mapping===Us?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Of(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Of(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function mc(r,t,e){return new cr(r,{minFilter:Ei,generateMipmaps:t,type:Ti,colorSpace:ma,depthBuffer:e})}function Xr(r,t,e){return new Me({name:r,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:ni,blending:ar,depthTest:!1,depthWrite:!1})}function Of(r){return Xr(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bf(r){return Xr(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var b1=256,zf=256,M1=512,gu=class{constructor(t){this._cubeMapGenerator=new pc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,s=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(cc(6/s),16),b1),o=Math.min(2*a,zf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=mc(a,!1,!1),i.texture.minFilter=ke);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=w1());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===fs||t.mapping===Us?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(cc(n),zf),M1);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=mc(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function w1(){return Xr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var vt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},jn={basic:{uniforms:Ai([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:Ai([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:Ai([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:Ai([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:Ai([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:Ai([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:Ai([vt.points,vt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:Ai([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:Ai([vt.common,vt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:Ai([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:Ai([vt.sprite,vt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:Ai([vt.common,vt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:Ai([vt.lights,vt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};jn.physical={uniforms:Ai([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var dc={r:0,b:0,g:0},S1=new oe,a0=new Zt;a0.set(-1,0,0,0,1,0,0,0,1);function E1(r,t,e,i,n,s){let a=new Ft(0),o=n===!0?0:1,l,c,h=null,f=0,u=null,p=new WeakMap,d=null;function x(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){let y=w.mapping;(y===fs||y===Us||y===Ua||y===Fa)&&M.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(M):w=t.get(w)}return w}function g(M){let w=M.background,y=p.get(M);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},p.set(M,y));let S=M.backgroundBlurriness;if(y.texture!==w||y.version!==w.pmremVersion||y.blurriness!==S){let C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;d===null&&(d=new gu(r)),y.renderTarget=d.fromTexture(w,S,y.renderTarget),y.texture!==w&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),w.addEventListener("dispose",y.onTextureDispose),y.texture=w),y.version=w.pmremVersion,y.blurriness=S}return y.renderTarget.texture}function m(M){let w=!1,y=x(M);y===null?b(a,o):y&&y.isColor&&(b(y,1),w=!0);let S=r.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(M,w){let y=x(w);y&&y.isCubeTexture?(c===void 0&&(c=new me(new Hr(1,1,1),new Me({name:"BackgroundCubeMaterial",uniforms:lr(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(S1.makeRotationFromEuler(w.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(a0),c.material.toneMapped=pe.getTransfer(y.colorSpace)!==_e,(h!==y||f!==y.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new me(new Zi(2,2),new Me({name:"BackgroundMaterial",uniforms:lr(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=pe.getTransfer(y.colorSpace)!==_e,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=r.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function b(M,w){M.getRGB(dc,ru(r)),e.buffers.color.setClear(dc.r,dc.g,dc.b,w,s)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(M,w=1){a.set(M),o=w,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,b(a,o)},render:m,addToRenderList:v,dispose:_}}function T1(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=u(null),s=n,a=!1;function o(P,F,L,z,Y){let q=!1,O=f(P,z,L,F);s!==O&&(s=O,c(s.object)),q=p(P,z,L,Y),q&&d(P,z,L,Y),Y!==null&&t.update(Y,r.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,_(P,F,L,z),Y!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return r.createVertexArray()}function c(P){return r.bindVertexArray(P)}function h(P){return r.deleteVertexArray(P)}function f(P,F,L,z){let Y=z.wireframe===!0,q=i[F.id];q===void 0&&(q={},i[F.id]=q);let O=P.isInstancedMesh===!0?P.id:0,J=q[O];J===void 0&&(J={},q[O]=J);let X=J[L.id];X===void 0&&(X={},J[L.id]=X);let Z=X[Y];return Z===void 0&&(Z=u(l()),X[Y]=Z),Z}function u(P){let F=[],L=[],z=[];for(let Y=0;Y<e;Y++)F[Y]=0,L[Y]=0,z[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:L,attributeDivisors:z,object:P,attributes:{},index:null}}function p(P,F,L,z){let Y=s.attributes,q=F.attributes,O=0,J=L.getAttributes();for(let X in J)if(J[X].location>=0){let lt=Y[X],ct=q[X];if(ct===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(ct=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(ct=P.instanceColor)),lt===void 0||lt.attribute!==ct||ct&&lt.data!==ct.data)return!0;O++}return s.attributesNum!==O||s.index!==z}function d(P,F,L,z){let Y={},q=F.attributes,O=0,J=L.getAttributes();for(let X in J)if(J[X].location>=0){let lt=q[X];lt===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(lt=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(lt=P.instanceColor));let ct={};ct.attribute=lt,lt&&lt.data&&(ct.data=lt.data),Y[X]=ct,O++}s.attributes=Y,s.attributesNum=O,s.index=z}function x(){let P=s.newAttributes;for(let F=0,L=P.length;F<L;F++)P[F]=0}function g(P){m(P,0)}function m(P,F){let L=s.newAttributes,z=s.enabledAttributes,Y=s.attributeDivisors;L[P]=1,z[P]===0&&(r.enableVertexAttribArray(P),z[P]=1),Y[P]!==F&&(r.vertexAttribDivisor(P,F),Y[P]=F)}function v(){let P=s.newAttributes,F=s.enabledAttributes;for(let L=0,z=F.length;L<z;L++)F[L]!==P[L]&&(r.disableVertexAttribArray(L),F[L]=0)}function b(P,F,L,z,Y,q,O){O===!0?r.vertexAttribIPointer(P,F,L,Y,q):r.vertexAttribPointer(P,F,L,z,Y,q)}function _(P,F,L,z){x();let Y=z.attributes,q=L.getAttributes(),O=F.defaultAttributeValues;for(let J in q){let X=q[J];if(X.location>=0){let Z=Y[J];if(Z===void 0&&(J==="instanceMatrix"&&P.instanceMatrix&&(Z=P.instanceMatrix),J==="instanceColor"&&P.instanceColor&&(Z=P.instanceColor)),Z!==void 0){let lt=Z.normalized,ct=Z.itemSize,Dt=t.get(Z);if(Dt===void 0)continue;let K=Dt.buffer,xt=Dt.type,St=Dt.bytesPerElement,Mt=xt===r.INT||xt===r.UNSIGNED_INT||Z.gpuType===Tl;if(Z.isInterleavedBufferAttribute){let ht=Z.data,Ot=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,De=Z.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let zt=0;zt<X.locationSize;zt++)m(X.location+zt,ht.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let zt=0;zt<X.locationSize;zt++)g(X.location+zt);r.bindBuffer(r.ARRAY_BUFFER,K);for(let zt=0;zt<X.locationSize;zt++)b(X.location+zt,ct/X.locationSize,xt,lt,Ot*St,(De+ct/X.locationSize*zt)*St,Mt)}else{if(Z.isInstancedBufferAttribute){for(let ht=0;ht<X.locationSize;ht++)m(X.location+ht,Z.meshPerAttribute);P.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ht=0;ht<X.locationSize;ht++)g(X.location+ht);r.bindBuffer(r.ARRAY_BUFFER,K);for(let ht=0;ht<X.locationSize;ht++)b(X.location+ht,ct/X.locationSize,xt,lt,ct*St,ct/X.locationSize*ht*St,Mt)}}else if(O!==void 0){let lt=O[J];if(lt!==void 0)switch(lt.length){case 2:r.vertexAttrib2fv(X.location,lt);break;case 3:r.vertexAttrib3fv(X.location,lt);break;case 4:r.vertexAttrib4fv(X.location,lt);break;default:r.vertexAttrib1fv(X.location,lt)}}}}v()}function M(){C();for(let P in i){let F=i[P];for(let L in F){let z=F[L];for(let Y in z){let q=z[Y];for(let O in q)h(q[O].object),delete q[O];delete z[Y]}}delete i[P]}}function w(P){if(i[P.id]===void 0)return;let F=i[P.id];for(let L in F){let z=F[L];for(let Y in z){let q=z[Y];for(let O in q)h(q[O].object),delete q[O];delete z[Y]}}delete i[P.id]}function y(P){for(let F in i){let L=i[F];for(let z in L){let Y=L[z];if(Y[P.id]===void 0)continue;let q=Y[P.id];for(let O in q)h(q[O].object),delete q[O];delete Y[P.id]}}}function S(P){for(let F in i){let L=i[F],z=P.isInstancedMesh===!0?P.id:0,Y=L[z];if(Y!==void 0){for(let q in Y){let O=Y[q];for(let J in O)h(O[J].object),delete O[J];delete Y[q]}delete L[z],Object.keys(L).length===0&&delete i[F]}}}function C(){A(),a=!0,s!==n&&(s=n,c(s.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function A1(r,t,e){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,i,1)}this.setMode=n,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function R1(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(y){return!(y!==Gi&&i.convert(y)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let S=y===Ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==zi&&y!==Hi&&!S&&i.convert(y)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),b=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),M=r.getParameter(r.MAX_SAMPLES),w=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:_,maxSamples:M,samples:w}}function C1(r){let t=this,e=null,i=0,n=!1,s=!1,a=new Cn,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||i!==0||n;return n=u,i=f.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let d=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=r.get(f);if(!n||d===null||d.length===0||s&&!g)s?h(null):c();else{let v=s?0:i,b=v*4,_=m.clippingState||null;l.value=_,_=h(d,u,b,p);for(let M=0;M!==b;++M)_[M]=e[M];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,p,d){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,d!==!0||g===null){let m=p+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,_=p;b!==x;++b,_+=4)a.copy(f[b]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Hf=256,P1=3,k1=20,o0=256,l0=16,L1=3,I1=new N,D1=new Ft,zs=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){let{size:a=256,position:o=I1}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(D1));let g=new Ds(i,n,h);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=d,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hf,cc(t))}_fromTexture(t,e){t.mapping===fs||t.mapping===Us?this._setSize(t.image.length===0?Hf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=mc(t,!1,!1),i=Math.log2(t)-P1;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=mc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=N1(),this._integrationMaterial=U1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/l0);for(let a=0;a<=i;a++){let o=r.lodToRoughness(a,i);if(a>i-L1)s.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(o0*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=F1());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,i)}};function N1(){return Xr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${o0}u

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
	`)}function U1(){return Xr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:l0}},`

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
	`)}function F1(){return Xr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${k1}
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
	`)}function O1(r){let t=new WeakMap,e=new WeakMap,i=null;function n(u,p=!1){return u==null?null:p?a(u):s(u)}function s(u){if(u&&u.isTexture){let p=u.mapping;if(p===Ua||p===Fa)if(t.has(u)){let d=t.get(u).texture;return o(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let x=new cr(d.height);return x.fromEquirectangularTexture(r,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,d=p===Ua||p===Fa,x=p===fs||p===Us;if(d||x){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new zs(r)),g=d?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let v=u.image;return d&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new zs(r)),g=d?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,p){return p===Ua?u.mapping=fs:p===Fa&&(u.mapping=Us),u}function l(u){let p=0,d=6;for(let x=0;x<d;x++)u[x]!==void 0&&p++;return p===d}function c(u){let p=u.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:f}}function B1(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=r.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Vn("WebGLRenderer: "+i+" extension not supported."),n}}}function z1(r,t,e,i){let n={},s=new WeakMap,a=new FinalizationRegistry(d=>delete n[d]);function o(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete n[d.id],a.unregister(d);let x=s.get(d);x&&(t.remove(x),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(d){let x=d.attributes;for(let g in x)t.update(x[g],r.ARRAY_BUFFER)}function f(d){let x=d.index,g=d.attributes.position,m=0;if(g===void 0)return;let v=x!==null?x.count:g.count-1,b=g.count>=65535?wa:Ma,_=new b(Math.ceil(v/3)*6,1),M=_.array;if(x!==null){let y=x.array;m=x.version;for(let S=0,C=0;S<v;S+=3){let A=y[S+0],P=y[S+1],F=y[S+2];M[C++]=A,M[C++]=P,M[C++]=P,M[C++]=F,M[C++]=F,M[C++]=A}}else{m=g.version;for(let y=0,S=0;y<v;y+=3){let C=y+0,A=y+1,P=y+2;M[S++]=C,M[S++]=A,M[S++]=A,M[S++]=P,M[S++]=P,M[S++]=C}}_.version=m;let w=s.get(d);w&&t.remove(w),s.set(d,_)}function u(d){let x=s.get(d);if(x){let g=d.index;g!==null&&x.version<g.version&&f(d)}else f(d);return s.get(d)}function p(){for(let d in n){let x=n[d].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function H1(r,t,e){let i;function n(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,u){r.drawElements(i,u,s,f*a),e.update(u,i,1)}function c(f,u,p){p!==0&&(r.drawElementsInstanced(i,u,s,f*a,p),e.update(u,i,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,f,0,p);let x=0;for(let g=0;g<p;g++)x+=u[g];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function G1(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:Vt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function V1(r,t,e){let i=new WeakMap,n=new jt;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let C=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;p===!0&&(b=1),d===!0&&(b=2),x===!0&&(b=3);let _=o.attributes.position.count*b,M=1;_>t.maxTextureSize&&(M=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*M*4*f),y=new va(w,_,M,f);y.type=Hi,y.needsUpdate=!0;let S=b*4;for(let A=0;A<f;A++){let P=g[A],F=m[A],L=v[A],z=_*M*4*A;for(let Y=0;Y<P.count;Y++){let q=Y*S;p===!0&&(n.fromBufferAttribute(P,Y),w[z+q+0]=n.x,w[z+q+1]=n.y,w[z+q+2]=n.z,w[z+q+3]=0),d===!0&&(n.fromBufferAttribute(F,Y),w[z+q+4]=n.x,w[z+q+5]=n.y,w[z+q+6]=n.z,w[z+q+7]=0),x===!0&&(n.fromBufferAttribute(L,Y),w[z+q+8]=n.x,w[z+q+9]=n.y,w[z+q+10]=n.z,w[z+q+11]=L.itemSize===4?n.w:1)}}u={count:f,texture:y,size:new Nt(_,M)},i.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let d=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(r,"morphTargetBaseInfluence",d),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function W1(r,t,e,i,n){let s=new WeakMap;function a(c){let h=n.render.frame,f=c.geometry,u=t.get(c,f);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return u}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var q1={[zh]:"LINEAR_TONE_MAPPING",[Hh]:"REINHARD_TONE_MAPPING",[Gh]:"CINEON_TONE_MAPPING",[Na]:"ACES_FILMIC_TONE_MAPPING",[Wh]:"AGX_TONE_MAPPING",[qh]:"NEUTRAL_TONE_MAPPING",[Vh]:"CUSTOM_TONE_MAPPING"};function X1(r,t,e,i,n,s){let a=new ti(t,e,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new We;h.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let f=new ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new me(h,f),p=new hs(-1,1,1,-1,0,1),d=null,x=null,g=!1,m,v=null,b=[],_=!1,M=performance.now();this.setSize=function(w,y){a.setSize(w,y),o!==null&&o.setSize(w,y),l!==null&&l.setSize(w,y);for(let S=0;S<b.length;S++){let C=b[S];C.setSize&&C.setSize(w,y)}},this.setEffects=function(w){b=w,_=b.length>0&&b[0].isRenderPass===!0;let y=a.width,S=a.height;b.length>0&&o===null&&(o=new ti(y,S,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),l=new ti(y,S,{type:Ti,depthBuffer:!1,stencilBuffer:!1}));let C=n===!0&&b.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new cs(y,S),s===!0&&(c.format=Kn,c.type=or)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<b.length;A++){let P=b[A];P.setSize&&P.setSize(y,S),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(w,y){if(g||w.toneMapping===Bi&&b.length===0)return!1;if(v=y,y!==null){let S=y.width,C=y.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return _===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Bi,!0},this.hasRenderPass=function(){return _},this.end=function(w){w.toneMapping=m,g=!0;let y=performance.now(),S=(y-M)/1e3;M=y;let C=a,A=o;for(let P=0;P<b.length;P++){let F=b[P];F.enabled!==!1&&(F.render(w,A,C,S),F.needsSwap!==!1&&(C=A,A=A===o?l:o))}if(d!==w.outputColorSpace||x!==w.toneMapping){d=w.outputColorSpace,x=w.toneMapping,f.defines={},pe.getTransfer(d)===_e&&(f.defines.SRGB_TRANSFER="");let P=q1[x];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(v),w.render(u,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var c0=new wi,h0=new cs(1,1),u0=new Ca(1),d0=new va,f0=new nl,p0=new Ra,Gf=[],Vf=[],Wf=new Float32Array(16),qf=new Float32Array(9),Xf=new Float32Array(4);function Yr(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=Gf[n];if(s===void 0&&(s=new Float32Array(n),Gf[n]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function si(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function ri(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function xc(r,t){let e=Vf[t];e===void 0&&(e=new Int32Array(t),Vf[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function Y1(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function $1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(si(e,t))return;r.uniform2fv(this.addr,t),ri(e,t)}}function Z1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(si(e,t))return;r.uniform3fv(this.addr,t),ri(e,t)}}function K1(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(si(e,t))return;r.uniform4fv(this.addr,t),ri(e,t)}}function J1(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(si(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),ri(e,t)}else{if(si(e,i))return;Xf.set(i),r.uniformMatrix2fv(this.addr,!1,Xf),ri(e,i)}}function j1(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(si(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),ri(e,t)}else{if(si(e,i))return;qf.set(i),r.uniformMatrix3fv(this.addr,!1,qf),ri(e,i)}}function Q1(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(si(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),ri(e,t)}else{if(si(e,i))return;Wf.set(i),r.uniformMatrix4fv(this.addr,!1,Wf),ri(e,i)}}function tx(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function ex(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(si(e,t))return;r.uniform2iv(this.addr,t),ri(e,t)}}function ix(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(si(e,t))return;r.uniform3iv(this.addr,t),ri(e,t)}}function nx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(si(e,t))return;r.uniform4iv(this.addr,t),ri(e,t)}}function sx(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function rx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(si(e,t))return;r.uniform2uiv(this.addr,t),ri(e,t)}}function ax(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(si(e,t))return;r.uniform3uiv(this.addr,t),ri(e,t)}}function ox(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(si(e,t))return;r.uniform4uiv(this.addr,t),ri(e,t)}}function yc(r){return r.version===0&&(r.compareFunction=iu,r.needsUpdate=!0),r}function lx(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=yc(h0):s=c0,e.setTexture2D(t||s,n)}function cx(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||f0,n)}function hx(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=yc(u0):s=p0,e.setTextureCube(t||s,n)}function ux(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||d0,n)}function dx(r){switch(r){case 5126:return Y1;case 35664:return $1;case 35665:return Z1;case 35666:return K1;case 35674:return J1;case 35675:return j1;case 35676:return Q1;case 5124:case 35670:return tx;case 35667:case 35671:return ex;case 35668:case 35672:return ix;case 35669:case 35673:return nx;case 5125:return sx;case 36294:return rx;case 36295:return ax;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return cx;case 35680:case 36300:case 36308:case 36293:return hx;case 36289:case 36303:case 36311:case 36292:return ux}}function fx(r,t){r.uniform1fv(this.addr,t)}function px(r,t){let e=Yr(t,this.size,2);r.uniform2fv(this.addr,e)}function mx(r,t){let e=Yr(t,this.size,3);r.uniform3fv(this.addr,e)}function gx(r,t){let e=Yr(t,this.size,4);r.uniform4fv(this.addr,e)}function xx(r,t){let e=Yr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function yx(r,t){let e=Yr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function vx(r,t){let e=Yr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function _x(r,t){r.uniform1iv(this.addr,t)}function bx(r,t){r.uniform2iv(this.addr,t)}function Mx(r,t){r.uniform3iv(this.addr,t)}function wx(r,t){r.uniform4iv(this.addr,t)}function Sx(r,t){r.uniform1uiv(this.addr,t)}function Ex(r,t){r.uniform2uiv(this.addr,t)}function Tx(r,t){r.uniform3uiv(this.addr,t)}function Ax(r,t){r.uniform4uiv(this.addr,t)}function Rx(r,t,e){let i=this.cache,n=t.length,s=xc(e,n);si(i,s)||(r.uniform1iv(this.addr,s),ri(i,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=yc(h0):a=c0;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,s[o])}function Cx(r,t,e){let i=this.cache,n=t.length,s=xc(e,n);si(i,s)||(r.uniform1iv(this.addr,s),ri(i,s));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||f0,s[a])}function Px(r,t,e){let i=this.cache,n=t.length,s=xc(e,n);si(i,s)||(r.uniform1iv(this.addr,s),ri(i,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=yc(u0):a=p0;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,s[o])}function kx(r,t,e){let i=this.cache,n=t.length,s=xc(e,n);si(i,s)||(r.uniform1iv(this.addr,s),ri(i,s));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||d0,s[a])}function Lx(r){switch(r){case 5126:return fx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return xx;case 35675:return yx;case 35676:return vx;case 5124:case 35670:return _x;case 35667:case 35671:return bx;case 35668:case 35672:return Mx;case 35669:case 35673:return wx;case 5125:return Sx;case 36294:return Ex;case 36295:return Tx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Px;case 36289:case 36303:case 36311:case 36292:return kx}}var xu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=dx(e.type)}},yu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lx(e.type)}},vu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(t,e[o.id],i)}}},pu=/(\w+)(\])?(\[|\.)?/g;function Yf(r,t){r.seq.push(t),r.map[t.id]=t}function Ix(r,t,e){let i=r.name,n=i.length;for(pu.lastIndex=0;;){let s=pu.exec(i),a=pu.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Yf(e,c===void 0?new xu(o,r,t):new yu(o,r,t));break}else{let f=e.map[o];f===void 0&&(f=new vu(o),Yf(e,f)),e=f}}}var qr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ix(o,l,this)}let n=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):s.push(a);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function $f(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var Dx=37297,Nx=0;function Ux(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=n;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Zf=new Zt;function Fx(r){pe._getMatrix(Zf,pe.workingColorSpace,r);let t=`mat3( ${Zf.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(r)){case ga:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Kf(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+Ux(r.getShaderSource(t),o)}else return s}function Ox(r,t){let e=Fx(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Bx={[zh]:"Linear",[Hh]:"Reinhard",[Gh]:"Cineon",[Na]:"ACESFilmic",[Wh]:"AgX",[qh]:"Neutral",[Vh]:"Custom"};function zx(r,t){let e=Bx[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fc=new N;function Hx(){pe.getLuminanceCoefficients(fc);let r=fc.x.toFixed(4),t=fc.y.toFixed(4),e=fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gx(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qa).join(`
`)}function Vx(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Wx(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function qa(r){return r!==""}function Jf(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function jf(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function _u(r){return r.replace(qx,Xx)}function Xx(r,t){let e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return _u(e)}var Yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qf(r){return r.replace(Yx,$x)}function $x(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function t0(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Zx={[rr]:"SHADOWMAP_TYPE_PCF",[Gr]:"SHADOWMAP_TYPE_VSM"};function Kx(r){return Zx[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Jx={[Us]:"ENVMAP_MODE_REFRACTION"};function jx(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Jx[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Qx={[Bh]:"ENVMAP_BLENDING_MULTIPLY",[xf]:"ENVMAP_BLENDING_MIX",[yf]:"ENVMAP_BLENDING_ADD"};function ty(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Qx[r.combine]||"ENVMAP_BLENDING_NONE"}function ey(r,t,e,i){let n=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Kx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=jx(e),f=ty(e),u=Gx(e),p=Vx(s),d=n.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(qa).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(qa).join(`
`),g.length>0&&(g+=`
`)):(x=[t0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qa).join(`
`),g=[t0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?ee.tonemapping_pars_fragment:"",e.toneMapping!==Bi?zx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,Ox("linearToOutputTexel",e.outputColorSpace),Hx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qa).join(`
`)),a=_u(a),a=Jf(a,e),a=jf(a,e),o=_u(o),o=Jf(o,e),o=jf(o,e),a=Qf(a),o=Qf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===su?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+x+a,b=m+g+o,_=$f(n,n.VERTEX_SHADER,v),M=$f(n,n.FRAGMENT_SHADER,b);n.attachShader(d,_),n.attachShader(d,M),e.index0AttributeName!==void 0?n.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(d,0,"position"),n.linkProgram(d);function w(A){if(r.debug.checkShaderErrors){let P=n.getProgramInfoLog(d)||"",F=n.getShaderInfoLog(_)||"",L=n.getShaderInfoLog(M)||"",z=P.trim(),Y=F.trim(),q=L.trim(),O=!0,J=!0;if(n.getProgramParameter(d,n.LINK_STATUS)===!1)if(O=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,d,_,M);else{let X=Kf(n,_,"vertex"),Z=Kf(n,M,"fragment");Vt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(d,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+X+`
`+Z)}else z!==""?Bt("WebGLProgram: Program Info Log:",z):(Y===""||q==="")&&(J=!1);J&&(A.diagnostics={runnable:O,programLog:z,vertexShader:{log:Y,prefix:x},fragmentShader:{log:q,prefix:g}})}n.deleteShader(_),n.deleteShader(M),y=new qr(n,d),S=Wx(n,d)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(d,Dx)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Nx++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=_,this.fragmentShader=M,this}var iy=0,bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Mu(t),e.set(t,i)),i}},Mu=class{constructor(t){this.id=iy++,this.code=t,this.usedTimes=0}};function ny(r){return r===Fs||r===Ga||r===Va}function sy(r,t,e,i,n,s){let a=new _a,o=new bu,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function d(y,S,C,A,P,F){let L=A.fog,z=P.geometry,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,q=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,O=t.get(y.envMap||Y,q),J=u[y.type],X=i.precision;y.precision!==null&&(X=i.getMaxPrecision(y.precision),X!==y.precision&&Bt("WebGLProgram.getParameters:",y.precision,"not supported, using",X,"instead."));let Z=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,lt=Z!==void 0?Z.length:0,ct=0;z.morphAttributes.position!==void 0&&(ct=1),z.morphAttributes.normal!==void 0&&(ct=2),z.morphAttributes.color!==void 0&&(ct=3);let Dt,K,xt,St;if(J){let bt=jn[J];Dt=bt.vertexShader,K=bt.fragmentShader}else{Dt=y.vertexShader,K=y.fragmentShader;let bt=o.getVertexShaderStage(y),se=o.getFragmentShaderStage(y);o.update(y,bt,se),xt=bt.id,St=se.id}let Mt=r.getRenderTarget(),ht=r.state.buffers.depth.getReversed(),Ot=P.isInstancedMesh===!0,De=P.isBatchedMesh===!0,zt=!!y.map,be=!!y.matcap,Ne=!!O,de=Ne&&O.isPMREMTexture===!0,ci=!!y.aoMap,He=!!y.lightMap,rn=!!y.bumpMap&&y.wireframe===!1,Ue=!!y.normalMap,mn=!!y.displacementMap,hi=!!y.emissiveMap,qi=!!y.metalnessMap,an=!!y.roughnessMap,on=y.anisotropy>0,U=y.clearcoat>0,ln=y.diffuseRoughness>0,Fe=y.dispersion>0,Oe=y.retroreflectivity>0,ft=y.iridescence>0,Je=y.sheen>0,Ht=y.transmission>0,Kt=on&&!!y.anisotropyMap,R=U&&!!y.clearcoatMap,E=U&&!!y.clearcoatNormalMap,G=U&&!!y.clearcoatRoughnessMap,st=ln&&!!y.diffuseRoughnessMap,nt=ft&&!!y.iridescenceMap,ut=ft&&!!y.iridescenceThicknessMap,pt=Je&&!!y.sheenColorMap,et=Je&&!!y.sheenRoughnessMap,it=!!y.specularMap,dt=!!y.specularColorMap,Tt=!!y.specularIntensityMap,k=Ht&&!!y.transmissionMap,tt=Ht&&!!y.thicknessMap,rt=!!y.gradientMap,ot=!!y.alphaMap,yt=y.alphaTest>0,_t=!!y.alphaHash,Gt=!!y.extensions,at=Bi;y.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(at=r.toneMapping);let ie=de?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Lt={shaderID:J,shaderType:y.type,shaderName:y.name,vertexShader:Dt,fragmentShader:K,defines:y.defines,customVertexShaderID:xt,customFragmentShaderID:St,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:X,batching:De,batchingColor:De&&P._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&P.instanceColor!==null,instancingMorph:Ot&&P.morphTexture!==null,outputColorSpace:Mt===null?r.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:zt,matcap:be,envMap:Ne,envMapMode:Ne&&O.mapping,envMapPMREM:de,envMapMaxLod:de?ie.length-1:null,envMapSize:de?ie[0].width:null,aoMap:ci,lightMap:He,bumpMap:rn,normalMap:Ue,displacementMap:mn,emissiveMap:hi,normalMapObjectSpace:Ue&&y.normalMapType===Mf,normalMapTangentSpace:Ue&&y.normalMapType===lc,packedNormalMap:Ue&&y.normalMapType===lc&&ny(y.normalMap.format),metalnessMap:qi,roughnessMap:an,anisotropy:on,anisotropyMap:Kt,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:ln,diffuseRoughnessMap:st,dispersion:Fe,retroreflection:Oe,iridescence:ft,iridescenceMap:nt,iridescenceThicknessMap:ut,sheen:Je,sheenColorMap:pt,sheenRoughnessMap:et,specularMap:it,specularColorMap:dt,specularIntensityMap:Tt,transmission:Ht,transmissionMap:k,thicknessMap:tt,gradientMap:rt,opaque:y.transparent===!1&&y.blending===Ns&&y.alphaToCoverage===!1,alphaMap:ot,alphaTest:yt,alphaHash:_t,combine:y.combine,mapUv:zt&&p(y.map.channel),aoMapUv:ci&&p(y.aoMap.channel),lightMapUv:He&&p(y.lightMap.channel),bumpMapUv:rn&&p(y.bumpMap.channel),normalMapUv:Ue&&p(y.normalMap.channel),displacementMapUv:mn&&p(y.displacementMap.channel),emissiveMapUv:hi&&p(y.emissiveMap.channel),metalnessMapUv:qi&&p(y.metalnessMap.channel),roughnessMapUv:an&&p(y.roughnessMap.channel),anisotropyMapUv:Kt&&p(y.anisotropyMap.channel),clearcoatMapUv:R&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(y.sheenRoughnessMap.channel),specularMapUv:it&&p(y.specularMap.channel),specularColorMapUv:dt&&p(y.specularColorMap.channel),specularIntensityMapUv:Tt&&p(y.specularIntensityMap.channel),transmissionMapUv:k&&p(y.transmissionMap.channel),thicknessMapUv:tt&&p(y.thicknessMap.channel),alphaMapUv:ot&&p(y.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Ue||on),vertexNormals:!!z.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!z.attributes.uv&&(zt||ot),fog:!!L,useFog:y.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||z.attributes.normal===void 0&&Ue===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ht,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:ct,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(bt=>bt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:at,decodeVideoTexture:zt&&y.map.isVideoTexture===!0&&pe.getTransfer(y.map.colorSpace)===_e,decodeVideoTextureEmissive:hi&&y.emissiveMap.isVideoTexture===!0&&pe.getTransfer(y.emissiveMap.colorSpace)===_e,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ze,flipSided:y.side===ni,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Gt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&y.extensions.multiDraw===!0||De)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Lt.vertexUv1s=l.has(1),Lt.vertexUv2s=l.has(2),Lt.vertexUv3s=l.has(3),l.clear(),Lt}function x(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)S.push(C),S.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(g(S,y),m(S,y)),S.push(y.customProgramCacheKey),S.join()}function g(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function m(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let S=u[y.type],C;if(S){let A=jn[S];C=uc.clone(A.uniforms)}else C=y.uniforms;return C}function b(y,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new ey(r,S,y,n),c.push(C),h.set(S,C)),C}function _(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function M(y){o.remove(y)}function w(){o.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:v,acquireProgram:b,releaseProgram:_,releaseShaderCache:M,programs:c,dispose:w}}function ry(){let r=new WeakMap;function t(a){return r.has(a)}function e(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function i(a){r.delete(a)}function n(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function ay(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function e0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function i0(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,d,x,g,m){let v=r[t];return v===void 0?(v={id:u.id,object:u,geometry:p,material:d,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},r[t]=v):(v.id=u.id,v.object=u,v.geometry=p,v.material=d,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=g,v.group=m),t++,v}function l(u,p,d,x,g,m,v){v.reversedDepth===!0&&(g=-g);let b=o(u,p,d,x,g,m);d.transmission>0?i.push(b):d.transparent===!0?n.push(b):e.push(b)}function c(u,p,d,x,g,m){let v=o(u,p,d,x,g,m);d.transmission>0?i.unshift(v):d.transparent===!0?n.unshift(v):e.unshift(v)}function h(u,p){e.length>1&&e.sort(u||ay),i.length>1&&i.sort(p||e0),n.length>1&&n.sort(p||e0)}function f(){for(let u=t,p=r.length;u<p;u++){let d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:f,sort:h}}function oy(){let r=new WeakMap;function t(i,n){let s=r.get(i),a;return s===void 0?(a=new i0,r.set(i,[a])):n>=s.length?(a=new i0,s.push(a)):a=s[n],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function ly(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Ft};break;case"SpotLight":e={position:new N,direction:new N,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new N,halfWidth:new N,halfHeight:new N};break}return r[t.id]=e,e}}}function cy(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var hy=0;function uy(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function dy(r){let t=new ly,e=cy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new N,s=new oe,a=new oe;function o(c){let h=0,f=0,u=0,p=0,d=0,x=0,g=0,m=0,v=0,b=0,_=0,M=0,w=0,y=0,S=0,C=0;c.sort(uy);for(let P=0,F=c.length;P<F;P++){let L=c[P],z=L.color,Y=L.intensity,q=L.distance,O=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Fs?O=L.shadow.map.texture:O=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=z.r*Y,f+=z.g*Y,u+=z.b*Y;else if(L.isSunLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,Z=e.get(L);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[d]=Z,i.sunShadowMap[d]=O;let lt=X.getViewportCount();for(let ct=0;ct<lt;ct++)i.sunShadowMatrix[x+ct]=X.getMatrix(ct),i.sunShadowCascade[x+ct]=X._cascadeData[ct];x+=lt,d++}i.sun[p]=J,p++}else if(L.isDirectionalLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,Z=e.get(L);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,i.directionalShadow[g]=Z,i.directionalShadowMap[g]=O,i.directionalShadowMatrix[g]=L.shadow.matrix,M++}i.directional[g]=J,g++}else if(L.isSpotLight){let J=t.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(z).multiplyScalar(Y),J.distance=q,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,i.spot[v]=J;let X=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,X.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[v]=X.matrix,L.castShadow){let Z=e.get(L);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,i.spotShadow[v]=Z,i.spotShadowMap[v]=O,y++}v++}else if(L.isRectAreaLight){let J=t.get(L);J.color.copy(z).multiplyScalar(Y),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),i.rectArea[b]=J,b++}else if(L.isPointLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){let X=L.shadow,Z=e.get(L);Z.shadowIntensity=X.intensity,Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,Z.shadowCameraNear=X.camera.near,Z.shadowCameraFar=X.camera.far,i.pointShadow[m]=Z,i.pointShadowMap[m]=O,i.pointShadowMatrix[m]=L.shadow.matrix,w++}i.point[m]=J,m++}else if(L.isHemisphereLight){let J=t.get(L);J.skyColor.copy(L.color).multiplyScalar(Y),J.groundColor.copy(L.groundColor).multiplyScalar(Y),i.hemi[_]=J,_++}}b>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let A=i.hash;(A.sunLength!==p||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==v||A.rectAreaLength!==b||A.hemiLength!==_||A.numSunShadows!==d||A.numDirectionalShadows!==M||A.numPointShadows!==w||A.numSpotShadows!==y||A.numSpotMaps!==S)&&(i.sun.length=p,i.directional.length=g,i.spot.length=v,i.rectArea.length=b,i.point.length=m,i.hemi.length=_,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,A.sunLength=p,A.directionalLength=g,A.pointLength=m,A.spotLength=v,A.rectAreaLength=b,A.hemiLength=_,A.numSunShadows=d,A.numDirectionalShadows=M,A.numPointShadows=w,A.numSpotShadows=y,A.numSpotMaps=S,i.version=hy++)}function l(c,h){let f=0,u=0,p=0,d=0,x=0,g=0,m=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let _=c[v];if(_.isSunLight){let M=i.sun[f];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),f++}else if(_.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(m),u++}else if(_.isSpotLight){let M=i.spot[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),a.identity(),s.copy(_.matrixWorld),s.premultiply(m),a.extractRotation(s),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let M=i.point[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){let M=i.hemi[g];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function n0(r){let t=new dy(r),e=[],i=[],n=[];function s(f){h.camera=f,e.length=0,i.length=0,n.length=0}function a(f){f.isLightProbeGrid?n.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),n.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function fy(r){let t=new WeakMap;function e(n,s=0){let a=t.get(n),o;return a===void 0?(o=new n0(r),t.set(n,[o])):s>=a.length?(o=new n0(r),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var py=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,my=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,gy=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],xy=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],s0=new oe,Wa=new N,mu=new N;function yy(r,t,e){let i=new As,n=new Nt,s=new Nt,a=new jt,o=new ll,l=new cl,c={},h=e.maxTextureSize,f={[$n]:ni,[ni]:$n,[Ze]:Ze},u=new Me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:py,fragmentShader:my}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let d=new We;d.setAttribute("position",new ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new me(d,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rr;let m=this.type;this.render=function(w,y,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===tf&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rr);let C=r.getRenderTarget(),A=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),F=r.state;F.setBlending(ar),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let L=m!==this.type;L&&y.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(Y=>Y.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,Y=w.length;z<Y;z++){let q=w[z],O=q.shadow;if(O===void 0){Bt("WebGLShadowMap:",q,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;n.copy(O.mapSize);let J=O.getFrameExtents();n.multiply(J),s.copy(O.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/J.x),n.x=s.x*J.x,O.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/J.y),n.y=s.y*J.y,O.mapSize.y=s.y));let X=r.state.buffers.depth.getReversed();if(O.camera._reversedDepth=X,O.map===null||L===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Gr){if(q.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new ti(n.x,n.y,{format:Fs,type:Ti,minFilter:ke,magFilter:ke,generateMipmaps:!1}),O.map.texture.name=q.name+".shadowMap",O.map.depthTexture=new cs(n.x,n.y,Hi),O.map.depthTexture.name=q.name+".shadowMapDepth",O.map.depthTexture.format=qn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ze,O.map.depthTexture.magFilter=ze}else q.isPointLight?(O.map=new cr(n.x),O.map.depthTexture=new Ca(n.x,Ln)):(O.map=new ti(n.x,n.y),O.map.depthTexture=new cs(n.x,n.y,Ln)),O.map.depthTexture.name=q.name+".shadowMap",O.map.depthTexture.format=qn,this.type===rr?(O.map.depthTexture.compareFunction=X?eu:tu,O.map.depthTexture.minFilter=ke,O.map.depthTexture.magFilter=ke):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=ze,O.map.depthTexture.magFilter=ze);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==n.x||O.map.height!==n.y)&&O.map.setSize(n.x,n.y);let Z=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();q.isPointLight!==!0&&O.updateMatrices(q,S);let lt=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:S.layers;for(let ct=0;ct<Z;ct++){let Dt=O.getCamera(ct);if(q.isPointLight){let K=O.camera,xt=O.matrix,St=q.distance||K.far;St!==K.far&&(K.far=St,K.updateProjectionMatrix()),Wa.setFromMatrixPosition(q.matrixWorld),K.position.copy(Wa),mu.copy(K.position),mu.add(gy[ct]),K.up.copy(xy[ct]),K.lookAt(mu),K.updateMatrixWorld(),xt.makeTranslation(-Wa.x,-Wa.y,-Wa.z),s0.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),O._frustum.setFromProjectionMatrix(s0,K.coordinateSystem,K.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)r.setRenderTarget(O.map,ct),r.clear();else{ct===0&&(r.setRenderTarget(O.map),r.clear());let K=O.getViewport(ct);a.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),F.viewport(a)}i=O.getFrustum(ct),_(y,S,Dt,q,lt,this.type)}O.isPointLightShadow!==!0&&this.type===Gr&&v(O,S),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,r.setRenderTarget(C,A,P)};function v(w,y){let S=t.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new ti(n.x,n.y,{format:Fs,type:Ti}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(y,null,S,u,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(y,null,S,p,x,null)}function b(w,y,S,C){let A=null,P=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)A=P;else if(A=S.isPointLight===!0?l:o,r.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let F=A.uuid,L=y.uuid,z=c[F];z===void 0&&(z={},c[F]=z);let Y=z[L];Y===void 0&&(Y=A.clone(),z[L]=Y,y.addEventListener("dispose",M)),A=Y}if(A.visible=y.visible,A.wireframe=y.wireframe,C===Gr?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:f[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let F=r.properties.get(A);F.light=S}return A}function _(w,y,S,C,A,P){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===Gr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let z=t.update(w),Y=w.material;if(Array.isArray(Y)){let q=z.groups;for(let O=0,J=q.length;O<J;O++){let X=q[O],Z=Y[X.materialIndex];if(Z&&Z.visible){let lt=b(w,Z,C,P);w.onBeforeShadow(r,w,y,S,z,lt,X),r.renderBufferDirect(S,null,z,lt,w,X),w.onAfterShadow(r,w,y,S,z,lt,X)}}}else if(Y.visible){let q=b(w,Y,C,P);w.onBeforeShadow(r,w,y,S,z,q,null),r.renderBufferDirect(S,null,z,q,w,null),w.onAfterShadow(r,w,y,S,z,q,null)}}let L=w.children;for(let z=0,Y=L.length;z<Y;z++)_(L[z],y,S,C,A,P)}function M(w){w.target.removeEventListener("dispose",M);for(let S in c){let C=c[S],A=w.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function vy(r,t){function e(){let k=!1,tt=new jt,rt=null,ot=new jt(0,0,0,0);return{setMask:function(yt){rt!==yt&&!k&&(r.colorMask(yt,yt,yt,yt),rt=yt)},setLocked:function(yt){k=yt},setClear:function(yt,_t,Gt,at,ie){ie===!0&&(yt*=at,_t*=at,Gt*=at),tt.set(yt,_t,Gt,at),ot.equals(tt)===!1&&(r.clearColor(yt,_t,Gt,at),ot.copy(tt))},reset:function(){k=!1,rt=null,ot.set(-1,0,0,0)}}}function i(){let k=!1,tt=!1,rt=null,ot=null,yt=null;return{setReversed:function(_t){if(tt!==_t){let Gt=t.get("EXT_clip_control");_t?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),tt=_t;let at=yt;yt=null,this.setClear(at)}},getReversed:function(){return tt},setTest:function(_t){_t?ht(r.DEPTH_TEST):Ot(r.DEPTH_TEST)},setMask:function(_t){rt!==_t&&!k&&(r.depthMask(_t),rt=_t)},setFunc:function(_t){if(tt&&(_t=Lf[_t]),ot!==_t){switch(_t){case qo:r.depthFunc(r.NEVER);break;case Xo:r.depthFunc(r.ALWAYS);break;case Yo:r.depthFunc(r.LESS);break;case Dr:r.depthFunc(r.LEQUAL);break;case $o:r.depthFunc(r.EQUAL);break;case Zo:r.depthFunc(r.GEQUAL);break;case Ko:r.depthFunc(r.GREATER);break;case Jo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ot=_t}},setLocked:function(_t){k=_t},setClear:function(_t){yt!==_t&&(yt=_t,tt&&(_t=1-_t),r.clearDepth(_t))},reset:function(){k=!1,rt=null,ot=null,yt=null,tt=!1}}}function n(){let k=!1,tt=null,rt=null,ot=null,yt=null,_t=null,Gt=null,at=null,ie=null;return{setTest:function(Lt){k||(Lt?ht(r.STENCIL_TEST):Ot(r.STENCIL_TEST))},setMask:function(Lt){tt!==Lt&&!k&&(r.stencilMask(Lt),tt=Lt)},setFunc:function(Lt,bt,se){(rt!==Lt||ot!==bt||yt!==se)&&(r.stencilFunc(Lt,bt,se),rt=Lt,ot=bt,yt=se)},setOp:function(Lt,bt,se){(_t!==Lt||Gt!==bt||at!==se)&&(r.stencilOp(Lt,bt,se),_t=Lt,Gt=bt,at=se)},setLocked:function(Lt){k=Lt},setClear:function(Lt){ie!==Lt&&(r.clearStencil(Lt),ie=Lt)},reset:function(){k=!1,tt=null,rt=null,ot=null,yt=null,_t=null,Gt=null,at=null,ie=null}}}let s=new e,a=new i,o=new n,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,d=[],x=null,g=!1,m=null,v=null,b=null,_=null,M=null,w=null,y=null,S=new Ft(0,0,0),C=0,A=!1,P=null,F=null,L=null,z=null,Y=null,q=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,J=0,X=r.getParameter(r.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),O=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),O=J>=2);let Z=null,lt={},ct=r.getParameter(r.SCISSOR_BOX),Dt=r.getParameter(r.VIEWPORT),K=new jt().fromArray(ct),xt=new jt().fromArray(Dt);function St(k,tt,rt,ot){let yt=new Uint8Array(4),_t=r.createTexture();r.bindTexture(k,_t),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Gt=0;Gt<rt;Gt++)k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?r.texImage3D(tt,0,r.RGBA,1,1,ot,0,r.RGBA,r.UNSIGNED_BYTE,yt):r.texImage2D(tt+Gt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,yt);return _t}let Mt={};Mt[r.TEXTURE_2D]=St(r.TEXTURE_2D,r.TEXTURE_2D,1),Mt[r.TEXTURE_CUBE_MAP]=St(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[r.TEXTURE_2D_ARRAY]=St(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Mt[r.TEXTURE_3D]=St(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(r.DEPTH_TEST),a.setFunc(Dr),Ue(!1),mn(Nh),ht(r.CULL_FACE),He(ar);function ht(k){h[k]!==!0&&(r.enable(k),h[k]=!0)}function Ot(k){h[k]!==!1&&(r.disable(k),h[k]=!1)}function De(k,tt){return k===r.FRAMEBUFFER?u[r.DRAW_FRAMEBUFFER]===tt&&u[r.READ_FRAMEBUFFER]===tt?!1:(r.bindFramebuffer(r.FRAMEBUFFER,tt),u[r.DRAW_FRAMEBUFFER]=tt,u[r.READ_FRAMEBUFFER]=tt,!0):u[k]===tt?!1:(r.bindFramebuffer(k,tt),u[k]=tt,!0)}function zt(k){return k===r.FRAMEBUFFER&&(k=r.DRAW_FRAMEBUFFER),u[k]||null}function be(k,tt){let rt=d,ot=!1;if(k){rt=p.get(tt),rt===void 0&&(rt=[],p.set(tt,rt));let yt=k.textures;if(rt.length!==yt.length||rt[0]!==r.COLOR_ATTACHMENT0){for(let _t=0,Gt=yt.length;_t<Gt;_t++)rt[_t]=r.COLOR_ATTACHMENT0+_t;rt.length=yt.length,ot=!0}}else rt[0]!==r.BACK&&(rt[0]=r.BACK,ot=!0);ot&&r.drawBuffers(rt)}function Ne(k){return x!==k?(r.useProgram(k),x=k,!0):!1}let de={[us]:r.FUNC_ADD,[ef]:r.FUNC_SUBTRACT,[nf]:r.FUNC_REVERSE_SUBTRACT};de[sf]=r.MIN,de[rf]=r.MAX;let ci={[Sl]:r.ZERO,[fn]:r.ONE,[af]:r.SRC_COLOR,[Oh]:r.SRC_ALPHA,[df]:r.SRC_ALPHA_SATURATE,[hf]:r.DST_COLOR,[lf]:r.DST_ALPHA,[of]:r.ONE_MINUS_SRC_COLOR,[ds]:r.ONE_MINUS_SRC_ALPHA,[uf]:r.ONE_MINUS_DST_COLOR,[cf]:r.ONE_MINUS_DST_ALPHA,[ff]:r.CONSTANT_COLOR,[pf]:r.ONE_MINUS_CONSTANT_COLOR,[mf]:r.CONSTANT_ALPHA,[gf]:r.ONE_MINUS_CONSTANT_ALPHA};function He(k,tt,rt,ot,yt,_t,Gt,at,ie,Lt){if(k===ar){g===!0&&(Ot(r.BLEND),g=!1);return}if(g===!1&&(ht(r.BLEND),g=!0),k!==Zn){if(k!==m||Lt!==A){if((v!==us||M!==us)&&(r.blendEquation(r.FUNC_ADD),v=us,M=us),Lt)switch(k){case Ns:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Da:r.blendFunc(r.ONE,r.ONE);break;case Uh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Fh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Vt("WebGLState: Invalid blending: ",k);break}else switch(k){case Ns:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Da:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Uh:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fh:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",k);break}b=null,_=null,w=null,y=null,S.set(0,0,0),C=0,m=k,A=Lt}return}yt=yt||tt,_t=_t||rt,Gt=Gt||ot,(tt!==v||yt!==M)&&(r.blendEquationSeparate(de[tt],de[yt]),v=tt,M=yt),(rt!==b||ot!==_||_t!==w||Gt!==y)&&(r.blendFuncSeparate(ci[rt],ci[ot],ci[_t],ci[Gt]),b=rt,_=ot,w=_t,y=Gt),(at.equals(S)===!1||ie!==C)&&(r.blendColor(at.r,at.g,at.b,ie),S.copy(at),C=ie),m=k,A=!1}function rn(k,tt){k.side===Ze?Ot(r.CULL_FACE):ht(r.CULL_FACE);let rt=k.side===ni;tt&&(rt=!rt),Ue(rt),k.blending===Ns&&k.transparent===!1?He(ar):He(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),s.setMask(k.colorWrite);let ot=k.stencilWrite;o.setTest(ot),ot&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),qi(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ht(r.SAMPLE_ALPHA_TO_COVERAGE):Ot(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(k){P!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),P=k)}function mn(k){k!==jd?(ht(r.CULL_FACE),k!==F&&(k===Nh?r.cullFace(r.BACK):k===Qd?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ot(r.CULL_FACE),F=k}function hi(k){k!==L&&(O&&r.lineWidth(k),L=k)}function qi(k,tt,rt){k?(ht(r.POLYGON_OFFSET_FILL),(z!==tt||Y!==rt)&&(z=tt,Y=rt,a.getReversed()&&(tt=-tt,rt=-rt),r.polygonOffset(tt,rt))):Ot(r.POLYGON_OFFSET_FILL)}function an(k){k?ht(r.SCISSOR_TEST):Ot(r.SCISSOR_TEST)}function on(k){k===void 0&&(k=r.TEXTURE0+q-1),Z!==k&&(r.activeTexture(k),Z=k)}function U(k,tt,rt){rt===void 0&&(Z===null?rt=r.TEXTURE0+q-1:rt=Z);let ot=lt[rt];ot===void 0&&(ot={type:void 0,texture:void 0},lt[rt]=ot),(ot.type!==k||ot.texture!==tt)&&(Z!==rt&&(r.activeTexture(rt),Z=rt),r.bindTexture(k,tt||Mt[k]),ot.type=k,ot.texture=tt)}function ln(){let k=lt[Z];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Fe(){try{r.compressedTexImage2D(...arguments)}catch(k){Vt("WebGLState:",k)}}function Oe(){try{r.compressedTexImage3D(...arguments)}catch(k){Vt("WebGLState:",k)}}function ft(){try{r.texSubImage2D(...arguments)}catch(k){Vt("WebGLState:",k)}}function Je(){try{r.texSubImage3D(...arguments)}catch(k){Vt("WebGLState:",k)}}function Ht(){try{r.compressedTexSubImage2D(...arguments)}catch(k){Vt("WebGLState:",k)}}function Kt(){try{r.compressedTexSubImage3D(...arguments)}catch(k){Vt("WebGLState:",k)}}function R(){try{r.texStorage2D(...arguments)}catch(k){Vt("WebGLState:",k)}}function E(){try{r.texStorage3D(...arguments)}catch(k){Vt("WebGLState:",k)}}function G(){try{r.texImage2D(...arguments)}catch(k){Vt("WebGLState:",k)}}function st(){try{r.texImage3D(...arguments)}catch(k){Vt("WebGLState:",k)}}function nt(k){return f[k]!==void 0?f[k]:r.getParameter(k)}function ut(k,tt){f[k]!==tt&&(r.pixelStorei(k,tt),f[k]=tt)}function pt(k){K.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),K.copy(k))}function et(k){xt.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),xt.copy(k))}function it(k,tt){let rt=c.get(tt);rt===void 0&&(rt=new WeakMap,c.set(tt,rt));let ot=rt.get(k);ot===void 0&&(ot=r.getUniformBlockIndex(tt,k.name),r.uniformBlockBinding(tt,ot,ot),rt.set(k,ot))}function dt(k,tt,rt){let yt=c.get(tt).get(k);l[yt]!==rt&&(r.bindBufferBase(r.UNIFORM_BUFFER,yt,rt),l[yt]=rt)}function Tt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},f={},Z=null,lt={},u={},l={},p=new WeakMap,d=[],x=null,g=!1,m=null,v=null,b=null,_=null,M=null,w=null,y=null,S=new Ft(0,0,0),C=0,A=!1,P=null,F=null,L=null,z=null,Y=null,K.set(0,0,r.canvas.width,r.canvas.height),xt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ht,disable:Ot,bindFramebuffer:De,getBoundFramebuffer:zt,drawBuffers:be,useProgram:Ne,setBlending:He,setMaterial:rn,setFlipSided:Ue,setCullFace:mn,setLineWidth:hi,setPolygonOffset:qi,setScissorTest:an,activeTexture:on,bindTexture:U,unbindTexture:ln,compressedTexImage2D:Fe,compressedTexImage3D:Oe,texImage2D:G,texImage3D:st,pixelStorei:ut,getParameter:nt,updateUBOMapping:it,uniformBlockBinding:dt,texStorage2D:R,texStorage3D:E,texSubImage2D:ft,texSubImage3D:Je,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Kt,scissor:pt,viewport:et,reset:Tt}}function _y(r,t,e,i,n,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Nt,h=new WeakMap,f=new Set,u,p=new WeakMap,d=new Set,x=new FinalizationRegistry(R=>d.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,E){return g?new OffscreenCanvas(R,E):xa("canvas")}function v(R,E,G){let st=1,nt=Kt(R);if((nt.width>G||nt.height>G)&&(st=G/Math.max(nt.width,nt.height)),st<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ut=Math.floor(st*nt.width),pt=Math.floor(st*nt.height);u===void 0&&(u=m(ut,pt));let et=E?m(ut,pt):u;return et.width=ut,et.height=pt,et.getContext("2d").drawImage(R,0,0,ut,pt),Bt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+ut+"x"+pt+")."),et}else return"data"in R&&Bt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),R;return R}function b(R){return R.type===Hi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function _(R){r.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function w(R,E,G,st,nt,ut=!1){if(R!==null){if(r[R]!==void 0)return r[R];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pt;st&&(pt=t.get("EXT_texture_norm16"),pt||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=E;if(E===r.RED&&(G===r.FLOAT&&(et=r.R32F),G===r.HALF_FLOAT&&(et=r.R16F),G===r.UNSIGNED_BYTE&&(et=r.R8),G===r.UNSIGNED_SHORT&&pt&&(et=pt.R16_EXT),G===r.SHORT&&pt&&(et=pt.R16_SNORM_EXT)),E===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(et=r.R8UI),G===r.UNSIGNED_SHORT&&(et=r.R16UI),G===r.UNSIGNED_INT&&(et=r.R32UI),G===r.BYTE&&(et=r.R8I),G===r.SHORT&&(et=r.R16I),G===r.INT&&(et=r.R32I)),E===r.RG&&(G===r.FLOAT&&(et=r.RG32F),G===r.HALF_FLOAT&&(et=r.RG16F),G===r.UNSIGNED_BYTE&&(et=r.RG8),G===r.UNSIGNED_SHORT&&pt&&(et=pt.RG16_EXT),G===r.SHORT&&pt&&(et=pt.RG16_SNORM_EXT)),E===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(et=r.RG8UI),G===r.UNSIGNED_SHORT&&(et=r.RG16UI),G===r.UNSIGNED_INT&&(et=r.RG32UI),G===r.BYTE&&(et=r.RG8I),G===r.SHORT&&(et=r.RG16I),G===r.INT&&(et=r.RG32I)),E===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(et=r.RGB8UI),G===r.UNSIGNED_SHORT&&(et=r.RGB16UI),G===r.UNSIGNED_INT&&(et=r.RGB32UI),G===r.BYTE&&(et=r.RGB8I),G===r.SHORT&&(et=r.RGB16I),G===r.INT&&(et=r.RGB32I)),E===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(et=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(et=r.RGBA16UI),G===r.UNSIGNED_INT&&(et=r.RGBA32UI),G===r.BYTE&&(et=r.RGBA8I),G===r.SHORT&&(et=r.RGBA16I),G===r.INT&&(et=r.RGBA32I)),E===r.RGB&&(G===r.UNSIGNED_SHORT&&pt&&(et=pt.RGB16_EXT),G===r.SHORT&&pt&&(et=pt.RGB16_SNORM_EXT),G===r.UNSIGNED_INT_5_9_9_9_REV&&(et=r.RGB9_E5),G===r.UNSIGNED_INT_10F_11F_11F_REV&&(et=r.R11F_G11F_B10F)),E===r.RGBA){let it=ut?ga:pe.getTransfer(nt);G===r.FLOAT&&(et=r.RGBA32F),G===r.HALF_FLOAT&&(et=r.RGBA16F),G===r.UNSIGNED_BYTE&&(et=it===_e?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT&&pt&&(et=pt.RGBA16_EXT),G===r.SHORT&&pt&&(et=pt.RGBA16_SNORM_EXT),G===r.UNSIGNED_SHORT_4_4_4_4&&(et=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(et=r.RGB5_A1)}return(et===r.R16F||et===r.R32F||et===r.RG16F||et===r.RG32F||et===r.RGBA16F||et===r.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function y(R,E){let G;return R?E===null||E===Ln||E===or?G=r.DEPTH24_STENCIL8:E===Hi?G=r.DEPTH32F_STENCIL8:E===Vr&&(G=r.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ln||E===or?G=r.DEPTH_COMPONENT24:E===Hi?G=r.DEPTH_COMPONENT32F:E===Vr&&(G=r.DEPTH_COMPONENT16),G}function S(R,E){return b(R)===!0||R.isFramebufferTexture&&R.minFilter!==ze&&R.minFilter!==ke?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function C(R){let E=new WeakRef(R);i.get(R).__ref=E,d.add(E),x.register(R,E,E)}function A(R){let E=i.get(R).__ref;E!==void 0&&(d.delete(E),x.unregister(E))}function P(R){L(R.target)}function F(R){z(R.target)}function L(R){R.removeEventListener("dispose",P),A(R),q(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function z(R){R.removeEventListener("dispose",F),A(R),J(R)}function Y(){for(let R of d){let E=R.deref();E!==void 0&&(E.isRenderTarget===!0?z(E):L(E))}d.clear(),f.clear()}function q(R){let E=i.get(R);if(E.__webglInit===void 0)return;let G=R.source,st=p.get(G);if(st){let nt=st[E.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&O(R),Object.keys(st).length===0&&p.delete(G)}i.remove(R)}function O(R){let E=i.get(R);r.deleteTexture(E.__webglTexture);let G=R.source,st=p.get(G);delete st[E.__cacheKey],a.memory.textures--}function J(R){let E=i.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&L(G),R.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(E.__webglFramebuffer[nt]))for(let ut=0;ut<E.__webglFramebuffer[nt].length;ut++)r.deleteFramebuffer(E.__webglFramebuffer[nt][ut]);else r.deleteFramebuffer(E.__webglFramebuffer[nt]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[nt])}else{if(Array.isArray(E.__webglFramebuffer))for(let nt=0;nt<E.__webglFramebuffer.length;nt++)r.deleteFramebuffer(E.__webglFramebuffer[nt]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let nt=0;nt<E.__webglColorRenderbuffer.length;nt++)E.__webglColorRenderbuffer[nt]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[nt]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let st=R.textures;for(let nt=0,ut=st.length;nt<ut;nt++){let pt=i.get(st[nt]);pt.__webglTexture&&(r.deleteTexture(pt.__webglTexture),a.memory.textures--),i.remove(st[nt])}i.remove(R)}let X=0;function Z(){X=0}function lt(){return X}function ct(R){X=R}function Dt(){let R=X;return R>=n.maxTextures&&Bt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+n.maxTextures),X+=1,R}function K(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function xt(R,E){let G=i.get(R);if(R.isVideoTexture&&Je(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let st=R.image;if(st===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{He(G,R,E);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+E)}function St(R,E){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){He(G,R,E);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+E)}function Mt(R,E){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){He(G,R,E);return}e.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+E)}function ht(R,E){let G=i.get(R);if(R.version>0&&G.__version!==R.version){rn(G,R,E);return}e.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+E)}let Ot={[Wn]:r.REPEAT,[un]:r.CLAMP_TO_EDGE,[jo]:r.MIRRORED_REPEAT},De={[ze]:r.NEAREST,[El]:r.NEAREST_MIPMAP_NEAREST,[Yh]:r.NEAREST_MIPMAP_LINEAR,[ke]:r.LINEAR,[_f]:r.LINEAR_MIPMAP_NEAREST,[Ei]:r.LINEAR_MIPMAP_LINEAR},zt={[Sf]:r.NEVER,[iu]:r.ALWAYS,[Ef]:r.LESS,[tu]:r.LEQUAL,[Tf]:r.EQUAL,[eu]:r.GEQUAL,[Af]:r.GREATER,[Rf]:r.NOTEQUAL};function be(R,E){let G=E.magFilter,st=E.minFilter;if(E.type===Hi&&E.format!==qn&&E.format!==Kn&&t.has("OES_texture_float_linear")===!1&&((G!==ze||st!==ze&&st!==El)&&Vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=ze,st=st!==ze&&st!==ke&&E.mipmaps.length>0?El:ze),r.texParameteri(R,r.TEXTURE_WRAP_S,Ot[E.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,Ot[E.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,Ot[E.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,De[G]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,De[st]),E.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,zt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ze||E.minFilter!==Yh&&E.minFilter!==Ei||E.type===Hi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");r.texParameterf(R,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Ne(R,E){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",P),C(E));let st=E.source,nt=p.get(st);nt===void 0&&(nt={},p.set(st,nt));let ut=K(E);if(ut!==R.__cacheKey){nt[ut]===void 0&&(nt[ut]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,G=!0),nt[ut].usedTimes++;let pt=nt[R.__cacheKey];pt!==void 0&&(nt[R.__cacheKey].usedTimes--,pt.usedTimes===0&&O(E)),R.__cacheKey=ut,R.__webglTexture=nt[ut].texture}return G}function de(R,E,G){return Math.floor(Math.floor(R/G)/E)}function ci(R,E,G,st){let ut=R.updateRanges;if(ut.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,E.width,E.height,G,st,E.data);else{ut.sort((Tt,k)=>Tt.start-k.start);let pt=0;for(let Tt=1;Tt<ut.length;Tt++){let k=ut[pt],tt=ut[Tt],rt=k.start+k.count,ot=de(tt.start,E.width,4),yt=de(k.start,E.width,4);tt.start<=rt+1&&ot===yt&&de(tt.start+tt.count-1,E.width,4)===ot?k.count=Math.max(k.count,tt.start+tt.count-k.start):(++pt,ut[pt]=tt)}ut.length=pt+1;let et=e.getParameter(r.UNPACK_ROW_LENGTH),it=e.getParameter(r.UNPACK_SKIP_PIXELS),dt=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,E.width);for(let Tt=0,k=ut.length;Tt<k;Tt++){let tt=ut[Tt],rt=Math.floor(tt.start/4),ot=Math.ceil(tt.count/4),yt=rt%E.width,_t=Math.floor(rt/E.width),Gt=ot,at=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(r.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(r.TEXTURE_2D,0,yt,_t,Gt,at,G,st,E.data)}R.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,et),e.pixelStorei(r.UNPACK_SKIP_PIXELS,it),e.pixelStorei(r.UNPACK_SKIP_ROWS,dt)}}function He(R,E,G){let st=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(st=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(st=r.TEXTURE_3D);let nt=Ne(R,E),ut=E.source;e.bindTexture(st,R.__webglTexture,r.TEXTURE0+G);let pt=i.get(ut);if(ut.version!==pt.__version||nt===!0){if(e.activeTexture(r.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let at=pe.getPrimaries(pe.workingColorSpace),ie=E.colorSpace===ps?null:pe.getPrimaries(E.colorSpace),Lt=E.colorSpace===ps||at===ie?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt)}e.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment);let it=v(E.image,!1,n.maxTextureSize);it=Ht(E,it);let dt=s.convert(E.format,E.colorSpace),Tt=s.convert(E.type),k=w(E.internalFormat,dt,Tt,E.normalized,E.colorSpace,E.isVideoTexture);be(st,E);let tt,rt=E.mipmaps,ot=E.isVideoTexture!==!0,yt=pt.__version===void 0||nt===!0,_t=ut.dataReady,Gt=S(E,it);if(E.isDepthTexture)k=y(E.format===Kn,E.type),yt&&(ot?e.texStorage2D(r.TEXTURE_2D,1,k,it.width,it.height):e.texImage2D(r.TEXTURE_2D,0,k,it.width,it.height,0,dt,Tt,null));else if(E.isDataTexture)if(rt.length>0){ot&&yt&&e.texStorage2D(r.TEXTURE_2D,Gt,k,rt[0].width,rt[0].height);for(let at=0,ie=rt.length;at<ie;at++)tt=rt[at],ot?_t&&e.texSubImage2D(r.TEXTURE_2D,at,0,0,tt.width,tt.height,dt,Tt,tt.data):e.texImage2D(r.TEXTURE_2D,at,k,tt.width,tt.height,0,dt,Tt,tt.data);E.generateMipmaps=!1}else ot?(yt&&e.texStorage2D(r.TEXTURE_2D,Gt,k,it.width,it.height),_t&&ci(E,it,dt,Tt)):e.texImage2D(r.TEXTURE_2D,0,k,it.width,it.height,0,dt,Tt,it.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ot&&yt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Gt,k,rt[0].width,rt[0].height,it.depth);for(let at=0,ie=rt.length;at<ie;at++)if(tt=rt[at],E.format!==Gi)if(dt!==null)if(ot){if(_t)if(E.layerUpdates.size>0){let Lt=lu(tt.width,tt.height,E.format,E.type);for(let bt of E.layerUpdates){let se=tt.data.subarray(bt*Lt/tt.data.BYTES_PER_ELEMENT,(bt+1)*Lt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,at,0,0,bt,tt.width,tt.height,1,dt,se)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,at,0,0,0,tt.width,tt.height,it.depth,dt,tt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,at,k,tt.width,tt.height,it.depth,0,tt.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?_t&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,at,0,0,0,tt.width,tt.height,it.depth,dt,Tt,tt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,at,k,tt.width,tt.height,it.depth,0,dt,Tt,tt.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ot&&yt&&e.texStorage2D(r.TEXTURE_2D,Gt,k,rt[0].width,rt[0].height);for(let at=0,ie=rt.length;at<ie;at++)tt=rt[at],E.format!==Gi?dt!==null?ot?_t&&e.compressedTexSubImage2D(r.TEXTURE_2D,at,0,0,tt.width,tt.height,dt,tt.data):e.compressedTexImage2D(r.TEXTURE_2D,at,k,tt.width,tt.height,0,tt.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?_t&&e.texSubImage2D(r.TEXTURE_2D,at,0,0,tt.width,tt.height,dt,Tt,tt.data):e.texImage2D(r.TEXTURE_2D,at,k,tt.width,tt.height,0,dt,Tt,tt.data)}else if(E.isDataArrayTexture)if(ot){if(yt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Gt,k,it.width,it.height,it.depth),_t)if(E.layerUpdates.size>0){let at=lu(it.width,it.height,E.format,E.type);for(let ie of E.layerUpdates){let Lt=it.data.subarray(ie*at/it.data.BYTES_PER_ELEMENT,(ie+1)*at/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ie,it.width,it.height,1,dt,Tt,Lt)}E.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,dt,Tt,it.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,k,it.width,it.height,it.depth,0,dt,Tt,it.data);else if(E.isData3DTexture)ot?(yt&&e.texStorage3D(r.TEXTURE_3D,Gt,k,it.width,it.height,it.depth),_t&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,dt,Tt,it.data)):e.texImage3D(r.TEXTURE_3D,0,k,it.width,it.height,it.depth,0,dt,Tt,it.data);else if(E.isFramebufferTexture){if(yt)if(ot)e.texStorage2D(r.TEXTURE_2D,Gt,k,it.width,it.height);else{let at=it.width,ie=it.height;for(let Lt=0;Lt<Gt;Lt++)e.texImage2D(r.TEXTURE_2D,Lt,k,at,ie,0,dt,Tt,null),at>>=1,ie>>=1}}else if(E.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let at=r.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==at){at.appendChild(it),f.add(E),at.onpaint=se=>{let Ye=se.changedElements;for(let gn of f)Ye.includes(gn.image)&&(gn.needsUpdate=!0)},at.requestPaint();return}let ie;try{ie=at.getElementImageDefaultSize(it)}catch(se){if(se.name!=="InvalidStateError")throw se;at.requestPaint();return}let Lt=Math.ceil(ie.width),bt=Math.ceil(ie.height);if(Lt===0||bt===0)return;(yt||R.__width!==Lt||R.__height!==bt)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,Lt,bt,0,r.RGBA,r.UNSIGNED_BYTE,null),R.__width=Lt,R.__height=bt),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,it,{width:Lt,height:bt}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ot&&yt){let at=Kt(rt[0]);e.texStorage2D(r.TEXTURE_2D,Gt,k,at.width,at.height)}for(let at=0,ie=rt.length;at<ie;at++)tt=rt[at],ot?_t&&e.texSubImage2D(r.TEXTURE_2D,at,0,0,dt,Tt,tt):e.texImage2D(r.TEXTURE_2D,at,k,dt,Tt,tt);E.generateMipmaps=!1}else if(ot){if(yt){let at=Kt(it);e.texStorage2D(r.TEXTURE_2D,Gt,k,at.width,at.height)}_t&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,dt,Tt,it)}else e.texImage2D(r.TEXTURE_2D,0,k,dt,Tt,it);b(E)&&E.mipmapsAutoUpdate===!0&&_(st),pt.__version=ut.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function rn(R,E,G){if(E.image.length!==6)return;let st=Ne(R,E),nt=E.source;e.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+G);let ut=i.get(nt);if(nt.version!==ut.__version||st===!0){e.activeTexture(r.TEXTURE0+G);let pt=pe.getPrimaries(pe.workingColorSpace),et=E.colorSpace===ps?null:pe.getPrimaries(E.colorSpace),it=E.colorSpace===ps||pt===et?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let dt=E.isCompressedTexture||E.image[0].isCompressedTexture,Tt=E.image[0]&&E.image[0].isDataTexture,k=[];for(let bt=0;bt<6;bt++)!dt&&!Tt?k[bt]=v(E.image[bt],!0,n.maxCubemapSize):k[bt]=Tt?E.image[bt].image:E.image[bt],k[bt]=Ht(E,k[bt]);let tt=k[0],rt=s.convert(E.format,E.colorSpace),ot=s.convert(E.type),yt=w(E.internalFormat,rt,ot,E.normalized,E.colorSpace),_t=E.isVideoTexture!==!0,Gt=ut.__version===void 0||st===!0,at=nt.dataReady,ie=S(E,tt);be(r.TEXTURE_CUBE_MAP,E);let Lt;if(E.isDepthTexture){if(yt=y(E.format===Kn,E.type),Gt)if(_t)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,yt,tt.width,tt.height);else for(let bt=0;bt<6;bt++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,yt,tt.width,tt.height,0,rt,ot,null)}else if(dt){_t&&Gt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ie,yt,tt.width,tt.height);for(let bt=0;bt<6;bt++){Lt=k[bt].mipmaps;for(let se=0;se<Lt.length;se++){let Ye=Lt[se];E.format!==Gi?rt!==null?_t?at&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,se,0,0,Ye.width,Ye.height,rt,Ye.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,se,yt,Ye.width,Ye.height,0,Ye.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,se,0,0,Ye.width,Ye.height,rt,ot,Ye.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,se,yt,Ye.width,Ye.height,0,rt,ot,Ye.data)}}}else{if(Lt=E.mipmaps,_t&&Gt){Lt.length>0&&ie++;let bt=Kt(k[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ie,yt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Tt){_t?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,k[bt].width,k[bt].height,rt,ot,k[bt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,yt,k[bt].width,k[bt].height,0,rt,ot,k[bt].data);for(let se=0;se<Lt.length;se++){let gn=Lt[se].image[bt].image;_t?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,se+1,0,0,gn.width,gn.height,rt,ot,gn.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,se+1,yt,gn.width,gn.height,0,rt,ot,gn.data)}}else{_t?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,rt,ot,k[bt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,yt,rt,ot,k[bt]);for(let se=0;se<Lt.length;se++){let Ye=Lt[se];_t?at&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,se+1,0,0,rt,ot,Ye.image[bt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+bt,se+1,yt,rt,ot,Ye.image[bt])}}}b(E)&&E.mipmapsAutoUpdate===!0&&_(r.TEXTURE_CUBE_MAP),ut.__version=nt.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Ue(R,E,G,st,nt,ut){let pt=s.convert(G.format,G.colorSpace),et=s.convert(G.type),it=w(G.internalFormat,pt,et,G.normalized,G.colorSpace),dt=i.get(E),Tt=i.get(G);if(Tt.__renderTarget=E,!dt.__hasExternalTextures){let k=Math.max(1,E.width>>ut),tt=Math.max(1,E.height>>ut);nt===r.TEXTURE_3D||nt===r.TEXTURE_2D_ARRAY?e.texImage3D(nt,ut,it,k,tt,E.depth,0,pt,et,null):e.texImage2D(nt,ut,it,k,tt,0,pt,et,null)}e.bindFramebuffer(r.FRAMEBUFFER,R),ft(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,st,nt,Tt.__webglTexture,0,Oe(E)):(nt===r.TEXTURE_2D||nt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,st,nt,Tt.__webglTexture,ut),e.bindFramebuffer(r.FRAMEBUFFER,null)}function mn(R,E,G){if(r.bindRenderbuffer(r.RENDERBUFFER,R),E.depthBuffer){let st=E.depthTexture,nt=st&&st.isDepthTexture?st.type:null,ut=y(E.stencilBuffer,nt),pt=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ft(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Oe(E),ut,E.width,E.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,Oe(E),ut,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,ut,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,pt,r.RENDERBUFFER,R)}else{let st=E.textures;for(let nt=0;nt<st.length;nt++){let ut=st[nt],pt=s.convert(ut.format,ut.colorSpace),et=s.convert(ut.type),it=w(ut.internalFormat,pt,et,ut.normalized,ut.colorSpace);ft(E)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Oe(E),it,E.width,E.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,Oe(E),it,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,it,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function hi(R,E,G){let st=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(E.depthTexture);nt.__renderTarget=E;let ut=st?E.depthTexture.image[0]:E.depthTexture.image;(!nt.__webglTexture||ut.width!==E.width||ut.height!==E.height)&&(ut.width=E.width,ut.height=E.height,E.depthTexture.needsUpdate=!0),st?ht(E.depthTexture,0):xt(E.depthTexture,0);let pt=nt.__webglTexture,et=Oe(E),it=st?r.TEXTURE_CUBE_MAP_POSITIVE_X+G:r.TEXTURE_2D,dt=E.depthTexture.format===Kn?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(E.depthTexture.format===qn)ft(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,dt,it,pt,0,et):r.framebufferTexture2D(r.FRAMEBUFFER,dt,it,pt,0);else if(E.depthTexture.format===Kn)ft(E)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,dt,it,pt,0,et):r.framebufferTexture2D(r.FRAMEBUFFER,dt,it,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qi(R){let E=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let st=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),st){let nt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,st.removeEventListener("dispose",nt)};st.addEventListener("dispose",nt),E.__depthDisposeCallback=nt}E.__boundDepthTexture=st}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let st=0;st<6;st++)hi(E.__webglFramebuffer[st],R,st);else R.texture.mipmaps.length>0?hi(E.__webglFramebuffer[0],R,0):hi(E.__webglFramebuffer,R,0);else if(G){E.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[st]),E.__webglDepthbuffer[st]===void 0)E.__webglDepthbuffer[st]=r.createRenderbuffer(),mn(E.__webglDepthbuffer[st],R,!1);else{let nt=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ut=E.__webglDepthbuffer[st];r.bindRenderbuffer(r.RENDERBUFFER,ut),r.framebufferRenderbuffer(r.FRAMEBUFFER,nt,r.RENDERBUFFER,ut)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),mn(E.__webglDepthbuffer,R,!1);else{let nt=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ut=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ut),r.framebufferRenderbuffer(r.FRAMEBUFFER,nt,r.RENDERBUFFER,ut)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function an(R,E,G){let st=i.get(R);E!==void 0&&Ue(st.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&qi(R)}function on(R){let E=R.texture,G=i.get(R),st=i.get(E);R.addEventListener("dispose",F),C(R);let nt=R.textures,ut=R.isWebGLCubeRenderTarget===!0,pt=nt.length>1;if(pt||(st.__webglTexture===void 0&&(st.__webglTexture=r.createTexture()),st.__version=E.version,a.memory.textures++),ut){G.__webglFramebuffer=[];for(let et=0;et<6;et++)if(E.mipmaps.length>0){G.__webglFramebuffer[et]=[];for(let it=0;it<E.mipmaps.length;it++)G.__webglFramebuffer[et][it]=r.createFramebuffer()}else G.__webglFramebuffer[et]=r.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let et=0;et<E.mipmaps.length;et++)G.__webglFramebuffer[et]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(pt)for(let et=0,it=nt.length;et<it;et++){let dt=i.get(nt[et]);dt.__webglTexture===void 0&&(dt.__webglTexture=r.createTexture(),a.memory.textures++)}if(R.samples>0&&ft(R)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let et=0;et<nt.length;et++){let it=nt[et];G.__webglColorRenderbuffer[et]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[et]);let dt=s.convert(it.format,it.colorSpace),Tt=s.convert(it.type),k=w(it.internalFormat,dt,Tt,it.normalized,it.colorSpace,R.isXRRenderTarget===!0),tt=Oe(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,tt,k,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+et,r.RENDERBUFFER,G.__webglColorRenderbuffer[et])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),mn(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ut){e.bindTexture(r.TEXTURE_CUBE_MAP,st.__webglTexture),be(r.TEXTURE_CUBE_MAP,E);for(let et=0;et<6;et++)if(E.mipmaps.length>0)for(let it=0;it<E.mipmaps.length;it++)Ue(G.__webglFramebuffer[et][it],R,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+et,it);else Ue(G.__webglFramebuffer[et],R,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);b(E)?_(r.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let et=0,it=nt.length;et<it;et++){let dt=nt[et],Tt=i.get(dt),k=r.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(k=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(k,Tt.__webglTexture),be(k,dt),Ue(G.__webglFramebuffer,R,dt,r.COLOR_ATTACHMENT0+et,k,0),b(dt)&&_(k)}e.unbindTexture()}else{let et=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(et=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(et,st.__webglTexture),be(et,E),E.mipmaps.length>0)for(let it=0;it<E.mipmaps.length;it++)Ue(G.__webglFramebuffer[it],R,E,r.COLOR_ATTACHMENT0,et,it);else Ue(G.__webglFramebuffer,R,E,r.COLOR_ATTACHMENT0,et,0);b(E)?_(et):E.mipmaps.length>0&&r.texParameteri(et,r.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&qi(R)}function U(R){let E=R.textures;for(let G=0,st=E.length;G<st;G++){let nt=E[G];if(b(nt)&&nt.mipmapsAutoUpdate===!0){let ut=M(R),pt=i.get(nt).__webglTexture;e.bindTexture(ut,pt),_(ut),e.unbindTexture()}}}let ln=[];function Fe(R){if(R.samples>0){if(ft(R)===!1){let E=R.textures,G=R.width,st=R.height,nt=r.COLOR_BUFFER_BIT,ut=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,pt=i.get(R),et=E.length>1;if(et)for(let dt=0;dt<E.length;dt++)e.bindFramebuffer(r.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,pt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let dt=0;dt<E.length;dt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(nt|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(nt|=r.STENCIL_BUFFER_BIT)),et){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let Tt=i.get(E[dt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Tt,0)}r.blitFramebuffer(0,0,G,st,0,0,G,st,nt,r.NEAREST),l===!0&&(ln.length=0,ln.push(r.COLOR_ATTACHMENT0+dt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ln.push(ut),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ln))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),et)for(let dt=0;dt<E.length;dt++){e.bindFramebuffer(r.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let Tt=i.get(E[dt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,pt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.TEXTURE_2D,Tt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let E=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function Oe(R){return Math.min(n.maxSamples,R.samples)}function ft(R){let E=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Je(R){let E=a.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function Ht(R,E){let G=R.colorSpace,st=R.format,nt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==ma&&G!==ps&&(pe.getTransfer(G)===_e?(st!==Gi||nt!==zi)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",G)),E}function Kt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Dt,this.resetTextureUnits=Z,this.getTextureUnits=lt,this.setTextureUnits=ct,this.setTexture2D=xt,this.setTexture2DArray=St,this.setTexture3D=Mt,this.setTextureCube=ht,this.rebindTextures=an,this.setupRenderTarget=on,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=qi,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=ft,this.dispose=Y}function by(r,t){function e(i,n=ps){let s,a=pe.getTransfer(n);if(i===zi)return r.UNSIGNED_BYTE;if(i===Al)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Rl)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Kh)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Jh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===$h)return r.BYTE;if(i===Zh)return r.SHORT;if(i===Vr)return r.UNSIGNED_SHORT;if(i===Tl)return r.INT;if(i===Ln)return r.UNSIGNED_INT;if(i===Hi)return r.FLOAT;if(i===Ti)return r.HALF_FLOAT;if(i===jh)return r.ALPHA;if(i===Qh)return r.RGB;if(i===Gi)return r.RGBA;if(i===qn)return r.DEPTH_COMPONENT;if(i===Kn)return r.DEPTH_STENCIL;if(i===Wr)return r.RED;if(i===Cl)return r.RED_INTEGER;if(i===Fs)return r.RG;if(i===Pl)return r.RG_INTEGER;if(i===kl)return r.RGBA_INTEGER;if(i===Oa||i===Ba||i===za||i===Ha)if(a===_e)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Oa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Oa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ba)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===za)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ha)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ll||i===Il||i===Dl||i===Nl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ll)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Il)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ul||i===Fl||i===Ol||i===Bl||i===zl||i===Ga||i===Hl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ul||i===Fl)return a===_e?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ol)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bl)return s.COMPRESSED_R11_EAC;if(i===zl)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Ga)return s.COMPRESSED_RG11_EAC;if(i===Hl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Gl||i===Vl||i===Wl||i===ql||i===Xl||i===Yl||i===$l||i===Zl||i===Kl||i===Jl||i===jl||i===Ql||i===tc||i===ec)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Gl)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vl)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wl)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ql)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xl)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yl)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$l)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zl)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kl)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jl)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jl)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ql)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tc)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ec)return a===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ic||i===nc||i===sc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===ic)return a===_e?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rc||i===ac||i===Va||i===oc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===rc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ac)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Va)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===oc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===or?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var My=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wy=`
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

}`,wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Pa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Me({vertexShader:My,fragmentShader:wy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new Zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Su=class extends Xn{constructor(t,e){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,d=null,x=typeof XRWebGLBinding<"u",g=new wu,m={},v=e.getContextAttributes(),b=null,_=null,M=[],w=[],y=new Nt,S=null,C=null,A=new pi;A.viewport=new jt;let P=new pi;P.viewport=new jt;let F=[A,P],L=new Ml,z=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let xt=M[K];return xt===void 0&&(xt=new Or,M[K]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(K){let xt=M[K];return xt===void 0&&(xt=new Or,M[K]=xt),xt.getGripSpace()},this.getHand=function(K){let xt=M[K];return xt===void 0&&(xt=new Or,M[K]=xt),xt.getHandSpace()};function q(K){let xt=w.indexOf(K.inputSource);if(xt===-1)return;let St=M[xt];St!==void 0&&(St.update(K.inputSource,K.frame,c||a),St.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){n.removeEventListener("select",q),n.removeEventListener("selectstart",q),n.removeEventListener("selectend",q),n.removeEventListener("squeeze",q),n.removeEventListener("squeezestart",q),n.removeEventListener("squeezeend",q),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",J);for(let K=0;K<M.length;K++){let xt=w[K];xt!==null&&(w[K]=null,M[K].disconnect(xt))}z=null,Y=null,g.reset();for(let K in m)delete m[K];if(t.setRenderTarget(b),p=null,u=null,f=null,n=null,_=null,Dt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(y.width,y.height,!1),C!==null){let K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(n,e)),f},this.getFrame=function(){return d},this.getSession=function(){return n},this.setSession=async function(K){if(n=K,n!==null){if(b=t.getRenderTarget(),n.addEventListener("select",q),n.addEventListener("selectstart",q),n.addEventListener("selectend",q),n.addEventListener("squeeze",q),n.addEventListener("squeezestart",q),n.addEventListener("squeezeend",q),n.addEventListener("end",O),n.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Mt=null,ht=null;v.depth&&(ht=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=v.stencil?Kn:qn,Mt=v.stencil?or:Ln);let Ot={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(Ot),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new ti(u.textureWidth,u.textureHeight,{format:Gi,type:zi,depthTexture:new cs(u.textureWidth,u.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let St={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,e,St),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new ti(p.framebufferWidth,p.framebufferHeight,{format:Gi,type:zi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Dt.setContext(n),Dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(K){for(let xt=0;xt<K.removed.length;xt++){let St=K.removed[xt],Mt=w.indexOf(St);Mt>=0&&(w[Mt]=null,M[Mt].disconnect(St))}for(let xt=0;xt<K.added.length;xt++){let St=K.added[xt],Mt=w.indexOf(St);if(Mt===-1){for(let Ot=0;Ot<M.length;Ot++)if(Ot>=w.length){w.push(St),Mt=Ot;break}else if(w[Ot]===null){w[Ot]=St,Mt=Ot;break}if(Mt===-1)break}let ht=M[Mt];ht&&ht.connect(St)}}function X(K,xt){xt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(xt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(n===null)return;let xt=K.near,St=K.far;g.texture!==null&&(g.depthNear>0&&(xt=g.depthNear),g.depthFar>0&&(St=g.depthFar)),L.near=P.near=A.near=xt,L.far=P.far=A.far=St,(z!==L.near||Y!==L.far)&&(n.updateRenderState({depthNear:L.near,depthFar:L.far}),z=L.near,Y=L.far),L.layers.mask=K.layers.mask|6,A.layers.mask=L.layers.mask&-5,P.layers.mask=L.layers.mask&-3;let Mt=K.parent,ht=L.cameras;X(L,Mt);for(let Ot=0;Ot<ht.length;Ot++)X(ht[Ot],Mt);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),Z(K,L,Mt)};function Z(K,xt,St){St===null?K.matrix.copy(xt.matrixWorld):(K.matrix.copy(St.matrixWorld),K.matrix.invert(),K.matrix.multiply(xt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(xt.projectionMatrix),K.projectionMatrixInverse.copy(xt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=tl*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(K){return m[K]};let lt=null;function ct(K,xt){if(h=xt.getViewerPose(c||a),d=xt,h!==null){let St=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let Mt=!1;St.length!==L.cameras.length&&(L.cameras.length=0,Mt=!0);for(let zt=0;zt<St.length;zt++){let be=St[zt],Ne=null;if(p!==null)Ne=p.getViewport(be);else{let ci=f.getViewSubImage(u,be);Ne=ci.viewport,zt===0&&(t.setRenderTargetTextures(_,ci.colorTexture,ci.depthStencilTexture),t.setRenderTarget(_))}let de=F[zt];de===void 0&&(de=new pi,de.layers.enable(zt),de.viewport=new jt,F[zt]=de),de.matrix.fromArray(be.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(be.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),zt===0&&(L.matrix.copy(de.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Mt===!0&&L.cameras.push(de)}let ht=n.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let zt=f.getDepthInformation(St[0]);zt&&zt.isValid&&zt.texture&&g.init(zt,n.renderState)}if(ht&&ht.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let zt=0;zt<St.length;zt++){let be=St[zt].camera;if(be){let Ne=m[be];Ne||(Ne=new Pa,m[be]=Ne);let de=f.getCameraImage(be);Ne.sourceTexture=de}}}}for(let St=0;St<M.length;St++){let Mt=w[St],ht=M[St];Mt!==null&&ht!==void 0&&ht.update(Mt,xt,c||a)}lt&&lt(K,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),d=null}let Dt=new r0;Dt.setAnimationLoop(ct),this.setAnimationLoop=function(K){lt=K},this.dispose=function(){}}},Sy=new oe,m0=new Zt;m0.set(-1,0,0,0,1,0,0,0,1);function Ey(r,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,ru(r)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,v,b,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),f(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),u(g,m),m.isMeshPhysicalMaterial&&p(g,m,_)):m.isMeshMatcapMaterial?(s(g,m),d(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),x(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ni&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ni&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),b=v.envMap,_=v.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(Sy.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(m0),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=b*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ni&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Ty(r,t,e,i){let n={},s={};function a(v,b){let _=b.program;i.uniformBlockBinding(v,_,n[v.id])}function o(v,b){let _=n[v.id];_===void 0&&(d(v),_=l(v),n[v.id]=_,v.addEventListener("dispose",g));let M=b.program;i.updateUBOMapping(v,M);let w=t.render.frame;s[v.id]!==w&&(c(v),s[v.id]=w)}function l(v){let b=r.createBuffer(),_=v.__size,M=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,b),r.bufferData(r.UNIFORM_BUFFER,_,M),r.bindBuffer(r.UNIFORM_BUFFER,null),b}function c(v){let b=n[v.id],_=v.uniforms,M=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,b);for(let w=0,y=_.length;w<y;w++){let S=_[w];if(Array.isArray(S))for(let C=0,A=S.length;C<A;C++)h(S[C],w,C,M);else h(S,w,0,M)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(v,b,_,M){if(u(v,b,_,M)===!0){let w=v.__offset,y=v.value;if(Array.isArray(y)){let S=0;for(let C=0;C<y.length;C++){let A=y[C],P=x(A,!0);f(A,v.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,w,v.__data)}}function f(v,b,_){typeof v=="number"||typeof v=="boolean"?b[_]=v:v.isMatrix3?(b[_]=v.elements[0],b[_+1]=v.elements[1],b[_+2]=v.elements[2],b[_+3]=0,b[_+4]=v.elements[3],b[_+5]=v.elements[4],b[_+6]=v.elements[5],b[_+7]=0,b[_+8]=v.elements[6],b[_+9]=v.elements[7],b[_+10]=v.elements[8],b[_+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-_),_):v.toArray(b,_)}function u(v,b,_,M){let w=v.value,y=b+"_"+_;if(Array.isArray(w)){M[y]===void 0&&(M[y]=[]);let S=M[y],C=!1;for(let A=0;A<w.length;A++)p(w[A],S,A)===!0&&(C=!0);return C}return p(w,M,y)}function p(v,b,_){if(b[_]===void 0)return typeof v=="number"||typeof v=="boolean"?b[_]=v:ArrayBuffer.isView(v)?b[_]=v.slice():b[_]=v.clone(),!0;{let M=b[_];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return b[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function d(v){let b=v.uniforms,_=0,M=16;for(let y=0,S=b.length;y<S;y++){let C=Array.isArray(b[y])?b[y]:[b[y]];for(let A=0,P=C.length;A<P;A++){let F=C[A],L=Array.isArray(F.value)?F.value:[F.value],z=Array.isArray(b[y])||Array.isArray(F.value),Y=_;for(let O=0,J=L.length;O<J;O++){let X=L[O],Z=x(X,z),lt=_%M,ct=lt%Z.boundary,Dt=lt+ct;_+=ct,Dt!==0&&M-Dt<Z.storage&&(_+=M-Dt),O===0&&(Y=_),_+=Z.storage}let q=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new q((_-Y)/Float32Array.BYTES_PER_ELEMENT),F.__offset=Y}}let w=_%M;return w>0&&(_+=M-w),v.__size=_,v.__cache={},this}function x(v,b){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(v){let b=v.target;b.removeEventListener("dispose",g),r.deleteBuffer(n[b.id]),delete n[b.id],delete s[b.id]}function m(){for(let v in n)r.deleteBuffer(n[v]);n={},s={}}return{bind:a,update:o,dispose:m}}var Ay=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Jn=null;function Ry(){return Jn===null&&(Jn=new Oi(Ay,16,16,Fs,Ti),Jn.name="DFG_LUT",Jn.minFilter=ke,Jn.magFilter=ke,Jn.wrapS=un,Jn.wrapT=un,Jn.generateMipmaps=!1,Jn.needsUpdate=!0),Jn}var gc=class{constructor(t={}){let{canvas:e=Cf(),context:i=null,depth:n=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=zi}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let x=p,g=new Set([kl,Pl,Cl]),m=new Set([zi,Ln,Vr,or,Al,Rl]),v=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,w=null,y=[],S=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,F=null,L=null,z=null,Y=null;this._outputColorSpace=fi;let q=0,O=0,J=null,X=-1,Z=null,lt=new jt,ct=new jt,Dt=null,K=new Ft(0),xt=0,St=e.width,Mt=e.height,ht=1,Ot=null,De=null,zt=new jt(0,0,St,Mt),be=new jt(0,0,St,Mt),Ne=!1,de=new As,ci=new rl,He=!1,rn=!1,Ue=new oe,mn=new N,hi=new jt,qi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},an=!1;function on(){return J===null?ht:1}let U=i;function ln(T,D){return e.getContext(T,D)}let Fe,Oe,ft,Je,Ht,Kt,R,E,G,st,nt,ut,pt,et,it,dt,Tt,k,tt,rt,ot,yt,_t;try{let T={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),U===null){let D="webgl2";if(U=ln(D,T),U===null)throw ln(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(T){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Vt("WebGLRenderer: "+T.message),T}function Gt(){Fe=new B1(U),Fe.init(),ot=new by(U,Fe),Oe=new R1(U,Fe,t,ot),ft=new vy(U,Fe),Oe.reversedDepthBuffer&&u&&ft.buffers.depth.setReversed(!0),L=U.createFramebuffer(),z=U.createFramebuffer(),Y=U.createFramebuffer(),Je=new G1(U),Ht=new ry,Kt=new _y(U,Fe,ft,Ht,Oe,ot,Je),R=new O1(A),E=new Hp(U),yt=new T1(U,E),G=new z1(U,E,Je,yt),st=new W1(U,G,E,yt,Je),k=new V1(U,Oe,Kt),it=new C1(Ht),nt=new sy(A,R,Fe,Oe,yt,it),ut=new Ey(A,Ht),pt=new oy,et=new fy(Fe),Tt=new E1(A,R,ft,st,d,l),dt=new yy(A,st,Oe),_t=new Ty(U,Je,Oe,ft),tt=new A1(U,Fe,Je),rt=new H1(U,Fe,Je),Je.programs=nt.programs,A.capabilities=Oe,A.extensions=Fe,A.properties=Ht,A.renderLists=pt,A.shadowMap=dt,A.state=ft,A.info=Je}x!==zi&&(C=new X1(x,e.width,e.height,o,n,s));let at=new Su(A,U);this.xr=at,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=Fe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Fe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(T){T===void 0||T===ht||(ht=T,this.setSize(St,Mt,!1))},this.getSize=function(T){return T.set(St,Mt)},this.setSize=function(T,D,$=!0){if(at.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=T,Mt=D,e.width=Math.floor(T*ht),e.height=Math.floor(D*ht),$===!0&&(e.style.width=T+"px",e.style.height=D+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,D)},this.getDrawingBufferSize=function(T){return T.set(St*ht,Mt*ht).floor()},this.setDrawingBufferSize=function(T,D,$){St=T,Mt=D,ht=$,e.width=Math.floor(T*$),e.height=Math.floor(D*$),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,D)},this.setEffects=function(T){if(x===zi){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let D=0;D<T.length;D++)if(T[D].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(lt)},this.getViewport=function(T){return T.copy(zt)},this.setViewport=function(T,D,$,V){T.isVector4?zt.set(T.x,T.y,T.z,T.w):zt.set(T,D,$,V),ft.viewport(lt.copy(zt).multiplyScalar(on()).round())},this.getScissor=function(T){return T.copy(be)},this.setScissor=function(T,D,$,V){T.isVector4?be.set(T.x,T.y,T.z,T.w):be.set(T,D,$,V),ft.scissor(ct.copy(be).multiplyScalar(on()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(T){ft.setScissorTest(Ne=T)},this.setOpaqueSort=function(T){Ot=T},this.setTransparentSort=function(T){De=T},this.getClearColor=function(T){return T.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(T=!0,D=!0,$=!0){let V=0;if(T){let W=!1;if(J!==null){let mt=J.texture.format;W=g.has(mt)}if(W){let mt=J.texture.type,At=m.has(mt),gt=Tt.getClearColor(),wt=Tt.getClearAlpha(),Ut=gt.r,qt=gt.g,fe=gt.b;At?(v[0]=Ut,v[1]=qt,v[2]=fe,v[3]=wt,U.clearBufferuiv(U.COLOR,0,v)):(b[0]=Ut,b[1]=qt,b[2]=fe,b[3]=wt,U.clearBufferiv(U.COLOR,0,b))}else V|=U.COLOR_BUFFER_BIT}D&&(V|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),F=T},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),C!==null&&C.dispose(),Tt.dispose(),pt.dispose(),et.dispose(),Kt.dispose(),Ht.dispose(),R.dispose(),st.dispose(),G.dispose(),yt.dispose(),_t.dispose(),nt.dispose(),at.dispose(),at.removeEventListener("sessionstart",Yu),at.removeEventListener("sessionend",$u),qs.stop()};function ie(T){T.preventDefault(),ya("WebGLRenderer: Context Lost."),P=!0}function Lt(){ya("WebGLRenderer: Context Restored."),P=!1;let T=Je.autoReset,D=dt.enabled,$=dt.autoUpdate,V=dt.needsUpdate,W=dt.type;Gt(),Je.autoReset=T,dt.enabled=D,dt.autoUpdate=$,dt.needsUpdate=V,dt.type=W}function bt(T){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function se(T){let D=T.target;D.removeEventListener("dispose",se),Ye(D)}function Ye(T){gn(T),Ht.remove(T)}function gn(T){let D=Ht.get(T).programs;D!==void 0&&(D.forEach(function($){nt.releaseProgram($)}),(T.isShaderMaterial||T.isNodeMaterial)&&nt.releaseShaderCache(T))}this.renderBufferDirect=function(T,D,$,V,W,mt){D===null&&(D=qi);let At=W.isMesh&&W.matrixWorld.determinantAffine()<0,gt=j0(T,D,$,V,W);ft.setMaterial(V,At);let wt=$.index,Ut=1;if(V.wireframe===!0){if(wt=G.getWireframeAttribute($),wt===void 0)return;Ut=2}let qt=$.drawRange,fe=$.attributes.position,kt=qt.start*Ut,ce=(qt.start+qt.count)*Ut;mt!==null&&(kt=Math.max(kt,mt.start*Ut),ce=Math.min(ce,(mt.start+mt.count)*Ut)),wt!==null?(kt=Math.max(kt,0),ce=Math.min(ce,wt.count)):fe!=null&&(kt=Math.max(kt,0),ce=Math.min(ce,fe.count));let Ge=ce-kt;if(Ge<0||Ge===1/0)return;yt.setup(W,V,gt,$,wt);let Re,Ee=tt;if(wt!==null&&(Re=E.get(wt),Ee=rt,Ee.setIndex(Re)),W.isMesh)V.wireframe===!0?(ft.setLineWidth(V.wireframeLinewidth*on()),Ee.setMode(U.LINES)):Ee.setMode(U.TRIANGLES);else if(W.isLine){let xi=V.linewidth;xi===void 0&&(xi=1),ft.setLineWidth(xi*on()),W.isLineSegments?Ee.setMode(U.LINES):W.isLineLoop?Ee.setMode(U.LINE_LOOP):Ee.setMode(U.LINE_STRIP)}else W.isPoints?Ee.setMode(U.POINTS):W.isSprite&&Ee.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(Fe.get("WEBGL_multi_draw"))Ee.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let xi=W._multiDrawStarts,Rt=W._multiDrawCounts,Ci=W._multiDrawCount,ve=wt?E.get(wt).bytesPerElement:1,Xs=Ht.get(V).currentProgram.getUniforms();for(let yi=0;yi<Ci;yi++)Xs.setValue(U,"_gl_DrawID",yi),Ee.render(xi[yi]/ve,Rt[yi])}else if(W.isInstancedMesh)Ee.renderInstances(kt,Ge,W.count);else if($.isInstancedBufferGeometry){let xi=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Rt=Math.min($.instanceCount,xi);Ee.renderInstances(kt,Ge,Rt)}else Ee.render(kt,Ge)};function Xu(T,D,$,V){F!==null&&T.isNodeMaterial&&F.setObject(V,T),He===!0&&it.setState(T,$,!1),T.transparent===!0&&T.side===Ze&&T.forceSinglePass===!1?(T.side=ni,T.needsUpdate=!0,ia(T,D,V),T.side=$n,T.needsUpdate=!0,ia(T,D,V),T.side=Ze):ia(T,D,V)}this.compile=function(T,D,$=null){$===null&&($=T),F!==null&&F.renderStart(T,D,$),w=et.get($),w.init(D),S.push(w),$.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),T!==$&&T.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),rn=this.localClippingEnabled,He=it.init(this.clippingPlanes,rn),He===!0&&it.setGlobalState(this.clippingPlanes,D),F!==null&&dt.render(w.state.shadowsArray,$,D);let V=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let mt=W.material;if(mt)if(Array.isArray(mt))for(let At=0;At<mt.length;At++){let gt=mt[At];Xu(gt,$,D,W),V.add(gt)}else Xu(mt,$,D,W),V.add(mt)}),w=S.pop(),F!==null&&F.renderEnd(),V},this.compileAsync=function(T,D,$=null){let V=this.compile(T,D,$);return new Promise(W=>{function mt(){if(V.forEach(function(At){let wt=Ht.get(At).currentProgram;(wt===void 0||wt.isReady())&&V.delete(At)}),V.size===0){W(T);return}setTimeout(mt,10)}Fe.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Jc=null;function K0(T){Jc&&Jc(T)}function Yu(){qs.stop()}function $u(){qs.start()}let qs=new r0;qs.setAnimationLoop(K0),typeof self<"u"&&qs.setContext(self),this.setAnimationLoop=function(T){Jc=T,at.setAnimationLoop(T),T===null?qs.stop():qs.start()},at.addEventListener("sessionstart",Yu),at.addEventListener("sessionend",$u),this.render=function(T,D){if(D!==void 0&&D.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;F!==null&&F.renderStart(T,D);let $=at.enabled===!0&&at.isPresenting===!0,V=C!==null&&(J===null||$)&&C.begin(A,J);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(D),D=at.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,D,J),w=et.get(T,S.length),w.init(D),w.state.textureUnits=Kt.getTextureUnits(),S.push(w),Ue.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?ci.setFromArrayCamera(D):de.setFromProjectionMatrix(Ue,dn,D.reversedDepth),rn=this.localClippingEnabled,He=it.init(this.clippingPlanes,rn),M=pt.get(T,y.length),M.init(),y.push(M),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let At=A.xr.getDepthSensingMesh();At!==null&&jc(At,D,-1/0,A.sortObjects)}jc(T,D,0,A.sortObjects),M.finish(),F!==null&&F.updateLights(w.state.lightsArray),A.sortObjects===!0&&M.sort(Ot,De),an=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,an&&Tt.addToRenderList(M,T),this.info.autoReset===!0&&this.info.reset(),He===!0&&it.beginShadows();let W=w.state.shadowsArray;if(dt.render(W,T,D),He===!0&&it.endShadows(),(V&&C.hasRenderPass())===!1){let At=M.opaque,gt=M.transmissive;if(w.setupLights(),D.isArrayCamera){let wt=D.cameras;if(gt.length>0)for(let Ut=0,qt=wt.length;Ut<qt;Ut++){let fe=wt[Ut];Ku(At,gt,T,fe)}an&&Tt.render(T);for(let Ut=0,qt=wt.length;Ut<qt;Ut++){let fe=wt[Ut];Zu(M,T,fe,fe.viewport)}}else gt.length>0&&Ku(At,gt,T,D),an&&Tt.render(T),Zu(M,T,D)}J!==null&&O===0&&(Kt.updateMultisampleRenderTarget(J),Kt.updateRenderTargetMipmap(J)),V&&C.end(A),T.isScene===!0&&T.onAfterRender(A,T,D),yt.resetDefaultState(),X=-1,Z=null,S.pop(),S.length>0?(w=S[S.length-1],Kt.setTextureUnits(w.state.textureUnits),He===!0&&it.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?M=y[y.length-1]:M=null,F!==null&&F.renderEnd()};function jc(T,D,$,V){if(T.visible===!1)return;if(T.layers.test(D.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(D);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let At=D.isArrayCamera?ci:de;if(!T.frustumCulled||T.intersectsFrustum(At)){V&&hi.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ue);let gt=st.update(T),wt=T.material;wt.visible&&M.push(T,gt,wt,$,hi.z,null,D)}}else if(T.isMesh||T.isLine||T.isPoints){let At=D.isArrayCamera?ci:de;if(!T.frustumCulled||T.intersectsFrustum(At)){let gt=st.update(T),wt=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),hi.copy(T.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),hi.copy(gt.boundingSphere.center)),hi.applyMatrix4(T.matrixWorld).applyMatrix4(Ue)),Array.isArray(wt)){let Ut=gt.groups;for(let qt=0,fe=Ut.length;qt<fe;qt++){let kt=Ut[qt],ce=wt[kt.materialIndex];ce&&ce.visible&&M.push(T,gt,ce,$,hi.z,kt,D)}}else wt.visible&&M.push(T,gt,wt,$,hi.z,null,D)}}}let mt=T.children;for(let At=0,gt=mt.length;At<gt;At++)jc(mt[At],D,$,V)}function Zu(T,D,$,V){let{opaque:W,transmissive:mt,transparent:At}=T;w.setupLightsView($),He===!0&&it.setGlobalState(A.clippingPlanes,$),V&&ft.viewport(lt.copy(V)),W.length>0&&io(W,D,$),mt.length>0&&io(mt,D,$),At.length>0&&io(At,D,$),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Ku(T,D,$,V){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let kt=Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new ti(1,1,{generateMipmaps:!0,type:kt?Ti:zi,minFilter:Ei,samples:Math.max(4,Oe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let mt=w.state.transmissionRenderTarget[V.id],At=V.viewport||lt;mt.setSize(At.z*A.transmissionResolutionScale,At.w*A.transmissionResolutionScale);let gt=A.getRenderTarget(),wt=A.getActiveCubeFace(),Ut=A.getActiveMipmapLevel();A.setRenderTarget(mt),A.getClearColor(K),xt=A.getClearAlpha(),xt<1&&A.setClearColor(16777215,.5),A.clear(),an&&Tt.render($);let qt=A.toneMapping;A.toneMapping=Bi;let fe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),He===!0&&it.setGlobalState(A.clippingPlanes,V),io(T,$,V),Kt.updateMultisampleRenderTarget(mt),Kt.updateRenderTargetMipmap(mt),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let ce=0,Ge=D.length;ce<Ge;ce++){let Re=D[ce],{object:Ee,geometry:xi,material:Rt,group:Ci}=Re;if(Rt.side===Ze&&Ee.layers.test(V.layers)){let ve=Rt.side;Rt.side=ni,Rt.needsUpdate=!0,Ju(Ee,$,V,xi,Rt,Ci),Rt.side=ve,Rt.needsUpdate=!0,kt=!0}}kt===!0&&(Kt.updateMultisampleRenderTarget(mt),Kt.updateRenderTargetMipmap(mt))}A.setRenderTarget(gt,wt,Ut),A.setClearColor(K,xt),fe!==void 0&&(V.viewport=fe),A.toneMapping=qt}function io(T,D,$){let V=D.isScene===!0?D.overrideMaterial:null;for(let W=0,mt=T.length;W<mt;W++){let At=T[W],{object:gt,geometry:wt,group:Ut}=At,qt=At.material;qt.allowOverride===!0&&V!==null&&(qt=V),gt.layers.test($.layers)&&Ju(gt,D,$,wt,qt,Ut)}}function Ju(T,D,$,V,W,mt){F!==null&&W.isNodeMaterial&&F.setObject(T,W),T.onBeforeRender(A,D,$,V,W,mt),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(A,D,$,V,T,mt),W.transparent===!0&&W.side===Ze&&W.forceSinglePass===!1?(W.side=ni,W.needsUpdate=!0,A.renderBufferDirect($,D,V,W,T,mt),W.side=$n,W.needsUpdate=!0,A.renderBufferDirect($,D,V,W,T,mt),W.side=Ze):A.renderBufferDirect($,D,V,W,T,mt),T.onAfterRender(A,D,$,V,W,mt)}function ju(T){let D=0;for(let $ of T)$.texture!==null&&D++;return D}function ia(T,D,$){D.isScene!==!0&&(D=qi);let V=Ht.get(T),W=w.state.lights,mt=w.state.shadowsArray,At=W.state.version,gt=nt.getParameters(T,W.state,mt,D,$,w.state.lightProbeGridArray),wt=nt.getProgramCacheKey(gt),Ut=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?D.environment:null,V.fog=D.fog;let qt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=R.get(T.envMap||V.environment,qt),V.envMapRotation=V.environment!==null&&T.envMap===null?D.environmentRotation:T.envMapRotation,Ut===void 0&&(T.addEventListener("dispose",se),Ut=new Map,V.programs=Ut,V.programVariants=new Map);let fe=Ut.get(wt);if(fe!==void 0){if(V.currentProgram===fe&&V.lightsStateVersion===At)return td(T,gt),fe}else gt.uniforms=nt.getUniforms(T),F!==null&&T.isNodeMaterial&&F.build(T,$,gt),T.onBeforeCompile(gt,A),fe=nt.acquireProgram(gt,wt),Ut.set(wt,fe),V.uniforms=gt.uniforms;let kt=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(kt.clippingPlanes=it.uniform),td(T,gt),V.needsLights=tp(T),V.lightsStateVersion=At,V.needsLights&&(kt.ambientLightColor.value=W.state.ambient,kt.sunLights.value=W.state.sun,kt.sunLightShadows.value=W.state.sunShadow,kt.directionalLights.value=W.state.directional,kt.directionalLightShadows.value=W.state.directionalShadow,kt.spotLights.value=W.state.spot,kt.spotLightShadows.value=W.state.spotShadow,kt.rectAreaLights.value=W.state.rectArea,kt.ltc_1.value=W.state.rectAreaLTC1,kt.ltc_2.value=W.state.rectAreaLTC2,kt.pointLights.value=W.state.point,kt.pointLightShadows.value=W.state.pointShadow,kt.hemisphereLights.value=W.state.hemi,kt.sunShadowMatrix.value=W.state.sunShadowMatrix,kt.sunShadowCascade.value=W.state.sunShadowCascade,kt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,kt.spotLightMatrix.value=W.state.spotLightMatrix,kt.spotLightMap.value=W.state.spotLightMap,kt.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=ju(w.state.lightProbeGridArray),V.currentProgram=fe,V.uniformsList=null,fe}function J0(T,D,$,V,W){let mt=Ht.get(T),At=mt.currentProgram.id+","+V+","+W,gt=mt.programVariants.get(At);return gt===void 0?(gt=ia(T,D,$),mt.programVariants.set(At,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=V,mt.toneMapping=W),gt}function Qu(T){if(T.uniformsList===null){let D=T.currentProgram.getUniforms();T.uniformsList=qr.seqWithValue(D.seq,T.uniforms)}return T.uniformsList}function td(T,D){let $=Ht.get(T);$.outputColorSpace=D.outputColorSpace,$.batching=D.batching,$.batchingColor=D.batchingColor,$.instancing=D.instancing,$.instancingColor=D.instancingColor,$.instancingMorph=D.instancingMorph,$.skinning=D.skinning,$.morphTargets=D.morphTargets,$.morphNormals=D.morphNormals,$.morphColors=D.morphColors,$.morphTargetsCount=D.morphTargetsCount,$.numClippingPlanes=D.numClippingPlanes,$.numIntersection=D.numClipIntersection,$.vertexAlphas=D.vertexAlphas,$.vertexTangents=D.vertexTangents,$.toneMapping=D.toneMapping}function j0(T,D,$,V,W){D.isScene!==!0&&(D=qi),Kt.resetTextureUnits();let mt=D.fog,At=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?D.environment:null,gt=J===null?A.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:pe.workingColorSpace,wt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ut=R.get(V.envMap||At,wt),qt=V.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,fe=!!$.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),kt=!!$.morphAttributes.position,ce=!!$.morphAttributes.normal,Ge=!!$.morphAttributes.color,Re=Bi;V.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Re=A.toneMapping);let Ee=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,xi=Ee!==void 0?Ee.length:0,Rt=Ht.get(V),Ci=w.state.lights;if(He===!0&&(rn===!0||T!==Z)){let Ce=T===Z&&V.id===X;it.setState(V,T,Ce)}let ve=!1,Xs=!1;V.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==Ci.state.version||W.isBatchedMesh&&Rt.batching===!1||!W.isBatchedMesh&&Rt.batching===!0||W.isBatchedMesh&&Rt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Rt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Rt.instancing===!1||!W.isInstancedMesh&&Rt.instancing===!0||W.isSkinnedMesh&&Rt.skinning===!1||!W.isSkinnedMesh&&Rt.skinning===!0||W.isInstancedMesh&&Rt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Rt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Rt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Rt.instancingMorph===!1&&W.morphTexture!==null||Rt.envMap!==Ut||V.fog===!0&&Rt.fog!==mt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==it.numPlanes||Rt.numIntersection!==it.numIntersection)||Rt.vertexAlphas!==qt||Rt.vertexTangents!==fe||Rt.morphTargets!==kt||Rt.morphNormals!==ce||Rt.morphColors!==Ge||Rt.morphTargetsCount!==xi||Rt.numLightProbeGrids!==ju(w.state.lightProbeGridArray)?ve=!0:(Rt.outputColorSpace!==gt||Rt.toneMapping!==Re)&&(Xs=!0):(ve=!0,Rt.__version=V.version);let yi=Rt.currentProgram;(ve===!0||Xs===!0)&&(yi=Xs===!0?J0(V,D,W,gt,Re):ia(V,D,W),F&&V.isNodeMaterial&&F.onUpdateProgram(V,yi,Rt));let no=!1,gs=!1,Ys=!1,ye=yi.getUniforms(),oi=Rt.uniforms;if(ft.useProgram(yi.program)&&(no=!0,gs=!0,Ys=!0),V.id!==X&&(X=V.id,gs=!0),no||Z!==T){ft.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ye.setValue(U,"projectionMatrix",T.projectionMatrix),ye.setValue(U,"viewMatrix",T.matrixWorldInverse);let je=ye.map.cameraPosition;je!==void 0&&je.setValue(U,mn.setFromMatrixPosition(T.matrixWorld)),Oe.logarithmicDepthBuffer&&ye.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ye.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),Z!==T&&(Z=T,gs=!0,Ys=!0)}if(Rt.needsLights&&(Ci.state.sunShadowMap.length>0&&ye.setValue(U,"sunShadowMap",Ci.state.sunShadowMap,Kt),Ci.state.directionalShadowMap.length>0&&ye.setValue(U,"directionalShadowMap",Ci.state.directionalShadowMap,Kt),Ci.state.spotShadowMap.length>0&&ye.setValue(U,"spotShadowMap",Ci.state.spotShadowMap,Kt),Ci.state.pointShadowMap.length>0&&ye.setValue(U,"pointShadowMap",Ci.state.pointShadowMap,Kt)),W.isSkinnedMesh){ye.setOptional(U,W,"bindMatrix"),ye.setOptional(U,W,"bindMatrixInverse");let Ce=W.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),ye.setValue(U,"boneTexture",Ce.boneTexture,Kt))}W.isBatchedMesh&&(ye.setOptional(U,W,"batchingTexture"),ye.setValue(U,"batchingTexture",W._matricesTexture,Kt),ye.setOptional(U,W,"batchingIdTexture"),ye.setValue(U,"batchingIdTexture",W._indirectTexture,Kt),ye.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&ye.setValue(U,"batchingColorTexture",W._colorsTexture,Kt));let xn=$.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&k.update(W,$,yi),(gs||Rt.receiveShadow!==W.receiveShadow)&&(Rt.receiveShadow=W.receiveShadow,ye.setValue(U,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&D.environment!==null&&(oi.envMapIntensity.value=D.environmentIntensity),oi.dfgLUT!==void 0&&(oi.dfgLUT.value=Ry()),gs){if(ye.setValue(U,"toneMappingExposure",A.toneMappingExposure),Rt.needsLights&&Q0(oi,Ys),mt&&V.fog===!0&&ut.refreshFogUniforms(oi,mt),ut.refreshMaterialUniforms(oi,V,ht,Mt,w.state.transmissionRenderTarget[T.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Ce=_,je=0;for(let Fn of w.state.lightProbeGridArray)Fn.texture!==null&&(Ce.textures[je]=Fn.texture,Ce.min[je]=Fn.boundingBox.min,Ce.max[je]=Fn.boundingBox.max,Ce.resolution[je]=Fn.resolution,Ce.intensity[je]=Fn.intensity,je++);for(let Fn in Ce)Ce[Fn].length=je;oi.probesSH.value=Ce.textures,oi.probesMin.value=Ce.min,oi.probesMax.value=Ce.max,oi.probesResolution.value=Ce.resolution,oi.probesIntensity.value=Ce.intensity}qr.upload(U,Qu(Rt),oi,Kt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(qr.upload(U,Qu(Rt),oi,Kt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ye.setValue(U,"center",W.center),ye.setValue(U,"modelViewMatrix",W.modelViewMatrix),ye.setValue(U,"normalMatrix",W.normalMatrix),ye.setValue(U,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Ce=V.uniformsGroups;for(let je=0,Fn=Ce.length;je<Fn;je++){let id=Ce[je];_t.update(id,yi),_t.bind(id,yi)}}return yi}function Q0(T,D){T.ambientLightColor.needsUpdate=D,T.sunLights.needsUpdate=D,T.sunLightShadows.needsUpdate=D,T.directionalLights.needsUpdate=D,T.directionalLightShadows.needsUpdate=D,T.pointLights.needsUpdate=D,T.pointLightShadows.needsUpdate=D,T.spotLights.needsUpdate=D,T.spotLightShadows.needsUpdate=D,T.rectAreaLights.needsUpdate=D,T.hemisphereLights.needsUpdate=D}function tp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(T,D,$){let V=Ht.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ht.get(T.texture).__webglTexture=D,Ht.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:$,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,D){let $=Ht.get(T);$.__webglFramebuffer=D,$.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(T,D=0,$=0){J=T,q=D,O=$;let V=null,W=!1,mt=!1;if(T){let gt=Ht.get(T);if(gt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(U.FRAMEBUFFER,gt.__webglFramebuffer),lt.copy(T.viewport),ct.copy(T.scissor),Dt=T.scissorTest,ft.viewport(lt),ft.scissor(ct),ft.setScissorTest(Dt),X=-1;return}else if(gt.__webglFramebuffer===void 0)Kt.setupRenderTarget(T);else if(gt.__hasExternalTextures)Kt.rebindTextures(T,Ht.get(T.texture).__webglTexture,Ht.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let qt=T.depthTexture;if(gt.__boundDepthTexture!==qt){if(qt!==null&&Ht.has(qt)&&(T.width!==qt.image.width||T.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(T)}}let wt=T.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(mt=!0);let Ut=Ht.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ut[D])?V=Ut[D][$]:V=Ut[D],W=!0):T.samples>0&&Kt.useMultisampledRTT(T)===!1?V=Ht.get(T).__webglMultisampledFramebuffer:Array.isArray(Ut)?V=Ut[$]:V=Ut,lt.copy(T.viewport),ct.copy(T.scissor),Dt=T.scissorTest}else lt.copy(zt).multiplyScalar(ht).round(),ct.copy(be).multiplyScalar(ht).round(),Dt=Ne;if($!==0&&(V=L),ft.bindFramebuffer(U.FRAMEBUFFER,V)&&ft.drawBuffers(T,V),ft.viewport(lt),ft.scissor(ct),ft.setScissorTest(Dt),W){let gt=Ht.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,gt.__webglTexture,$)}else if(mt){let gt=D;for(let wt=0;wt<T.textures.length;wt++){let Ut=Ht.get(T.textures[wt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+wt,Ut.__webglTexture,$,gt)}}else if(T!==null&&$!==0){let gt=Ht.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,gt.__webglTexture,$)}X=-1};function ed(T){let D=Ht.get(T);return(D.__readFormat!==T.format||D.__readType!==T.type)&&(D.__readFormat=T.format,D.__readType=T.type,D.__formatReadable=Oe.textureFormatReadable(T.format),D.__typeReadable=Oe.textureTypeReadable(T.type)),D}this.readRenderTargetPixels=function(T,D,$,V,W,mt,At,gt=0){if(!(T&&T.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Ht.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(wt=wt[At]),Array.isArray(wt)&&(wt=wt[0]),wt){let Ut=ft.getBoundFramebuffer(U.READ_FRAMEBUFFER);ft.bindFramebuffer(U.READ_FRAMEBUFFER,wt);try{let qt=T.textures[gt],fe=qt.format,kt=qt.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+gt);let ce=ed(qt);if(ce.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=T.width-V&&$>=0&&$<=T.height-W&&U.readPixels(D,$,V,W,ot.convert(fe),ot.convert(kt),mt)}finally{ft.bindFramebuffer(U.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(T,D,$,V,W,mt,At,gt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Ht.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(wt=wt[At]),Array.isArray(wt)&&(wt=wt[0]),wt)if(D>=0&&D<=T.width-V&&$>=0&&$<=T.height-W){let Ut=ft.getBoundFramebuffer(U.READ_FRAMEBUFFER);ft.bindFramebuffer(U.READ_FRAMEBUFFER,wt);let qt=T.textures[gt],fe=qt.format,kt=qt.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+gt);let ce=ed(qt);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ge),U.bufferData(U.PIXEL_PACK_BUFFER,mt.byteLength,U.STREAM_READ),U.readPixels(D,$,V,W,ot.convert(fe),ot.convert(kt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(U.READ_FRAMEBUFFER,Ut);let Re=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await kf(U,Re,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ge),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,mt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ge),U.deleteSync(Re),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,D=null,$=0){let V=Math.pow(2,-$),W=Math.floor(T.image.width*V),mt=Math.floor(T.image.height*V),At=D!==null?D.x:0,gt=D!==null?D.y:0;Kt.setTexture2D(T,0),ft.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,$,0,0,At,gt,W,mt),ft.unbindTexture()},this.copyTextureToTexture=function(T,D,$=null,V=null,W=0,mt=0){let At,gt,wt,Ut,qt,fe,kt,ce,Ge,Re=T.isCompressedTexture?T.mipmaps[mt]:T.image;if($!==null)At=$.max.x-$.min.x,gt=$.max.y-$.min.y,wt=$.isBox3?$.max.z-$.min.z:1,Ut=$.min.x,qt=$.min.y,fe=$.isBox3?$.min.z:0;else{let ye=Math.pow(2,-W);At=Math.floor(T.width*ye),gt=Math.floor(T.height*ye),T.isDataArrayTexture?wt=Re.depth:T.isData3DTexture?wt=Math.floor(Re.depth*ye):wt=1,Ut=0,qt=0,fe=0}V!==null?(kt=V.x,ce=V.y,Ge=V.z):(kt=0,ce=0,Ge=0);let Ee=ot.convert(D.format),xi=ot.convert(D.type),Rt;D.isData3DTexture?(Kt.setTexture3D(D,0),Rt=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Kt.setTexture2DArray(D,0),Rt=U.TEXTURE_2D_ARRAY):(Kt.setTexture2D(D,0),Rt=U.TEXTURE_2D),ft.activeTexture(U.TEXTURE0),ft.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),ft.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ft.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let Ci=ft.getParameter(U.UNPACK_ROW_LENGTH),ve=ft.getParameter(U.UNPACK_IMAGE_HEIGHT),Xs=ft.getParameter(U.UNPACK_SKIP_PIXELS),yi=ft.getParameter(U.UNPACK_SKIP_ROWS),no=ft.getParameter(U.UNPACK_SKIP_IMAGES);ft.pixelStorei(U.UNPACK_ROW_LENGTH,Re.width),ft.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Re.height),ft.pixelStorei(U.UNPACK_SKIP_PIXELS,Ut),ft.pixelStorei(U.UNPACK_SKIP_ROWS,qt),ft.pixelStorei(U.UNPACK_SKIP_IMAGES,fe);let gs=T.isDataArrayTexture||T.isData3DTexture,Ys=D.isDataArrayTexture||D.isData3DTexture;if(T.isDepthTexture){let ye=Ht.get(T),oi=Ht.get(D),xn=Ht.get(ye.__renderTarget),Ce=Ht.get(oi.__renderTarget);ft.bindFramebuffer(U.READ_FRAMEBUFFER,xn.__webglFramebuffer),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let je=0;je<wt;je++)gs&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ht.get(T).__webglTexture,W,fe+je),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ht.get(D).__webglTexture,mt,Ge+je)),U.blitFramebuffer(Ut,qt,Ut+At,qt+gt,kt,ce,kt+At,ce+gt,U.DEPTH_BUFFER_BIT,U.NEAREST);ft.bindFramebuffer(U.READ_FRAMEBUFFER,null),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||Ht.has(T)){let ye=Ht.get(T),oi=Ht.get(D);ft.bindFramebuffer(U.READ_FRAMEBUFFER,z),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,Y);for(let xn=0;xn<wt;xn++)gs?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ye.__webglTexture,W,fe+xn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ye.__webglTexture,W),Ys?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,oi.__webglTexture,mt,Ge+xn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,oi.__webglTexture,mt),W!==0?U.blitFramebuffer(Ut,qt,Ut+At,qt+gt,kt,ce,kt+At,ce+gt,U.COLOR_BUFFER_BIT,U.NEAREST):Ys?U.copyTexSubImage3D(Rt,mt,kt,ce,Ge+xn,Ut,qt,At,gt):U.copyTexSubImage2D(Rt,mt,kt,ce,Ut,qt,At,gt);ft.bindFramebuffer(U.READ_FRAMEBUFFER,null),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ys?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(Rt,mt,kt,ce,Ge,At,gt,wt,Ee,xi,Re.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Rt,mt,kt,ce,Ge,Re.width,Re.height,wt,Ee,Re.data):U.texSubImage3D(Rt,mt,kt,ce,Ge,At,gt,wt,Ee,xi,Re):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,mt,kt,ce,At,gt,Ee,xi,Re.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,mt,kt,ce,Re.width,Re.height,Ee,Re.data):U.texSubImage2D(U.TEXTURE_2D,mt,kt,ce,At,gt,Ee,xi,Re);ft.pixelStorei(U.UNPACK_ROW_LENGTH,Ci),ft.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ve),ft.pixelStorei(U.UNPACK_SKIP_PIXELS,Xs),ft.pixelStorei(U.UNPACK_SKIP_ROWS,yi),ft.pixelStorei(U.UNPACK_SKIP_IMAGES,no),mt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(Rt),ft.unbindTexture()},this.initRenderTarget=function(T){Ht.get(T).__webglFramebuffer===void 0&&Kt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Kt.setTextureCube(T,0):T.isData3DTexture?Kt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Kt.setTexture2DArray(T,0):Kt.setTexture2D(T,0),ft.unbindTexture()},this.resetState=function(){q=0,O=0,J=null,ft.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var Q={ink:"#09080a",gold:"#e8c36c",goldL:"#fff1cb",goldD:"#8d6524",text:"#f5ecdc",dim:"#aea38f",faint:"rgba(245,236,220,.14)",blue:"#58aaff",red:"#ff6350",green:"#83e394",line:"rgba(232,195,108,.36)",glass:"rgba(12,10,13,.76)",deep:"rgba(8,7,9,.9)"},Cy={ui:"Sora",num:'"Barlow Condensed"',cap:"Cinzel"},g0=Math.PI*2,Be=(r,t=0,e=1)=>r<t?t:r>e?e:r,Py={gear:"M10.3 2h3.4l.6 2.6 1.9.8 2.3-1.4 2.4 2.4-1.4 2.3.8 1.9 2.7.6v3.4l-2.7.6-.8 1.9 1.4 2.3-2.4 2.4-2.3-1.4-1.9.8-.6 2.8h-3.4l-.6-2.8-1.9-.8-2.3 1.4-2.4-2.4 1.4-2.3-.8-1.9L1 14.6v-3.4l2.7-.6.8-1.9-1.4-2.3 2.4-2.4 2.3 1.4 1.9-.8zM12 8.4a3.6 3.6 0 100 7.2 3.6 3.6 0 000-7.2z",board:"M4 3h16v18H4zM6.4 5.4v3h11.2v-3zM6.4 10.6v2h7v-2zM6.4 14.6v2h9.4v-2z",bag:"M7 8V6.6a5 5 0 0110 0V8h3.4L22 21H2L3.6 8zm2.4 0h5.2V6.6a2.6 2.6 0 00-5.2 0z",back:"M14.8 3.6L6.4 12l8.4 8.4 2-2L10.4 12l6.4-6.4z",x:"M5.6 3.4L12 9.8l6.4-6.4 2.2 2.2L14.2 12l6.4 6.4-2.2 2.2L12 14.2l-6.4 6.4-2.2-2.2L9.8 12 3.4 5.6z",plus:"M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z",check:"M9.4 18.8L3 12.4l2.4-2.4 4 4L18.6 4.8 21 7.2z",lock:"M6 10V8a6 6 0 0112 0v2h1.6v11H4.4V10zm2.8 0h6.4V8a3.2 3.2 0 00-6.4 0z",sword:"M20.6 2.4l-1 5.2-9 9 1.6 1.6-1.6 1.6-2.4-2.4-3.4 3.6-1.8-1.8 3.6-3.4-2.4-2.4 1.6-1.6L7.4 13.4l9-9z",horn:"M3 9l12-5v13L3 13zM4 14.6l3.6 1.3V21H5.4zM17 7.4a5 5 0 010 6.4z",home:"M12 2.6L22 11h-2.8v10h-5v-6.4H9.8V21h-5V11H2z",creep:"M12 3a7 7 0 017 7v4l-2 2v4H7v-4l-2-2v-4a7 7 0 017-7zM8 10v3h2.8v-3zm5.2 0v3H16v-3z",tower:"M6 2h3v2h1.6V2h2.8v2H15V2h3v6l-1.6 1.6V18H18v3.6H6V18h1.6V9.6L6 8zm4.6 9.4V16h2.8v-4.6a1.4 1.4 0 00-2.8 0z",flash:"M13.6 1.8L4.4 13.4h6L9 22.2 19.6 9.6h-6.4z",user:"M12 2.6a4.8 4.8 0 110 9.6 4.8 4.8 0 010-9.6zM2.8 21.4c.4-5 4-7.6 9.2-7.6s8.8 2.6 9.2 7.6z",users:"M8.4 4a4 4 0 110 8 4 4 0 010-8zM.8 20c.3-4.400 3.200-6.600 7.600-6.600s7.300 2.200 7.600 6.600zM16.600 5a3.400 3.400 0 11-.6 6.700 6 6 0 000-6.600zM17.400 13.500c3.400.3 5.500 2.400 5.800 6.500h-5c-.1-2.600-.9-4.700-2.400-6.200z",sound:"M3 8.600h4L12.400 4v16L7 15.400H3zM15 8a5.400 5.400 0 010 8zM17.400 4.600a9 9 0 010 14.800l-1.200-1.800a7 7 0 000-11.200z",star:"M12 1.800l3 6.700 7.300.8-5.400 4.900 1.500 7.200L12 17.700l-6.400 3.700 1.500-7.200L1.700 9.300 9 8.500z",skull:"M12 2c5.200 0 8.600 3.400 8.600 8.200 0 2.900-1.200 5-3.200 6.400V21h-3v-2h-1v2h-2.800v-2h-1v2h-3v-4.400c-2-1.400-3.200-3.500-3.200-6.400C3.400 5.400 6.800 2 12 2zM8.400 9a2.200 2.200 0 100 4.400 2.200 2.200 0 000-4.400zm7.200 0a2.200 2.200 0 100 4.400 2.200 2.200 0 000-4.400z",coin:"M12 2a10 10 0 110 20 10 10 0 010-20zm0 3a7 7 0 100 14 7 7 0 000-14zm-1.400 2.600h2.800v8.800h-2.800z",heart:"M12 21S2.400 15 2.400 8.600A5.200 5.200 0 0112 6a5.200 5.200 0 019.600 2.600C21.600 15 12 21 12 21z",wifi:"M12 17.400a2.200 2.200 0 110 4.400 2.200 2.200 0 010-4.400zM4.600 13.600a10.600 10.600 0 0114.800 0l-2 2.200a7.600 7.600 0 00-10.800 0zM1 9.600a15.600 15.600 0 0122 0l-2 2.200a12.600 12.600 0 00-18 0z",turn:"M12 4V1l5 4-5 4V6.400a6 6 0 105.700 4.200l2.500-.8A8.600 8.600 0 1112 4z",book:"M3 3.600c3.400-.6 6.400 0 9 1.800 2.600-1.800 5.600-2.400 9-1.800v15.800c-3.400-.6-6.400 0-9 1.800-2.600-1.800-5.600-2.400-9-1.800zM5.400 6v11.200c2-.1 3.800.2 5.400 1V7.400C9.200 6.300 7.400 5.900 5.400 6z",shield:"M12 2l8.600 3v7c0 5-3.400 8.400-8.600 10-5.200-1.600-8.600-5-8.600-10V5z",crown:"M2.600 6.400l5 4L12 3.600l4.400 6.800 5-4L19.600 18H4.400zM4.600 19.400h14.800v2.200H4.600z",full:"M3 3h7v2.600H5.600V10H3zm11 0h7v7h-2.600V5.600H14zM3 14h2.600v4.400H10V21H3zm15.400 0H21v7h-7v-2.600h4.400z",globe:"M12 2a10 10 0 110 20 10 10 0 010-20zm-7.400 8.700a7.700 7.700 0 000 2.600h3a18 18 0 010-2.600zm5.400 0a16 16 0 000 2.600h4a16 16 0 000-2.600zm6.400 0a18 18 0 010 2.600h3a7.700 7.700 0 000-2.600zM12 4.600c-.7.700-1.300 1.900-1.700 3.700h3.400c-.4-1.800-1-3-1.700-3.700zm0 14.800c.7-.7 1.300-1.900 1.700-3.700h-3.400c.4 1.800 1 3 1.700 3.700z",copy:"M8 2h13v14h-4v-2.600h1.400V4.600h-7.800V6H8zM3 8h13v14H3zm2.600 2.600v8.800h7.800v-8.800z"},x0={},ky=r=>x0[r]||(x0[r]=new Path2D(Py[r])),vc=class{constructor(t){this.cv=t,this.g=t.getContext("2d"),this.z=[],this.zNew=[],this.an={},this.sc={},this.ptr=new Map,this.dirty=!0,this.pic={},this.grads=new Map,this.now=0,this.hover=null}size(t,e,i,n){this.touch=n;let s=n||e<520?400:Math.max(480,Math.min(620,e/1.45));this.k=e/s*i,this.css=e/s,this.w=t/this.css,this.h=s,this.dpr=i;let a=Math.round(t*i),o=Math.round(e*i);(this.cv.width!==a||this.cv.height!==o)&&(this.cv.width=a,this.cv.height=o),this.dirty=!0,this.g.setTransform(this.k,0,0,this.k,0,0)}begin(t=!0){let e=this.g;e.setTransform(this.k,0,0,this.k,0,0),e.globalAlpha=1,t&&e.clearRect(0,0,this.w,this.h),this.zNew=[],this.moving=!1}end(){this.z=this.zNew,this.dirty=this.moving}zone(t,e,i,n,s,a,o={}){let l={id:t,x:e,y:i,w:n,h:s,fn:a,...o};this.clip&&(l.clip=this.clip),this.zNew.push(l);let c=this.press;return c&&c.id===t&&c.in?1:0}find(t,e){for(let i=this.z.length-1;i>=0;i--){let n=this.z[i],s=n.pad||0;if(!(n.clip&&(t<n.clip[0]||e<n.clip[1]||t>n.clip[0]+n.clip[2]||e>n.clip[1]+n.clip[3]))&&t>=n.x-s&&e>=n.y-s&&t<=n.x+n.w+s&&e<=n.y+n.h+s)return n}return null}down(t,e,i){var l;let n=e/this.css,s=i/this.css,a=this.find(n,s);if(!a)return!1;let o=null;for(let c=this.z.length-1;c>=0;c--){let h=this.z[c];if(h.scroll&&n>=h.x&&s>=h.y&&n<=h.x+h.w&&s<=h.y+h.h){o=h;break}}return this.press={p:t,id:a.id,z:a,in:!0,x:n,y:s,x0:n,y0:s,s:o,sy:o&&((l=this.sc[o.scroll])==null?void 0:l.v)||0,t:this.now,drag:!1},a.drag&&a.fn(n,s,0),this.dirty=!0,!0}move(t,e,i){let n=this.press,s=e/this.css,a=i/this.css;if(!n||n.p!==t){let o=this.touch?null:this.find(s,a),l=o&&!o.scroll?o.id:null;return l!==this.hover&&(this.hover=l,this.dirty=!0),!!n}if(n.z.drag)return n.z.fn(s,a,1),this.dirty=!0,!0;if(n.s&&(n.drag||Math.abs(a-n.y0)>7)){n.drag=!0,n.in=!1;let o=this.sc[n.s.scroll];o.vel=n.y-a,o.v=Be(n.sy+n.y0-a,-20,o.max+20)}else{let o=n.z;n.in=s>o.x-14&&a>o.y-14&&s<o.x+o.w+14&&a<o.y+o.h+14}return n.x=s,n.y=a,this.dirty=!0,!0}up(t){var i;let e=this.press;return!e||e.p!==t?!1:(this.press=null,this.dirty=!0,e.z.drag?(e.z.fn(e.x,e.y,2),!0):(e.in&&!e.drag&&e.z.fn&&((i=this.tap)==null||i.call(this,e.z),e.z.fn(e.x,e.y)),!0))}wheel(t,e,i){let n=t/this.css,s=e/this.css;for(let a=this.z.length-1;a>=0;a--){let o=this.z[a];if(o.scroll&&n>=o.x&&s>=o.y&&n<=o.x+o.w&&s<=o.y+o.h){let l=this.sc[o.scroll];return l.to=Be((l.to??l.v)+i/this.css,0,l.max),this.dirty=!0,!0}}return!1}scroll(t,e,i,n,s,a,o){var u,p;let l=this.sc[t]||(this.sc[t]={v:0,vel:0});l.max=Math.max(0,a-s),(u=this.press)!=null&&u.drag&&((p=this.press.s)==null?void 0:p.scroll)===t||(l.to!=null?(l.v+=(l.to-l.v)*.25,Math.abs(l.to-l.v)<.3?(l.v=l.to,l.to=null):this.moving=!0):Math.abs(l.vel)>.2&&(l.v+=l.vel,l.vel*=.93,this.moving=!0),l.v<0&&(l.v*=.7,this.moving=l.v<-.3||this.moving),l.v>l.max&&(l.v+=(l.max-l.v)*.3,l.v-l.max>.3&&(this.moving=!0))),this.zNew.push({id:"sc"+t,x:e,y:i,w:n,h:s,fn:null,scroll:t});let h=this.g;h.save(),h.beginPath(),h.rect(e,i,n,s),h.clip();let f=this.clip;if(this.clip=[e,i,n,s],o(i-l.v),this.clip=f,h.restore(),l.max>1){let d=Math.max(20,s*s/a),x=Be(l.v/l.max);h.fillStyle="rgba(232,195,108,.35)",h.fillRect(e+n-2,i+(s-d)*x,1.6,d),l.v<l.max-2&&this.fadeEdge(e,i+s-18,n,18,1),l.v>2&&this.fadeEdge(e,i,n,14,0)}}fadeEdge(t,e,i,n,s){let a=this.g,o=a.createLinearGradient(0,e,0,e+n);o.addColorStop(s?0:1,"rgba(10,9,11,0)"),o.addColorStop(s?1:0,"rgba(10,9,11,.85)"),a.fillStyle=o,a.fillRect(t,e,i,n)}ease(t,e,i=14,n){let s=this.an,a=s[t];a==null&&(a=n??e);let o=1-Math.exp(-i*(this.dt||.016));return a+=(e-a)*o,Math.abs(e-a)<.002?a=e:this.moving=!0,s[t]=a,a}font(t,e="ui",i=600){this.g.font=`${i} ${t}px ${Cy[e]}, sans-serif`}text(t,e,i,n,s={}){let a=this.g,o=n;if(this.font(o,s.f,s.w??(s.f==="num"?700:s.f==="cap"?900:600)),a.textAlign=s.al||"left",a.textBaseline=s.bl||"middle","letterSpacing"in a&&(a.letterSpacing=(s.ls||0)+"px"),t=String(t),s.max){let l=a.measureText(t).width;if(l>s.max&&(o=Math.max(n*.72,n*s.max/l),this.font(o,s.f,s.w??(s.f==="num"?700:s.f==="cap"?900:600)),a.measureText(t).width>s.max+.5)){for(;t.length>1&&a.measureText(t+"\u2026").width>s.max;)t=t.slice(0,-1);t+="\u2026"}}return s.a!=null&&(a.globalAlpha=s.a),s.ol?(a.lineJoin="round",a.lineWidth=s.ol,a.strokeStyle=s.olc||"rgba(6,5,8,.9)",a.strokeText(t,e,i)):s.sh!==0&&(a.fillStyle="rgba(0,0,0,.55)",a.fillText(t,e,i+Math.max(.6,n*.06))),a.fillStyle=s.c==="gold"?this.gold(i-n*.45,n*.9):s.c||Q.text,a.fillText(t,e,i),s.a!=null&&(a.globalAlpha=1),s.ls&&(a.letterSpacing="0px"),a.measureText(t).width}width(t,e,i,n){return this.font(e,i,n??(i==="num"?700:600)),this.g.measureText(t).width}lines(t,e,i,n,s){this.font(i,n,s??400);let a=[];for(let o of String(t).split(`
`)){let l="";for(let c of o.split(" ")){let h=l?l+" "+c:c;this.g.measureText(h).width>e&&l?(a.push(l),l=c):l=h}a.push(l)}return a}wrap(t,e,i,n,s,a={}){let o=this.lines(t,n,s,a.f,a.w??400),l=a.lh||s*1.45;return a.dry||o.forEach((c,h)=>this.text(c,a.al==="center"?e+n/2:e,i+h*l+l/2,s,{w:400,c:Q.dim,sh:0,...a})),o.length*l}gold(t,e){let i=this.g,n=i.createLinearGradient(0,t,0,t+e);return n.addColorStop(0,"#fff3d0"),n.addColorStop(.45,"#edc970"),n.addColorStop(.56,"#c8943a"),n.addColorStop(1,"#f1d48a"),n}shape(t,e,i,n,s=7){let a=this.g;a.beginPath(),a.moveTo(t+s,e),a.lineTo(t+i,e),a.lineTo(t+i,e+n-s),a.lineTo(t+i-s,e+n),a.lineTo(t,e+n),a.lineTo(t,e+s),a.closePath()}panel(t,e,i,n,s={}){let a=this.g,o=s.cut??8;this.shape(t,e,i,n,o);let l=a.createLinearGradient(0,e,0,e+n);l.addColorStop(0,s.top||"rgba(27,23,28,.86)"),l.addColorStop(1,s.bot||"rgba(9,8,10,.9)"),a.fillStyle=s.fill||l,s.a!=null&&(a.globalAlpha=s.a),a.fill(),a.globalAlpha=1,s.line!==0&&(a.lineWidth=s.lw||.8,a.strokeStyle=s.line||Q.line,a.stroke(),s.trim!==0&&o>4&&(a.strokeStyle=Q.gold,a.lineWidth=1.3,a.beginPath(),a.moveTo(t,e+o+9),a.lineTo(t,e+o),a.lineTo(t+o,e),a.lineTo(t+o+9,e),a.moveTo(t+i,e+n-o-9),a.lineTo(t+i,e+n-o),a.lineTo(t+i-o,e+n),a.lineTo(t+i-o-9,e+n),a.stroke()))}rule(t,e,i,n=1){let s=this.g,a=s.createLinearGradient(t,0,t+i,0);a.addColorStop(0,"rgba(232,195,108,0)"),a.addColorStop(.5,`rgba(232,195,108,${.55*n})`),a.addColorStop(1,"rgba(232,195,108,0)"),s.fillStyle=a,s.fillRect(t,e,i,.8)}glyph(t,e,i,n,s=Q.text,a){let o=this.g;o.save(),o.translate(e-n/2,i-n/2),o.scale(n/24,n/24),a!=null&&(o.globalAlpha=a),o.fillStyle=s==="gold"?Q.gold:s,o.fill(ky(t),"evenodd"),o.restore()}btn(t,e,i,n,s,a,o,l={}){let c=this.zone(t,e,i,n,s,l.dis?null:o,{pad:l.pad??2,snd:l.snd}),h=this.ease("h"+t,this.hover===t&&!l.dis?1:0,16),f=this.ease("p"+t,c?1:0,30),u=this.g,p=l.kind==="gold",d=1-f*.035;u.save(),u.translate(e+n/2,i+s/2),u.scale(d,d);let x=-n/2,g=-s/2,m=l.cut??Math.min(9,s*.26);if(this.shape(x,g,n,s,m),p){let M=u.createLinearGradient(0,g,0,-g);l.dis?(M.addColorStop(0,"#4b4438"),M.addColorStop(1,"#2f2a24")):(M.addColorStop(0,"#ffe9ad"),M.addColorStop(.48,"#e8bd5c"),M.addColorStop(.52,"#d6a340"),M.addColorStop(1,"#a8742a")),u.fillStyle=M,u.fill(),u.lineWidth=1,u.strokeStyle=l.dis?"#5d5444":"#fff4d2",u.stroke(),l.dis||(u.save(),this.shape(x+2.4,g+2.4,n-4.8,s-4.8,m-1),u.lineWidth=.7,u.strokeStyle="rgba(92,55,10,.55)",u.stroke(),u.restore(),h>0&&(u.globalAlpha=h*.25,u.fillStyle="#fff",this.shape(x,g,n,s,m),u.fill(),u.globalAlpha=1))}else{let M=u.createLinearGradient(0,g,0,-g);l.on?(M.addColorStop(0,"rgba(112,82,34,.92)"),M.addColorStop(1,"rgba(54,38,16,.95)")):(M.addColorStop(0,`rgba(${36+h*22},${31+h*18},${35+h*8},.86)`),M.addColorStop(1,"rgba(14,12,15,.92)")),u.fillStyle=M,u.fill(),u.lineWidth=l.on?1.2:.8,u.strokeStyle=l.on?Q.gold:h>.3?"rgba(232,195,108,.75)":Q.line,u.stroke()}let v=l.dis?"rgba(245,236,220,.35)":p?"#2a1806":l.on?Q.goldL:l.c||Q.text,b=l.size||Math.min(15,s*.4),_=0;if(l.icon){let M=a?this.width(a,b):0,w=l.is||b*1.25,y=M?w+6+M:w;this.glyph(l.icon,-y/2+w/2,0,w,v),_=-y/2+w+6}a&&this.text(a,l.icon?_:0,.4,b,{al:l.icon?"left":"center",c:v,sh:p?0:1,max:n-(l.icon?34:12),w:p?800:600,ls:l.ls}),u.restore()}round(t,e,i,n,s,a,o={}){let l=this.zone(t,e-n,i-n,n*2,n*2,a,{pad:5}),c=this.g,h=this.ease("h"+t,this.hover===t?1:0,16),f=l?.93:1;c.beginPath(),c.arc(e,i,n*f,0,g0),c.fillStyle=`rgba(${14+h*30},${12+h*22},${15+h*8},.74)`,c.fill(),c.lineWidth=.9,c.strokeStyle=o.on?Q.gold:Q.line,c.stroke(),this.glyph(s,e,i,n*(o.is||1.02)*f,o.c||Q.text),o.badge&&(c.beginPath(),c.arc(e+n*.72,i-n*.72,4,0,g0),c.fillStyle=Q.red,c.fill())}slider(t,e,i,n,s,a){let o=this.g;this.zone(t,e-8,i-14,n+16,28,(l,c,h)=>a(Be((l-e)/n),h),{drag:1}),o.fillStyle="rgba(245,236,220,.16)",o.fillRect(e,i-1.5,n,3),o.fillStyle=Q.gold,o.fillRect(e,i-1.5,n*s,3),o.save(),o.translate(e+n*s,i),o.rotate(Math.PI/4),o.fillStyle=Q.goldL,o.fillRect(-5,-5,10,10),o.lineWidth=1,o.strokeStyle=Q.goldD,o.strokeRect(-5,-5,10,10),o.restore()}toggle(t,e,i,n,s){let a=this.ease("t"+t,n?1:0,18),o=this.g;this.zone(t,e,i-11,42,22,()=>s(!n),{pad:6}),this.shape(e,i-9,42,18,5),o.fillStyle=n?"rgba(160,116,42,.9)":"rgba(40,36,40,.9)",o.fill(),o.lineWidth=.8,o.strokeStyle=n?Q.gold:Q.faint,o.stroke(),o.save(),o.translate(e+11+a*20,i),o.rotate(Math.PI/4),o.fillStyle=n?Q.goldL:"#8b8274",o.fillRect(-4.6,-4.6,9.2,9.2),o.restore()}sheet(t,e,i){this.pic[t]={img:e,map:i},this.dirty=!0}icon(t,e,i,n,s,a=s,o={}){let l=this.pic[t],c=l==null?void 0:l.map[e],h=this.g;if(o.a!=null&&(h.globalAlpha=o.a),c){let f=o.crop||[0,0,1,1];h.drawImage(l.img,c[0]+c[2]*f[0],c[1]+c[3]*f[1],c[2]*f[2],c[3]*f[3],i,n,s,a)}else h.fillStyle="#241f26",h.fillRect(i,n,s,a),this.text(String(e).slice(0,2).toUpperCase(),i+s/2,n+a/2,s*.4,{al:"center",c:Q.dim});h.globalAlpha=1}tile(t,e,i,n,s,a={}){let o=this.g;e?(o.save(),this.shape(i,n,s,s,s*.17),o.clip(),this.icon(t,e,i,n,s,s,{a:a.dim?.4:1}),o.restore()):(this.shape(i,n,s,s,s*.17),o.fillStyle="rgba(20,17,21,.72)",o.fill()),this.shape(i,n,s,s,s*.17),o.lineWidth=a.on?1.8:.9,o.strokeStyle=a.on?Q.goldL:a.c||(e?"rgba(232,195,108,.62)":Q.faint),o.stroke()}};var y0={ad:["Attack",""],ap:["Magic",""],hp:["Health",""],mp:["Mana",""],ar:["Armor",""],mr:["Magic armor",""],as:["Attack speed","%"],cc:["Crit chance","%"],cd:["Crit damage","%"],ls:["Lifesteal","%"],sv:["Skill lifesteal","%"],pen:["Armor pierce",""],apen:["Armor pierce","%"],mpen:["Magic pierce",""],ampen:["Magic pierce","%"],cdr:["Faster skills","%"],ms:["Speed",""],msp:["Speed","%"],hpr:["Health back",""],mpr:["Mana back",""]},v0=(r,t)=>{var e,i;return[((e=y0[r])==null?void 0:e[0])||r,"+"+(r==="ms"?Math.round(t*20):t)+(((i=y0[r])==null?void 0:i[1])||"")]},_c=r=>r<10&&r%1?Math.round(r*10)/10:Math.round(r);function bc(r,t,e){let i=r.cd?r.cd.length===3?3:6:1;return(r.text||"").replace(/\{(\w+)\}/g,(n,s)=>{var c,h;let a=(c=r.n)==null?void 0:c[s];if(a==null)return"";if(typeof a=="number")return _c(a);if(e&&t)return _c((h=r.r)!=null&&h[s]?Jt(e,r,s,t):le(r,s,t));let o=_c(le(r,s,1)),l=_c(le(r,s,i));return o===l?o:`${o} to ${l}`})}var _0=["Damage","Toughness","Control","Moving"],Mc=["The last hit on a creep gives the most gold. Wait for the health bar to be nearly empty.","Towers shoot creeps first. Walk in behind your wave, never ahead of it.","Hit a hero under their tower and the tower turns on you.","Brush hides you until you attack. It hides them too.","The blue beast gives mana and quicker skills. The red one makes your hits burn and slow.","The big one in the pit joins your creeps and walks for their core.","Going home takes five seconds and heals you fast. Any hit stops it.","Each tower shot in a row hurts more. Step out, let it forget you, step back in.","Glowing item by the map? You can afford it. One tap buys it, wherever you stand.","Skills need levels: tap the plus. The last one opens at level 4."],$r=r=>"sp_"+ui[r].key;var Ae=Math.PI*2,Ya=r=>{let t=Math.max(0,Math.ceil(r));return(t/60|0)+":"+String(t%60).padStart(2,"0")},Vi=Math.hypot,Eu={tide:["shield","#58c8ff"],emberb:["flash","#ff8a4a"],ember:["flash","#ff8a4a"],crown:["crown","#ffd36a"],ms2:["turn","#a6f0ff"],free:["shield","#fff1cb"],spite:["skull","#ff8a7a"],ward:["shield","#fff1cb"]},Xa=["Good luck","Well played","Oops","Come closer"],Ly={0:"Q",1:"E",2:"R",3:"F",4:"G"};function Sc(r){let t=$t[r.h],e=i=>r.inv.includes(_i[i].n);for(let i of t.build){if(e(i))continue;let n=_i[i];if(_s(r,n)==="")return{it:n,ok:!0,goal:n};let s=null,a=l=>{for(let c of l.from){let h=_i[c];(!r.inv.includes(h.n)||l.from.filter(f=>f===c).length>r.inv.filter(f=>f===h.n).length)&&(_s(r,h)===""&&(!s||h.cost>s.cost)&&(s=h),a(h))}};if(a(n),s)return{it:s,ok:!0,goal:n};let o=vs(r,n).cost;if(n.from.length){let l=null,c=h=>{for(let f of h.from){let u=_i[f];r.inv.includes(u.n)||((!l||u.cost<l.cost)&&(l=u),c(u))}};if(c(n),l&&l.cost<o)return{it:l,ok:!1,goal:n}}return{it:n,ok:!1,goal:n}}return null}var wc=class{constructor(t,e){this.ui=t,this.G=e,this.keys=new Set,this.q=[],this.w=[],this.sig=new Map,this.news=[],this.ptr=null,this.att=null,this.sk=null,this.stick=null,this.goal=null,this.mouse=[0,0],this.tapA=0,this.flash=[0,0,0,0,0],this.was=[],this.pulse=0,this.lock=0}get S(){return this.G.S}get u(){return this.G.S.u[this.G.me]}get e(){return this.G.S.u[1-this.G.me]}layout(){let t=this.ui,e=t.w,i=t.h,n=t.sl||0,s=t.sr||0,a=e-s,o=n,l=this.touch=this.G.touch();this.lw=e,this.lh=i,this.w=[],this.b={};let c=this.b,h=(d,x)=>this.w.push({id:d,...x}),f=Be(this.G.set.btn??1,.8,1.25),u=(d,x,g)=>({x:a-d*f,y:i-x*f,r:g*f}),p=e/2;if(h("score",{r:[p-126,4,252,44],sig:()=>this.sScore(),draw:d=>this.dScore(d)}),l){c.map=[o+8,8,168,74.3],c.gold=[o+8,88,74,26],c.rec=[o+86,87,90,28],c.atk=u(66,64,38),c.s=[u(146,48,27),u(128,116,27),u(66,156,30),u(207,38,19.5),u(207,84,17)],c.cr=u(21,108,14.5),c.tw=u(21,24,14.5),c.home=u(256,26,15),c.no={x:a-60,y:116,r:25},c.plus=c.s.slice(0,3).map((d,x)=>({x:d.x-(x===2?33:31)*f,y:d.y-31*f,r:12.5*f})),c.stick={x:o+98,y:i-100,r:54},c.gear={x:a-22,y:22,r:14},c.board={x:a-57,y:22,r:14},c.talk={x:a-92,y:22,r:14},c.info=[a-152,14,40,16],c.st=[p-90,i-26,180,22],h("atk",{c:c.atk,sig:()=>"a"+(this.att?this.att.m:0)+(this.u.dead?"d":""),draw:()=>this.dAtk()});for(let d=0;d<5;d++)h("s"+d,{c:c.s[d],pad:3,sig:()=>this.sSkill(d),draw:()=>this.dSkill(d,c.s[d])});for(let d=0;d<3;d++)h("p"+d,{c:c.plus[d],pad:2.5,sig:()=>Sn(this.u,d)?"y"+Math.round(4*Math.sin(this.time*4)):"",draw:()=>Sn(this.u,d)&&this.dPlus(c.plus[d])});for(let[d,x,g,m]of[["cr",c.cr,"creep",2],["tw",c.tw,"tower",3]])h(d,{c:x,sig:()=>{var v;return((v=this.att)==null?void 0:v.m)===m?"o":"f"},draw:()=>{var v;return this.dSmall(x,g,((v=this.att)==null?void 0:v.m)===m)}});h("home",{c:c.home,sig:()=>this.u.rec>0?"r"+(this.u.rec/5|0):this.u.dead?"d":"n",draw:()=>this.dSmall(c.home,"home",this.u.rec>0,this.u.rec>0?1-this.u.rec/oo:0)}),h("stick",{r:[o,i-210,Math.max(200,e*.4-o),210],sig:()=>{let d=this.stick;return d?`${d.bx|0},${d.by|0},${d.x|0},${d.y|0}`:"i"},draw:()=>this.dStick()}),h("no",{c:c.no,pad:3,sig:()=>this.sk&&this.sk.far?"c"+this.sk.off:"",draw:()=>{var d;return((d=this.sk)==null?void 0:d.far)&&this.dNo()}})}else{let x=Math.max(o+8,Math.min(p-260,a-520-236)),g=i-76;c.bar=[x,g,520,70],c.map=[a-226,i-108,218,96.4],c.gold=[x+438,g+40,74,24],c.rec=[a-226,i-146,104,32],c.gear={x:a-24,y:24,r:15},c.board={x:a-62,y:24,r:15},c.talk={x:a-100,y:24,r:15},c.info=[a-170,16,46,16],c.st=[x+66,g-26,220,22],c.s=[0,1,2,3,4].map(m=>({x:x+236+[0,47,94,139,175][m]+(m>2?17:21),y:g+(m>2?30:32),r:m>2?16:21,sq:1})),c.plus=c.s.slice(0,3).map(m=>({x:m.x,y:g-13,r:11})),h("bar",{r:[x-2,g-2,238,74],sig:()=>{let m=this.u;return`${m.hp|0},${m.mhp|0},${m.mp|0},${m.mmp|0},${m.lv},${m.xp|0},${m.dead?1:0},${this.shOf(m)|0}`},draw:()=>this.dBar()});for(let m=0;m<5;m++)h("s"+m,{r:[c.s[m].x-c.s[m].r-2.5,c.s[m].y-c.s[m].r-3,c.s[m].r*2+5,c.s[m].r*2+16],sig:()=>this.sSkill(m),draw:()=>this.dSkill(m,c.s[m])});for(let m=0;m<3;m++)h("p"+m,{c:c.plus[m],pad:2.5,sig:()=>Sn(this.u,m)?"y"+Math.round(4*Math.sin(this.time*4)):"",draw:()=>Sn(this.u,m)&&this.dPlus(c.plus[m])});h("inv",{r:[x+434,g-1,84,40],sig:()=>this.u.inv.join(),draw:()=>this.dInv(x+438,g+4)}),c.home={x:x+418,y:g+52,r:11},h("home",{c:c.home,sig:()=>this.u.rec>0?"r"+(this.u.rec/5|0):"n",draw:()=>this.dSmall(c.home,"home",this.u.rec>0,this.u.rec>0?1-this.u.rec/oo:0)})}h("map",{r:[c.map[0]-2,c.map[1]-2,c.map[2]+4,c.map[3]+4],sig:()=>"m"+(this.time*12|0),draw:()=>this.dMap(c.map)}),h("gold",{r:c.gold,sig:()=>`${this.u.gold|0}`,draw:()=>this.dGold(c.gold)}),h("rec",{r:[c.rec[0]-2,c.rec[1]-2,c.rec[2]+4,c.rec[3]+4],sig:()=>{let d=this.nb=Sc(this.u);return d?`${d.it.n},${d.ok?"y"+Math.round(3*Math.sin(this.time*5)):"n"+(this.u.gold/Math.max(1,vs(this.u,d.it).cost)*40|0)}`:""},draw:()=>this.dRec(c.rec)});for(let[d,x]of[["gear","gear"],["board","board"],["talk","horn"]])h(d,{c:c[d],sig:()=>"1",draw:()=>this.dSmall(c[d],x)});h("info",{r:c.info,sig:()=>`${this.G.fps|0},${this.G.ping|0}`,draw:d=>{let x=this.G.ping;this.G.online?t.text(x+" ms",d[0]+d[2],d[1]+8,10.5,{f:"num",w:600,al:"right",c:x<90?Q.green:x<180?Q.gold:Q.red}):this.G.set.fps&&t.text((this.G.fps|0)+" fps",d[0]+d[2],d[1]+8,10.5,{f:"num",w:600,al:"right",c:Q.dim})}}),h("st",{r:[c.st[0],c.st[1]-2,c.st[2],c.st[3]+4],sig:()=>this.sSt(),draw:d=>this.dSt(c.st)}),h("news",{r:[p-190,50,380,54],sig:()=>this.news.length?"n"+(this.time*30|0):"",draw:()=>this.dNews(p,74)}),h("mid",{r:[p-130,i*.62,260,62],sig:()=>this.sMid(),draw:d=>this.dMid(p,d[1])});{let d=Math.min(c.talk.x-66,a-142),x=c.talk.y+c.talk.r+6;c.say=[d,x,134,Xa.length*28+8],h("say",{r:[d-2,x-2,138,c.say[3]+4],sig:()=>this.talk?"o":"",draw:()=>this.talk&&this.dTalk(c.say)})}this.G.set.tips&&h("tip",{r:[p-170,this.touch?i-84:i-178,340,46],sig:()=>this.tip||"",draw:d=>this.tip&&this.dTip(d)}),this.redo()}redo(){this.sig.clear(),this.all=!0}shOf(t){let e=0;for(let i of t.st)i.k==="shield"&&(e+=i.v);return e}frame(t){let e=this.ui,i=e.g;if(this.time=(this.time||0)+t,this.hide)return;(e.w!==this.lw||e.h!==this.lh||this.touch!==this.G.touch())&&this.layout();let n=this.u;for(let s=0;s<5;s++){let a=zn(this.S,n,s);this.was[s]==="cooling"&&a===""&&(this.flash[s]=.5),this.was[s]=a,this.flash[s]>0&&(this.flash[s]-=t)}for(let s of this.news)s.t+=t;this.news=this.news.filter(s=>s.t<s.T),this.err&&(this.err.t-=t,this.err.t<=0&&(this.err=null)),this.tips(t),this.aimView(),i.setTransform(e.k,0,0,e.k,0,0),this.all&&(i.clearRect(0,0,e.w,e.h),this.all=!1);for(let s of this.w){let a=s.sig();this.sig.get(s.id)!==a&&(this.sig.set(s.id,a),s.c?(i.globalCompositeOperation="destination-out",i.beginPath(),i.arc(s.c.x,s.c.y,s.c.r+(s.pad??1.5),0,Ae),i.fillStyle="#000",i.fill(),i.globalCompositeOperation="source-over"):i.clearRect(...s.r),a!==""&&(i.save(),i.beginPath(),s.c?i.arc(s.c.x,s.c.y,s.c.r+(s.pad??1.5),0,Ae):i.rect(...s.r),i.clip(),s.draw(s.r),i.restore()))}}disc(t,e,i,n,s){let a=this.ui.g,o=a.createRadialGradient(t,e-i*.5,i*.1,t,e,i);o.addColorStop(0,n?"rgba(120,90,42,.86)":"rgba(46,40,46,.72)"),o.addColorStop(1,n?"rgba(48,32,12,.9)":"rgba(10,9,12,.78)"),a.beginPath(),a.arc(t,e,i-.6,0,Ae),a.fillStyle=o,a.fill(),a.lineWidth=1.1,a.strokeStyle=n?Q.goldL:s?"rgba(232,195,108,.22)":"rgba(232,195,108,.55)",a.stroke()}ringG(t,e,i,n){let s=this.ui.g;s.beginPath(),s.arc(t,e,i,0,Ae),s.lineWidth=n,s.strokeStyle=this.ui.gold(e-i,i*2),s.stroke()}dAtk(){var l,c;let t=this.b.atk,e=this.ui.g,i=((l=this.att)==null?void 0:l.m)===1,n=i?.94:1,s=t.r*n,a=e.createRadialGradient(t.x,t.y-s*.4,s*.1,t.x,t.y,s);a.addColorStop(0,i?"rgba(168,124,48,.92)":"rgba(92,70,34,.82)"),a.addColorStop(.72,i?"rgba(84,56,18,.94)":"rgba(30,23,15,.84)"),a.addColorStop(1,"rgba(10,8,8,.9)"),e.beginPath(),e.arc(t.x,t.y,s-1,0,Ae),e.fillStyle=a,e.fill(),this.ringG(t.x,t.y,s-1.4,2.4),e.beginPath(),e.arc(t.x,t.y,s-5.2,0,Ae),e.lineWidth=.7,e.strokeStyle="rgba(232,195,108,.4)",e.stroke();let o="at_"+$t[this.u.h].key;if((c=this.ui.pic.ic)!=null&&c.map[o]){let h=s-5.4;e.save(),e.beginPath(),e.arc(t.x,t.y,h,0,Ae),e.clip(),this.ui.icon("ic",o,t.x-h*1.04,t.y-h*1.04,h*2.08,h*2.08,{a:this.u.dead?.4:1});let f=e.createRadialGradient(t.x,t.y-h*.2,h*.5,t.x,t.y,h);f.addColorStop(0,"rgba(8,6,10,0)"),f.addColorStop(1,"rgba(8,6,10,.62)"),e.fillStyle=f,e.fillRect(t.x-h,t.y-h,h*2,h*2),e.restore()}else this.ui.glyph("sword",t.x,t.y,s*.95,this.u.dead?"rgba(245,236,220,.3)":"#ffe9b4")}dSmall(t,e,i,n){if(this.disc(t.x,t.y,t.r,i),this.ui.glyph(e,t.x,t.y,t.r*1.02,i?Q.goldL:"#dccfb6"),n){let s=this.ui.g;s.beginPath(),s.arc(t.x,t.y,t.r-1,-Math.PI/2,-Math.PI/2+Ae*n),s.lineWidth=2.2,s.strokeStyle=Q.goldL,s.stroke()}}dPlus(t){let e=this.ui.g,i=.5+.5*Math.sin(this.time*4);e.beginPath(),e.arc(t.x,t.y,t.r+2*i,0,Ae),e.fillStyle=`rgba(255,214,120,${.16+i*.16})`,e.fill(),e.beginPath(),e.arc(t.x,t.y,t.r-1,0,Ae);let n=e.createLinearGradient(0,t.y-t.r,0,t.y+t.r);n.addColorStop(0,"#ffeab0"),n.addColorStop(1,"#b57f2e"),e.fillStyle=n,e.fill(),e.lineWidth=1,e.strokeStyle="#fff4d4",e.stroke(),this.ui.glyph("plus",t.x,t.y,t.r*1.05,"#3a2206")}iconOf(t){let e=this.u;if(t<3)return["ic",$t[e.h].key+"_"+Fi(e,t).key];if(t===3)return["ic","sp_"+ui[e.sp].key];let i=ys(e);return i?["ic","it_"+On(i).id]:null}sSkill(t){var c;let e=this.u;if(t===4&&!ys(e))return"";let i=this.was[t],n=((c=this.sk)==null?void 0:c.i)===t?"h":"",s=e.cd[t],a=e.cdm[t]||1,o=t<3?e.sk[t]:1,l=t<3&&e.rc[t]>0;return`${i},${n},${i==="cooling"?(s>150?"s"+Math.ceil(s/30):"t"+Math.ceil(s/3))+","+(s/a*48|0):""},${o},${l?"r"+(e.rc[t]/3|0):""},${this.flash[t]>0?"f"+(this.flash[t]*30|0):""},${t===4?ys(e):""}`}dSkill(t,e){var x;let i=this.u,n=this.ui,s=n.g,a=this.iconOf(t);if(!a)return;let o=this.was[t],l=t<3&&i.rc[t]>0,c=((x=this.sk)==null?void 0:x.i)===t,h=e.r*(c?.95:1),f=e.x,u=e.y,p=o&&o!=="held",d=g=>{e.sq?n.shape(f-g,u-g,g*2,g*2,g*.34):(s.beginPath(),s.arc(f,u,g,0,Ae))};if(s.save(),d(h-1.5),s.clip(),s.fillStyle="#151116",s.fillRect(f-h,u-h,h*2,h*2),n.icon(a[0],a[1],f-h,u-h,h*2,h*2,{a:o==="locked"?.28:1}),o==="cooling"||o==="dead"){s.fillStyle="rgba(8,7,12,.5)",s.fillRect(f-h,u-h,h*2,h*2);let g=i.cd[t]/(i.cdm[t]||1);s.beginPath(),s.moveTo(f,u),s.arc(f,u,h*1.5,-Math.PI/2-Ae*g,-Math.PI/2),s.closePath(),s.fillStyle="rgba(6,5,10,.58)",s.fill()}else o==="mana"?(s.fillStyle="rgba(20,50,130,.62)",s.fillRect(f-h,u-h,h*2,h*2)):o==="held"&&(s.fillStyle="rgba(60,10,10,.42)",s.fillRect(f-h,u-h,h*2,h*2));if(this.flash[t]>0&&(s.fillStyle=`rgba(255,240,200,${this.flash[t]*1.3})`,s.fillRect(f-h,u-h,h*2,h*2)),s.restore(),d(h-1.2),s.lineWidth=t===2?2.4:1.7,s.strokeStyle=p?"rgba(170,150,112,.5)":n.gold(u-h,h*2),s.stroke(),l&&(s.beginPath(),s.arc(f,u,h-1.2,-Math.PI/2,-Math.PI/2+Ae*Be(i.rc[t]/150)),s.lineWidth=3,s.strokeStyle="#fff3c8",s.stroke()),o==="cooling"){let g=i.cd[t]/30;n.text(g<5?g.toFixed(1):Math.ceil(g),f,u+.5,h*.86,{f:"num",al:"center",ol:3})}if(o==="locked"&&n.glyph("lock",f,u,h*.72,"rgba(245,236,220,.6)"),t<3){let g=t<2?6:3,m=i.sk[t];for(let v=0;v<g;v++)if(e.sq)s.fillStyle=v<m?Q.gold:"rgba(245,236,220,.2)",s.fillRect(f-h+1+v*(h*2-2)/g,u+h+1.4,(h*2-2)/g-1.2,2.2);else{let b=Math.PI/2+(g/2-v-.5)*.26,_=f+Math.cos(b)*(h+.6),M=u+Math.sin(b)*(h+.6);s.save(),s.translate(_,M),s.rotate(b+Math.PI/4),s.fillStyle="#0b090b",s.fillRect(-2.7,-2.7,5.4,5.4),s.fillStyle=v<m?"#ffdf92":"#5b5144",s.fillRect(-1.8,-1.8,3.6,3.6),s.restore()}}e.sq&&(n.text(Ly[t],f-h+2.5,u-h+7,10.5,{f:"num",ol:2.6,c:Q.goldL}),t<3&&i.sk[t]&&n.text(Math.round(fd(i,t,i.sk[t])),f+h-2,u-h+7,9,{f:"num",al:"right",ol:2.6,c:"#8cc4ff"}))}dStick(){let t=this.stick,e=this.b.stick,i=this.ui.g,n=t?t.bx:e.x,s=t?t.by:e.y,a=e.r,o=t?t.x-n:0,l=t?t.y-s:0,c=Vi(o,l);c>a*.72&&(o*=a*.72/c,l*=a*.72/c),i.globalAlpha=t?1:.62;let h=i.createRadialGradient(n,s,a*.2,n,s,a);h.addColorStop(0,"rgba(10,9,12,.22)"),h.addColorStop(.86,"rgba(10,9,12,.42)"),h.addColorStop(1,"rgba(10,9,12,.62)"),i.beginPath(),i.arc(n,s,a,0,Ae),i.fillStyle=h,i.fill(),i.lineWidth=1.2,i.strokeStyle="rgba(232,195,108,.55)",i.stroke();for(let u=0;u<4;u++){let p=u*Math.PI/2;i.save(),i.translate(n+Math.cos(p)*(a-8),s+Math.sin(p)*(a-8)),i.rotate(p),i.beginPath(),i.moveTo(4,0),i.lineTo(-2,-3.6),i.lineTo(-2,3.6),i.closePath(),i.fillStyle="rgba(232,195,108,.6)",i.fill(),i.restore()}if(t&&c>8){let u=Math.atan2(l,o);i.beginPath(),i.arc(n,s,a-.5,u-.42,u+.42),i.lineWidth=3,i.strokeStyle="#ffe7a8",i.stroke()}let f=i.createRadialGradient(n+o,s+l-8,2,n+o,s+l,23);f.addColorStop(0,"rgba(255,240,205,.92)"),f.addColorStop(.5,"rgba(206,164,86,.9)"),f.addColorStop(1,"rgba(108,74,28,.9)"),i.beginPath(),i.arc(n+o,s+l,22,0,Ae),i.fillStyle=f,i.fill(),i.lineWidth=1,i.strokeStyle="rgba(255,246,220,.8)",i.stroke(),i.globalAlpha=1}dTalk([t,e,i,n]){let s=this.ui;s.panel(t,e,i,n,{cut:8,trim:0}),Xa.forEach((a,o)=>{s.text(a,t+i/2,e+18+o*28,12,{al:"center"}),o&&s.rule(t+6,e+4+o*28,i-12,.6)})}dNo(){let t=this.b.no,e=this.ui.g,i=this.sk.off;e.beginPath(),e.arc(t.x,t.y,t.r,0,Ae),e.fillStyle=i?"rgba(180,34,24,.88)":"rgba(60,14,12,.7)",e.fill(),e.lineWidth=1.6,e.strokeStyle=i?"#ffd0c4":"rgba(255,120,100,.7)",e.stroke(),this.ui.glyph("x",t.x,t.y,t.r*.9,"#ffe4dc")}sScore(){let t=this.S,e=i=>i.dead?Math.ceil(i.dead/30):0;return`${t.kills},${t.tick/30|0},${t.tk},${this.b2()},${e(t.u[0])},${e(t.u[1])}`}b2(){let t="";for(let e of this.S.u)(e.k===B.TOWER||e.k===B.CORE)&&(t+=e.dead?0:e.hp<e.mhp*.35?1:2);return t}dScore([t,e,i]){let n=this.ui,s=n.g,a=this.S,o=this.G.me,l=t+i/2;n.panel(l-86,e+1,172,27,{cut:8,trim:0,top:"rgba(24,20,25,.84)",bot:"rgba(9,8,10,.88)"}),n.text(Ya(Math.floor(a.tick/30)),l,e+15,14,{f:"num",w:600,al:"center",c:Q.text}),[o,1-o].forEach((c,h)=>{let f=h?1:-1,u=h?Q.red:Q.blue,p=a.u[c],d=l+f*104,x=$t[p.h];n.text(a.kills[c],l+f*48,e+15,21,{f:"num",al:"center",c:h?"#ff8f80":"#8cc6ff"}),s.beginPath(),s.arc(d,e+19,17.5,0,Ae),s.fillStyle="#0b090c",s.fill(),s.save(),s.beginPath(),s.arc(d,e+19,16,0,Ae),s.clip(),n.icon("pt",x.key,d-17,e+2,34,34,{a:p.dead?.35:1}),s.restore(),s.beginPath(),s.arc(d,e+19,16.6,0,Ae),s.lineWidth=1.8,s.strokeStyle=u,s.stroke(),p.dead&&n.text(Math.ceil(p.dead/30),d,e+19.5,17,{f:"num",al:"center",ol:3,c:"#ffd9d0"});let g=a.u.filter(m=>(m.k===B.TOWER||m.k===B.CORE)&&m.t===c);for(let m=0;m<3;m++){let v=g.find(M=>m<2?M.k===B.TOWER&&M.n===m:M.k===B.CORE),b=v&&!v.dead,_=l+f*(24+m*16);n.glyph(m<2?"tower":"crown",_,e+36,11,b?v.hp<v.mhp*.35?"#ffcf6a":u:"rgba(150,140,130,.32)")}})}dGold([t,e,i,n]){let s=this.ui;s.shape(t+.5,e+.5,i-1,n-1,6),s.g.fillStyle="rgba(14,12,15,.8)",s.g.fill(),s.g.lineWidth=.9,s.g.strokeStyle="rgba(232,195,108,.6)",s.g.stroke(),s.glyph("coin",t+13,e+n/2,15,"#ffd36a"),s.text(this.u.gold|0,t+25,e+n/2+.5,15.5,{f:"num",w:600,c:"#ffe9b4",max:i-30})}dRec([t,e,i,n]){let s=this.nb,a=this.ui,o=a.g;if(!s)return;let l=vs(this.u,s.it).cost,c=.5+.5*Math.sin(this.time*5);a.shape(t,e,i,n,6),o.fillStyle=s.ok?`rgba(${70+c*30},${50+c*22},18,.9)`:"rgba(14,12,15,.74)",o.fill(),o.lineWidth=s.ok?1.6:.8,o.strokeStyle=s.ok?`rgba(255,226,150,${.7+c*.3})`:Q.line,o.stroke(),s.ok||(o.fillStyle="rgba(232,195,108,.55)",o.fillRect(t+n,e+n-3,(i-n-4)*Be(this.u.gold/l),1.6)),a.tile("ic","it_"+s.it.id,t+3,e+3,n-6,{dim:!s.ok,c:"rgba(232,195,108,.5)"}),a.text(s.ok?"Buy":s.it.name,t+n+3,e+n*.3,10,{c:s.ok?Q.goldL:Q.dim,max:i-n-8}),a.text(l,t+n+3,e+n*.7,13,{f:"num",w:600,c:s.ok?"#ffe9b4":"#b9a883"})}dInv(t,e){let i=this.u;for(let n=0;n<6;n++)this.ui.tile("ic",i.inv[n]?"it_"+On(i.inv[n]).id:null,t+n%3*25.5,e+(n/3|0)*17.5,16.4)}dBar(){let t=this.ui,e=t.g,[i,n]=this.b.bar,s=this.u,a=$t[s.h];t.panel(i,n,526,70,{cut:10}),e.save(),t.shape(i+6,n+6,56,58,9),e.clip(),t.icon("pt",a.key,i+5,n+6,58,58,{a:s.dead?.4:1}),e.restore(),t.shape(i+6,n+6,56,58,9),e.lineWidth=1,e.strokeStyle=Q.gold,e.stroke();let o=(l,c,h,f,u,p,d)=>{e.fillStyle="rgba(0,0,0,.55)",e.fillRect(i+70,l,156,c);let x=e.createLinearGradient(0,l,0,l+c);x.addColorStop(0,f),x.addColorStop(1,u),e.fillStyle=x;let g=Math.max(1,h+(d||0));e.fillRect(i+71,l+1,154*h/g,c-2),d&&(e.fillStyle="#e9eeff",e.fillRect(i+71+154*h/g,l+1,154*d/g,c-2)),t.text(p,i+148,l+c/2+.5,11,{f:"num",w:600,al:"center",ol:2.4})};t.text(a.name,i+70,n+13,12.5),t.text("Level "+s.lv,i+226,n+13,12,{f:"num",w:600,al:"right",c:Q.goldL}),o(n+22,15,Be(s.hp/s.mhp),"#8df08f","#2f9a43",`${Math.ceil(s.hp)} / ${Math.round(s.mhp)}`,this.shOf(s)/s.mhp),o(n+40,12,Be(s.mp/Math.max(1,s.mmp)),"#7cc4ff","#2463c4",`${s.mp|0} / ${s.mmp|0}`),e.fillStyle="rgba(0,0,0,.5)",e.fillRect(i+70,n+56,156,4),e.fillStyle=Q.gold,e.fillRect(i+70,n+56,156*(s.lv>=15?1:Be(s.xp/this.G.xpNeed(s.lv))),4)}sSt(){let t="";for(let e of this.u.st)Eu[e.k]&&(t+=e.k+(e.t/e.T*20|0)+" ");return t}dSt([t,e,i,n]){let s=this.u.st.filter(l=>Eu[l.k]),a=s.length,o=this.ui.g;s.forEach((l,c)=>{let[h,f]=Eu[l.k],u=this.touch?t+i/2+(c-(a-1)/2)*25:t+12+c*25,p=e+n/2;o.beginPath(),o.arc(u,p,9.6,0,Ae),o.fillStyle="rgba(10,9,12,.78)",o.fill(),this.ui.glyph(h,u,p,11,f),o.beginPath(),o.arc(u,p,9.6,-Math.PI/2,-Math.PI/2+Ae*Be(l.t/l.T)),o.lineWidth=1.7,o.strokeStyle=f,o.stroke()})}dMap([t,e,i,n]){let s=this.ui,a=s.g,o=this.S,l=this.G.me,c=i/bn,h=d=>t+(d+bn/2)*c,f=d=>e+(d+Mn/2)*c;s.shape(t,e,i,n,7),a.save(),a.clip(),a.globalAlpha=.94,this.G.mapPic?a.drawImage(this.G.mapPic,t,e,i,n):(a.fillStyle="#1b1a1e",a.fillRect(t,e,i,n)),a.globalAlpha=1;let u=d=>d===2?"#e8c36c":d===l?"#58aaff":"#ff5a48";for(let d of o.camp)if(d.up||d.at){let x=d.up,g=d.k===Xt.TIDE||d.k===Xt.BOSS;if(x){a.save(),a.translate(h(d.x),f(d.y)),a.rotate(Math.PI/4);let m=g?3:1.9;a.fillStyle="rgba(0,0,0,.6)",a.fillRect(-m-.8,-m-.8,m*2+1.6,m*2+1.6),a.fillStyle=d.k===Xt.BOSS?"#ff9a5a":d.k===Xt.TIDE?"#6fd0ff":"#ffd36a",a.fillRect(-m,-m,m*2,m*2),a.restore()}else if(g){let m=Math.ceil((d.at-o.tick)/30);m>0&&m<60&&s.text(m,h(d.x),f(d.y),8.5,{f:"num",al:"center",ol:2.2,c:Q.goldL})}}for(let d of o.u)if(!d.dead){if(d.k===B.TOWER||d.k===B.CORE){let x=d.k===B.CORE?4:3;a.fillStyle="rgba(0,0,0,.7)",a.fillRect(h(d.x)-x-.8,f(d.y)-x-.8,x*2+1.6,x*2+1.6),a.fillStyle=u(d.t),a.fillRect(h(d.x)-x,f(d.y)-x,x*2,x*2),a.fillStyle="rgba(0,0,0,.55)",a.fillRect(h(d.x)-x,f(d.y)-x,x*2,x*2*(1-d.hp/d.mhp))}else if(d.k===B.CREEP){if(!Qe(d,l))continue;a.beginPath(),a.arc(h(d.x),f(d.y),d.n>1?1.9:1.4,0,Ae),a.fillStyle=u(d.t),a.fill()}}for(let d of[1-l,l]){let x=o.u[d];if(x.dead||!Qe(x,l))continue;let g=h(x.x),m=f(x.y),v=7;a.beginPath(),a.arc(g,m,v+1.3,0,Ae),a.fillStyle=u(d),a.fill(),a.save(),a.beginPath(),a.arc(g,m,v,0,Ae),a.clip(),s.icon("pt",$t[x.h].key,g-v,m-v,v*2,v*2),a.restore()}let p=this.G.view;if(p.cull){a.lineWidth=.7,a.strokeStyle="rgba(255,255,255,.4)";let d=p.cull[2]-3;a.strokeRect(h(p.cull[0]-d),f(p.cull[1]-8),d*2*c,15*c)}for(let d of this.pings||[]){let x=this.time-d.t;x<2.4&&(a.beginPath(),a.arc(h(d.x),f(d.y),2+x*9%9,0,Ae),a.lineWidth=1.2,a.strokeStyle=d.c,a.stroke())}a.restore(),s.shape(t,e,i,n,7),a.lineWidth=1,a.strokeStyle="rgba(232,195,108,.6)",a.stroke()}say(t,e={}){this.news.length&&this.news.at(-1).s===t||(this.news.push({s:t,t:0,T:e.T||2.6,...e}),this.news.length>3&&this.news.shift())}dNews(t,e){let i=this.news[0],n=this.ui,s=n.g;this.news.length>1&&i.t<i.T-.3&&i.t>1.1&&(i.t=i.T-.3);let a=Be(i.t/.22),o=Be((i.T-i.t)/.3),l=Math.min(a,o),c=1-(1-a)**3,h=(i.big?180:140)*c;s.globalAlpha=l;let f=i.c||Q.gold,u=s.createLinearGradient(t-h,0,t+h,0);u.addColorStop(0,"rgba(8,7,10,0)"),u.addColorStop(.25,"rgba(8,7,10,.8)"),u.addColorStop(.75,"rgba(8,7,10,.8)"),u.addColorStop(1,"rgba(8,7,10,0)"),s.fillStyle=u,s.fillRect(t-h,e-17,h*2,34);let p=s.createLinearGradient(t-h,0,t+h,0);p.addColorStop(0,"rgba(232,195,108,0)"),p.addColorStop(.5,f),p.addColorStop(1,"rgba(232,195,108,0)"),s.fillStyle=p,s.fillRect(t-h,e-17.4,h*2,1),s.fillRect(t-h,e+16.4,h*2,1);let d=0;if(i.a){let x=n.width(i.s,i.big?17:14,"ui",800)/2+24;for(let[g,m,v]of[[i.a,-1,i.ac],[i.b,1,i.bc]]){if(!g)continue;let b=t+m*x*c;s.save(),s.beginPath(),s.arc(b,e,14,0,Ae),s.clip(),n.icon("pt",g,b-15,e-15,30,30,{a:l}),s.restore(),s.globalAlpha=l,s.beginPath(),s.arc(b,e,14,0,Ae),s.lineWidth=1.8,s.strokeStyle=v,s.stroke()}}s.globalAlpha=l,n.text(i.s,t+d,e+.5-(i.sub?6:0),i.big?17:14,{al:"center",c:i.tc||"#fff3d6",w:800,ls:i.big?.6:.2,max:330,a:l}),i.sub&&n.text(i.sub,t,e+9.5,10.5,{al:"center",c:Q.dim,a:l}),s.globalAlpha=1}sMid(){var i;let t=this.u,e=(i=this.G.net)==null?void 0:i.wait;return e?e+this.G.net.left60:t.dead?"d"+(t.dead/3|0):t.rec>0?"r"+(t.rec/3|0):this.err?this.err.s:""}dMid(t,e){let i=this.u,n=this.ui,s=n.g,a=this.G.net,o=a==null?void 0:a.wait;if(o){n.panel(t-118,e+4,236,44,{cut:9}),n.text(o,t,e+19,12.5,{al:"center",w:800,max:220}),n.text(a.lost>0?`The match is yours in ${a.left60} s`:"Hold on",t,e+36,10.5,{al:"center",c:Q.dim});return}if(i.dead){n.panel(t-110,e+4,220,52,{cut:9}),n.text("Back in",t-94,e+21,12,{c:Q.dim}),n.text((i.dead/30).toFixed(1)+" s",t+94,e+21,18,{f:"num",al:"right",c:Q.goldL}),this.dead0=Math.max(this.dead0||0,i.dead),s.fillStyle="rgba(245,236,220,.15)",s.fillRect(t-94,e+34,188,3),s.fillStyle=Q.gold,s.fillRect(t-94,e+34,188*(1-i.dead/this.dead0),3),n.text(this.by||"Spend your gold while you wait",t,e+46,10,{al:"center",c:Q.dim,max:200});return}if(this.dead0=0,i.rec>0){let l=1-i.rec/oo;n.panel(t-90,e+8,180,34,{cut:8,trim:0}),n.text("Going home",t-78,e+20,11.5),n.text((i.rec/30).toFixed(1),t+78,e+20,14,{f:"num",al:"right",c:Q.goldL}),s.fillStyle="rgba(245,236,220,.15)",s.fillRect(t-78,e+31,156,3),s.fillStyle="#9fd4ff",s.fillRect(t-78,e+31,156*l,3);return}this.err&&n.text(this.err.s,t,e+24,13,{al:"center",ol:3,c:"#ffb3a6"})}no(t){this.err={s:t,t:1.1},this.G.snd("no")}tips(t){var o;if(!this.G.set.tips)return;let e=this.S,i=this.u,n=this.touch,s=this.tipN??0,a=[[n?"Drag on the left side to walk":"Walk with W A S D or the right mouse button",()=>(this.moved=(this.moved||0)+(i.mv?t:0))>1.2],["Tap the + to learn your first skill",()=>i.sk[0]+i.sk[1]+i.sk[2]>0],[n?"Tap the glowing item to buy it":"Press P for the shop, or click the glowing item",()=>i.inv.some(l=>l)],[n?"Hold the gold button to attack. The last hit on a creep gives the gold":"Hold the left mouse button to attack. The last hit on a creep gives the gold",()=>i.lh>2],[n?"Drag a skill to aim it, let go to use it":"Hold a skill key to aim with the mouse, let go to use it",()=>this.used>1],["Let your creeps walk under the tower first: it shoots them before you",()=>e.tick>3e3]];if(s>=a.length){this.tip="",this.tipEnd||(this.tipEnd=1,this.G.saveSet({tips:!1}));return}this.tip=i.dead||i.rec>0||(o=this.G.net)!=null&&o.wait||this.err?"":a[s][0],a[s][1]()&&(this.tipN=s+1)}dTip([t,e,i,n]){let s=this.ui,a=s.lines(this.tip,i-36,12,"ui",600),o=14+a.length*15;s.panel(t+4,e+n-o-2,i-8,o,{cut:8,top:"rgba(34,27,18,.9)"}),a.forEach((l,c)=>s.text(l,t+i/2,e+n-o-2+14+c*15,12,{al:"center",c:Q.goldL}))}in(t,e,i,n=4){return t&&Vi(e-t.x,i-t.y)<=t.r+n}down(t,e,i,n=0,s){var f,u;let a=this.ui,o=e/a.css,l=i/a.css,c=this.b,h=p=>p&&o>=p[0]&&l>=p[1]&&o<=p[0]+p[2]&&l<=p[1]+p[3];if(!(this.hide||!c)){if(s&&(this.mouse=[e,i]),this.in(c.gear,o,l,6))return this.G.open("settings");if(this.in(c.board,o,l,6))return this.G.open("board");if(this.talk){if(this.talk=0,h(c.say)){this.q.push([15,Be((l-c.say[1]-4)/28|0,0,Xa.length-1)]);return}if(this.in(c.talk,o,l,6))return}else if(this.in(c.talk,o,l,6)){this.talk=1;return}if(h(c.gold))return this.G.open("shop");if(h(c.rec)&&this.nb){this.nb.ok?this.q.push([10,this.nb.it.n]):this.G.open("shop");return}for(let p=0;p<3;p++)if(Sn(this.u,p)&&this.in(c.plus[p],o,l,7)){this.q.push([12,p]),this.G.snd("up");return}if(h(c.map)){(u=(f=this.G).peek)==null||u.call(f,(o-c.map[0])/c.map[2]*bn-bn/2,(l-c.map[1])/c.map[3]*Mn-Mn/2,1),this.peekId=t;return}if(this.in(c.home,o,l,5)){this.recall();return}if(!this.touch){for(let p=0;p<5;p++)if(Math.abs(o-c.s[p].x)<c.s[p].r&&Math.abs(l-c.s[p].y)<c.s[p].r){this.cast(p,this.auto(p));return}n===2?(this.walkTo(e,i),this.rmb=t):n===0&&(this.att={id:t,m:1,mouse:1});return}for(let[p,d]of[[c.atk,1],[c.cr,2],[c.tw,3]])if(this.in(p,o,l,5)){this.att={id:t,m:d},this.tapA=8;return}for(let p=0;p<5;p++)if(this.in(c.s[p],o,l,5)){if(p===4&&!ys(this.u))break;let d=zn(this.S,this.u,p);if(d){this.why(p,d);return}this.sk={id:t,i:p,x0:o,y0:l,x:o,y:l,far:!1,off:0};return}if(o<a.w*.46&&l>116&&!this.stick){let p=c.stick,d=Be(o,(a.sl||0)+p.r*.75,a.w*.4),x=Be(l,150,a.h-p.r*.75);this.stick={id:t,bx:d,by:x,x:o,y:l}}}}move(t,e,i,n){var l,c,h,f;let s=this.ui,a=e/s.css,o=i/s.css;if(n&&(this.mouse=[e,i],this.rmb===t&&this.rmbT!==(this.time*8|0)&&(this.rmbT=this.time*8|0,this.walkTo(e,i))),((l=this.stick)==null?void 0:l.id)===t){let u=this.stick;u.x=a,u.y=o;let p=Vi(a-u.bx,o-u.by),d=this.b.stick.r*1.35;p>d&&(u.bx+=(a-u.bx)*(p-d)/p*.9,u.by+=(o-u.by)*(p-d)/p*.9)}if(((c=this.sk)==null?void 0:c.id)===t){let u=this.sk;u.x=a,u.y=o,Vi(a-u.x0,o-u.y0)>9&&(u.far=!0),u.off=this.touch&&this.in(this.b.no,a,o,10)?1:0}if(this.peekId===t){let u=this.b.map;(f=(h=this.G).peek)==null||f.call(h,(a-u[0])/u[2]*bn-bn/2,(o-u[1])/u[3]*Mn-Mn/2,1)}}up(t){var e,i,n,s,a;if(((e=this.stick)==null?void 0:e.id)===t&&(this.stick=null),((i=this.att)==null?void 0:i.id)===t&&(this.att=null),this.rmb===t&&(this.rmb=null),this.peekId===t&&(this.peekId=null,(s=(n=this.G).peek)==null||s.call(n,0,0,0)),((a=this.sk)==null?void 0:a.id)===t){let o=this.sk;this.sk=null,o.off||this.cast(o.i,o.far?this.byDrag(o):this.auto(o.i))}}drop(){var t,e;this.stick=this.att=this.sk=this.rmb=this.goal=this.peekId=null,this.keys.clear(),(e=(t=this.G).peek)==null||e.call(t,0,0,0)}key(t,e){var n;if(!e){if(this.keys.delete(t),((n=this.sk)==null?void 0:n.key)===t){let s=this.sk;this.sk=null,this.cast(s.i,this.byMouse(s.i))}return}if(this.keys.has(t))return;this.keys.add(t);let i={KeyQ:0,KeyE:1,KeyR:2,KeyF:3,KeyG:4}[t];if(i!=null){if((this.keys.has("ControlLeft")||this.keys.has("ShiftLeft"))&&i<3){Sn(this.u,i)&&this.q.push([12,i]);return}let s=zn(this.S,this.u,i);if(s){i===4&&!ys(this.u)||this.why(i,s);return}this.G.set.quick?this.cast(i,this.byMouse(i)):this.sk={key:t,i,far:!0,off:0,mouse:1};return}if(t==="Digit1"||t==="Digit2"||t==="Digit3"){let s=+t[5]-1;Sn(this.u,s)&&this.q.push([12,s])}t==="KeyB"&&this.recall(),t==="Escape"&&this.sk&&(this.sk=null)}recall(){this.u.dead||this.u.rec>0||(this.goal=null,this.q.push([13]))}why(t,e){if(e==="cooling")return this.G.snd("no");this.no({locked:t<2?"Learn this skill first":"Opens at level 4",mana:"Not enough mana",held:"You can\u2019t use skills right now",dead:""}[e]||"")}world(t,e){let i=this.ui;return this.G.view.ground(t/(i.w*i.css),e/(i.h*i.css))}walkTo(t,e){var l,c;let[i,n]=this.world(t,e),s=this.u,a=this.under(i,n);if(a){this.lock=a.id,this.hunt=1,this.goal=null;return}this.hunt=0;let o=ao(this.G.M,s.x,s.y,i,n);this.goal=o&&o.length?o:null,(c=(l=this.G.view.vfx)==null?void 0:l.tapMark)==null||c.call(l,i,n)}under(t,e){let i=null,n=1.3;for(let s of this.S.u)if(s.t!==this.G.me&&di(s)&&Qe(s,this.G.me)){let a=Vi(s.x-t,s.y-e)-s.r;a<n&&(n=a,i=s)}return i}byDrag(t){let e=this.u,i=this.reach(t.i),n=t.x-t.x0,s=t.y-t.y0,a=Vi(n,s)||1,o=Be(a/62)*i;return[e.x+n/a*o,e.y+s/a*o,0]}byMouse(t){let[e,i]=this.world(...this.mouse),n=this.under(e,i);return[e,i,n?n.id:0]}reach(t){return t<3?Fi(this.u,t).range||3:ui[this.u.sp].range||3}castOf(t){return t<3?Fi(this.u,t).cast:t===3?ui[this.u.sp].cast:"self"}auto(t){let e=this.S,i=this.u,n=this.G.me,s=this.castOf(t),a=t<3?Fi(i,t):ui[i.sp],o=this.reach(t);if(s==="self")return[i.x,i.y,0];let l=this.way();if(l&&(a.moves||a.key==="skip")&&s==="dir")return[i.x+l[0]*o,i.y+l[1]*o,0];let c=null,h=1e9;for(let u of e.u){if(u.t===n||!di(u)||!Qe(u,n)||u.k===B.TOWER||u.k===B.CORE)continue;let p=Vi(u.x-i.x,u.y-i.y);if(p>o+1.2+u.r||t===3&&a.key==="reap"&&u.k!==B.HERO||t===3&&a.key==="cull"&&u.k===B.HERO)continue;let d=p-(u.k===B.HERO?100:0)+(u.k===B.MON&&!u.tgt?5:0);t===3&&a.key==="cull"&&(d=-u.mhp),d<h&&(h=d,c=u)}if(c){let u=c.x,p=c.y;if(c.mv&&c.k===B.HERO&&s!=="unit"){let d=(a.wind??.2)+Vi(u-i.x,p-i.y)*.03,x=this.G.view.ents.get(c.id);x&&(u+=(x.x-x.px)*30*d*.7,p+=(x.y-x.py)*30*d*.7)}return[u,p,c.id]}let f=l||[Math.cos(i.f),Math.sin(i.f)];return[i.x+f[0]*o*.9,i.y+f[1]*o*.9,0]}cast(t,e){let i=zn(this.S,this.u,t);if(i)return this.why(t,i);if(this.castOf(t)==="unit"&&!e[2]){let n=this.auto(t);if(!n[2])return this.no("No one in reach");e=n}this.used=(this.used||0)+(t<3?1:0),this.goal=null,this.hunt=0,this.q.push([t+1,e[0],e[1],e[2]||0])}way(){let t=this.stick;if(t){let s=t.x-t.bx,a=t.y-t.by,o=Vi(s,a);return o>7?[s/o,a/o]:null}let e=this.keys,i=(e.has("KeyD")||e.has("ArrowRight")?1:0)-(e.has("KeyA")||e.has("ArrowLeft")?1:0),n=(e.has("KeyS")||e.has("ArrowDown")?1:0)-(e.has("KeyW")||e.has("ArrowUp")?1:0);if(i||n){let s=Vi(i,n);return this.goal=null,this.hunt=0,[i/s,n/s]}return null}cmd(){let t=this.u,e=this.S,i=-1,n=0,s=0,a=this.way();if(a)i=wn(a[0],a[1]);else if(this.goal){for(;this.goal.length&&Vi(this.goal[0][0]-t.x,this.goal[0][1]-t.y)<.35;)this.goal.shift();this.goal.length?i=wn(this.goal[0][0]-t.x,this.goal[0][1]-t.y):this.goal=null}if(this.att){if(n=this.att.m,this.att.mouse){let l=this.under(...this.world(...this.mouse));l&&(this.lock=l.id),s=this.lock}}else(this.keys.has("Space")||this.tapA>0)&&(n=1);if(this.tapA>0&&this.tapA--,!n&&this.hunt){let l=e.u.find(c=>c.id===this.lock);l&&di(l)&&Qe(l,this.G.me)?(n=1,s=l.id,i<0&&Vi(l.x-t.x,l.y-t.y)>gr(t)+l.r+2.5&&(i=wn(l.x-t.x,l.y-t.y))):this.hunt=0}t.dead&&(this.goal=null,this.hunt=0,i=-1,n=0);let o=this.q.length?this.q.shift():null;return{m:i,a:n,t:s,x:o}}aimView(){var s;let t=this.G.view,e=this.sk,i=this.u;if(i.dead&&e&&(this.sk=null),!this.sk)t.aim=null,t.lead=null;else{let a=e.i,o=this.castOf(a),l=e.mouse?this.byMouse(a):e.far?this.byDrag(e):this.auto(a),c=this.reach(a),h=l[0]-i.x,f=l[1]-i.y,u=Vi(h,f)||1;h/=u,f/=u;let p=a<3?Fi(i,a):ui[i.sp];t.aim={dx:h,dy:f,l:Math.min(u,c),range:o==="self"?((s=p.ind)==null?void 0:s[1])||0:c,ind:p.ind,cast:o,off:e.off,tg:l[2]},t.lead=c>9&&o!=="self"?[h*Math.min(5,c*.35),f*Math.min(3.5,c*.25)]:null}let n=Iy(this.S,i);t.lock=n||0}},Iy=(r,t)=>{let e=t.at>0||t.atid?t.atid:0;if(!e)return 0;let i=r.u.find(n=>n.id===e);return i&&!i.dead&&Vi(i.x-t.x,i.y-t.y)<14?e:0};var Dy=[["you","For you","star"],["atk","Attack","sword"],["mag","Magic","book"],["def","Defense","shield"],["boot","Boots","turn"],["jng","Jungle","skull"]],Ny=[["auto","Auto"],["low","Low"],["mid","Medium"],["high","High"]],Zr=class{constructor(t,e){this.ui=t,this.G=e,this.name=null,this.tab="you",this.sel=null}open(t){if(this.name===t)return this.close();if(this.name=t,this.t0=0,this.ui.an.pop=0,t==="shop"){let e=Sc(this.G.u);this.sel=e?e.goal.n:this.sel||ro[0].n,this.tab="you"}this.ui.press=null,this.ui.dirty=!0,this.G.snd("open")}close(){this.name&&(this.name=null,this.G.snd("close"),this.G.closed())}frame(t){this.t0+=t;let e=this.t0*4|0;if(!this.ui.dirty&&e===this.beat)return;this.beat=e;let i=this.ui;i.begin();let n=i.ease("pop",1,18,0);i.g.fillStyle=`rgba(5,4,7,${.62*n})`,i.g.fillRect(0,0,i.w,i.h),i.zone("dimmer",0,0,i.w,i.h,()=>this.close()),i.g.save(),i.g.translate(0,(1-n)*14),this[this.name](),i.g.restore(),i.end()}head(t,e,i,n,s){let a=this.ui;a.text(n,t+18,e+22,17,{w:800}),s==null||s(t+18+a.width(n,17,"ui",800)+16,e+22),a.round("px",t+i-22,e+21,14,"x",()=>this.close()),a.rule(t+8,e+41,i-16,1)}frameBox(t,e){let i=this.ui,n=(i.sl||0)+10,s=(i.sr||0)+10,a=Math.min(t,i.w-n-s),o=Math.min(e,i.h-16),l=n+(i.w-n-s-a)/2,c=(i.h-o)/2;return i.panel(l,c,a,o,{cut:14,top:"rgba(30,25,29,.97)",bot:"rgba(12,10,13,.98)"}),i.zone("box",l,c,a,o,null),[l,c,a,o]}shop(){let t=this.ui,e=this.G,i=e.u,n=t.g,[s,a,o,l]=this.frameBox(900,560),c=$t[i.h];this.head(s,a,o,"Shop",(g,m)=>{t.glyph("coin",g+8,m,17,"#ffd36a"),t.text(i.gold|0,g+21,m+.5,18,{f:"num",c:"#ffe9b4"})});let h=96,f=Math.min(262,o*.33),u=a+48,p=l-58;Dy.forEach(([g,m,v],b)=>{let _=Math.min(44,(p-25)/6);t.btn("tab"+g,s+10,u+b*(_+5),h,_,m,()=>{this.tab=g,t.sc.shop&&(t.sc.shop.v=0)},{icon:v,on:this.tab===g,size:12,is:14})});let d=s+h+22,x=o-h-f-46;this.tab==="you"?this.plan(d,u,x,p,i,c):this.goods(d,u,x,p,i),this.detail(s+o-f-12,u,f,p,i)}plan(t,e,i,n,s,a){let o=this.ui,l=Sc(s),c=a.build.map(f=>_i[f]),h=24+c.length*62;o.scroll("shop",t,e,i,n,h,f=>{o.text(`A good build for ${a.name}, in order`,t+2,f+10,11.5,{c:Q.dim,w:600}),c.forEach((u,p)=>{let d=f+24+p*62,x=s.inv.includes(u.n),g=this.sel===u.n,m=x?0:vs(s,u).cost;o.zone("pl"+p,t,d,i-6,57,()=>{this.sel=u.n}),o.shape(t,d,i-6,57,8),o.g.fillStyle=g?"rgba(120,88,38,.42)":"rgba(255,240,210,.045)",o.g.fill(),o.g.lineWidth=g?1.3:.7,o.g.strokeStyle=g?Q.gold:Q.faint,o.g.stroke(),o.tile("ic","it_"+u.id,t+7,d+6.5,44,{on:(l==null?void 0:l.goal)===u}),o.text(u.name,t+60,d+17,13,{max:i-150,c:x?Q.goldL:Q.text});let v=t+60;for(let b of u.from){let _=_i[b];o.tile("ic","it_"+b,v,d+28,22,{dim:!x&&!s.inv.includes(_.n),on:this.sel===_.n}),o.zone("pf"+p+b+v,v,d+28,22,22,()=>{this.sel=_.n},{pad:3}),v+=27}x?o.glyph("check",t+i-26,d+28,16,"#9be7a4"):o.text(m,t+i-18,d+28,17,{f:"num",al:"right",c:s.gold>=m?"#ffe9b4":"#a4977c"})})})}goods(t,e,i,n,s){let a=this.ui,o=ro.filter(p=>p.cat===this.tab&&!p.hid),l=[[1,"First pieces"],[2,"Middle pieces"],[3,"Finished"]].map(([p,d])=>[d,o.filter(x=>this.tab==="boot"?x.tier===1==(p===1)&&p<3:x.tier===p)]).filter(p=>p[1].length),c=Math.max(3,Math.floor((i-6)/74)),h=(i-6)/c,f=76,u=l.reduce((p,d)=>p+24+Math.ceil(d[1].length/c)*f,0);a.scroll("shop",t,e,i,n,u,p=>{let d=p;for(let[x,g]of l)a.text(x,t+2,d+11,11.5,{c:Q.dim}),d+=22,g.forEach((m,v)=>{let b=t+v%c*h,_=d+(v/c|0)*f,M=s.inv.includes(m.n),w=this.sel===m.n,y=vs(s,m).cost,S=s.gold>=y;a.zone("g"+m.n,b,_,h,f-2,()=>{this.sel=m.n});let C=46;a.tile("ic","it_"+m.id,b+(h-C)/2,_+2,C,{on:w,dim:!S&&!M&&!w}),M&&a.glyph("check",b+h/2+C/2-5,_+7,12,"#9be7a4"),a.text(y,b+h/2,_+60,14,{f:"num",al:"center",c:S?"#ffe9b4":"#a4977c"})}),d+=Math.ceil(g.length/c)*f+2})}detail(t,e,i,n,s){let a=this.ui,o=a.g,l=this.sel?On(this.sel):null;a.panel(t,e,i,n,{cut:9,trim:0,top:"rgba(40,33,34,.6)",bot:"rgba(18,15,18,.7)"});let c=66,h=38;if(l){a.tile("ic","it_"+l.id,t+11,e+11,50,{on:1}),a.text(l.name,t+70,e+24,14.5,{w:800,max:i-80}),a.text(`${l.cost} gold`,t+70,e+43,14,{f:"num",w:600,c:Q.gold});let p=e+n-c-h-12,d=p-(e+68)-4,x=Object.entries(l.stats),g=l.text?a.lines(l.text,i-26,11.5):[],m=x.length*17+(g.length?6+g.length*16.5:0)+(l.from.length?40:0);a.scroll("det",t+4,e+66,i-8,d,m,w=>{let y=w+9;for(let[S,C]of x){let[A,P]=v0(S,C);a.text(A,t+13,y,12,{c:Q.dim,w:600}),a.text(P,t+i-16,y,15,{f:"num",w:600,al:"right"}),y+=17}if(g.length){y+=4;for(let S of g)a.text(S,t+13,y,11.5,{w:400,c:"#e8dcc2",sh:0}),y+=16.5}if(l.from.length){y+=12,a.text("Made from",t+13,y,11,{c:Q.dim});let S=t+84;l.from.forEach((C,A)=>{a.tile("ic","it_"+C,S,y-14,28,{dim:!s.inv.includes(_i[C].n)}),a.zone("mf"+A,S,y-14,28,28,()=>{this.sel=_i[C].n}),S+=34})}});let v=s.inv.indexOf(l.n),b=_s(s,l),_=vs(s,l).cost;v>=0&&this.slot!=null&&s.inv[this.slot]===l.n?a.btn("sell",t+10,p,i-20,h,`Sell for ${pd(l.n)}`,()=>{this.G.order([11,this.slot]),this.slot=null},{size:14}):a.btn("buy",t+10,p,i-20,h,b===""?`Buy for ${_}`:b==="gold"?`${Math.ceil(_-s.gold)} more gold`:b==="have"?"You own this":b==="boot"?"One pair of boots is enough":"Your bag is full",()=>this.G.order([10,l.n]),{kind:"gold",dis:b!=="",size:14.5,snd:"buy"})}let f=Math.min(34,(i-20-25)/6),u=e+n-56;a.text("Your bag",t+12,u,10.5,{c:Q.dim});for(let p=0;p<6;p++){let d=s.inv[p],x=t+10+p*(f+(i-20-f*6)/5);a.tile("ic",d?"it_"+On(d).id:null,x,u+11,f,{on:this.slot===p&&d}),d&&a.zone("bag"+p,x,u+11,f,f,()=>{this.sel=d,this.slot=this.slot===p?null:p})}this.slot!=null&&!s.inv[this.slot]&&(this.slot=null)}board(){let t=this.ui,e=this.G,i=e.S,n=e.me,[s,a,o,l]=this.frameBox(800,380);this.head(s,a,o,"Score",(_,M)=>t.text(Ya(i.tick/30),_,M+.5,17,{f:"num",w:600,c:Q.dim}));let c=[["K / D",.36],["Creeps",.45],["Gold",.54],["Damage",.635],["Towers",.725]];for(let[_,M]of c)t.text(_,s+o*M,a+54,10.5,{al:"center",c:Q.dim});t.text("Items",s+o*.885,a+54,10.5,{al:"center",c:Q.dim}),[n,1-n].forEach((_,M)=>{let w=i.u[_],y=$t[w.h],S=a+64+M*62,C=M?Q.red:Q.blue;t.shape(s+10,S,o-20,56,8),t.g.fillStyle=M?"rgba(110,30,22,.24)":"rgba(26,60,120,.26)",t.g.fill(),t.g.fillStyle=C,t.g.fillRect(s+10,S+8,2,48),t.g.save(),t.shape(s+20,S+5,46,46,8),t.g.clip(),t.icon("pt",y.key,s+20,S+5,46,46,{a:w.dead?.4:1}),t.g.restore(),t.text(M?e.names[1]:e.names[0],s+76,S+19,13,{w:800,max:o*.2}),t.text(`${y.name}, level ${w.lv}`,s+76,S+38,11,{c:Q.dim,max:o*.22});let A=[`${w.kk} / ${w.kd}`,w.lh,w.made|0,w.dmg|0,w.tdm|0];c.forEach(([,P],F)=>t.text(A[F],s+o*P,S+28,17,{f:"num",w:600,al:"center"}));for(let P=0;P<6;P++)t.tile("ic",w.inv[P]?"it_"+On(w.inv[P]).id:null,s+o*.785+P*27,S+16,24)});let h=i.u[n],f=$t[h.h],u=a+196;this.sk=this.sk??0,t.rule(s+8,u-4,o-16,.8);for(let _=0;_<5;_++){let w=s+18+_*52,y=_===0?f.key+"_"+f.skills[0].key:_<4?f.key+"_"+Fi(h,_-1).key:$r(h.sp);t.tile("ic",y,w,u+10,44,{on:this.sk===_}),t.zone("sk"+_,w,u+10,44,44,()=>{this.sk=_})}let p=this.sk,d=p===0?f.skills[0]:p<4?Fi(h,p-1):ui[h.sp],x=p>0&&p<4?Math.max(1,h.sk[p-1]):1;t.text(d.name,s+18,u+72,14,{w:800}),t.text(p===0?"Always on":p===4?"Battle spell":h.sk[p-1]?"Level "+x:"Not learned yet",s+26+t.width(d.name,14,"ui",800),u+72.5,11,{c:Q.dim}),t.wrap(p===4?d.text:bc(d,x,h),s+18,u+82,o*.62,12,{c:"#e2d6be"});let g=s+o*.7,m=o*.27,v=h.s;[["Attack",v.ad|0],["Magic",v.ap|0],["Armor",v.ar|0],["Magic armor",v.mr|0],["Attack speed",(v.bas*(1+v.as/100)).toFixed(2)],["Crit chance",(v.cc|0)+"%"],["Lifesteal",(v.ls|0)+"%"],["Faster skills",(v.cdr|0)+"%"],["Speed",Math.round(v.ms*(1+v.msp/100)*20)]].forEach(([_,M],w)=>{let y=u+14+w*17.4;t.text(_,g,y,11,{c:Q.dim}),t.text(M,g+m,y,14,{f:"num",w:600,al:"right"})})}settings(){let t=this.ui,e=this.G,i=e.set,n=!!e.S,[s,a,o,l]=this.frameBox(620,384);this.head(s,a,o,n&&e.paused?"Paused":"Settings");let c=s+o*.5,h=s+20,f=c+14,u=o*.5-34,p=a+60,d=(m,v,b)=>t.text(m,v,b,12.5,{});d("Music",h,p),t.slider("mus",h+92,p,u-96,i.music,(m,v)=>e.saveSet({music:m},v)),d("Sounds",h,p+36),t.slider("sfx",h+92,p+36,u-96,i.sfx,(m,v)=>{e.saveSet({sfx:m},v),v===2&&e.snd("gold")}),d("Buttons",h,p+72),t.slider("btn",h+92,p+72,u-96,(i.btn-.8)/.45,(m,v)=>e.saveSet({btn:Math.round((.8+m*.45)*100)/100},v)),d("Camera",h,p+108),t.slider("cam",h+92,p+108,u-96,(i.cam-.85)/.4,(m,v)=>e.saveSet({cam:Math.round((.85+m*.4)*100)/100},v)),t.text("near",h+92,p+126,9.5,{c:Q.dim}),t.text("far",h+u-4,p+126,9.5,{c:Q.dim,al:"right"});let x=(m,v,b,_)=>{let M=p+m*36;d(v,f,M-(_?6:0)),_&&t.text(_,f,M+9,9.5,{c:Q.dim,w:400,sh:0}),t.toggle("t"+b,f+u-42,M,i[b],w=>e.saveSet({[b]:w},2))};x(0,"Tips","tips"),x(1,"Shake","shake","The camera kicks on big hits"),x(2,"Quick cast","quick","Keys fire at once, no aiming"),x(3,"Frame count","fps"),p+=152,d("Picture",h,p),Ny.forEach(([m,v],b)=>t.btn("q"+m,h+92+b*92,p-14,86,28,v,()=>e.saveSet({quality:m},2),{on:i.quality===m,size:12})),t.text(n?"Picture changes start with the next match.":"Auto measures your device and settles by itself.",h+92,p+26,10,{c:Q.dim,w:400,sh:0});let g=a+l-52;n?this.sure?(t.text("Give up and lose this match?",h,g+19,13,{c:"#ffb3a6"}),t.btn("gu2",s+o-236,g,104,38,"Give up",()=>{this.sure=0,this.close(),e.order([14])},{size:13.5,c:"#ff9b8c"}),t.btn("gu3",s+o-124,g,104,38,"Keep going",()=>{this.sure=0},{kind:"gold",size:13.5})):(t.btn("gu",h,g,120,38,"Give up",()=>{this.sure=1},{size:13.5}),t.btn("res",s+o-180,g,160,38,e.paused?"Resume":"Back to the match",()=>this.close(),{kind:"gold",size:13.5})):(document.fullscreenEnabled!==!1&&e.fullscreen&&t.btn("fs",h,g,150,38,"Full screen",()=>e.fullscreen(),{icon:"full",size:13}),t.btn("ok",s+o-140,g,120,38,"Done",()=>this.close(),{kind:"gold",size:14}))}};var In=(r,t)=>$t[r]={id:r,...t},gi=r=>r.k===B.HERO,Kr=r=>r.k===B.TOWER||r.k===B.CORE,ge=(r,t)=>$t[r.h].skills[t];var It=(r,t,e)=>r.ev.push({k:"fx",f:t,...e}),ji=(r,t)=>qe(r,t.src);In(0,{key:"onyx",name:"Onyx",title:"the Long Shot",role:"Marksman",kind:"Ranged",weapon:"War bow",hard:2,bars:[8,3,5,5],base:{hp:2140,mp:430,ad:118,ar:17,mr:15,as:.88,ms:4.35,hpr:7,mpr:4,range:5.9},grow:{hp:129,mp:60,ad:9.6,ar:3.1,mr:2,as:2.3,hpr:.6,mpr:.4},shot:17,wind:.34,build:["boots_as","cuts","grin","storm","splitter","drink"],spell:0,skills:[{key:"p",name:"Dead Aim",text:"Every fourth arrow is a broadhead: it deals {m}% more and slows by 25% for 1 s. Arrows deal 10% more to anyone over 4.5 steps away.",n:{m:55}},{key:"rico",name:"Ricochet",text:"A heavy arrow for {d} damage. It springs off the first enemy to two more nearby for 70% of that.",cast:"dir",range:8.5,ind:["line",.4],cd:[9,-.6],mp:[55,6],wind:.22,n:{d:[190,45]},r:{d:{ad:.75}},fire(r,t,e,i){Ui(r,t,{h:"rico",dx:i.dx,dy:i.dy,sp:19,r:.4,left:8.5,lv:e,z:1})}},{key:"fade",name:"Fade",text:"Fade into your coat for {s} s: enemies can\u2019t see you unless they\u2019re close, and you move 30% faster. Your next arrow deals {d} more.",cast:"self",cd:[15,-1],mp:[60,5],wind:0,quiet:1,any:1,n:{s:[2.6,.25],d:[90,30]},r:{d:{ad:.35}},fire(r,t,e){ae(r,t,t,"camo",le(this,"s",e)),ae(r,t,t,"ms",le(this,"s",e),30),ae(r,t,t,"fadehit",le(this,"s",e)+1.5,Jt(t,this,"d",e)),It(r,"puff",{x:t.x,y:t.y,c:"dark"})}},{key:"long",name:"Long Shot",text:"Plant your feet, then loose one arrow a very long way. It flies through creeps and hits the first hero for {d} damage plus {m}% of their missing HP. The kick throws you back.",cast:"dir",range:22,ind:["line",.5],cd:[34,28,22],mp:[100,10],wind:.95,tail:.25,n:{d:[420,180],m:[14,4]},r:{d:{ad:1.25}},fire(r,t,e,i){Ui(r,t,{h:"long",dx:i.dx,dy:i.dy,sp:34,r:.5,left:22,lv:e,z:1,big:1,pierce:99}),yr(r,t,-i.dx,-i.dy,1.8,13,{h:"recoil"}),t.f=mr(i.dy,i.dx)}}],basic(r,t,e,i){t.p.n=(t.p.n||0)+1,t.p.n>=4&&(t.p.n=0,i.mul+=.55,he(r,t,e,"slow",1,.25),It(r,"broad",{x:e.x,y:e.y})),re(t,e)>4.5&&(i.mul*=1.1);let n=li(t,"fadehit");n&&(i.x=n.v,cn(t,"fadehit"))}});Di.rico={hit(r,t,e){let i=qe(r,t.src),n=ge(i,1);te(r,i,e,Jt(i,n,"d",t.lv),0,{skill:1}),t.end=1;let s=e,a=[e.id];for(let o=0;o<2;o++){let l=Te(r,i,s.x,s.y,4.6).find(c=>!a.includes(c.id));if(!l)break;a.push(l.id),Ui(r,i,{h:"rico2",x:s.x,y:s.y,tg:l.id,sp:17,dl:3+o*7,lv:t.lv,z:1}),s=l}}};Di.rico2={hit(r,t,e){let i=qe(r,t.src);te(r,i,e,Jt(i,ge(i,1),"d",t.lv)*.7,0,{skill:1})}};Di.long={hit(r,t,e){let i=qe(r,t.src),n=ge(i,3),s=Jt(i,n,"d",t.lv);if(!gi(e))return void te(r,i,e,s*.6,0,{skill:1});te(r,i,e,s+(e.mhp-e.hp)*le(n,"m",t.lv)/100,0,{skill:1}),he(r,i,e,"slow",1.5,.4),It(r,"longhit",{x:e.x,y:e.y,dx:t.dx,dy:t.dy}),t.end=1}};In(1,{key:"ken",name:"Ken",title:"the Trapper",role:"Marksman",kind:"Ranged",weapon:"Throwing hatchets",hard:2,bars:[7,4,7,4],base:{hp:2240,mp:420,ad:120,ar:19,mr:15,as:.86,ms:4.4,hpr:7,mpr:4,range:5.2},grow:{hp:138,mp:55,ad:9.4,ar:3.3,mr:2,as:2,hpr:.6,mpr:.4},shot:13,wind:.36,build:["boots_as","kingbreaker","oath","storm","splitter","drink"],spell:0,skills:[{key:"p",name:"Old Tracks",text:"Hatchets deal {m}% more to anyone slowed, rooted or stunned, and you run 20% faster toward the hunt for 1.5 s.",n:{m:25}},{key:"net",name:"Snare Net",text:"Throw a weighted net. The first enemy it catches takes {d} damage and can\u2019t move for {s} s.",cast:"dir",range:8,ind:["line",.6],cd:[11,-.7],mp:[60,6],wind:.24,n:{d:[170,40],s:[1.1,.08]},r:{d:{ad:.6}},fire(r,t,e,i){Ui(r,t,{h:"net",dx:i.dx,dy:i.dy,sp:14,r:.6,left:8,lv:e,z:1})}},{key:"toss",name:"Big Throw",text:"Heave a boulder onto a spot. It lands for {d} damage and slows by 45% for 1.5 s.",cast:"point",range:7,ind:["circle",1.9],cd:[9,-.6],mp:[60,6],wind:.32,n:{d:[230,50]},r:{d:{ad:.7}},fire(r,t,e,i){It(r,"boulder",{x:t.x,y:t.y,x2:i.ax,y2:i.ay,T:Ve(.62)}),Pi(r,t,{h:"mark",x:i.ax,y:i.ay,r:1.9,secs:.62,lv:e}),na(r,t,.62,"kenland",{x:i.ax,y:i.ay,lv:e})}},{key:"slide",name:"Rockslide",text:"Whistle down a rockslide along your aim. Three boulders roll one after another, each dealing {d} damage and throwing enemies up.",cast:"dir",range:14,ind:["line",1.7],cd:[42,36,30],mp:[110,15],wind:.5,tail:.2,n:{d:[230,90]},r:{d:{ad:.65}},fire(r,t,e,i){for(let n=0;n<3;n++){let s=(n-1)*1.05;Ui(r,t,{h:"slide",x:t.x-i.dx*1.5-i.dy*s,y:t.y-i.dy*1.5+i.dx*s,dx:i.dx,dy:i.dy,sp:9.5,acc:5,r:1.05,left:15.5,dl:2+n*8,lv:e,pierce:99,n,big:1})}}}],basic(r,t,e,i){e.m&&(e.m.slow||e.m.root||e.m.stun)&&(i.mul+=.25,ae(r,t,t,"ms",1.5,20))}});Di.net={hit(r,t,e){let i=qe(r,t.src),n=ge(i,1);te(r,i,e,Jt(i,n,"d",t.lv),0,{skill:1}),he(r,i,e,"root",le(n,"s",t.lv))&&ae(r,i,e,"netted",le(n,"s",t.lv)),ae(r,i,e,"ground",le(n,"s",t.lv)),It(r,"nethit",{x:e.x,y:e.y})}};yn.mark={tick(){}};vi.kenland=(r,t,e)=>{let i=ge(t,2);It(r,"boulderhit",{x:e.x,y:e.y,r:1.9});for(let n of Te(r,t,e.x,e.y,1.9))te(r,t,n,Jt(t,i,"d",e.lv),0,{skill:1,aoe:1}),he(r,t,n,"slow",1.5,.45)};Di.slide={hit(r,t,e){let i=qe(r,t.src);te(r,i,e,Jt(i,ge(i,3),"d",t.lv),0,{skill:1,aoe:1}),he(r,i,e,"air",.55),It(r,"slidehit",{x:e.x,y:e.y})},stop(r,t){It(r,"boulderhit",{x:t.x,y:t.y,r:1})}};In(2,{key:"emman",name:"Emman",title:"the Poacher",role:"Fighter",kind:"Melee",weapon:"Felling axe",hard:2,bars:[7,6,6,5],base:{hp:2460,mp:400,ad:124,ar:23,mr:15,as:.84,ms:4.55,hpr:10,mpr:4,range:1.9},grow:{hp:159,mp:50,ad:9.6,ar:3.7,mr:2.4,as:1.8,hpr:.9,mpr:.4},wind:.38,build:["boots_ar","drum","drink","sundown","dawn","splitter"],spell:5,skills:[{key:"p",name:"Fresh Trail",text:"Axe swings hit everyone in front and leave a bleed: {b} damage over 3 s, up to 5 deep. At 5 he smells blood: 30% attack speed and 14% lifesteal for 4 s.",n:{b:"9 + 5 a level"}},{key:"trap",name:"Bear Trap",text:"Toss an iron trap. The first enemy to step in takes {d} damage and is held for {s} s. Two traps can wait for up to 30 s.",cast:"point",range:5.5,ind:["circle",.9],cd:[10,-.6],mp:[50,5],wind:.2,n:{d:[180,45],s:[1,.07]},r:{d:{ad:.6}},fire(r,t,e,i){let n=r.zn.filter(s=>s.h==="trap"&&s.src===t.id);n.length>=2&&(n[0].on=0),It(r,"toss",{x:t.x,y:t.y,x2:i.ax,y2:i.ay,T:9,w:"trap"}),Pi(r,t,{h:"trap",x:i.ax,y:i.ay,r:.95,secs:30,lv:e})}},{key:"drive",name:"The Drive",text:"Charge ahead with your shoulder. Hits everyone on the way for {d} damage and stuns the first hero for 0.7 s. Your next swing comes at once.",cast:"dir",range:5,ind:["line",.8],cd:[11,-.8],mp:[55,5],wind:.08,moves:1,n:{d:[190,45]},r:{d:{ad:.7}},fire(r,t,e,i){yr(r,t,i.dx,i.dy,5,15,{h:"drive",lv:e}),t.cast=null}},{key:"bear",name:"Loose the Catch",text:"Open the cage. A brown bear hunts the nearest enemy for {s} s: its pounce stuns for 0.8 s and each maul deals {d} damage.",cast:"self",cd:[48,42,36],mp:[100,10],wind:.45,n:{s:[10,1.5],d:[120,50]},r:{d:{ad:.45}},fire(r,t,e){let i=1300+e*700+t.mhp*.2;sa(r,t,{n:"bear",x:t.x+_n(t.f)*1.4,y:t.y+vn(t.f)*1.4,hp:i,ar:40,mr:40,ms:6.4,range:1.5,r:.8,ad:1,rate:1.05,secs:le(this,"s",e),lv:e}),It(r,"roar",{x:t.x,y:t.y})}}],attack(r,t,e){let i=_n(t.f),n=vn(t.f);r.ev.push({k:"hit",u:e.id,by:t.id,x:e.x,y:e.y}),Js(r,t,e);for(let s of dd(r,t,2.1,1.1,i,n))s!==e&&s.id!==e.id&&Js(r,t,s,.5,1)},basic(r,t,e,i,n){if(Kr(e))return;let s=li(e,"bleed"),a=Math.min(5,(s?s.n||1:0)+1),o=ae(r,t,e,"bleed",3,a*(9+5*t.lv)/3);o&&(o.n=a),a>=5&&gi(e)&&(ae(r,t,t,"as",4,30),ae(r,t,t,"blood",4)),li(t,"blood")&&Ks(r,t,t.s.ad*.14,!0)}});yn.trap={each(r,t){if(t.age<12)return;let e=ji(r,t),i=e&&Te(r,e,t.x,t.y,t.r-.15).find(s=>!Kr(s));if(!i)return;t.on=0;let n=ge(e,1);te(r,e,i,Jt(e,n,"d",t.lv),0,{skill:1}),he(r,e,i,"root",le(n,"s",t.lv)),ae(r,e,i,"ground",1),ae(r,e,i,"trapped",le(n,"s",t.lv)),ae(r,e,i,"reveal",2),It(r,"trapsnap",{x:i.x,y:i.y})}};vi.drive=(r,t,e)=>{for(let i of Te(r,t,t.x+_n(t.f)*.5,t.y+vn(t.f)*.5,.9))if(!e.hits.includes(i.id)){if(e.hits.push(i.id),te(r,t,i,Jt(t,ge(t,2),"d",e.lv),0,{skill:1,aoe:1}),gi(i)){he(r,t,i,"stun",.7),It(r,"bash",{x:i.x,y:i.y}),t.dash=null,t.ac=0;return}he(r,t,i,"air",.4)}};vi.driveEnd=(r,t)=>{t.ac=0};vi.pet_bear=(r,t,e)=>{let i=qe(r,t.tgt);if(!di(i)||!Qe(i,t.t)||re(i,t)>11){let n=Te(r,t,t.x,t.y,9).filter(s=>Qe(s,t.t)&&!(s.k===B.MON&&!s.tgt));i=n.find(gi)||n[0],t.tgt=i?i.id:0}else if(!gi(i)&&r.tick%20===0){let n=lo(r,e);di(n)&&Qe(n,t.t)&&re(n,t)<8&&(t.tgt=n.id)}if(!i){re(t,e)>2.4&&fo(t,e.x-t.x,e.y-t.y,t.s.ms/xs);return}if(t.dash){t.x+=t.dash.vx,t.y+=t.dash.vy,t.mv=1,--t.dash.t<=0&&(t.dash=null,re(t,i)<2.4&&(te(r,t,i,Jt(e,ge(e,3),"d",t.lv)*1.2,0,{skill:1}),he(r,e,i,"stun",.8),It(r,"bash",{x:i.x,y:i.y})));return}if(gi(i)&&!t.xt&&re(t,i)<5&&re(t,i)>1.6&&!t.m.stun){t.xt=1;let n=10;t.dash={t:n,T:n,vx:(i.x-t.x)/n,vy:(i.y-t.y)/n,hop:1},t.f=mr(i.y-t.y,i.x-t.x),r.ev.push({k:"pounce",u:t.id});return}ra(r,t,i,n=>{te(r,t,n,Jt(e,ge(e,3),"d",t.lv),0,{skill:1}),r.ev.push({k:"hit",u:n.id,by:t.id,x:n.x,y:n.y})})};In(3,{key:"bourbon",name:"Bourbon",title:"the Titan",role:"Tank",kind:"Melee",weapon:"Stone fists",hard:1,bars:[4,9,9,3],base:{hp:2650,mp:430,ad:116,ar:26,mr:17,as:.78,ms:4.3,hpr:11,mpr:4.5,range:1.8},grow:{hp:185,mp:55,ad:7.8,ar:4.2,mr:2.8,as:1.2,hpr:1,mpr:.4},wind:.42,build:["boots_ar","ember","bramble","gravel","bulwark","heartwood"],spell:4,skills:[{key:"p",name:"Moss and Stone",text:"After {t} s without being hit, stone grows over him: a shield of {v}% max HP. His fists deal 3% of his max HP more while it holds.",n:{t:7,v:9}},{key:"lash",name:"Root Lash",text:"Roots tear up in a line for {d} damage and hold everyone they reach for {s} s.",cast:"dir",range:6.5,ind:["line",.8],cd:[11,-.7],mp:[60,6],wind:.35,n:{d:[200,45],s:[.9,.07]},r:{d:{hp:.04,ap:.5}},fire(r,t,e,i){Ui(r,t,{h:"lash",dx:i.dx,dy:i.dy,sp:12,r:.8,left:6.5,lv:e,pierce:99,big:1})}},{key:"wall",name:"Earth Wall",text:"Raise a wall of rock for {s} s. It stops people and shots, and throws up anyone standing there for {d} damage.",cast:"point",range:5,ind:["wall",2.4],cd:[15,-.9],mp:[70,5],wind:.25,n:{d:[170,40],s:[2.8,.2]},r:{d:{hp:.03,ap:.5}},fire(r,t,e,i){let s=-i.dy,a=i.dx,o=le(this,"s",e);r.wl.push({id:r.next++,t:t.t,x1:i.ax-s*2.4,y1:i.ay-a*2.4,x2:i.ax+s*2.4,y2:i.ay+a*2.4,r:.5,left:Ve(o),T:Ve(o)});for(let l of ho(r,t,i.ax-s*2.4,i.ay-a*2.4,i.ax+s*2.4,i.ay+a*2.4,1))te(r,t,l,Jt(t,this,"d",e),1,{skill:1,aoe:1}),he(r,t,l,"air",.6);It(r,"wallup",{x:i.ax,y:i.ay,dx:s,dy:a})}},{key:"last",name:"The Last Stone",text:"Bourbon brings the floor down. For 2 s the ground around him breaks for {d} damage each half second and slows by 40%; then it bursts, stunning for {s} s. He takes 40% less while it lasts and three little stones get up to help.",cast:"self",cd:[52,46,40],mp:[120,10],wind:.35,tail:2,solid:1,ind:["self",4.6],n:{d:[90,45],s:[1.1,.2]},r:{d:{hp:.02,ap:.3}},fire(r,t,e){ae(r,t,t,"dr",2.1,.4),ae(r,t,t,"free",2.05),Pi(r,t,{h:"last",x:t.x,y:t.y,r:4.6,secs:2,every:.5,lv:e})}}],tick(r,t){r.tick%5||(t.ld>Ve(7)&&!li(t,"mossed")&&(xr(r,t,t,t.mhp*.09,60,"moss"),ae(r,t,t,"mossed",60),It(r,"moss",{x:t.x,y:t.y})),li(t,"mossed")&&!t.st.some(e=>e.k==="shield"&&e.x==="moss")&&cn(t,"mossed"))},basic(r,t,e,i){li(t,"mossed")&&(i.x=t.mhp*.03,i.xt=1)}});Di.lash={hit(r,t,e){let i=qe(r,t.src),n=ge(i,1);te(r,i,e,Jt(i,n,"d",t.lv),1,{skill:1,aoe:1}),he(r,i,e,"root",le(n,"s",t.lv)),ae(r,i,e,"rooted",le(n,"s",t.lv)),It(r,"lashhit",{x:e.x,y:e.y})}};yn.last={tick(r,t){let e=ji(r,t);if(e){It(r,"quake",{x:t.x,y:t.y,r:t.r,n:t.age});for(let i of Te(r,e,t.x,t.y,t.r))te(r,e,i,Jt(e,ge(e,3),"d",t.lv),1,{skill:1,aoe:1}),he(r,e,i,"slow",.7,.4)}},end(r,t){let e=ji(r,t);if(!(!e||e.dead)){It(r,"lastburst",{x:t.x,y:t.y,r:t.r});for(let i of Te(r,e,t.x,t.y,t.r))te(r,e,i,Jt(e,ge(e,3),"d",t.lv)*1.4,1,{skill:1,aoe:1}),he(r,e,i,"air",.4),he(r,e,i,"stun",le(ge(e,3),"s",t.lv));for(let i=0;i<3;i++){let n=e.f+(i-1)*1.1;sa(r,e,{n:"little",x:e.x+_n(n)*1.5,y:e.y+vn(n)*1.5,hp:380+e.mhp*.12,ar:30,mr:30,ms:4.8,range:1.1,r:.36,ad:20+e.lv*5+e.mhp*.008,rate:.9,secs:9,lv:t.lv})}}}};vi.pet_little=(r,t,e)=>{let i=qe(r,t.tgt);if(!di(i)||!Qe(i,t.t)||re(i,t)>7){let n=Te(r,t,t.x,t.y,5.5,{build:1}).filter(s=>Qe(s,t.t)&&!(s.k===B.MON&&!s.tgt)&&!(Kr(s)&&co(r,s)));i=n.find(gi)||n[0],t.tgt=i?i.id:0}if(!i){re(t,e)>2&&fo(t,e.x-t.x,e.y-t.y,t.s.ms/xs);return}ra(r,t,i,n=>{te(r,t,n,t.s.ad,1,{proc:1}),r.ev.push({k:"hit",u:n.id,by:t.id,x:n.x,y:n.y})})};In(4,{key:"harry",name:"Harry",title:"the Angler",role:"Tank",kind:"Melee",weapon:"Rod and storm lantern",hard:2,bars:[5,8,8,4],base:{hp:2580,mp:440,ad:114,ar:24,mr:17,as:.82,ms:4.35,hpr:10,mpr:4.5,range:2.7},grow:{hp:176,mp:55,ad:7.8,ar:3.9,mr:2.7,as:1.4,hpr:1,mpr:.4},wind:.42,magic:1,apb:.4,build:["boots_mr","ember","bulwark","mantle","heartwood","seal"],spell:0,skills:[{key:"p",name:"Lamplight",text:"His lantern shows hidden enemies within 4 steps and scorches everyone there for {d} damage a second. A hook that lands makes it burn twice as hot for 3 s.",n:{d:"12 + 3 a level + 0.5% max HP"}},{key:"reel",name:"Reel In",text:"Cast the hook a long way. It drags the first enemy back to you for {d} damage and stuns for {s} s.",cast:"dir",range:8.8,ind:["line",.45],cd:[14,-.8],mp:[70,5],wind:.32,tail:.3,n:{d:[210,45],s:[.5,.05]},r:{d:{hp:.03,ap:.6}},fire(r,t,e,i){Ui(r,t,{h:"reel",dx:i.dx,dy:i.dy,sp:17,r:.45,left:8.8,lv:e,wall:1,z:1})}},{key:"gill",name:"Gill Net",text:"Cast a wide net. Everyone under it takes {d} damage, is slowed by 50% for {s} s and can\u2019t dash.",cast:"point",range:5.5,ind:["circle",2.3],cd:[11,-.6],mp:[60,5],wind:.28,n:{d:[170,40],s:[1.6,.12]},r:{d:{hp:.025,ap:.6}},fire(r,t,e,i){It(r,"toss",{x:t.x,y:t.y,x2:i.ax,y2:i.ay,T:10,w:"gill"}),Pi(r,t,{h:"mark",x:i.ax,y:i.ay,r:2.3,secs:.34,lv:e}),na(r,t,.34,"gill",{x:i.ax,y:i.ay,lv:e})}},{key:"flood",name:"Flood Tide",text:"The tide comes in around him for 3.5 s and moves with him: {d} damage each half second, a 35% slow and a steady pull. It ends in a wave that throws everyone up. He gains a shield of {v} + 12% max HP.",cast:"self",cd:[48,42,36],mp:[110,10],wind:.4,ind:["self",4.4],n:{d:[65,30],v:[260,170]},r:{d:{hp:.01,ap:.3}},fire(r,t,e){xr(r,t,t,le(this,"v",e)+t.mhp*.12,4,"tide"),Pi(r,t,{h:"flood",x:t.x,y:t.y,r:4.4,secs:3.5,every:.5,lv:e,fol:1})}}],tick(r,t){if(r.tick%10)return;let e=li(t,"hot")?2:1;for(let i of Te(r,t,t.x,t.y,3.2))te(r,t,i,(12+3*t.lv+t.mhp*.005)/3*e,1,{dot:1}),gi(i)&&ae(r,t,i,"reveal",.5)}});Di.reel={hit(r,t,e){let i=qe(r,t.src),n=ge(i,1);if(te(r,i,e,Jt(i,n,"d",t.lv),1,{skill:1}),ae(r,i,i,"hot",3),It(r,"hooked",{x:e.x,y:e.y,u:e.id,by:i.id}),!Qc(e)||e.k===B.MON&&e.n===Xt.BOSS||e.k===B.CREEP&&e.n===4||e.m.free||e.m.ut)return;let s=re(e,i)||1,a=Math.max(0,s-1.3);e.dash=null,he(r,i,e,"stun",a/16+le(n,"s",t.lv)),gi(e)?(e.dash={t:Math.max(1,Math.round(a/16*xs)),T:9,vx:0,vy:0,h:"reeled",over:1,solid:1,stop:0,hop:0,lv:1,hits:[],w:1,n:i.id},e.dash.vx=(i.x-e.x)/s*(a/e.dash.t),e.dash.vy=(i.y-e.y)/s*(a/e.dash.t)):(e.x=i.x+(e.x-i.x)/s*1.4,e.y=i.y+(e.y-i.y)/s*1.4,e.k===B.MON&&(e.tgt=i.id))}};vi.reeled=()=>{};vi.gill=(r,t,e)=>{let i=ge(t,2);It(r,"gillhit",{x:e.x,y:e.y,r:2.3});for(let n of Te(r,t,e.x,e.y,2.3))te(r,t,n,Jt(t,i,"d",e.lv),1,{skill:1,aoe:1}),he(r,t,n,"slow",le(i,"s",e.lv),.5),ae(r,t,n,"ground",le(i,"s",e.lv)),ae(r,t,n,"netted",le(i,"s",e.lv))};yn.flood={each(r,t){let e=ji(r,t);if(e)for(let i of Te(r,e,t.x,t.y,t.r)){if(i.m.free||i.k===B.MON&&i.n===Xt.BOSS)continue;let n=re(i,e);n>1.4&&(i.x+=(e.x-i.x)/n*.035,i.y+=(e.y-i.y)/n*.035)}},tick(r,t){let e=ji(r,t);if(e)for(let i of Te(r,e,t.x,t.y,t.r))te(r,e,i,Jt(e,ge(e,3),"d",t.lv),1,{skill:1,aoe:1}),he(r,e,i,"slow",.7,.35)},end(r,t){let e=ji(r,t);if(!(!e||e.dead)){It(r,"floodend",{x:t.x,y:t.y,r:t.r});for(let i of Te(r,e,t.x,t.y,t.r))te(r,e,i,Jt(e,ge(e,3),"d",t.lv)*1.6,1,{skill:1,aoe:1}),he(r,e,i,"air",.8)}}};In(5,{key:"shade",name:"Shade",title:"the Hush",role:"Assassin",kind:"Melee",weapon:"Crow-feather sickles",hard:3,bars:[9,3,4,8],base:{hp:2240,mp:420,ad:122,ar:19,mr:15,as:.92,ms:4.65,hpr:8,mpr:4,range:1.7},grow:{hp:142,mp:50,ad:10,ar:3.2,mr:2,as:2,hpr:.7,mpr:.4},wind:.3,build:["boots_cd","shears","oath","sundown","splitter","drink"],spell:6,skills:[{key:"p",name:"Hush",text:"Cuts from behind deal {m}% more. Every creep or monster you finish gives back 3% of missing HP, a hero 12% of max HP.",n:{m:30}},{key:"snuff",name:"Snuff",text:"Throw a black feather for {d} damage. It marks for 4 s; your next cut on the mark deals {b} more and gives back 45% of this cooldown.",cast:"dir",range:7,ind:["line",.4],cd:[8,-.5],mp:[45,4],wind:.16,walk:1,n:{d:[185,46],b:[105,32]},r:{d:{ad:.7},b:{ad:.45}},fire(r,t,e,i){Ui(r,t,{h:"snuff",dx:i.dx,dy:i.dy,sp:18,r:.4,left:7,lv:e,z:1})}},{key:"behind",name:"Behind You",text:"Step out of the dark behind an enemy: {d} damage and a 35% slow for 1 s.",cast:"unit",range:5.4,cd:[12,-.8],mp:[55,4],wind:.05,moves:1,n:{d:[210,50]},r:{d:{ad:.9}},fire(r,t,e,i){let n=i.tgt;if(!di(n))return;let s=gi(n)?n.f:mr(n.y-t.y,n.x-t.x);It(r,"feathers",{x:t.x,y:t.y}),uo(r,t,n.x-_n(s)*1.15,n.y-vn(s)*1.15),t.f=mr(n.y-t.y,n.x-t.x),t.ac=0,te(r,t,n,Jt(t,this,"d",e),0,{skill:1}),he(r,t,n,"slow",1,.35),It(r,"feathers",{x:t.x,y:t.y}),It(r,"cut",{x:n.x,y:n.y,a:t.f})}},{key:"vanish",name:"Vanish",text:"Gone in smoke for {s} s: nobody can see you and you move 40% faster. The first cut out of hiding deals {d} plus {m}% of missing HP and silences for 1 s.",cast:"self",cd:[42,36,30],mp:[90,10],wind:.1,quiet:1,n:{s:[3.5,.5],d:[220,110],m:[12,3]},r:{d:{ad:.8}},fire(r,t,e){let i=le(this,"s",e);It(r,"smoke",{x:t.x,y:t.y}),ae(r,t,t,"inv",i),ae(r,t,t,"ms",i,40),ae(r,t,t,"hush",i+1.5,e)}}],basic(r,t,e,i){if(!Kr(e)){let a=e.f,o=t.x-e.x,l=t.y-e.y;_n(a)*o+vn(a)*l<-.25*(Ni(o,l)||1)&&(i.mul+=.3,It(r,"back",{x:e.x,y:e.y}))}let n=li(e,"snuffed");n&&n.src===t.id&&(cn(e,"snuffed"),i.x+=Jt(t,ge(t,1),"b",Math.max(1,t.sk[0])),t.cd[0]=Math.max(0,t.cd[0]-Math.round(t.cdm[0]*.45)));let s=li(t,"hush");if(s&&!Kr(e)){let a=ge(t,3);cn(t,"hush"),cn(t,"ms"),i.x+=Jt(t,a,"d",s.v)+(e.mhp-e.hp)*le(a,"m",s.v)/100,he(r,t,e,"sil",1),It(r,"hushcut",{x:e.x,y:e.y,a:t.f})}},kill(r,t){Ks(r,t,t.mhp*.12)},farm(r,t){Ks(r,t,(t.mhp-t.hp)*.03+8,!0)}});Di.snuff={hit(r,t,e){let i=qe(r,t.src);te(r,i,e,Jt(i,ge(i,1),"d",t.lv),0,{skill:1}),ae(r,i,e,"snuffed",4,1),It(r,"snuffhit",{x:e.x,y:e.y})}};In(6,{key:"william",name:"William",title:"the Mechanic",role:"Fighter",kind:"Melee",weapon:"Great wrench and Greg",hard:2,bars:[6,7,5,4],base:{hp:2440,mp:450,ad:119,ar:22,mr:16,as:.85,ms:4.4,hpr:9,mpr:5,range:1.9},grow:{hp:159,mp:60,ad:9,ar:3.6,mr:2.4,as:1.6,hpr:.8,mpr:.5},wind:.38,build:["boots_cd","drum","oath","leash","dawn","sundown"],spell:4,skills:[{key:"p",name:"Good Dog",text:"Greg runs with William and bites whoever he\u2019s fighting for {d} damage. Nobody can hurt Greg. He is a good dog.",n:{d:"14 + 5 a level + 22% attack"}},{key:"coil",name:"Coil Post",text:"Hammer down a sparking coil for {s} s. It zaps the nearest enemy every second for {d} damage. Two can stand at once.",cast:"point",range:4,ind:["circle",4.6],cd:[11,-.7],mp:[60,5],wind:.3,n:{d:[70,18],s:[9,.5]},r:{d:{ad:.25,ap:.3}},fire(r,t,e,i){let n=r.u.filter(s=>s.k===B.PET&&s.n==="coil"&&s.own===t.id&&!s.dead);n.length>=2&&(n[0].life=1),sa(r,t,{n:"coil",x:i.ax,y:i.ay,hp:420+90*e+t.mhp*.1,ar:30,mr:30,ms:0,range:4.6,r:.42,ad:Jt(t,this,"d",e),rate:1,secs:le(this,"s",e),lv:e,hug:1}),It(r,"plant",{x:i.ax,y:i.ay})}},{key:"fetch",name:"Fetch!",text:"Send Greg charging down a line. He hits everyone for {d} damage, and the first hero he reaches is pinned for {s} s.",cast:"dir",range:7.5,ind:["line",.7],cd:[12,-.7],mp:[55,5],wind:.18,walk:1,n:{d:[190,45],s:[.8,.06]},r:{d:{ad:.65}},fire(r,t,e,i){Ui(r,t,{h:"greg",dx:i.dx,dy:i.dy,sp:13,r:.7,left:7.5,lv:e,pierce:99,big:1});for(let n of r.u)n.n==="greg"&&n.own===t.id&&(n.away=Ve(.8))}},{key:"mech",name:"The Big Suit",text:"William bolts himself into his walking suit for {s} s: slams down for {d} damage and a 0.8 s stun, gains a shield of {v} + 15% max HP, and every blow hits the ground around it for 60% more.",cast:"self",cd:[55,48,41],mp:[110,10],wind:.55,solid:1,ind:["self",3.2],n:{s:[9,1.5],d:[250,120],v:[350,250]},r:{d:{ad:.8}},fire(r,t,e){let i=le(this,"s",e);ae(r,t,t,"mech",i),ae(r,t,t,"rng",i,.7),ae(r,t,t,"dr",i,.12),xr(r,t,t,le(this,"v",e)+t.mhp*.15,i,"mech"),It(r,"mechslam",{x:t.x,y:t.y,r:3.2});for(let n of Te(r,t,t.x,t.y,3.2))te(r,t,n,Jt(t,this,"d",e),0,{skill:1,aoe:1}),he(r,t,n,"stun",.8)}}],init(r,t){t.p.greg=0},tick(r,t){r.tick%10===0&&!r.u.some(e=>e.k===B.PET&&e.n==="greg"&&e.own===t.id&&!e.dead)&&sa(r,t,{n:"greg",x:t.x-.9,y:t.y+.6,hp:9999,ms:6.6,range:1.2,r:.36,ad:1,rate:.8,secs:99999,ghost:1,hug:1})},attack(r,t,e){if(r.ev.push({k:"hit",u:e.id,by:t.id,x:e.x,y:e.y}),li(t,"mech")){It(r,"mechhit",{x:e.x,y:e.y,r:2}),Js(r,t,e,1.6);for(let i of Te(r,t,e.x,e.y,2))i.id!==e.id&&Js(r,t,i,.9,1)}else Js(r,t,e);t.p.bite=e.id,t.p.bitet=r.tick+Ve(3)}});vi.pet_coil=(r,t,e)=>{ra(r,t,Te(r,t,t.x,t.y,t.s.range).filter(i=>Qe(i,t.t)&&!(i.k===B.MON&&!i.tgt)).sort((i,n)=>gi(n)-gi(i))[0]||t,i=>{i!==t&&(It(r,"zap",{x:t.x,y:t.y,x2:i.x,y2:i.y}),te(r,t,i,t.s.ad,1,{skill:1,proc:1}))})};vi.pet_greg=(r,t,e)=>{if(t.away>0){t.away--,t.x=e.x,t.y=e.y;return}let i=qe(r,e.p.bitet>r.tick?e.p.bite:0);if(i&&di(i)&&re(i,e)<5&&Qe(i,e.t)){ra(r,t,i,o=>{te(r,t,o,14+5*e.lv+e.s.ad*.22,0,{proc:1}),r.ev.push({k:"bite",u:o.id,x:o.x,y:o.y})});return}t.at=0;let n=e.x-_n(e.f)*1-vn(e.f)*.8,s=e.y-vn(e.f)*1+_n(e.f)*.8,a=Ni(n-t.x,s-t.y);a>6?(t.x=n,t.y=s):a>.35?fo(t,n-t.x,s-t.y,Math.min(a,Math.min(t.s.ms,2.4+a*3)/xs)):t.f=e.f};Di.greg={hit(r,t,e){let i=qe(r,t.src),n=ge(i,2);te(r,i,e,Jt(i,n,"d",t.lv),0,{skill:1}),It(r,"bitehit",{x:e.x,y:e.y}),gi(e)&&(he(r,i,e,"stun",le(n,"s",t.lv)),t.end=1,b0(r,i,t),i.p.bite=e.id,i.p.bitet=r.tick+Ve(4))},stop(r,t){let e=qe(r,t.src);e&&b0(r,e,t)}};var b0=(r,t,e)=>{for(let i of r.u)i.n==="greg"&&i.own===t.id&&(i.away=0,i.x=e.x,i.y=e.y)};In(7,{key:"mae",name:"Mae",title:"the Canopy",role:"Mage",kind:"Ranged",weapon:"Paper umbrella",hard:3,bars:[8,3,6,7],base:{hp:2200,mp:500,ad:108,ar:16,mr:16,as:.86,ms:4.5,hpr:7,mpr:6,range:4.8},grow:{hp:133,mp:85,ad:6,ar:3,mr:2.2,as:1.4,hpr:.6,mpr:.7},shot:14,wind:.32,magic:1,apb:.45,build:["boots_mp","thunder","lantern","needle","stillwater","cinder"],spell:0,skills:[{key:"p",name:"Open and Shut",text:"Each time the umbrella leaves her hand or comes back, she gains a shield of {v} for 2 s and her next petals deal {d} more and slow by 30%.",n:{v:"45 + 14 a level + 25% magic power",d:"40 + 12 a level + 35% magic power"}},{key:"wind",name:"Paper Wind",text:"Send the umbrella spinning to a spot, {d} damage to all it passes. It stays open there; use it again to send it on.",cast:"point",range:7,ind:["line",.9],cd:[6.5,-.4],mp:[55,6],wind:.16,walk:1,n:{d:[225,54]},r:{d:{ap:.7}},fire(r,t,e,i){let n=Tu(r,t),s=n?n.x:t.x,a=n?n.y:t.y,o=i.ax-s,l=i.ay-a,c=Ni(o,l)||1;n?n.on=0:Ec(r,t),Ui(r,t,{h:"wind",x:s,y:a,dx:o/c,dy:l/c,sp:15,r:.9,left:Math.max(.5,c),lv:e,pierce:99,big:1,tx:i.ax,ty:i.ay})}},{key:"step",name:"Canopy Step",text:"Umbrella out: glide to it in a blink, shake off slows, and burst petals for {d} damage. Umbrella in hand: a short glide.",cast:"dir",range:4.2,ind:["line",.5],cd:[12,-.8],mp:[60,5],wind:0,moves:1,n:{d:[210,45]},r:{d:{ap:.55}},fire(r,t,e,i){let n=Tu(r,t);if(n&&re(n,t)<13){It(r,"petals",{x:t.x,y:t.y,r:1}),uo(r,t,n.x,n.y),n.on=0,Ec(r,t),cn(t,"slow"),It(r,"petals",{x:t.x,y:t.y,r:2.4});for(let s of Te(r,t,t.x,t.y,2.4))te(r,t,s,Jt(t,this,"d",e),1,{skill:1,aoe:1}),he(r,t,s,"slow",1.2,.35)}else yr(r,t,i.dx,i.dy,4.2,14,{h:"glide",lv:e,over:1});t.cast=null}},{key:"fall",name:"Lantern Fall",text:"Over the umbrella (or over Mae) paper lanterns come down for 1.8 s: {d} damage each time one lands, pulling everyone in. The last one stuns for {s} s.",cast:"self",cd:[40,35,30],mp:[120,15],wind:.3,ind:["self",3.6],n:{d:[140,62],s:[.9,.15]},r:{d:{ap:.38}},fire(r,t,e){let n=Tu(r,t)||t;Pi(r,t,{h:"fall",x:n.x,y:n.y,r:3.6,secs:1.8,every:.36,lv:e})}}],basic(r,t,e,i){li(t,"openshut")&&(cn(t,"openshut"),i.x=40+12*t.lv+.35*t.s.ap,i.xt=1,he(r,t,e,"slow",1.2,.3),It(r,"petals",{x:e.x,y:e.y,r:.8}))}});var Tu=(r,t)=>r.zn.find(e=>e.h==="brolly"&&e.src===t.id&&e.on),Ec=(r,t)=>{xr(r,t,t,45+14*t.lv+.25*t.s.ap,2,"mae"),ae(r,t,t,"openshut",5),ae(r,t,t,"ms",1.2,16)};Di.wind={hit(r,t,e){let i=qe(r,t.src);te(r,i,e,Jt(i,ge(i,1),"d",t.lv),1,{skill:1,aoe:1}),It(r,"windhit",{x:e.x,y:e.y})},stop(r,t){let e=qe(r,t.src);e&&!e.dead&&Pi(r,e,{h:"brolly",x:t.x,y:t.y,r:1.1,secs:7,lv:t.lv})}};yn.brolly={each(r,t){let e=ji(r,t);!e||e.dead?t.on=0:t.age>12&&re(t,e)<.8&&(t.on=0,Ec(r,e),e.cd[0]=Math.max(0,e.cd[0]-Ve(1.5)),It(r,"catch",{x:e.x,y:e.y}))},end(r,t){let e=ji(r,t);It(r,"fold",{x:t.x,y:t.y}),e&&!e.dead&&Ec(r,e)}};vi.glide=()=>{};yn.fall={each(r,t){let e=ji(r,t);if(e)for(let i of Te(r,e,t.x,t.y,t.r)){if(i.m.free||i.k===B.MON&&i.n===Xt.BOSS)continue;let n=re(i,t);n>.7&&(i.x+=(t.x-i.x)/n*.03,i.y+=(t.y-i.y)/n*.03)}},tick(r,t){let e=ji(r,t);if(e){t.n++,It(r,"lampfall",{x:t.x,y:t.y,r:t.r,n:t.n});for(let i of Te(r,e,t.x,t.y,t.r))te(r,e,i,Jt(e,ge(e,3),"d",t.lv),1,{skill:1,aoe:1}),t.n>=5?he(r,e,i,"stun",le(ge(e,3),"s",t.lv)):he(r,e,i,"slow",.5,.25)}}};In(8,{key:"kalpe",name:"Kalpe",title:"the Ninja",role:"Assassin",kind:"Melee",weapon:"Katana",hard:3,bars:[9,4,4,9],base:{hp:2270,mp:410,ad:123,ar:20,mr:15,as:.93,ms:4.7,hpr:8,mpr:4.5,range:1.8},grow:{hp:144,mp:45,ad:10,ar:3.3,mr:2,as:2.2,hpr:.7,mpr:.4},wind:.28,build:["boots_cd","drum","sundown","shears","splitter","drink"],spell:6,skills:[{key:"p",name:"One Breath",text:"Every third cut is drawn from the sheath: {m}% more damage, and it heals him for 2% of max HP. After a skill the next cut reaches 2.4 steps further.",n:{m:40}},{key:"star",name:"Three Stars",text:"Throw three great shuriken in a fan. Each deals {d} damage on the way out and half on the way back, and slows by 25%.",cast:"dir",range:6.5,ind:["cone",.42],cd:[8.5,-.5],mp:[50,4],wind:.14,walk:1,n:{d:[115,28]},r:{d:{ad:.42}},fire(r,t,e,i){let n=mr(i.dy,i.dx);for(let s=-1;s<=1;s++)Ui(r,t,{h:"star",dx:_n(n+s*.3),dy:vn(n+s*.3),sp:16,r:.42,left:6.5,lv:e,pierce:99,z:1,n:s})}},{key:"log",name:"Smoke Step",text:"Dash away and leave a log in the smoke. Within {s} s, use it again to swap back. Both ends burst for {d} damage.",cast:"dir",range:4.6,ind:["line",.5],cd:[13,-1],mp:[55,4],wind:0,moves:1,hold:1,rcfree:1,n:{d:[120,32],s:[4,.2]},r:{d:{ad:.45}},fire(r,t,e,i){t.rx[1]=t.x,t.ry[1]=t.y,t.rc[1]=Ve(le(this,"s",e)),Au(r,t,e),Pi(r,t,{h:"log",x:t.x,y:t.y,r:.5,secs:le(this,"s",e),lv:e,f:t.f}),yr(r,t,i.dx,i.dy,4.6,18,{h:"smoke",lv:e,over:1}),t.cast=null},re(r,t,e){if(t.m.root)return!1;let i=t.rx[1],n=t.ry[1];for(let s of r.zn)s.h==="log"&&s.src===t.id&&(s.on=0);return t.rc[1]=0,t.cd[1]=t.cdm[1]=Math.round(Ve(13-(e-1))*(1-t.s.cdr/100)),Au(r,t,e),uo(r,t,i,n),Au(r,t,e),ae(r,t,t,"reach",4,1),!0}},{key:"hawk",name:"Falling Hawk",text:"Leap out of sight, then fall on a spot blade first: {d} damage plus {m}% of missing HP. If a hero falls to it, it\u2019s ready again in 4 s.",cast:"point",range:7,ind:["circle",2.4],cd:[40,34,28],mp:[90,10],wind:.12,tail:.1,solid:1,moves:1,n:{d:[290,130],m:[12,3]},r:{d:{ad:.95}},fire(r,t,e,i){ae(r,t,t,"ut",.75),Pi(r,t,{h:"mark",x:i.ax,y:i.ay,r:2.4,secs:.7,lv:e}),It(r,"leap",{x:t.x,y:t.y}),yr(r,t,i.dx,i.dy,Math.max(.3,i.l),Math.max(.3,i.l)/.7,{h:"hawk",lv:e,over:1,solid:1,hop:7}),t.cast=null}}],used(r,t,e){ae(r,t,t,"reach",4,1),e===2&&(t.p.hawk=0)},tick(r,t){let e=li(t,"reach");e&&!li(t,"rng")&&ae(r,t,t,"rng",e.t/xs,2.4)},attack(r,t,e){if(li(t,"reach")){cn(t,"reach"),cn(t,"rng");let i=re(t,e);if(i>1.7+e.r){let n=t.f;It(r,"lunge",{x:t.x,y:t.y,a:n}),t.x+=_n(n)*(i-1.1-e.r*.6),t.y+=vn(n)*(i-1.1-e.r*.6)}}r.ev.push({k:"hit",u:e.id,by:t.id,x:e.x,y:e.y}),Js(r,t,e)},basic(r,t,e,i){t.p.n=(t.p.n||0)+1,t.p.n>=3&&(t.p.n=0,i.mul+=.4,Ks(r,t,t.mhp*.02),It(r,"iai",{x:e.x,y:e.y,a:t.f}))}});var Au=(r,t,e)=>{It(r,"smoke",{x:t.x,y:t.y});for(let i of Te(r,t,t.x,t.y,1.9))te(r,t,i,Jt(t,ge(t,2),"d",e),0,{skill:1,aoe:1})};yn.log={tick(){}};vi.smoke=()=>{};Di.star={hit(r,t,e){let i=qe(r,t.src);te(r,i,e,Jt(i,ge(i,1),"d",t.lv)*(t.keep?.5:1),0,{skill:1,aoe:1}),he(r,i,e,"slow",1,.25),It(r,"starhit",{x:e.x,y:e.y})},steer(r,t){if(!t.keep&&t.left<.7&&(t.keep=1,t.left=14,t.hits=[],t.sp=15),t.keep){let e=qe(r,t.src);if(!e||e.dead){t.left=0;return}let i=re(e,t);i<.8&&(t.left=0),t.dx=(e.x-t.x)/(i||1),t.dy=(e.y-t.y)/(i||1)}}};vi.hawk=()=>{};vi.hawkEnd=(r,t,e)=>{cn(t,"ut");let i=ge(t,3);It(r,"hawkhit",{x:t.x,y:t.y,r:2.4});let n=0;for(let s of Te(r,t,t.x,t.y,2.4))te(r,t,s,Jt(t,i,"d",e.lv)+(gi(s)?(s.mhp-s.hp)*le(i,"m",e.lv)/100:0),0,{skill:1,aoe:1}),gi(s)&&s.dead&&(n=1),he(r,t,s,"slow",1,.4);n&&(t.cd[2]=Math.min(t.cd[2],Ve(4)))};In(9,{key:"calli",name:"Calli",title:"the Dusk",role:"Mage",kind:"Ranged",weapon:"Great ink brush",hard:2,bars:[9,2,6,5],base:{hp:2140,mp:520,ad:106,ar:15,mr:16,as:.84,ms:4.35,hpr:6,mpr:6.5,range:5.3},grow:{hp:129,mp:90,ad:5.6,ar:2.9,mr:2.2,as:1.2,hpr:.6,mpr:.8},shot:13,wind:.34,magic:1,apb:.45,build:["boots_mp","thunder","cinder","needle","lantern","ladle"],spell:0,skills:[{key:"p",name:"Wet Ink",text:"Skills and basic hits leave ink, up to 3 deep. At 3 it bursts for {d} damage and blinds for 1 s: a blinded hero sees only what\u2019s next to them.",n:{d:"60 + 14 a level + 28% magic power"}},{key:"stroke",name:"Brush Stroke",text:"One long stroke of ink for {d} damage. The wet line stays 2.5 s and slows whoever crosses it by 35%.",cast:"dir",range:7.5,ind:["line",.9],cd:[7,-.4],mp:[60,7],wind:.3,n:{d:[240,56]},r:{d:{ap:.72}},fire(r,t,e,i){let n=t.x+i.dx*7.5,s=t.y+i.dy*7.5;Pi(r,t,{h:"stroke",x:t.x+i.dx*.6,y:t.y+i.dy*.6,x2:n,y2:s,r:.9,secs:2.5,every:.2,lv:e});for(let a of ho(r,t,t.x,t.y,n,s,.9))te(r,t,a,Jt(t,this,"d",e),1,{skill:1,aoe:1}),Tc(r,t,a);It(r,"stroke",{x:t.x,y:t.y,x2:n,y2:s})}},{key:"blot",name:"Ink Blot",text:"Throw the ink pot. Half a second later it bursts for {d} damage and holds everyone in it for {s} s.",cast:"point",range:7,ind:["circle",2],cd:[11,-.6],mp:[75,7],wind:.22,n:{d:[190,45],s:[.85,.06]},r:{d:{ap:.55}},fire(r,t,e,i){It(r,"toss",{x:t.x,y:t.y,x2:i.ax,y2:i.ay,T:15,w:"pot"}),Pi(r,t,{h:"mark",x:i.ax,y:i.ay,r:2,secs:.5,lv:e}),na(r,t,.5,"blot",{x:i.ax,y:i.ay,lv:e})}},{key:"tide",name:"Ink Tide",text:"A black wave rolls out for {d} damage, slows by 60% and blinds for 2 s. If it catches a hero, Calli turns to shadow for 3 s: unseen and 45% faster.",cast:"dir",range:14,ind:["line",2.6],cd:[44,38,32],mp:[130,15],wind:.45,n:{d:[360,160]},r:{d:{ap:.95}},fire(r,t,e,i){Ui(r,t,{h:"tide",x:t.x-i.dx,y:t.y-i.dy,dx:i.dx,dy:i.dy,sp:11,r:2.6,left:15,lv:e,pierce:99,big:1})}}],basic(r,t,e){Kr(e)||Tc(r,t,e)}});function Tc(r,t,e){if(!Qc(e))return;let i=li(e,"ink"),n=(i?i.v:0)+1;n>=3?(cn(e,"ink"),It(r,"inkburst",{x:e.x,y:e.y}),te(r,t,e,60+14*t.lv+.28*t.s.ap,1,{skill:1,proc:1}),he(r,t,e,"blind",1)):ae(r,t,e,"ink",5,n)}yn.stroke={tick(r,t){let e=ji(r,t);if(e)for(let i of ho(r,e,t.x,t.y,t.x2,t.y2,t.r))he(r,e,i,"slow",.4,.35)}};vi.blot=(r,t,e)=>{let i=ge(t,2);It(r,"blothit",{x:e.x,y:e.y,r:2});for(let n of Te(r,t,e.x,e.y,2))te(r,t,n,Jt(t,i,"d",e.lv),1,{skill:1,aoe:1}),he(r,t,n,"root",le(i,"s",e.lv)),Tc(r,t,n)};Di.tide={hit(r,t,e){let i=qe(r,t.src);te(r,i,e,Jt(i,ge(i,3),"d",t.lv),1,{skill:1,aoe:1}),he(r,i,e,"slow",2,.6),he(r,i,e,"blind",2),Tc(r,i,e),It(r,"tidehit",{x:e.x,y:e.y}),gi(e)&&!i.dead&&(ae(r,i,i,"inv",3),ae(r,i,i,"ms",3,45),ae(r,i,i,"shadow",3))}};In(10,{key:"henry",name:"King Henry",title:"the Cataract",role:"Fighter",kind:"Melee",weapon:"The Keep, a war maul",hard:1,bars:[7,8,6,3],base:{hp:2560,mp:420,ad:122,ar:24,mr:17,as:.76,ms:4.35,hpr:11,mpr:4,range:2.1},grow:{hp:176,mp:50,ad:9.4,ar:3.9,mr:2.6,as:1.3,hpr:1,mpr:.4},wind:.44,build:["boots_ar","drum","gravel","leash","dawn","sundown"],spell:4,skills:[{key:"p",name:"High Water",text:"Every blow and every hit he takes fills the keep. When it\u2019s full, his next blow breaks the dam: {d} damage to all around it and he heals 6% of max HP.",n:{d:"70 + 14 a level + 60% attack + 3% of their max HP"}},{key:"gate",name:"Floodgate",text:"Bring the maul down and send a surge ahead for {d} damage. It slows by 40% for {s} s.",cast:"dir",range:6.5,ind:["line",1.2],cd:[8.5,-.5],mp:[55,5],wind:.36,n:{d:[210,50],s:[1.3,.1]},r:{d:{ad:.8}},fire(r,t,e,i){Ui(r,t,{h:"surge",dx:i.dx,dy:i.dy,sp:13,r:1.2,left:6.5,lv:e,pierce:99,big:1}),It(r,"maul",{x:t.x+i.dx*1.3,y:t.y+i.dy*1.3})}},{key:"moat",name:"Royal Moat",text:"A ring of water stands round him for {s} s: he takes 25% less, gains a shield of {v}, and it cuts whoever stays near for {d} damage a second.",cast:"self",cd:[14,-.8],mp:[65,5],wind:.05,walk:1,ind:["self",2.6],n:{s:[3,.15],v:[220,70],d:[70,20]},r:{v:{hp:.05},d:{ad:.3}},fire(r,t,e){let i=le(this,"s",e);xr(r,t,t,Jt(t,this,"v",e),i,"moat"),ae(r,t,t,"dr",i,.25),ae(r,t,t,"moat",i),Pi(r,t,{h:"moat",x:t.x,y:t.y,r:2.6,secs:i,every:.5,lv:e,fol:1})}},{key:"fall",name:"The Cataract",text:"He lifts the keep and the great fall comes down on a spot: {d} damage and a stun of {s} s. The pool stays 4 s and heals him {h}% of max HP a second while he stands in it.",cast:"point",range:7,ind:["circle",3.2],cd:[46,40,34],mp:[110,10],wind:.5,n:{d:[380,160],s:[.9,.2],h:[3,1]},r:{d:{ad:1}},fire(r,t,e,i){Pi(r,t,{h:"mark",x:i.ax,y:i.ay,r:3.2,secs:.6,lv:e}),It(r,"fallstart",{x:i.ax,y:i.ay,r:3.2,T:Ve(.6)}),na(r,t,.6,"cataract",{x:i.ax,y:i.ay,lv:e})}}],taken(r,t,e,i){return e&&e.k===B.HERO&&(t.p.w=Math.min(100,(t.p.w||0)+Math.min(14,i/t.mhp*220))),null},basic(r,t,e,i,n){if(!n)if((t.p.w||0)>=100){t.p.w=0,It(r,"dam",{x:e.x,y:e.y,r:2.6});let s=70+14*t.lv+t.s.ad*.6;for(let a of Te(r,t,e.x,e.y,2.6,{build:1}))te(r,t,a,s+(a.k===B.HERO?a.mhp*.03:0),0,{skill:1,proc:1});Ks(r,t,t.mhp*.06)}else t.p.w=Math.min(100,(t.p.w||0)+(gi(e)?24:17))}});Di.surge={hit(r,t,e){let i=qe(r,t.src),n=ge(i,1);te(r,i,e,Jt(i,n,"d",t.lv),0,{skill:1,aoe:1}),he(r,i,e,"slow",le(n,"s",t.lv),.4)}};yn.moat={tick(r,t){let e=ji(r,t);if(e)for(let i of Te(r,e,e.x,e.y,2.6))te(r,e,i,Jt(e,ge(e,2),"d",t.lv)*.5,0,{skill:1,aoe:1,proc:1})}};vi.cataract=(r,t,e)=>{let i=ge(t,3);It(r,"cataract",{x:e.x,y:e.y,r:3.2});for(let n of Te(r,t,e.x,e.y,3.2))te(r,t,n,Jt(t,i,"d",e.lv),0,{skill:1,aoe:1}),he(r,t,n,"stun",le(i,"s",e.lv));Pi(r,t,{h:"pool",x:e.x,y:e.y,r:3.2,secs:4,every:.5,lv:e.lv})};yn.pool={tick(r,t){let e=ji(r,t);if(e){!e.dead&&re(e,t)<t.r&&Ks(r,e,e.mhp*le(ge(e,3),"h",t.lv)/200);for(let i of Te(r,e,t.x,t.y,t.r))he(r,e,i,"slow",.6,.25)}}};var Qn=[0,1,2,3,4,5,6,7,8,9,10];var hr=[{name:"Easy",line:"Slow hands. Good for learning a hero.",lag:24,aim:1.6,skill:.3,last:.35,dodge:0,brave:.72,jungle:0,combo:.3},{name:"Normal",line:"Plays the lane and picks its fights.",lag:13,aim:.8,skill:.62,last:.68,dodge:.2,brave:.95,jungle:.6,combo:.7},{name:"Hard",line:"Farms well, trades well, comes for you when you\u2019re low.",lag:7,aim:.35,skill:.9,last:.92,dodge:.55,brave:1.05,jungle:1,combo:1},{name:"Legend",line:"Quick, patient and rude about your mistakes.",lag:3,aim:.12,skill:1,last:1,dodge:.85,brave:1.12,jungle:1,combo:1}],Uy={onyx:[{w:"poke"},{w:"buff",d:7.5,out:1},{w:"kill",hp:.55,d:15,min:3}],ken:[{w:"hold"},{w:"poke"},{w:"kill",hp:.7,d:7,held:1}],emman:[{w:"feet"},{w:"in",d:5.2,out:1},{w:"self",d:7,hp:.8}],bourbon:[{w:"hold"},{w:"feet",out:1},{w:"self",d:3,hp:.85}],harry:[{w:"hold",min:2.4},{w:"poke"},{w:"self",d:3.2,hp:.85}],shade:[{w:"poke"},{w:"in",d:5.2},{w:"buff",d:6,hp:.65,out:1}],william:[{w:"feet"},{w:"hold"},{w:"self",d:2.6,hp:.85}],mae:[{w:"poke"},{w:"canopy",out:1},{w:"canopyult",hp:.8}],kalpe:[{w:"poke"},{w:"in",d:6,out:1},{w:"kill",hp:.62,d:7}],calli:[{w:"poke"},{w:"hold"},{w:"kill",hp:.72,d:9}],henry:[{w:"poke"},{w:"self",d:2.6},{w:"kill",hp:.75,d:7}]};var Hs=r=>r.k===B.TOWER||r.k===B.CORE;function Za(r,t=1){let e=t*7919+13;return{L:hr[r],lv:r,r:()=>(e=Math.imul(e,1103515245)+12345&2147483647)/2147483647,think:0,mode:"lane",path:null,pt:0,px:0,py:0,seenAt:-999,sx:0,sy:0,fhp:1,wait:0,side:1,sidet:0,camp:-1,last:null,talk:0,goal:[0,0],cmd:null,tilt:0}}function M0(r,t,e,i){let n=$t[t.h],s=t.s,a=n.magic?Math.max(0,e.s.mr-s.mpen)*(1-s.ampen/100):Math.max(0,e.s.ar-s.pen)*(1-s.apen/100),l=(s.ad+(n.apb||0)*s.ap)*(1+s.cc/100*(s.cd/100))*(120/(120+a))*hd(t)*i*(n.base.range>3?.8:.72);for(let c=0;c<3;c++){if(!t.sk[c]||t.cd[c]>Ve(i*.4)||t.mp<40)continue;let h=Fi(t,c);(h.n||{}).d&&(l+=Jt(t,h,"d",t.sk[c])*(c===2?1.25:.8)*(120/(120+a)))}return li(t,"ember")&&(l*=1.1),l}var Ac=r=>r.hp+(r.m?r.m.sh:0);function E0(r,t,e){let i={m:-1,a:0,t:0,x:null},n=e.L;if(r.tick%9===t.t*4){let o=$t[t.h];for(let c of o.order||[2,0,1])if(Sn(t,c)&&(c===2||t.sk[c]<=t.sk[1-c]+(c===(o.main??0)?2:0)||!Sn(t,1-c)))return{...i,...e.last,x:[12,c]};let l=Fy(r,t,e);if(l)return{...i,...e.last,x:l}}if(t.dead)return e.path=null,e.mode="lane",e.last=null,i;let s=lo(r,t);di(s)&&Qe(s,t.t)&&(e.seenAt=r.tick,e.sx=s.x,e.sy=s.y),r.tick>=e.think&&(e.think=r.tick+Math.max(2,Math.round(n.lag*(.6+e.r()*.8))),Oy(r,t,e,s));let a=Wy(r,t,e,s,i);return e.last={m:a.m,a:a.a,t:a.t},a}function Fy(r,t,e){let i=$t[t.h];for(let n of i.build){let s=_i[n];if(t.inv.includes(s.n))continue;if(!_s(t,s))return[10,s.n];let a=[],o=t.inv.slice(),l=h=>{for(let f of h.from){let u=o.indexOf(_i[f].n);u>=0?o[u]=0:(a.push(_i[f]),l(_i[f]))}};l(s),a.sort((h,f)=>f.cost-h.cost);let c=t.inv.filter(h=>!h).length;for(let h of a)if(!_s(t,h)&&(c>1||h.from.length))return[10,h.n];if(!(s.boot&&t.gold<s.cost&&r.tick<Ve(60)))return null}return null}function Wi(r,t,e,i){for(let n of r.u){if(!Hs(n)||n.t===t.t||n.dead)continue;let s=(n.k===B.CORE?7.4:7)+t.r+.5;if(Ni(n.x-e,n.y-i)>s)continue;let a=0;for(let o of r.u)o.t===t.t&&!o.dead&&(o.k===B.CREEP||o.k===B.PET&&!o.ghost)&&re(o,n)<7.2&&(a+=o.hp/o.mhp>.25?1:.4);if(a<1.6||n.tgt===t.id)return n}return null}function Oy(r,t,e,i){let n=e.L,s=t.t?-1:1,a=t.hp/t.mhp,o=di(i)&&Qe(i,t.t),l=Ni(t.x-(t.t?$s:-$s),t.y)<5.4,c=o?re(t,i):99;if(e.side=e.r()<.5?1:-1,l&&(a<.94||t.mp<t.mmp*.8))return void(e.mode="heal");let h=1;if(i.dead)h=9;else{let x=M0(r,t,i,4),g=M0(r,i,t,4),m=0,v=0;for(let y of r.u)y.k!==B.CREEP||y.dead||(y.t===t.t&&o&&re(y,i)<5&&m++,y.t!==t.t&&y.t<2&&re(y,t)<5&&v++);let b=Ac(i)/(x+m*45+1),_=Ac(t)/(g+v*45+1);if(h=_/b*n.brave*(e.tilt?1.1:1),e.kill=b,e.die=_,Wi(r,t,i.x,i.y)){let S=(235+ud(r)*11)*2.4;h*=Ac(t)-S>g*.7&&b<.62?.95:.35}r.u.find(y=>Hs(y)&&y.t===t.t&&!y.dead&&re(y,t)<6.5&&re(y,i)<7)&&(h*=1.35)}e.edge=h;let f=a<.24||a<.36&&h<.9;if(e.mode==="flee"&&a<.6&&!(h>1.7&&o))return;if(f&&!(o&&c<7&&e.kill<.45&&h>1.05))return void(e.mode="flee");if(o&&c<9.5&&h>1.06&&(a>.35||h>1.6))return void(e.mode="fight");if(o&&c<6.5&&h<.62)return void(e.mode="back");if(t.mp<t.mmp*.1&&a<.5&&!o)return void(e.mode="flee");let u=T0(r,t),p=Zs(r.map);if(n.jungle&&t.lv>=2&&a>.5&&e.r()<n.jungle){let d=i.dead>Ve(6)||u.front*s>4||!u.theirs&&u.front*s>-14,x=-1,g=99;if(r.camp.forEach((m,v)=>{if(!m.up||m.k===Xt.BOSS&&!(t.lv>=7&&a>.7&&(i.dead>Ve(9)||t.lv>=i.lv+2&&r.tick-e.seenAt>Ve(6)))||!(m.x*s<-1)&&m.k!==Xt.BOSS&&m.k!==Xt.LURK&&!(h>1.4))return;let _=Ni(m.x-t.x,m.y-t.y)-(m.k===Xt.TIDE||m.k===Xt.EMBER?7:0)-(m.k===Xt.BOSS?14:0);_<g&&(g=_,x=v)}),x>=0&&d&&(g<17||i.dead)&&u.push<2)return e.camp=x,void(e.mode="jungle");if(e.mode==="jungle"&&x===e.camp&&x>=0&&u.push<3)return}e.mode="lane"}function T0(r,t){let e=t.t?-1:1,i=null,n=0,s=0,a=null;for(let l of r.u)l.k!==B.CREEP||l.dead||(l.t===t.t?(n++,(i===null||l.x*e>i*e)&&(i=l.x)):(s++,(a===null||l.x*e<a*e)&&(a=l.x)));let o=0;for(let l of r.u)l.k===B.CREEP&&!l.dead&&l.t===1-t.t&&l.x*e<-10&&o++;return{front:i??-e*26,ours:n,theirs:s,near:a,push:o}}function Qi(r,t,e,i,n,s,a=.6){let o=Zs(r.map),l=Ni(n-t.x,s-t.y);if(l<a)return i;let c=n,h=s,f=l<9;if(f)for(let d=.6;d<l;d+=.6)sd(o,t.x+(n-t.x)*d/l,t.y+(s-t.y)*d/l)<.5&&(f=!1);if(!f){for((!e.path||r.tick>e.pt||Ni(e.px-n,e.py-s)>2.5)&&(e.path=ao(o,t.x,t.y,n,s),e.pt=r.tick+45,e.px=n,e.py=s);e.path.length>1&&Ni(e.path[0][0]-t.x,e.path[0][1]-t.y)<1;)e.path.shift();[c,h]=e.path[0]}let u=c-t.x,p=h-t.y;for(let d of r.u){if(!Hs(d)||d.dead)continue;let x=d.x-t.x,g=d.y-t.y,m=Ni(x,g);if(m<d.r+1.6&&x*u+g*p>0){let v=x*p-g*u>0?1:-1;u=-g*v/m,p=x*v/m}}return i.m=wn(u,p),i}var w0=(r,t,e,i)=>{let n=t.t?$s:-$s;return Qi(r,t,e,i,n,0)};function By(r,t,e,i,n){let s=e.L,a=re(r,t),o=(i?a/i:0)+n,l=t.mv&&!t.m.stun&&!t.m.root?cd(t):0,c=(e.r()-.5)*2*s.aim,h=(e.r()-.5)*2*s.aim,f=s.aim>1?.35:.85;return[t.x+Math.cos(t.f)*l*o*f+c,t.y+Math.sin(t.f)*l*o*f+h]}var zy={rico:19,long:34,net:14,slide:12,lash:12,reel:17,snuff:18,fetch:13,wind:15,star:16,tide:11,gate:13};function Hy(r,t,e,i,n,s){if(r.tick<e.wait||t.cast||t.dash)return null;let a=$t[t.h],o=Uy[a.key]||[],l=e.L,c=i.hp/i.mhp,h=t.hp/t.mhp,f=s==="fight",u=s==="flee"||s==="back",p=t.t?-1:1,d=i.m.stun||i.m.root||i.m.slow>.3,x=f?[2,1,0]:[0,1,2];for(let g of x){let m=o[g],v=Fi(t,g);if(!m||zn(r,t,g))continue;if(t.rc[g]>0){if(a.key==="kalpe"&&(h<.35||u||f&&t.rc[g]<14&&re({x:t.rx[g],y:t.ry[g]},i)<2.4))return[g+1,t.x,t.y,0];let S=m.re;if(S&&S(r,t,i,n,f,u))return[g+1,i.x,i.y,i.id];continue}let b=v.range||m.d||3;if(m.out&&u&&n<6.5){if(m.w==="canopy"){let C=r.zn.find(A=>A.h==="brolly"&&A.src===t.id);if(C&&re(C,i)<n+.5)continue;return[g+1,t.x-p*4,t.y,0]}if(m.w==="feet"){let C=Math.max(.1,n);return[g+1,t.x+(i.x-t.x)/C*Math.min(2.2,n*.6),t.y+(i.y-t.y)/C*Math.min(2.2,n*.6),i.id]}if(v.cast==="self")return[g+1,t.x,t.y,0];let S=t.x-p*4;return[g+1,S,t.y*.7,0]}if(u&&m.w!=="hold"&&m.w!=="poke")continue;if(e.r()>l.skill){e.wait=r.tick+6;continue}if(m.hp&&c>m.hp&&!(f&&e.edge>2.2)||m.held&&!d&&c>.4||m.min&&n<m.min||!f&&!u&&t.mp<t.mmp*.38)continue;let[_,M]=By(t,i,e,zy[v.key]||0,v.wind||.1),w=Ni(_-t.x,M-t.y),y=!1;switch(m.w){case"poke":case"hold":y=w<b+(v.cast==="point"?1:-.1);break;case"feet":y=(f||u)&&w<b+.8;break;case"in":y=f&&n>1.7&&n<m.d;break;case"self":y=f&&n<m.d;break;case"buff":y=f&&n<m.d;break;case"kill":y=(f||c<.3)&&w<m.d+.5&&!(m.min&&n<m.min);break;case"canopy":{let S=r.zn.find(C=>C.h==="brolly"&&C.src===t.id);y=f&&S&&re(S,i)<2.6&&(c<.6||n>5.5);break}case"canopyult":{let S=r.zn.find(C=>C.h==="brolly"&&C.src===t.id)||t;y=re(S,i)<2.9;break}default:y=m.ok?m.ok(r,t,i,n,f,u):!1}if(y&&!(Wi(r,t,_,M)&&v.moves&&!(c<.25))&&!((v.key==="net"||v.key==="reel"||v.key==="snuff"||v.key==="rico")&&Gy(r,t,_,M,v.key==="net"?.6:.45,n)))return e.wait=r.tick+Math.round((v.wind||.1)*xs)+3+Math.round((1-l.combo)*30),[g+1,_,M,i.id]}return null}function Gy(r,t,e,i,n,s){let a=Ni(e-t.x,i-t.y)||1,o=(e-t.x)/a,l=(i-t.y)/a;for(let c of r.u){if(c.t===t.t||c.k===B.HERO||Hs(c)||!di(c))continue;let h=(c.x-t.x)*o+(c.y-t.y)*l;if(!(h<0||h>s-.4)&&Math.abs((c.x-t.x)*l-(c.y-t.y)*o)<n+c.r)return!0}return!1}function Vy(r,t,e,i,n){let s=ui[t.sp].key;if(e.lv<1&&e.r()<.97)return null;if(ys(t)&&!zn(r,t,4)&&t.hp<t.mhp*.28&&n<6)return[5,t.x,t.y,0];if(zn(r,t,3))return null;let a=t.hp/t.mhp,o=t.t?-1:1;switch(s){case"skip":return e.mode==="flee"&&n<4.5?[4,t.x-o*4,t.y*.6,0]:e.mode==="fight"&&e.kill<.3&&n>gr(t)+1&&n<gr(t)+4&&!Wi(r,t,i.x,i.y)?[4,i.x,i.y,0]:null;case"gust":return(e.mode==="flee"||e.mode==="fight"&&e.kill<.5)&&n<7?[4,t.x,t.y,0]:null;case"mend":return a<.38&&n<9?[4,t.x,t.y,0]:null;case"shake":return(t.m.stun||t.m.root)&&n<6&&a<.7?[4,t.x,t.y,0]:null;case"ward":return a<.42&&n<6.5?[4,t.x,t.y,0]:null;case"spite":return a<.6&&n<3&&e.mode==="fight"?[4,t.x,t.y,0]:null;case"reap":return n<5&&Ac(i)<120+25*t.lv+(i.mhp-i.hp)*.13?[4,i.x,i.y,i.id]:null;case"cull":{let l=r.u.find(c=>(c.k===B.MON||c.k===B.CREEP&&c.n>=2)&&c.t!==t.t&&di(c)&&re(c,t)<4&&c.hp<520+80*t.lv&&c.hp>400);return l?[4,l.x,l.y,l.id]:null}}return null}function S0(r,t,e,i,n){if(t.cast||r.tick<e.wait||e.r()>e.L.skill*.5||t.mp<t.mmp*(i.k===B.MON?.35:.55))return null;for(let s of[0,1]){let a=Fi(t,s);if(!(zn(r,t,s)||t.rc[s]>0||!a.n.d||a.moves&&a.key!=="behind"||a.cast==="self")&&!(i.k!==B.MON&&n<3)&&!(re(i,t)>(a.range||3)-.3))return e.wait=r.tick+20,[s+1,i.x,i.y,i.id]}return null}function $a(r,t,e,i){if(!e.L.dodge||i.m<0&&t.at)return!1;for(let n of r.pr){if(n.t===t.t||n.tg||n.dl>12)continue;let s=t.x-n.x,a=t.y-n.y,o=s*n.dx+a*n.dy;if(o<0||o>Math.min(9,n.left))continue;let l=s*n.dy-a*n.dx;if(Math.abs(l)>n.r+t.r+.25||(e.dp!==n.id&&(e.dp=n.id,e.dy=e.r()<e.L.dodge),!e.dy))continue;let c=l>=0?1:-1;return i.m=wn(n.dy*c,-n.dx*c),i.a=0,!0}for(let n of r.zn){if(n.t===t.t||n.h!=="mark"&&n.h!=="last"&&n.h!=="fall"||re(n,t)>n.r+t.r||(e.dz!==n.id&&(e.dz=n.id,e.dy=e.r()<e.L.dodge),!e.dy))continue;let s=re(n,t)||.1;return i.m=wn((t.x-n.x)/s,(t.y-n.y)/s),i.a=0,!0}return!1}function Wy(r,t,e,i,n){let s=t.t?-1:1,a=di(i)&&Qe(i,t.t),o=a?re(t,i):99,l=gr(t),c=l<3;if(a&&o<10){let _=Vy(r,t,e,i,o)||(e.mode!=="heal"?Hy(r,t,e,i,o,e.mode):null);_&&(n.x=_)}switch(e.mode){case"heal":return t.hp>t.mhp*.95&&t.mp>t.mmp*.85&&(e.mode="lane"),Qi(r,t,e,n,t.t?$s:-$s,0,1.5);case"flee":{let _=t.x*s<-29||r.tick-e.seenAt>Ve(3)&&!(a&&o<12),M=r.u.some(w=>w.t!==t.t&&w.t<2&&!w.dead&&!Hs(w)&&re(w,t)<8);if(_&&!M&&!Wi(r,t,t.x,t.y)){if(t.rec)return n;if(t.ld>Ve(1.2))return n.x||(n.x=[13]),n}return w0(r,t,e,n),t.rec||$a(r,t,e,n),n}case"back":return Qi(r,t,e,n,t.x-s*5,t.y*.85),o<l+i.r&&t.ac<=0&&!c&&e.r()<.4&&(n.a=1),$a(r,t,e,n),n;case"fight":{if(!a){if(r.tick-e.seenAt<Ve(2.5)&&!Wi(r,t,e.sx,e.sy))return Qi(r,t,e,n,e.sx,e.sy);e.mode="lane";break}return Wi(r,t,i.x,i.y)&&e.edge<1.06&&Wi(r,t,t.x,t.y)?Qi(r,t,e,n,t.x-s*5,t.y):t.at!==1&&$a(r,t,e,n)?n:(n.t=i.id,o<=l+i.r?t.ac<=1||t.at?(n.a=1,n):(!c&&o<l-.6&&!i.m.root?Qi(r,t,e,n,t.x-(i.x-t.x)-s*.8,t.y-(i.y-t.y)+e.side,.1):c&&e.L.lag<10&&o>1.3?Qi(r,t,e,n,i.x,i.y,.9):!c&&e.L.lag<10&&(n.m=wn(-(i.y-t.y)*e.side,(i.x-t.x)*e.side)),n):Wi(r,t,i.x,i.y)&&e.edge<1.4?(n.a=1,n):Qi(r,t,e,n,i.x,i.y,.4))}case"jungle":{let _=r.camp[e.camp];if(!_||!_.up){e.mode="lane";break}let M=null,w=99;for(let y of r.u)if(y.k===B.MON&&y.cmp===e.camp&&!y.dead){let S=re(y,t);S<w&&(w=S,M=y)}return M?t.hp<t.mhp*.33?(e.mode="flee",w0(r,t,e,n)):r.zn.length===0&&M.sl>0&&w<4.6?(n.m=wn(t.x-M.x,t.y-M.y),n):w<=l+M.r?(n.a=2,n.t=M.id,n.x||(n.x=S0(r,t,e,M,1)),n):Qi(r,t,e,n,M.x,M.y,.4):Qi(r,t,e,n,_.x,_.y)}}let h=T0(r,t),f=null,u=1e9,p=0,d=t.s.ad+($t[t.h].apb||0)*t.s.ap;for(let _ of r.u){if(_.t===t.t||_.t===2||_.k===B.HERO||!di(_)||!Qe(_,t.t))continue;let M=re(_,t)-_.r;if(M>9)continue;if(Hs(_)){if(co(r,_)||Wi(r,t,_.x-s*2.4,_.y))continue;let S=30+M;S<u&&(u=S,f=_);continue}p++;let w=M+_.hp/_.mhp*3;_.hp<d*1.05?w-=12:_.hp<d*2.1&&e.L.last>.6&&h.front&&(w+=1.5),Wi(r,t,_.x-s*Math.min(l,3),_.y)&&(w+=16),w<u&&(u=w,f=_)}if(a&&o<l+i.r&&t.ac<=0&&!Wi(r,t,t.x,t.y)&&e.edge>.8&&e.r()<.3+e.L.skill*.4&&!(f&&f.hp<d&&f.k===B.CREEP))return n.a=1,n.t=i.id,n;let x=h.front,g=x-s*(c?.4:Math.min(l*.72,4));if(f&&!Wi(r,t,t.x,t.y)){if(re(f,t)<=l+f.r)return t.ac<=1||t.at?(n.a=Hs(f)?3:2,n.t=f.id,n.x||(n.x=S0(r,t,e,f,p)),n):t.at!==1&&$a(r,t,e,n)?n:!c&&a&&o<l+1.5?Qi(r,t,e,n,t.x-s*1.5,t.y+e.side*1.2,.2):n;if(!Wi(r,t,f.x-s*l*.8,f.y)&&(e.edge>.75||!a||o>6||f.hp<d)&&(f.x*s<x*s+(c?2.6:1.5)||f.hp<d*1.1||Hs(f)||!h.ours))return Qi(r,t,e,n,f.x-s*(c?.6:l*.8),f.y+(c?0:e.side*.6),.3)}if(t.at!==1&&$a(r,t,e,n))return n;let m=g;h.ours||(m=-s*24);let v=Wi(r,t,m,0);v&&(m=v.x-s*9.2);let b=nd(t.y*.6+e.side*1.4,-3.4,3.4);return Math.abs(m-t.x)<1.4&&Math.abs(t.y)<4?(r.tick%40<12&&(n.m=wn(.2*e.side,e.side*(t.y*e.side>2.4?-1:1))),n):Qi(r,t,e,n,m,b,.5)}var A0={Marksman:"horn",Fighter:"sword",Tank:"shield",Assassin:"skull",Mage:"star"},qy=r=>Math.random()*r|0,Xy=[["crown","Win","Break their two towers, then the core behind them. Or be ahead when time runs out."],["creep","Creeps","A wave walks down the lane every 30 seconds. Land the last hit for the most gold, and let your wave take the tower\u2019s shots."],["tower","Towers","They shoot creeps first. Hit a hero near their tower and it turns on you, and each shot in a row hurts more."],["skull","Jungle","Above and below the lane are beasts worth gold. Two of them lend you their strength. The great beast in the pit joins your push."],["bag","Items","Gold buys items anywhere, at any time. The glowing item beside the map is the next good one for your hero."],["book","Skills","Every level gives a point. Two skills open at once, the great one at level 4. Every hero also has something that is always on."]],Rc=class{constructor(t){this.app=t,this.name="",this.t=0,this.side=0,this.sk=1,this.G={set:t.set,S:null,snd:e=>t.audio.play(e),saveSet:(e,i)=>t.saveSet(e,i),closed:()=>{t.ui.dirty=!0},fullscreen:()=>t.full()},this.panels=new Zr(t.ui,this.G)}get pick(){return this.app.set.pick}save(){this.app.saveSet({pick:this.pick},2)}go(t,e){this.name=t,this.arg=e,this.t=0;let i=this.app.ui;i.an={},i.press=null,i.dirty=!0,i.sc.grid&&(i.sc.grid.v||=0),this.stage()}stage(){let t=this.app.show,e=this.name;e==="home"?(t.pose(.42,1,0),t.tdim=0,t.shade=.8,t.blur=0):e==="select"||e==="heroes"?(t.pose(-.05,e==="select"?.96:.98,e==="select"?-.2:-.16),t.tdim=.42,t.shade=.35,t.blur=3):(t.pose(.5,.9,0),t.tdim=.62,t.shade=.6,t.blur=3),t.bare=e==="loading",e!=="loading"&&e!=="end"&&(t.show(this.side&&this.pick.foe>=0&&e==="select"?this.pick.foe:this.pick.me,{}),t.place(Bn[Math.max(0,this.pick.map)].key))}frame(t){var a;this.t+=t;let e=this.app.ui;if(this.panels.name)return this.panels.frame(t);let i=this.name==="loading"||this.name==="online";if(!e.dirty&&!i||i&&!e.dirty&&this.t-(this.lt||0)<.05&&this.t>(this.lt||0))return;this.lt=this.t,e.begin();let n=e.ease("in",1,9,0);this.a=n;let s=this.name;e.g.save(),e.g.translate(0,(1-n)*10),(a=this[s])==null||a.call(this),e.g.restore(),e.end(),this.name!==s&&(e.dirty=!0)}drag(t){let e=this.app.show;e.hold=1,e.to+=t*.011}get L(){return(this.app.ui.sl||0)+14}get R(){return this.app.ui.w-(this.app.ui.sr||0)-14}top(t,e){let i=this.app.ui;i.round("back",this.L+15,26,16,"back",e),i.text(t,this.L+42,26.5,18,{w:800})}home(){let t=this.app.ui,e=this.L+16,i=this.R,n=t.h,s=t.g,a=this.pick,o=$t[a.me];t.zone("stage",t.w*.45,0,t.w*.55,n,()=>{},{drag:0,turn:1});let l=n/400,c=Math.min(330*l,t.w*.42);t.pic.logo?s.drawImage(t.pic.logo.img,e-8,26*l,c,c*t.pic.logo.r):t.text("PARCADIA",e,72*l,46*l,{f:"cap",c:"gold",ls:1});let h=n*.45,f=246*Math.min(1.15,l);t.text("One lane. One rival. Take their core.",e+2,h-22*l,13.5,{c:"#d9cdb4",w:600}),t.btn("play",e,h,f,56,"Play",()=>{var v;this.side=0,(v=this.app.net)==null||v.leave(),this.go("select",{online:0})},{kind:"gold",size:21,cut:12,snd:"go"}),t.btn("online",e,h+64,f,44,this.app.friends?"Play a friend online":"Online play is on its way",()=>this.go("online"),{dis:!this.app.friends,icon:"users",size:14.5,cut:10});let u=(f-12)/3,p=h+116;t.btn("heroes",e,p,u,40,"Heroes",()=>{this.side=0,this.go("heroes")},{size:12.5}),t.btn("how",e+u+6,p,u,40,"How to play",()=>this.go("how"),{size:11.5}),t.btn("setb",e+(u+6)*2,p,u,40,"Settings",()=>this.panels.open("settings"),{size:12.5});let d=t.w*.5+t.w*.5*.42,x=n-34,g=210,m=s.createLinearGradient(d-g,0,d+g,0);m.addColorStop(0,"rgba(8,7,10,0)"),m.addColorStop(.5,"rgba(8,7,10,.62)"),m.addColorStop(1,"rgba(8,7,10,0)"),s.fillStyle=m,s.fillRect(d-g,x-25,g*2,50),t.text(o.name,d,x-7,21,{al:"center",w:800,c:Q.goldL}),t.text(`${o.title}, ${o.role.toLowerCase()}`,d,x+12,11.5,{al:"center",c:Q.dim}),t.round("pv",d-128,x,17,"back",()=>this.turn(-1)),s.save(),s.translate(d+128,x),s.scale(-1,1),s.translate(-d-128,-x),t.round("nx",d+128,x,17,"back",()=>this.turn(1)),s.restore(),this.app.canFull()&&t.round("full",i-16,28,16,"full",()=>this.app.full()),t.round("snd",i-(this.app.canFull()?56:16),28,16,"sound",()=>{var b,_;let v=this.app.set.sfx+this.app.set.music>0;this.app.saveSet(v?{sfx:0,music:0,was:[this.app.set.sfx,this.app.set.music]}:{sfx:((b=this.app.set.was)==null?void 0:b[0])||.8,music:((_=this.app.set.was)==null?void 0:_[1])||.6},2)},{on:this.app.set.sfx+this.app.set.music>0})}turn(t){let e=Qn.length,i=Qn.indexOf(this.pick.me);this.pick.me=Qn[(i+t+e)%e],this.pick.spell=$t[this.pick.me].spell,this.save(),this.stage()}heroes(){this.roster(!1)}select(){this.roster(!0)}roster(t){var z,Y;let e=this.app.ui,i=e.g,n=this.L,s=this.R,a=e.h,o=this.pick,l=(z=this.arg)!=null&&z.online?this.app.net:null,c=t&&this.side===1&&!l,h=c?o.foe:o.me;this.top(t?c?"Choose your rival":"Choose your hero":"Heroes",()=>{l?(l.leave(),this.go("online")):this.go("home")});let f=t?66:0,u=Be(e.w*.25,190,262),p=52,d=3,x=(u-8-(d-1)*7)/d,g=x+17,m=c?[-1,...Qn]:Qn,v=Math.ceil(m.length/d)*g+6;e.zone("stage",n+u,p,s-n-u-250,a-p-f,()=>{},{turn:1}),e.scroll("grid",n,p,u,a-p-f-8,v,q=>m.forEach((O,J)=>{let X=n+J%d*(x+7),Z=q+2+(J/d|0)*g,lt=h===O,ct=$t[O];if(e.zone("h"+O,X,Z,x,g-3,()=>{c?o.foe=O:l!=null&&l.ready||(o.me=O,o.spell=ct.spell),this.sk=1,this.save(),this.stage(),l==null||l.tellPick()}),e.shape(X,Z,x,x,9),i.save(),i.clip(),O<0)i.fillStyle="rgba(40,34,40,.9)",i.fillRect(X,Z,x,x),e.text("?",X+x/2,Z+x/2+2,x*.6,{f:"cap",c:"gold",al:"center"});else{let Dt=i.createLinearGradient(0,Z,0,Z+x);Dt.addColorStop(0,"#3a3038"),Dt.addColorStop(1,"#141015"),i.fillStyle=Dt,i.fillRect(X,Z,x,x),e.icon("pt",ct.key,X,Z,x,x)}i.restore(),e.shape(X,Z,x,x,9),i.lineWidth=lt?2.2:.8,i.strokeStyle=lt?Q.goldL:"rgba(232,195,108,.42)",i.stroke(),O>=0&&(i.fillStyle="rgba(8,7,10,.72)",i.beginPath(),i.arc(X+x-10,Z+11,8,0,7),i.fill(),e.glyph(A0[ct.role],X+x-10,Z+11,10,"#e9d6a4")),e.text(O<0?"Anyone":ct.name,X+x/2,Z+x+8,11,{al:"center",max:x,c:lt?Q.goldL:Q.text})}));let b=$t[h<0?o.me:h],_=Be(e.w*.29,226,300),M=s-_,w=a-p-f-8+0;if(h>=0){let q=(n+u+M)/2,O=a-f-(t?38:92),J=Math.min(170,(M-n-u)/2),X=i.createLinearGradient(q-J,0,q+J,0);X.addColorStop(0,"rgba(8,7,10,0)"),X.addColorStop(.5,"rgba(8,7,10,.66)"),X.addColorStop(1,"rgba(8,7,10,0)"),i.fillStyle=X,i.fillRect(q-J,O-19,J*2,46),e.text(b.name,q,O,23,{al:"center",w:800,c:Q.goldL}),e.text(b.title,q,O+18,11.5,{al:"center",c:"#d2c6ae"}),e.panel(M,p,_,w,{cut:10});let Z=p+17;e.glyph(A0[b.role],M+20,Z,15,Q.gold),e.text(b.role,M+33,Z,13.5,{w:800}),e.text(`${b.kind}, ${b.weapon.toLowerCase()}`,M+_-12,Z,11,{al:"right",c:Q.dim,max:_-50-e.width(b.role,13.5,"ui",800)}),Z+=17;let lt=(_-36)/2;b.bars.forEach((Mt,ht)=>{let Ot=M+12+ht%2*(lt+12),De=Z+(ht/2|0)*21;e.text(_0[ht],Ot,De+5,10,{c:Q.dim}),i.fillStyle="rgba(245,236,220,.13)",i.fillRect(Ot,De+13,lt,3),i.fillStyle=Q.gold,i.fillRect(Ot,De+13,lt*Mt/10,3)}),Z+=50;let ct=Math.min(44,(_-24-24)/4);for(let Mt=0;Mt<4;Mt++){let ht=M+12+Mt*((_-24-ct)/3);e.tile("ic",b.key+"_"+b.skills[Mt].key,ht,Z,ct,{on:this.sk===Mt}),e.zone("sk"+Mt,ht,Z,ct,ct,()=>{this.sk=Mt,Mt?this.app.show.act(Mt-1):this.app.show.act(-1)})}Z+=ct+14;let Dt=b.skills[this.sk];e.text(Dt.name,M+12,Z,13.5,{w:800,max:_-80}),e.text(this.sk===0?"Always on":`${Dt.cd[0]} s`,M+_-12,Z,11,{al:"right",c:Q.gold}),Z+=12;let K=bc(Dt,1),xt=e.lines(K,_-26,11.5).length*16.6,St=p+w-Z-(t&&!c?56:8);if(e.scroll("txt",M+6,Z,_-12,St,xt+6,Mt=>e.wrap(K,M+13,Mt+2,_-26,11.5,{c:"#e6dbc4"})),t&&!c){let Mt=p+w-48;e.rule(M+8,Mt-4,_-16,.7),e.tile("ic",$r(o.spell),M+12,Mt+5,32,{}),e.text(ui[o.spell].name,M+52,Mt+14,12,{w:800}),e.text("Battle spell",M+52,Mt+29,10,{c:Q.dim}),e.btn("spell",M+_-78,Mt+8,66,28,"Change",()=>{this.spells=1},{size:11})}}else e.text("Anyone",(n+u+M)/2,70,24,{al:"center",w:800,c:Q.goldL}),e.text("You\u2019ll see who it is when the match loads",(n+u+M)/2,90,12,{al:"center",c:Q.dim});if(!t){e.btn("playh",(n+u+M)/2-84,a-58,168,42,"Play "+b.name,()=>this.go("select",{online:0}),{kind:"gold",size:15});return}let y=a-f-2,S=s-n;e.panel(n,y,S,f-4,{cut:10});let C=(q,O,J,X,Z,lt,ct)=>{e.zone(ct,q,y+5,128,52,Z),e.shape(q,y+6,128,50,8),i.fillStyle=J?"rgba(120,88,38,.38)":"rgba(255,240,210,.05)",i.fill(),i.lineWidth=J?1.3:.7,i.strokeStyle=J?Q.gold:Q.faint,i.stroke(),i.save(),i.beginPath(),i.arc(q+27,y+31,20,0,7),i.clip(),O>=0?e.icon("pt",$t[O].key,q+7,y+11,40,40):(i.fillStyle="#241f26",i.fillRect(q,y,60,60),e.text("?",q+27,y+32,22,{f:"cap",al:"center",c:"gold"})),i.restore(),i.beginPath(),i.arc(q+27,y+31,20,0,7),i.lineWidth=2,i.strokeStyle=lt,i.stroke(),e.text(X,q+54,y+22,10,{c:Q.dim}),e.text(O>=0?$t[O].name:"Anyone",q+54,y+38,13,{w:800,max:70})};C(n+8,o.me,!c,"You",()=>{this.side=0,this.stage()},Q.blue,"s0"),l?C(n+142,((Y=l.their)==null?void 0:Y.h)??-1,0,l.their?l.their.ready?"Ready":"Choosing":"Waiting",()=>{},Q.red,"s1"):C(n+142,o.foe,c,"Rival",()=>{this.side=1,this.stage()},Q.red,"s1");let A=Be(S*.2,124,190),P=(S-8-268-A-24)/(l?1:2),F=l?l.map??0:o.map,L=(q,O,J,X,Z,lt,ct)=>{if(e.zone(q,O,y+5,J,52,lt),e.shape(O,y+6,J,50,8),i.save(),i.clip(),i.fillStyle="rgba(255,240,210,.05)",i.fillRect(O,y,J,60),ct&&e.pic.maps){let Dt=e.pic.maps;i.globalAlpha=.6;let K=Dt.map[ct],xt=J/50,Mt=K[2]/K[3]>xt?K[3]:K[2]/xt,ht=Mt*xt;i.drawImage(Dt.img,K[0]+(K[2]-ht)/2,K[1]+(K[3]-Mt)/2,ht,Mt,O,y+6,J,50),i.globalAlpha=1;let Ot=i.createLinearGradient(O,0,O+J,0);Ot.addColorStop(0,"rgba(8,7,10,.86)"),Ot.addColorStop(1,"rgba(8,7,10,.1)"),i.fillStyle=Ot,i.fillRect(O,y,J,60)}i.restore(),e.shape(O,y+6,J,50,8),i.lineWidth=.7,i.strokeStyle=Q.faint,i.stroke(),e.text(X,O+10,y+22,10,{c:Q.dim}),e.text(Z,O+10,y+38,13,{w:800,max:J-26}),lt&&e.glyph("turn",O+J-13,y+19,11,"#bcae92")};L("map",n+278,P,"Map",F<0?"Any map":Bn[F].name,l&&!l.host?null:()=>{let q=this.app.maps();if(l)l.setMap(q[(q.indexOf(l.map??0)+1)%q.length]);else{let O=q.length>1?[...q,-1]:q;o.map=O[(O.indexOf(o.map)+1)%O.length],this.save()}this.stage()},F>=0?Bn[F].key:null),l||L("lev",n+278+P+6,P,"Computer",hr[o.level].name,()=>{o.level=(o.level+1)%hr.length,this.save()}),l?e.btn("start",s-A-6,y+7,A,48,l.ready?"Waiting for them":"Ready",()=>l.setReady(!l.ready),{kind:l.ready?"":"gold",on:l.ready,size:16,dis:!l.their}):e.btn("start",s-A-6,y+7,A,48,"Start",()=>this.app.play({}),{kind:"gold",size:19,cut:11,snd:"go"}),this.spells&&this.spellBox(o,l)}spellBox(t,e){let i=this.app.ui,n=i.g;n.fillStyle="rgba(5,4,7,.66)",n.fillRect(0,0,i.w,i.h),i.zone("sd",0,0,i.w,i.h,()=>{this.spells=0});let s=Math.min(560,i.w-40),a=268,o=(i.w-s)/2,l=(i.h-a)/2;i.panel(o,l,s,a,{cut:13,top:"rgba(30,25,29,.98)",bot:"rgba(12,10,13,.99)"}),i.zone("sb",o,l,s,a,null),i.text("Battle spell",o+18,l+22,16,{w:800}),i.text("One for the whole match, on top of your hero\u2019s own skills",o+130,l+23,10.5,{c:Q.dim,max:s-180}),i.round("sx",o+s-22,l+21,13,"x",()=>{this.spells=0});let c=(s-30)/2;ui.forEach((h,f)=>{let u=o+12+f%2*(c+6),p=l+42+(f/2|0)*55,d=t.spell===f;i.zone("sp"+f,u,p,c,51,()=>{t.spell=f,this.spells=0,this.save(),e==null||e.tellPick()}),i.shape(u,p,c,51,8),n.fillStyle=d?"rgba(120,88,38,.42)":"rgba(255,240,210,.05)",n.fill(),n.lineWidth=d?1.3:.7,n.strokeStyle=d?Q.gold:Q.faint,n.stroke(),i.tile("ic",$r(f),u+6,p+6,39),i.text(h.name,u+53,p+13,12,{w:800}),i.text(`${h.cd} s`,u+c-8,p+13,10,{al:"right",c:Q.gold}),i.lines(h.text,c-62,10).slice(0,2).forEach((x,g)=>i.text(x,u+53,p+27+g*13,10,{w:400,c:"#d9cdb4",sh:0}))})}loading(){var d;let t=this.app.ui,e=t.g,i=this.arg,n=t.w,s=t.h,a=n/2,o=[i.heroes[i.me],i.heroes[1-i.me]],l=s*.665,c=Math.min(l*.8,n*.3),h=1-(1-Be(this.t/.6))**3;t.text(Bn[i.map].name,a,30,21,{al:"center",f:"cap",c:"gold",ls:1}),t.text(Bn[i.map].line,a,52,11.5,{al:"center",c:Q.dim,max:n*.7}),o.forEach((x,g)=>{var S,C;let m=g?1:-1,v=$t[x.h],b=a+m*(n*.235)-c/2+m*(1-h)*80,_=s*.165,M=g?Q.red:Q.blue;e.globalAlpha=h,t.shape(b,_,c,l,14),e.save(),e.clip();let w=e.createLinearGradient(0,_,0,_+l);if(w.addColorStop(0,g?"#4a201c":"#1c2f4e"),w.addColorStop(1,"#0d0b0f"),e.fillStyle=w,e.fillRect(b,_,c,l),(S=t.pic.cards)!=null&&S.map[v.key]){let A=t.pic.cards.map[v.key],P=A[2]/A[3],F=Math.max(c,l*P),L=F/P;e.save(),g&&(e.translate(b*2+c,0),e.scale(-1,1)),e.drawImage(t.pic.cards.img,A[0],A[1],A[2],A[3],b+(c-F)/2,_+(l-L)*.25,F,L),e.restore()}else t.icon("pt",v.key,b,_+8,c,c);let y=e.createLinearGradient(0,_+l*.6,0,_+l);y.addColorStop(0,"rgba(8,7,10,0)"),y.addColorStop(.75,"rgba(8,7,10,.92)"),e.fillStyle=y,e.fillRect(b,_+l*.55,c,l*.46),e.restore(),t.shape(b,_,c,l,14),e.lineWidth=1.6,e.strokeStyle=M,e.stroke(),e.globalAlpha=1,t.text(v.name,b+c/2,_+l-48,20,{al:"center",w:800,a:h,c:Q.goldL}),t.text(v.role,b+c/2,_+l-28,11,{al:"center",c:Q.dim,a:h}),t.text(g?i.rival||`${((C=hr[i.level])==null?void 0:C.name)||""} bot`:"You",b+c/2,_+l-12,11,{al:"center",c:M,a:h}),t.tile("ic",$r(x.spell),b+(g?8:c-36),_+8,28)}),t.text("VS",a,s*.5,42*(1.4-.4*h),{al:"center",f:"cap",c:"gold",a:h});let f=Math.min(1,this.bar=(this.bar||0)+((((d=i.part)==null?void 0:d.call(i))||0)-(this.bar||0))*.2),u=Math.min(420,n*.5),p=s-24;e.fillStyle="rgba(245,236,220,.14)",e.fillRect(a-u/2,p,u,3),e.fillStyle=Q.gold,e.fillRect(a-u/2,p,u*f,3),e.save(),e.translate(a-u/2+u*f,p+1.5),e.rotate(Math.PI/4),e.fillStyle=Q.goldL,e.fillRect(-3.4,-3.4,6.8,6.8),e.restore(),this.tip??=qy(Mc.length),t.text(Mc[(this.tip+(this.t/6|0))%Mc.length],a,p-14,11,{al:"center",c:"#d9cdb4",max:n*.86}),i.fail&&t.text(i.fail,a,s*.5+40,12,{al:"center",c:"#ffb3a6"})}end(){let t=this.app.ui,e=t.g,i=this.arg,n=i.S,s=i.me,a=n.win===s,o=Math.min(720,t.w-24-(t.sl||0)-(t.sr||0)),l=t.w/2,c=l-o/2,h=t.h,f=1-(1-Be(t.ease("e1",1,4,0)))**2;e.fillStyle=`rgba(6,5,8,${.55*f})`,e.fillRect(0,0,t.w,t.h+20);let u=h*.15,p=e.createLinearGradient(l-340,0,l+340,0),d=a?"232,180,80":"190,50,40";p.addColorStop(0,`rgba(${d},0)`),p.addColorStop(.5,`rgba(${d},${.34*f})`),p.addColorStop(1,`rgba(${d},0)`),e.fillStyle=p,e.fillRect(l-340,u-30,680,60),t.rule(l-300*f,u-31,600*f,1.4),t.rule(l-300*f,u+30,600*f,1.4),t.text(a?"VICTORY":"DEFEAT",l,u+1,47,{f:"cap",al:"center",c:a?"gold":"#e8a498",ls:3+8*(1-f)}),t.text(`${i.left?i.left+"  ":""}${Ya(n.tick/30)}, ${n.kills[s]} to ${n.kills[1-s]}`,l,u+46,14,{f:"num",w:600,al:"center",c:"#d9cdb4"});let x=u+62,g=58;[["K / D",.375],["Creeps",.465],["Gold",.55],["Damage",.645],["Towers",.735]].forEach(([b,_])=>t.text(b,c+o*_,x+8,10,{al:"center",c:Q.dim})),[s,1-s].forEach((b,_)=>{let M=n.u[b],w=$t[M.h],y=x+18+_*(g+6);t.panel(c,y,o,g,{cut:10,top:_?"rgba(70,24,20,.8)":"rgba(22,42,78,.8)",bot:"rgba(10,9,12,.9)",trim:0,line:_?"rgba(255,99,80,.4)":"rgba(88,170,255,.45)"}),e.save(),t.shape(c+7,y+6,46,46,8),e.clip(),t.icon("pt",w.key,c+7,y+6,46,46),e.restore(),t.text(_?i.names[1]:"You",c+62,y+21,14,{w:800,max:o*.2}),t.text(`${w.name}, level ${M.lv}`,c+62,y+39,11,{c:Q.dim,max:o*.23}),[[`${M.kk} / ${M.kd}`,.375],[M.lh,.465],[M.made|0,.55],[M.dmg|0,.645],[M.tdm|0,.735]].forEach(([C,A])=>t.text(C,c+o*A,y+g/2+1,17,{f:"num",w:600,al:"center"}));let S=Math.min(25,o*.2/6.6);for(let C=0;C<6;C++)t.tile("ic",M.inv[C]?"it_"+On(M.inv[C]).id:null,c+o*.79+C*(S+2.5),y+(g-S)/2,S)});let m=x+18+2*(g+6)+14,v=i.online;t.btn("ag",l-88,m,176,46,v?"Back to the room":"Play again",()=>v?this.app.toRoom():this.app.play({again:1}),{kind:"gold",size:16,snd:"go"}),t.btn("ch",l-88-148,m+3,140,40,v?"Leave":"Change hero",()=>{var b;this.app.leaveMatch(),v&&((b=this.app.net)==null||b.leave()),this.go(v?"home":"select",{online:0})},{size:13.5}),t.btn("hm",l+88+8,m+3,140,40,"Home",()=>{var b;this.app.leaveMatch(),(b=this.app.net)==null||b.leave(),this.go("home")},{size:13.5,icon:"home"})}online(){let t=this.app.ui,e=t.g,i=this.app.net,n=this.L,s=this.R,a=t.h,o=s-n;if(this.top("Play a friend online",()=>{i==null||i.leave(),this.go("home")}),(i==null?void 0:i.busy)==="back"){t.panel(t.w/2-150,a/2-44,300,88,{cut:13}),t.text("Going back to your match",t.w/2,a/2-10,17,{al:"center",w:800,c:Q.goldL}),t.text("Your friend\u2019s game is holding it for you",t.w/2,a/2+15,11.5,{al:"center",c:Q.dim});return}if(i!=null&&i.their&&i.joined){this.side=0,this.go("select",{online:1});return}let l=Math.min(330,(o-14)/2),c=14,h=t.w/2-l-c/2,f=t.w/2+c/2,u=62,p=Math.min(310,a-u-16);if(t.panel(h,u,l,p,{cut:13}),t.panel(f,u,l,p,{cut:13}),t.text("Make a room",h+18,u+25,16,{w:800}),t.text("Join a room",f+18,u+25,16,{w:800}),i!=null&&i.host&&i.code){t.wrap("Give your friend this number. The match room opens as soon as they type it in.",h+18,u+42,l-36,12);let b=i.code,_=Math.min(46,(l-60)/5);for(let w=0;w<5;w++){let y=h+l/2-(_*5+24)/2+w*(_+6),S=u+106;t.shape(y,S,_,_*1.2,8),e.fillStyle="rgba(232,195,108,.1)",e.fill(),e.lineWidth=1,e.strokeStyle=Q.gold,e.stroke(),t.text(b[w],y+_/2,S+_*.62,_*.78,{f:"num",al:"center",c:Q.goldL})}t.btn("copy",h+l/2-90,u+p-96,180,38,this.copied?"Copied":navigator.share?"Send it":"Copy the number",()=>{this.app.share(b),this.copied=1},{icon:this.copied?"check":"copy",size:13});let M=".".repeat(1+(this.t*2|0)%3);t.text(i.err||"Waiting for your friend",h+l/2,u+p-34,12.5,{al:"center",c:i.err?"#ffb3a6":Q.dim}),i.err||t.text(M,h+l/2+t.width("Waiting for your friend",12.5)/2+2,u+p-34,12.5,{c:Q.dim})}else t.wrap("You get a five-digit number. Send it to your friend, and they type it in on their side.",h+18,u+42,l-36,12),t.btn("mk",h+l/2-90,u+p/2-8,180,50,(i==null?void 0:i.busy)==="make"?"One moment":"Make a room",()=>{this.copied=0,this.app.makeRoom()},{kind:"gold",size:16,dis:(i==null?void 0:i.busy)==="make"}),t.wrap("Works between phones and computers. Both of you need this page open.",h+18,u+p-58,l-36,11),i!=null&&i.err&&!i.host&&i.was==="make"&&t.text(i.err,h+l/2,u+p/2+58,12,{al:"center",c:"#ffb3a6",max:l-20});this.pad??="";let d=Math.min(34,(l-90)/5),x=u+44;for(let b=0;b<5;b++){let _=f+l/2-(d*5+24)/2+b*(d+6);t.shape(_,x,d,d*1.15,7),e.fillStyle="rgba(0,0,0,.35)",e.fill(),e.lineWidth=b===this.pad.length?1.6:.8,e.strokeStyle=b===this.pad.length?Q.goldL:Q.line,e.stroke(),this.pad[b]&&t.text(this.pad[b],_+d/2,x+d*.6,d*.76,{f:"num",al:"center",c:Q.goldL})}let g=x+d*1.15+10,m=Math.min(38,(u+p-34-g)/4-5),v=Math.min(74,(l-60)/3);"123456789<0>".split("").forEach((b,_)=>{let M=f+l/2-(v*3+12)/2+_%3*(v+6),w=g+(_/3|0)*(m+5);if(b===">")return t.btn("k>",M,w,v,m,"Join",()=>this.app.joinRoom(this.pad),{kind:"gold",size:13.5,dis:this.pad.length<5||(i==null?void 0:i.busy)==="join"});t.btn("k"+b,M,w,v,m,b==="<"?"":b,()=>this.type(b),{size:17,icon:b==="<"?"back":null,is:14})}),t.text((i==null?void 0:i.busy)==="join"?"Looking for the room":(i==null?void 0:i.was)==="join"&&(i==null?void 0:i.err)||"",f+l/2,u+p-17,12,{al:"center",c:i!=null&&i.busy?Q.dim:"#ffb3a6",max:l-20})}type(t){t==="<"?this.pad=(this.pad||"").slice(0,-1):(this.pad||"").length<5&&(this.pad=(this.pad||"")+t),this.app.ui.dirty=!0}how(){let t=this.app.ui,e=t.g,i=this.L,n=this.R,s=n-i,a=t.h,o=this.app.touch;this.top("How to play",()=>this.go("home"));let l=3,c=(s-16)/l,h=56,f=Math.min(122,(a-h-100)/2-8);Xy.forEach(([x,g,m],v)=>{let b=i+v%l*(c+8),_=h+(v/l|0)*(f+8);t.panel(b,_,c,f,{cut:10}),e.beginPath(),e.arc(b+26,_+25,15,0,7),e.fillStyle="rgba(232,195,108,.12)",e.fill(),e.lineWidth=.8,e.strokeStyle=Q.gold,e.stroke(),t.glyph(x,b+26,_+25,17,Q.goldL),t.text(g,b+50,_+25.5,14.5,{w:800}),t.wrap(m,b+13,_+46,c-26,11,{c:"#ddd1b9",lh:15.4})});let u=h+2*(f+8)+2,p=o?[["Left side","drag to walk"],["Gold button","hold to attack"],["Skill","tap, or drag to aim"],["Plus","learn a skill"],["House","go home and heal"]]:[["W A S D","or right mouse: walk"],["Left mouse","attack"],["Q  E  R","skills"],["F and G","spell and item"],["1 2 3","learn a skill"],["B","go home and heal"],["P and Tab","shop and score"]],d=s/p.length;t.panel(i,u,s,a-u-12,{cut:10,trim:0}),p.forEach(([x,g],m)=>{t.text(x,i+d*(m+.5),u+(a-u-12)/2-9,13,{al:"center",w:800,c:Q.goldL,max:d-8}),t.text(g,i+d*(m+.5),u+(a-u-12)/2+10,10.5,{al:"center",c:Q.dim,max:d-8})})}};var Yy={int8:Int8Array,uint8:Uint8Array,int16:Int16Array,uint16:Uint16Array,uint32:Uint32Array,float32:Float32Array};function Gs(r){let t=new DataView(r).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(r,4,t))),i=4+t,n={};for(let[s,[a,o,l,c]]of Object.entries(e.arrays))n[s]={a:new Yy[a](r,i+l,c*o),w:o,n:c};return{meta:e,A:n}}function Jr({meta:r,A:t}){let e=new We,i=t.pos.n,n=t.pos.a,s=r.scale/32767,a=new Float32Array(i*3),o=new Uint8Array(i),l=0;for(let c=0;c<i;c++)a[c*3]=n[c*4]*s,a[c*3+1]=n[c*4+1]*s,a[c*3+2]=n[c*4+2]*s,o[c]=n[c*4+3]>>7,l|=o[c];return e.setAttribute("position",new ne(a,3)),e.setAttribute("normal",new ii(new Es(t.nor.a,4),3,0,!0)),e.setAttribute("uv",new ne(t.uv.a,2,!0)),e.setAttribute("team",new ne(o,1,!0)),t.uv2&&e.setAttribute("uv1",new ne(t.uv2.a,2,!0)),t.ji&&(e.setAttribute("skinIndex",new ne(t.ji.a,4)),e.setAttribute("skinWeight",new ne(t.jw.a,4,!0))),e.setIndex(new ne(t.idx.a,1)),e.boundingBox=new Si(new N(...r.lo),new N(...r.hi)),e.boundingSphere=e.boundingBox.getBoundingSphere(new ei),e.boundingSphere.radius*=1.6,e.userData.team=l>0,e}function ur(r,t={}){let e=new Rs({map:r.c,normalMap:r.n||null,roughnessMap:r.r,metalnessMap:r.r,roughness:1,metalness:1,envMapIntensity:t.env??1});e.normalScale.set(1,-1);let i=e.userData.u={uTeam:{value:new Ft(t.team||"#ffffff")},uFlash:{value:new jt(1,1,1,0)},uRim:{value:new jt(.55,.72,1,t.rim??.38)},uGone:{value:0},uGlow:{value:t.glow??2.2},uTint:{value:new jt(1,1,1,0)},uVis:{value:1},uAmb:{value:new N(1,1,1)},uCut:{value:99},uFade:{value:1}},n=t.U;return n?(i.uLP=n.uLP,i.uLC=n.uLC):(i.uLP={value:[0,0,0,0].map(()=>new jt(0,-99,0,1))},i.uLC={value:[0,0,0,0].map(()=>new N)}),e.onBeforeCompile=s=>{Object.assign(s.uniforms,i),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute float team; varying float vTeam; varying vec3 vObj, vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTeam = team; vObj = position;`).replace("#include <project_vertex>",`#include <project_vertex>
vWp = (modelMatrix * vec4(transformed, 1.)).xyz;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
      varying float vTeam; varying vec3 vObj, vWp;
      uniform vec3 uTeam, uAmb; uniform vec4 uFlash, uRim, uTint; uniform float uGone, uGlow, uVis, uCut, uFade; uniform vec4 uLP[4]; uniform vec3 uLC[4];
      float hash3(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float noi3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.-2.*f);
        return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x),mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y),
                   mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x),mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x),f.y),f.z); }
      float gEdge;`).replace("#include <map_fragment>",`
        gEdge = 0.;
        if (uFade < .995) { vec2 fc = floor(gl_FragCoord.xy); float bn = fract(52.9829189 * fract(dot(fc, vec2(.06711056, .00583715)))); if (bn >= uFade) discard; }
        if (uCut < 90.) { float ct = uCut + (noi3(vObj * 2.6) - .5) * 1.1 + (noi3(vObj * 9.) - .5) * .25; if (vObj.y > ct) discard; gEdge = -smoothstep(.22, .0, ct - vObj.y) * .5; }
        if (uGone > 0.) { float q = noi3(vObj * 9.) * .7 + noi3(vObj * 23.) * .3; float k = q - uGone * 1.12 + .06; if (k < 0.) discard; gEdge = smoothstep(.09, .0, k); }
        #include <map_fragment>
        float lumT = dot(diffuseColor.rgb, vec3(.3, .59, .11));
        diffuseColor.rgb = mix(diffuseColor.rgb, uTeam * (lumT * 1.9 + .02), vTeam);
        diffuseColor.rgb = mix(diffuseColor.rgb, uTint.rgb * (lumT * .8 + .25), uTint.a);`).replace("#include <emissivemap_fragment>",`
        float glowM = texture2D(roughnessMap, vRoughnessMapUv).r;
        totalEmissiveRadiance += mix(texture2D(map, vMapUv).rgb, uTeam, vTeam) * glowM * uGlow;`).replace("#include <lights_fragment_begin>",ee.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= uVis;")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.indirectDiffuse *= uAmb; reflectedLight.indirectSpecular *= .35 + .65 * uAmb;
        for (int i = 0; i < 4; i++) { vec3 d = uLP[i].xyz - vWp; float l2 = dot(d, d), r = uLP[i].w, q = saturate(1. - l2 / (r * r)); if (q > 0.) { vec3 l = (viewMatrix * vec4(d * inversesqrt(l2 + .01), 0.)).xyz; reflectedLight.directDiffuse += uLC[i] * q * q * material.diffuseColor * (.25 + .75 * saturate(dot(normal, l))); } }`).replace("#include <opaque_fragment>",`
        { float f = pow(1. - saturate(dot(normal, geometryViewDir)), 3.2);
          vec3 up = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz);
          float k = f * (.35 + .65 * saturate(dot(normal, up) * .6 + .5));
          outgoingLight += uRim.rgb * k * uRim.a;
          outgoingLight = mix(outgoingLight, uFlash.rgb, uFlash.a * (.35 + .65 * f));
          outgoingLight = gEdge < 0. ? outgoingLight * (1. + gEdge) : outgoingLight + vec3(3.2, 1.25, .3) * gEdge; }
        #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"fig2",e}function $y(r){let t=r.bones.map(([e])=>{let i=new zr;return i.name=e,i});return r.bones.forEach(([,e,i,n,s],a)=>{if(e<0)t[a].position.set(i,n,s);else{let o=r.bones[e];t[a].position.set(i-o[2],n-o[3],s-o[4]),t[e].add(t[a])}}),t[0].updateMatrixWorld(!0),new Ea(t)}function Ka(r,t,e){let i=e||Jr(r),n=$y(r.meta),s=new Sa(i,t);s.add(n.bones[0]),s.bind(n,new oe),s.castShadow=!0,s.receiveShadow=!0,s.frustumCulled=!1;let a={};for(let l of n.bones)a[l.name]=l;let o={};for(let[l,,c,h,f]of r.meta.bones)o[l]=[c,h,f];return{mesh:s,B:a,sk:n,meta:r.meta,mat:t,restPos:o}}function R0(r){let t=Jr(r),e={},i=t.attributes.position,n=t.index.array;for(let[s,a,o]of r.meta.parts){let l=new We;for(let f in t.attributes)l.setAttribute(f,t.attributes[f]);l.setIndex(t.index),l.setDrawRange(a,o);let c=new Si,h=new N;for(let f=a;f<a+o;f++)c.expandByPoint(h.fromBufferAttribute(i,n[f]));l.boundingBox=c,l.boundingSphere=c.getBoundingSphere(new ei),l.userData.team=t.userData.team,e[r.meta.groups[s]]=l}return e}function Ru(r,t,e){let i=r.meta.bones.findIndex(u=>u[0]===e);if(i<0)return null;let[,,n,s,a]=r.meta.bones[i],o=t.attributes.position,l=t.attributes.skinIndex,c=t.attributes.skinWeight,h=0,f=null;for(let u=0;u<o.count;u++){if(l.getX(u)!==i||c.getX(u)<.9)continue;let p=o.getX(u)-n,d=o.getY(u)-s,x=o.getZ(u)-a,g=p*p+d*d+x*x;g>h&&(h=g,f=[p,d,x])}return f}var Ke=Math.PI*2,Nn=Math.PI,Ja=48,I0={h:0,hr:3,s:6,n:9,aL:12,wrL:16,aR:19,wrR:23,lL:26,lR:31,wL:36,wR:39,sq:42,g:43,bow:47},ts=r=>r<=0?0:r>=1?1:r*r*(3-2*r),Zy=(r,t,e)=>r<t?t:r>e?e:r,Ky={s:ts,l:r=>r,o:r=>1-(1-r)**3,i:r=>r*r*r,b:r=>1+2.2*(r-1)**3+1.2*(r-1)**2};function Pt(r,t,...e){let i={};for(let[n,s,a]of e)for(let o in s)(Array.isArray(s[o])?s[o]:[s[o]]).forEach((c,h)=>{if(c==null)return;let f=I0[o]+h;(i[f]||=[]).push([n,c,Ky[a||"s"]])});return{d:r,hit:t,tr:Object.entries(i).map(([n,s])=>[+n,s])}}function Jy(r,t,e,i=1){for(let[n,s]of r.tr){let a;if(t<=s[0][0])a=s[0][1];else if(t>=s[s.length-1][0])a=s[s.length-1][1];else{let o=1;for(;s[o][0]<t;)o++;let l=s[o-1],c=s[o];a=l[1]+(c[1]-l[1])*c[2]((t-l[0])/(c[0]-l[0]))}e[n]+=(a-e[n])*i}}var C0=r=>{let t=[];for(let e in r)(Array.isArray(r[e])?r[e]:[r[e]]).forEach((i,n)=>i!=null&&t.push([I0[e]+n,i]));return t},P0=(r,t,e=1)=>{for(let[i,n]of t)r[i]+=(n-r[i])*e},ai=(r,t,e,i,n=.34)=>({aR:[r,t,e,i],aL:[r-.1,-t-n,-e+.5,i+.25]}),jy=Pt(1.1,0,[0,{g:[0,null,0,0],h:[0,0,0]}],[.22,{g:[-.3,null,.1,.12],s:[-.4,0,0],n:[-.5,0,0],aL:[1.2,.9,0,.5],aR:[1,1,0,.6],lL:[.5,.1,0,.5],lR:[.3,.1,0,.2]},"o"],[.55,{g:[-1.45,null,.12,.03],s:[-.1,0,0],n:[-.2,0,0],aL:[1.9,1.2,0,.3],aR:[1.7,1.3,0,.3],lL:[.5,.2,0,.6],lR:[.2,.2,0,.1]},"i"],[.68,{g:[-1.38,null,.12,.09]},"o"],[.82,{g:[-1.5,null,.14,0],aL:[2.2,1.3,0,.2],aR:[2.1,1.35,0,.2],lL:[.15,.2,0,.3],lR:[.05,.25,0,.1],n:[.1,.4,0]}],[1,{g:[-1.5,null,.14,0]}]),Qy=Pt(2.4,.3,[0,{h:[0,0,0]}],[.12,{h:[0,-.12,0],s:[.35,0,0],aR:[.4,.4,0,1.4],aL:[.4,.4,0,1.4]}],[.28,{h:[0,.02,0],g:[0,null,0,.32],s:[-.25,0,0],n:[-.3,0,0],aR:[2.9,.25,0,.1],aL:[1,.9,0,1.6],lL:[.6,.1,0,1.1],lR:[-.2,.1,0,.6]},"o"],[.42,{g:[0,null,0,0],h:[0,-.08,0],lL:[0,.12,0,0],lR:[0,.12,0,0]},"i"],[.55,{h:[0,0,0],s:[-.12,.1,0],n:[-.15,0,0],aR:[2.85,.3,0,.15]}],[1,{h:[0,0,0],s:[-.1,-.1,0],aR:[2.8,.34,0,.2],aL:[.3,.7,0,1.8]}]),tv=Pt(1.2,0,[0,{s:[.25,0,.14],n:[.3,.2,.25],aL:[.2,.3,0,.3],aR:[.2,.3,0,.3],h:[0,-.05,0]}],[.5,{s:[.2,0,-.16],n:[.35,-.2,-.25]}],[1,{s:[.25,0,.14],n:[.3,.2,.25]}]),ev=Pt(.7,0,[0,{g:[-.5,null,.2]}],[1,{g:[-.9,null,.5],s:[-.2,0,0],n:[-.3,0,0],aL:[1.4,1.1,0,.4],aR:[1.5,1,0,.5],lL:[.8,.2,0,.7],lR:[.4,.2,0,.9]},"o"]),iv=Pt(.3,0,[0,{s:[.45,0,0]}],[1,{h:[0,-.1,0],s:[.62,0,0],n:[-.45,0,0],lL:[1,.05,0,.9],lR:[-.9,.05,0,.7],aL:[-.9,.35,0,.3]},"o"]),nv=Pt(1.6,0,[0,{h:[0,-.1,0],s:[.05,0,0],n:[-.15,0,0],aL:[.9,.35,.5,1.5]}],[.5,{h:[0,-.06,0],s:[-.05,0,0],n:[-.28,0,0],aL:[1.05,.4,.5,1.5]}],[1,{h:[0,-.1,0],s:[.05,0,0],n:[-.15,0,0],aL:[.9,.35,.5,1.5]}]),sv=Pt(3,0,[0,{n:[0,0,0]}],[.2,{n:[.05,.5,.05],s:[0,.15,0]}],[.45,{n:[.05,.45,.05],s:[0,.15,0]}],[.65,{n:[-.05,-.4,0],s:[0,-.1,0]}],[.85,{n:[-.05,-.4,0],s:[0,-.1,0]}],[1,{n:[0,0,0],s:[0,0,0]}]),Cc=(r,t,e,i=1,n={})=>Pt(r,.42,[0,{}],[.3,{s:[.05,-.75*i,.08],h:[0,-.05,-.05],n:[0,.5*i,0],aR:t,wR:n.wa||[.3,0,0],aL:[.5,.5,0,1]},"o"],[.46,{s:[.28,.75*i,-.05],h:[0,-.08,.1],n:[0,-.45*i,0],aR:e,wR:n.wb||[-.5,0,0],aL:[-.7,.6,0,.6]},"i"],[.62,{s:[.24,.85*i,-.05],h:[0,-.07,.08]},"o"],[1,{s:[0,0,0],h:[0,0,0]}]),Vs=[{hold:{aL:[.35,.2,0,.35],wL:[-.25,0,0],aR:[.05,.16,0,.5]},run:{aL:[.5,.35,0,.7],wL:[-.9,0,0]},lean:.16,atk:[Pt(.75,.46,[0,{bow:0}],[.16,{aL:[1.35,.1,0,.15],wL:[-1.5,0,0],aR:[1.35,-.25,0,.5],s:[0,-.55,0],n:[0,.5,0],bow:.05},"o"],[.44,{aL:[1.5,.05,0,.05],wL:[-1.55,0,0],aR:[1.45,.75,0,2.1],s:[-.05,-.95,0],n:[0,.9,0],bow:1,h:[0,-.03,-.03]}],[.48,{bow:0,aR:[1.3,1.1,0,1.6],s:[-.1,-1,0],h:[0,-.02,-.06]},"o"],[.7,{aR:[1,1.1,0,1.2],aL:[1.35,.1,0,.2],bow:0,n:[0,.8,0],s:[0,-.8,0]}],[1,{bow:0,s:[0,0,0],n:[0,0,0],h:[0,0,0]}])],sk:[Pt(.6,.42,[0,{bow:0}],[.38,{aL:[1.5,.05,0,.05],wL:[-1.55,0,.9],aR:[1.5,.8,0,2.2],s:[0,-1,.15],n:[0,.95,0],bow:1,h:[0,-.08,0],lL:[.4,.2,0,.3],lR:[-.4,.2,0,.2]}],[.44,{bow:0,aR:[1.2,1.3,0,1.2],s:[-.1,-1.1,.2]},"o"],[1,{bow:0,s:[0,0,0],n:[0,0,0],h:[0,0,0]}]),Pt(.55,.1,[0,{h:[0,0,0],g:[0,null,0,0]}],[.5,{h:[0,-.16,0],g:[-.35,null,0,.22],s:[.5,0,0],aL:[.9,.5,0,1],aR:[.8,.6,0,1.2],lL:[1.3,.1,0,1.5],lR:[.9,.1,0,1.5]},"o"],[1,{h:[0,-.02,0],g:[0,null,0,0],s:[.1,0,0]}]),Pt(1.4,.72,[0,{bow:0}],[.15,{h:[0,-.2,0],lL:[1,.15,0,1],lR:[-.7,.15,0,1.1],aL:[1.4,.05,0,.1],wL:[-1.5,0,0],aR:[1.4,0,0,.8],s:[.05,-.7,0],n:[0,.65,0],bow:.1},"o"],[.68,{h:[0,-.22,0],aL:[1.52,.03,0,.02],wL:[-1.55,0,0],aR:[1.5,.85,0,2.3],s:[.02,-1.05,0],n:[0,1,.05],bow:1.25}],[.725,{bow:0,h:[0,-.16,-.12],aR:[1.1,1.4,0,.9],s:[-.25,-1.1,0],aL:[1.75,.05,0,.1]},"o"],[1,{bow:0,s:[0,0,0],n:[0,0,0],h:[0,0,0]}])]},{hold:{aR:[.25,.28,0,.75],aL:[.25,.28,0,.75],wR:[.2,0,0],wL:[.2,0,0]},run:{aR:[.3,.3,0,1],aL:[.3,.3,0,1]},lean:.2,wide:.05,atk:[1,-1].map(r=>Pt(.62,.42,[0,{}],[.28,{s:[-.22,-.7*r,0],h:[0,-.02,-.08],n:[0,.6*r,0],[r>0?"aR":"aL"]:[2.7,.55,0,1.4],[r>0?"wR":"wL"]:[.3,0,0],[r>0?"aL":"aR"]:[1.3,.2,0,.3]},"o"],[.44,{s:[.42,.7*r,0],h:[0,-.06,.12],n:[-.2,-.5*r,0],[r>0?"aR":"aL"]:[1,-.1,0,.1],[r>0?"wR":"wL"]:[-.7,0,0],[r>0?"aL":"aR"]:[-.5,.5,0,.6]},"i"],[.6,{[r>0?"aR":"aL"]:[.2,-.35,0,.3],s:[.45,.8*r,0]},"o"],[1,{s:[0,0,0],h:[0,0,0],n:[0,0,0]}])),sk:[Pt(.6,.4,[0,{}],[.3,{s:[-.1,-.9,0],aR:[1.2,.9,0,.8],aL:[1.2,-.5,0,.8],n:[0,.7,0]},"o"],[.43,{s:[.3,.9,0],aR:[1.5,-.3,0,.1],aL:[1.3,.8,0,.1],n:[-.1,-.6,0],h:[0,-.05,.1]},"i"],[1,{s:[0,0,0],n:[0,0,0],h:[0,0,0]}]),Pt(.75,.5,[0,{}],[.38,{s:[-.45,0,0],h:[0,.02,-.06],n:[-.4,0,0],aR:[3,.3,0,.7],aL:[3,.3,0,.7],wR:[.6,0,0],wL:[.6,0,0]},"o"],[.52,{s:[.7,0,0],h:[0,-.1,.12],n:[-.5,0,0],aR:[.9,-.05,0,.1],aL:[.9,-.05,0,.1],wR:[-.7,0,0],wL:[-.7,0,0]},"i"],[1,{s:[0,0,0],n:[0,0,0],h:[0,0,0]}]),Pt(.9,.55,[0,{g:[0,null,0,0]}],[.3,{h:[0,-.18,0],s:[.4,-.4,0],aR:[-.7,.4,0,.8],aL:[-.7,.4,0,.8]},"o"],[.54,{h:[0,.04,0],g:[0,null,0,.28],s:[-.4,0,0],n:[-.3,0,0],aR:[3,.4,0,.3],aL:[3,.4,0,.3]},"o"],[.64,{h:[0,-.16,0],g:[0,null,0,0],s:[.6,0,0],aR:[.8,.2,0,.1],aL:[.8,.2,0,.1]},"i"],[1,{h:[0,0,0],s:[0,0,0],n:[0,0,0]}])]},{hold:{...ai(.55,.05,-.3,1.1,.42),wR:[.5,0,.25]},run:{...ai(.45,.1,-.3,1.25,.42),wR:[.6,0,.4]},lean:.2,wide:.07,heavy:1,atk:[Pt(.85,.44,[0,{}],[.32,{s:[-.1,-1,.1],h:[0,-.03,-.06],n:[0,.8,0],...ai(1.5,.9,0,1,.1),wR:[.4,0,.2]},"o"],[.47,{s:[.35,.9,-.1],h:[0,-.1,.12],n:[0,-.6,0],...ai(1.25,-.6,0,.15,.1),wR:[-.9,0,0]},"i"],[.64,{s:[.35,1.15,-.1],...ai(.7,-.95,0,.5,0)},"o"],[1,{s:[0,0,0],h:[0,0,0],n:[0,0,0]}]),Pt(.85,.44,[0,{}],[.32,{s:[-.4,.15,0],h:[0,.02,-.08],n:[-.2,0,0],...ai(2.9,.1,0,.9,.3),wR:[.3,0,0]},"o"],[.47,{s:[.75,0,0],h:[0,-.14,.12],n:[-.5,0,0],...ai(.85,.02,0,.12,.3),wR:[-.75,0,0]},"i"],[.6,{s:[.8,0,0],h:[0,-.15,.12]},"o"],[1,{s:[0,0,0],h:[0,0,0],n:[0,0,0]}])],sk:[Pt(.6,.4,[0,{}],[.4,{h:[0,-.24,.05],s:[.75,.2,0],n:[-.1,0,0],aL:[1.2,.1,0,.2],aR:[-.5,.4,0,.6],lL:[.9,.1,0,1],lR:[-.6,.1,0,1]},"o"],[.55,{h:[0,-.24,.05],aL:[1,.1,0,.3],s:[.8,.2,0]}],[1,{h:[0,0,0],s:[0,0,0]}]),Pt(.6,.2,[0,{}],[.2,{s:[.5,-.4,0],h:[0,-.1,0],...ai(1.35,.1,0,1.2,.3),wR:[.7,0,1.2],n:[-.4,.3,0]},"o"],[.7,{s:[.55,-.4,0],h:[0,-.1,.05]}],[1,{s:[0,0,0],h:[0,0,0]}]),Pt(1,.45,[0,{}],[.28,{s:[.5,0,0],h:[0,-.14,0],aR:[.4,.3,0,1.4],aL:[.4,.3,0,1.4],n:[.3,0,0]},"o"],[.46,{s:[-.5,0,0],h:[0,.02,.04],aR:[.9,1.4,0,.7],aL:[.9,1.4,0,.7],n:[-.7,0,0]},"b"],[.8,{s:[-.45,.05,0],aR:[.95,1.45,0,.75],aL:[.95,1.45,0,.75],n:[-.65,0,.06]}],[1,{s:[0,0,0],h:[0,0,0],n:[0,0,0]}])]},{hold:{aR:[.25,.42,0,.7],aL:[.25,.42,0,.7],s:[.16,0,0],n:[-.16,0,0]},run:{aR:[.2,.5,0,.7],aL:[.2,.5,0,.7]},lean:.26,wide:.1,heavy:1.4,atk:[1,-1].map(r=>Pt(.9,.42,[0,{}],[.28,{s:[.05,-.85*r,0],h:[0,-.06,-.08],n:[-.1,.7*r,0],[r>0?"aR":"aL"]:[-.5,.6,0,1.7],[r>0?"aL":"aR"]:[1,.3,0,1.2]},"o"],[.44,{s:[.35,.9*r,0],h:[0,-.1,.16],n:[-.3,-.6*r,0],[r>0?"aR":"aL"]:[1.5,-.15,0,.05],[r>0?"aL":"aR"]:[-.6,.5,0,1.3]},"i"],[.6,{[r>0?"aR":"aL"]:[1.35,-.3,0,.3]},"o"],[1,{s:[.16,0,0],h:[0,0,0],n:[-.16,0,0]}])),sk:[Pt(.6,.4,[0,{}],[.3,{s:[-.1,-.7,0],aR:[2.4,.6,0,1],n:[0,.6,0]},"o"],[.42,{s:[.45,.6,0],aR:[1.45,0,0,0],h:[0,-.08,.12],n:[-.3,-.4,0]},"i"],[.7,{aR:[.9,.3,0,1.4],s:[.1,-.3,0]}],[1,{s:[.16,0,0],h:[0,0,0],n:[-.16,0,0]}]),Pt(.75,.42,[0,{}],[.3,{h:[0,-.22,0],s:[.8,0,0],aR:[.7,.3,0,.2],aL:[.7,.3,0,.2],n:[-.2,0,0]},"o"],[.5,{h:[0,.02,0],s:[-.3,0,0],aR:[2.6,.5,0,.4],aL:[2.6,.5,0,.4],n:[-.3,0,0]},"b"],[.7,{s:[-.25,0,0],aR:[2.5,.5,0,.4],aL:[2.5,.5,0,.4]}],[1,{s:[.16,0,0],h:[0,0,0],n:[-.16,0,0]}]),Pt(1.1,.5,[0,{g:[0,null,0,0]}],[.36,{g:[0,null,0,.34],h:[0,0,0],s:[-.5,0,0],n:[-.4,0,0],aR:[3,.3,0,.5],aL:[3,.3,0,.5],lL:[.5,.2,0,1.2],lR:[.2,.2,0,1.3]},"o"],[.5,{g:[0,null,0,0],h:[0,-.22,.05],s:[.95,0,0],n:[-.6,0,0],aR:[.75,.15,0,.05],aL:[.75,.15,0,.05],lL:[.4,.25,0,.2],lR:[.2,.25,0,.2]},"i"],[.75,{h:[0,-.2,.05],s:[.9,0,0]}],[1,{s:[.16,0,0],h:[0,0,0],n:[-.16,0,0]}])]},{hold:{aR:[.2,.28,0,.9],wR:[.2,0,0],aL:[.7,.35,0,.9],wL:[-1.5,0,0]},run:{aR:[.1,.35,0,1.1],aL:[.7,.4,0,1],wL:[-1.6,0,0]},lean:.18,wide:.06,heavy:1.1,atk:[Pt(.85,.44,[0,{}],[.3,{s:[-.05,-.8,0],n:[0,.6,0],aR:[2,.9,0,.9],wR:[.5,0,0],h:[0,-.02,-.05]},"o"],[.46,{s:[.3,.7,0],n:[-.1,-.5,0],aR:[1.1,-.4,0,.15],wR:[-.7,0,0],h:[0,-.08,.1]},"i"],[1,{s:[0,0,0],n:[0,0,0],h:[0,0,0]}]),Pt(.85,.44,[0,{}],[.3,{s:[0,.8,0],n:[0,-.6,0],aL:[.3,1,0,.9],wL:[-1.2,0,0],h:[0,-.02,-.05]},"o"],[.46,{s:[.3,-.7,0],n:[-.1,.5,0],aL:[1.5,-.35,0,.1],wL:[-.6,0,0],h:[0,-.08,.1]},"i"],[1,{s:[0,0,0],n:[0,0,0],h:[0,0,0]}])],sk:[Pt(.7,.42,[0,{}],[.28,{s:[-.4,-.5,0],n:[-.1,.4,0],aR:[3.1,.4,0,1.2],wR:[.9,0,0]},"o"],[.43,{s:[.5,.3,0],n:[-.4,-.2,0],aR:[1.3,.05,0,.1],wR:[-1.1,0,0],h:[0,-.08,.1]},"i"],[.8,{s:[-.2,-.3,0],aR:[1.6,.3,0,1.5],wR:[-.4,0,0],h:[0,-.05,-.08]},"o"],[1,{s:[0,0,0],n:[0,0,0],h:[0,0,0]}]),Pt(.7,.35,[0,{g:[0,0,0,0]}],[.2,{h:[0,-.14,0],s:[.3,-.6,0],aR:[.8,1,0,.6]},"o"],[.65,{g:[0,Ke,0,0],h:[0,-.06,0],s:[.1,.3,0],aR:[1.2,1.4,0,.1],aL:[1.2,1.4,0,.2]}],[1,{g:[0,Ke,0,0],s:[0,0,0],h:[0,0,0]}]),Pt(1.1,.5,[0,{}],[.35,{h:[0,-.16,0],s:[.45,.2,0],aL:[.5,.2,0,1.1],n:[.2,0,0]},"o"],[.52,{h:[0,.02,0],s:[-.35,-.1,0],aL:[2.95,.15,0,.1],wL:[-3,0,0],aR:[.8,1.2,0,.4],n:[-.55,.1,0]},"b"],[.85,{s:[-.3,-.1,0],aL:[2.9,.18,0,.12],wL:[-3,0,0]}],[1,{s:[0,0,0],n:[0,0,0],h:[0,0,0]}])]},{hold:{aR:[.35,.35,0,1],aL:[.35,.35,0,1],h:[0,-.05,0],s:[.24,0,0],n:[-.24,0,0]},run:{aR:[-.9,.35,0,.35],aL:[-.9,.35,0,.35]},lean:.52,sneak:1,atk:[Pt(.6,.4,[0,{}],[.25,{s:[.1,-.8,0],aR:[1.6,1.1,0,.8],aL:[.6,.2,0,1.4],n:[-.1,.6,0]},"o"],[.42,{s:[.45,.8,0],aR:[1.2,-.65,0,.3],aL:[-.4,.6,0,.8],n:[-.4,-.5,0],h:[0,-.12,.14]},"i"],[1,{s:[.24,0,0],h:[0,-.05,0],n:[-.24,0,0]}]),Pt(.6,.4,[0,{}],[.25,{s:[.1,.8,0],aL:[1.6,1.1,0,.8],aR:[.6,.2,0,1.4],n:[-.1,-.6,0]},"o"],[.42,{s:[.45,-.8,0],aL:[1.2,-.65,0,.3],aR:[-.4,.6,0,.8],n:[-.4,.5,0],h:[0,-.12,.14]},"i"],[1,{s:[.24,0,0],h:[0,-.05,0],n:[-.24,0,0]}]),Pt(.6,.4,[0,{}],[.25,{s:[-.2,0,0],aR:[2.3,1,0,.8],aL:[2.3,1,0,.8]},"o"],[.42,{s:[.6,0,0],aR:[.9,-.6,0,.3],aL:[.9,-.6,0,.3],n:[-.5,0,0],h:[0,-.14,.14]},"i"],[1,{s:[.24,0,0],h:[0,-.05,0],n:[-.24,0,0]}])],sk:[Pt(.5,.38,[0,{}],[.28,{s:[.1,-.9,0],aR:[1.3,1,0,1.6],n:[-.1,.8,0]},"o"],[.4,{s:[.35,.7,0],aR:[1.4,.2,0,0],n:[-.3,-.4,0],h:[0,-.1,.1]},"i"],[1,{s:[.24,0,0],h:[0,-.05,0]}]),Pt(.55,.3,[0,{sq:-.25}],[.28,{sq:0,s:[-.3,0,0],aR:[2.8,.5,0,1.2],aL:[2.8,.5,0,1.2],g:[0,null,0,.12]},"o"],[.44,{s:[.75,0,0],aR:[.8,-.2,0,.1],aL:[.8,-.2,0,.1],n:[-.6,0,0],h:[0,-.16,.1],g:[0,null,0,0]},"i"],[1,{s:[.24,0,0],h:[0,-.05,0]}]),Pt(.8,.45,[0,{g:[0,0,0,0]}],[.3,{h:[0,-.2,0],s:[.6,-.5,0],aR:[.8,-.5,0,1.4],aL:[.8,-.5,0,1.4],n:[.2,0,0]},"o"],[.62,{g:[0,Ke,0,.1],h:[0,0,0],s:[-.1,0,0],aR:[1.3,1.5,0,.1],aL:[1.3,1.5,0,.1],n:[-.3,0,0]}],[1,{g:[0,Ke,0,0],s:[.24,0,0],h:[0,-.05,0]}])]},{hold:{aR:[.15,.25,0,.7],wR:[.9,0,.2],aL:[.1,.25,0,.6]},run:{aR:[.4,.3,0,1.5],wR:[1,0,.5]},lean:.2,wide:.04,bounce:1.3,atk:[Cc(.75,[1.9,1,0,.9],[1.1,-.6,0,.15],1),Pt(.75,.44,[0,{}],[.3,{s:[-.3,-.3,0],aR:[3,.3,0,.9],wR:[.3,0,0],h:[0,.02,-.06],aL:[1.2,.3,0,.4],n:[-.2,.2,0]},"o"],[.46,{s:[.6,.35,0],aR:[.9,0,0,.1],wR:[-.8,0,0],h:[0,-.12,.12],aL:[-.6,.5,0,.5],n:[-.45,-.2,0]},"i"],[1,{s:[0,0,0],h:[0,0,0],n:[0,0,0]}])],sk:[Pt(.6,.4,[0,{}],[.38,{h:[0,-.2,.06],s:[.75,.2,0],aL:[1.2,.1,0,.2],aR:[-.6,.5,0,.6],lL:[.9,.1,0,1],lR:[-.6,.1,0,1]},"o"],[.6,{h:[0,-.18,.06],s:[.7,.2,0]}],[1,{h:[0,0,0],s:[0,0,0]}]),Pt(.6,.38,[0,{}],[.3,{s:[0,.4,0],aL:[.9,.4,0,1.9],n:[0,-.3,0]},"o"],[.42,{s:[.2,-.5,0],aL:[1.55,.05,0,0],n:[-.1,.4,0],h:[0,-.05,.08]},"b"],[.75,{aL:[1.5,.05,0,.05],s:[.2,-.5,0]}],[1,{s:[0,0,0],n:[0,0,0],h:[0,0,0]}]),Pt(.9,.55,[0,{g:[0,null,0,0]}],[.3,{h:[0,-.2,0],s:[.4,0,0],aR:[-.5,.4,0,.6],aL:[-.5,.4,0,.6]},"o"],[.55,{g:[0,null,0,.7],h:[0,0,0],s:[-.3,0,0],aR:[3,.2,0,.1],aL:[2.6,.5,0,.3],lL:[.9,.1,0,1.4],lR:[.2,.1,0,.8]},"o"],[1,{g:[0,null,0,0],s:[0,0,0]}])]},{hold:{aR:[.55,.22,0,1.5],wR:[-.95,0,.3],aL:[.15,.3,0,.5]},run:{aR:[.5,.3,0,1.6],wR:[-1.05,0,.3],aL:[-.3,.45,0,.5]},lean:.12,light:1,atk:[Pt(.7,.44,[0,{}],[.3,{s:[0,-.7,0],n:[0,.6,0],aR:[1.2,.8,0,1.6],wR:[-1,0,0],aL:[1.2,.2,0,.3]},"o"],[.46,{s:[.2,.6,0],n:[-.1,-.5,0],aR:[1.45,-.1,0,.1],wR:[-1.5,0,0],aL:[-.4,.7,0,.4],h:[0,-.04,.1]},"b"],[1,{s:[0,0,0],n:[0,0,0],h:[0,0,0]}]),Pt(.7,.44,[0,{g:[0,0,0,0]}],[.45,{g:[0,Nn,0,.04],aR:[1.4,.9,0,.3],wR:[-.9,0,0],aL:[1,1.1,0,.3]}],[.8,{g:[0,Ke,0,0],aR:[1.3,.1,0,.4]},"o"],[1,{g:[0,Ke,0,0]}])],sk:[Pt(.65,.42,[0,{}],[.3,{s:[-.1,-1,0],n:[0,.8,0],aR:[1.4,1.2,0,.8],wR:[-.6,0,0],aL:[1.1,-.2,0,.6]},"o"],[.46,{s:[.25,.9,0],n:[-.1,-.7,0],aR:[1.4,-.6,0,.1],wR:[-1.2,0,0],aL:[.3,1.2,0,.3],h:[0,-.05,.08]},"i"],[1,{s:[0,0,0],n:[0,0,0],h:[0,0,0]}]),Pt(.6,.15,[0,{g:[0,0,0,0]}],[.45,{g:[.2,Nn,0,.4],aR:[2.9,.15,0,.1],wR:[-1.4,0,0],aL:[.6,1.2,0,.3],lL:[.3,.1,0,.9],lR:[-.4,.1,0,.6],n:[-.2,0,0]},"o"],[1,{g:[0,Ke,0,0],lL:[0,0,0,0],lR:[0,0,0,0]}]),Pt(1.2,.5,[0,{g:[0,0,0,0]}],[.25,{h:[0,-.15,0],s:[.3,0,0],aR:[.8,.1,0,1.4],aL:[.8,.1,0,1.4]},"o"],[.55,{g:[0,Ke,0,.75],h:[0,0,0],s:[-.25,0,0],n:[-.35,0,0],aR:[3,.1,0,.05],wR:[-1.45,0,0],aL:[1.2,1.4,0,.2],lL:[.2,.1,0,.8],lR:[-.3,.1,0,.4]},"o"],[.8,{g:[0,Ke*1.5,0,.6]},"l"],[1,{g:[0,Ke*2,0,0],s:[0,0,0],lL:[0,0,0,0],lR:[0,0,0,0]},"i"])]},{hold:{aR:[.15,.35,0,.45],wR:[-.85,.35,0],aL:[.1,.22,0,.6],h:[0,-.04,0],s:[.14,-.2,0],n:[-.1,.2,0]},run:{aR:[-.9,.3,0,.2],wR:[.5,0,0],aL:[-.8,.3,0,.3]},lean:.5,sneak:1,atk:[Cc(.62,[2.2,1.1,0,.8],[.8,-.7,0,.1],1,{wa:[.5,0,0],wb:[-.4,0,0]}),Pt(.62,.42,[0,{}],[.26,{s:[.2,.9,0],n:[-.1,-.7,0],aR:[.8,-.9,0,1.1],wR:[.2,0,0],h:[0,-.1,0]},"o"],[.44,{s:[.05,-.9,0],n:[0,.7,0],aR:[1.7,1.2,0,.05],wR:[-.4,0,0],h:[0,-.04,.12],aL:[-.6,.5,0,.7]},"i"],[.6,{aR:[2,1.4,0,.1]},"o"],[1,{s:[.14,-.2,0],h:[0,-.04,0],n:[-.1,.2,0]}]),Pt(.7,.44,[0,{g:[0,0,0,0]}],[.22,{h:[0,-.16,0],s:[.4,.8,0],aR:[.7,-.8,0,.9],wR:[.2,0,0]},"o"],[.5,{g:[0,-Ke,0,.16],h:[0,0,.06],s:[.1,-.3,0],aR:[1.45,.9,0,.05],wR:[-.6,0,0],aL:[1.2,1.2,0,.3]}],[1,{g:[0,-Ke,0,0],h:[0,-.04,0],s:[.14,-.2,0]}])],sk:[Pt(.45,.36,[0,{}],[.26,{s:[0,.7,0],n:[0,-.6,0],aL:[1.2,-.5,0,1.9]},"o"],[.38,{s:[.2,-.7,0],n:[-.1,.5,0],aL:[1.5,.35,0,0],h:[0,-.06,.08]},"i"],[1,{s:[.14,-.2,0],h:[0,-.04,0],n:[-.1,.2,0]}]),Pt(.5,.2,[0,{sq:0}],[.25,{aL:[1.2,-.25,0,1.7],aR:[1,-.2,0,1.9],wR:[.6,0,0],h:[0,-.12,0],s:[.25,0,0],n:[.1,0,0],sq:-.12},"o"],[.7,{sq:.05,h:[0,-.06,0]}],[1,{sq:0,h:[0,-.04,0],s:[.14,-.2,0]}]),Pt(.9,.4,[0,{}],[.34,{h:[0,-.24,-.05],s:[.55,.9,0],n:[-.4,-.7,0],aR:[.5,-.8,0,.9],wR:[-1.6,0,0],aL:[-.2,.2,0,.9],lL:[1,.15,0,.8],lR:[-.8,.15,0,.8]},"o"],[.46,{h:[0,-.16,.2],s:[.35,-1,0],n:[-.3,.8,0],aR:[1.55,1.3,0,0],wR:[-.2,0,0],aL:[-.9,.5,0,.2]},"i"],[.8,{h:[0,-.15,.16],s:[.35,-1.05,0],aR:[1.5,1.4,0,.05]}],[1,{h:[0,-.04,0],s:[.14,-.2,0],n:[-.1,.2,0]}])]},{hold:{aR:[.25,.28,0,.95],wR:[0,0,.15],aL:[.2,.3,0,.9]},run:{aR:[.3,.35,0,1.2],aL:[.1,.35,0,.9]},lean:.13,light:.6,atk:[Pt(.72,.44,[0,{}],[.3,{s:[-.05,-.8,0],n:[0,.7,0],aR:[1.9,.9,0,1],wR:[-.2,0,0],aL:[.9,.5,0,.9]},"o"],[.46,{s:[.25,.7,0],n:[-.1,-.5,0],aR:[1.3,-.4,0,.1],wR:[-1.3,0,0],aL:[.1,.9,0,.5],h:[0,-.05,.08]},"i"],[1,{s:[0,0,0],n:[0,0,0],h:[0,0,0]}]),Pt(.72,.44,[0,{}],[.3,{s:[.1,.8,0],n:[0,-.7,0],aR:[.8,-.7,0,1],wR:[-.6,0,0],h:[0,-.06,0]},"o"],[.46,{s:[0,-.8,0],n:[0,.6,0],aR:[1.7,.9,0,.1],wR:[-1.2,0,0],h:[0,0,.08]},"i"],[1,{s:[0,0,0],n:[0,0,0],h:[0,0,0]}])],sk:[Pt(.7,.42,[0,{}],[.3,{h:[0,-.14,0],s:[.4,1,0],n:[-.2,-.8,0],aR:[.5,-.8,0,.5],wR:[-1,0,0]},"o"],[.5,{h:[0,-.02,.08],s:[0,-.9,0],n:[-.1,.7,0],aR:[1.6,1,0,0],wR:[-1.1,0,0],aL:[-.3,.9,0,.4]},"i"],[.7,{aR:[2,1.2,0,.1],s:[-.1,-1,0]},"o"],[1,{s:[0,0,0],n:[0,0,0],h:[0,0,0]}]),Pt(.75,.46,[0,{}],[.32,{s:[-.4,0,0],n:[-.3,0,0],aR:[2.9,.1,0,.8],wR:[.2,0,0],aL:[2.6,0,0,1],h:[0,.03,-.04]},"o"],[.48,{s:[.65,0,0],n:[-.45,0,0],aR:[.95,0,0,.1],wR:[-1.4,0,0],aL:[.9,-.2,0,.3],h:[0,-.14,.08]},"i"],[.7,{s:[.6,0,0],h:[0,-.14,.08]}],[1,{s:[0,0,0],n:[0,0,0],h:[0,0,0]}]),Pt(1.1,.5,[0,{g:[0,0,0,0]}],[.2,{h:[0,-.16,0],s:[.3,.8,0],aR:[.8,-.5,0,.6],wR:[-1,0,0]},"o"],[.52,{g:[0,-Ke,0,.15],h:[0,0,0],s:[0,-.4,0],aR:[1.45,1.1,0,0],wR:[-1.2,0,0],aL:[1.2,1.2,0,.2]}],[.62,{s:[.45,0,0],g:[0,-Ke,0,0],aR:[1.5,0,0,0],wR:[-1.4,0,0],h:[0,-.1,.1],n:[-.4,0,0]},"i"],[1,{g:[0,-Ke,0,0],s:[0,0,0],n:[0,0,0],h:[0,0,0]}])]},{hold:{aR:[.15,.32,0,.7],wR:[.35,0,.1],aL:[.05,.42,0,.5],s:[-.04,0,0]},run:{aR:[.3,.4,0,1.3],wR:[.6,0,.3],aL:[.1,.45,0,.6]},lean:.14,wide:.06,heavy:1.2,atk:[Cc(.9,[1.9,1.1,0,.8],[1.05,-.5,0,.15],1),Pt(.9,.46,[0,{}],[.32,{s:[-.35,-.2,0],n:[-.2,.2,0],...ai(2.9,.15,0,.9,.3),wR:[.3,0,0],h:[0,.02,-.06]},"o"],[.48,{s:[.7,.1,0],n:[-.5,0,0],...ai(.9,0,0,.1,.3),wR:[-.75,0,0],h:[0,-.14,.12]},"i"],[.62,{s:[.72,.1,0],h:[0,-.15,.12]},"o"],[1,{s:[-.04,0,0],n:[0,0,0],h:[0,0,0]}])],sk:[Pt(.8,.45,[0,{}],[.3,{s:[-.2,0,0],...ai(1.5,.1,0,1.7,.4),wR:[1,0,0],h:[0,.02,0],n:[-.2,0,0]},"o"],[.46,{s:[.35,0,0],...ai(.8,.05,0,.9,.4),wR:[-.1,0,0],h:[0,-.16,.05],n:[-.3,0,0]},"i"],[.72,{h:[0,-.15,.05],s:[.33,0,0]}],[1,{s:[-.04,0,0],n:[0,0,0],h:[0,0,0]}]),Pt(.8,.42,[0,{g:[0,0,0,0]}],[.24,{s:[.2,-.9,0],aR:[1.2,1.1,0,.4],wR:[-.5,0,0],h:[0,-.1,0]},"o"],[.6,{g:[0,Ke,0,0],s:[.15,.4,0],aR:[1.35,.9,0,.05],wR:[-1.1,0,0],aL:[1,1.2,0,.3],h:[0,-.1,0]}],[1,{g:[0,Ke,0,0],s:[-.04,0,0],h:[0,0,0]}]),Pt(1.2,.5,[0,{g:[0,null,0,0]}],[.18,{h:[0,-.22,0],s:[.5,0,0],...ai(.3,.2,0,.9,.4)},"o"],[.45,{g:[0,null,0,.6],h:[0,0,0],s:[-.5,0,0],n:[-.2,0,0],...ai(3.05,.1,0,.8,.3),wR:[.4,0,0],lL:[1,.1,0,1.4],lR:[.1,.1,0,1]},"o"],[.54,{g:[0,null,0,0],h:[0,-.22,.1],s:[.85,0,0],n:[-.6,0,0],...ai(.8,0,0,.1,.3),wR:[-.75,0,0],lL:[.5,.15,0,.5],lR:[-.4,.15,0,.5]},"i"],[.78,{h:[0,-.2,.1],s:[.8,0,0]}],[1,{s:[-.04,0,0],n:[0,0,0],h:[0,0,0]}])]}],Qr={melee:{hold:{aR:[.5,.3,0,.9],wR:[.2,0,0],aL:[.7,.15,0,1.1]},run:{aR:[.4,.35,0,1],aL:[.7,.15,0,1.2]},lean:.14,bounce:1.4,atk:[Cc(.8,[2.1,.9,0,.9],[.9,-.4,0,.1],1)]},super:{hold:{...ai(.5,.1,-.2,1.1,.42),wR:[.6,0,.2]},run:{...ai(.45,.1,-.2,1.2,.42),wR:[.7,0,.3]},lean:.16,heavy:1.3,wide:.05,atk:[Pt(.95,.46,[0,{}],[.32,{s:[-.4,0,0],...ai(2.9,.1,0,.9,.3),wR:[.3,0,0]},"o"],[.48,{s:[.7,0,0],...ai(.9,0,0,.1,.3),wR:[-.7,0,0],h:[0,-.12,.1]},"i"],[1,{s:[0,0,0],h:[0,0,0]}])]},ranged:{hold:{aR:[.3,.25,0,1],wR:[.1,0,0],aL:[.1,.25,0,.6]},run:{aR:[.3,.3,0,1.1]},lean:.1,bounce:1.3,atk:[Pt(.8,.46,[0,{}],[.34,{s:[-.2,-.5,0],aR:[2.7,.4,0,.8],wR:[-.2,0,0],n:[-.1,.4,0]},"o"],[.48,{s:[.4,.4,0],aR:[1.3,0,0,.1],wR:[-1,0,0],n:[-.3,-.3,0],h:[0,-.05,.08]},"i"],[1,{s:[0,0,0],h:[0,0,0]}])]}};Qr.mech={hold:{aR:[.2,.35,0,.8],aL:[.2,.35,0,.8],s:[.1,0,0]},run:{aR:[.2,.4,0,.9],aL:[.2,.4,0,.9]},lean:.16,heavy:1.8,wide:.08,atk:Vs[3].atk,sk:Vs[3].sk};for(let r of[...Vs,...Object.values(Qr)])r.holdP=C0(r.hold),r.runP=C0(r.run||{});var kc=new mi,Cu=new mi,Pc=new kn,Pu=new N,jr=new N,dr=new N,Dn=new N,rv=new N(1,0,0),Mw=new N(0,1,0),k0=new N(0,0,1),D0=[new mi().setFromAxisAngle(k0,-Nn/4),new mi().setFromAxisAngle(k0,Nn/4)],L0=D0.map(r=>r.clone().invert()),Ri=(r,t,e,i,n="YXZ")=>r&&r.quaternion.setFromEuler(Pc.set(t,e,i,n)),tn=class{constructor(t,e){this.f=t,this.B=t.B,this.M=e,this.p=new Float32Array(Ja),this.off=new Float32Array(Ja),this.last=new Float32Array(Ja),this.t=Math.random()*9,this.ph=0,this.mv=0,this.act=null,this.fade=0,this.flinch=0,this.lod=0,this.sp=av(t),this.root=t.B.root,this.hipY=t.B.hips?t.B.hips.position.y:0,this.str=t.B.string?t.B.string.position.clone():null}play(t,e={}){this.act={cl:t,t:0,r:1,...e},this.jolt(e.blend??.09)}stop(t=.16){this.act&&(this.act=null,this.jolt(t))}jolt(t){this.fade=1,this.fs=1/t,this.off.set(this.last),this.jl=1}step(t,{mv:e=0,spd:i=0,scale:n=1}={}){var u;let s=this.p,a=this.M,o=this.act;this.t+=t,this.mv+=(e-this.mv)*Math.min(1,t*14);let l=this.mv,c=a.heavy||1;s.fill(0);let h=Math.sin(this.t*2.1/Math.sqrt(c));P0(s,a.holdP),s[1]+=h*.006-.004,s[6]+=h*.022,s[9]-=h*.018,s[12]+=h*.03,s[19]+=h*.025,s[13]+=h*.015,s[20]+=h*.015;let f=a.wide||.02;if(s[27]+=f,s[32]+=f,l>.01){this.ph=(this.ph+t*(i||5)/n/(a.sneak?1.55:1.32)*Nn)%Ke;let p=this.ph,d=Math.sin(p),x=Math.cos(p),g=a.lean||.15;P0(s,a.runP,l);let m=a.sneak?.95:a.light?.7:.82,v=(_,M)=>{let w=Math.sin(M),y=Math.cos(M);s[_]+=l*(w*m+.12),s[_+3]+=l*(.25+.95*Math.max(0,y)+.1*Math.max(0,-w)),s[_+4]+=l*(.25*w-.3*Math.max(0,y))};v(26,p),v(31,p+Nn),s[1]+=l*(Math.abs(x)*.055*(a.bounce||1)-.035),s[3]+=l*g*.35,s[6]+=l*g*.65,s[9]-=l*g*.8,s[4]-=l*d*.12,s[7]+=l*d*.26,s[10]-=l*d*.16,s[5]+=l*x*.03,s[8]-=l*x*.05;let b=a.sneak?.1:.55/c;s[12]-=l*d*b,s[19]+=l*d*b}if(o){o.t+=t*o.r;let p=o.at!=null?o.at:o.t/o.cl.d;o.loop&&(p%=1);let d=p>=1&&!o.hold&&!o.loop&&o.at==null;Jy(o.cl,Math.min(1,p),s,1),l>.3&&!o.solid&&(s[1]=s[1]*.5),d&&this.stop(.18)}if(this.jl){for(let p=0;p<Ja;p++)this.off[p]-=s[p];this.off[44]=Math.abs(this.off[44])>5?0:this.off[44],this.jl=0}if(this.fade>0){this.fade=Math.max(0,this.fade-t*this.fs);let p=ts(this.fade);for(let d=0;d<Ja;d++)s[d]+=this.off[d]*p}if(this.last.set(s),this.flinch>0){this.flinch=Math.max(0,this.flinch-t*6);let p=this.flinch*this.flinch;s[6]-=.16*p,s[9]-=.18*p,s[2]-=.03*p}this.apply(),(u=this.sp)==null||u.step(t)}apply(){let t=this.p,e=this.B,i=Zy(-t[1],0,.3),n=0;i>.002&&(n=Math.acos(1-i/.47)),e.root.position.y=t[46],Ri(e.root,t[43],t[44],t[45]),e.root.position.z=t[43]<-.8?(t[43]+.8)*-.5:0,e.hips.position.set(t[0],this.hipY+t[1],t[2]);let s=t[42];e.root.scale.set(1-s*.5,1+s,1-s*.5),Ri(e.hips,t[3],t[4],t[5]),Ri(e.spine,t[6]*.45,t[7]*.45,t[8]*.45),Ri(e.chest,t[6]*.55,t[7]*.55,t[8]*.55),Ri(e.head,t[9],t[10],t[11]);for(let a=0;a<2;a++){let o=a?"R":"L",l=a?19:12,c=a?-1:1,h=D0[a],f=L0[a];kc.setFromEuler(Pc.set(-t[l],c*t[l+2],c*t[l+1],"XZY")),e["arm"+o].quaternion.copy(kc).multiply(h),e["fore"+o].quaternion.copy(f).multiply(Cu.setFromAxisAngle(rv,-t[l+3])).multiply(h),e["hand"+o].quaternion.copy(f).multiply(Cu.setFromEuler(Pc.set(-t[l+4],c*t[l+5],c*t[l+6]))).multiply(h);let u=e["weap"+o],p=a?39:36;u&&u.quaternion.copy(f).multiply(Cu.setFromEuler(Pc.set(-t[p],c*t[p+1],c*t[p+2]))).multiply(h);let d=a?31:26;Ri(e["leg"+o],-(t[d]+n)-t[3],c*t[d+2],c*t[d+1]-t[5]),Ri(e["shin"+o],t[d+3]+2*n,0,0),Ri(e["foot"+o],-(t[d+4]+n),0,0)}if(e.string){let a=e.string;Pu.set(0,0,1).applyQuaternion(L0[0]),a.position.copy(this.str).addScaledVector(Pu,-.42*t[47])}}};function av(r){let t=[],e=r.B,i=r.meta.tips||{};for(let l in e)if(l.startsWith("sp_")){let c=e[l],h=c.children.find(u=>u.isBone&&u.name.startsWith("sp_")),f;if(h)f=h.position.clone();else{let u=l.replace(/_\d+$/,""),p=i[u]||i[l];if(p){c.updateWorldMatrix(!0,!1);let d=Pu.setFromMatrixPosition(c.matrixWorld),x=r.restPos?r.restPos[l]:null;f=x?new N(p[0]-x[0],p[1]-x[1],p[2]-x[2]):new N(0,-.1,0)}else f=new N(0,-.1,0)}f.length()<.01&&f.set(0,-.08,0),t.push({b:c,r:f,l:f.length(),d:f.clone().normalize(),p:null,v:new N})}if(!t.length)return null;let n=new mi,s=new mi,a=new N,o=new N;return{L:t,wind:new N,reset(){for(let l of t)l.p=null},step(l){let c=Math.min(l,.04);for(let h of t){let f=h.b;f.parent.updateWorldMatrix(!0,!1),f.parent.matrixWorld.decompose(a,s,o);let u=o.x;jr.copy(f.position).applyMatrix4(f.parent.matrixWorld),dr.copy(h.d).applyQuaternion(s);let p=h.l*u;h.p||(h.p=jr.clone().addScaledVector(dr,p),h.v.set(0,0,0)),Dn.copy(jr).addScaledVector(dr,p).sub(h.p),Dn.lengthSq()>9&&(h.p.copy(jr).addScaledVector(dr,p),h.v.set(0,0,0),Dn.set(0,0,0)),h.v.addScaledVector(Dn,c*150),h.v.y-=c*2.2*u,h.v.addScaledVector(this.wind,c),h.v.multiplyScalar(Math.max(0,1-c*9.5)),h.p.addScaledVector(h.v,c),Dn.copy(h.p).sub(jr);let d=Dn.length()||1;Dn.multiplyScalar(1/d);let x=Dn.dot(dr);x<.35&&(Dn.addScaledVector(dr,.35-x+.2).normalize(),h.v.multiplyScalar(.6)),h.p.copy(jr).addScaledVector(Dn,p),kc.setFromUnitVectors(dr,Dn),n.copy(s).invert().multiply(kc).multiply(s),f.quaternion.copy(n),f.updateMatrixWorld(!0)}}}}var Lc=class{constructor(t,e={}){this.f=t,this.B=t.B,this.o=e,this.t=Math.random()*9,this.ph=0,this.mv=0,this.a=null,this.dead=0,this.flinch=0,this.rest={};for(let i in t.B)this.rest[i]=t.B[i].position.clone()}play(t,e=.6){this.a={n:t,t:0,d:e}}step(t,{mv:e=0,spd:i=0,scale:n=1}={}){let s=this.B,a=this.o,o=a.heavy||1;this.t+=t,this.mv+=(e-this.mv)*Math.min(1,t*10);let l=this.mv,c=Math.sin(this.t*2/o);this.ph=(this.ph+t*(i||4)/n/(a.stride||.9)*Nn)%Ke;let h=this.ph,f=c*.008,u=0,p=0,d=c*.03,x=Math.sin(this.t*.7)*.12*(1-l),g=.02+c*.02,m=0,v=0,b=[0,0,0,0],_=[0,0,0,0],M=0,w=[h,h+Nn,h+Nn,h+Ke];for(let S=0;S<4;S++)b[S]=l*Math.sin(w[S])*.55,_[S]=l*Math.max(0,Math.cos(w[S]))*.8;f+=l*Math.abs(Math.sin(h))*.03,u+=l*Math.cos(h*2)*.03,d+=l*Math.sin(h*2)*.05;let y=this.a;if(y){y.t+=t;let S=Math.min(1,y.t/y.d),C=S<.4?ts(S/.4):S<.52?1-2*((S-.4)/.12)**2:-1+ts((S-.52)/.48);if(y.n==="bite")p-=C*.12,u-=C*.12,d-=C*.45,g+=S<.46?ts(S/.4)*.6:.1,b[0]+=C*.3,b[1]+=C*.3;else if(y.n==="slam"){let A=S<.5?ts(S/.45):Math.max(0,1-((S-.5)/.1)**2);u-=A*.55,M+=A*.25,b[0]+=A*.9,b[1]+=A*.9,_[0]+=A*.9,_[1]+=A*.9,d+=A*.3,S>.55&&(f-=.08*(1-ts((S-.55)/.45)),d+=.25*(1-ts((S-.55)/.45))),g+=S>.3&&S<.8?.5:0}else if(y.n==="roar"){let A=Math.sin(Math.min(1,S*1.3)*Nn);d-=A*.5,g+=A*.7,u-=A*.08,x+=Math.sin(y.t*40)*.02*A}else if(y.n==="hop"){let A=Math.sin(S*Nn);M+=A*.35,u+=(S-.5)*.4,b[2]-=A*.5,b[3]-=A*.5}S>=1&&(this.a=null)}if(this.flinch>0&&(this.flinch=Math.max(0,this.flinch-t*5),d-=this.flinch*.25,p-=this.flinch*.03),this.dead>0){this.dead=Math.min(1,this.dead+t*1.6);let S=this.dead<.6?(this.dead/.6)**2:1;v=S*1.45,f-=S*(this.rest.body.y*.45),d+=S*.3;for(let C=0;C<4;C++)b[C]=S*(C<2?.5:-.4),_[C]=S*.4}s.root.position.y=M,s.body.position.copy(this.rest.body),s.body.position.y+=f,s.body.position.z+=p,Ri(s.body,u,0,v),Ri(s.chest,m,0,0),Ri(s.neck,d*.5,x*.5,0),Ri(s.head,d*.5-u*.5,x*.5,0),s.jaw&&Ri(s.jaw,g,0,0),["lFL","lFR","lBL","lBR"].forEach((S,C)=>{Ri(s[S],-b[C]-u*.9,0,0),Ri(s["s"+S.slice(1)],_[C],0,0)});for(let S=0;S<3;S++)s["tail"+S]&&Ri(s["tail"+S],.05*c,Math.sin(this.t*(a.wag||2.4)-S*.7)*(a.wag?.35:.18),0)}},Ic=class{constructor(t){this.f=t,this.B=t.B,this.ph=0,this.a=null,this.t=0,this.flinch=0,this.dead=0,this.rz=t.B.ram?t.B.ram.position.z:0}play(t,e=.8){this.a={t:0,d:e}}step(t,{mv:e=0,spd:i=0,scale:n=1}={}){this.t+=t;let s=this.B;e>.1&&(this.ph+=t*(i||3)/n/.24);for(let a of["wFL","wFR","wBL","wBR"])s[a]&&(s[a].rotation.x=this.ph);if(s.body.rotation.x=e*Math.sin(this.t*13)*.012,s.body.rotation.z=e*Math.sin(this.t*9)*.015+this.dead*.5,this.dead>0&&(this.dead=Math.min(1,this.dead+t*2)),this.a&&s.ram){this.a.t+=t;let a=Math.min(1,this.a.t/this.a.d);s.ram.position.z=this.rz+(a<.4?-ts(a/.4)*.26:a<.5?-.26+(a-.4)/.1*.62:.36*(1-ts((a-.5)/.5))),a>=1&&(this.a=null)}}},Ws={DEATH:jy,WIN:Qy,STUN:tv,AIR:ev,DASH:iv,RECALL:nv,STUDY:sv};var ov={crownfall:{lo:[.05,.075,.018],hi:[.52,.5,.13],alt:[.36,.46,.12],fl:[.95,.62,.66],fn:.05},lanterndeep:{lo:[.01,.036,.022],hi:[.17,.34,.15],alt:[.1,.27,.19],fl:[.72,.8,.98],fn:.05},rootwild:{lo:[.02,.06,.012],hi:[.36,.56,.12],alt:[.2,.46,.13],fl:[.98,.66,.2],fn:.04}};function lv(r,t){let e=4021,i=()=>(e=Math.imul(e^e>>>15,2246822519)+2654435769|0,((e^e>>>13)>>>0)/4294967296),n=[],s=[],a=[],o=[];for(let l=0;l<r;l++){let c=l/r*6.2832+i()*.9,h=.03+i()*.13,f=.72+i()*.42,u=.05+i()*.03,p=.16+i()*.34,d=c+(i()-.5)*1.6,x=Math.cos(c)*h,g=Math.sin(c)*h,m=Math.cos(c),v=Math.sin(c),b=-Math.sin(d),_=Math.cos(d),M=i(),w=n.length/3;for(let y=0;y<=t;y++){let S=y/t,C=f*(S-.16*S*S*S),A=p*S*S,P=u*(y===t?0:(1-S)**.55*(.75+.7*S)),F=Math.cos(d),L=Math.sin(d);for(let z of y===t?[0]:[-1,1])n.push(x+m*A+b*P*z,C,g+v*A+_*P*z),s.push(F*.75+b*z*.35,.55,L*.75+_*z*.35),a.push(S,M)}for(let y=0;y<t;y++){let S=w+y*2;y===t-1?o.push(S,S+1,S+2):o.push(S,S+1,S+2,S+1,S+3,S+2)}}return{P:new Float32Array(n),N:new Float32Array(s),B:new Float32Array(a),I:new Uint16Array(o)}}function cv(r,t,e,i,n,s){let a=ov[s.key];return new Me({side:Ze,uniforms:Object.assign({},r,{tB:{value:i.b},tL:{value:i.l},uS:{value:new Nt(n.w,n.h)},gLo:{value:new N(...a.lo)},gHi:{value:new N(...a.hi)},gAlt:{value:new N(...a.alt)},gFl:{value:new N(...a.fl)},gFn:{value:a.fn}}),vertexShader:`#include <common>
      attribute vec2 blade, iP; attribute vec4 iK; varying vec3 vP,vN,vL,vC; varying vec2 vB; varying float vS;
      uniform sampler2D tB,tL,uNoise; uniform vec2 uS; uniform float uTime; uniform vec4 uGP[4]; uniform vec3 gLo,gHi,gAlt,gFl; uniform float gFn;
      void main(){ float s=iK.x*255./180., a=iK.y*6.2832, kind=floor(iK.z*2.55+.5); vec2 c=iP*(32767./500.); float ca=cos(a), sa=sin(a);
        vec3 p=position*vec3(mix(1.,1.35,step(.5,kind))*(.55+.45*s),1.,mix(1.,1.35,step(.5,kind))*(.55+.45*s)); p.y*=s; p.xz=mat2(ca,-sa,sa,ca)*p.xz; vec3 n=normal; n.xz=mat2(ca,-sa,sa,ca)*n.xz;
        float h=blade.x*blade.x*s; float gust=texture2D(uNoise,c*.021+vec2(uTime*.035,uTime*.012)).r; float w=(gust-.35)*1.1+sin(uTime*2.3+c.x*1.1+c.y*.8+blade.y*5.)*.10;
        p.xz+=vec2(.36,.15)*w*h; p.y-=abs(w)*h*.10;
        for(int i=0;i<4;i++){ vec2 d=c+p.xz*.5-uGP[i].xz; float l=length(d)+1e-3, f=smoothstep(uGP[i].w,uGP[i].w*.25,l)*step(uGP[i].y,9.); p.xz+=d/l*f*h*.62; p.y*=1.-f*.42; }
        vP=vec3(c.x+p.x,p.y,c.y+p.z); vN=n; vB=vec2(blade.x,s);
        vec2 uv=c/uS+.5; vec3 l0=texture2D(tL,uv).rgb; vL=l0*l0; vS=texture2D(tB,uv).g;
        vec3 hi=mix(gHi,gAlt,smoothstep(.3,.7,texture2D(uNoise,c*.06).g+iK.w*.3-.15)); float fl=step(1.-gFn,fract(iK.w*7.13+blade.y*3.7))*step(.45,s);
        vC=mix(mix(gLo,hi,pow(blade.x,1.25)),gFl,fl*smoothstep(.70,.86,blade.x));
        gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:`#include <common>
      ${t}
      varying vec3 vP,vN,vL,vC; varying vec2 vB; varying float vS;
      void main(){ vec3 V=normalize(cameraPosition-vP), N=normalize(vN); if(!gl_FrontFacing) N.xz=-N.xz; N=normalize(N+vec3(0.,.35,0.));
        float cl=clouds(vP), nl=saturate(dot(N,uSun)), back=saturate(dot(-V,uSun)*.5+.35)*vB.x;
        vec3 sun=uSunC*vS*cl; float ao=mix(.30,1.,vB.x);
        vec3 col=vC*(amb(vL)*ao*1.12+sun*(nl*.95+back*.55)*ao);
        vec3 H=normalize(uSun+V); col+=sun*pow(saturate(dot(N,H)),22.)*.16*vB.x+amb(vL)*.05*pow(1.-saturate(dot(N,V)),3.)*vB.x;
        for(int i=0;i<4;i++){ vec3 d=uLP[i].xyz-vP; float l2=dot(d,d), r=uLP[i].w; float f=saturate(1.-l2/(r*r)); if(f>0.) col+=uLC[i]*f*f*vC*(.35+.65*vB.x); }
        float fw=fow(vP); col=mix(col*vec3(.34,.40,.52),col,fw);
        gl_FragColor=vec4(col,1.); ${e} }`})}function N0(r,t,e,{meta:i,A:n},s,a,o,l){let c=lv(l.high?7:5,l.high?4:3),h=cv(r,t,e,s,a,o),f=[],u=n.p.a,p=n.k.a,d=i.starts,x=l.dens??1;for(let g=0;g<8;g++){let m=d[g],v=d[g+1]-m;if(!v)continue;let b=null;if(x<.99){b=[];for(let L=m;L<m+v;L++)(p[L*4+2]<50||p[L*4+3]*7%100<x*100)&&b.push(L)}let _=b?b.length:v,M=new Int16Array(_*2),w=new Uint8Array(_*4),y=99,S=-99,C=99,A=-99;for(let L=0;L<_;L++){let z=b?b[L]:m+L;M[L*2]=u[z*2],M[L*2+1]=u[z*2+1];for(let O=0;O<4;O++)w[L*4+O]=p[z*4+O];let Y=M[L*2]/500,q=M[L*2+1]/500;y=Math.min(y,Y),S=Math.max(S,Y),C=Math.min(C,q),A=Math.max(A,q)}let P=new Yn;P.instanceCount=_,P.setAttribute("position",new ne(c.P,3)),P.setAttribute("normal",new ne(c.N,3)),P.setAttribute("blade",new ne(c.B,2)),P.setIndex(new ne(c.I,1)),P.setAttribute("iP",new Ts(M,2,!0)),P.setAttribute("iK",new Ts(w,4,!0)),P.boundingSphere=new ei(new N((y+S)/2,.5,(C+A)/2),Math.hypot(S-y,A-C)/2+1);let F=new me(P,h);F.matrixAutoUpdate=!1,F.renderOrder=0,F.name="grass"+g,f.push(F)}return f}var pn=N,en=[{key:"crownfall",sun:[1,.8,.56],sunK:1.55,ind:1,fog:[.93,.78,.76],fogY:[-1.2,-6.8],exposure:.92,sky:[[-1,.98,.8,.72],[-.05,1.05,.84,.7],[.12,.92,.8,.84],[1,.36,.52,.92]],disc:9,env:.75,inlay:[.95,.6,.2],below:"cloud",tint:[1,.985,.96],lift:[.012,.008,.02],sat:1.1,rim:[1,.82,.62]},{key:"lanterndeep",sun:[.56,.72,1],sunK:1.25,ind:2.1,cl:.45,warm:5,fog:[.035,.07,.1],fogY:[-.7,-3.4],exposure:1.15,sky:[[-1,.02,.05,.08],[0,.1,.18,.26],[.2,.06,.11,.2],[1,.02,.035,.09]],disc:2.5,env:1,inlay:[.72,.47,.19],below:"water",wet:1,tint:[.96,1,1.05],lift:[0,.008,.02],sat:1.12,rim:[.5,.78,1]},{key:"rootwild",sun:[1,.95,.72],sunK:1.15,ind:1,fog:[.16,.24,.17],fogY:[-1,-5.5],exposure:1.08,sky:[[-1,.1,.16,.08],[0,.5,.62,.48],[.3,.62,.74,.66],[1,.42,.58,.56]],disc:3,env:.7,inlay:[.62,.5,.28],below:"deep",tint:[.98,1.02,.97],lift:[.005,.012,.008],sat:1.1,rim:[.8,1,.75]}],ja=4;function hv(){let r=[];for(let e=0;e<ja;e++)r.push(new jt(0,-50,0,1));let t=r.map(()=>new pn);return{uTime:{value:0},uSun:{value:new pn(0,1,0)},uSunC:{value:new pn(1,1,1)},uIk:{value:1},uEnv:{value:null},uEnvK:{value:1},uFogC:{value:new pn},uFogY:{value:new Nt(-1,-6)},uLP:{value:r},uLC:{value:t},uNoise:{value:null},uFow:{value:null},uFowK:{value:0},uCl:{value:1},uWarm:{value:0},uGP:{value:[0,1,2,3].map(()=>new jt(0,99,0,1))},uTeamA:{value:new Ft("#3f8cff")},uTeamB:{value:new Ft("#ff4a3d")}}}var ta=`
  uniform vec3 uSun, uSunC, uFogC; uniform float uIk, uEnvK, uTime, uFowK, uCl, uWarm; uniform vec2 uFogY; uniform samplerCube uEnv; uniform sampler2D uNoise, uFow;
  uniform vec4 uLP[${ja}]; uniform vec3 uLC[${ja}];
  float D(float nh, float a){ float a2=a*a; float d=nh*nh*(a2-1.)+1.; return a2/(3.14159*d*d+1e-5); }
  vec3 shade(vec3 alb, vec3 N, vec3 V, float rough, float metal, vec3 ind, float vis, float ao, vec3 P){
    float ndl=saturate(dot(N,uSun)), ndv=saturate(dot(N,V))+1e-3;
    vec3 H=normalize(uSun+V); float nh=saturate(dot(N,H)), vh=saturate(dot(V,H));
    float a=max(.045,rough*rough);
    vec3 f0=mix(vec3(.04),alb,metal), dif=alb*(1.-metal);
    float k=a*.5; float vis1=.25/((ndl*(1.-k)+k)*(ndv*(1.-k)+k));
    vec3 F=f0+(1.-f0)*pow(1.-vh,5.);
    vec3 sun=uSunC*ndl*vis;
    vec3 col=dif*(ind*ao+sun)+F*min(D(nh,a)*vis1,24.)*sun*3.14159*.32;
    vec3 R=reflect(-V,N);
    vec3 Fe=f0+(max(vec3(1.-rough),f0)-f0)*pow(1.-ndv,5.);
    float oc=saturate(dot(ind,vec3(.5))*1.6)*(.35+.65*ao);
    col+=textureLod(uEnv,R,sqrt(rough)*5.5).rgb*uEnvK*Fe*oc*(1.-.45*rough);
    for(int i=0;i<${ja};i++){ vec3 d=uLP[i].xyz-P; float l2=dot(d,d), r=uLP[i].w; float f=saturate(1.-l2/(r*r)); if(f>0.){ vec3 l=d*inversesqrt(l2+.01);
      float n=saturate(dot(N,l)*.8+.2); vec3 h=normalize(l+V); col+=uLC[i]*f*f*(dif*n+F*pow(saturate(dot(N,h)),40.)*(1.-rough)*1.5); } }
    return col; }
  vec3 amb(vec3 i){ float w=max(0.,i.r-i.b*.66); return i*uIk+vec3(1.,.50,.17)*w*uWarm; }
  float clouds(vec3 P){ return mix(1.,smoothstep(.30,.62,texture2D(uNoise,P.xz*.011+vec2(uTime*.0042,uTime*.0021)).r),uCl); }
  float fow(vec3 P){ return uFowK<=0.?1.:mix(1.,texture2D(uFow,vec2((P.x+52.)/104.,(P.z+23.)/46.)).r,uFowK); }
`,ea=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>`,F0=`#include <common>
  #include <shadowmap_pars_vertex>`,O0=`#include <common>
  #include <packing>
  #include <lights_pars_begin>
  #include <shadowmap_pars_fragment>
  #include <shadowmask_pars_fragment>`;function Qa(r){let t=new Me({vertexShader:r.v,fragmentShader:r.f,lights:!!r.shadow,defines:r.defines||{},side:r.side??$n,transparent:!!r.transparent,depthWrite:r.depthWrite??!0,blending:r.blending??Ns,uniforms:r.shadow?uc.clone(vt.lights):{}});return Object.assign(t.uniforms,r.u),t}function uv(r,t,e,i){return Qa({shadow:!0,defines:{HIGH:i.high?1:0,WET:e.look.wet?1:0},u:{...r,tA:{value:t.a},tB:{value:t.b},tL:{value:t.l},tI:{value:t.i},c0:{value:t.c[0]},c1:{value:t.c[1]},c2:{value:t.c[2]},c3:{value:t.c[3]},n0:{value:t.n[0]},n1:{value:t.n[1]},n2:{value:t.n[2]},n3:{value:t.n[3]},uInlay:{value:new pn(...e.look.inlay)},uPx:{value:new Nt(e.w,e.h)}},v:`${F0}
      varying vec3 vP; varying vec2 vUv;
      void main(){ vUv=uv; vec4 worldPosition=modelMatrix*vec4(position,1.); vP=worldPosition.xyz; vec3 transformedNormal=normalMatrix*vec3(0.,1.,0.);
        #include <shadowmap_vertex>
        gl_Position=projectionMatrix*viewMatrix*worldPosition; }`,f:`${O0}
      ${ta}
      uniform sampler2D tA,tB,tL,tI,c0,c1,c2,c3,n0,n1,n2,n3; uniform vec3 uInlay; uniform vec2 uPx; varying vec3 vP; varying vec2 vUv;
      void main(){
        vec3 A=texture2D(tA,vUv).rgb, B=texture2D(tB,vUv).rgb, L=texture2D(tL,vUv).rgb; vec3 ind=amb(L*L);
        vec2 t=vP.xz/8., dx=dFdx(t), dy=dFdy(t);
        float w0=saturate(1.-A.r-A.g-A.b); vec4 w=vec4(w0,A);
        // the finer ground creeps along the joints of the coarser instead of fading over it
        vec3 q0=textureGrad(c0,t,dx,dy).rgb; float hh=dot(q0,vec3(.4));
        w=max(w-vec4(0.,hh*(1.-w.yzw)*.55),0.); w=pow(w,vec4(1.6)); w/=dot(w,vec4(1.));
        vec3 c=vec3(0.), n=vec3(0.);
        if(w.x>.02){ c+=w.x*q0; n+=w.x*textureGrad(n0,t,dx,dy).rgb; }
        if(w.y>.02){ c+=w.y*textureGrad(c1,t,dx,dy).rgb; n+=w.y*textureGrad(n1,t,dx,dy).rgb; }
        if(w.z>.02){ c+=w.z*textureGrad(c2,t,dx,dy).rgb; n+=w.z*textureGrad(n2,t,dx,dy).rgb; }
        if(w.w>.02){ c+=w.w*textureGrad(c3,t,dx,dy).rgb; n+=w.w*textureGrad(n3,t,dx,dy).rgb; }
        float sum=w.x*step(.02,w.x)+w.y*step(.02,w.y)+w.z*step(.02,w.z)+w.w*step(.02,w.w); c/=sum; n/=sum;
        float rough=n.b, metal=0.; vec2 nx=n.rg*2.-1.;
        float ma=texture2D(uNoise,vP.xz*.021).g; c*=mix(.86,1.12,ma);
        #if WET
          float pud=smoothstep(.30,.62,B.b+(.5-hh)*.55); rough=mix(rough*.78,.05,pud); nx=mix(nx,nx*.10+(texture2D(uNoise,vP.xz*.9+uTime*.05).rg-.5)*.05,pud); c*=mix(.88,.42,pud);
        #endif
        float s=texture2D(tI,vUv).r-.5, aa=max(fwidth(s),.008);
        if(s>-.12){
          vec2 e=vec2(.045)/vec2(116.,60.);
          vec2 g=vec2(texture2D(tI,vUv+vec2(e.x,0.)).r-texture2D(tI,vUv-vec2(e.x,0.)).r, texture2D(tI,vUv+vec2(0.,e.y)).r-texture2D(tI,vUv-vec2(0.,e.y)).r);
          float k=smoothstep(-aa,aa,s-.004), edge=smoothstep(.05,.0,s)*k, rimo=smoothstep(-.06,0.,s)*(1.-k);
          float w1=texture2D(uNoise,vP.xz*.31).r;
          c=mix(c*(1.-.45*rimo),uInlay*mix(.62,1.12,w1),k); metal=k; rough=mix(rough,mix(.24,.44,w1),k);
          nx=mix(nx,nx*.35,k)-vec2(g.x,-g.y)*edge*2.6; }
        vec3 N=normalize(vec3(nx.x,sqrt(max(.05,1.-dot(nx,nx))),-nx.y));
        float sh=getShadowMask(); float cl=clouds(vP);
        vec3 V=normalize(cameraPosition-vP);
        vec3 col=shade(c,N,V,rough,metal,ind,B.g*sh*cl,mix(1.,.72+.28*sh,.5)*1.,vP);
        float fw=fow(vP); col=mix(col*vec3(.34,.40,.52),col,fw);
        gl_FragColor=vec4(col,1.); ${ea} }`})}function U0(r,t,e={}){return Qa({shadow:!0,side:Ze,defines:{CLIFF:e.cliff?1:0},u:{...r,tC:{value:t.c},tN:{value:t.n},tR:{value:t.r||t.c}},v:`${F0}
      attribute vec4 lit; attribute float sway; varying vec3 vP,vN; varying vec2 vUv; varying vec4 vL; uniform float uTime;
      void main(){ vUv=uv; vL=vec4(lit.rgb*lit.rgb,lit.a); vec3 p=position;
        #if CLIFF
          vUv=vec2(uv.x*64.,uv.y);
        #endif
        if(sway>0.){ float h=max(0.,p.y-.6)*.35; float g=sin(uTime*1.3+p.x*.35+p.z*.25)*.6+sin(uTime*2.9+p.x*1.7+p.z*1.3)*.25; p.xz+=vec2(.075,.035)*g*h*sway; p.y+=sin(uTime*5.1+p.x*9.+p.z*7.)*.008*sway*h; }
        vec4 worldPosition=modelMatrix*vec4(p,1.); vP=worldPosition.xyz; vN=normal; vec3 transformedNormal=normalMatrix*normal;
        #include <shadowmap_vertex>
        gl_Position=projectionMatrix*viewMatrix*worldPosition; }`,f:`${O0}
      ${ta}
      uniform sampler2D tC,tN,tR; varying vec3 vP,vN; varying vec2 vUv; varying vec4 vL;
      void main(){
        vec3 c=texture2D(tC,vUv).rgb; vec3 V=normalize(cameraPosition-vP);
        vec3 N0=normalize(vN); if(!gl_FrontFacing) N0=-N0;
        vec3 m=texture2D(tN,vUv).rgb; vec2 nx=m.rg*2.-1.; float rough,metal=0.,glow=0.;
        #if CLIFF
          rough=m.b; vec3 nm=vec3(nx.x,nx.y,sqrt(max(.05,1.-dot(nx,nx))));
        #else
          vec3 r=texture2D(tR,vUv).rgb; rough=r.g; metal=r.b; glow=r.r; vec3 nm=vec3(nx.x,-nx.y,max(.1,m.b*2.-1.)); nm.y=-nm.y;
        #endif
        vec3 p1=dFdx(vP),p2=dFdy(vP); vec2 u1=dFdx(vUv),u2=dFdy(vUv);
        vec3 q=cross(p2,N0),q2=cross(N0,p1); vec3 T=q*u1.x+q2*u2.x, Bt=q*u1.y+q2*u2.y; float im=inversesqrt(max(dot(T,T),dot(Bt,Bt))+1e-20);
        vec3 N=normalize(T*im*nm.x-Bt*im*nm.y+N0*nm.z);
        vec3 ind=amb(vL.rgb); float cl=clouds(vP);
        float sh=getShadowMask();
        vec3 col=shade(c,N,V,rough,metal,ind,vL.a*sh*cl,1.,vP);
        col+=c*glow*3.4*(.85+.15*sin(uTime*9.+vP.x*3.)*sin(uTime*13.+vP.z*2.));
        float fg=smoothstep(uFogY.x,uFogY.y,vP.y); col=mix(col,uFogC,fg*.96);
        float fw=fow(vP); col=mix(col*vec3(.36,.42,.54),col,fw);
        gl_FragColor=vec4(col,1.); ${ea} }`})}function B0(r=256){let t=20261,e=()=>(t=Math.imul(t^t>>>15,2246822519)+2654435769|0,((t^t>>>13)>>>0)/4294967296),i=new Uint8Array(r*r*4),n=[[46,.09,.17],[210,.035,.075],[900,.014,.032]];for(let a=0;a<3;a++){let o=new Float32Array(r*r),l=a===0?new Float32Array(r*r):null;for(let c=0;c<n[a][0];c++){let h=e()*r,f=e()*r,u=(n[a][1]+(n[a][2]-n[a][1])*e()**1.6)*r,p=.62+.38*e(),d=e(),x=Math.ceil(u);for(let g=-x;g<=x;g++)for(let m=-x;m<=x;m++){let v=Math.floor(h)+m,b=Math.floor(f)+g,_=(v-h)/u,M=(b-f)/u,w=1-_*_-M*M;if(w<=0)continue;let y=(b%r+r)%r*r+(v%r+r)%r,S=Math.sqrt(w)*p;S>o[y]&&(o[y]=S,l&&(l[y]=d))}}for(let c=0;c<r*r;c++)i[c*4+a]=o[c]*255,l&&(i[c*4+3]=30+l[c]*225)}let s=new Oi(i,r,r);return s.wrapS=s.wrapT=Wn,s.magFilter=ke,s.minFilter=Ei,s.generateMipmaps=!0,s.needsUpdate=!0,s}function dv(r=256){let t=907,e=()=>(t=Math.imul(t^t>>>15,2246822519)+2654435769|0,((t^t>>>13)>>>0)/4294967296),i=[];for(let c=0;c<26;c++){let h=e()*6.2832,f=2+e()**1.5*13,u=Math.round(Math.cos(h)*f),p=Math.round(Math.sin(h)*f),d=Math.hypot(u,p);d&&i.push([u,p,1/d**1.05,e()*6.2832])}let n=new Float32Array(r*r*3),s=0,a=0;for(let c=0;c<r;c++)for(let h=0;h<r;h++){let f=0,u=0,p=0;for(let[x,g,m,v]of i){let b=(x*h+g*c)/r*6.2832+v,_=Math.cos(b)*m;p+=Math.sin(b)*m,f+=_*x,u+=_*g}let d=(c*r+h)*3;n[d]=f,n[d+1]=u,n[d+2]=p,s=Math.max(s,Math.abs(f),Math.abs(u)),a=Math.max(a,Math.abs(p))}let o=new Uint8Array(r*r*4);for(let c=0;c<r*r;c++)o[c*4]=127.5+n[c*3]/s*127,o[c*4+1]=127.5+n[c*3+1]/s*127,o[c*4+2]=127.5+n[c*3+2]/a*127,o[c*4+3]=255;let l=new Oi(o,r,r);return l.wrapS=l.wrapT=Wn,l.magFilter=ke,l.minFilter=Ei,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,l}var ku="varying vec3 vP; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }";function fv(r,t){return Qa({defines:{STEPS:t.high?9:4},u:{...r,uPuff:{value:B0()}},v:ku,f:`#include <common>
      ${ta}
      uniform sampler2D uPuff; varying vec3 vP;
      float hgt(vec2 p){ vec2 d=vec2(uTime*.16,uTime*.05); vec2 w=(texture2D(uNoise,(p+d)*.013).rg-.5); vec2 q=p+d+w*5.; vec4 a=texture2D(uPuff,q*.026), b=texture2D(uPuff,q*.047+.37); float m=smoothstep(.34,.62,texture2D(uNoise,(p+d*.7)*.0085+.2).r); return saturate((a.r*.60+b.g*.26+b.b*.14)*(.34+.80*m)); }
      void main(){ vec3 V=normalize(vP-cameraPosition); vec3 P=vP; float top=5.2; float st=top/float(STEPS);
        float h=0.,hp=0.; vec3 s=V/(-V.y)*st; vec3 Q=P-s*float(STEPS); float z=top;
        for(int i=0;i<STEPS;i++){ hp=h; h=hgt(Q.xz)*top; if(z<h) break; Q+=s; z-=st; }
        h/=top; vec2 e=vec2(.42,0.); float hx=hgt(Q.xz+e.xy)-hgt(Q.xz-e.xy), hz=hgt(Q.xz+e.yx)-hgt(Q.xz-e.yx); vec3 N=normalize(vec3(-hx*3.4,1.,-hz*3.4));
        vec3 S=normalize(uSun*vec3(1.,.50,1.)); float l=saturate(dot(N,S)*.70+.30); float far=hgt(Q.xz+S.xz*2.2)-h; l*=1.-saturate(far*2.6)*.60;
        vec3 deep=vec3(.17,.24,.42), sh=vec3(.46,.45,.60), li=vec3(1.02,.70,.52), hi=vec3(1.45,1.16,.84);
        vec3 col=mix(deep,mix(sh,li,smoothstep(.16,.62,l)),smoothstep(.06,.46,h)); col=mix(col,hi,smoothstep(.60,.98,l)*smoothstep(.25,.7,h)*.8);
        float r=pow(1.-saturate(N.y),1.5); col+=uSunC*r*l*.10; float dst=length(vP-cameraPosition); col=mix(col,uFogC,smoothstep(38.,120.,dst)*.6);
        gl_FragColor=vec4(col,1.); ${ea} }`})}function pv(r,t,e){return Qa({defines:{HIGH:t.high?1:0},u:{...r,uWave:{value:dv()},tRef:{value:e.w},tShore:{value:e.s}},v:ku,f:`#include <common>
      ${ta}
      uniform sampler2D uWave,tRef,tShore; varying vec3 vP;
      void main(){ vec2 p=vP.xz; vec3 V=normalize(cameraPosition-vP); vec2 uv=(p+vec2(70.,36.))/vec2(140.,72.);
        vec3 a=texture2D(uWave,p*.105+vec2(.011,.017)*uTime).rgb-.5, b=texture2D(uWave,mat2(.8,.6,-.6,.8)*p*.19+vec2(-.021,.009)*uTime).rgb-.5; vec2 g=a.xy*1.0+b.xy*.75;
        #if HIGH
          vec3 c0=texture2D(uWave,mat2(.28,-.96,.96,.28)*p*.47+vec2(.03,.022)*uTime).rgb-.5; g+=c0.xy*.45;
        #endif
        float d=(texture2D(tShore,uv+g*.0011).r-.5)*-10.; float sh=smoothstep(3.6,.1,d);
        vec3 N=normalize(vec3(-g.x*.34,1.,-g.y*.34));
        float ca=pow(saturate(1.-abs(a.z+b.z)*2.6),5.);
        vec3 col=mix(vec3(.004,.016,.024),vec3(.012,.080,.086),sh); col+=vec3(.03,.13,.12)*ca*sh*.55;
        float fr=.055+.94*pow(1.-saturate(dot(N,V)),4.);
        vec3 R=reflect(-V,normalize(vec3(N.x*1.6,1.,N.z*1.6))); col+=textureLod(uEnv,R,1.6).rgb*(fr*2.4+.10);
        vec3 r1=texture2D(tRef,uv+g*vec2(.0056,.0120)).rgb; r1*=r1; col+=r1*sqrt(r1)*7.;
        vec3 r2=textureLod(tRef,uv,3.5).rgb; r2*=r2; col+=r2*r2*(.5+6.*ca)*.8;
        vec3 H=normalize(uSun+V); vec3 sp=texture2D(uWave,p*.83+vec2(-.05,.04)*uTime).rgb-.5; float gl=pow(saturate(dot(normalize(vec3(N.x*.9+sp.x*.30,1.,N.z*.9+sp.y*.30)),H)),700.); col+=uSunC*gl*1.6;
        float w=texture2D(uNoise,p*.05+uTime*.004).r; float ring=smoothstep(.80,1.,sin(d*8.5-uTime*1.05+w*9.))*smoothstep(1.5,.15,d)*(.35+.65*texture2D(uNoise,p*.21).g); float lip=smoothstep(.17,.03,abs(d-.06+a.z*.10));
        vec3 foam=vec3(.16,.30,.36)+r2*1.6; col+=foam*(ring*.32+lip*.55);
        for(int i=0;i<${ja};i++){ vec3 q=uLP[i].xyz-vP; float l2=dot(q,q), rr=uLP[i].w; float f=saturate(1.-l2/(rr*rr)); if(f>0.) col+=uLC[i]*f*f*(.06+pow(saturate(dot(N,normalize(normalize(q)+V))),90.)*1.6); }
        col=mix(col,uFogC,smoothstep(34.,95.,length(vP-cameraPosition))*.85);
        gl_FragColor=vec4(mix(col*.5,col,fow(vP)),1.); ${ea} }`})}function mv(r,t){return Qa({defines:{STEPS:t.high?9:4},u:{...r,uPuff:{value:B0()}},v:ku,f:`#include <common>
      ${ta}
      uniform sampler2D uPuff; varying vec3 vP;
      float hgt(vec2 p){ vec2 w=texture2D(uNoise,p*.05).rg-.5; vec4 a=texture2D(uPuff,(p+w*1.6)*.030), b=texture2D(uPuff,(p+w*.8)*.071+.3); return saturate(a.r*.72+b.g*.18+b.b*.12); }
      void main(){ vec3 V=normalize(vP-cameraPosition); vec3 P=vP; float top=4.2; float st=top/float(STEPS);
        float h=0.; vec3 s=V/(-V.y)*st; vec3 Q=P-s*float(STEPS); float z=top;
        for(int i=0;i<STEPS;i++){ h=hgt(Q.xz)*top; if(z<h) break; Q+=s; z-=st; } h/=top;
        vec2 e=vec2(.22,0.); float hx=hgt(Q.xz+e.xy)-hgt(Q.xz-e.xy), hz=hgt(Q.xz+e.yx)-hgt(Q.xz-e.yx); vec3 N=normalize(vec3(-hx*4.6,1.,-hz*4.6));
        float id=texture2D(uPuff,Q.xz*.030).a, lf=texture2D(uNoise,Q.xz*.55).b, lg=texture2D(uNoise,Q.xz*1.7).b;
        float l=saturate(dot(N,normalize(uSun*vec3(1.,.6,1.)))*.72+.28)*(.55+.6*lf)*(.7+.5*lg);
        vec3 c=mix(vec3(.030,.085,.040),mix(vec3(.13,.24,.06),vec3(.20,.23,.05),smoothstep(.55,.95,id)),l); c=mix(c,c*vec3(.6,1.05,.95),smoothstep(.4,.1,id));
        c*=.35+.9*smoothstep(.10,.75,h);
        vec3 col=c*(uSunC*.8+.5); float n=texture2D(uNoise,Q.xz*.012+vec2(uTime*.006,uTime*.002)).r;
        float m=saturate(smoothstep(.62,.12,h)*.62+smoothstep(.45,.85,n)*.50+smoothstep(34.,90.,length(vP-cameraPosition))*.6); col=mix(col,uFogC*1.18,m*.86);
        gl_FragColor=vec4(col,1.); ${ea} }`})}function gv(r=256){let t=(o,l,c)=>{let h=new Float32Array(r*r),f=1,u=0;for(let x=0;x<l;x++){let g=c<<x,m=new Float32Array(g*g),v=o+x*7919;for(let b=0;b<m.length;b++)v=Math.imul(v^v>>>15,2246822519)+2654435769|0,m[b]=((v^v>>>13)>>>0)/4294967296;for(let b=0;b<r;b++)for(let _=0;_<r;_++){let M=_/r*g,w=b/r*g,y=M|0,S=w|0,C=M-y,A=w-S;C=C*C*(3-2*C),A=A*A*(3-2*A);let P=m[S*g+y],F=m[S*g+(y+1)%g],L=m[(S+1)%g*g+y],z=m[(S+1)%g*g+(y+1)%g];h[b*r+_]+=f*(P+(F-P)*C+(L-P)*A+(P-F-L+z)*C*A)}u+=f,f*=.5}let p=9,d=-9;for(let x of h)p=Math.min(p,x),d=Math.max(d,x);return h.map(x=>(x-p)/(d-p))},e=t(11,5,4),i=t(71,6,4),n=t(131,4,16),s=new Uint8Array(r*r*4);for(let o=0;o<r*r;o++)s[o*4]=e[o]*255,s[o*4+1]=i[o]*255,s[o*4+2]=n[o]*255,s[o*4+3]=255;let a=new Oi(s,r,r);return a.wrapS=a.wrapT=Wn,a.magFilter=ke,a.minFilter=Ei,a.generateMipmaps=!0,a.needsUpdate=!0,a}function xv(r,t){let e=new $i,i=new Me({side:ni,depthWrite:!1,uniforms:{k:{value:r.sky.map(n=>new jt(...n))},d:{value:t},c:{value:new pn(...r.sun)},p:{value:r.disc}},vertexShader:"varying vec3 v; void main(){ v=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform vec4 k[4]; uniform vec3 d,c; uniform float p; varying vec3 v; void main(){ vec3 n=normalize(v); vec3 q=k[0].yzw; for(int i=1;i<4;i++) q=mix(q,k[i].yzw,smoothstep(k[i-1].x,k[i].x,n.y));
      float s=max(0.,dot(n,d)); q+=c*(pow(s,220.)*p+pow(s,14.)*.55); gl_FragColor=vec4(q,1.); }`});return e.add(new me(new nr(50,32,20),i)),e}var Dc=class r{static async load(t,e,i,n){let s=new r,a=en[t],o="maps/"+a.key,l=[0,1,2,3,4],c=n.tile||"",h=a.below==="water",[f,u,p,d,x,g,m,v,b,_,M,...w]=await Promise.all([i.bin(o+".bin"),i.bin(o+"_g.bin"),i.tex(o+"_i"+c+".webp",!1,"grey"),i.tex(o+"_a.webp",!1,"clamp"),i.tex(o+"_b.webp",!1,"clamp"),i.tex(o+"_l.webp",!1,"clamp"),i.tex(o+"_p_c"+c+".webp",!0),i.tex(o+"_p_n"+c+".webp"),i.tex(o+"_p_r"+c+".webp"),h?i.tex(o+"_w.webp",!1,"clamp"):null,h?i.tex(o+"_s.webp",!1,"clamp"):null,...l.map(y=>i.tex(o+`_t${y}_c${c}.webp`,!0)),...l.map(y=>i.tex(o+`_t${y}_n${c}.webp`))]);return s.build(t,e,Gs(f),{a:d,b:x,l:g,c:w.slice(0,5),n:w.slice(5),p:{c:m,n:v,r:b},w:_,s:M,g:Gs(u),i:p},n),s}build(t,e,{meta:i,A:n},s,a){let o=this.look=en[t],l=this.U=hv();i.look=o,this.meta=i,this.n=t;let c=new pn(...i.sun);l.uSun.value.copy(c),l.uSunC.value.set(...o.sun).multiplyScalar(o.sunK),l.uIk.value=i.ik*o.ind,l.uEnvK.value=o.env,l.uFogC.value.set(...o.fog),l.uFogY.value.set(...o.fogY),l.uCl.value=o.cl??1,l.uWarm.value=(o.warm??0)*i.ik,l.uNoise.value=gv(),l.uNoise.value.anisotropy=1;let h=this.scene=new $i,f=xv(o,c),u=new cr(64,{type:Ti,generateMipmaps:!0,minFilter:Ei}),p=new Ds(.1,100,u),d=e.toneMapping;e.toneMapping=Bi,p.update(e,f),l.uEnv.value=u.texture;let x=new zs(e);h.environment=x.fromScene(f,.02).texture,x.dispose(),e.toneMapping=d,h.environmentIntensity=o.env;let g=i.scale/32767,m=n.pos.a,v=n.pos.n,b=new Float32Array(v*3),_=new Uint8Array(v);for(let P=0;P<v;P++)b[P*3]=m[P*4]*g,b[P*3+1]=m[P*4+1]*g,b[P*3+2]=m[P*4+2]*g,_[P]=m[P*4+3]>>7;let M={position:new ne(b,3),normal:new ii(new Es(n.nor.a,4),3,0,!0),uv:new ne(n.uv.a,2,!0),lit:new ne(n.col.a,4,!0),sway:new ne(_,1,!0)},w=new ne(n.idx.a,1),y=U0(l,s.p),S=U0(l,{c:s.c[4],n:s.n[4]},{cliff:!0}),C=uv(l,{...s},i,a);this.mats=[y,S,C];for(let P of i.parts){let F=new We;for(let[z,Y]of Object.entries(M))F.setAttribute(z,Y);F.setIndex(w),F.setDrawRange(P.start,P.count),P.lo?(F.boundingBox=new Si(new pn(...P.lo),new pn(...P.hi)),F.boundingSphere=F.boundingBox.getBoundingSphere(new ei)):F.boundingSphere=new ei(new pn,90);let L=new me(F,P.n==="ground"?C:P.n==="cliff"?S:y);L.receiveShadow=!0,L.matrixAutoUpdate=!1,L.renderOrder=P.n==="ground"?1:0,L.name=P.n,h.add(L)}{let P={cloud:[fv,-10.5],water:[pv,i.water??-1.05],deep:[mv,-9]}[o.below],F=new me(new Zi(400,300).rotateX(-Math.PI/2),P[0](l,a,s));F.position.y=P[1],F.renderOrder=2,F.frustumCulled=!1,h.add(F),this.mats.push(F.material)}if(s.g)for(let P of N0(l,ta,ea,s.g,s,i,o,a))h.add(P),this.mats[4]=P.material;let A=this.sun=new Ls(new Ft(...o.sun),o.sunK*Math.PI*.92);if(A.castShadow=a.shadow>0,a.shadow){A.shadow.mapSize.set(a.shadow,a.shadow);let P=A.shadow.camera;P.left=-21,P.right=21,P.top=17,P.bottom=-17,P.near=1,P.far=70,A.shadow.bias=-6e-4,A.shadow.normalBias=.025,A.shadow.radius=2}h.add(A,A.target),h.background=new Ft(...o.fog),this.q=a}aim(t,e){let i=this.sun,n=this.U.uSun.value,s=42/(this.q.shadow||1024),a=new pn(0,1,0).cross(n).normalize(),o=n.clone().cross(a),l=new pn(t,0,e),c=Math.round(l.dot(a)/s)*s,h=Math.round(l.dot(o)/s)*s,f=l.dot(n);l.copy(a).multiplyScalar(c).addScaledVector(o,h).addScaledVector(n,f),i.target.position.copy(l),i.position.copy(l).addScaledVector(n,34)}};var Uc=N,Lu=Math.PI,kw=Lu*2,Iu=Math.random,H=(r,t)=>r+Iu()*(t-r),j={glow:0,core:1,spark:2,star:3,ring:4,wave:5,smoke:6,smoke2:7,wisp:8,flame:9,flame2:10,arc:11,arc2:12,claw:13,leaf:14,petal:15,feather:16,drop:17,crown:18,foam:19,ink:20,ink2:21,chip:22,dust:23,crack:24,crack2:25,circle:26,rune:27,bolt:28,bolt2:29,bubble:30,paper:31,ember:32,surf:33,brush:34,wind:35,shaft:36,scorch:37,pool:38,moss:39,chev:40,plus:41,speed:42,burst:43,glint:44,swirl:45,net:46,donut:47},we=r=>{let t=new Ft(r);return[t.r,t.g,t.b]},I={gold:we("#ffc24a"),amber:we("#ff9a2e"),white:we("#fff4e0"),fire:we("#ff6a1e"),red:we("#ff3b2a"),blood:we("#b3121c"),blue:we("#5cb8ff"),sea:we("#39c6d8"),deep:we("#1673a8"),foam:we("#dff6ff"),ink:we("#0c0b14"),inkb:we("#2b2f55"),dark:we("#15141c"),smoke:we("#6d6a72"),dust:we("#b8a58a"),stone:we("#8d8272"),moss:we("#6f9a3a"),leaf:we("#86b84a"),root:we("#6b4a2c"),pink:we("#ff8fa8"),petal:we("#ffb3bd"),paper:we("#f4e6c8"),volt:we("#8fe4ff"),heal:we("#7dff9a"),silver:we("#dfe8f2"),steel:we("#b9c8da"),crow:we("#23202e"),brass:we("#d8a24a"),wood:we("#9a6a3c")},yv=`
  attribute vec4 iP, iS, iC, iF; attribute vec3 iD; varying vec2 vU; varying vec4 vC, vF; varying vec2 vQ;
  void main(){
    vec2 q=position.xy; vQ=q; vC=iC; vF=iF; float m=iS.w; vec3 w;
    vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]), u=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
    float c=cos(iP.w), s=sin(iP.w); vec2 p=vec2(q.x*iS.x*c-q.y*iS.y*s, q.x*iS.x*s+q.y*iS.y*c);
    if(m<.5) w=iP.xyz+r*p.x+u*p.y;
    else if(m<1.5) w=iP.xyz+vec3(p.x,0.,-p.y);                    // lying down
    else if(m<2.5){ vec3 d=iD; float l=length(d); d/=max(l,1e-4); vec3 v=normalize(cameraPosition-iP.xyz); vec3 h=normalize(cross(v,d)); w=iP.xyz+d*q.x*iS.x+h*q.y*iS.y; } // along its way
    else { vec3 v=cameraPosition-iP.xyz; v.y=0.; v=normalize(v); vec3 h=vec3(v.z,0.,-v.x); w=iP.xyz+h*p.x+vec3(0.,p.y,0.); }       // standing up
    float f=iS.z; vec2 cell=vec2(mod(f,8.),floor(f/8.)); vec2 g=q*.5+.5; vU=(cell+vec2(g.x,1.-g.y)*.984+.008)/vec2(8.,6.);
    vec4 e=viewMatrix*vec4(w,1.); e.xyz*=1.-iF.w/max(1.,length(e.xyz)); gl_Position=projectionMatrix*e; }`,vv=`
  uniform sampler2D t; varying vec2 vU; varying vec4 vC, vF;
  void main(){ vec3 k=texture2D(t,vU).rgb; float a=k.r*vC.a; if(vF.y>0.) a*=smoothstep(vF.y-.22,vF.y,k.b); if(a<.004) discard;
    vec3 c=mix(vC.rgb*(.55+.65*k.g*(1.-vF.x)+.45*vF.x),vec3(1.,.97,.92)*max(1.,max(vC.r,max(vC.g,vC.b))),k.g*vF.z);
    gl_FragColor=vec4(c*a,a*(1.-vF.x));
#include <tonemapping_fragment>

    #include <colorspace_fragment> }`,Du=class{constructor(t,e){this.max=e,this.n=0;let i=this.g=new Yn;i.setAttribute("position",new ne(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),i.setIndex([0,1,2,0,2,3]);let n=this.b=new Is(this.d=new Float32Array(e*19),19,1);n.setUsage(Os),i.setAttribute("iP",new ii(n,4,0)),i.setAttribute("iS",new ii(n,4,4)),i.setAttribute("iC",new ii(n,4,8)),i.setAttribute("iF",new ii(n,4,12)),i.setAttribute("iD",new ii(n,3,16));let s=this.m=new Me({uniforms:{t:{value:t}},vertexShader:yv,fragmentShader:vv,transparent:!0,depthWrite:!1,blending:Zn,blendSrc:fn,blendDst:ds,blendEquation:us,premultipliedAlpha:!0,side:Ze});this.mesh=new me(i,s),this.mesh.frustumCulled=!1,this.mesh.renderOrder=20}add(t,e,i,n,s,a,o,l,c,h,f,u,p,d,x,g,m=0,v=0,b=0){if(this.n>=this.max)return;let _=this.d,M=this.n++*19;_[M++]=t,_[M++]=e,_[M++]=i,_[M++]=n,_[M++]=s,_[M++]=a,_[M++]=o,_[M++]=l,_[M++]=c,_[M++]=h,_[M++]=f,_[M++]=u,_[M++]=p,_[M++]=d,_[M++]=x,_[M++]=g,_[M++]=m,_[M++]=v,_[M]=b}flush(){this.g.instanceCount=this.n,this.mesh.visible=this.n>0,this.n&&(this.b.clearUpdateRanges(),this.b.addUpdateRange(0,this.n*19),this.b.needsUpdate=!0),this.n=0}},Nu=class{constructor(t,e=3e3){this.max=e,this.n=0,this.ni=0;let i=this.g=new We;this.p=new Float32Array(e*3),this.c=new Float32Array(e*4),this.u=new Float32Array(e*3),this.ix=new Uint16Array(e*3);for(let[s,a,o]of[["position",this.p,3],["aC",this.c,4],["aU",this.u,3]])i.setAttribute(s,new ne(a,o).setUsage(Os));i.setIndex(new ne(this.ix,1).setUsage(Os));let n=new Me({uniforms:{t:{value:t},uNoise:{value:null},uT:{value:0}},transparent:!0,depthWrite:!1,side:Ze,blending:Zn,blendSrc:fn,blendDst:ds,vertexShader:"attribute vec4 aC; attribute vec3 aU; varying vec4 vC; varying vec3 vU; void main(){ vC=aC; vU=aU; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D uNoise; uniform float uT; varying vec4 vC; varying vec3 vU; void main(){ float k=vU.z, v=vU.y, a=vC.a, add=1.; vec3 c=vC.rgb;
        if(k<.5){ float n=texture2D(uNoise,vec2(vU.x*.8-uT*.6,v*.9)).b; float lip=smoothstep(.70,.96,v); a*=pow(v,1.6)*(.35+.85*n)*smoothstep(1.,.965,v); c=mix(c,vec3(1.,.97,.92)*1.25,lip*.75); a=min(1.,a*(1.+lip)); }
        else if(k<1.5){ float e=1.-abs(v*2.-1.); a*=e*e; c=mix(c,vec3(1.3),smoothstep(.6,1.,e)); }
        else if(k<2.5){ float e=abs(v*2.-1.); a*=smoothstep(1.,.8,e); c*=.55+.6*(1.-e)+.25*sin(vU.x*70.+v*5.); add=0.; }
        else { float n=texture2D(uNoise,vec2(vU.x*.7-uT*.2,v*.8)).b; float e=1.-abs(v*2.-1.); a*=smoothstep(.0,.5,e+n*.6-.35); add=0.; }
        if(a<.004) discard; gl_FragColor=vec4(c*a,a*(1.-add));
#include <tonemapping_fragment>

        #include <colorspace_fragment> }`});this.m=n,this.mesh=new me(i,n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=19}strip(t,e,i){if(e<2||this.n+e*2>this.max||this.ni+e*6>this.ix.length)return;let{p:n,c:s,u:a,ix:o}=this,l=this.n,c=this.ni;for(let h=0;h<e;h++){let f=h*10;for(let u=0;u<2;u++)n[l*3]=t[f+u*3],n[l*3+1]=t[f+u*3+1],n[l*3+2]=t[f+u*3+2],s[l*4]=t[f+6],s[l*4+1]=t[f+7],s[l*4+2]=t[f+8],s[l*4+3]=t[f+9],a[l*3]=h/(e-1),a[l*3+1]=u,a[l*3+2]=i,l++;h&&(o[c++]=l-4,o[c++]=l-3,o[c++]=l-2,o[c++]=l-3,o[c++]=l-1,o[c++]=l-2)}this.n=l,this.ni=c}flush(){let t=this.g;if(t.setDrawRange(0,this.ni),this.mesh.visible=this.ni>0,this.ni)for(let[e,i]of[[t.attributes.position,3],[t.attributes.aC,4],[t.attributes.aU,3]])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*i),e.needsUpdate=!0;this.ni&&(t.index.clearUpdateRanges(),t.index.addUpdateRange(0,this.ni),t.index.needsUpdate=!0),this.n=0,this.ni=0}},Le={disc:0,ring:1,line:2,cone:3,range:4,foot:5,bar:6},Uu=class{constructor(t=48){this.max=t,this.n=0;let e=this.g=new Yn;e.setAttribute("position",new ne(new Float32Array([-1,0,1,1,0,1,1,0,-1,-1,0,-1]),3)),e.setIndex([0,1,2,0,2,3]);let i=this.b=new Is(this.d=new Float32Array(t*16),16,1);i.setUsage(Os),e.setAttribute("a",new ii(i,4,0)),e.setAttribute("b",new ii(i,4,4)),e.setAttribute("c",new ii(i,4,8)),e.setAttribute("d",new ii(i,4,12));let n=this.m=new Me({uniforms:{uT:{value:0},uNoise:{value:null}},transparent:!0,depthWrite:!1,side:Ze,blending:Zn,blendSrc:fn,blendDst:ds,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"attribute vec4 a,b,c,d; varying vec2 q; varying vec4 B,K; varying float kind, fill; void main(){ kind=b.w; K=c; B=b; fill=d.x; vec2 h=b.xy; vec2 p=position.xz*h; q=position.xz*h; float s=sin(a.w),k=cos(a.w); vec3 w=vec3(a.x+p.x*k-p.y*s,a.y,a.z+p.x*s+p.y*k); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:`uniform float uT; uniform sampler2D uNoise; varying vec2 q; varying vec4 B,K; varying float kind, fill;
        float sm(float a,float b,float x){ return smoothstep(a,b,x); }
        void main(){ float a=0., w=max(fwidth(q.x),.012), g=0.; vec2 h=B.xy; float n=texture2D(uNoise,q*.11+uT*.03).b;
          if(kind<1.5){ float r=length(q)/h.x, e=w/h.x; float rim=sm(1.,1.-e*1.5,r)*sm(1.-.045-e*2.,1.-.03,r); float in1=sm(1.,1.-e*1.5,r);
            float t=atan(q.y,q.x); float dash=step(.12,fract(t/6.28318*24.+uT*.12)); float rim2=sm(.90,.89,r)*sm(.878,.888,r)*dash;
            float f=fill>=0.?sm(fill,fill-.03,r):1.; a=rim*.95+rim2*.6+in1*(.10+.20*r*r*r)*(.7+.6*n)+in1*f*step(0.,fill)*.22+(fill>=0.?sm(fill+.012,fill,r)*sm(fill-.03,fill-.005,r)*in1*.8:0.); g=rim+rim2;
            if(kind>.5){ a=rim+in1*r*r*r*r*.18; } }
          else if(kind<2.5){ float x=q.x/h.x*.5+.5; float y=abs(q.y)/h.y; float e=w/h.y; float tip=1.-sm(.93,1.,x+y*.05); float side=sm(1.,1.-e*1.6,y)*sm(.86-e*2.,.93,y);
            float chev=fract((q.x-abs(q.y)*.55)*.42-uT*.9); chev=sm(.0,.12,chev)*sm(.42,.30,chev); a=(sm(1.,1.-e*1.5,y)*(.13+.10*y+chev*.16)+side*.85)*sm(0.,.10,x)*tip; float head=sm(1.,.97,x)*sm(.955,.97,x)*sm(1.,.95,y); a=max(a,head*.9*tip); g=side+head+chev*.3; }
          else if(kind<3.5){ float r=length(q)/h.x; float t=abs(atan(q.y,q.x)); float an=B.z; float e=w/h.x; float in1=sm(1.,1.-e*1.5,r)*sm(an,an-e*1.5/max(r,.05),t); float rim=in1*max(sm(.955-e,.97,r),sm(an-.05/max(r,.1),an-.03/max(r,.1),t)); a=in1*(.12+.18*r*r)+rim*.8*sm(.03,.12,r); g=rim; }
          else if(kind<4.5){ float r=length(q)/h.x; float e=w/h.x; float rim=sm(1.,1.-e*1.5,r)*sm(1.-e*2.5-.004,1.-e*1.5,r); a=rim*.75+sm(1.,.9,r)*sm(.82,1.,r)*.10; g=rim; }
          else if(kind<5.5){ float r=length(q)/h.x; float t=atan(q.y,q.x); float seg=step(.20,abs(fract(t/1.5708+.5)-.5)*2.*1.); float rim=sm(1.,.95,r)*sm(.80,.86,r); a=rim*(.45+.55*seg)+sm(.86,.1,r)*.10; g=rim; }
          else { float x=q.x/h.x, y=abs(q.y)/h.y; a=sm(1.,.8,y)*sm(1.,.98,abs(x))*(.2+.5*y); g=a; }
          a*=K.a; if(a<.004) discard; vec3 c=mix(K.rgb,vec3(1.,.98,.94),g*.35); gl_FragColor=vec4(c*a,a*.55);
#include <tonemapping_fragment>

          #include <colorspace_fragment> }`});this.mesh=new me(e,n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=12}add(t,e,i,n,s,a,o,l=1,c=-1,h=0,f=.045){if(this.n>=this.max)return;let u=this.d,p=this.n++*16;u[p++]=e,u[p++]=f,u[p++]=i,u[p++]=n,u[p++]=s,u[p++]=a,u[p++]=h,u[p++]=t,u[p++]=o[0],u[p++]=o[1],u[p++]=o[2],u[p++]=l,u[p]=c}flush(){this.g.instanceCount=this.n,this.mesh.visible=this.n>0,this.n&&(this.b.clearUpdateRanges(),this.b.addUpdateRange(0,this.n*16),this.b.needsUpdate=!0),this.n=0}},nn=new Uc,es=new Uc,fr=new Uc,Nc=class{constructor(t,e,i){this.q=i,this.U=e,this.time=0,this.sp=new Du(t.fx,i.parts),this.rb=new Nu(t.fx),this.mk=new Uu,this.rb.m.uniforms.uNoise.value=this.mk.m.uniforms.uNoise.value=e.uNoise.value,this.group=new Pn,this.group.add(this.mk.mesh,this.rb.mesh,this.sp.mesh),this.P=[],this.free=[],this.trails=[],this.lights=[],this.ropes=[],this.soon=[],this.shake=0,this.shx=0,this.shz=0,this.dens=i.dens??1}clear(){this.P.length=0,this.trails.length=0,this.lights.length=0,this.ropes.length=0,this.soon.length=0,this.shake=0}put(t){if(this.P.length>this.q.parts*1.2)return null;let e=this.free.pop()||{};e.t=-(t.wait||0),e.life=t.life||.4,e.f=t.f||0,e.m=t.m||0,e.x=t.x,e.y=t.y??.8,e.z=t.z,e.vx=t.vx||0,e.vy=t.vy||0,e.vz=t.vz||0,e.g=t.g||0,e.dr=t.dr||0,e.s0=t.s?t.s[0]:.3,e.s1=t.s?t.s[1]:.3,e.se=t.se??1,e.w=t.w||1,e.h=t.h||1,e.r=t.r??0,e.vr=t.vr||0;let i=t.c||I.white,n=t.k??1;e.cr=i[0]*n,e.cg=i[1]*n,e.cb=i[2]*n;let s=t.c2;return e.c2=s?1:0,s&&(e.er=s[0]*n,e.eg=s[1]*n,e.eb=s[2]*n),e.a=t.a??1,e.add=t.add??1,e.heat=t.heat??.8,e.in=t.in??.08,e.out=t.out??.4,e.ero=t.ero||0,e.z0=t.z0??.15,e.fl=t.fl??0,e.fol=t.fol||null,e.fy=t.fy||0,this.P.push(e),e}many(t,e){t=Math.max(1,Math.round(t*this.dens));for(let i=0;i<t;i++)this.put(e(i/t,i))}after(t,e){this.soon.push([t,e])}light(t,e,i,n,s,a,o=.3,l=null){this.lights.push({x:t,y:e,z:i,c:n,k:s,r:a,t:0,life:o,fol:l})}kick(t,e=0,i=0){this.shake=Math.min(1.2,Math.max(this.shake,t)),this.shx=e,this.shz=i}rope(t){return this.ropes.push(t),t}trail(t,e,i={}){let n={src:t,c:e,n:0,max:i.max||14,pts:[],on:!0,a:i.a??.9,life:i.life||.16,kind:i.kind||0,w:i.w||0};return this.trails.push(n),n}step(t,e){this.time+=t;let i=this.P,n=this.sp,s=0;for(let a=this.soon.length-1;a>=0;a--){let o=this.soon[a];(o[0]-=t)<=0&&(this.soon.splice(a,1),o[1]())}for(let a=0;a<i.length;a++){let o=i[a];if(o.t+=t,o.t>=o.life){this.free.push(o),o.fol=null;continue}if(i[s++]=o,o.t<0)continue;let l=o.dr?Math.exp(-o.dr*t):1;o.vx*=l,o.vz*=l,o.vy=o.vy*l-o.g*t,o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t,o.r+=o.vr*t,o.y<.04&&o.vy<0&&o.g>0&&(o.y=.04,o.vy*=-.32,o.vx*=.6,o.vz*=.6,o.vr*=.5);let c=o.t/o.life,h=o.se===1?1-(1-c)*(1-c):o.se===2?1-(1-c)**4:c,f=o.s0+(o.s1-o.s0)*h,u=o.a*(c<o.in?c/o.in:1)*(c>1-o.out?(1-c)/o.out:1);o.fl&&(u*=.75+.25*Math.sin(o.t*40+a));let p=o.cr,d=o.cg,x=o.cb;o.c2&&(p+=(o.er-p)*c,d+=(o.eg-d)*c,x+=(o.eb-x)*c);let g=o.x,m=o.y,v=o.z;o.fol&&(g+=o.fol.x,v+=o.fol.z,m+=o.fol.y||0),n.add(g,m,v,o.r,f*o.w,f*o.h,o.f,o.m,p,d,x,u,o.add,o.ero?o.ero*c*1.25+.001:0,o.heat,o.z0,o.vx,o.vy,o.vz)}i.length=s,this.doTrails(t,e),this.doRopes(t,e),this.doLights(t),this.shake=Math.max(0,this.shake-t*3.2*(.35+this.shake)),this.rb.m.uniforms.uT.value=this.mk.m.uniforms.uT.value=this.time,this.sp.flush(),this.rb.flush(),this.mk.flush()}doTrails(t){let e=this._t||(this._t=new Float32Array(480));this.trails=this.trails.filter(i=>{for(let a of i.pts)a[6]+=t;if(i.on){let a=[0,0,0,0,0,0,0];i.src(a)&&i.pts.push(a)}for(;i.pts.length&&(i.pts[0][6]>i.life||i.pts.length>i.max);)i.pts.shift();let n=i.pts.length;if(n<2)return i.on||n>0;let s=Math.min(46,(n-1)*3+1);for(let a=0;a<s;a++){let o=a/(s-1)*(n-1),l=Math.min(n-2,o|0),c=o-l,h=i.pts[Math.max(0,l-1)],f=i.pts[l],u=i.pts[l+1],p=i.pts[Math.min(n-1,l+2)],d=c*c,x=d*c,g=a*10;for(let b=0;b<6;b++)e[g+b]=.5*(2*f[b]+(u[b]-h[b])*c+(2*h[b]-5*f[b]+4*u[b]-p[b])*d+(3*f[b]-h[b]-3*u[b]+p[b])*x);let m=(f[6]+(u[6]-f[6])*c)/i.life,v=Math.max(0,1-m)*Math.min(1,o/1.2);e[g+6]=i.c[0],e[g+7]=i.c[1],e[g+8]=i.c[2],e[g+9]=v*i.a}return this.rb.strip(e,s,i.kind),!0})}doRopes(t,e){let i=this._r||(this._r=new Float32Array(400)),n=e.position;this.ropes=this.ropes.filter(s=>{if(s.t=(s.t||0)+t,s.life&&s.t>s.life||s.on===!1||s.get&&!s.get(s))return!1;let a=s.n||16,o=(s.a??1)*(s.life?1-(s.t/s.life)**2:1);nn.set(s.x,s.y,s.z),es.set(s.x2,s.y2,s.z2);let l=nn.distanceTo(es),c=(es.x-nn.x)/(l||1),h=(es.z-nn.z)/(l||1);if(s.jag){let d=s.t*24|0;d!==s.st&&(s.st=d,s.o=Array.from({length:a},(x,g)=>{let m=Math.sin(g/(a-1)*Lu);return[(Iu()-.5)*s.jag*m,(Iu()-.5)*s.jag*m]}))}let f=0,u=0,p=0;for(let d=0;d<a;d++){let x=d/(a-1),g=Math.sin(x*Lu),m=d*10,v=nn.x+(es.x-nn.x)*x,b=nn.y+(es.y-nn.y)*x-g*(s.sag||0),_=nn.z+(es.z-nn.z)*x;s.jag&&(v+=-h*s.o[d][0],_+=c*s.o[d][0],b+=s.o[d][1]);let M=d?[v-f,b-u,_-p]:[es.x-nn.x,es.y-nn.y-.01,es.z-nn.z];f=v,u=b,p=_,fr.set(M[0],M[1],M[2]).cross(new Uc(n.x-v,n.y-b,n.z-_)).normalize().multiplyScalar((s.w||.03)*(s.taper?.25+.75*g:1)),i[m]=v-fr.x,i[m+1]=b-fr.y,i[m+2]=_-fr.z,i[m+3]=v+fr.x,i[m+4]=b+fr.y,i[m+5]=_+fr.z,i[m+6]=s.c[0],i[m+7]=s.c[1],i[m+8]=s.c[2],i[m+9]=o}return this.rb.strip(i,a,s.kind??2),!0})}doLights(t){let e=this.lights,i=this.U,n=0;for(let a of e)a.t+=t,a.t<a.life&&a.life>0&&(e[n++]=a);e.length=n;let s=e.map(a=>[a.k*(1-a.t/a.life)**1.4,a]).sort((a,o)=>o[0]*o[1].r-a[0]*a[1].r);for(let a=0;a<i.uLP.value.length;a++){let o=s[a],l=i.uLP.value[a],c=i.uLC.value[a];if(!o){l.set(0,-50,0,1),c.set(0,0,0);continue}let h=o[1];l.set(h.x+(h.fol?h.fol.x:0),h.y,h.z+(h.fol?h.fol.z:0),h.r),c.set(h.c[0],h.c[1],h.c[2]).multiplyScalar(o[0])}}};var ms=Math.PI,Qt=ms*2,Fc=N,Et=Math.random,Wt=Math.cos,Ct=Math.sin;var xe=r=>{let t=new Ft(r);return[t.r,t.g,t.b]},sn=[{a:I.gold,b:I.amber,k:0},{a:xe("#ffd9a0"),b:I.wood,k:0},{a:xe("#ffb35c"),b:I.blood,k:0},{a:xe("#ffb648"),b:I.stone,k:0},{a:xe("#8fe9e4"),b:I.sea,k:0},{a:xe("#1b1826"),b:I.silver,k:3},{a:xe("#ffd068"),b:I.volt,k:0},{a:I.petal,b:I.pink,k:0},{a:xe("#e6f1ff"),b:xe("#ff4a3a"),k:0},{a:I.ink,b:I.inkb,k:3},{a:I.gold,b:xe("#ff8a1e"),k:0}],Yt=I.gold,Oc=class{constructor(t){this.v=t,this.fx=t.fx,this.pool={},this.live=[],this.acc=new Map,this.reset(),this.team=[0,1,2].map(e=>ur(t.bit.t,{U:t.U,rim:.3}))}reset(){var t,e;for(let i of this.live||[])this.free(i);this.live=[],(t=this.acc)==null||t.clear(),this.pops=[],this.stroke=new Map,this.walls=new Map,(e=this.mechs)==null||e.forEach(i=>i.o.visible=!1),this.mechs=this.mechs||new Map}bit(t,e=2){let n=(this.pool[t]||(this.pool[t]=[])).pop();return n||(n=new me(this.v.bit.p[t],this.team[0]),n.castShadow=this.v.q.shadow>0,n.frustumCulled=!0,n.userData.n=t,n.rotation.order="YXZ",this.v.scene.add(n)),n.material=this.team[e],n.visible=!0,n.scale.setScalar(1),n.rotation.set(0,0,0),n}free(t){t.visible=!1,this.pool[t.userData.n].push(t)}use(t,e,i,n,s,a=0,o=1,l=0,c=0){let h=this.bit(t,e);return h.position.set(i,n,s),h.rotation.set(l,ms/2-a,c),h.scale.setScalar(o),this.live.push(h),h}pop(t,e,i,n,s={}){let a=this.bit(t,s.t??2);a.position.set(e,i,n),a.scale.setScalar(s.s||1);let o={m:a,vx:s.vx||0,vy:s.vy||0,vz:s.vz||0,g:s.g??14,rx:s.rx??H(-9,9),ry:s.ry??H(-9,9),rz:s.rz??H(-9,9),t:0,life:s.life||1,s:s.s||1,fn:s.fn,floor:s.floor??.05};return this.pops.push(o),o}chips(t,e,i,n={}){i=Math.ceil(i*this.fx.dens);for(let s=0;s<i;s++){let a=Et()*Qt,o=H(1.5,4.5)*(n.k||1);this.pop(s&1?"chip":"chipd",t+Wt(a)*.2,n.h||.3,e+Ct(a)*.2,{vx:Wt(a)*o,vz:Ct(a)*o,vy:H(2.5,6)*(n.k||1),s:H(.5,1.2)*(n.s||1),life:H(.6,1.1)})}}every(t,e,i,n){let s=(this.acc.get(t)||0)+e*i*this.fx.dens,a=0;for(;s>=1&&a++<6;)s-=1,n();this.acc.set(t,s%1)}E(t){return this.v.ents.get(t)}seen(t,e){let i=this.v.cull;return i?Math.abs(t-i[0])<i[2]+2&&e-i[1]>-i[3]-4&&e-i[1]<i[3]+2:!0}sparks(t,e,i,n,s=8,a={}){let o=this.fx,l=a.sp||6;o.many(s,()=>{let c=a.a!=null?a.a+H(-1,1)*(a.w??.6):Et()*Qt,h=H(.35,1)*l;return{x:t,y:e,z:i,vx:Wt(c)*h,vz:Ct(c)*h,vy:H(-.2,1)*l*(a.up??.7),g:a.g??11,dr:2.2,f:j.spark,m:2,s:[H(.16,.34)*(a.s||1),.05],h:.22,c:n,k:a.k??1.5,life:H(.18,.42)*(a.life||1),heat:1}})}dust(t,e,i=5,n={}){let s=n.c||this.dustC();this.fx.many(i,()=>{let a=Et()*Qt,o=H(.4,1.6)*(n.k||1);return{x:t+Wt(a)*(n.r||.2),y:H(.1,.35),z:e+Ct(a)*(n.r||.2),vx:Wt(a)*o,vz:Ct(a)*o,vy:H(.2,.7),dr:3,f:Et()<.5?j.smoke:j.dust,s:[.2*(n.s||1),H(.45,.8)*(n.s||1)],r:Et()*Qt,vr:H(-1,1),c:s,a:n.a??.42,add:0,heat:0,ero:1,life:H(.45,.85)*(n.life||1),out:.6}})}dustC(){return[xe("#c9ab8c"),xe("#6d7f86"),xe("#7a7458")][this.v.map]||I.dust}ring(t,e,i,n,s=.4,a={}){this.fx.put({x:t,y:a.h??.06,z:e,f:a.f??j.wave,m:1,s:[i*(a.from??.25),i*1.05],se:2,c:n,k:a.k??1.4,a:a.a??.9,life:s,in:.02,out:.7,r:Et()*Qt,wait:a.wait,add:a.add??1,heat:a.heat??.8,z0:.02})}flash(t,e,i,n,s=.8,a=.14,o={}){this.fx.put({x:t,y:e,z:i,f:o.f??j.glow,s:[s,s*1.3],c:n,k:o.k??1.6,life:a,in:.01,out:.8,r:Et()*Qt,z0:.6,a:o.a??1})}mark(t,e,i,n,s,a,o={}){this.fx.put({x:t,y:.035,z:e,f:n,m:1,s:[i*(o.from??1),i],se:2,c:s,k:o.k??1,a:o.a??.8,life:a,in:.02,out:o.out??.5,r:o.r??Et()*Qt,add:o.add??0,heat:o.heat??0,ero:o.ero??0,z0:.01})}puff(t,e,i,n=10,s={}){this.fx.many(n,()=>{let a=Et()*Qt,o=H(.6,2.6)*(s.k||1);return{x:t+Wt(a)*.3,y:H(.2,1.4),z:e+Ct(a)*.3,vx:Wt(a)*o,vz:Ct(a)*o,vy:H(.1,1.2),dr:3.4,f:[j.smoke,j.smoke2,j.wisp][Et()*3|0],s:[.45*(s.s||1),H(.8,1.35)*(s.s||1)],r:Et()*Qt,vr:H(-1.4,1.4),c:i,a:s.a??.75,add:0,heat:.1,ero:.9,life:H(.5,1)*(s.life||1),out:.5,in:.04}})}petals(t,e,i,n=14,s={}){this.fx.many(n,()=>{let a=Et()*Qt,o=H(1,3.4)*Math.sqrt(i);return{x:t+Wt(a)*.2,y:H(.4,1.4),z:e+Ct(a)*.2,vx:Wt(a)*o,vz:Ct(a)*o,vy:H(.5,2.6),g:2.4,dr:2.4,f:s.f??j.petal,s:[H(.09,.17),H(.08,.15)],r:Et()*Qt,vr:H(-7,7),c:s.c||(Et()<.6?I.petal:I.paper),k:1.1,a:1,add:.05,heat:.2,life:H(.6,1.25),out:.3}})}drops(t,e,i,n,s=8,a={}){this.fx.many(s,()=>{let o=a.a!=null?a.a+H(-1,1)*.7:Et()*Qt,l=H(1,4)*(a.k||1);return{x:t,y:e,z:i,vx:Wt(o)*l,vz:Ct(o)*l,vy:H(1.4,4.6)*(a.k||1),g:13,dr:.8,f:j.drop,m:2,s:[H(.08,.17)*(a.s||1),.05],h:.6,c:n,k:a.gl??1.1,add:a.add??.25,heat:.6,life:H(.35,.7),out:.3}})}splash(t,e,i,n={}){let s=n.c||I.foam;this.fx.put({x:t,y:.05,z:e,f:j.foam,m:1,s:[i*.3,i],se:2,c:s,k:1,a:.95,add:.35,heat:.5,life:.6,in:.02,out:.6,r:Et()*Qt,z0:.02}),this.fx.many(4,(a,o)=>({x:t+Wt(a*Qt)*i*.35,y:.45*i*.5,z:e+Ct(a*Qt)*i*.35,f:j.crown,m:3,s:[i*.22,i*.52],w:1,c:s,a:.8,add:.3,heat:.6,life:.42,se:2,out:.6,in:.02})),this.drops(t,.4,e,s,10*(n.n||1),{k:.9+i*.15})}crack(t,e,i,n=Yt,s=1.6){let a=Et()<.5?j.crack:j.crack2,o=Et()*Qt;this.mark(t,e,i,a,[.02,.015,.02],s*1.5,{r:o,a:.85,from:.6}),this.fx.put({x:t,y:.045,z:e,f:a,m:1,s:[i*.6,i],se:2,c:n,k:2.4,a:1,life:s*.7,in:.01,out:.9,r:o,heat:1,z0:.02})}slashAt(t,e,i,n,s,a=1,o={}){this.fx.put({x:t+Wt(n)*.1,y:e,z:i+Ct(n)*.1,f:o.f??j.arc2,m:o.m??0,s:[a*.8,a*1.15],se:2,c:s,k:o.k??1.7,life:o.life??.2,in:.02,out:.7,r:o.r??Et()*Qt,add:o.add??1,z0:.7,ero:.6})}hit(t,e,i,n,s=1,a=0){this.fx.put({x:t,y:e,z:i,f:j.burst,s:[.25*s,.75*s],se:2,c:n,k:1.7,life:.17,in:.01,out:.7,r:Et()*Qt,z0:.7}),this.flash(t,e,i,n,.4*s,.1),this.sparks(t,e,i,n,6*s,{sp:5*Math.sqrt(s)})}on(t){let e=this.v,i=this.fx,n=e.S,s=this[t.k==="fx"?"x_"+t.f:"e_"+t.k];if(e.snd(t,t.x,t.y),s){if(t.x!=null&&!this.seen(t.x,t.y)&&t.k!=="tower"&&t.k!=="win")return;s.call(this,t,e,i,n)}}tint(t){let e=this.E(t);return e&&e.k===B.HERO?sn[e.h]:{a:I.white,b:I.amber,k:0}}e_atk(t,e){var s;let i=this.E(t.u);if(!i||!i.body||i.dead)return;let n=i.body;if(i.k===B.HERO||n instanceof tn){let a=n.M.atk;if(!a)return;let o=a[t.n%a.length],l=Math.max(3,t.w);n.play(o,{r:o.hit*o.d*30/l,blend:.06}),i.idle=0,i.k===B.HERO&&![0,1].includes(i.h)&&this.sweep(i,.12*(l/10),l/30+.12,$t[i.h].kind==="Ranged"?.5:1)}else n.play&&n.play((i.k===B.MON&&i.n===Xt.BOSS,"bite"),t.w/30/.44);i.k===B.HERO&&((s=this.sweepH)!=null&&s.has(i.h))}sweep(t,e,i,n=1){if(!t.arms||!t.arms.length)return;let s=sn[t.h],a=this.fx,o=t.arms;t.trN=(t.trN||0)+1;let l=t.trN;a.after(e,()=>{if(!(t.trN!==l||t.dead||!t.o.visible))for(let c of o){let h=new Fc,f=new Fc,u=a.trail(p=>t.trN!==l||t.dead||!t.on?(u.on=!1,!1):(c.b.updateWorldMatrix(!0,!1),f.copy(c.t).multiplyScalar(.42).applyMatrix4(c.b.matrixWorld),h.copy(c.t).multiplyScalar(1.02).applyMatrix4(c.b.matrixWorld),p[0]=f.x,p[1]=f.y,p[2]=f.z,p[3]=h.x,p[4]=h.y,p[5]=h.z,!0),s.a,{kind:s.k,a:.85*n,life:.13});a.after(Math.max(.05,i-e),()=>u.on=!1)}})}e_cast(t,e,i){let n=this.E(t.u);if(!n||n.dead||!(n.body instanceof tn))return;let s=n.body.M.sk[t.s-1];if(!s)return;n.idle=0;let a=t.T;n.body.play(s,{r:a<=2?1.25:s.hit*s.d*30/a,solid:!0,blend:.05}),a<=2&&(n.body.act.t=s.hit*s.d*.75),n.mode="",[2,5,6,8,10,7].includes(n.h)&&this.sweep(n,Math.max(0,a/30-.14),a/30+.16);let o=sn[n.h];a>3&&i.many(5,()=>{let c=Et()*Qt,h=H(.6,1.1);return{x:t.x+Wt(c)*h,y:H(.3,1.6),z:t.y+Ct(c)*h,vx:-Wt(c)*h*3.4,vz:-Ct(c)*h*3.4,vy:.3,f:j.ember,s:[.05,.02],c:o.k===3?o.b:o.a,k:1.6,life:.24}}),t.s===3&&a>8&&(this.ring(t.x,t.y,1.6,o.k===3?o.b:o.a,a/30,{from:1.3,a:.5}),i.light(t.x,1.4,t.y,o.k===3?o.b:o.a,5,6,a/30+.1))}e_halt(t){let e=this.E(t.u);e&&e.body instanceof tn&&!e.dead&&(e.trN=(e.trN||0)+1,e.body.stop(.12))}e_hit(t,e,i){let n=this.E(t.by),s=this.E(t.u);if(!s)return;let a=Math.min(1.2,s.k===B.HERO?1:s.k===B.TOWER||s.k===B.CORE?1.1:.7),o=n?t.x+(n.x-t.x)*.25:t.x,l=n?t.y+(n.y-t.y)*.25:t.y;if(n&&n.k===B.HERO){let c=sn[n.h],h=Math.atan2(t.y-n.y,t.x-n.x),f=s.k===B.TOWER||s.k===B.CORE;n.h===3?(this.hit(o,a,l,c.a,1.35),this.chips(o,l,3,{h:.8,k:.6,s:.7}),this.dust(o,l,3)):c.k===3?(this.slashAt(o,a,l,h,I.silver,.95),this.slashAt(o,a,l,h,I.ink,1.1,{add:0,k:1,life:.26}),this.fx.many(4,()=>({x:o,y:a,z:l,vx:H(-2,2),vz:H(-2,2),vy:H(.5,2.4),g:3,dr:2,f:j.feather,s:[.13,.12],r:Et()*Qt,vr:H(-5,5),c:I.crow,add:0,heat:.05,life:H(.4,.8)}))):(this.slashAt(o,a,l,h,c.a,.95),this.hit(o,a,l,c.a,1.05)),f?this.chips(o,l,2,{h:.9,k:.7,s:.8}):(n.h===2||n.h===8||n.h===5)&&this.drops(o,a,l,I.blood,4,{a:h,s:.8,add:0,gl:1}),(n.id===e.my||s.id===e.my)&&(i.kick(.2+(n.h===3||n.h===10||n.h===2?.12:0),Wt(h),Ct(h)),s.k===B.HERO&&(e.stop=.045))}else this.flash(o,a,l,I.white,.35,.09),this.sparks(o,a,l,I.white,3,{sp:3.4,s:.7})}e_dmg(t,e){let i=this.E(t.u);i&&(t.d||(i.flash=Math.max(i.flash,i.k===B.HERO?.55:i.k===B.TOWER||i.k===B.CORE?.16:.75),i.body&&(i.body.flinch=1)),t.c&&this.seen(t.x,t.y)&&(this.fx.put({x:t.x,y:1.2,z:t.y,f:j.star,s:[.3,1.2],se:2,c:Yt,k:1.8,life:.2,r:Et(),z0:.8}),this.sparks(t.x,1,t.y,Yt,6,{sp:7})),e.num(t,i))}e_fire(){}e_die(t,e,i){let n=this.E(t.u),s=t.x,a=t.y;t.kk===B.HERO?(i.light(s,1.5,a,I.white,8,7,.5),this.ring(s,a,2.6,[1,.35,.25],.7),this.puff(s,a,I.dark,8,{a:.5}),i.many(16,()=>{let o=Et()*Qt,l=H(0,.6);return{x:s+Wt(o)*l,y:H(.2,1),z:a+Ct(o)*l,vy:H(1,3.2),vx:H(-.4,.4),vz:H(-.4,.4),f:j.ember,s:[H(.05,.1),.02],c:Yt,k:1.8,life:H(.8,1.8),wait:H(.4,1.2)}}),n&&n.id===e.my&&i.kick(.6)):t.kk!==B.TOWER&&t.kk!==B.CORE&&i.many(8,()=>({x:s+H(-.4,.4),y:H(.2,.8),z:a+H(-.4,.4),vy:H(.6,1.8),f:j.ember,s:[.06,.02],c:I.amber,k:1.5,life:H(.5,1),wait:H(.5,.9)}))}e_gold(t,e,i){if(!(t.u!==e.my||!t.l)){for(let n=0;n<3;n++)this.pop("coin",t.x,.6,t.y,{vx:H(-1.6,1.6),vz:H(-1.6,1.6),vy:H(3.4,5.4),s:.95,life:.55+n*.06,fn:()=>{}});e.num(t),this.fx.put({x:t.x,y:.8,z:t.y,f:j.star,s:[.15,.6],c:Yt,k:1.6,life:.25,z0:.5})}}e_level(t,e,i){let n=this.E(t.u);if(!n)return;let s={get x(){return n.sx??n.x},get z(){return n.sy??n.y}};i.put({x:0,y:2.2,z:0,fol:s,f:j.shaft,m:3,s:[.9,1.15],h:2.4,c:Yt,k:1.5,life:.9,in:.12,out:.5}),i.put({x:0,y:.06,z:0,fol:s,f:j.rune,m:1,s:[.7,1.7],se:2,c:Yt,k:1.6,life:.95,r:0,vr:1.2,out:.5}),i.many(14,()=>{let a=Et()*Qt,o=H(.4,.9);return{x:Wt(a)*o,y:.1,z:Ct(a)*o,fol:s,vy:H(1.5,4),f:j.ember,s:[.07,.02],c:Yt,k:2,life:H(.5,1),wait:Et()*.3}}),i.light(n.x,1.5,n.y,Yt,7,6,.8)}e_heal(t,e,i){let n=this.E(t.u);!n||n.k!==B.HERO||!n.on||t.v<40||(i.many(5,()=>({x:n.sx+H(-.5,.5),y:H(.3,1.1),z:n.sy+H(-.4,.4),vy:H(.9,1.7),f:j.plus,s:[H(.09,.16),.06],c:I.heal,k:1.4,life:H(.5,.9),wait:Et()*.2})),e.num(t,n))}e_shield(t,e,i){let n=this.E(t.u);!n||!n.on||i.put({x:n.sx,y:.95,z:n.sy,f:j.bubble,s:[1.6,1.15],se:2,c:I.steel,k:1.4,life:.3,z0:.6})}e_plate(t){this.chips(t.x,t.y,6,{h:1.6}),this.sparks(t.x,1.6,t.y,Yt,10)}e_blink(t,e,i){var o;let n=this.E(t.u),s=n&&n.k===B.HERO?sn[n.h]:{a:Yt},a=s.k===3?I.silver:s.a;for(let[l,c]of[[t.x,t.y],[t.x2,t.y2]])this.ring(l,c,1.3,a,.35),i.put({x:l,y:1,z:c,f:j.star,s:[.4,1.7],c:a,k:1.6,life:.22,z0:.6});i.rope({x:t.x,y:.9,z:t.y,x2:t.x2,y2:.9,z2:t.y2,w:.35,c:a,kind:1,life:.22,taper:1}),(o=n==null?void 0:n.body)!=null&&o.sp&&n.body.sp.reset()}e_reap(t,e,i){this.ring(t.x,t.y,1.6,I.red,.5),this.slashAt(t.x,1,t.y,0,I.red,1.6,{life:.3}),this.flash(t.x,1,t.y,I.red,1.4,.25),i.light(t.x,1.4,t.y,I.red,7,6,.4)}e_cull(t,e,i){this.slashAt(t.x,.9,t.y,0,Yt,1.4,{life:.28}),i.rope({x:t.x+.3,y:9,z:t.y-.4,x2:t.x,y2:.3,z2:t.y,w:.22,c:Yt,kind:1,jag:.8,life:.25}),this.ring(t.x,t.y,1.4,Yt,.4)}e_spell(t,e,i){let n=this.E(t.u);if(!n)return;let s={get x(){return n.sx??n.x},get z(){return n.sy??n.y}},a=[Yt,xe("#bff0ff"),I.heal,I.white,I.steel,I.red,I.red,Yt][t.v]||Yt;i.put({x:0,y:.06,z:0,fol:s,f:j.rune,m:1,s:[.6,1.5],se:2,c:a,k:1.4,life:.55,vr:2,out:.5}),t.v===1&&i.many(8,()=>({x:H(-.5,.5),y:H(.3,1.4),z:H(-.5,.5),fol:s,f:j.wind,s:[.5,.9],c:a,a:.6,life:.4,wait:Et()*.5,r:Et()}))}e_use(t,e){this.e_spell({u:t.u,v:0},e,this.fx)}e_homed(t,e,i){i.put({x:t.x,y:3,z:t.y,f:j.shaft,m:3,s:[1,1.2],h:3,c:Yt,k:1.7,life:.7,out:.6}),this.ring(t.x,t.y,2,Yt,.5)}e_rise(t,e,i){let n=this.E(t.u);n&&this.e_homed({x:n.x,y:n.y},e,i)}e_tshot(t,e,i){let n=this.E(t.u);if(!n||!n.on)return;let s=n.k===B.CORE?2.9:3.7,a=xe(n.team);i.put({x:n.x,y:s,z:n.y,f:j.star,s:[.8,2.2],c:a,k:2,life:.2,z0:.8}),this.flash(n.x,s,n.y,a,1.3,.16),i.light(n.x,s-.6,n.y,a,9,7,.25)}e_thit(t,e,i){let n=t.c||I.amber;this.hit(t.x,.9,t.y,n,1.5),this.ring(t.x,t.y,1.3,n,.3),i.light(t.x,1.2,t.y,n,6,5,.22),t.u===e.my&&i.kick(.5)}e_slam(t,e,i){this.crack(t.x,t.y,t.r*.95,I.fire,1.8),this.ring(t.x,t.y,t.r*1.15,I.amber,.5),this.dust(t.x,t.y,14,{r:t.r*.6,k:2,s:1.6}),this.chips(t.x,t.y,10,{k:1.2,s:1.4}),i.kick(.7),i.light(t.x,1,t.y,I.fire,10,8,.4)}e_slamup(t,e){var n,s;let i=this.E(t.u);(s=(n=i==null?void 0:i.body)==null?void 0:n.play)==null||s.call(n,"slam",t.T/30/.55),(this.slams||=[]).push({x:t.x,y:t.y,r:t.r,t:0,T:t.T/30})}e_pounce(t){var e,i,n;(n=(i=(e=this.E(t.u))==null?void 0:e.body)==null?void 0:i.play)==null||n.call(i,"hop",.36)}e_bite(t){this.fx.put({x:t.x,y:.7,z:t.y,f:j.claw,s:[.4,.7],c:I.white,k:1.5,life:.2,r:H(-.5,.5),z0:.6}),this.drops(t.x,.7,t.y,I.blood,3,{add:0,s:.8})}e_petgone(t){this.puff(t.x,t.y,t.n==="coil"?I.volt:this.dustC(),6,{a:.5}),t.n!=="bear"&&this.chips(t.x,t.y,4)}e_clunk(t){this.sparks(t.x,.9,t.y,I.white,6),this.chips(t.x,t.y,2,{h:.8,k:.6})}e_bolt(t,e,i){this.zap(t.x,9,t.y,t.x,.2,t.y,I.volt,.28),this.ring(t.x,t.y,1.3,I.volt,.3),this.flash(t.x,.7,t.y,I.volt,1.1),i.light(t.x,1.5,t.y,I.volt,8,6,.25)}e_arc(t){this.zap(t.x,1,t.y,t.x2,.9,t.y2,I.volt,.2),this.sparks(t.x2,.9,t.y2,I.volt,5)}e_snip(t){this.slashAt(t.x,1,t.y,0,I.silver,1.2),this.hit(t.x,1,t.y,I.silver,1.2)}zap(t,e,i,n,s,a,o,l=.2,c=.07){let h={x:t,y:e,z:i,x2:n,y2:s,z2:a,c:o,kind:1,jag:.55,life:l,n:14};this.fx.rope({...h,w:c*2.6,a:.5}),this.fx.rope({...h,w:c*1.1,jag:.4})}e_tower(t,e,i){let n=t.x,s=t.y;for(let a of e.ents.values())(a.k===B.TOWER||a.k===B.CORE)&&Math.abs(a.x-n)<.5&&Math.abs(a.y-s)<.5&&(a.fall=.001,a.u.uGlow.value=.15);i.kick(1.1),i.light(n,2,s,I.fire,16,12,1.1),this.ring(n,s,5,I.amber,.8),this.flash(n,1.8,s,I.amber,4,.35),this.crack(n,s,3,I.fire,3);for(let a=0;a<3;a++)i.after(a*.16,()=>{this.dust(n,s,16,{r:1.2,k:2.6,s:2.6,life:1.6}),this.chips(n,s,12,{h:2.4-a*.7,k:1.25,s:2.1}),this.puff(n,s,this.dustC(),8,{s:1.8,a:.6,life:1.6})});i.many(26,()=>({x:n+H(-1,1),y:H(.4,3),z:s+H(-1,1),vx:H(-2,2),vz:H(-2,2),vy:H(1,5),dr:1.2,f:j.ember,s:[H(.06,.13),.02],c:I.fire,c2:I.red,k:2.2,life:H(.8,2.2)}))}e_bossdown(t,e,i){i.kick(.9)}e_buff(t,e,i){let n=this.E(t.u);if(!n)return;let s=t.v===Xt.TIDE?I.sea:t.v===Xt.EMBER?I.fire:Yt;this.ring(n.x,n.y,1.8,s,.6),i.put({x:n.x,y:1.8,z:n.y,f:j.shaft,m:3,s:[.8,1],h:2,c:s,k:1.4,life:.6})}e_dawned(t,e,i){let n=this.E(t.u);n&&(this.e_homed({x:n.x,y:n.y},e,i),this.ring(n.x,n.y,3,Yt,.7))}e_learn(){}rise(t){this.dust(t.x,t.y,8,{r:.5,s:1.2}),t.n!=="coil"&&this.chips(t.x,t.y,5)}x_puff(t){this.puff(t.x,t.y,t.c==="dark"?I.dark:I.smoke,14),this.fx.many(6,()=>({x:t.x,y:1,z:t.y,vx:H(-2,2),vz:H(-2,2),vy:H(0,2),g:2,f:j.spark,m:2,s:[.12,.04],h:.25,c:Yt,k:1.6,life:.4}))}x_broad(t,e){this.hit(t.x,1,t.y,Yt,1.6),this.ring(t.x,t.y,1.1,Yt,.25)}x_longhit(t,e,i){let n=Math.atan2(t.dy,t.dx);this.hit(t.x,1,t.y,Yt,2.2),this.ring(t.x,t.y,2.6,Yt,.45),this.sparks(t.x,1,t.y,Yt,24,{a:n,w:.5,sp:13}),i.put({x:t.x,y:1,z:t.y,f:j.star,s:[1,3.4],c:I.white,k:1.8,life:.25,z0:1}),i.light(t.x,1.3,t.y,Yt,12,8,.4),i.kick(.7,Wt(n),Ct(n)),e.stop=.07}x_boulder(t,e,i){this.lob("boulder",t,t.T/30,3.2,1)}lob(t,e,i,n,s,a={}){let o=this.bit(t,a.t??2),l={m:o,t:0,life:i,s,lob:[e.x,e.y,e.x2,e.y2,n],rx:a.rx??7,ry:a.ry??3,rz:a.rz??0,end:a.end,grow:a.grow,trail:a.trail};return o.position.set(e.x,1.2,e.y),o.scale.setScalar(s),this.pops.push(l),l}x_boulderhit(t,e,i){this.crack(t.x,t.y,t.r*1.15,I.amber,1.4),this.ring(t.x,t.y,t.r*1.25,xe("#ffd9a0"),.4),this.dust(t.x,t.y,12,{r:t.r*.5,k:2,s:1.4}),this.chips(t.x,t.y,9,{k:1.1,s:1.3}),i.kick(.45)}x_nethit(t){this.dust(t.x,t.y,4),this.sparks(t.x,.8,t.y,I.white,5)}x_slidehit(t,e,i){this.hit(t.x,.9,t.y,I.amber,1.5),this.chips(t.x,t.y,6),this.dust(t.x,t.y,6,{s:1.4}),i.kick(.4)}x_toss(t,e){let i={trap:"trap",gill:"gillnet",pot:"pot"}[t.w];this.lob(i,t,t.T/30,t.w==="gill"?2.6:1.8,t.w==="gill"?.6:1,{rx:t.w==="gill"?0:9,ry:t.w==="gill"?6:2,grow:t.w==="gill"?1.6:0})}x_trapsnap(t,e,i){this.hit(t.x,.4,t.y,I.silver,1.6),this.ring(t.x,t.y,1.5,I.silver,.3),this.dust(t.x,t.y,6),this.sparks(t.x,.3,t.y,Yt,12,{sp:7}),i.kick(.35)}x_bash(t,e,i){this.hit(t.x,1,t.y,I.white,1.9),this.ring(t.x,t.y,1.7,I.amber,.35),this.dust(t.x,t.y,6),i.kick(.55),e.stop=.05}x_roar(t,e,i){for(let s=0;s<3;s++)this.ring(t.x,t.y,2.4+s*.8,I.amber,.5,{wait:s*.1,a:.7});this.puff(t.x,t.y,this.dustC(),8,{a:.5});let n={x:t.x,y:t.y};this.chips(t.x,t.y,5),i.kick(.5)}x_moss(t,e,i){this.mark(t.x,t.y,1.3,j.moss,I.moss,1.2,{a:.9}),i.many(10,()=>{let n=Et()*Qt,s=H(.4,.9);return{x:t.x+Wt(n)*s,y:.1,z:t.y+Ct(n)*s,vy:H(.6,1.8),f:j.leaf,s:[.1,.07],r:Et()*Qt,vr:3,c:I.leaf,add:.05,life:H(.6,1.1)}})}x_lashhit(t){this.chips(t.x,t.y,4),this.dust(t.x,t.y,5),this.hit(t.x,.7,t.y,xe("#c9e07a"),1.1)}x_wallup(t,e,i){for(let n=-2;n<=2;n++)this.dust(t.x+t.dx*n,t.y+t.dy*n,4,{s:1.5,k:1.4}),this.chips(t.x+t.dx*n,t.y+t.dy*n,3);i.kick(.4)}x_quake(t,e,i){i.many(9,()=>{let n=Et()*Qt,s=Math.sqrt(Et())*t.r;return{x:t.x+Wt(n)*s,y:.2,z:t.y+Ct(n)*s,vy:H(1,2.4),f:j.smoke,s:[.3,.8],r:Et()*6,c:this.dustC(),a:.5,add:0,ero:1,life:.7}});for(let n=0;n<5;n++){let s=Et()*Qt,a=Math.sqrt(Et())*t.r;this.chips(t.x+Wt(s)*a,t.y+Ct(s)*a,2,{k:1,s:1.3})}this.ring(t.x,t.y,t.r,I.amber,.4,{a:.6}),i.kick(.45)}x_lastburst(t,e,i){this.crack(t.x,t.y,t.r,I.fire,2.4),this.ring(t.x,t.y,t.r*1.25,I.amber,.55),this.ring(t.x,t.y,t.r*.9,I.white,.35),this.dust(t.x,t.y,24,{r:t.r*.7,k:2.6,s:2}),this.chips(t.x,t.y,22,{k:1.6,s:1.8});for(let n=0;n<10;n++){let s=n/10*Qt+H(-.2,.2),a=t.r*H(.45,.9);this.spike(t.x+Wt(s)*a,t.y+Ct(s)*a,s,H(.8,1.35))}i.kick(1),i.light(t.x,1.4,t.y,I.fire,16,11,.7),e.stop=.06}spike(t,e,i,n=1,s=.9,a="rock"){let o=this.bit(a);o.position.set(t,-1,e),o.rotation.set(.35,ms/2-i,0),o.scale.setScalar(n),this.pops.push({m:o,t:0,life:s,s:n,up:[t,e]})}x_hooked(t,e,i){this.hit(t.x,1,t.y,I.sea,1.6),this.splash(t.x,t.y,1.1),i.kick(.4),(this.hooks||=[]).push({u:t.u,by:t.by,t:0})}x_gillhit(t,e,i){this.splash(t.x,t.y,t.r*1.05),this.ring(t.x,t.y,t.r*1.1,I.sea,.4),(this.nets||=[]).push({x:t.x,y:t.y,r:t.r,t:0}),i.kick(.3)}x_floodend(t,e,i){this.splash(t.x,t.y,t.r*1.15,{n:3}),this.ring(t.x,t.y,t.r*1.35,I.foam,.6);for(let n=0;n<12;n++){let s=n/12*Qt;this.drops(t.x+Wt(s)*t.r*.7,.3,t.y+Ct(s)*t.r*.7,I.foam,3,{a:s,k:1.5})}i.kick(.8),i.light(t.x,1.4,t.y,I.sea,12,10,.5)}x_feathers(t,e,i){this.puff(t.x,t.y,I.crow,8,{a:.8}),i.many(14,()=>{let n=Et()*Qt,s=H(1,4);return{x:t.x,y:H(.4,1.6),z:t.y,vx:Wt(n)*s,vz:Ct(n)*s,vy:H(.5,3),g:3,dr:2.4,f:j.feather,s:[H(.15,.24),.14],r:Et()*Qt,vr:H(-6,6),c:I.crow,add:0,heat:.05,life:H(.6,1.3)}})}x_cut(t,e,i){this.slashAt(t.x,1,t.y,t.a,I.silver,1.35),this.slashAt(t.x,1,t.y,t.a,I.ink,1.6,{add:0,k:1,life:.32}),this.drops(t.x,1,t.y,I.blood,7,{a:t.a,add:0}),i.kick(.4),e.stop=.04}x_smoke(t,e,i){this.puff(t.x,t.y,e.S&&this.isShade(t)?I.crow:xe("#a9b0bb"),18,{s:1.25,k:1.3}),this.ring(t.x,t.y,1.9,I.silver,.35,{a:.6})}isShade(t){for(let e of this.v.ents.values())if(e.k===B.HERO&&e.h===5&&Math.hypot(e.x-t.x,e.y-t.y)<1)return!0;return!1}x_back(t){this.slashAt(t.x,1.1,t.y,0,I.red,.8,{life:.22}),this.fx.put({x:t.x,y:1.4,z:t.y,f:j.star,s:[.3,1],c:I.red,k:1.8,life:.22,z0:.8})}x_hushcut(t,e,i){for(let n=0;n<3;n++)this.fx.after(n*.05,()=>this.slashAt(t.x,1,t.y,t.a,n&1?I.silver:I.red,1.6+n*.2,{r:t.a+n*1.1,life:.3}));this.x_feathers(t,e,i),this.ring(t.x,t.y,2,I.silver,.4),i.kick(.7),e.stop=.07,i.light(t.x,1.3,t.y,I.red,8,6,.35)}x_snuffhit(t){this.hit(t.x,1,t.y,I.silver,1),this.puff(t.x,t.y,I.crow,5,{a:.6})}x_plant(t,e,i){this.dust(t.x,t.y,6),this.ring(t.x,t.y,1.4,I.volt,.4),this.sparks(t.x,.8,t.y,I.volt,10)}x_mechslam(t,e,i){this.crack(t.x,t.y,t.r,I.brass,2),this.ring(t.x,t.y,t.r*1.2,I.brass,.5),this.dust(t.x,t.y,18,{r:1.4,k:2.4,s:1.8}),this.chips(t.x,t.y,12,{k:1.3,s:1.4}),this.sparks(t.x,.5,t.y,I.volt,20,{sp:9}),i.light(t.x,1.6,t.y,I.volt,12,9,.5),i.kick(.9),e.stop=.06}x_mechhit(t,e,i){this.ring(t.x,t.y,t.r,I.brass,.35),this.dust(t.x,t.y,7,{k:1.5}),this.chips(t.x,t.y,4),this.sparks(t.x,.6,t.y,I.volt,8),i.kick(.4)}x_zap(t,e,i){this.zap(t.x,1.05,t.y,t.x2,.8,t.y2,I.volt,.22,.06),this.sparks(t.x2,.8,t.y2,I.volt,6),i.light(t.x,1.4,t.y,I.volt,4,4,.15)}x_bitehit(t){this.e_bite(t),this.hit(t.x,.8,t.y,I.white,1.2),this.dust(t.x,t.y,4)}x_petals(t,e,i){this.petals(t.x,t.y,t.r,10+t.r*7),t.r>1.5&&(this.ring(t.x,t.y,t.r*1.1,I.pink,.45),i.light(t.x,1.2,t.y,I.pink,6,6,.35))}x_windhit(t){this.petals(t.x,t.y,1,6),this.slashAt(t.x,.9,t.y,0,I.petal,.9,{m:1})}x_catch(t){this.petals(t.x,t.y,1,8),this.ring(t.x,t.y,1.1,I.petal,.3)}x_fold(t){this.petals(t.x,t.y,1,7)}x_lampfall(t,e,i){let n=t.n>=5;this.ring(t.x,t.y,t.r*(n?1.2:.95),I.amber,.4,{a:n?1:.7});for(let s=0;s<(n?7:3);s++){let a=Et()*Qt,o=Math.sqrt(Et())*t.r*.85,l=t.x+Wt(a)*o,c=t.y+Ct(a)*o;this.flash(l,.4,c,I.amber,.8,.22),i.many(6,()=>({x:l,y:.2,z:c,vx:H(-1.6,1.6),vz:H(-1.6,1.6),vy:H(1,3.4),f:Et()<.5?j.flame:j.flame2,s:[.2,.42],c:I.amber,c2:I.fire,k:1.5,life:H(.3,.55),r:H(-.4,.4),add:.8})),this.mark(l,c,.5,j.scorch,[.02,.01,.01],1.6,{a:.7}),this.petals(l,c,1,3,{f:j.paper,c:I.paper})}i.light(t.x,1.6,t.y,I.amber,n?13:7,8,.35),i.kick(n?.7:.25)}x_lunge(t,e,i){let n=sn[8].a;i.many(6,s=>({x:t.x,y:H(.5,1.4),z:t.y,vx:Wt(t.a)*H(8,14),vz:Ct(t.a)*H(8,14),f:j.spark,m:2,s:[.9,.4],h:.08,c:n,k:1.4,life:.16})),this.dust(t.x,t.y,3)}x_iai(t,e,i){let n=t.a+ms/2;i.rope({x:t.x-Wt(n)*1.7,y:.7,z:t.y-Ct(n)*1.7,x2:t.x+Wt(n)*1.7,y2:1.5,z2:t.y+Ct(n)*1.7,w:.12,c:I.white,kind:1,life:.2,taper:1}),this.slashAt(t.x,1.05,t.y,t.a,sn[8].b,1.5,{life:.28}),this.hit(t.x,1,t.y,I.white,1.3),i.kick(.3)}x_leap(t){this.dust(t.x,t.y,9,{k:1.6}),this.ring(t.x,t.y,1.6,I.silver,.35)}x_starhit(t){this.hit(t.x,.95,t.y,I.silver,.9)}x_hawkhit(t,e,i){this.crack(t.x,t.y,t.r,xe("#bfe0ff"),1.8),this.ring(t.x,t.y,t.r*1.3,I.silver,.45),i.rope({x:t.x,y:8,z:t.y-1,x2:t.x,y2:0,z2:t.y,w:.32,c:I.white,kind:1,life:.22,taper:1});for(let n=0;n<4;n++){let s=n/4*ms+.3;i.rope({x:t.x-Wt(s)*t.r,y:.15,z:t.y-Ct(s)*t.r,x2:t.x+Wt(s)*t.r,y2:.15,z2:t.y+Ct(s)*t.r,w:.12,c:n&1?sn[8].b:I.white,kind:1,life:.3,taper:1})}this.dust(t.x,t.y,14,{r:1,k:2.2,s:1.4}),this.chips(t.x,t.y,9),this.fx.many(12,()=>{let n=Et()*Qt,s=H(2,6);return{x:t.x,y:.5,z:t.y,vx:Wt(n)*s,vz:Ct(n)*s,vy:H(1,4),g:4,dr:2,f:j.feather,s:[.2,.16],r:Et()*6,vr:H(-6,6),c:I.white,add:.2,life:H(.5,1)}}),i.light(t.x,1.4,t.y,I.silver,12,8,.4),i.kick(.85),e.stop=.06}ink(t,e,i,n=10){this.mark(t,e,i,Et()<.5?j.ink:j.ink2,I.ink,2.2,{a:.92,from:.4,ero:.9}),this.drops(t,.6,e,I.inkb,n,{add:0,gl:.6,s:1.3}),this.fx.many(4,()=>({x:t+H(-.3,.3),y:H(.4,1.1),z:e+H(-.3,.3),vx:H(-1,1),vz:H(-1,1),vy:H(.2,1),dr:2,f:j.wisp,s:[.4,.95],r:Et()*6,c:I.inkb,a:.7,add:0,heat:.3,ero:1,life:.6}))}x_inkburst(t,e,i){this.ink(t.x,t.y,1.5,16),this.ring(t.x,t.y,1.7,xe("#8fa2ff"),.4),this.flash(t.x,1,t.y,xe("#8fa2ff"),1.2,.2),i.light(t.x,1.2,t.y,xe("#7f92ff"),7,6,.35)}x_stroke(t,e,i){for(let s=0;s<9;s++){let a=s/8,o=t.x+(t.x2-t.x)*a,l=t.y+(t.y2-t.y)*a;i.after(a*.12,()=>{this.drops(o,.3,l,I.inkb,3,{add:0,gl:.6,s:1.2}),s%3===1&&this.ink(o,l,.5,2)})}i.rope({x:t.x,y:.5,z:t.y,x2:t.x2,y2:.5,z2:t.y2,w:.7,c:I.ink,kind:3,life:.5}),i.rope({x:t.x,y:.55,z:t.y,x2:t.x2,y2:.55,z2:t.y2,w:.12,c:xe("#9fb0ff"),kind:1,life:.25,taper:1}),i.kick(.25)}x_blothit(t,e,i){this.ink(t.x,t.y,t.r*1.1,18),this.ring(t.x,t.y,t.r*1.15,xe("#8fa2ff"),.45),i.kick(.35),i.light(t.x,1,t.y,xe("#7f92ff"),6,6,.3)}x_tidehit(t){this.ink(t.x,t.y,.9,8),this.hit(t.x,1,t.y,xe("#9fb0ff"),1.4)}x_maul(t,e,i){this.hit(t.x,.9,t.y,Yt,1.7),this.ring(t.x,t.y,1.5,Yt,.35),this.chips(t.x,t.y,5),i.kick(.4)}x_dam(t,e,i){this.splash(t.x,t.y,t.r,{n:1.6}),this.crack(t.x,t.y,t.r*.9,I.sea,1.4),this.ring(t.x,t.y,t.r*1.2,Yt,.45),this.chips(t.x,t.y,8),i.kick(.6),i.light(t.x,1.3,t.y,I.sea,9,7,.4)}x_fallstart(t,e,i){(this.slams||=[]).push({x:t.x,y:t.y,r:t.r,t:0,T:t.T/30,c:I.sea,water:1})}x_cataract(t,e,i){this.splash(t.x,t.y,t.r*1.2,{n:3}),this.crack(t.x,t.y,t.r,I.sea,2),this.ring(t.x,t.y,t.r*1.4,I.foam,.6);for(let n=0;n<7;n++){let s=Et()*Qt,a=Et()*t.r*.7,o=t.x+Wt(s)*a,l=t.y+Ct(s)*a;i.put({x:o,y:3.4,z:l,f:j.shaft,m:3,s:[1.2,1.4],h:2.6,c:I.foam,k:1.1,life:.5,add:.6,out:.6})}this.chips(t.x,t.y,12),i.light(t.x,2,t.y,I.sea,14,10,.6),i.kick(1),e.stop=.06}shotEnd(t){var n;let e=t.n;if(!this.seen(t.x,t.y))return;let i=e.tg&&this.E(e.tg);if(!(e.h==="net"||e.h==="reel"||e.h==="greg"))if(e.h==="basic"||e.h==="creep"||e.h==="tower"){let s=i?.95:.8,a=i?i.x:t.x,o=i?i.y:t.y;if(e.h==="tower")return void this.e_thit({x:a,y:o,u:e.tg,c:xe(this.v.team(e.t))},this.v,this.fx);if(e.h==="creep"){this.flash(a,s*.8,o,I.amber,.45,.12),this.sparks(a,.7,o,I.amber,4,{sp:3});return}let l=this.v.S.u.find(h=>h.id===e.src),c=l?l.h:0;c===7?(this.petals(a,o,.6,6),this.flash(a,s,o,I.pink,.6)):c===9?this.ink(a,o,.45,4):(this.hit(a,s,o,((n=sn[c])==null?void 0:n.a)||Yt,1),i&&i.k!==B.TOWER&&i.k!==B.CORE&&this.drops(a,s,o,I.blood,3,{add:0,s:.7}))}else e.h!=="star"&&e.h!=="wind"&&e.h!=="tide"&&e.h!=="surge"&&e.h!=="lash"&&this.sparks(t.x,.9,t.y,I.white,5)}frame(t,e){let i=this.v,n=i.S,s=this.fx,a=s.mk,o=i.time;for(let l of this.live)this.free(l);this.live.length=0,this.team.forEach((l,c)=>{l.userData.u.uTeam.value.set(i.team(c)),l.userData.u.uVis.value=1}),this.pops=this.pops.filter(l=>{var f;l.t+=t;let c=l.m,h=l.t/l.life;if(h>=1)return(f=l.end)==null||f.call(l),this.free(c),!1;if(l.lob){let[u,p,d,x,g]=l.lob;return c.position.set(u+(d-u)*h,1.2*(1-h)+g*4*h*(1-h)+.1,p+(x-p)*h),c.rotation.x+=l.rx*t,c.rotation.y+=l.ry*t,c.scale.setScalar(l.s*(1+(l.grow||0)*h)),!0}if(l.up){let u=h<.12?h/.12:h>.7?1-(h-.7)/.3:1;return c.position.y=-1.1*l.s*(1-u),!0}return l.vy-=l.g*t,c.position.x+=l.vx*t,c.position.y+=l.vy*t,c.position.z+=l.vz*t,c.rotation.x+=l.rx*t,c.rotation.y+=l.ry*t,c.rotation.z+=l.rz*t,c.position.y<l.floor&&l.vy<0&&(c.position.y=l.floor,l.vy*=-.35,l.vx*=.55,l.vz*=.55,l.rx*=.5,l.rz*=.5),c.scale.setScalar(l.s*(h>.7?(1-h)/.3:1)),!0}),this.slams&&(this.slams=this.slams.filter(l=>(l.t+=t,l.t>=l.T?!1:(a.add(Le.disc,l.x,l.y,0,l.r,l.r,l.c||I.red,.95,l.t/l.T),!0)))),this.hooks&&(this.hooks=this.hooks.filter(l=>{l.t+=t;let c=this.E(l.by),h=this.E(l.u);return!c||!h||l.t>.7?!1:(this.line(c,h.sx,1,h.sy),this.every("hk"+l.u,t,30,()=>this.splash1(h.sx,h.sy)),!0)})),this.nets&&(this.nets=this.nets.filter(l=>{if(l.t+=t,l.t>1.1)return!1;let c=this.use("gillnet",2,l.x,.12,l.y,0,l.r/1.5*Math.min(1,.7+l.t*3));return c.scale.y*=.5*(1-l.t*.6),!0})),this.shots(t,e),this.zones(t,e),this.wallsUp(t),this.units(t,e),this.towers(t),this.aim()}splash1(t,e){this.fx.put({x:t+H(-.3,.3),y:.2,z:e+H(-.3,.3),f:j.foam,m:1,s:[.2,.7],c:I.foam,a:.5,add:.3,life:.35})}line(t,e,i,n){var a;let s=new Fc(t.sx,1.8,t.sy);if((a=t.arms)!=null&&a[0]){let o=t.arms[0];o.b.updateWorldMatrix(!0,!1),s.copy(o.t).applyMatrix4(o.b.matrixWorld)}this.fx.rope({x:s.x,y:s.y,z:s.z,x2:e,y2:i,z2:n,w:.032,c:I.white,kind:2,sag:.18,life:1e-4,t:0,n:14})}shots(t,e){let i=this.v,n=this.fx,s=i.S,a=i.my;for(let o of i.pr.values()){let l=o.n;if(l.dl>0)continue;let c=o.px+(o.x-o.px)*e,h=o.py+(o.y-o.py)*e;if(!this.seen(c,h)){l.h==="greg"&&this.greg(l,c,h);continue}let f=o.x-o.px,u=o.y-o.py,p=Math.abs(f)+Math.abs(u)>.01?Math.atan2(u,f):Math.atan2(l.dy,l.dx),d=i.time;o.t=(o.t||0)+t;let x=Wt(p),g=Ct(p),m=s.u.find(M=>M.id===l.src),v=m&&m.k===B.HERO?m.h:-1,b=sn[v]||sn[0],_=(M,w=.09,y=.5)=>n.put({x:c-x*y*.4,y:1,z:h-g*y*.4,vx:x*.01,vz:g*.01,f:j.spark,m:2,s:[y,y*.6],h:w/y,c:M,k:1.4,life:.12,in:.01});switch(l.h){case"basic":if(v===0){let M=m.p.n===0;this.use("arrow",l.t,c,1.05,h,p,1),_(M?Yt:I.white,M?.16:.07,M?1.1:.7),M&&n.sp.add(c+x*.4,1.05,h+g*.4,0,.4,.4,j.glow,0,Yt[0]*1.6,Yt[1]*1.6,Yt[2],1,1,0,1,.3)}else if(v===1)this.use("hatchet",l.t,c,1,h,p,1,d*26+l.id),(d*60|0)%2&&n.put({x:c,y:1,z:h,f:j.arc,m:0,s:[.34,.3],c:b.a,k:.9,a:.5,life:.1,r:d*26});else if(v===7){for(let M=0;M<3;M++){let w=d*14+M*Qt/3;n.sp.add(c+Wt(w)*.2,1+Ct(w)*.2,h,w,.17,.17,j.petal,0,I.petal[0]*1.2,I.petal[1]*1.2,I.petal[2]*1.2,1,.1,0,.3,.2)}n.sp.add(c,1,h,0,.5,.5,j.glow,0,I.pink[0],I.pink[1],I.pink[2],.7,1,0,.6,.1),this.every("b"+l.id,t,26,()=>this.petals1(c,h))}else v===9?(n.sp.add(c,1,h,d*9,.34,.34,j.ink,0,.03,.03,.06,1,0,0,.1,.2),n.sp.add(c,1,h,0,.55,.55,j.glow,0,.3,.36,1,.5,1,0,.3,.1),this.every("b"+l.id,t,40,()=>n.put({x:c,y:1,z:h,f:j.drop,m:2,vx:-x,vz:-g,vy:.5,g:6,s:[.12,.04],h:.7,c:I.ink,add:0,life:.3}))):_(b.a,.1,.6);break;case"creep":{let M=I.amber;n.sp.add(c,.85,h,0,.24,.24,j.glow,0,M[0]*1.8,M[1]*1.8,M[2]*1.4,1,1,0,1,.2),this.every("b"+l.id,t,24,()=>n.put({x:c,y:.85,z:h,f:j.ember,s:[.1,.03],c:M,k:1.4,life:.25}));break}case"tower":{let M=xe(i.team(l.t)),w=this.E(l.src),y=this.E(l.tg),S=2;if(w&&y){let C=Math.hypot(c-w.x,h-w.y),A=Math.hypot(y.x-w.x,y.y-w.y)||1;S=3.6+(1-3.6)*Math.min(1,C/A)}n.sp.add(c,S,h,d*7,.75,.75,j.star,0,M[0]*2,M[1]*2,M[2]*2,1,1,0,1,.3),n.sp.add(c,S,h,0,.62,.62,j.core,0,M[0]*1.6+.4,M[1]*1.6+.4,M[2]*1.6+.4,1,1,0,1,.35),this.every("b"+l.id,t,60,()=>n.put({x:c+H(-.1,.1),y:S+H(-.1,.1),z:h+H(-.1,.1),f:j.glow,s:[.42,.1],c:M,k:1.3,life:.28}));break}case"rico":case"rico2":this.use("longarrow",l.t,c,1.05,h,p,l.h==="rico"?.85:.7),_(Yt,.16,1.2),this.every("b"+l.id,t,40,()=>this.spark1(c,1.05,h,Yt));break;case"long":{this.use("longarrow",l.t,c,1.1,h,p,1.35),n.sp.add(c+x*.8,1.1,h+g*.8,0,1,1,j.glow,0,2.2,1.5,.6,1,1,0,1,.5),n.put({x:c-x*1.4,y:1.1,z:h-g*1.4,vx:x*.01,vz:g*.01,f:j.spark,m:2,s:[2.6,2],h:.15,c:Yt,k:1.8,life:.3,in:.01}),n.put({x:c,y:1.1,z:h,vx:x*.01,vz:g*.01,f:j.ring,m:0,s:[.2,.9],c:I.white,a:.7,life:.3}),this.every("b"+l.id,t,90,()=>this.spark1(c,1.1,h,Yt,3)),o.new&&(n.kick(.4),n.light(c,1.3,h,Yt,9,7,.3)),o.new=0;break}case"net":this.use("net",l.t,c,.95,h,d*9,Math.min(1,.4+o.t*3));break;case"slide":{let M=this.use("boulder",2,c,1,h,p,1.42,o.t*l.sp/1.05);this.every("b"+l.id,t,26,()=>this.dust(c-x*.8,h-g*.8,1,{s:1.6})),this.every("c"+l.id,t,7,()=>this.chips(c-x,h-g,1)),n.kick(.16);break}case"lash":{this.every("r"+l.id,t/n.dens,14,()=>{let M=H(-.45,.45);this.spike(c-g*M,h+x*M,p+H(-.6,.6),H(.75,1.15),1.1,"root"),this.dust(c,h,2,{s:1.1}),this.chips(c,h,1)});break}case"reel":{this.use("hook",l.t,c,1,h,p,1.4);let M=this.E(l.src);M&&this.line(M,c,1,h),n.sp.add(c,1,h,0,.45,.45,j.glow,0,.3,1,1,.8,1,0,.6,.2),this.every("b"+l.id,t,30,()=>this.drops(c,1,h,I.foam,1,{k:.4}));break}case"snuff":this.use("feather",l.t,c,1,h,p,1.5,0,d*9),_(I.silver,.08,.7),this.every("b"+l.id,t,30,()=>n.put({x:c,y:1,z:h,f:j.wisp,s:[.2,.5],r:Et()*6,c:I.crow,a:.7,add:0,ero:1,life:.35}));break;case"greg":this.greg(l,c,h,p),this.every("b"+l.id,t,18,()=>this.dust(c,h,1));break;case"wind":{this.use("umbrella",l.t,c,.75,h,d*22,1),n.put({x:c,y:.7,z:h,f:j.arc2,m:1,s:[1.05,1.15],c:I.petal,k:1,a:.55,life:.12,r:d*22}),this.every("b"+l.id,t,24,()=>this.petals1(c,h));break}case"star":this.use("star",l.t,c,.95,h,d*30,1.15),n.put({x:c,y:.95,z:h,f:j.arc,m:1,s:[.5,.5],c:I.silver,k:1.1,a:.6,life:.08,r:-d*30});break;case"tide":case"surge":{let M=l.r,w=v===9,y=Math.round(M*2.6);for(let S=0;S<y;S++){let C=((S+.5)/y-.5)*2*M,A=Math.cos(C/M*1.2)*.5,P=c-g*C+x*A,F=h+x*C+g*A,L=Ct(d*9+S*1.7)*.12,z=w?[.05,.055,.13]:I.sea;n.sp.add(P,.62+L,F,0,.62,.72,j.crown,3,z[0],z[1],z[2],.95,w?0:.2,0,w?.45:.6,.2)}n.sp.add(c-x*.4,.08,h-g*.4,p,M*.9,M,j.surf,1,...w?[.04,.045,.1]:[.3,.8,.85],.95,w?0:.2,0,.5,.05),this.every("b"+l.id,t,40,()=>{let S=H(-M,M);w&&n.put({x:c-g*S-x,y:.04,z:h+x*S-g,f:Et()<.5?j.ink:j.ink2,m:1,s:[.4,.75],r:Et()*6,c:I.ink,a:.85,add:0,ero:1,life:1.2,z0:.02}),this.drops(c-g*S,.7,h+x*S,w?I.inkb:I.foam,1,{add:w?0:.3,gl:w?.7:1})}),n.kick(.18);break}default:_(I.white)}o.new=0}for(let o of i.ents.values())o.ov&&o.ovT!==s.tick&&o.un&&!(o.un.away>0)&&(o.ov=null)}greg(t,e,i,n=0){for(let s of this.v.ents.values())s.k===B.PET&&s.n==="greg"&&s.un.own===t.src&&(s.ov=[e,i,n],s.ovT=this.v.S.tick)}petals1(t,e){this.fx.put({x:t+H(-.3,.3),y:H(.6,1.2),z:e+H(-.3,.3),vx:H(-.8,.8),vz:H(-.8,.8),vy:H(-.3,.6),g:1.4,f:j.petal,s:[.11,.08],r:Et()*6,vr:H(-5,5),c:Et()<.6?I.petal:I.paper,add:.05,heat:.2,life:H(.4,.8)})}spark1(t,e,i,n,s=1){this.fx.put({x:t,y:e,z:i,vx:H(-1,1)*s,vz:H(-1,1)*s,vy:H(-.4,1.2)*s,g:4,f:j.spark,m:2,s:[.14,.05],h:.25,c:n,k:1.6,life:H(.15,.35)})}zones(t){let e=this.v,i=e.S,n=this.fx,s=n.mk,a=e.time;for(let o of i.zn){let l=o.fol?this.E(o.src):null,c=l?l.sx:o.x,h=l?l.sy:o.y;if(!this.seen(c,h))continue;let f=o.age/o.T,u=e.me<0||o.t===e.me,p=u?xe("#7fc4ff"):I.red,d=Math.min(1,(o.T-o.age)/8,o.age/4+.25);switch(o.h){case"mark":s.add(Le.disc,c,h,0,o.r,o.r,p,.95,f);break;case"trap":{this.use("trap",o.t,c,.02,h,o.id,o.age<11?.001:1.1),s.add(Le.ring,c,h,0,o.r,o.r,p,u?.55:.75),(a*2+o.id|0)%3===0&&n.sp.add(c,.3,h,a,.22,.22,j.glint,0,1,.9,.7,.8,1,0,1,.3);break}case"last":{s.add(Le.disc,c,h,0,o.r,o.r,I.amber,.8,f),n.sp.add(c,.05,h,o.id,o.r,o.r,j.crack,1,2.4,1.1,.3,.55+.35*Ct(a*18),1,0,1,.02),this.every("z"+o.id,t,26,()=>{let x=Et()*Qt,g=Math.sqrt(Et())*o.r;n.put({x:c+Wt(x)*g,y:.1,z:h+Ct(x)*g,vy:H(1.5,4),f:j.ember,s:[.09,.03],c:I.fire,k:2,life:H(.3,.7)})});break}case"flood":case"moat":case"pool":{let x=o.r,g=(o.h==="moat"?.8:.9)*d;n.sp.add(c,.04,h,a*.25,x,x,j.pool,1,.12,.55,.68,g,.25,0,.5,.01),n.sp.add(c,.05,h,-a*.4,x*.8,x*.8,j.pool,1,.16,.62,.72,g*.7,.45,0,.5,.015),n.sp.add(c,.06,h,a*.6,x*(1.02+.03*Ct(a*5)),x*1.02,j.foam,1,.8,1,1,g*.9,.35,0,.5,.02),o.h!=="pool"&&n.sp.add(c,.07,h,-a*2.2,x*.8,x*.8,j.swirl,1,.5,.95,1,g*.55,.8,0,.5,.025),s.add(Le.ring,c,h,0,x,x,p,.5),this.every("z"+o.id,t,o.h==="flood"?34:18,()=>{let m=Et()*Qt,v=x*H(.75,1);n.put({x:c+Wt(m)*v,y:.32,z:h+Ct(m)*v,vx:-Ct(m)*3,vz:Wt(m)*3,f:j.crown,m:3,s:[.2,.55],c:I.foam,a:.7,add:.3,life:.4,se:2}),this.drops(c+Wt(m)*v,.2,h+Ct(m)*v,I.foam,1,{k:.7})});break}case"brolly":{let x=this.use("umbrella",o.t,c,.62+Ct(a*2.4)*.05,h,a*1.6,Math.min(1,.5+o.age/8));s.add(Le.ring,c,h,0,.8,.8,I.pink,.8*d),n.sp.add(c,.05,h,a*.7,1,1,j.rune,1,1,.55,.62,.55*d,1,0,.6,.02),this.every("z"+o.id,t,5,()=>this.petals1(c,h));break}case"fall":{s.add(Le.disc,c,h,0,o.r,o.r,u?I.amber:I.red,.85*d,f);let x=11;for(let g=0;g<4;g++){let m=Math.floor(o.age/x)+(g>1?1:0),v=o.age%x/x-(g>1?1:0)*1,b=Math.sin(m*91.7+g*47.3+o.id)*43758.5,_=b-Math.floor(b),M=(b*7.13%1+1)%1,w=_*Qt,y=Math.sqrt(M)*o.r*.8,S=(1-v)*5;S>7||v>1||(this.use("lantern",o.t,c+Wt(w)*y,S*.9+.1,h+Ct(w)*y,m+g,1.15,Ct(a*6+g)*.2),n.sp.add(c+Wt(w)*y,S*.9+.35,h+Ct(w)*y,0,.8,.8,j.glow,0,2,1,.35,.8,1,0,.8,.3))}break}case"log":this.use("log",2,c,.02,h,o.f||0,1),s.add(Le.ring,c,h,0,.75,.75,I.silver,.6*d),this.every("z"+o.id,t,5,()=>n.put({x:c+H(-.4,.4),y:.3,z:h+H(-.4,.4),vy:.5,f:j.wisp,s:[.25,.6],r:Et()*6,c:I.smoke,a:.4,add:0,ero:1,life:.8}));break;case"stroke":{let x=Math.hypot(o.x2-o.x,o.y2-o.y),g=Math.atan2(o.y2-o.y,o.x2-o.x),m=Math.min(1,o.age/5),v=o.x+(o.x2-o.x)*m/2,b=o.y+(o.y2-o.y)*m/2;n.sp.add(v,.05,b,-g,x*m/2+.3,o.r*1.05,j.brush,1,.02,.02,.045,.95*d,0,0,.12,.02),n.sp.add(v,.055,b,-g,x*m/2,o.r*.8,j.brush,1,.25,.3,.9,.22*d,1,0,.2,.025);break}default:s.add(Le.ring,c,h,0,o.r,o.r,p,.6)}}}wallsUp(t){let e=this.v,i=e.S,n=new Set;for(let s of i.wl){n.add(s.id);let a=Math.hypot(s.x2-s.x1,s.y2-s.y1),o=Math.atan2(s.y2-s.y1,s.x2-s.x1),l=s.T-s.left,c=Math.min(1,l/4,s.left/7),h=5;for(let f=0;f<h;f++){let u=(f+.5)/h,p=Math.sin(f*2.7+s.id)*.12;this.use(f&1?"wall":"rock",s.t,s.x1+(s.x2-s.x1)*u,(c-1)*1.7-p-.1,s.y1+(s.y2-s.y1)*u,o+ms/2+Math.sin(f*5+s.id)*.3,1.12+p)}}}units(t,e){let i=this.v,n=i.S,s=this.fx,a=s.mk,o=i.time;for(let l of i.ents.values()){let c=l.un;if(!l.on||!c||l.fade<.3||l.k===B.TOWER||l.k===B.CORE)continue;let h=l.sx,f=l.sy,u=l.gh||0,p=l.id,d=l.k===B.HERO?2.15:1.35,x=0,g=0;if(l.k===B.HERO&&!l.dead){let b=c.t===i.me;a.add(Le.foot,h,f,0,.72,.72,b||i.me<0&&!c.t?xe("#4aa0ff"):xe("#ff4b3c"),l.id===i.my?.85:.6),l.id===i.lock&&a.add(Le.ring,h,f,0,1,1,I.red,1)}else l.id===i.lock&&a.add(Le.ring,h,f,0,c.r+.35,c.r+.35,I.red,.9);if(l.dead)continue;let m=0,v=(b,_,M,w,y=1,S=1,C=0,A=0)=>s.sp.add(h,u+_,f,A,M,M,b,C,w[0],w[1],w[2],y,S,0,.7,C===1?.02:.5);for(let b of c.st){let _=Math.min(1,b.t/6);switch(b.k){case"shield":x+=b.v,g=Math.max(g,_);break;case"stun":for(let M=0;M<3;M++){let w=o*5+M*Qt/3;s.sp.add(h+Wt(w)*.42,u+d+.05+Ct(w*2)*.04,f+Ct(w)*.42,o*3,.17,.17,j.star,0,2,1.5,.5,_,1,0,1,.3)}break;case"slow":m=1;break;case"sil":v(j.ring,d+.2,.26,I.silver,_);break;case"blind":v(j.ink,d-.35,.4,I.ink,_,0);break;case"netted":this.use("net",2,h,.5+u,f,p,1.05,ms/2*0);break;case"trapped":this.use("trapshut",2,h,.04,f,p,1.15);break;case"rooted":for(let M=0;M<3;M++)this.use("root",2,h+Wt(M*2.1+p)*.42,-.1,f+Ct(M*2.1+p)*.42,M*2.1+p+ms,.75);break;case"root":a.add(Le.ring,h,f,0,.8,.8,I.amber,.8*_);break;case"mossed":for(let M=0;M<3;M++){let w=o*.9+M*Qt/3;s.sp.add(h+Wt(w)*.75,u+.7+Ct(o*2+M)*.2,f+Ct(w)*.75,w,.15,.15,j.leaf,0,I.leaf[0],I.leaf[1],I.leaf[2],1,.05,0,.2,.1)}s.sp.add(h,.04,f,p,1,1,j.moss,1,I.moss[0],I.moss[1],I.moss[2],.8,0,0,.1,.01);break;case"hot":s.sp.add(h,u+1,f,0,1.7,1.7,j.glow,0,1.3,.8,.3,.4,1,0,.4,.3),this.every("h"+p,t,12,()=>{let M=Et()*Qt,w=H(1,3);s.put({x:h+Wt(M)*w,y:.1,z:f+Ct(M)*w,vy:1.4,f:j.ember,s:[.08,.02],c:I.amber,k:1.8,life:.6})});break;case"snuffed":s.sp.add(h,u+d+.35+Ct(o*4)*.06,f,.4+Ct(o*2)*.2,.26,.3,j.feather,0,.12,.1,.16,1,0,0,.1,.4),s.sp.add(h,u+d+.35,f,0,.45,.45,j.ring,0,1.4,1.5,1.7,.8,1,0,.5,.35);break;case"camo":case"inv":this.every("i"+p,t,10,()=>s.put({x:h+H(-.4,.4),y:H(.2,1.4),z:f+H(-.4,.4),vy:.6,f:j.wisp,s:[.3,.6],r:Et()*6,c:I.crow,a:.45,add:0,ero:1,life:.6}));break;case"hush":case"fadehit":v(j.swirl,.05,.9,I.silver,.35*_,1,1,o*3);break;case"openshut":v(j.rune,.06,.95,I.petal,.8*_,1,1,o);break;case"reach":s.sp.add(h,u+.06,f,-c.f,1,1,j.arc2,1,1.4,1.5,1.8,.8,1,0,.6,.03);break;case"ink":for(let M=0;M<Math.min(3,b.v||1);M++){let w=o*1.6+M*Qt/3;s.sp.add(h+Wt(w)*.5,u+d-.1,f+Ct(w)*.5,w,.15,.17,j.drop,0,.05,.05,.12,1,0,0,.9,.3)}break;case"blood":s.sp.add(h,.05,f,o*2,1,1,j.swirl,1,1.6,.2,.12,.8,1,0,.5,.02);break;case"bleed":this.every("d"+p,t,5,()=>this.drops(h,.9,f,I.blood,1,{k:.3,add:0}));break;case"burn":this.every("d"+p,t,16,()=>s.put({x:h+H(-.3,.3),y:u+H(.2,1.1),z:f+H(-.3,.3),vy:1.2,f:Et()<.5?j.flame:j.flame2,s:[.18,.3],c:I.fire,k:1.6,life:.35}));break;case"cinder":v(j.donut,.06,1.3+.1*Ct(o*6),I.fire,.4,1,1);break;case"still":v(j.bubble,.95,1.15,xe("#bfe8ff"),.9);break;case"dawn":v(j.shaft,1.3,1,Yt,.7);break;case"spite":v(j.claw,.06,.8,I.red,.8,1,1,o);break;case"ember":case"tide":if(l.k===B.HERO){let M=b.k==="ember"?I.fire:I.sea;s.sp.add(h,.05,f,o*(b.k==="ember"?.9:-.9),.98,.98,j.circle,1,M[0]*1.4,M[1]*1.4,M[2]*1.4,.5*_,1,0,.6,.015),this.every(b.k+p,t,3,()=>{let w=Et()*Qt;s.put({x:h+Wt(w)*.7,y:.1,z:f+Ct(w)*.7,vy:.9,f:b.k==="ember"?j.ember:j.bubble,s:[.09,.04],c:M,k:1.4,life:.8})})}break;case"mech":break;case"chill":v(j.donut,.05,.8,xe("#9fdcff"),.4*_,1,1);break}}if(m&&s.sp.add(h,.05,f,o,.85,.85,j.swirl,1,.35,.65,1.2,.6,1,0,.5,.02),x>0&&s.sp.add(h,u+.95,f,o*.5,1.22,1.22,j.bubble,0,.8,.95,1.2,.6*g,.9,0,.5,.75),c.rec>0){let b=1-c.rec/150;s.sp.add(h,.06,f,o*.8,1.5,1.5,j.circle,1,1.6,1.1,.4,.9,1,0,.8,.02),s.sp.add(h,.065,f,-o*1.3,1.1,1.1,j.rune,1,1.6,1.1,.4,.4+b*.6,1,0,.8,.025),s.sp.add(h,1.9,f,0,1,1.4+b,j.shaft,3,1.4,.95,.35,.3+.6*b,1,0,.7,.2),this.every("rc"+p,t,16+b*20,()=>{let _=Et()*Qt,M=H(.7,1.4);s.put({x:h+Wt(_)*M,y:.1,z:f+Ct(_)*M,vy:H(1,2.6),f:j.ember,s:[.07,.02],c:Yt,k:2,life:H(.5,1)})})}if(l.k===B.HERO&&c.dash?this.every("ds"+p,t,40,()=>{let b=sn[c.h];u<.5&&this.dust(h,f,1,{s:.9}),s.put({x:h-Wt(c.f)*.5,y:u+H(.3,1.5),z:f-Ct(c.f)*.5,vx:Math.cos(c.f)*.01,vz:Math.sin(c.f)*.01,f:j.spark,m:2,s:[.9,.5],h:.1,c:b.k===3?b.b:b.a,k:1.2,a:.8,life:.2})}):l.k===B.HERO&&l.spd>3&&this.every("st"+p,t,5,()=>this.dust(h-Wt(c.f)*.3,f-Ct(c.f)*.3,1,{s:.5,a:.25})),c.k===B.HERO&&c.h===4){let b=l.B.weapL;if(b){b.updateWorldMatrix(!0,!1);let _=_v.set(0,-.35,0).applyMatrix4(b.matrixWorld);s.sp.add(_.x,_.y,_.z,0,.75,.75,j.glow,0,1.7,1,.4,.75+.1*Ct(o*11),1,0,.8,.3)}a.add(Le.range,h,f,0,3.2,3.2,I.amber,.28)}c.k===B.PET&&c.n==="coil"&&(s.sp.add(h,1.08,f,o*3,.34,.34,j.star,0,.8,1.6,2,.8,1,0,1,.4),this.every("co"+p,t,8,()=>this.zap(h,1.05,f,h+H(-.5,.5),H(.4,1.4),f+H(-.5,.5),I.volt,.09,.02)),c.t===i.me&&a.add(Le.range,h,f,0,c.s.range,c.s.range,I.volt,.2)),c.k===B.MON&&c.n===Xt.EMBER&&this.every("em"+p,t,9,()=>s.put({x:h+H(-.5,.5),y:H(.7,1.3),z:f+H(-.5,.5),vy:.9,f:j.ember,s:[.1,.03],c:I.fire,k:1.9,life:.7})),c.k===B.MON&&c.n===Xt.BOSS&&this.every("em"+p,t,12,()=>s.put({x:h+H(-1.2,1.2),y:H(.3,2.4),z:f+H(-1.2,1.2),vy:.8,f:j.ember,s:[.12,.03],c:Yt,k:1.7,life:1}))}this.mechSuit(t)}mechSuit(t){let e=this.v;for(let i of e.ents.values()){if(i.k!==B.HERO||i.h!==6||!e.kit.has("heroes/mech"))continue;let n=i.un&&!i.dead&&i.un.st.some(o=>o.k==="mech"),s=this.mechs.get(i.id);if(!n){s&&s.o.visible&&(s.o.visible=!1,i.swap=0,i.o.visible=i.on);continue}if(!s){let o=e.kit.get("heroes/mech");s=e.figure2(o,i.t),s.body=new tn(s.f,Qr.mech),this.mechs.set(i.id,s)}s.o.visible=i.on,i.o.visible=!1,s.o.position.copy(i.o.position),s.o.rotation.y=i.a,s.o.scale.setScalar($t[6]?1.15:1),s.u.uTeam.value.set(i.team),s.u.uFlash.value.copy(i.u.uFlash.value),s.u.uVis.value=i.u.uVis.value,s.u.uAmb.value.copy(i.u.uAmb.value);let a=i.body.act;if(a&&a!==s.src&&a.cl){s.src=a;let o=i.body.M.atk.indexOf(a.cl);if(o>=0&&s.body.M.atk){let l=s.body.M.atk[o%s.body.M.atk.length];s.body.play(l,{r:a.r*l.d*l.hit/(a.cl.d*a.cl.hit)})}}s.body.step(t,{mv:i.mv,spd:i.spd,scale:1.7})}}towers(t){let e=this.v,i=e.S,n=this.fx,s=n.mk,a=e.me>=0?i.u[e.me]:null,o=e.time;for(let l of e.ents.values()){if(l.k!==B.TOWER&&l.k!==B.CORE)continue;let c=l.un;if(c.dead&&!l.fall&&(l.fall=1,l.u.uGlow.value=.15),l.fall){l.fall=Math.min(1,l.fall+t*1.1);let m=l.k===B.CORE?3.4:4.4;l.u.uCut.value=m-(m-1)*Math.min(1,l.fall*l.fall*1.05),l.o.position.y=-.25*l.fall,l.on&&this.every("sm"+l.id,t,5,()=>n.put({x:l.x+H(-.6,.6),y:.9,z:l.y+H(-.6,.6),vy:H(.6,1.2),vx:.3,f:Et()<.5?j.smoke:j.smoke2,s:[.5,1.5],r:Et()*6,vr:.3,c:I.dark,a:.4,add:0,ero:.9,life:2.2,out:.6}));continue}let h=l.B;if(h.ring&&(h.ring.rotation.y+=t*.7),h.ring2&&(h.ring2.rotation.y-=t*.5),h.top&&(h.top.position.y=(l.topY??=h.top.position.y)+Ct(o*1.4+l.x)*.04),l.flash=Math.max(0,l.flash-t*7),l.u.uFlash.value.w=l.flash,e.light(l,l.x,l.y+1.8),!l.on)continue;let f=xe(l.team),u=l.k===B.CORE?2.6:3.75,p=e.me>=0&&c.t!==e.me;n.sp.add(l.x,u,l.y,0,1.2,1.2,j.glow,0,f[0]*1.2,f[1]*1.2,f[2]*1.2,.55+.08*Ct(o*3),1,0,.5,.6);let d=c.tgt&&this.E(c.tgt),x=e.range||7.2;if(p&&a&&!a.dead){let m=Math.hypot(a.x-c.x,a.y-c.y);m<x+3&&s.add(Le.range,l.x,l.y,0,x,x,c.tgt===e.my?I.red:I.amber,(c.tgt===e.my?1:.65)*Math.min(1,(x+3-m)/1.5))}d&&d.k===B.HERO&&d.on&&n.rope({x:l.x,y:u,z:l.y,x2:d.sx,y2:.9,z2:d.sy,w:.05,c:I.red,kind:1,life:1e-4,a:.7+.3*Ct(o*20)}),c.sh>0&&n.sp.add(l.x,.07,l.y,o*.25,2.15,2.15,j.circle,1,Yt[0],Yt[1],Yt[2],.5,1,0,.4,.02);let g=1-c.hp/c.mhp;g>.5&&this.every("br"+l.id,t,g*6,()=>n.put({x:l.x+H(-.7,.7),y:H(.8,2.8),z:l.y+.6,vy:1,f:Et()<.5?j.flame:j.smoke,s:[.3,.6],c:Et()<.5?I.fire:I.dark,add:Et()<.5?.8:0,life:.7,ero:.6}))}}aim(){let t=this.v,e=t.aim;if(!e||t.me<0)return;let i=this.E(t.my);if(!i||i.dead)return;let n=this.fx.mk,s=i.sx,a=i.sy,o=e.off?I.red:xe("#7fd0ff"),l=e.range||0;l&&l<30&&e.cast!=="self"&&n.add(Le.range,s,a,0,l,l,o,.55);let c=e.ind||["self",1],h=Math.atan2(e.dy,e.dx),f=Math.min(l||3,22);if(c[0]==="line"){let u=e.cast==="point"?Math.max(.6,e.l):f;n.add(Le.line,s+e.dx*u/2,a+e.dy*u/2,h,u/2,Math.max(.3,c[1]),o,1),e.cast==="point"&&n.add(Le.ring,s+e.dx*u,a+e.dy*u,0,c[1],c[1],o,1)}else c[0]==="circle"?n.add(Le.disc,s+e.dx*e.l,a+e.dy*e.l,0,c[1],c[1],o,1):c[0]==="cone"?n.add(Le.cone,s,a,h,l,l,o,1,-1,c[1]):c[0]==="wall"?n.add(Le.line,s+e.dx*e.l+e.dy*0,a+e.dy*e.l,h+ms/2,c[1],.5,o,1):c[0]==="self"&&n.add(Le.disc,s,a,0,c[1],c[1],o,.9);if(e.tg){let u=this.E(e.tg);u&&n.add(Le.ring,u.sx,u.sy,0,1.05,1.05,I.red,1)}}},_v=new Fc;var Bc=N,Un=Math.PI,Fu=Un*2,Bu=1.15,Ou=["#2f7dff","#ff3a2c"],z0={[Xt.TIDE]:"tide",[Xt.EMBER]:"ember",[Xt.PACK]:"pack",[Xt.LURK]:"lurk",[Xt.BOSS]:"boss"},bv={tide:{heavy:1.6,stride:.9},ember:{heavy:1.5,stride:1},pack:{heavy:.8,stride:1,wag:2},lurk:{heavy:1.2,stride:.9},boss:{heavy:3,stride:1.8},bear:{heavy:1.5,stride:1.2},little:{heavy:1.2,stride:.6},greg:{heavy:.8,stride:.8,wag:9}},Mv={tide:1.3,ember:1.2,pack:1.1,lurk:1.15,boss:1.15},wv=r=>(r%=Fu,r>Un?r-Fu:r<-Un?r+Fu:r),zc=(r,t,e)=>r+(t-r)*e,Hc=class{constructor(t,e,i){this.R=t,this.A=e,this.q=i,this.kit=new Map,this.cam=new pi(36,2,1,160),this.cx=0,this.cz=0,this.snd=()=>{},this.num=()=>{},this.time=0}async figs(t){let e=this.kit.get(t);if(e)return e;let i=this.q.tex,n=this.q.low?"_l":"",[s,a,o,l]=await Promise.all([this.A.bin(t+n+".bin"),this.A.tex(t+"_c"+i+".webp",!0),this.A.tex(t+"_n"+i+".webp"),this.A.tex(t+"_r"+i+".webp")]);if(e=this.kit.get(t))return e;let c=Gs(s);return e={d:c,g:Jr(c),t:{c:a,n:o,r:l},name:t},this.kit.set(t,e),e}async bits(){let t=this.kit.get("bits");if(t)return t;let e=this.q.tex,[i,n,s,a]=await Promise.all([this.A.bin("bits.bin"),this.A.tex("bits_c"+e+".webp",!0),this.A.tex("bits_n"+e+".webp"),this.A.tex("bits_r"+e+".webp")]),o=Gs(i);return t={d:o,p:R0(o),t:{c:n,n:s,r:a}},this.kit.set("bits",t),t}async load(t,e){this.map=t,this.M=Zs(t);let i=en[t],n=i.key,s=["creeps/melee","creeps/ranged","creeps/siege","creeps/super","beasts/tide","beasts/ember","beasts/pack","beasts/lurk","beasts/boss",`maps/${n}_tower`,`maps/${n}_core`];for(let f of e){let u=$t[f].key;s.push("heroes/"+u),u==="emman"&&s.push("beasts/bear"),u==="bourbon"&&s.push("beasts/little"),u==="william"&&(s.push("beasts/greg","beasts/coil"),this.A.has("heroes/mech.bin")&&s.push("heroes/mech"))}let[a,o,l,c,h]=await Promise.all([Dc.load(t,this.R,this.A,{high:this.q.high,shadow:this.q.shadow,tile:this.q.tex,dens:this.q.dens}),this.bits(),this.A.tex("fx"+this.q.tex+".webp",!1,"clamp"),this.A.pix(`maps/${n}_b.webp`,416,184),this.A.pix(`maps/${n}_l.webp`,208,92),...s.map(f=>this.figs(f))]);return this.w=a,this.U=a.U,this.bit=o,this.lit=c,this.amb=h,this.scene=a.scene,this.fx=new Nc({fx:l},this.U,this.q),this.scene.add(this.fx.group),this.blob=this.blobs(),this.scene.add(this.blob.mesh),this.fowN=[104,46],this.fowD=new Uint8Array(4784*4).fill(255),this.fowT=new Float32Array(4784).fill(1),this.fow=new Oi(this.fowD,104,46),this.fow.minFilter=this.fow.magFilter=ke,this.fow.needsUpdate=!0,this.U.uFow.value=this.fow,this.U.uFowK.value=.55,this.vfx=new Oc(this),this}blobs(){let e=new Zi(1,1).rotateX(-Un/2),i=new Me({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:"varying vec2 v; varying float a; void main(){ v=uv*2.-1.; a=instanceMatrix[1][1]; mat4 m=instanceMatrix; m[1][1]=1.; gl_Position=projectionMatrix*viewMatrix*m*vec4(position,1.); }",fragmentShader:"varying vec2 v; varying float a; void main(){ float r=dot(v,v); if(r>1.) discard; gl_FragColor=vec4(.01,.008,.02,a*(1.-r)*(1.-r)); }"}),n=new Ta(e,i,64);return n.frustumCulled=!1,n.renderOrder=11,n.count=0,{mesh:n,n:0,m:new oe,add(s,a,o,l,c){this.n>=64||(this.m.makeScale(l*2,c,l*2).setPosition(s,a,o),n.setMatrixAt(this.n++,this.m))},flush(){n.count=this.n,n.instanceMatrix.needsUpdate=!0,this.n=0}}}start(t,e){var n;for(let s of((n=this.ents)==null?void 0:n.values())||[])this.scene.remove(s.o);for(let s of this.pool?[...this.pool.values()].flat():[])this.scene.remove(s.o);this.S=t,this.me=e,this.my=e<0?0:t.u[e].id,this.lock=0,this.aim=null,this.ents=new Map,this.gone=[],this.pool=new Map,this.pr=new Map,this.fx.clear(),this.vfx.reset(),this.fowT.fill(0),this.first=1,this.win=0,this.stop=0;let i=t.u[e<0?0:e];this.cx=i.x,this.cz=i.y,this.tick(t)}team(t){return this.me<0?Ou[t]??"#c9b48a":t===2||t==null?"#c9b48a":t===(this.mt??this.me)?Ou[0]:Ou[1]}sees(t){return this.me<0||t.t===this.me||(t.vis&1<<this.me)!==0||t.k===B.TOWER||t.k===B.CORE}key(t){return t.k===B.HERO?"heroes/"+$t[t.h].key:t.k===B.CREEP?"creeps/"+rd[t.n].replace("boss","super"):t.k===B.TOWER?`maps/${en[this.map].key}_tower`:t.k===B.CORE?`maps/${en[this.map].key}_core`:t.k===B.MON?"beasts/"+z0[t.n]:"beasts/"+t.n}spawn(t){var n,s;let e=t.k===B.CREEP&&t.n===4?"beasts/boss":this.key(t),i=(n=this.pool.get(e))==null?void 0:n.pop();if(!i){let a=this.kit.get(e),o=ur(a.t,{team:this.team(t.t),U:this.U,rim:.32}),l=Ka(a.d,o,a.g),c=a.d.meta.rig,h=e.split("/")[1],f=en[this.map].rim;o.userData.u.uRim.value.set(f[0],f[1],f[2],.34);let u=null;c==="quad"?u=new Lc(l,bv[h]):c==="cart"?u=new Ic(l):c!=="still"&&(u=new tn(l,t.k===B.HERO?Vs[t.h]:Qr[h])),i={o:l.mesh,f:l,mat:o,u:o.userData.u,body:u,rig:c,name:e,q:h,B:l.B},t.k===B.HERO&&this.arm(i,a,t.h),this.scene.add(i.o)}return i.id=t.id,i.k=t.k,i.n=t.n,i.h=t.h,i.t=t.t,i.team=this.team(t.t),i.u.uTeam.value.set(i.team),i.u.uGone.value=0,i.u.uCut.value=99,i.u.uFlash.value.w=0,i.u.uTint.value.w=0,i.u.uFade.value=1,i.scale=t.k===B.HERO?Bu:t.k===B.MON?Mv[z0[t.n]]:t.k===B.CREEP?[.84,.82,1.15,1.12,1][t.n]:t.k===B.PET&&{bear:1.15,little:.9,coil:1,greg:.95}[t.n]||1,i.x=i.px=t.x,i.y=i.py=t.y,i.a=Un/2-t.f,i.h0=i.h1=0,i.fade=this.sees(t)?1:0,i.dead=0,i.age=0,i.spd=0,i.mv=0,i.idle=Math.random()*4,i.tr=null,i.mode="",i.flash=0,i.sq=0,i.hold=0,i.up=0,i.ox=i.oy=0,i.body&&(i.body.dead=0,i.body.a=null,i.body.act=null,i.body.flinch=0,(s=i.body.sp)==null||s.reset()),i.o.visible=!0,i.o.castShadow=this.q.shadow>0,i.o.rotation.set(0,i.a,0),this.ents.set(t.id,i),i}figure2(t,e){let i=ur(t.t,{team:this.team(e),U:this.U,rim:.32}),n=Ka(t.d,i,t.g);return this.scene.add(n.mesh),n.mesh.castShadow=this.q.shadow>0,{o:n.mesh,f:n,u:i.userData.u,B:n.B}}arm(t,e,i){t.arms=[];for(let n of["weapR","weapL"])if(t.B[n]){let s=Ru(e.d,e.g,n);s&&t.arms.push({b:t.B[n],t:new Bc(...s)})}if(!t.arms.length)for(let n of["handR","handL"]){let s=Ru(e.d,e.g,n);s&&t.arms.push({b:t.B[n],t:new Bc(...s).multiplyScalar(1)})}}release(t){t.o.visible=!1,t.tr=null;let e=this.pool.get(t.name);e||this.pool.set(t.name,e=[]),e.push(t)}tick(t,e=t.ev){var s,a;this.S=t;let i=new Set;for(let o of t.u){if(o.k===B.HERO&&o.dead&&!this.ents.has(o.id))continue;i.add(o.id);let l=this.ents.get(o.id);l&&(l.k!==o.k||l.n!==o.n&&o.k!==B.HERO)&&(this.release(l),this.ents.delete(o.id),l=null),l||(l=this.spawn(o),this.first||this.born(l,o));let c=o.x,h=o.y,f=Math.hypot(c-l.x,h-l.y);l.px=f>2.6?c:l.x,l.py=f>2.6?h:l.y,f>2.6&&((a=(s=l.body)==null?void 0:s.sp)==null||a.reset()),l.x=c,l.y=h,l.h0=l.h1,l.h1=this.height(o),l.un=o,l.spd=zc(l.spd,f>2.6?0:f*30,.35)}for(let[o,l]of this.ents)i.has(o)||(this.ents.delete(o),l.un=null,l.dead||this.kill(l),this.gone.push(l));let n=this.pr;for(let o of t.pr){let l=n.get(o.id);!l||l.n.h!==o.h?(l={px:o.x,py:o.y,x:o.x,y:o.y,n:o,new:1},n.set(o.id,l)):(l.px=l.x,l.py=l.y,l.x=o.x,l.y=o.y,l.n=o),l.tick=t.tick}for(let[o,l]of n)l.tick!==t.tick&&(n.delete(o),this.vfx.shotEnd(l));for(let o of e)this.vfx.on(o);(t.tick%6===0||this.first)&&this.seeFow(t),t.over&&!this.win&&(this.win=1),this.first=0}shift(t,e){let i=new Map(t.u.map(n=>[n.id,n]));for(let n of e.u){let s=i.get(n.id),a=this.ents.get(n.id);if(!s||!a)continue;let o=n.x-s.x,l=n.y-s.y,c=Math.hypot(o,l);if(!(c<.002)){if(c>3.5){a.x=a.px=n.x,a.y=a.py=n.y,a.ox=a.oy=0;continue}a.x+=o,a.px+=o,a.y+=l,a.py+=l,a.ox=(a.ox||0)-o,a.oy=(a.oy||0)-l}}}height(t){if(t.dash&&t.dash.hop){let e=1-t.dash.t/t.dash.T;return t.dash.hop*Math.sin(Un*Math.min(1,e))**(t.dash.hop>3?.8:1)}for(let e of t.st)if(e.k==="air")return 1.5*Math.sin(Un*(1-e.t/e.T))*Math.min(1,e.T/15);return 0}born(t,e){(e.k===B.CREEP||e.k===B.MON||e.k===B.PET)&&(t.up=1,e.k===B.PET&&e.n!=="greg"&&this.vfx.rise(e))}kill(t){t.dead=.001,t.deadT=t.k===B.HERO?2.6:t.k===B.MON&&t.n===Xt.BOSS?2.4:t.k===B.PET?.6:1.25,t.tr=null,t.body instanceof tn?t.body.play(Ws.DEATH,{hold:!0,solid:!0,r:t.k===B.HERO?1:1.5}):t.body&&(t.body.dead=.001)}state(t,e,i){let n=t.body;if(!(n instanceof tn)||t.dead)return;let s=e.m||{},a="";e.dash&&e.dash.hop<3&&e.dash.h!=="reeled"&&e.dash.h!=="glide"&&e.dash.h!=="recoil"?a="DASH":s.air||e.dash&&e.dash.h==="reeled"?a="AIR":s.stun?a="STUN":e.rec>0?a="RECALL":this.S.over&&e.k===B.HERO&&this.S.win===e.t&&(a="WIN");for(let o of e.st)o.k==="air"&&(a="AIR");a!==t.mode&&(a?n.play(Ws[a],{loop:a==="STUN"||a==="RECALL"||a==="WIN",hold:!0,solid:!0}):n.act&&Object.values(Ws).includes(n.act.cl)&&n.stop(),t.mode=a),t.idle=!a&&!n.act&&t.mv<.1?t.idle+i:0,t.idle>7&&(n.play(Ws.STUDY),t.idle=-5)}cam3(t){let e=this.S,i=this.me,n=this.cam,s=this.cx,a=this.cz,o=i>=0?this.ents.get(e.u[i].id):null;if(this.look)s=this.look[0],a=this.look[1];else if(o&&o.un&&!e.u[i].dead){let m=this.lead||[0,0];s=o.sx+m[0],a=o.sy+m[1]}else e.u[i<0?0:i].dead&&!this.over&&(s=this.cx,a=this.cz);let l=1-Math.exp(-t*(this.look?5:11));this.cx+=(s-this.cx)*l,this.cz+=(a-this.cz)*l;let c=Math.max(-43,Math.min(43,this.cx)),h=Math.max(-15,Math.min(15.5,this.cz)),f=this.zoom??1,u=(this.pitch??50)*Un/180,p=(this.dist??20.5)*f,d=this.fx.shake*this.fx.shake*.35,x=this.time*43;n.position.set(c+Math.sin(x*1.3)*d+this.fx.shx*d,p*Math.sin(u)+Math.sin(x*1.7)*d*.6,h+.6+p*Math.cos(u)+Math.sin(x)*d),n.lookAt(c+Math.sin(x*1.3)*d*.6,.6,h+.6),n.updateMatrixWorld(),this.fxz=[c,h];let g=Math.tan(n.fov*Un/360)*n.aspect*p;this.cull=[c,h,g+3,12*f]}light(t,e,i){let n=Math.max(0,Math.min(415,(e+52)/104*416|0)),s=Math.max(0,Math.min(183,(i+23)/46*184|0)),a=this.lit[(s*416+n)*4+1]/255,o=(Math.max(0,Math.min(91,s>>1))*208+(n>>1))*4,l=this.amb,c=this.U.uIk.value,h=d=>{let x=l[o+d]/255;return Math.max(.25,Math.min(1.7,x*x*c*1.25+.18))},f=t.u,u=t.ls?.15:1;t.ls=1,f.uVis.value+=(a-f.uVis.value)*u;let p=f.uAmb.value;p.x+=(h(0)-p.x)*u,p.y+=(h(1)-p.y)*u,p.z+=(h(2)-p.z)*u}frame(t,e){var u,p;let i=this.S,n=this.fx,s=this.U,a=this.stop>0?.12:1;this.stop=Math.max(0,this.stop-t),this.time+=t,s.uTime.value=this.time;let o=this.me>=0?i.u[this.me]:null;for(let d of this.ents.values())if(d.sx=zc(d.px,d.x,e),d.sy=zc(d.py,d.y,e),d.ox||d.oy){let x=Math.exp(-t*11);d.sx+=d.ox*=x,d.sy+=d.oy*=x,Math.abs(d.ox)+Math.abs(d.oy)<.004&&(d.ox=d.oy=0)}this.cam3(t);let[l,c,h,f]=this.cull;for(let d of this.ents.values()){let x=d.un,g=this.sees(x)&&!(x.away>0&&!d.ov);d.age+=t;{let C=t*(x.k===B.HERO?5:8);d.fade=g?Math.min(1,d.fade+C):Math.max(0,d.fade-C)}let m=d.sx,v=d.sy;d.ov&&(m=d.ov[0],v=d.ov[1]);let b=d.fade>.01&&Math.abs(m-l)<h&&v-c>-f-5&&v-c<f;if(d.on=b,d.o.visible=b,!b)continue;x.k===B.HERO&&x.dead?d.dead||this.kill(d):d.dead&&x.k===B.HERO&&!x.dead&&(d.dead=0,d.u.uGone.value=0,d.body.stop(.01),d.fade=1,d.o.castShadow=this.q.shadow>0);let _=zc(d.h0,d.h1,e),M=0;d.up>0&&(d.up=Math.max(0,d.up-t*2.6));let w=wv((d.ov?Un/2-d.ov[2]:Un/2-x.f)-d.a);x.k!==B.TOWER&&x.k!==B.CORE?d.a+=w*Math.min(1,t*(x.k===B.HERO?20:12)):d.a=0;let y=d.ov||d.spd>.6&&!(x.m&&(x.m.stun||x.m.root))?1:0;d.mv=y,d.gh=_;let S=d.scale*(((u=this.big)==null?void 0:u.call(this,d,x))??1)*(d.up>0?1-d.up*d.up*.6:1);if(d.o.position.set(m,M+_,v),d.o.rotation.y=d.a,d.o.scale.set(S,S,S),d.dead&&(d.dead+=t,d.dead>d.deadT*.5&&(d.u.uGone.value=Math.min(1,(d.dead-d.deadT*.5)/(d.deadT*.5))),d.o.castShadow=d.u.uGone.value<.5&&this.q.shadow>0,d.dead>d.deadT&&(d.o.visible=!1)),this.state(d,x,t),d.body){if(x.k===B.TOWER||x.k===B.CORE)continue;if(d.body.step(t*a*((p=x.m)!=null&&p.chill?.7:1),{mv:y,spd:d.ov?11:Math.max(2,d.spd),scale:S}),x.k===B.HERO&&y&&!d.ov&&!x.dash&&d.body.ph!=null){let C=Math.cos(d.body.ph)>0?1:0;C!==d.ft&&(d.ft=C,this.snd({k:"step",u:x.id,g:Math.abs(v)<5.6||this.map==="lanterndeep"?"stepS":"stepG",b:d.body.M.heavy>1.2?1.25:d.body.M.sneak?.5:1},m,v))}}this.look1(d,x,t,m,v,_,S)}this.gone=this.gone.filter(d=>{d.dead+=t;let x=d.dead/d.deadT;return d.u.uGone.value=Math.max(0,(x-.45)/.55),x>=1?(this.release(d),!1):(d.o.visible=d.fade>.01&&Math.abs(d.x-l)<h&&Math.abs(d.y-c)<f+4,d.body&&d.o.visible&&d.body.step(t,{}),d.flash=Math.max(0,d.flash-t*6),d.u.uFlash.value.w=d.flash,d.o.castShadow=x<.6&&this.q.shadow>0,!0)}),this.vfx.frame(t,e),this.blob.flush(),n.step(t*a,this.cam),this.w.aim(l+0,c-1.5),this.part(t),this.fowStep(t)}part(t){let e=this.U.uGP.value,i=0,n=(s,a)=>{let o=e[i++],l=Math.min(1,t*11),c=o.y>9||Math.hypot(o.x-s.sx,o.z-s.sy)>3;o.x=c?s.sx:o.x+(s.sx-o.x)*l,o.z=c?s.sy:o.z+(s.sy-o.z)*l,o.y=0,o.w=c?a*.3:o.w+(a-o.w)*Math.min(1,t*7)};for(let s of this.ents.values()){if(i>3)break;s.on&&s.k===B.HERO&&!s.dead&&n(s,1.05)}for(let s of this.ents.values()){if(i>3)break;s.on&&s.un.br&&s.k!==B.HERO&&!s.dead&&n(s,.9)}for(;i<4;i++)e[i].y=99}look1(t,e,i,n,s,a,o){let l=t.u;t.flash=Math.max(0,t.flash-i*7),l.uFlash.value.w=t.flash,this.light(t,n,s);let c=t.fade,h=0,f=e.m||{};f.inv||f.camo?h=.45:e.br&&(h=.62),c*=h||1,t.ff=t.ff==null?c:t.ff+(c-t.ff)*Math.min(1,i*10),l.uFade.value=t.ff,t.k!==B.TOWER&&t.k!==B.CORE&&!t.dead&&this.blob.add(n,.03,s,(t.k===B.HERO?.62:e.r*1.35)*(1+a*.12),(.5-Math.min(.3,a*.08))*t.ff)}seeFow(t){let[e,i]=this.fowN,n=this.fowT;if(this.me<0){n.fill(1);return}n.fill(0);for(let s of t.u){if(s.t!==this.me||s.dead||s.k===B.PET&&s.n==="greg")continue;let a=s.k===B.HERO?ad+.6:s.k===B.TOWER||s.k===B.CORE?10:8,o=s.x+52,l=s.y+23;for(let c=Math.max(0,l-a|0);c<=Math.min(i-1,l+a);c++)for(let h=Math.max(0,o-a|0);h<=Math.min(e-1,o+a);h++){let f=Math.hypot(h+.5-o,c+.5-l),u=f<a-1.6?1:f>a?0:(a-f)/1.6,p=c*e+h;u>n[p]&&(n[p]=u)}}}fowStep(t){if(this.fowA=(this.fowA||0)+t,this.fowA<.05)return;let e=Math.min(1,this.fowA*6),i=this.fowD,n=this.fowT;this.fowA=0;for(let s=0;s<n.length;s++){let a=i[s*4]+(n[s]*255-i[s*4])*e;i[s*4]=a}this.fow.needsUpdate=!0}spot(t,e,i,n={}){let s=this._v||(this._v=new Bc);return s.set(t,e,i).project(this.cam),n.x=s.x*.5+.5,n.y=.5-s.y*.5,n.z=s.z,n}ground(t,e){let i=new Bc(t*2-1,1-e*2,.5).unproject(this.cam).sub(this.cam.position),n=this.cam.position,s=-n.y/i.y;return[n.x+i.x*s,n.z+i.z*s]}size(t,e){this.cam.aspect=t/e,this.cam.fov=t/e<1.5?36*Math.min(1.5,1.5/(t/e))**.6:36,this.cam.updateProjectionMatrix()}dispose(){var t;for(let e of((t=this.w)==null?void 0:t.mats)||[])e.dispose()}};var H0=1400;var to=1024;function V0(r){let t=r(to,256),e=t.getContext("2d"),i={},n=40;e.clearRect(0,0,to,256),e.font=`700 ${n}px "Barlow Condensed", sans-serif`,e.textBaseline="alphabetic",e.lineJoin="round";let s=3,a=0,o=(h,f,u)=>{s+f+12>to&&(s=3,a+=50),u(s+5,a+38),i[h]=[s,a,f+10,50,f],s+=f+13};for(let h=33;h<127;h++){let f=String.fromCharCode(h),u=e.measureText(f).width;o(f,u,(p,d)=>{e.lineWidth=8,e.strokeStyle="#000",e.strokeText(f,p,d),e.fillStyle="#fff",e.fillText(f,p,d)})}o("coin",34,(h,f)=>{e.beginPath(),e.arc(h+17,f-14,16,0,7),e.fillStyle="#000",e.fill(),e.beginPath(),e.arc(h+17,f-14,13,0,7),e.fillStyle="#fff",e.fill(),e.beginPath(),e.arc(h+17,f-14,8.5,0,7),e.lineWidth=3,e.strokeStyle="#555",e.stroke()}),o("dot",30,(h,f)=>{let u=e.createRadialGradient(h+15,f-14,0,h+15,f-14,15);u.addColorStop(0,"#fff"),u.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=u,e.fillRect(h,f-29,30,30)});let l=e.getImageData(0,0,to,256),c=new Oi(new Uint8Array(l.data.buffer.slice(0)),to,256);return c.minFilter=Ei,c.magFilter=ke,c.generateMipmaps=!0,c.needsUpdate=!0,i[" "]=[0,0,0,0,10],{t:c,m:i}}var Ii=(r,t=1)=>{let e=parseInt(r.slice(1),16);return[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255,t]},Ie={me:Ii("#62d96b"),ally:Ii("#49a6ff"),foe:Ii("#ff4a3a"),mon:Ii("#f0b648"),phys:Ii("#ffe3b0"),mag:Ii("#7fe3ff"),true:Ii("#ffffff"),crit:Ii("#ffb21e"),hurt:Ii("#ff5648"),heal:Ii("#78f08a"),gold:Ii("#ffd35c"),text:Ii("#fff6e4"),dim:Ii("#cfc4b0")},Gc=class{constructor(t){this.m=t.m;let e=this.g=new Yn;e.setAttribute("position",new ne(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3)),e.setIndex([0,2,1,0,3,2]),this.d=new Float32Array(H0*16),this.b=new Is(this.d,16),this.b.setUsage(Os),["iR","iU","iC","iE"].forEach((n,s)=>e.setAttribute(n,new ii(this.b,4,s*4)));let i=new Me({uniforms:{t:{value:t.t},uS:{value:new Nt(800,400)}},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,premultipliedAlpha:!0,blending:Zn,blendSrc:fn,blendDst:ds,vertexShader:"attribute vec4 iR,iU,iC,iE; varying vec2 vU,vQ; varying vec4 vC,vE; varying vec2 vZ; uniform vec2 uS; varying float vM; void main(){ vQ=position.xy; vC=iC; vE=iE; vZ=iR.zw; vM=iU.w<0.?1.:0.; vU=vM>.5?iU.xy:mix(iU.xy,iU.zw,position.xy)/vec2(1024.,256.); if(vM>.5) vU=iU.xy; vec2 p=(iR.xy+position.xy*iR.zw)/uS*2.-1.; gl_Position=vec4(p.x,-p.y,0.,1.); }",fragmentShader:`uniform sampler2D t; varying vec2 vU,vQ; varying vec4 vC,vE; varying vec2 vZ; varying float vM;
        void main(){ if(vM<.5){ vec4 k=texture2D(t,vU); float a=k.a*vC.a; gl_FragColor=vec4(k.rgb*vC.rgb*a,a); return; }
          // a bar: vE = part, lost part, shield part, how many marks; vU.x = frame px, vU.y = style
          vec2 p=vQ*vZ; float b=vU.x; vec2 q=min(p,vZ-p); if(q.x<b||q.y<b){ gl_FragColor=vec4(vec3(.02,.015,.02)*vC.a*.92,vC.a*.92); return; }
          vec2 z=vZ-2.*b; float x=(p.x-b)/z.x, y=(p.y-b)/z.y; vec3 c=vec3(.10,.085,.095); float tot=vE.x+vE.z, over=max(1.,tot); float hp=vE.x/over, sh=tot/over, lg=vE.y/over;
          if(x<hp){ c=vC.rgb*(y<.5?mix(1.28,1.02,y*2.):mix(.84,.66,(y-.5)*2.)); c+=vec3(1.,.95,.85)*.16*smoothstep(.30,.0,y); } else if(x<sh) c=vec3(.93,.95,1.)*(y<.5?1.:.78); else if(x<lg) c=vec3(1.,.93,.72);
          if(vE.w>1.&&x<sh){ float n=vE.w/over; float s=x*n; float w=n/z.x; float f=fract(s); float k=floor(s); float big=mod(k+1.,4.)<.5?1.:0.; if(f>1.-w*(big>.5?1.7:1.)&&s<vE.w*tot/over-.02&&(big>.5||y<.55)) c*=big>.5?.18:.45; }
          gl_FragColor=vec4(c*vC.a,vC.a); }`});this.mesh=new me(e,i),this.mesh.frustumCulled=!1,this.scene=new $i,this.scene.add(this.mesh),this.cam=new sr,this.n=0,this.nums=[],this.lag=new Map,this.s=1}size(t,e,i){this.w=t,this.h=e,this.s=i,this.mesh.material.uniforms.uS.value.set(t,e)}raw(t,e,i,n,s,a,o,l,c,h,f=0,u=0,p=0,d=0){if(this.n>=H0)return;let x=this.d,g=this.n++*16;x[g++]=t,x[g++]=e,x[g++]=i,x[g++]=n,x[g++]=s,x[g++]=a,x[g++]=o,x[g++]=l,x[g++]=c[0],x[g++]=c[1],x[g++]=c[2],x[g++]=c[3]*h,x[g++]=f,x[g++]=u,x[g++]=p,x[g]=d}bar(t,e,i,n,s,a,o,l,c,h=1,f=1){this.raw(t,e,i,n,f,0,0,-1,s,h,a,o,l,c)}width(t,e){var n;let i=0;for(let s of t)i+=((n=this.m[s])==null?void 0:n[4])??16;return i*e/40}text(t,e,i,n,s,a=1,o=.5){let l=n/40,c=e-this.width(t,n)*o;for(let h of t){let f=this.m[h];f&&(f[2]&&this.raw(c-5*l,i-27*l,f[2]*l,f[3]*l,f[0],f[1],f[0]+f[2],f[1]+f[3],s,a),c+=f[4]*l)}}pic(t,e,i,n,s,a=1){let o=this.m[t];this.raw(e-n/2,i-n/2,n,n,o[0]+5,o[1]+6,o[0]+o[2]-5,o[1]+6+o[4],s,a)}pop(t){this.nums.length>60&&this.nums.shift(),this.nums.push({t:0,a:1,...t})}num(t,e,i){let n=t.my,s=e.by===n,a=e.u===n;if(e.k==="gold"){e.l&&this.pop({x:e.x,y:1.5,z:e.y,s:"+"+Math.round(e.v),c:Ie.gold,z0:14,life:1,up:1.2,coin:1});return}if(e.k==="heal"){i&&i.k===B.HERO&&(e.u===n||t.me<0)&&this.pop({x:i.sx,y:1.7,z:i.sy,s:"+"+Math.round(e.v),c:Ie.heal,z0:13,life:.8,up:1.4,dx:-.5});return}if(!(s||a||t.me<0)||e.v<1)return;let o=i&&(i.k===B.HERO||i.k===B.TOWER||i.k===B.CORE),l=e.u+":"+(e.d?"d":"")+e.ty;if(e.d){let u=this.nums.find(p=>p.key===l&&p.t<.5);if(u){u.v+=e.v,u.s=String(Math.round(u.v)),u.t=Math.min(u.t,.12);return}}let c=a?Ie.hurt:e.c?Ie.crit:e.ty===1?Ie.mag:e.ty===2?Ie.true:Ie.phys,h=e.c?23:e.d?12.5:o?16.5:13.5,f=e.c?0:(Math.random()-.5)*.9;this.pop({key:l,v:e.v,x:e.x+f*.5,y:o?2:1.3,z:e.y,s:String(Math.round(e.v))+(e.c?"!":""),c,z0:h,life:e.c?.95:.75,up:e.c?.9:1.5,dx:f*1.2,crit:e.c})}frame(t,e,i={}){var h,f,u,p,d,x;if(i.off){this.n=0;return}this.n=0;let n=t.S,s=this.s,a=this.w,o=this.h,l=t.my,c={};for(let g of t.ents.values()){let m=g.un;if(!m||!g.on||g.fade<.2||g.dead||m.dead)continue;let v=g.k===B.HERO,b=g.k===B.TOWER||g.k===B.CORE;if(g.k===B.PET&&g.n==="greg")continue;let _=v?2.18*Bu:b?g.k===B.CORE?4.1:5:g.k===B.MON?g.n===Xt.BOSS?3:1.7:g.k===B.PET?1.5:m.n>1?1.75:1.72,M=t.spot(g.sx,_+(g.gh||0),g.sy,c);if(M.z>1||M.x<-.1||M.x>1.1||M.y<-.12||M.y>1.1)continue;let w=M.x*a,y=M.y*o,S=Math.max(0,m.hp/m.mhp),C=this.lag.get(g.id);C||this.lag.set(g.id,C={v:S,w:0}),S>=C.v?(C.v=S,C.w=.25):(C.w-=e,C.w<0&&(C.v=Math.max(S,C.v-e*.9)));let A=m.sh>0&&b?m.sh/m.mhp:0;for(let L of m.st)L.k==="shield"&&(A+=L.v/m.mhp);let P=t.me<0?m.t===0:m.t===t.me,F=Math.min(1,g.ff??1);if(v){let L=76*s,z=8.6*s,Y=w-L/2+7*s,q=Math.max(16*s,y-14*s),O=g.id===l&&t.me>=0?Ie.me:P?Ie.ally:Ie.foe;this.bar(Y,q,L,z,O,S,C.v,A,m.mhp/250,F,Math.max(1,1.1*s));let J=m.mmp?m.mp/m.mmp:0;this.bar(Y,q+z-1,L,3.6*s,Ie.manaC||(Ie.manaC=Ii("#4f8dff")),J,0,0,0,F,Math.max(.8,.9*s)),this.bar(Y-15*s,q-1.5*s,15.5*s,14*s,G0,1,0,0,0,F,Math.max(1,s)),this.text(String(m.lv),Y-7.2*s,q+7.6*s,12.5*s,Ie.gold,F),this.text(g.id===l&&t.me>=0?i.me||"You":((h=i.names)==null?void 0:h[m.t])||$t[m.h].name,Y+L/2-7*s,q-5.5*s,10.5*s,g.id===l&&t.me>=0?Ie.text:Ie.dim,F*.95);let X=m.m||{},Z="",lt=0;for(let Dt of m.st){let K=Sv[Dt.k];K&&Dt.t>lt&&(lt=Dt.t,Z=K)}Z&&this.text(Z,w,q-18*s,11*s,Ie.crit,F);let ct=(f=i.say)==null?void 0:f[g.id];if(ct){let Dt=F*Math.min(1,ct.t*4,(2.6-ct.t)*8),K=this.width(ct.s,13*s)+18*s;this.bar(w-K/2,q-44*s,K,20*s,G0,1,0,0,0,Dt,Math.max(1,s)),this.text(ct.s,w,q-32*s,13*s,Ie.text,Dt)}m.rec>0&&this.bar(w-26*s,q-14*s,52*s,4.5*s,Ie.gold,1-m.rec/150,0,0,0,1,1)}else if(b){let L=84*s,z=8*s;this.bar(w-L/2,y-8*s,L,z,P?Ie.ally:Ie.foe,S,C.v,A,m.mhp/500,F,Math.max(1,s)),this.text(String(Math.ceil(m.hp+(m.sh||0))),w,y-11.5*s,10*s,Ie.text,.9)}else if(g.k===B.MON){let L=(g.n===Xt.BOSS?110:50)*s;(S<1||g.n===Xt.BOSS||g.n===Xt.TIDE)&&this.bar(w-L/2,y-6*s,L,(g.n===Xt.BOSS?7.5:5.4)*s,Ie.mon,S,C.v,A,g.n===Xt.BOSS?10:0,F,Math.max(1,s))}else{let L=(m.n>1?44:34)*s;this.bar(w-L/2,y-5*s,L,4.6*s,P?Ie.ally:Ie.foe,S,C.v,A,0,F,Math.max(.8,.9*s))}}if(this.lag.size>120)for(let g of this.lag.keys())t.ents.has(g)||this.lag.delete(g);this.nums=this.nums.filter(g=>{g.t+=e;let m=g.t/g.life;if(m>=1)return!1;let v=t.spot(g.x+(g.dx||0)*m,g.y+g.up*(1-(1-m)**2.4),g.z,c),b=g.t<.09?.6+g.t/.09*(g.crit?1:.65):g.t<.2?(g.crit?1.6:1.25)-(g.t-.09)/.11*(g.crit?.6:.25):1,_=m>.65?(1-m)/.35:1,M=g.z0*b*s,w=v.x*a,y=v.y*o;return g.coin&&this.pic("coin",w-this.width(g.s,M)/2-7*s,y-M*.1,12*s,Ie.gold,_),this.text(g.s,w,y,M,g.c,_),!0}),this.g.instanceCount=this.n,(p=(u=this.b).clearUpdateRanges)==null||p.call(u),(x=(d=this.b).addUpdateRange)==null||x.call(d,0,this.n*16),this.b.needsUpdate=!0}draw(t){if(!this.n)return;let e=t.autoClear;t.autoClear=!1,t.render(this.scene,this.cam),t.autoClear=e}reset(){this.nums=[],this.lag.clear()}},G0=Ii("#2a2320"),Sv={stun:"Stunned",air:"Airborne",root:"Rooted",sil:"Silenced",blind:"Blinded",netted:"Netted",still:"Still"};var zu={[Xt.TIDE]:"Tide",[Xt.EMBER]:"Ember"},Vc=class{constructor(t,e){this.app=t,this.o=e,this.me=e.me??0,this.net=e.net||null,this.online=!!e.net,this.set=t.set,this.fps=60,this.ping=0,this.acc=0,this.t=0,this.speed=1,this.paused=!1,this.bub={},this.endT=0,this.lowT=0,this.names=this.online?["You",e.net.rival||"Rival"]:["You",`${hr[e.level].name} bot`],this.S=ld({seed:e.seed,map:e.map,heroes:e.heroes}),this.M=Zs(e.map),this.bots=e.demo?[Za(e.level,e.seed+1),Za(e.level,e.seed+2)]:this.online?[]:this.me?[Za(e.level,e.seed+7),null]:[null,Za(e.level,e.seed+7)]}get u(){return this.S.u[this.me]}get e(){return this.S.u[1-this.me]}get over(){return this.net?this.net.over:!!this.S.over}xpNeed(t){return od(t)}touch(){return this.app.touch}saveSet(t,e){this.app.saveSet(t,e),(t.btn!=null||t.tips!=null)&&(this.hud.lw=0),t.cam!=null&&(this.view.zoom=t.cam)}snd(t,e){this.app.audio.play(t,e)}fullscreen(){this.app.full()}async load(){let{R:t,A:e,q:i,ui:n}=this.app;return this.view=new Hc(t,e,i),await this.view.load(this.o.map,this.o.heroes.map(s=>s.h)),this.view.zoom=this.set.cam,this.ov=new Gc(this.app.letters||(this.app.letters=V0((s,a)=>{let o=document.createElement("canvas");return o.width=s,o.height=a,o}))),this.hud=new wc(n,this),this.panels=new Zr(n,this),this.view.snd=(s,a,o)=>this.heard(s,a,o),this.view.num=(s,a)=>this.ov.num(this.view,s,a),t.toneMappingExposure=en[this.o.map].exposure,this.view.start(this.S,this.me),this.mapPic=this.photo(),this.size(),this.warm(),this}warm(){let{R:t}=this.app,e=this.view,i=new ti(64,32);e.frame(.016,1);for(let n of e.w.scene.children)n.userData.fc=n.frustumCulled,n.frustumCulled=!1;t.setRenderTarget(i),t.render(e.scene,e.cam),t.setRenderTarget(null);for(let n of e.w.scene.children)"fc"in n.userData&&(n.frustumCulled=n.userData.fc);i.dispose(),t.compile(e.scene,e.cam)}photo(){let{R:t}=this.app,e=520,i=230,n=new hs(-bn/2,bn/2,Mn/2,-Mn/2,1,80),s=new ti(e,i,{colorSpace:fi});n.position.set(0,50,0),n.up.set(0,0,-1),n.lookAt(0,0,0),n.updateMatrixWorld();let a=this.view,o=a.U,l=o.uFowK.value,c=[];o.uFowK.value=0;for(let g of a.ents.values())c.push(g.o),g.o.visible=!1;a.w.aim(0,0);let h=a.w.sun.castShadow;a.w.sun.castShadow=!1,t.setRenderTarget(s),t.render(a.scene,n);let f=new Uint8Array(e*i*4);t.readRenderTargetPixels(s,0,0,e,i,f),t.setRenderTarget(null),s.dispose(),a.w.sun.castShadow=h,o.uFowK.value=l;for(let g of c)g.visible=!0;let u=document.createElement("canvas");u.width=e,u.height=i;let p=u.getContext("2d"),d=p.createImageData(e,i),x=en[this.o.map].exposure*.72;for(let g=0;g<i;g++)for(let m=0;m<e;m++){let v=((i-1-g)*e+m)*4,b=(g*e+m)*4,_=this.walk(m/e,g/i),M=_?1:.42;for(let w=0;w<3;w++){let y=(f[v+w]/255)**1*x;d.data[b+w]=255*Math.min(1,y)**.8*M}d.data[b+3]=255}return p.putImageData(d,0,0),u}walk(t,e){let i=this.M.free,n=bn*2+1,s=Math.min(n-1,Math.round(t*(n-1))),a=Math.min(Mn*2,Math.round(e*Mn*2));return i[a*n+s]>-.15}size(){let{ui:t,R:e}=this.app,i=this.app.w,n=this.app.h;this.view.size(i,n);let s=e.domElement.height||n;this.ov.size(e.domElement.width||i,s,s/t.h*.93),this.hud.lw=0}open(t){this.hud.drop(),this.hud.hide=!0,this.panels.open(t),this.paused=!this.online&&!this.over&&t==="settings"}closed(){this.paused=!1,this.hud.hide=!1;let t=this.app.ui;t.z=[],t.g.setTransform(t.k,0,0,t.k,0,0),t.g.clearRect(0,0,t.w,t.h),this.hud.redo()}order(t){this.hud.q.push(t),this.app.ui.dirty=!0}peek(t,e,i){this.view.look=i?[t,e]:null}frame(t){this.t+=t;let e=this.over;e&&(this.endT+=t);let i=e&&this.endT<1.3?.35:1;if(!this.paused){this.acc+=Math.min(t,.25)*i;let n=0;if(this.net)this.net.pump(this,t),n=this.net.steps,this.net.steps&&(this.acc=this.net.frac),this.al=this.net.frac;else{for(;this.acc>=so&&n<6;)this.acc-=so,n++,this.once();n===6&&(this.acc=0),this.al=this.acc/so}}this.view.frame(this.paused?0:t*i,Math.min(1,this.al)),this.ov.frame(this.view,t,{names:this.names,me:"You",say:this.bub,off:this.done});for(let n in this.bub)(this.bub[n].t-=t)<=0&&delete this.bub[n];this.panels.name?this.panels.frame(t):this.hud.frame(t),e&&this.endT>3.1&&!this.done&&(this.done=1,this.panels.name&&this.panels.close(),this.app.ended(this)),this.app.audio.listen(this.view.cx,this.view.cz),this.music(t)}once(){let t=this.S,e=[0,1].map(i=>this.bots[i]?E0(t,t.u[i],this.bots[i]):this.hud.cmd());md(t,e),this.view.tick(t),this.tell(t.ev)}music(t){if(this.lowT-=t,this.lowT>0)return;this.lowT=.4;let e=this.S,i=this.u,n=this.e,s=.25,a=Math.hypot(i.x-n.x,i.y-n.y);!i.dead&&!n.dead&&a<11&&(s=.62),!i.dead&&!n.dead&&a<11&&Math.min(i.hp/i.mhp,n.hp/n.mhp)<.5&&(s=.9),e.u.filter(c=>c.k===B.CORE).some(c=>c.hp<c.mhp*.6)&&(s=1),i.dead&&(s=.12),this.app.audio.mood(s);let l=!i.dead&&i.hp<i.mhp*.25;this.app.audio.pulse(l)}heard(t,e,i){this.app.audio.event(t,e,i,this)}tell(t){let e=this.hud,i=this.S,n=this.me,s=i.u[n],a=i.u[1-n],o=$t[s.h].key,l=$t[a.h].key,c=Q.blue,h=Q.red,f=p=>p===s.id,u=$t[a.h].name;for(let p of t)switch(p.k){case"kill":{let d=i.u.find(x=>x.id===p.u);if(!d||d.k!==B.HERO)break;if(f(p.by))e.say(p.s>2?`${p.s} in a row`:`You took ${u} down`,{a:o,b:l,ac:c,bc:h,big:1,c:Q.gold,sub:p.v?`+${Math.round(p.v)} gold`:""}),this.snd("win1");else if(f(p.u)){let x=p.by===a.id;e.say(x?`${u} took you down`:"You fell",{a:x?l:null,b:x?o:null,ac:h,bc:c,big:1,c:h,tc:"#ffd0c4"}),e.by=x?`Beaten by ${u}. Spend your gold`:"Spend your gold while you wait"}else e.say(`${u} fell`,{c:Q.gold});break}case"first":e.say(f(p.u)?"First blow is yours":`First blow to ${u}`,{c:f(p.u)?Q.gold:h});break;case"tower":{let d=p.t===n;e.say(d?"Your tower has fallen":"Their tower has fallen",{big:1,c:d?h:Q.gold,tc:d?"#ffd0c4":null,sub:d?"Fall back and hold the next one":"Push on to the next one"}),(e.pings||=[]).push({t:e.time,x:p.x,y:p.y,c:d?h:Q.gold});break}case"bossup":e.say("The great beast has woken",{big:1,sub:"Whoever fells it gets it on their side"});break;case"bossdown":{let d=i.u.find(g=>g.id===p.u),x=d?d.t===n:p.u===s.id;e.say(x?"The great beast walks with you":"The great beast walks with them",{big:1,c:x?Q.gold:h,tc:x?null:"#ffd0c4"});break}case"buff":f(p.u)&&zu[p.v]?e.say(p.v===Xt.TIDE?"Tide: more mana, quicker skills":"Ember: your hits burn and slow",{c:p.v===Xt.TIDE?"#6fd0ff":"#ff9a5a"}):p.u===a.id&&zu[p.v]&&e.say(`${u} has ${zu[p.v]}`,{c:h});break;case"wave":(i.wave===1||i.tick<420)&&e.say("Creeps are on their way");break;case"level":f(p.u)&&p.v===4&&e.say("Your great skill is open");break;case"emote":this.bub[p.u]={s:Xa[p.v]||"",t:2.6};break;case"win":{let d=p.t===n;e.drop(),this.app.audio.mood(-1),this.snd(d?"victory":"defeat"),this.panels.name&&this.panels.close();break}case"halt":break}if(this.over&&!this.saidEnd){this.saidEnd=1;let p=i.u.find(x=>x.k===B.CORE&&x.t!==i.win);p&&(this.view.look=[p.x,p.y]),e.drop(),e.hide=!0;let d=this.app.ui;d.g.setTransform(d.k,0,0,d.k,0,0),d.g.clearRect(0,0,d.w,d.h)}}draw(){let{R:t,post:e}=this.app,i=this.view;e?e.render(i.scene,i.cam,en[this.o.map],this.ov,i):(t.render(i.scene,i.cam),this.ov.draw(t))}dispose(){var t,e;(e=(t=this.view)==null?void 0:t.end)==null||e.call(t),this.dead=1,this.app.audio.pulse(!1)}};var Wc=N,W0=Math.PI,Ev={crownfall:{key:"#ffdcae",k:2.7,at:[2.6,5,4.2],rim:"#ffd9a0",rk:2.6,rat:[-3.2,3.4,-3.6],sky:[.46,.5,.66],low:[.34,.25,.2],env:.8},lanterndeep:{key:"#ffc98a",k:2.2,at:[2.8,3.6,4],rim:"#7fc4ff",rk:3.4,rat:[-3.2,3.6,-3.4],sky:[.18,.28,.46],low:[.2,.13,.08],env:.75},rootwild:{key:"#fff0c4",k:2.4,at:[2.4,5.4,3.6],rim:"#c8ffb0",rk:2.2,rat:[-3.2,4.2,-3.4],sky:[.42,.56,.46],low:[.16,.18,.09],env:.75}},qc=class{constructor(t,e,i){this.R=t,this.A=e,this.q=i,this.S=new $i,this.cam=new pi(24,2,.1,40),this.kit=new Map,this.f=null,this.rot=.42,this.to=.42,this.x=0,this.tx=0,this.t=0,this.dolly=1,this.k=0,this.dim=0,this.tdim=0,this.bg=new me(new Zi(2,2),new Me({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:null},a:{value:new jt(1,1,0,0)},d:{value:0},f:{value:0},uL:{value:.75},bl:{value:0},lin:{value:0}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,.9999,1.); }",fragmentShader:`uniform sampler2D t; uniform vec4 a; uniform float d,f,uL,bl,lin; varying vec2 v; void main(){ vec2 u=(v-.5)*a.xy+.5+a.zw; u.y=1.-u.y; vec3 c=textureLod(t,u,bl).rgb; if(bl>.5){ c=c*.4+.15*(textureLod(t,u+vec2(.006,0.),bl).rgb+textureLod(t,u-vec2(.006,0.),bl).rgb+textureLod(t,u+vec2(0.,.01),bl).rgb+textureLod(t,u-vec2(0.,.01),bl).rgb); }
        float l=smoothstep(.62,.0,v.x)*uL; c*=1.-l*.82; c*=1.-.55*smoothstep(.45,.0,v.y); vec2 q=v-.5; c*=1.-dot(q,q)*.75; c*=1.-d; c*=f; gl_FragColor=lin>.5?vec4(pow(c,vec3(2.2)),0.):vec4(c,1.); }`})),this.bg.frustumCulled=!1,this.bg.renderOrder=-10,this.S.add(this.bg),this.key=new Ls("#fff",2.6),this.key.castShadow=!0,this.key.shadow.mapSize.set(i.high?2048:1024,i.high?2048:1024),this.key.shadow.bias=-8e-4,this.key.shadow.normalBias=.015,this.key.shadow.radius=3,Object.assign(this.key.shadow.camera,{left:-1.8,right:1.8,top:2.6,bottom:-1.2,near:.5,far:14}),this.rim=new Ls("#fff",2),this.S.add(this.key,this.key.target,this.rim,this.rim.target),this.key.target.position.set(0,.8,0),this.rim.target.position.set(0,1,0);let n=this.stand=new Pn,s=[[0,0],[.92,0],[.95,-.012],[.965,-.03],[.965,-.06],[.93,-.075],[.93,-.12],[1.05,-.135],[1.08,-.16],[1.08,-.24],[1.2,-.26],[1.2,-.6]].map(u=>new Nt(...u)),a=(u,p)=>new ka(s.slice(u,p),96);this.stone=new Rs({color:"#2c272c",roughness:.42,metalness:0}),this.goldM=new Rs({color:"#e0a74a",roughness:.24,metalness:1});for(let[u,p,d]of[[0,2,this.stone],[1,6,this.goldM],[5,7,this.stone],[6,9,this.stone],[8,10,this.stone],[9,12,this.stone]]){let x=new me(a(u,p),d);d.side=Ze,x.receiveShadow=!0,n.add(x)}let o=new me(new La(.7,.725,96).rotateX(-W0/2),this.goldM);o.position.y=.002,o.receiveShadow=!0,n.add(o),this.S.add(n);let l=70,c=new Float32Array(l*3),h=new Float32Array(l);for(let u=0;u<l;u++)c[u*3]=(Math.random()-.5)*6,c[u*3+1]=Math.random()*3,c[u*3+2]=(Math.random()-.5)*4,h[u]=Math.random();let f=new We;f.setAttribute("position",new ne(c,3)),f.setAttribute("s",new ne(h,1)),this.dust=new Aa(f,new Me({transparent:!0,depthWrite:!1,blending:Zn,blendSrc:fn,blendDst:fn,blendSrcAlpha:Sl,blendDstAlpha:fn,toneMapped:!1,uniforms:{t:{value:0},h:{value:600},c:{value:new Ft("#ffdca0")}},vertexShader:"attribute float s; uniform float t,h; varying float a; void main(){ vec3 p=position; p.y=mod(p.y+t*(.05+s*.06),3.); p.x+=sin(t*.3+s*40.)*.25; a=(.25+.75*sin(t*.7+s*70.)*.5+.5)*smoothstep(0.,.4,p.y)*smoothstep(3.,2.2,p.y); vec4 q=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=(.012+.02*s)*h/-q.z*2.; }",fragmentShader:"uniform vec3 c; varying float a; void main(){ vec2 q=gl_PointCoord*2.-1.; float r=1.-dot(q,q); if(r<0.) discard; gl_FragColor=vec4(c*r*r*a*.35,1.); }"})),this.dust.frustumCulled=!1,this.S.add(this.dust)}async place(t){var l,c,h;if(this.pl===t)return;this.pl=t;let e=Ev[t],i=await this.A.tex("ui/bg_"+t+".webp",!1,"clamp");if(this.pl!==t)return;this.bg.material.uniforms.t.value=i,this.bgA=(l=i.image)!=null&&l.width?i.image.width/i.image.height:16/9,this.key.color.set(e.key),this.key.intensity=e.k,this.key.position.set(...e.at),this.rim.color.set(e.rim),this.rim.intensity=e.rk,this.rim.position.set(...e.rat),this.frameBg();let n=new $i,s=new Me({side:ni,uniforms:{a:{value:new Wc(...e.sky)},b:{value:new Wc(...e.low)},k:{value:new Ft(e.key)},r:{value:new Ft(e.rim)},kd:{value:new Wc(...e.at).normalize()},rd:{value:new Wc(...e.rat).normalize()}},vertexShader:"varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 a,b,k,r,kd,rd; varying vec3 p; void main(){ vec3 d=normalize(p); vec3 c=mix(b,a,smoothstep(-.25,.6,d.y)); c+=k*5.*pow(max(0.,dot(d,kd)),40.)+r*6.*pow(max(0.,dot(d,rd)),50.); c+=vec3(.9)*smoothstep(.06,.0,abs(d.x-.75))*smoothstep(.1,.3,d.y)*smoothstep(.9,.6,d.y); gl_FragColor=vec4(c,1.); }"});n.add(new me(new nr(20,32,20),s));let a=new zs(this.R),o=this.R.toneMapping;this.R.toneMapping=Bi,(h=(c=this.S.environment)==null?void 0:c.dispose)==null||h.call(c),this.S.environment=a.fromScene(n,.02).texture,this.S.environmentIntensity=e.env,this.R.toneMapping=o,a.dispose(),s.dispose()}async fig(t){let e=this.kit.get(t);if(e)return e;let i="heroes/"+t,n=this.q.tex,s="",[a,o,l,c]=await Promise.all([this.A.bin(i+s+".bin"),this.A.tex(i+"_c"+n+".webp",!0),this.A.tex(i+"_n"+n+".webp"),this.A.tex(i+"_r"+n+".webp")]);if(e=this.kit.get(t))return e;let h=Gs(a);return e={d:h,t:{c:o,n:l,r:c},g:Jr(h)},this.kit.set(t,e),e}async show(t,e={}){this.want=t;let i=await this.fig($t[t].key);if(this.want!==t||this.h===t)return;let n=ur(i.t,{team:e.team||"#2f7dff",rim:.25}),s=Ka(i.d,n,i.g);this.f&&this.S.remove(this.f.mesh),this.f=s,this.h=t,this.body=new tn(s,Vs[t]),this.S.add(s.mesh),this.k=0,this.idle=1.5,this.R.compile(this.S,this.cam),this.hello=1}act(t){if(!this.body)return;let e=Vs[this.h];t==="win"?this.body.play(Ws.WIN,{solid:!0}):t<0?this.body.play(e.atk[this.an=((this.an||0)+1)%e.atk.length]):e.sk[t]&&this.body.play(Array.isArray(e.sk[t])?e.sk[t][0]:e.sk[t]),this.idle=0}pose(t,e=1,i=0){this.tx=t,this.near=e,this.ty=i}size(t,e){this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.dust.material.uniforms.h.value=this.R.domElement.height||e,this.frameBg()}frameBg(){let t=this.cam.aspect,e=this.bgA||16/9,i=this.bg.material.uniforms.a.value;t>e?i.set(1,e/t,0,0):i.set(t/e,1,0,0),i.x*=.97,i.y*=.97}frame(t){this.t+=t,this.dust.material.uniforms.t.value=this.t;let e=1-Math.exp(-t*7);this.x+=(this.tx-this.x)*e,this.dolly+=((this.near||1)-this.dolly)*e,this.y0=(this.y0||0)+((this.ty||0)-(this.y0||0))*e,this.dim+=(this.tdim-this.dim)*e,this.hold||(this.to+=(.42-this.to)*(1-Math.exp(-t*.35))*.6),this.rot+=(this.to-this.rot)*(1-Math.exp(-t*12));let i=this.bg.material.uniforms;i.f.value=Math.min(1,i.f.value+(i.t.value?t*2.2:0)),i.d.value=this.dim,i.bl.value=this.blur||0,i.a.value.z=Math.sin(this.t*.13)*.006-this.x*.01,i.uL.value=this.shade??.75;let n=6.4/this.dolly,s=Math.tan(this.cam.fov*W0/360)*n*this.cam.aspect;if(this.cam.position.set(-this.x*s,1.22+this.y0,n),this.cam.lookAt(-this.x*s,.94+this.y0,0),this.f){let a=this.f.mesh;this.k=Math.min(1,this.k+t*3);let o=1-(1-this.k)**3;a.rotation.y=this.rot+(1-o)*1.1,a.scale.setScalar(.86+.14*o),this.hello&&this.k>.55&&(this.hello=0,this.act(-1)),this.idle+=t,this.idle>9&&!this.body.act&&(this.idle=0,Math.random()<.6?this.act(-1):this.body.play(Ws.STUDY)),this.body.step(t,{}),this.stand.rotation.y=a.rotation.y}this.stand.visible=!!this.f&&!this.bare,this.f&&(this.f.mesh.visible=!this.bare),this.dust.visible=!this.bare}draw(t){this.bg.material.uniforms.lin.value=t?1:0,t?t.render(this.S,this.cam,null,null):this.R.render(this.S,this.cam)}};var Tv="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",Hu=(r,t,e={})=>new Me({vertexShader:Tv,fragmentShader:r,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,...e}),Xc=class{constructor(t,e={}){this.R=t,this.bloom=e.bloom!==!1,this.cam=new hs(-1,1,1,-1,0,1),this.S=new $i,this.q=new me(new Zi(2,2)),this.q.frustumCulled=!1,this.S.add(this.q),this.lv=[],this.down=Hu(`uniform sampler2D t; uniform vec2 p; uniform float th; varying vec2 v;
      vec3 s(vec2 o){ vec3 c=min(texture2D(t,v+o*p).rgb,vec3(24.)); if(th>0.){ float l=max(c.r,max(c.g,c.b)); float k=max(0.,l-th); k=k*k/(k+.6); c*=k/max(l,1e-4); } return c; }
      void main(){ vec3 a=s(vec2(0.))*4.+s(vec2(1.,1.))+s(vec2(-1.,1.))+s(vec2(1.,-1.))+s(vec2(-1.,-1.)); if(th>0.){ vec3 w=vec3(0.); float n=0.; vec2 o[5]; o[0]=vec2(0.);o[1]=vec2(1.,1.);o[2]=vec2(-1.,1.);o[3]=vec2(1.,-1.);o[4]=vec2(-1.,-1.); for(int i=0;i<5;i++){ vec3 c=s(o[i]); float k=(i==0?4.:1.)/(1.+max(c.r,max(c.g,c.b))); w+=c*k; n+=k; } gl_FragColor=vec4(w/n,1.); } else gl_FragColor=vec4(a/8.,1.); }`,{t:{value:null},p:{value:new Nt},th:{value:0}}),this.up=Hu("uniform sampler2D t; uniform vec2 p; uniform float k; varying vec2 v; void main(){ vec3 a=vec3(0.); a+=texture2D(t,v+vec2(-2.,0.)*p).rgb+texture2D(t,v+vec2(2.,0.)*p).rgb+texture2D(t,v+vec2(0.,2.)*p).rgb+texture2D(t,v+vec2(0.,-2.)*p).rgb; a+=2.*(texture2D(t,v+vec2(-1.,1.)*p).rgb+texture2D(t,v+vec2(1.,1.)*p).rgb+texture2D(t,v+vec2(1.,-1.)*p).rgb+texture2D(t,v+vec2(-1.,-1.)*p).rgb); gl_FragColor=vec4(a/12.*k,1.); }",{t:{value:null},p:{value:new Nt},k:{value:1}},{blending:Da,transparent:!0}),this.out=Hu(`uniform sampler2D t,b; uniform vec3 tint,lift; uniform float sat,bk,keep,vig,tm,seed; varying vec2 v;
      void main(){ vec4 s=texture2D(t,v); vec3 g=texture2D(b,v).rgb*bk; float a=mix(1.,clamp(s.a,0.,1.),keep); vec3 c=toneMapping(s.rgb+g); if(keep>0.) c=mix(clamp(s.rgb+toneMapping(g)*.8,0.,1.),c,a);
        float l=dot(c,vec3(.2126,.7152,.0722)); c=max(vec3(0.),mix(vec3(l),c,sat))*tint+lift*(1.-l); vec2 q=v-.5; c*=1.-dot(q,q)*vig; gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
        gl_FragColor.rgb+=(fract(52.9829189*fract(dot(gl_FragCoord.xy+seed,vec2(.06711056,.00583715))))-.5)/255.; }`,{t:{value:null},b:{value:null},tint:{value:new N(1,1,1)},lift:{value:new N},sat:{value:1},bk:{value:.5},keep:{value:0},vig:{value:.35},seed:{value:0},tm:{value:0}},{toneMapped:!0})}size(t,e){var s;if(this.w===t&&this.h===e)return;this.w=t,this.h=e,(s=this.rt)==null||s.dispose();for(let a of this.lv)a.dispose();if(this.lv=[],this.rt=new ti(t,e,{type:Ti,samples:4}),!this.bloom)return;let i=t,n=e;for(let a=0;a<6&&(i=Math.max(2,i>>1),n=Math.max(2,n>>1),!(n<6));a++)this.lv.push(new ti(i,n,{type:Ti,depthBuffer:!1,format:Gi}))}pass(t,e){this.q.material=t,this.R.setRenderTarget(e),this.R.render(this.S,this.cam)}render(t,e,i,n){let s=this.R,a=s.autoClear,o=s.domElement;this.size(o.width,o.height),s.setRenderTarget(this.rt),s.render(t,e);let l={...s.info.render},c=s.shadowMap.autoUpdate;s.shadowMap.autoUpdate=!1;let h=this.out.uniforms;if(this.bloom&&this.lv.length){let f=this.down.uniforms,u=this.up.uniforms,p=this.rt;this.lv.forEach((d,x)=>{f.t.value=p.texture,f.p.value.set(1/p.width,1/p.height),f.th.value=x?0:i?1.05:.95,this.pass(this.down,d),p=d}),s.autoClear=!1;for(let d=this.lv.length-1;d>0;d--)u.t.value=this.lv[d].texture,u.p.value.set(1/this.lv[d].width,1/this.lv[d].height),u.k.value=.9,this.pass(this.up,this.lv[d-1]);h.b.value=this.lv[0].texture,h.bk.value=.34,s.autoClear=a}else h.bk.value=0,h.b.value=this.rt.texture;h.t.value=this.rt.texture,h.keep.value=i?0:1,i?(h.tint.value.set(...i.tint),h.lift.value.set(...i.lift).multiplyScalar(.55),h.sat.value=i.sat,h.vig.value=.42):(h.tint.value.set(1,1,1),h.lift.value.set(0,0,0),h.sat.value=1.04,h.vig.value=0),h.seed.value=(h.seed.value+5.588)%97,this.pass(this.out,null),s.shadowMap.autoUpdate=c,this.last=l,n==null||n.draw(s)}dispose(){var t;(t=this.rt)==null||t.dispose();for(let e of this.lv)e.dispose()}};var q0={low:{name:"low",high:!1,low:!0,tex:"_m",shadow:0,parts:450,dens:.45,cap:75e4},mid:{name:"mid",high:!1,low:!0,tex:"_m",shadow:1024,parts:800,dens:.7,cap:125e4},high:{name:"high",high:!0,low:!1,tex:"",shadow:2048,parts:1500,dens:1,cap:28e5}},Gu={music:.55,sfx:.85,btn:1,cam:1,tips:!0,shake:!0,quick:!1,fps:!1,quality:"auto",auto:null,pick:{me:8,foe:-1,spell:6,map:0,level:1}},X0="parcadia",Yc=class{constructor(t){var n,s,a;Object.assign(this,{R:t.R,A:t.A,audio:t.audio,touch:t.touch,aa:t.aa,el:t.el||null,store:t.store||null,insets:t.insets||(()=>[0,0]),net:t.net||null}),this.set=structuredClone(Gu);try{let o=JSON.parse(((n=this.store)==null?void 0:n.getItem(X0))||"{}");Object.assign(this.set,o,{pick:{...Gu.pick,...o.pick}})}catch{}let e=this.set.pick;Qn.includes(e.me)||(e.me=Gu.pick.me),e.foe>=0&&!Qn.includes(e.foe)&&(e.foe=-1),!Bn[e.map]&&e.map!==-1&&(e.map=0),this.ui=new vc(t.cv),this.ui.tap=o=>this.audio.play(o.snd||"tap"),this.match=null,this.state="boot",this.w=640,this.h=360,this.scale=1,this.fps=60,this.slowN=0,this.fr=[],this.tier();let i=this.R;i.toneMapping=Na,i.shadowMap.type=rr,i.shadowMap.enabled=this.q.shadow>0,i.info.autoReset=!0,this.show=new qc(i,this.A,{...this.q,shadow:1024}),this.menu=new Rc(this),(a=(s=this.audio).vol)==null||a.call(s,this.set)}tier(){var n,s;let t=this.set,e=t.quality==="auto"?t.auto||(this.touch?"mid":"high"):t.quality;this.q={...q0[e]||q0.mid},this.scale=1,this.settled=0;let i=this.q.high||!this.aa;i&&(!this.post||this.post.bloom!==this.q.high)?((n=this.post)==null||n.dispose(),this.post=new Xc(this.R,{bloom:this.q.high})):i||((s=this.post)==null||s.dispose(),this.post=null)}saveSet(t,e){var i,n,s;if(Object.assign(this.set,t),(t.music!=null||t.sfx!=null)&&((n=(i=this.audio).vol)==null||n.call(i,this.set)),e!==1)try{(s=this.store)==null||s.setItem(X0,JSON.stringify(this.set))}catch{}this.ui.dirty=!0}size(t,e,i=1){var a,o,l,c;this.w=Math.max(200,t),this.h=Math.max(160,e),this.dpr=i;let n=this.ui;[n.sl,n.sr]=this.insets(),n.size(this.w,this.h,Math.min(i,2),this.touch),n.sl/=n.css,n.sr/=n.css;let s=Math.min(i,Math.sqrt(this.q.cap/(this.w*this.h)),2)*this.scale;this.R.setPixelRatio(1),this.R.setSize(Math.round(this.w*s),Math.round(this.h*s),!1),this.show.size(this.w,this.h),(o=(a=this.match)==null?void 0:a.size)==null||o.call(a),this.match&&!this.menu.name&&((c=(l=this.match.hud)==null?void 0:l.redo)==null||c.call(l))}resize(){this.size(this.w,this.h,this.dpr)}canFull(){let t=this.el;return!!(t&&(t.requestFullscreen||t.webkitRequestFullscreen))&&!this.standalone}async full(t){var n,s;let e=document,i=e.fullscreenElement||e.webkitFullscreenElement;try{i&&t!==!0?await(e.exitFullscreen||e.webkitExitFullscreen).call(e):i||(await(this.el.requestFullscreen||this.el.webkitRequestFullscreen).call(this.el,{navigationUI:"hide"}),await((s=(n=screen.orientation)==null?void 0:n.lock)==null?void 0:s.call(n,"landscape").catch(()=>{})))}catch{}}get friends(){return!0}maps(){return Bn.map(t=>t.n).filter(t=>this.A.has(`maps/${Bn[t].key}.bin`))}async play(t={}){var f,u;if(this.busy)return;this.busy=1,this.touch&&this.canFull()&&this.full(!0);let e=this.set.pick,i=this.last,n;if(t.online)n=t.online;else if(t.again&&i)n={...i,seed:Math.random()*1e9|0};else{let p=Qn.filter(g=>g!==e.me),d=e.foe>=0?e.foe:p[Math.random()*p.length|0],x=this.maps();n={map:x.includes(e.map)?e.map:x[Math.random()*x.length|0],me:0,heroes:[{h:e.me,spell:e.spell},{h:d,spell:$t[d].spell}],seed:Math.random()*1e9|0,level:e.level}}t.demo&&(n.demo=1),this.last=n,this.leaveMatch(!0),this.tier();let s=this.A,a=s.got,o=s.want,l=0;n.part=()=>(s.want>o?(s.got-a)/(s.want-o)*.85:.1)+l*.15,n.fail=null,this.state="load",this.menu.bar=0,this.menu.tip=null,this.menu.go("loading",n),(u=(f=this.audio).scene)==null||u.call(f,"load");let c=performance.now();for(let p=0;;p++)try{let d=new Vc(this,n);this.R.shadowMap.enabled=this.q.shadow>0,await d.load(),l=1,this.match=d;break}catch(d){if(console.error(d),p>1){n.fail="This could not load. Check your connection and try again.",this.busy=0,await new Promise(x=>setTimeout(x,2600)),this.menu.go("select",{online:0}),this.state="menu";return}n.fail="Trying again",await new Promise(x=>setTimeout(x,1200)),n.fail=null}if(n.net&&await n.net.begin(this.match)===!1){this.busy=0;let p=n.net.err;this.leaveMatch(),n.net.leave(),n.net.err=p||"Your friend left.",n.net.was="join",this.menu.go("online");return}let h=1500-(performance.now()-c);h>0&&!t.fast&&await new Promise(p=>setTimeout(p,h)),this.begin()}begin(){var e,i;let t=this.ui;this.busy=0,this.menu.name="",this.state="match",this.show.f&&(this.show.want=-1),this.size(this.w,this.h,this.dpr),t.z=[],t.press=null,t.g.setTransform(t.k,0,0,t.k,0,0),t.g.clearRect(0,0,t.w,t.h+40),this.match.hud.redo(),(i=(e=this.audio).scene)==null||i.call(e,"match",this.match.o.map),this.warmT=2.5,this.fr.length=0,this.R.toneMappingExposure=en[this.match.o.map].exposure}ended(t){var e,i;this.state="end",this.menu.go("end",t),(i=(e=this.audio).scene)==null||i.call(e,"end",t.S.win===t.me)}leaveMatch(t){var i,n,s,a;let e=this.match;e&&(this.match=null,e.dispose(),(n=(i=this.R.renderLists)==null?void 0:i.dispose)==null||n.call(i)),this.R.toneMappingExposure=1.05,t||(this.state="menu",(a=(s=this.audio).scene)==null||a.call(s,"menu"),this.R.shadowMap.enabled=!0)}quit(){var t;(t=this.net)==null||t.leave(),this.leaveMatch(),this.menu.go("home")}frame(t){var s,a;let e=this.ui;e.dt=Math.min(t,.05),e.now=performance.now();let i=Math.min(t,.1);(a=(s=this.audio).tick)==null||a.call(s,i);let n=this.match;if(n&&this.state!=="load"){if(n.fps=this.fps,n.frame(i),this.match!==n)return;this.menu.name&&this.menu.frame(i),n.draw(),this.state==="match"&&this.pace(t);return}this.show.frame(i),this.R.toneMappingExposure=1.05,this.state==="load"?(this.half=!this.half,this.half&&this.show.draw(this.post)):this.show.draw(this.post),this.menu.frame(i)}pace(t){if(t>.4)return;if(this.fr.push(t),this.warmT>0){this.warmT-=t,this.warmT<=0&&(this.fr.length=0),this.fr.length>40&&this.fr.shift();return}let e=0;for(let n of this.fr)e+=n;if(e<1.5)return;let i=e/this.fr.length;if(this.fps=1/i,this.fr.length=0,!(this.settled||this.set.quality!=="auto")){if(this.try){let n=this.try;if(this.try=0,i>n*.93&&i>.031&&i<.036){this.scale=this.was,this.settled=1,this.resize();return}}if(i>.0235){if(++this.slowN<2&&i<.04)return;this.slowN=0;let n=[1,.85,.72,.6],s=n.findIndex(a=>a<=this.scale+.01);if(s<n.length-1)this.was=this.scale,this.try=i,this.scale=n[s+1],this.resize(),this.warmT=.5;else{this.settled=1;let a={high:"mid",mid:"low"}[this.q.name];a&&this.saveSet({auto:a})}}else this.slowN=0}}down(t,e,i,n,s){var l,c,h;(c=(l=this.audio).unlock)==null||c.call(l);let a=this.match,o=this.ui;if(this.state==="match"&&a){a.panels.name?o.down(t,e,i):a.hud.down(t,e,i,n,s);return}n||(o.down(t,e,i),(h=o.press)!=null&&h.z.turn&&(this.px=e))}move(t,e,i,n){var o;let s=this.match,a=this.ui;if(this.state==="match"&&s){s.panels.name?a.move(t,e,i):s.hud.move(t,e,i,n);return}if(((o=a.press)==null?void 0:o.p)===t&&a.press.z.turn&&this.px!=null){this.menu.drag((e-this.px)/a.css),this.px=e;return}a.move(t,e,i)}up(t){this.px=null,this.show.hold=0;let e=this.match;if(this.state==="match"&&e){e.panels.name&&this.ui.up(t),e.hud.up(t);return}this.ui.up(t)}wheel(t,e,i){if(!this.ui.wheel(t,e,i)&&this.state==="match"&&this.match&&!this.match.panels.name){let n=Math.max(.85,Math.min(1.2,this.set.cam+Math.sign(i)*.03));this.match.saveSet({cam:n})}}key(t,e){var s,a,o,l;let i=this.match,n=this.menu;return e&&((a=(s=this.audio).unlock)==null||a.call(s)),this.state==="match"&&i?t==="Tab"?(e&&!i.panels.name?i.open("board"):!e&&i.panels.name==="board"&&i.panels.close(),!0):e&&t==="KeyP"?(i.panels.name==="shop"?i.panels.close():i.panels.name||i.open("shop"),!0):e&&t==="Escape"&&!i.hud.sk?(i.panels.name?i.panels.close():i.open("settings"),!0):i.panels.name?!1:(i.hud.key(t,e),/^(Space|Arrow|Tab)/.test(t)):e?n.panels.name?(t==="Escape"&&n.panels.close(),!0):(n.name==="online"&&(/^(Digit|Numpad)\d$/.test(t)?n.type(t.at(-1)):t==="Backspace"?n.type("<"):t==="Enter"&&((o=n.pad)==null?void 0:o.length)===5&&this.joinRoom(n.pad)),t==="Escape"&&(n.name==="select"||n.name==="heroes"||n.name==="how"||n.name==="online")&&(n.spells?(n.spells=0,this.ui.dirty=!0):((l=this.net)==null||l.leave(),n.go("home"))),n.name==="home"&&(t==="ArrowLeft"||t==="ArrowRight")&&n.turn(t==="ArrowLeft"?-1:1),!1):!1}away(t){var i,n;(n=(i=this.audio).away)==null||n.call(i,t);let e=this.match;t&&this.state==="match"&&e&&!e.online&&!e.S.over&&(e.hud.drop(),e.panels.name!=="settings"&&e.open("settings"))}async makeRoom(){var t,e;await((t=this.netReady)==null?void 0:t.call(this)),(e=this.net)==null||e.make(),this.ui.dirty=!0}async backIn(){var t,e;!this.store||!(()=>{try{return sessionStorage.getItem("parcadia.match")}catch{return 0}})()||(await((t=this.netReady)==null?void 0:t.call(this)),(e=this.net)!=null&&e.resume()&&this.menu.go("online"))}async joinRoom(t){var e,i;await((e=this.netReady)==null?void 0:e.call(this)),(i=this.net)==null||i.join(t),this.ui.dirty=!0}toRoom(){var e;let t=this.net;this.leaveMatch(),t!=null&&t.their?((e=t.again)==null||e.call(t),this.menu.go("select",{online:1})):this.menu.go("online")}async share(t){let e=`${location.origin}${location.pathname}?room=${t}`;try{navigator.share&&this.touch?await navigator.share({title:"Parcadia",text:`Play me in Parcadia. Room ${t}`,url:e}):await navigator.clipboard.writeText(e)}catch{}}};async function Y0(r){let t=new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"));return Av(await new Response(t).arrayBuffer())}function Av(r){let t=new DataView(r),e=t.getUint32(0,!0),i=t.getUint32(4,!0),n=new Uint8Array(i),s=new Uint8Array(r),a=8+e*16,o=a;for(let f=0;f<e;f++){let u=t.getUint32(8+f*16,!0),p=t.getUint32(12+f*16,!0),d=t.getUint32(16+f*16,!0),x=t.getUint32(20+f*16,!0),g=p/d;if(d===1)for(let m=0;m<x;m++){let v=0,b=o+m*(g/x);for(let _=m;_<g;_+=x)n[u+_]=v=v+s[b++]&255}else if(d===2){let m=new Uint16Array(n.buffer,u,g),v=o+g;for(let b=0;b<x;b++){let _=0,M=b*(g/x);for(let w=b;w<g;w+=x,M++)m[w]=_=_+(s[o+M]|s[v+M]<<8)&65535}}else{let m=new Uint32Array(n.buffer,u,g);for(let v=0;v<x;v++){let b=0,_=v*(g/x);for(let M=v;M<g;M+=x,_++)m[M]=b=b+(s[o+_]|s[o+g+_]<<8|s[o+2*g+_]<<16|s[o+3*g+_]<<24)>>>0}}o+=p}let l=o,c=[];for(let f=0;f<e;f++)c.push([t.getUint32(8+f*16,!0),t.getUint32(12+f*16,!0)]);c.sort((f,u)=>f[0]-u[0]);let h=0;for(let[f,u]of c)n.set(s.subarray(l,l+f-h),h),l+=f-h,h=f+u;return n.set(s.subarray(l,l+i-h),h),n.buffer}var eo=typeof Se>"u"?{}:Se,Rv=Object.keys(eo).length>0,$c=class{constructor(t="assets/"){this.base=t,this.c=new Map,this.got=0,this.want=0,this.on=null}has(t){return!Rv||t in eo||t+".z"in eo}url(t){let e=eo[t];return this.base+t+(e?"?v="+e[0]:"")}once(t,e){let i=this.c.get(t);return i||(i=e().catch(n=>{throw this.c.delete(t),n}),this.c.set(t,i)),i}async raw(t){var n,s;let e=((n=eo[t])==null?void 0:n[1])||1e5;this.want+=e;let i;for(let a=0;;a++)try{if(i=await fetch(this.url(t)),!i.ok)throw new Error(t+" "+i.status);i=await i.blob();break}catch(o){if(a>2)throw o;await new Promise(l=>setTimeout(l,500*2**a))}return this.got+=e,(s=this.on)==null||s.call(this,this.got/this.want),i}bin(t){return this.once("b"+t,async()=>Y0(await(await this.raw(t+".z")).arrayBuffer()))}tex(t,e,i){return this.once("t"+t+(e?1:0),async()=>{let n=await createImageBitmap(await this.raw(t),{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}),s=new wi(n);return s.flipY=!1,s.generateMipmaps=!0,s.minFilter=Ei,s.magFilter=ke,s.anisotropy=i?1:4,s.wrapS=s.wrapT=i?un:Wn,e&&(s.colorSpace=fi),i==="grey"&&(s.format=Wr,s.unpackAlignment=1,s.anisotropy=4),s.needsUpdate=!0,s.onUpdate=()=>{var a;(a=n.close)==null||a.call(n),s.onUpdate=null},s})}async json(t){return JSON.parse(await(await this.raw(t)).text())}async img(t){return this.once("i"+t,async()=>createImageBitmap(await this.raw(t)))}async pix(t,e,i){return this.once("p"+t,async()=>{var o;let n=await createImageBitmap(await this.raw(t),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),s=document.createElement("canvas");s.width=e,s.height=i;let a=s.getContext("2d",{willReadFrequently:!0});return a.drawImage(n,0,0,e,i),(o=n.close)==null||o.call(n),a.getImageData(0,0,e,i).data})}drop(t){for(let[e,i]of this.c)t(e.slice(1))&&(this.c.delete(e),i.then(n=>{var s;return(s=n==null?void 0:n.dispose)==null?void 0:s.call(n)}).catch(()=>{}))}};var Vu={crownfall:"crown",lanterndeep:"deep",rootwild:"root"},Cv={crownfall:0,lanterndeep:1,rootwild:2},Z0=(r,t,e)=>r<t?t:r>e?e:r,$0=(r,t)=>r+(t-r)*Math.random(),Zc=r=>(r=Z0(r,0,1),r*r*(3-2*r)),Pv={c6_2:"bark",c8_2:"puff",c8_3:"",c10_3:""},kv={broad:["ricohit",.7],back:["crit",.6],bitehit:["bite",.9],feathers:["caw",.9],fold:["petals",.8],slidehit:["rollhit",1],smoke:["puff",.8],plant:["trapset",.8],lunge:["leap",.7],roar:["roarbear",1],lashhit:["stonehit",.8],cut:["h8",.8],stroke:["a9",.8]},Lv={toss:1,boulder:1,wallup:1,mechslam:1,cast:1},Iv={tower:1,coredie:1,bossdie:1,roarboss:1,lastburst:1,cataract:1,c3_3:.7,c10_1:.4,c6_3:.6,kill:.7,slam:.5},Kc=class{constructor(t){this.A=t,this.x=0,this.z=0,this.v={music:.7,sfx:.8},this.m=null,this.buf=null,this.vs=[],this.last={},this.turn={},this.lay=[],this.tr={},this.now="menu",this.low=0,this.k=.25,this.mix=[1,0,0],this.dead=0,this.held=new Map,this.small=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches,this.max=this.small?20:30}make(){let t=globalThis.AudioContext||globalThis.webkitAudioContext;if(!t||this.c)return;let e;try{e=new t({latencyHint:"interactive"})}catch{return}this.c=e;let i=(s,a)=>{let o=e.createGain();return o.gain.value=s,o.connect(a),o},n=e.createDynamicsCompressor();n.threshold.value=-9,n.knee.value=8,n.ratio.value=5,n.attack.value=.003,n.release.value=.16,n.connect(e.destination),this.out=i(1.3,n),this.sfx=i(1,this.out),this.amb=i(0,this.sfx),this.duck=i(1,this.out),this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=18e3,this.lp.Q.value=.4,this.lp.connect(this.duck),this.mus=i(0,this.lp),this.vol(this.v,.01)}unlock(){if(this.off)return;this.make();let t=this.c;t&&(t.state==="suspended"&&!this.hid&&t.resume().catch(()=>{}),this.started||(this.started=1,this.load()))}away(t){var i,n;this.hid=t;let e=this.c;e&&((n=(i=t?e.suspend():e.resume()).catch)==null||n.call(i,()=>{}))}vol(t,e=.08){t.music!=null&&(this.v.music=t.music),t.sfx!=null&&(this.v.sfx=t.sfx),this.c&&(this.to(this.mus.gain,this.v.music**1.6*.98,e),this.to(this.sfx.gain,this.v.sfx**1.6*2.1,e),this.v.music>0&&this.started&&this.scene(this.now,this.arg))}to(t,e,i){let n=this.c.currentTime;t.cancelScheduledValues(n),t.setTargetAtTime(e,n,Math.max(.005,i/3))}async decode(t,e,i=1){let n=await(await this.A.raw(t)).arrayBuffer(),s=globalThis.OfflineAudioContext||globalThis.webkitOfflineAudioContext,a=this.c;try{a=new s(i,1,e)}catch{}return new Promise((o,l)=>{var h;let c=a.decodeAudioData(n,o,l);(h=c==null?void 0:c.then)==null||h.call(c,o,l)})}async load(){try{let t=this.A;if(!t.has("snd/fx.json"))return;let[e,i,n]=await Promise.all([t.json("snd/fx.json"),this.decode("snd/fx.mp3",this.small?32e3:44100),t.json("snd/music.json")]),s=i.getChannelData(0),a=Math.min(s.length,i.sampleRate*.4),o=0;for(;o<a&&Math.abs(s[o])<.25;)o++;this.shift=o<a?o/i.sampleRate-e.knock:0,this.m=e.m,this.mj=n,this.buf=i,this.scene(this.now,this.arg)}catch(t){console.warn("sound",t),this.started=0}}track(t){return this.tr[t]||(this.tr[t]=this.decode(`snd/${t}.mp3`,t.startsWith("amb")?24e3:this.small?32e3:44100,2).catch(e=>(delete this.tr[t],console.warn("music",e),null)))}play(t,e=1,i){if(t==="victory"||t==="defeat")return this.sting(t==="victory"?"won":"lost");let n=this.m&&this.m[t],s=this.c;if(!n||!s||s.state!=="running"||this.v.sfx<=0||e<.02)return null;let a=s.currentTime,o=(i==null?void 0:i.p)??2,l=(i==null?void 0:i.at)||0,c=this.last[t];if(c!=null&&a+l-c<((i==null?void 0:i.gap)??.05))return null;if(this.last[t]=a+l,this.vs.length>=this.max){let M=null,w=1e9;for(let y of this.vs){let S=y.p*10+y.v+(y.end-a)*.5;S<w&&(w=S,M=y)}if(!M||w>o*10+e+1)return null;this.stop(M,.03)}let h=n.s,f=0;h.length>1&&(f=Math.random()*(h.length-1)|0,f>=(this.turn[t]??99)&&f++,f%=h.length,this.turn[t]=f);let u=((i==null?void 0:i.r)||1)*$0(.965,1.035),p=s.createGain(),d=s.createBufferSource(),[x,g]=h[f],m=n.v*e*$0(.9,1.05);d.buffer=this.buf,d.playbackRate.value=u,p.gain.value=m,d.connect(p);let v=p;if(i!=null&&i.pan&&s.createStereoPanner){let M=s.createStereoPanner();M.pan.value=i.pan,p.connect(M),v=M}v.connect(this.sfx),d.start(a+l,Math.max(0,x+this.shift),g+.02);let b={b:d,g:p,tail:v,p:o,v:e,end:a+l+g/u,key:i==null?void 0:i.key};this.vs.push(b),d.onended=()=>{let M=this.vs.indexOf(b);M>=0&&this.vs.splice(M,1),v.disconnect(),p.disconnect()};let _=Iv[t];return _&&e>.3&&this.dip(.62*_,.5+g*.35),b}stop(t,e=.12){let i=this.c.currentTime,n=this.vs.indexOf(t);n>=0&&this.vs.splice(n,1);try{t.g.gain.setTargetAtTime(0,i,e/3),t.b.stop(i+e*1.6)}catch{}}hush(t){for(let e of[...this.vs])e.key===t&&this.stop(e)}dip(t,e){let i=this.duck.gain,n=this.c.currentTime;i.cancelScheduledValues(n),i.setTargetAtTime(1-t,n,.03),i.setTargetAtTime(1,n+e,.5)}put(t,e,i,n=1,s={}){let a=e-this.x,o=(i-this.z)*1.15,l=Math.hypot(a,o),c=s.far??23,h=l<7?1:l>c?0:1-Zc((l-7)/(c-7)),f=Math.max(s.floor||0,h*h*.5+h*.5)*n;return f<.03?null:this.play(t,f,{...s,pan:Z0(a/15,-.75,.75)})}listen(t,e){this.x=t,this.z=e}event(t,e,i,n){var d,x,g;if(!this.m)return;let s=n.S,a=n.view,o=t.k,l=t.u?s.u.find(m=>m.id===t.u):null,c=n.me<0?null:s.u[n.me],h=!!c&&t.u===c.id,f=m=>!m||a.sees(m),u=(m,v,b)=>{let _=l?l.x:e,M=l?l.y:i;return _==null?null:this.put(m,e??_,i??M,v,b)},p=this.m;switch(o){case"atk":{if(!l||!f(l))return;let m=Math.max(2,t.w)/30,v="a"+l.id;if(l.k===B.HERO){let b="a"+l.h;u(b,h?.9:.75,{at:Math.max(0,m-p[b].o),key:v,p:h?3:2,r:(d=l.m)!=null&&d.mech?.72:1}),Math.random()<.2&&u("stepS",.4,{p:0})}else l.k===B.CREEP&&l.s.range>2.5&&u("cshot",.5,{at:Math.max(0,m-p.cshot.o),p:0,gap:.09});return}case"hit":{let m=l,v=s.u.find(_=>_.id===t.by);if(!m||!f(m))return;let b=m.k===B.TOWER||m.k===B.CORE;if(!v)return;if(v.k===B.HERO){let _=c&&v.id===c.id;b&&u("stonehit",.8,{p:2}),(x=v.m)!=null&&x.mech||u("h"+v.h,(_?1:m===c?.95:.75)*(b?.5:1),{p:_||m===c?3:2,r:m.k===B.CREEP?1.06:1})}else v.k===B.MON?u(v.n===Xt.BOSS?"bossbite":"bite",m===c?.9:.6,{p:2}):v.k===B.PET?u(v.n==="greg"?"bite":v.n==="bear"?"bossbite":"chit",.55,{p:1,r:v.n==="bear"?1.15:1}):v.k===B.CREEP&&u(b?"stonehit":"chit",m===c?.7:.34,{p:0,gap:.075,r:b?1.35:1});return}case"cast":{if(!l||!f(l)||l.k!==B.HERO)return;let m=this.skill(l.h,t.s);if(!m)return;let v=(t.T||0)/30,b=p[m].o;l.h===0&&t.s===2&&u("draw",.9,{key:"c"+l.id,p:3,at:Math.max(0,v-.7)}),v>.05&&b>.05?(u(m,h?1:.85,{at:Math.max(0,v-b),key:"c"+l.id,p:3}),this.held.set(l.id,t.s)):this.held.delete(l.id);return}case"fire":{if(!l||!f(l)||l.k!==B.HERO)return;if(this.held.get(l.id)===t.s){this.held.delete(l.id);for(let v of this.vs)v.key==="c"+l.id&&(v.key="k"+l.id);return}let m=this.skill(l.h,t.s);m&&u(m,h?1:.85,{p:3,key:"k"+l.id});return}case"halt":this.hush("a"+t.u),this.hush("c"+t.u),this.hush("r"+t.u),this.held.delete(t.u);return;case"dmg":if(!c||!l||!f(l))return;t.c&&(t.by===c.id||h)&&u("crit",.8,{p:2,gap:.12});return;case"cc":l&&l.k===B.HERO&&f(l)&&(t.v==="stun"||t.v==="air")&&u("stun",h?.9:.6,{gap:.3});return;case"shield":l&&l.k===B.HERO&&f(l)&&t.v>60&&u("shield",h?.7:.45,{p:1,gap:.6});return;case"plate":u("plate",.8,{floor:.2});return;case"kill":(l==null?void 0:l.k)===B.HERO&&(l=null,this.put("kill",e,i,.85,{floor:.55,p:4}));return;case"first":this.play("horn",.7,{p:4,at:.35});return;case"die":{if(!(!l||f(l)))return;t.kk===B.CREEP?this.put("cdie",e,i,.5,{p:0,gap:.08}):t.kk===B.MON?this.put(t.n===Xt.BOSS?"bossdie":"mondie",e,i,.9,{floor:t.n===Xt.BOSS?.4:0,p:3}):t.kk===B.PET&&this.put("petgone",e,i,.7,{p:1});return}case"gold":h&&this.play(t.l?"last":"gold",t.l?.9:.35,{p:2,gap:.09});return;case"level":h&&this.play("level",.85,{p:3});return;case"dawned":h&&this.play("dawned",.8,{p:3});return;case"buff":(t.v===Xt.TIDE||t.v===Xt.EMBER)&&l&&f(l)&&u(t.v===Xt.TIDE?"buffT":"buffE",h?.9:.5,{p:3});return;case"bossup":this.play("roarboss",.6,{p:4});return;case"bossdown":this.play("horn",.6,{p:4,at:.9});return;case"tower":l=null,this.put("tower",e,i,1,{floor:.5,p:5,far:40});return;case"win":{let m=s.u.find(v=>v.k===B.CORE&&v.t!==s.win);this.put("coredie",m?m.x:this.x,m?m.y:this.z,1,{floor:.9,p:5});return}case"blink":f(l)&&this.put("puff",t.x2??e,t.y2??i,.7,{r:1.12});return;case"wave":s.wave===1?this.play("horn",.75,{p:4}):this.play("wave",.28,{p:1});return;case"spell":{let m=(g=ui[t.v])==null?void 0:g.key;f(l)&&p[m]&&u(m,h?1:.8,{p:3});return}case"reap":case"cull":this.put(o,e,i,.9,{p:3});return;case"use":f(l)&&u("use",h?.9:.6,{p:2});return;case"buy":h&&this.play("buy",.8,{p:3});return;case"recall":f(l)&&u("recall",h?.9:.5,{key:"r"+l.id,p:2});return;case"homed":f(l)&&this.put("homed",e,i,h?.9:.5,{p:2});return;case"aim":c&&t.tg===c.id&&this.play("taim",1,{p:4,gap:.5});return;case"tshot":u("tshot",c&&t.tg===c.id?1:.6,{p:c&&t.tg===c.id?4:2});return;case"thit":u("thit",h?1:.6,{p:h?4:2});return;case"slamup":l&&f(l)&&u("bossbite",.7,{r:.7});return;case"slam":this.put("slam",e,i,1,{p:3});return;case"pounce":case"bite":case"clunk":case"petgone":f(l)&&u(o,o==="clunk"?.6:.75,{p:1,gap:.07});return;case"step":l&&this.put(t.g,e,i,(h?.5:.36)*(t.b||1),{p:0,gap:.03,r:t.b>1?.84:1,far:16});return;case"fx":{if(Lv[t.f])return;let m=kv[t.f],v=m?m[0]:t.f;if(!p[v]||t.f==="quake"&&t.n>1&&t.n%2)return;this.put(v,e,i,(m?m[1]:1)*(v==="zap"||v==="lampfall"?.7:.95),{p:v==="zap"?1:3,gap:.07});return}}}skill(t,e){let i=`c${t}_${e+1}`,n=Pv[i];return n!=null?n&&this.m[n]?n:"":this.m[i]?i:""}pulse(t){this.low=t?this.low||.01:0}mood(t){var e;if(t<0){this.ends=1,this.layers([0,0,0],.7),this.to2((e=this.amb)==null?void 0:e.gain,.25,1);return}this.k=t}to2(t,e,i){t&&this.to(t,e,i)}layers(t,e){this.lay.forEach((i,n)=>{Math.abs(i.w-t[n])>.01&&(this.to(i.g.gain,t[n],e??(t[n]>i.w?1.1:3.6)),i.w=t[n])})}async scene(t,e){if(this.now=t,this.arg=e,!this.c||!this.buf)return;let i=this.sid=(this.sid||0)+1;if(t==="load"){this.layers(this.lay.map(n=>n.w*.45),.8);return}if(t==="end"){this.stung||this.sting(e?"won":"lost"),this.to(this.lp.frequency,18e3,.5),setTimeout(()=>{this.now==="end"&&this.set(["menu"],.72,"menu",2.5)},5600),this.amb&&this.to(this.amb.gain,0,2);return}if(this.stung=0,t==="match"){this.ends=0;let n=Vu[e]||Vu[Object.keys(Vu)[e|0]],s=Cv[e]??e|0;await this.set([0,1,2].map(a=>n+a),1,e,1.2,i),this.bed(s),this.track("won"),this.track("lost")}else if(t==="menu"){this.bed(-1),this.to(this.lp.frequency,18e3,.5),await this.set(["menu"],.85,"menu",1.4,i);for(let n in this.tr)n!=="menu"&&delete this.tr[n]}}async set(t,e,i,n,s){if(this.tag===i){this.lay[0]&&t.length===1&&this.layers([e],n);return}if(this.v.music<=0)return;let a=await Promise.all(t.map(c=>this.track(c)));if(s&&s!==this.sid||a.some(c=>!c)||this.tag===i)return;this.drop(1.2),this.tag=i;let o=this.c,l=o.currentTime+.12;this.lay=t.map((c,h)=>{let f=o.createBufferSource(),u=o.createGain(),p=this.mj[c];f.buffer=a[h],f.loop=!0,f.loopStart=p.a,f.loopEnd=p.a+p.l,u.gain.value=0,f.connect(u),u.connect(this.mus),f.start(l,p.a);let d=h===0?e:0;return d&&u.gain.setTargetAtTime(d,l,n/3),{s:f,g:u,w:d}})}drop(t){let e=this.c.currentTime;for(let i of this.lay){i.g.gain.cancelScheduledValues(e),i.g.gain.setTargetAtTime(0,e,t/4);try{i.s.stop(e+t*1.4)}catch{}i.s.onended=()=>i.g.disconnect()}this.lay=[],this.tag=""}async sting(t){if(!this.c||!this.buf||this.stung)return;this.stung=1;let e=await this.track(t);if(!e)return;let i=this.c,n=i.createBufferSource(),s=i.createGain();this.drop(.9),n.buffer=e,s.gain.value=1.25,n.connect(s),s.connect(this.mus),n.start(i.currentTime+.55),n.onended=()=>s.disconnect()}async bed(t){if(this.bz===t){t>=0&&this.to(this.amb.gain,.6,1);return}this.bz=t;let e=this.ab;if(e){this.to(this.amb.gain,0,.8);try{e.stop(this.c.currentTime+1)}catch{}this.ab=null}if(t<0)return;let i="amb"+t,n=await this.track(i);if(!n||this.bz!==t)return;let s=this.c.createBufferSource(),a=this.mj[i];s.buffer=n,s.loop=!0,s.loopStart=a.a,s.loopEnd=a.a+a.l,s.connect(this.amb),s.start(),this.ab=s,this.to(this.amb.gain,.6,2.5)}tick(t){if(!this.c||!this.buf||(this.low&&(this.low-=t,this.low<=0&&(this.low=.95,this.play("beat",.7,{p:3}))),this.now!=="match"||this.ends||this.lay.length<3)||(this.mt=(this.mt||0)-t,this.mt>0))return;this.mt=.25;let e=this.k,i=e<.2;i!==!!this.dead&&(this.dead=i,this.to(this.lp.frequency,i?700:18e3,i?.8:1.6)),e>=this.kk||!(this.kt>0)?(this.kk=e,this.kt=5):this.kt-=.25;let n=Math.max(e,this.kt>0?this.kk:0);this.layers([1-.25*Zc((n-.7)/.2),.95*Zc((n-.45)/.15),Zc((n-.72)/.16)])}};var pr=r=>document.getElementById(r),qu=r=>{pr("note").textContent=r},Wu=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1&&!matchMedia("(pointer: fine)").matches,Dv=(()=>{try{return localStorage.setItem("_p","1"),localStorage.removeItem("_p"),localStorage}catch{return null}})();async function Nv(){let r=pr("gl"),t=pr("ui"),e=pr("bar"),i=new $c("assets/");i.on=b=>{e.style.transform=`scaleX(${.08+.92*b})`};let n=Wu,s;try{s=new gc({canvas:r,antialias:n,alpha:!1,powerPreference:"high-performance",stencil:!1})}catch{qu("This browser can\u2019t draw 3D. Try the newest Chrome, Edge, Firefox or Safari.");return}let a=pr("safe"),o=new Yc({R:s,cv:t,A:i,audio:new Kc(i),touch:Wu,aa:n,store:Dv,el:document.documentElement,insets:()=>{let b=getComputedStyle(a);return[parseFloat(b.paddingLeft)||0,parseFloat(b.paddingRight)||0]}});window.parcadia=o,o.standalone=matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches;let l=()=>o.size(innerWidth,innerHeight,devicePixelRatio||1);l();let c,h=()=>{l(),clearTimeout(c),c=setTimeout(l,260)};addEventListener("resize",h),addEventListener("orientationchange",h),document.addEventListener("fullscreenchange",h),await Promise.all(["800 20px Sora","600 20px Sora","400 20px Sora",'600 20px "Barlow Condensed"','700 20px "Barlow Condensed"',"900 20px Cinzel"].map(b=>document.fonts.load(b,"Aa09"))).catch(()=>{});let f=async(b,_)=>{if(i.has(`ui/${_}.webp`))try{let[M,w]=await Promise.all([i.img(`ui/${_}.webp`),i.json(`ui/${_}.json`)]);o.ui.sheet(b,M,w)}catch(M){console.warn(M)}};await Promise.all([f("ic","icons"),f("pt","faces"),f("maps","maps"),(i.has("ui/logo.webp")?i.img("ui/logo.webp"):Promise.reject(0)).then(b=>{o.ui.pic.logo={img:b,r:b.height/b.width}}).catch(()=>{}),o.show.place("crownfall"),o.show.show(o.set.pick.me)]),f("cards","cards"),o.menu.go("home"),o.state="menu",pr("boot").classList.add("gone"),setTimeout(()=>pr("boot").remove(),700);let u=b=>[b.clientX,b.clientY];t.addEventListener("pointerdown",b=>{b.preventDefault();try{t.setPointerCapture(b.pointerId)}catch{}o.down(b.pointerId,...u(b),b.button,b.pointerType==="mouse")}),t.addEventListener("pointermove",b=>{let _=b.pointerType==="mouse";o.move(b.pointerId,...u(b),_)});let p=b=>o.up(b.pointerId);t.addEventListener("pointerup",p),t.addEventListener("pointercancel",p),addEventListener("contextmenu",b=>b.preventDefault()),t.addEventListener("wheel",b=>{b.preventDefault(),o.wheel(...u(b),b.deltaY)},{passive:!1});for(let b of["touchstart","touchmove","gesturestart","dblclick"])document.addEventListener(b,_=>{_.cancelable&&_.preventDefault()},{passive:!1});addEventListener("keydown",b=>{b.metaKey||b.altKey||(o.key(b.code,!0)||b.ctrlKey&&/^Key[QER]$/.test(b.code)||b.code==="Tab"||b.code==="Space")&&b.preventDefault()}),addEventListener("keyup",b=>o.key(b.code,!1)),addEventListener("blur",()=>{var b,_;return(_=(b=o.match)==null?void 0:b.hud)==null?void 0:_.drop()}),document.addEventListener("visibilitychange",()=>o.away(document.hidden)),r.addEventListener("webglcontextlost",b=>{b.preventDefault(),qu("The picture was lost. Loading again."),setTimeout(()=>location.reload(),600)}),o.netReady=async()=>{if(!o.net){let{Net:b}=await import("./net-YR3XO5S5.js");o.net=new b(o,await(await fetch("net-config.json")).json())}};let d=new URLSearchParams(location.search).get("room");/^\d{5}$/.test(d||"")?(o.menu.go("online"),o.menu.pad=d,o.joinRoom(d),history.replaceState(null,"",location.pathname)):o.backIn();let x=new URLSearchParams(location.search);if(x.has("demo")){let[b,_,M]=x.get("demo").split(",").map(Number);o.set.pick={...o.set.pick,me:b||0,foe:_??7,map:M||0},o.play({demo:1})}let g=performance.now(),m=matchMedia("(orientation: portrait)"),v=b=>{var M;requestAnimationFrame(v);let _=Math.max(5e-4,(b-g)/1e3);if(g=b,Wu&&m.matches&&innerHeight>innerWidth*1.05){o.match&&!o.match.online&&((M=o.match.hud)==null||M.drop());return}try{o.frame(_)}catch(w){v.said||(v.said=1,console.error(w))}};requestAnimationFrame(v)}Nv().catch(r=>{console.error(r),qu("Something went wrong while loading. Pull down to try again.")});
