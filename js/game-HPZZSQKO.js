import{a as Ee}from"./chunk-KFP5AZGK.js";var wu=0,ld=1,Su=2;var Sr=1,Eu=2,aa=3,hs=0,gi=1,ci=2,Er=0,nr=1,eo=2,cd=3,hd=4,ds=5;var Is=100,Tu=101,Au=102,Ru=103,Cu=104,Vl=200,Pn=201,ku=202,Pu=203,dd=204,Ds=205,Lu=206,Iu=207,Du=208,Nu=209,Uu=210,Ou=211,Fu=212,Bu=213,zu=214,hl=0,dl=1,fl=2,jr=3,ul=4,pl=5,ml=6,gl=7,fd=0,Hu=1,Gu=2,nn=0,ud=1,pd=2,md=3,io=4,gd=5,xd=6,yd=7,Qh="attached",Vu="detached",vd=300,Ns=301,sr=302,no=303,so=304,as=1e3,Cn=1001,xl=1002,Ze=1003,Wl=1004;var _d=1005;var ze=1006,Wu=1007;var Wi=1008;var sn=1009,bd=1010,Md=1011,oa=1012,ql=1013,Yn=1014,rn=1015,qi=1016,Xl=1017,Yl=1018,Tr=1020,wd=35902,Sd=35899,Ed=1021,Td=1022,an=1023,os=1026,fs=1027,la=1028,$l=1029,rr=1030,Kl=1031;var Zl=1033,ro=33776,ao=33777,oo=33778,lo=33779,Jl=35840,jl=35841,Ql=35842,tc=35843,ec=36196,ic=37492,nc=37496,sc=37488,rc=37489,co=37490,ac=37491,oc=37808,lc=37809,cc=37810,hc=37811,dc=37812,fc=37813,uc=37814,pc=37815,mc=37816,gc=37817,xc=37818,yc=37819,vc=37820,_c=37821,bc=36492,Mc=36494,wc=36495,Sc=36283,Ec=36284,ho=36285,Tc=36286;var Na=2300,yl=2301,ll=2302,td=2303,ed=2400,id=2401,nd=2402;var qu=3200;var Ac=0,Xu=1,Us="",ki="srgb",Ua="srgb-linear",Oa="linear",Pe="srgb";var cl=7680;var Yu=519,$u=512,Ku=513,Zu=514,Ad=515,Ju=516,ju=517,Rd=518,Cd=519,kd=35044,ar=35048;var Pd="300 es",kn=2e3,Qr=2001;function Kp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Zp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Zp.Float16Array=Float16Array);function Jp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Fa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Qu(){let s=Fa("canvas");return s.style.display="block",s}var Hf={},ta=null;function Ba(...s){let t="THREE."+s.shift();ta?ta("log",t,...s):console.log(t,...s)}function t0(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Xt(...s){s=t0(s);let t="THREE."+s.shift();if(ta)ta("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Zt(...s){s=t0(s);let t="THREE."+s.shift();if(ta)ta("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function rs(...s){let t=s.join(" ");t in Hf||(Hf[t]=!0,Xt(...s))}function e0(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var i0={[hl]:hl,[fl]:ml,[ul]:ul,[jr]:pl,[dl]:dl,[ml]:fl,[gl]:gl,[pl]:jr},ls=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},zi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ah=Math.PI/180,vl=180/Math.PI;function or(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zi[s&255]+zi[s>>8&255]+zi[s>>16&255]+zi[s>>24&255]+"-"+zi[t&255]+zi[t>>8&255]+"-"+zi[t>>16&15|64]+zi[t>>24&255]+"-"+zi[e&63|128]+zi[e>>8&255]+"-"+zi[e>>16&255]+zi[e>>24&255]+zi[i&255]+zi[i>>8&255]+zi[i>>16&255]+zi[i>>24&255]).toLowerCase()}function pe(s,t,e){return Math.max(t,Math.min(e,s))}function jp(s,t){return(s%t+t)%t}function Rh(s,t,e){return(1-e)*s+e*t}function Rc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Cc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function n0(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function s0(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Ud=class Ud{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ud.prototype.isVector2=!0;var zt=Ud,Li=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],f=i[n+3],d=r[a+0],p=r[a+1],u=r[a+2],x=r[a+3];if(f!==x||l!==d||c!==p||h!==u){let m=l*d+c*p+h*u+f*x;m<0&&(d=-d,p=-p,u=-u,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),b=Math.sin(v);g=Math.sin(g*v)/b,o=Math.sin(o*v)/b,l=l*g+d*o,c=c*g+p*o,h=h*g+u*o,f=f*g+x*o}else{l=l*g+d*o,c=c*g+p*o,h=h*g+u*o,f=f*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],f=r[a],d=r[a+1],p=r[a+2],u=r[a+3];return t[e]=o*u+h*f+l*p-c*d,t[e+1]=l*u+h*d+c*f-o*p,t[e+2]=c*u+h*p+o*d-l*f,t[e+3]=h*u-o*f-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),f=o(r/2),d=l(i/2),p=l(n/2),u=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*p*u,this._y=c*p*f-d*h*u,this._z=c*h*u+d*p*f,this._w=c*h*f-d*p*u;break;case"YXZ":this._x=d*h*f+c*p*u,this._y=c*p*f-d*h*u,this._z=c*h*u-d*p*f,this._w=c*h*f+d*p*u;break;case"ZXY":this._x=d*h*f-c*p*u,this._y=c*p*f+d*h*u,this._z=c*h*u+d*p*f,this._w=c*h*f-d*p*u;break;case"ZYX":this._x=d*h*f-c*p*u,this._y=c*p*f+d*h*u,this._z=c*h*u-d*p*f,this._w=c*h*f+d*p*u;break;case"YZX":this._x=d*h*f+c*p*u,this._y=c*p*f+d*h*u,this._z=c*h*u-d*p*f,this._w=c*h*f-d*p*u;break;case"XZY":this._x=d*h*f-c*p*u,this._y=c*p*f-d*h*u,this._z=c*h*u+d*p*f,this._w=c*h*f+d*p*u;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=i+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-n)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(r-c)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(a-n)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Od=class Od{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=n+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ch.copy(this).projectOnVector(t),this.sub(Ch)}reflect(t){return this.sub(Ch.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Od.prototype.isVector3=!0;var O=Od,Ch=new O,Gf=new Li,Fd=class Fd{constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],p=i[5],u=i[8],x=n[0],m=n[3],g=n[6],v=n[1],b=n[4],_=n[7],M=n[2],w=n[5],y=n[8];return r[0]=a*x+o*v+l*M,r[3]=a*m+o*b+l*w,r[6]=a*g+o*_+l*y,r[1]=c*x+h*v+f*M,r[4]=c*m+h*b+f*w,r[7]=c*g+h*_+f*y,r[2]=d*x+p*v+u*M,r[5]=d*m+p*b+u*w,r[8]=d*g+p*_+u*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,p=c*r-a*l,u=e*f+i*d+n*p;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/u;return t[0]=f*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=d*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=p*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return rs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kh.makeScale(t,e)),this}rotate(t){return rs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kh.makeRotation(-t)),this}translate(t,e){return rs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Fd.prototype.isMatrix3=!0;var te=Fd,kh=new te,Vf=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wf=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qp(){let s={enabled:!0,workingColorSpace:Ua,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Pe&&(n.r=Cs(n.r),n.g=Cs(n.g),n.b=Cs(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Pe&&(n.r=Jr(n.r),n.g=Jr(n.g),n.b=Jr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Us?Oa:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Ua]:{primaries:t,whitePoint:i,transfer:Oa,toXYZ:Vf,fromXYZ:Wf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ki},outputColorSpaceConfig:{drawingBufferColorSpace:ki}},[ki]:{primaries:t,whitePoint:i,transfer:Pe,toXYZ:Vf,fromXYZ:Wf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ki}}}),s}var ye=Qp();function Cs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Jr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Or,_l=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Or===void 0&&(Or=Fa("canvas")),Or.width=t.width,Or.height=t.height;let n=Or.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Or}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Cs(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Cs(e[i]/255)*255):e[i]=Cs(e[i]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tm=0,ea=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=or(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Ph(n[a].image)):r.push(Ph(n[a]))}else r=Ph(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ph(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?_l.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var em=0,Lh=new O,Gi=class s extends ls{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Cn,n=Cn,r=ze,a=Wi,o=an,l=sn,c=s.DEFAULT_ANISOTROPY,h=Us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=or(),this.name="",this.source=new ea(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lh).x}get height(){return this.source.getSize(Lh).y}get depth(){return this.source.getSize(Lh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case as:t.x=t.x-Math.floor(t.x);break;case Cn:t.x=t.x<0?0:1;break;case xl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case as:t.y=t.y-Math.floor(t.y);break;case Cn:t.y=t.y<0?0:1;break;case xl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Gi.DEFAULT_IMAGE=null;Gi.DEFAULT_MAPPING=vd;Gi.DEFAULT_ANISOTROPY=1;var Bd=class Bd{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=pe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],u=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(u-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(u+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,_=(p+1)/2,M=(g+1)/2,w=(h+d)/4,y=(f+x)/4,S=(u+m)/4;return b>_&&b>M?b<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(b),n=w/i,r=y/i):_>M?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=w/n,r=S/n):M<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(M),i=y/r,n=S/r),this.set(i,n,r,e),this}let v=Math.sqrt((m-u)*(m-u)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-u)/v,this.y=(f-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bd.prototype.isVector4=!0;var ne=Bd,bl=class extends ls{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Gi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new ea(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ui=class extends bl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},za=class extends Gi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ml=class extends Gi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Gl=class Gl{constructor(t,e,i,n,r,a,o,l,c,h,f,d,p,u,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,f,d,p,u,x,m)}set(t,e,i,n,r,a,o,l,c,h,f,d,p,u,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=d,g[3]=p,g[7]=u,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Fr.setFromMatrixColumn(t,0).length(),r=1/Fr.setFromMatrixColumn(t,1).length(),a=1/Fr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*f,u=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+u*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=u+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*f,u=c*h,x=c*f;e[0]=d+x*o,e[4]=u*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-u,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*f,u=c*h,x=c*f;e[0]=d-x*o,e[4]=-a*f,e[8]=u+p*o,e[1]=p+u*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*f,u=o*h,x=o*f;e[0]=l*h,e[4]=u*c-p,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=p*c-u,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,u=o*l,x=o*c;e[0]=l*h,e[4]=x-d*f,e[8]=u*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*f+u,e[10]=d-x*f}else if(t.order==="XZY"){let d=a*l,p=a*c,u=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+x,e[5]=a*h,e[9]=p*f-u,e[2]=u*f-p,e[6]=o*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(im,t,nm)}lookAt(t,e,i){let n=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Vs.crossVectors(i,dn),Vs.lengthSq()===0&&(Math.abs(i.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Vs.crossVectors(i,dn)),Vs.normalize(),Io.crossVectors(dn,Vs),n[0]=Vs.x,n[4]=Io.x,n[8]=dn.x,n[1]=Vs.y,n[5]=Io.y,n[9]=dn.y,n[2]=Vs.z,n[6]=Io.z,n[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],p=i[13],u=i[2],x=i[6],m=i[10],g=i[14],v=i[3],b=i[7],_=i[11],M=i[15],w=n[0],y=n[4],S=n[8],R=n[12],A=n[1],k=n[5],U=n[9],P=n[13],B=n[2],Y=n[6],q=n[10],z=n[14],J=n[3],X=n[7],K=n[11],lt=n[15];return r[0]=a*w+o*A+l*B+c*J,r[4]=a*y+o*k+l*Y+c*X,r[8]=a*S+o*U+l*q+c*K,r[12]=a*R+o*P+l*z+c*lt,r[1]=h*w+f*A+d*B+p*J,r[5]=h*y+f*k+d*Y+p*X,r[9]=h*S+f*U+d*q+p*K,r[13]=h*R+f*P+d*z+p*lt,r[2]=u*w+x*A+m*B+g*J,r[6]=u*y+x*k+m*Y+g*X,r[10]=u*S+x*U+m*q+g*K,r[14]=u*R+x*P+m*z+g*lt,r[3]=v*w+b*A+_*B+M*J,r[7]=v*y+b*k+_*Y+M*X,r[11]=v*S+b*U+_*q+M*K,r[15]=v*R+b*P+_*z+M*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],p=t[14],u=t[3],x=t[7],m=t[11],g=t[15],v=l*p-c*d,b=o*p-c*f,_=o*d-l*f,M=a*p-c*h,w=a*d-l*h,y=a*f-o*h;return e*(x*v-m*b+g*_)-i*(u*v-m*M+g*w)+n*(u*b-x*M+g*y)-r*(u*_-x*w+m*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],p=t[11],u=t[12],x=t[13],m=t[14],g=t[15],v=e*o-i*a,b=e*l-n*a,_=e*c-r*a,M=i*l-n*o,w=i*c-r*o,y=n*c-r*l,S=h*x-f*u,R=h*m-d*u,A=h*g-p*u,k=f*m-d*x,U=f*g-p*x,P=d*g-p*m,B=v*P-b*U+_*k+M*A-w*R+y*S;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/B;return t[0]=(o*P-l*U+c*k)*Y,t[1]=(n*U-i*P-r*k)*Y,t[2]=(x*y-m*w+g*M)*Y,t[3]=(d*w-f*y-p*M)*Y,t[4]=(l*A-a*P-c*R)*Y,t[5]=(e*P-n*A+r*R)*Y,t[6]=(m*_-u*y-g*b)*Y,t[7]=(h*y-d*_+p*b)*Y,t[8]=(a*U-o*A+c*S)*Y,t[9]=(i*A-e*U-r*S)*Y,t[10]=(u*w-x*_+g*v)*Y,t[11]=(f*_-h*w-p*v)*Y,t[12]=(o*R-a*k-l*S)*Y,t[13]=(e*k-i*R+n*S)*Y,t[14]=(x*b-u*M-m*v)*Y,t[15]=(h*M-f*b+d*v)*Y,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,p=r*h,u=r*f,x=a*h,m=a*f,g=o*f,v=l*c,b=l*h,_=l*f,M=i.x,w=i.y,y=i.z;return n[0]=(1-(x+g))*M,n[1]=(p+_)*M,n[2]=(u-b)*M,n[3]=0,n[4]=(p-_)*w,n[5]=(1-(d+g))*w,n[6]=(m+v)*w,n[7]=0,n[8]=(u+b)*y,n[9]=(m-v)*y,n[10]=(1-(d+x))*y,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Fr.set(n[0],n[1],n[2]).length(),o=Fr.set(n[4],n[5],n[6]).length(),l=Fr.set(n[8],n[9],n[10]).length();r<0&&(a=-a),zn.copy(this);let c=1/a,h=1/o,f=1/l;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=f,zn.elements[9]*=f,zn.elements[10]*=f,e.setFromRotationMatrix(zn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=kn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-n),d=(e+t)/(e-t),p=(i+n)/(i-n),u,x;if(l)u=r/(a-r),x=a*r/(a-r);else if(o===kn)u=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Qr)u=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=kn,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-n),d=-(e+t)/(e-t),p=-(i+n)/(i-n),u,x;if(l)u=1/(a-r),x=a/(a-r);else if(o===kn)u=-2/(a-r),x=-(a+r)/(a-r);else if(o===Qr)u=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=u,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Gl.prototype.isMatrix4=!0;var de=Gl,Fr=new O,zn=new de,im=new O(0,0,0),nm=new O(1,1,1),Vs=new O,Io=new O,dn=new O,qf=new de,Xf=new Li,Xn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],f=n[2],d=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return qf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xf.setFromEuler(this),this.setFromQuaternion(Xf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var Ha=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sm=0,Yf=new O,Br=new Li,Ss=new de,Do=new O,Aa=new O,rm=new O,am=new Li,$f=new O(1,0,0),Kf=new O(0,1,0),Zf=new O(0,0,1),Jf={type:"added"},om={type:"removed"},zr={type:"childadded",child:null},Ih={type:"childremoved",child:null},Dh=!0,Nh=!0,Zi=class s extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new O,e=new Xn,i=new Li,n=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new de},normalMatrix:{value:new te}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Dh,this.matrixWorldAutoUpdate=Nh,this.matrixWorldNeedsUpdate=!1,this.layers=new Ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.multiply(Br),this}rotateOnWorldAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.premultiply(Br),this}rotateX(t){return this.rotateOnAxis($f,t)}rotateY(t){return this.rotateOnAxis(Kf,t)}rotateZ(t){return this.rotateOnAxis(Zf,t)}translateOnAxis(t,e){return Yf.copy(t).applyQuaternion(this.quaternion),this.position.add(Yf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($f,t)}translateY(t){return this.translateOnAxis(Kf,t)}translateZ(t){return this.translateOnAxis(Zf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ss.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Do.copy(t):Do.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ss.lookAt(Aa,Do,this.up):Ss.lookAt(Do,Aa,this.up),this.quaternion.setFromRotationMatrix(Ss),n&&(Ss.extractRotation(n.matrixWorld),Br.setFromRotationMatrix(Ss),this.quaternion.premultiply(Br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jf),zr.child=t,this.dispatchEvent(zr),zr.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(om),Ih.child=t,this.dispatchEvent(Ih),Ih.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ss.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ss.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ss),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jf),zr.child=t,this.dispatchEvent(zr),zr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,t,rm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,am,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),p=a(t.animations),u=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),u.length>0&&(i.nodes=u)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return rs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){rs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return rs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){rs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nh=t}};Zi.DEFAULT_UP=new O(0,1,0);var qn=class extends Zi{constructor(){super(),this.isGroup=!0,this.type="Group"}},lm={type:"move"},ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,u=.005;c.inputState.pinching&&d>p+u?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-u&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lm)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new qn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},r0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},xr={h:0,s:0,l:0};function Uh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ki){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ye.workingColorSpace){return this.r=t,this.g=e,this.b=i,ye.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ye.workingColorSpace){if(t=jp(t,1),e=pe(e,0,1),i=pe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Uh(a,r,t+1/3),this.g=Uh(a,r,t),this.b=Uh(a,r,t-1/3)}return ye.colorSpaceToWorking(this,n),this}setStyle(t,e=ki){function i(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ki){let i=r0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}copyLinearToSRGB(t){return this.r=Jr(t.r),this.g=Jr(t.g),this.b=Jr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ki){return ye.workingToColorSpace(Hi.copy(this),t),Math.round(pe(Hi.r*255,0,255))*65536+Math.round(pe(Hi.g*255,0,255))*256+Math.round(pe(Hi.b*255,0,255))}getHexString(t=ki){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(Hi.copy(this),e);let i=Hi.r,n=Hi.g,r=Hi.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(n-r)/f+(n<r?6:0);break;case n:l=(r-i)/f+2;break;case r:l=(i-n)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(Hi.copy(this),e),t.r=Hi.r,t.g=Hi.g,t.b=Hi.b,t}getStyle(t=ki){ye.workingToColorSpace(Hi.copy(this),t);let e=Hi.r,i=Hi.g,n=Hi.b;return t!==ki?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Hn),this.setHSL(Hn.h+t,Hn.s+e,Hn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Hn),t.getHSL(xr),Hn.s===0&&(Hn.h=xr.h),xr.s===0&&(xr.h=Hn.h);let i=Rh(Hn.h,xr.h,e),n=Rh(Hn.s,xr.s,e),r=Rh(Hn.l,xr.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hi=new Wt;Wt.NAMES=r0;var un=class extends Zi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gn=new O,Es=new O,Oh=new O,Ts=new O,Hr=new O,Gr=new O,jf=new O,Fh=new O,Bh=new O,zh=new O,Hh=new ne,Gh=new ne,Vh=new ne,Ga=class s{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Gn.subVectors(t,e),n.cross(Gn);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Gn.subVectors(n,e),Es.subVectors(i,e),Oh.subVectors(t,e);let a=Gn.dot(Gn),o=Gn.dot(Es),l=Gn.dot(Oh),c=Es.dot(Es),h=Es.dot(Oh),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(c*l-o*h)*d,u=(a*h-o*l)*d;return r.set(1-p-u,u,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Ts)===null?!1:Ts.x>=0&&Ts.y>=0&&Ts.x+Ts.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,Ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ts.x),l.addScaledVector(a,Ts.y),l.addScaledVector(o,Ts.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Hh.setScalar(0),Gh.setScalar(0),Vh.setScalar(0),Hh.fromBufferAttribute(t,e),Gh.fromBufferAttribute(t,i),Vh.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Hh,r.x),a.addScaledVector(Gh,r.y),a.addScaledVector(Vh,r.z),a}static isFrontFacing(t,e,i,n){return Gn.subVectors(i,e),Es.subVectors(t,e),Gn.cross(Es).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),Es.subVectors(this.a,this.b),Gn.cross(Es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;Hr.subVectors(n,i),Gr.subVectors(r,i),Fh.subVectors(t,i);let l=Hr.dot(Fh),c=Gr.dot(Fh);if(l<=0&&c<=0)return e.copy(i);Bh.subVectors(t,n);let h=Hr.dot(Bh),f=Gr.dot(Bh);if(h>=0&&f<=h)return e.copy(n);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Hr,a);zh.subVectors(t,r);let p=Hr.dot(zh),u=Gr.dot(zh);if(u>=0&&p<=u)return e.copy(r);let x=p*c-l*u;if(x<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(Gr,o);let m=h*u-p*f;if(m<=0&&f-h>=0&&p-u>=0)return jf.subVectors(r,n),o=(f-h)/(f-h+(p-u)),e.copy(n).addScaledVector(jf,o);let g=1/(m+x+d);return a=x*g,o=d*g,e.copy(i).addScaledVector(Hr,a).addScaledVector(Gr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vi=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),No.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),No.copy(i.boundingBox)),No.applyMatrix4(t.matrixWorld),this.union(No)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ra),Uo.subVectors(this.max,Ra),Vr.subVectors(t.a,Ra),Wr.subVectors(t.b,Ra),qr.subVectors(t.c,Ra),!Wh(cm,Vr,Wr,qr,Uo)))return!1;Ws.subVectors(Wr,Vr),qs.subVectors(qr,Wr),yr.subVectors(Vr,qr);let e=[0,-Ws.z,Ws.y,0,-qs.z,qs.y,0,-yr.z,yr.y,Ws.z,0,-Ws.x,qs.z,0,-qs.x,yr.z,0,-yr.x,-Ws.y,Ws.x,0,-qs.y,qs.x,0,-yr.y,yr.x,0];return Wh(e,Vr,Wr,qr,Uo)?(Oo.crossVectors(Ws,qs),e=[Oo.x,Oo.y,Oo.z],Wh(e,Vr,Wr,qr,Uo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(As[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),As[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),As[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),As[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),As[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),As[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),As[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),As[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(As),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},As=[new O,new O,new O,new O,new O,new O,new O,new O],Vn=new O,No=new Vi,Vr=new O,Wr=new O,qr=new O,Ws=new O,qs=new O,yr=new O,Ra=new O,Uo=new O,Oo=new O,vr=new O,cm=[1,0,0,0,1,0,0,0,1];function Wh(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){vr.fromArray(s,r);let o=n.x*Math.abs(vr.x)+n.y*Math.abs(vr.y)+n.z*Math.abs(vr.z),l=t.dot(vr),c=e.dot(vr),h=i.dot(vr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var li=new O,Fo=new zt,hm=0,oe=class extends ls{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=kd,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=t!==void 0?Cc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Fo.fromBufferAttribute(this,e),Fo.applyMatrix3(t),this.setXY(e,Fo.x,Fo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)li.fromBufferAttribute(this,e),li.applyMatrix3(t),this.setXYZ(e,li.x,li.y,li.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)li.fromBufferAttribute(this,e),li.applyMatrix4(t),this.setXYZ(e,li.x,li.y,li.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)li.fromBufferAttribute(this,e),li.applyNormalMatrix(t),this.setXYZ(e,li.x,li.y,li.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)li.fromBufferAttribute(this,e),li.transformDirection(t),this.setXYZ(e,li.x,li.y,li.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):n0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):s0(t,this.array)}};var Va=class extends oe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Wa=class extends oe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var si=class extends oe{constructor(t,e,i){super(new Float32Array(t),e,i)}},dm=new Vi,Ca=new O,qh=new O,pi=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):dm.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ca.subVectors(t,this.center);let e=Ca.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Ca,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ca.copy(t.center).add(qh)),this.expandByPoint(Ca.copy(t.center).sub(qh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fm=0,Rn=new de,Xh=new Zi,Xr=new O,fn=new Vi,ka=new Vi,ns=new O,Bo=new O,zo=new O,ti=class s extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kp(t)?Wa:Va)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,i){return Rn.makeTranslation(t,e,i),this.applyMatrix4(Rn),this}scale(t,e,i){return Rn.makeScale(t,e,i),this.applyMatrix4(Rn),this}lookAt(t){return Xh.lookAt(t),Xh.updateMatrix(),this.applyMatrix4(Xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new si(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Bo.addVectors(this.boundingBox.min,fn.min),zo.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Bo),this.boundingBox.expandByPoint(zo)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ka.setFromBufferAttribute(o),this.morphTargetsRelative?(Bo.addVectors(fn.min,ka.min),zo.addVectors(fn.max,ka.max),fn.expandByPoint(Bo),fn.expandByPoint(zo)):(fn.expandByPoint(ka.min),fn.expandByPoint(ka.max))}fn.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)ns.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(ns));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ns.fromBufferAttribute(o,c),l&&(Xr.fromBufferAttribute(t,c),ns.add(Xr)),n=Math.max(n,i.distanceToSquared(ns))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new oe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new O,l[R]=new O;let h=new O,f=new O,d=new O,p=new zt,u=new zt,x=new zt,m=new O,g=new O;function v(R,A,k){c[R]=c[A]=c[k]=1,h.fromBufferAttribute(i,R),f.fromBufferAttribute(i,A),d.fromBufferAttribute(i,k),p.fromBufferAttribute(r,R),u.fromBufferAttribute(r,A),x.fromBufferAttribute(r,k),f.sub(h),d.sub(h),u.sub(p),x.sub(p);let U=1/(u.x*x.y-x.x*u.y);isFinite(U)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(d,-u.y).multiplyScalar(U),g.copy(d).multiplyScalar(u.x).addScaledVector(f,-x.x).multiplyScalar(U),o[R].add(m),o[A].add(m),o[k].add(m),l[R].add(g),l[A].add(g),l[k].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let R=0,A=b.length;R<A;++R){let k=b[R],U=k.start,P=k.count;for(let B=U,Y=Math.min(t.count,U+P);B<Y;B+=3)v(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let _=new O,M=new O,w=new O,y=new O;function S(R){w.fromBufferAttribute(n,R),y.copy(w);let A=o[R];_.copy(A),_.sub(w.multiplyScalar(w.dot(A))).normalize(),_.lengthSq()===0&&(Math.abs(y.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(y,_).normalize()),M.crossVectors(y,A);let U=M.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,U)}for(let R=0,A=i.count;R<A;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new oe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,f=new O;if(t)for(let d=0,p=t.count;d<p;d+=3){let u=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,u),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(n,r),h.cross(f),o.fromBufferAttribute(i,u),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(u,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(n,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ns.fromBufferAttribute(t,e),ns.normalize(),t.setXYZ(e,ns.x,ns.y,ns.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),p=0,u=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let g=0;g<h;g++)d[u++]=c[p++]}return new oe(d,h,f)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ys=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=kd,this.updateRanges=[],this.version=0,this.uuid=or()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Qf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Qf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Qf(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=or()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Ki=new O,mi=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?Cc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ki.fromBufferAttribute(this,e),Ki.applyMatrix4(t),this.setXYZ(e,Ki.x,Ki.y,Ki.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ki.fromBufferAttribute(this,e),Ki.applyNormalMatrix(t),this.setXYZ(e,Ki.x,Ki.y,Ki.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ki.fromBufferAttribute(this,e),Ki.transformDirection(t),this.setXYZ(e,Ki.x,Ki.y,Ki.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ba("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ba("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):n0(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):s0(t,this.data.array)}},Yh=new O,um=new O,pm=new te,Wn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Yh.subVectors(i,e).cross(um.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Yh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||pm.getNormalMatrix(t),n=this.coplanarPoint(Yh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},mm=0,ks=class extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=or(),this.name="",this.type="Material",this.blending=nr,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dd,this.blendDst=Ds,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cl,this.stencilZFail=cl,this.stencilZPass=cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Wn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new zt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Rs=new O,$h=new O,Ho=new O,Go=new O,na=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Rs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rs.copy(this.origin).addScaledVector(this.direction,e),Rs.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){$h.copy(t).add(e).multiplyScalar(.5),Ho.copy(e).sub(t).normalize(),Go.copy(this.origin).sub($h);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ho),o=Go.dot(this.direction),l=-Go.dot(Ho),c=Go.lengthSq(),h=Math.abs(1-a*a),f,d,p,u;if(h>0)if(f=a*l-o,d=a*o-l,u=r*h,f>=0)if(d>=-u)if(d<=u){let x=1/h;f*=x,d*=x,p=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d<=-u?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=u?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy($h).addScaledVector(Ho,d),p}intersectSphere(t,e){if(t.radius<0)return null;Rs.subVectors(t.center,this.origin);let i=Rs.dot(this.direction),n=Rs.dot(Rs)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Rs)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,d=t.y-a.y,p=t.z-a.z,u=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,v=i.y-a.y,b=i.z-a.z,_=Math.abs(l),M=Math.abs(c),w=Math.abs(h),y,S,R,A,k,U,P,B,Y,q,z,J;if(_>=M&&_>=w?(R=l,U=f,Y=u,J=g,l>=0?(y=c,S=h,A=d,k=p,P=x,B=m,q=v,z=b):(y=h,S=c,A=p,k=d,P=m,B=x,q=b,z=v)):M>=w?(R=c,U=d,Y=x,J=v,c>=0?(y=h,S=l,A=p,k=f,P=m,B=u,q=b,z=g):(y=l,S=h,A=f,k=p,P=u,B=m,q=g,z=b)):(R=h,U=p,Y=m,J=b,h>=0?(y=l,S=c,A=f,k=d,P=u,B=x,q=g,z=v):(y=c,S=l,A=d,k=f,P=x,B=u,q=v,z=g)),R===0)return null;let X=y/R,K=S/R,lt=1/R,ct=A-X*U,Bt=k-K*U,Z=P-X*Y,xt=B-K*Y,St=q-X*J,Mt=z-K*J,ht=St*xt-Mt*Z,qt=ct*Mt-Bt*St,We=Z*Bt-xt*ct;if(n){if(ht<0||qt<0||We<0)return null}else if((ht<0||qt<0||We<0)&&(ht>0||qt>0||We>0))return null;let Yt=ht+qt+We;if(Yt===0)return null;let Le=lt*(ht*U+qt*Y+We*J);return(Yt>0?Le<0:Le>0)?null:this.at(Le/Yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wl=class extends ks{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=fd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},tu=new de,_r=new na,Vo=new pi,eu=new O,Wo=new O,qo=new O,Xo=new O,iu=new O,nu=new O,su=new O,Yo=new zt,$o=new zt,Ko=new zt,Kh=new ne,Zo=new ne,ru=new O,Jo=new O,be=class extends Zi{constructor(t=new ti,e=new wl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Zo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Kh.fromBufferAttribute(a[c],e),o?Zo.addScaledVector(Kh,f):Zo.addScaledVector(Kh.sub(i),f))}i.add(Zo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vo.copy(i.boundingSphere),Vo.applyMatrix4(r),_r.copy(t.ray).recast(t.near),!(Vo.containsPoint(_r.origin)===!1&&(_r.intersectSphere(Vo,eu)===null||_r.origin.distanceToSquared(eu)>(t.far-t.near)**2))&&(tu.copy(r).invert(),_r.copy(t.ray).applyMatrix4(tu),!(i.boundingBox!==null&&_r.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,_r)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let u=0,x=d.length;u<x;u++){let m=d[u],g=a[m.materialIndex],v=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,M=b;_<M;_+=3){let w=o.getX(_),y=o.getX(_+1),S=o.getX(_+2);n=jo(this,g,t,i,c,h,f,w,y,S),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let u=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=u,g=x;m<g;m+=3){let v=o.getX(m),b=o.getX(m+1),_=o.getX(m+2);n=jo(this,a,t,i,c,h,f,v,b,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let u=0,x=d.length;u<x;u++){let m=d[u],g=a[m.materialIndex],v=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,M=b;_<M;_+=3){let w=_,y=_+1,S=_+2;n=jo(this,g,t,i,c,h,f,w,y,S),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let u=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=u,g=x;m<g;m+=3){let v=m,b=m+1,_=m+2;n=jo(this,a,t,i,c,h,f,v,b,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function gm(s,t,e,i,n,r,a,o){let l;if(t.side===gi?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===hs,o),l===null)return null;Jo.copy(o),Jo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Jo);return c<e.near||c>e.far?null:{distance:c,point:Jo.clone(),object:s}}function jo(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,Wo),s.getVertexAttribute("position",l,qo),s.getVertexAttribute("position",c,Xo);let h=gm(s,t,e,i,Wo,qo,Xo,ru);if(h){let f=new O;Ga.getBarycoord(ru,Wo,qo,Xo,f),n&&(s.getVertexAttribute("uv",o,Yo),s.getVertexAttribute("uv",l,$o),s.getVertexAttribute("uv",c,Ko),h.uv=new zt().addScaledVector(Yo,f.x).addScaledVector($o,f.y).addScaledVector(Ko,f.z)),r&&(s.getVertexAttribute("uv1",o,Yo),s.getVertexAttribute("uv1",l,$o),s.getVertexAttribute("uv1",c,Ko),h.uv1=new zt().addScaledVector(Yo,f.x).addScaledVector($o,f.y).addScaledVector(Ko,f.z)),a&&(s.getVertexAttribute("normal",o,iu),s.getVertexAttribute("normal",l,nu),s.getVertexAttribute("normal",c,su),h.normal=new O().addScaledVector(iu,f.x).addScaledVector(nu,f.y).addScaledVector(su,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new O,materialIndex:0};Ga.getNormal(Wo,qo,Xo,d.normal),h.face=d,h.barycoord=f}return h}var Pa=new ne,au=new ne,ou=new ne,lu=new ne,La=new ne,Qo=new O,Zh=new pi,cu=new de,Jh=new na,qa=class extends be{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qh,this.bindMatrix=new de,this.bindMatrixInverse=new de,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Qo),this.boundingBox.expandByPoint(Qo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Qo),this.boundingSphere.expandByPoint(Qo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zh.copy(this.boundingSphere),Zh.applyMatrix4(n),t.ray.intersectsSphere(Zh)!==!1&&(cu.copy(n).invert(),Jh.copy(t.ray).applyMatrix4(cu),!(this.boundingBox!==null&&Jh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Jh)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(La.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,La),i.x=La.x,i.y=La.y,i.z=La.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ne,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Qh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Vu?this.bindMatrixInverse.copy(this.bindMatrix).invert():Xt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,n=this.geometry;au.fromBufferAttribute(n.attributes.skinIndex,t),ou.fromBufferAttribute(n.attributes.skinWeight,t),e.isVector4?(Pa.copy(e),e.set(0,0,0,0)):(Pa.set(e.x,e.y,e.z,1),e.set(0,0,0)),Pa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=ou.getComponent(r);if(a!==0){let o=au.getComponent(r);lu.copy(Pa).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector(lu,a)}}return e.isVector4&&(e.w=Pa.w),e.applyMatrix4(this.bindMatrixInverse)}},sa=class extends Zi{constructor(){super(),this.isBone=!0,this.type="Bone"}},en=class extends Gi{constructor(t=null,e=1,i=1,n,r,a,o,l,c=Ze,h=Ze,f,d){super(null,a,o,l,c,h,n,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hu=new de,xm=new de,Xa=class s{constructor(t=[],e=[]){this.uuid=or(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Xt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new de)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new de;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:xm;hu.multiplyMatrices(o,e[r]),hu.toArray(i,r*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new en(e,t,t,an,rn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){let r=t.bones[i],a=e[r];a===void 0&&(Xt("Skeleton: No bone found with UUID:",r),a=new sa),this.bones.push(a),this.boneInverses.push(new de().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let n=0,r=e.length;n<r;n++){let a=e[n];t.bones.push(a.uuid);let o=i[n];t.boneInverses.push(o.toArray())}return t}},$s=class extends oe{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Yr=new de,du=new de,tl=[],fu=new Vi,ym=new de,Ia=new be,Da=new pi,Ya=class extends be{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $s(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,ym)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Yr),fu.copy(t.boundingBox).applyMatrix4(Yr),this.boundingBox.union(fu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Yr),Da.copy(t.boundingSphere).applyMatrix4(Yr),this.boundingSphere.union(Da)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Ia.geometry=this.geometry,Ia.material=this.material,Ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Da.copy(this.boundingSphere),Da.applyMatrix4(i),t.ray.intersectsSphere(Da)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Yr),du.multiplyMatrices(i,Yr),Ia.matrixWorld=du,Ia.raycast(t,tl);for(let a=0,o=tl.length;a<o;a++){let l=tl[a];l.instanceId=r,l.object=this,e.push(l)}tl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new $s(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new en(new Float32Array(n*this.count),n,this.count,la,rn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},br=new pi,vm=new zt(.5,.5),el=new O,Ks=class{constructor(t=new Wn,e=new Wn,i=new Wn,n=new Wn,r=new Wn,a=new Wn){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=kn,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],p=r[7],u=r[8],x=r[9],m=r[10],g=r[11],v=r[12],b=r[13],_=r[14],M=r[15];if(n[0].setComponents(c-a,p-h,g-u,M-v).normalize(),n[1].setComponents(c+a,p+h,g+u,M+v).normalize(),n[2].setComponents(c+o,p+f,g+x,M+b).normalize(),n[3].setComponents(c-o,p-f,g-x,M-b).normalize(),i)n[4].setComponents(l,d,m,_).normalize(),n[5].setComponents(c-l,p-d,g-m,M-_).normalize();else if(n[4].setComponents(c-l,p-d,g-m,M-_).normalize(),e===kn)n[5].setComponents(c+l,p+d,g+m,M+_).normalize();else if(e===Qr)n[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),br.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(t){br.center.set(0,0,0);let e=vm.distanceTo(t.center);return br.radius=.7071067811865476+e,br.applyMatrix4(t.matrixWorld),this.intersectsSphere(br)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(el.x=n.normal.x>0?t.max.x:t.min.x,el.y=n.normal.y>0?t.max.y:t.min.y,el.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(el)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uu=new de,Sl=class s{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];uu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Ks),i[n].setFromProjectionMatrix(uu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Ks),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var El=class extends ks{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pu=new de,sd=new na,il=new pi,nl=new O,$a=class extends Zi{constructor(t=new ti,e=new El){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),il.copy(i.boundingSphere),il.applyMatrix4(n),il.radius+=r,t.ray.intersectsSphere(il)===!1)return;pu.copy(n).invert(),sd.copy(t.ray).applyMatrix4(pu);let o=r/n.getMaxScaleOnAxis(),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let u=d,x=p;u<x;u++){let m=c.getX(u);nl.fromBufferAttribute(f,m),mu(nl,m,l,n,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let u=d,x=p;u<x;u++)nl.fromBufferAttribute(f,u),mu(nl,u,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mu(s,t,e,i,n,r,a){let o=sd.distanceSqToPoint(s);if(o<e){let l=new O;sd.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ka=class extends Gi{constructor(t=[],e=Ns,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Ps=class extends Gi{constructor(t,e,i=Yn,n,r,a,o=Ze,l=Ze,c,h=os,f=1){if(h!==os&&h!==fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ea(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Za=class extends Ps{constructor(t,e=Yn,i=Ns,n,r,a=Ze,o=Ze,l,c=os){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ja=class extends Gi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ra=class s extends ti{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,p=0;u("z","y","x",-1,-1,i,e,t,a,r,0),u("z","y","x",1,-1,i,e,-t,a,r,1),u("x","z","y",1,1,t,i,e,n,a,2),u("x","z","y",1,-1,t,i,-e,n,a,3),u("x","y","z",1,-1,t,e,i,n,r,4),u("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new si(c,3)),this.setAttribute("normal",new si(h,3)),this.setAttribute("uv",new si(f,2));function u(x,m,g,v,b,_,M,w,y,S,R){let A=_/y,k=M/S,U=_/2,P=M/2,B=w/2,Y=y+1,q=S+1,z=0,J=0,X=new O;for(let K=0;K<q;K++){let lt=K*k-P;for(let ct=0;ct<Y;ct++){let Bt=ct*A-U;X[x]=Bt*v,X[m]=lt*b,X[g]=B,c.push(X.x,X.y,X.z),X[x]=0,X[m]=0,X[g]=w>0?1:-1,h.push(X.x,X.y,X.z),f.push(ct/y),f.push(1-K/S),z+=1}}for(let K=0;K<S;K++)for(let lt=0;lt<y;lt++){let ct=d+lt+Y*K,Bt=d+lt+Y*(K+1),Z=d+(lt+1)+Y*(K+1),xt=d+(lt+1)+Y*K;l.push(ct,Bt,xt),l.push(Bt,Z,xt),J+=6}o.addGroup(p,J,R),p+=J,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ja=class s extends ti{constructor(t=[new zt(0,-.5),new zt(.5,0),new zt(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=pe(n,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new O,d=new zt,p=new O,u=new O,x=new O,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,p.x=g*1,p.y=-m,p.z=g*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,p.x=g*1,p.y=-m,p.z=g*0,u.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(u)}for(let v=0;v<=e;v++){let b=i+v*h*n,_=Math.sin(b),M=Math.cos(b);for(let w=0;w<=t.length-1;w++){f.x=t[w].x*_,f.y=t[w].y,f.z=t[w].x*M,a.push(f.x,f.y,f.z),d.x=v/e,d.y=w/(t.length-1),o.push(d.x,d.y);let y=l[3*w+0]*_,S=l[3*w+1],R=l[3*w+0]*M;c.push(y,S,R)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){let _=b+v*t.length,M=_,w=_+t.length,y=_+t.length+1,S=_+1;r.push(M,w,S),r.push(y,S,w)}this.setIndex(r),this.setAttribute("position",new si(a,3)),this.setAttribute("uv",new si(o,2)),this.setAttribute("normal",new si(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var pn=class s extends ti{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,f=t/o,d=e/l,p=[],u=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*d-a;for(let b=0;b<c;b++){let _=b*f-r;u.push(_,-v,0),x.push(0,0,1),m.push(b/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let b=v+c*g,_=v+c*(g+1),M=v+1+c*(g+1),w=v+1+c*g;p.push(b,_,w),p.push(_,M,w)}this.setIndex(p),this.setAttribute("position",new si(u,3)),this.setAttribute("normal",new si(x,3)),this.setAttribute("uv",new si(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Qa=class s extends ti{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],h=[],f=t,d=(e-t)/n,p=new O,u=new zt;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){let g=r+m/i*a;p.x=f*Math.cos(g),p.y=f*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),u.x=(p.x/e+1)/2,u.y=(p.y/e+1)/2,h.push(u.x,u.y)}f+=d}for(let x=0;x<n;x++){let m=x*(i+1);for(let g=0;g<i;g++){let v=g+m,b=v,_=v+i+1,M=v+i+2,w=v+1;o.push(b,_,w),o.push(_,M,w)}}this.setIndex(o),this.setAttribute("position",new si(l,3)),this.setAttribute("normal",new si(c,3)),this.setAttribute("uv",new si(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Mr=class s extends ti{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new O,d=new O,p=[],u=[],x=[],m=[];for(let g=0;g<=i;g++){let v=[],b=g/i,_=a+b*o,M=t*Math.cos(_),w=Math.sqrt(t*t-M*M),y=0;g===0&&a===0?y=.5/e:g===i&&l===Math.PI&&(y=-.5/e);for(let S=0;S<=e;S++){let R=S/e,A=n+R*r;f.x=-w*Math.cos(A),f.y=M,f.z=w*Math.sin(A),u.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(R+y,1-b),v.push(c++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<e;v++){let b=h[g][v+1],_=h[g][v],M=h[g+1][v],w=h[g+1][v+1];(g!==0||a>0)&&p.push(b,_,w),(g!==i-1||l<Math.PI)&&p.push(_,M,w)}this.setIndex(p),this.setAttribute("position",new si(u,3)),this.setAttribute("normal",new si(x,3)),this.setAttribute("uv",new si(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ar(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(gu(n))n.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(gu(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Xi(s){let t={};for(let e=0;e<s.length;e++){let i=Ar(s[e]);for(let n in i)t[n]=i[n]}return t}function gu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function _m(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ld(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var kc={clone:Ar,merge:Xi},bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ie=class extends ks{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bm,this.fragmentShader=Mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ar(t.uniforms),this.uniformsGroups=_m(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Wt().setHex(n.value);break;case"v2":this.uniforms[i].value=new zt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new O().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ne().fromArray(n.value);break;case"m3":this.uniforms[i].value=new te().fromArray(n.value);break;case"m4":this.uniforms[i].value=new de().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Tl=class extends Ie{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Zs=class extends ks{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ac,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Al=class extends ks{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Rl=class extends ks{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $r(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function sl(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Js=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Cl=class extends Js{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ed,endingEnd:ed}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case id:r=t,o=2*e-i;break;case nd:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case id:a=t,l=2*i-e;break;case nd:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,u=(i-e)/(n-e),x=u*u,m=x*u,g=-d*m+2*d*x-d*u,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*u+1,b=(-1-p)*m+(1.5+p)*x+.5*u,_=p*m-p*x;for(let M=0;M!==o;++M)r[M]=g*a[h+M]+v*a[c+M]+b*a[l+M]+_*a[f+M];return r}},kl=class extends Js{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},Pl=class extends Js{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Ll=class extends Js{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let u=(i-e)/(n-e),x=1-u;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*u;return r}let d=o*2,p=t-1;for(let u=0;u!==o;++u){let x=a[c+u],m=a[l+u],g=p*d+u*2,v=f[g],b=f[g+1],_=t*d+u*2,M=h[_],w=h[_+1],y=Sm(i,e,v,M,n);r[u]=a0(y,x,b,w,m)}return r}};function a0(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function wm(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Sm(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=a0(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=wm(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var mn=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$r(e,this.TimeBufferType),this.values=$r(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:$r(t.times,Array),values:$r(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),sl(t.settings)&&(i.settings={inTangents:$r(t.settings.inTangents,Array),outTangents:$r(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ll(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Na:e=this.InterpolantFactoryMethodDiscrete;break;case yl:e=this.InterpolantFactoryMethodLinear;break;case ll:e=this.InterpolantFactoryMethodSmooth;break;case td:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Na;case this.InterpolantFactoryMethodLinear:return yl;case this.InterpolantFactoryMethodSmooth:return ll;case this.InterpolantFactoryMethodBezier:return td}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;sl(this.settings)&&(xu(this.settings.inTangents,t),xu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;sl(this.settings)&&(yu(this.settings.inTangents,t),yu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Jp(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ll,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let f=o*i,d=f-i,p=f+i;for(let u=0;u!==i;++u){let x=e[f+u];if(x!==e[d+u]||x!==e[p+u]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,d=a*i;for(let p=0;p!==i;++p)e[d+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,sl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function xu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function yu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=yl;var js=class extends mn{constructor(t,e,i){super(t,e,i)}};js.prototype.ValueTypeName="bool";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=Na;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends mn{constructor(t,e,i,n){super(t,e,i,n)}};Il.prototype.ValueTypeName="color";var Dl=class extends mn{constructor(t,e,i,n){super(t,e,i,n)}};Dl.prototype.ValueTypeName="number";var Nl=class extends Js{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Li.slerpFlat(r,0,a,c-o,a,c,l);return r}},to=class extends mn{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Nl(this.times,this.values,this.getValueSize(),t)}};to.prototype.ValueTypeName="quaternion";to.prototype.InterpolantFactoryMethodSmooth=void 0;var Qs=class extends mn{constructor(t,e,i){super(t,e,i)}};Qs.prototype.ValueTypeName="string";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=Na;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends mn{constructor(t,e,i,n){super(t,e,i,n)}};Ul.prototype.ValueTypeName="vector";var Ol=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],u=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},o0=new Ol,Fl=class{constructor(t){this.manager=t!==void 0?t:o0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Fl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bl=class extends Zi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var jh=new de,vu=new O,_u=new O,zl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ks,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;vu.setFromMatrixPosition(t.matrixWorld),e.position.copy(vu),_u.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_u),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){jh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(jh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===Qr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(jh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},rl=new O,al=new Li,ss=new O,wr=class extends Zi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(rl,al,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rl,al,ss.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(rl,al,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rl,al,ss.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Xs=new O,bu=new zt,Mu=new zt,Pi=class extends wr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ah*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vl*2*Math.atan(Math.tan(Ah*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xs.x,Xs.y).multiplyScalar(-t/Xs.z),Xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xs.x,Xs.y).multiplyScalar(-t/Xs.z)}getViewSize(t,e){return this.getViewBounds(t,bu,Mu),e.subVectors(Mu,bu)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ah*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ls=class extends wr{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rd=class extends zl{constructor(){super(new Ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tr=class extends Bl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zi.DEFAULT_UP),this.updateMatrix(),this.target=new Zi,this.shadow=new rd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var cs=class extends ti{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},er=class extends Ys{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Kr=-90,Zr=1,ir=class extends Zi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Pi(Kr,Zr,t,e);n.layers=this.layers,this.add(n);let r=new Pi(Kr,Zr,t,e);r.layers=this.layers,this.add(r);let a=new Pi(Kr,Zr,t,e);a.layers=this.layers,this.add(a);let o=new Pi(Kr,Zr,t,e);o.layers=this.layers,this.add(o);let l=new Pi(Kr,Zr,t,e);l.layers=this.layers,this.add(l);let c=new Pi(Kr,Zr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===kn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,p),t.xr.enabled=u,i.texture.needsPMREMUpdate=!0}},Hl=class extends Pi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Id="\\[\\]\\.:\\/",Em=new RegExp("["+Id+"]","g"),Dd="[^"+Id+"]",Tm="[^"+Id.replace("\\.","")+"]",Am=/((?:WC+[\/:])*)/.source.replace("WC",Dd),Rm=/(WCOD+)?/.source.replace("WCOD",Tm),Cm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dd),km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dd),Pm=new RegExp("^"+Am+Rm+Cm+km+"$"),Lm=["material","materials","bones","map"],ol=["__proto__","constructor","prototype"],ad=class{constructor(t,e,i){let n=i||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Be=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Em,"")}static parseTrackName(t){let e=Pm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Lm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ol.includes(i)||ol.includes(e.objectIndex)||ol.includes(n)||ol.includes(r)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=ad;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s2=new Float32Array(1);var zd=class zd{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};zd.prototype.isMatrix2=!0;var od=zd;function Nd(s,t,e,i){let n=Im(i);switch(e){case Ed:return s*t;case la:return s*t/n.components*n.byteLength;case $l:return s*t/n.components*n.byteLength;case rr:return s*t*2/n.components*n.byteLength;case Kl:return s*t*2/n.components*n.byteLength;case Td:return s*t*3/n.components*n.byteLength;case an:return s*t*4/n.components*n.byteLength;case Zl:return s*t*4/n.components*n.byteLength;case ro:case ao:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case oo:case lo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case jl:case tc:return Math.max(s,16)*Math.max(t,8)/4;case Jl:case Ql:return Math.max(s,8)*Math.max(t,8)/2;case ec:case ic:case sc:case rc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case nc:case co:case ac:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case oc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case lc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case cc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case hc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case dc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case fc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case uc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case pc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case mc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case gc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case xc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case yc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case vc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case _c:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case bc:case Mc:case wc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Sc:case Ec:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ho:case Tc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Im(s){switch(s){case sn:case bd:return{byteLength:1,components:1};case oa:case Md:case qi:return{byteLength:2,components:1};case Xl:case Yl:return{byteLength:2,components:4};case Yn:case ql:case rn:return{byteLength:4,components:1};case wd:case Sd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function C0(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Nm(s){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,d=h.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,h,f),l.onUploadCallback();let u;if(h instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)u=s.HALF_FLOAT;else if(h instanceof Uint16Array)u=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=s.SHORT;else if(h instanceof Uint32Array)u=s.UNSIGNED_INT;else if(h instanceof Int32Array)u=s.INT;else if(h instanceof Int8Array)u=s.BYTE;else if(h instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let f=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,f);else{d.sort(n);let p=0;for(let u=1;u<d.length;u++){let x=d[p],m=d[u];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++p,d[p]=m)}d.length=p+1;for(let u=0,x=d.length;u<x;u++){let m=d[u];s.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Om=`#ifdef USE_ALPHAHASH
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
#endif`,Fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gm=`#ifdef USE_AOMAP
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
#endif`,Vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wm=`#ifdef USE_BATCHING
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
#endif`,qm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$m=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Km=`#ifdef USE_IRIDESCENCE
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
#endif`,Zm=`#ifdef USE_BUMPMAP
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rg=`#define PI 3.141592653589793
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
} // validated`,ag=`vec3 transformedNormal = objectNormal;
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
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dg="gl_FragColor = linearToOutputTexel( gl_FragColor );",fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ug=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_g=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mg=`#ifdef USE_GRADIENTMAP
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
}`,wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ag=`#ifdef USE_ANISOTROPY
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
#endif`,Rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lg=`PhysicalMaterial material;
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
#endif`,Ig=`uniform sampler2D dfgLUT;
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
}`,Dg=`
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
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Og=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qg=`#if defined( USE_POINTS_UV )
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
#endif`,Xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`#ifdef USE_MORPHTARGETS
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
#endif`,jg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,s1=`#ifdef USE_NORMALMAP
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
#endif`,r1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_1=`float getShadowMask() {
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
}`,b1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M1=`#ifdef USE_SKINNING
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
#endif`,w1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S1=`#ifdef USE_SKINNING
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
#endif`,E1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C1=`#ifdef USE_TRANSMISSION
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
#endif`,k1=`#ifdef USE_TRANSMISSION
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,N1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U1=`uniform sampler2D t2D;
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
}`,O1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F1=`uniform float backgroundBlurriness;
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`#include <common>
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
}`,G1=`#if DEPTH_PACKING == 3200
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
}`,V1=`#define DISTANCE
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
}`,W1=`#define DISTANCE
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
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`uniform float scale;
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
}`,$1=`uniform vec3 diffuse;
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
}`,K1=`#include <common>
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
}`,Z1=`uniform vec3 diffuse;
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
}`,J1=`#define LAMBERT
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
}`,j1=`#define LAMBERT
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
}`,Q1=`#define MATCAP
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
}`,tx=`#define MATCAP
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
}`,ex=`#define NORMAL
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
}`,ix=`#define NORMAL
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
}`,nx=`#define PHONG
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
}`,sx=`#define PHONG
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
}`,rx=`#define STANDARD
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
}`,ax=`#define STANDARD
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
}`,ox=`#define TOON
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
}`,lx=`#define TOON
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
}`,cx=`uniform float size;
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
}`,hx=`uniform vec3 diffuse;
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
}`,dx=`#include <common>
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
}`,fx=`uniform vec3 color;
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
}`,ux=`uniform float rotation;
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
}`,px=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:Um,alphahash_pars_fragment:Om,alphamap_fragment:Fm,alphamap_pars_fragment:Bm,alphatest_fragment:zm,alphatest_pars_fragment:Hm,aomap_fragment:Gm,aomap_pars_fragment:Vm,batching_pars_vertex:Wm,batching_vertex:qm,begin_vertex:Xm,beginnormal_vertex:Ym,bsdfs:$m,iridescence_fragment:Km,bumpmap_pars_fragment:Zm,clipping_planes_fragment:Jm,clipping_planes_pars_fragment:jm,clipping_planes_pars_vertex:Qm,clipping_planes_vertex:tg,color_fragment:eg,color_pars_fragment:ig,color_pars_vertex:ng,color_vertex:sg,common:rg,defaultnormal_vertex:ag,displacementmap_pars_vertex:og,displacementmap_vertex:lg,emissivemap_fragment:cg,emissivemap_pars_fragment:hg,colorspace_fragment:dg,colorspace_pars_fragment:fg,envmap_fragment:ug,envmap_common_pars_fragment:pg,envmap_pars_fragment:mg,envmap_pars_vertex:gg,envmap_physical_pars_fragment:Ag,envmap_vertex:xg,fog_vertex:yg,fog_pars_vertex:vg,fog_fragment:_g,fog_pars_fragment:bg,gradientmap_pars_fragment:Mg,lightmap_pars_fragment:wg,lights_lambert_fragment:Sg,lights_lambert_pars_fragment:Eg,lights_pars_begin:Tg,lights_toon_fragment:Rg,lights_toon_pars_fragment:Cg,lights_phong_fragment:kg,lights_phong_pars_fragment:Pg,lights_physical_fragment:Lg,lights_physical_pars_fragment:Ig,lights_fragment_begin:Dg,lights_fragment_maps:Ng,lights_fragment_end:Ug,lightprobes_pars_fragment:Og,logdepthbuf_fragment:Fg,logdepthbuf_pars_fragment:Bg,logdepthbuf_pars_vertex:zg,logdepthbuf_vertex:Hg,map_fragment:Gg,map_pars_fragment:Vg,map_particle_fragment:Wg,map_particle_pars_fragment:qg,metalnessmap_fragment:Xg,metalnessmap_pars_fragment:Yg,morphinstance_vertex:$g,morphcolor_vertex:Kg,morphnormal_vertex:Zg,morphtarget_pars_vertex:Jg,morphtarget_vertex:jg,normal_fragment_begin:Qg,normal_fragment_maps:t1,normal_pars_fragment:e1,normal_pars_vertex:i1,normal_vertex:n1,normalmap_pars_fragment:s1,clearcoat_normal_fragment_begin:r1,clearcoat_normal_fragment_maps:a1,clearcoat_pars_fragment:o1,iridescence_pars_fragment:l1,opaque_fragment:c1,packing:h1,premultiplied_alpha_fragment:d1,project_vertex:f1,dithering_fragment:u1,dithering_pars_fragment:p1,roughnessmap_fragment:m1,roughnessmap_pars_fragment:g1,shadowmap_pars_fragment:x1,shadowmap_pars_vertex:y1,shadowmap_vertex:v1,shadowmask_pars_fragment:_1,skinbase_vertex:b1,skinning_pars_vertex:M1,skinning_vertex:w1,skinnormal_vertex:S1,specularmap_fragment:E1,specularmap_pars_fragment:T1,tonemapping_fragment:A1,tonemapping_pars_fragment:R1,transmission_fragment:C1,transmission_pars_fragment:k1,uv_pars_fragment:P1,uv_pars_vertex:L1,uv_vertex:I1,worldpos_vertex:D1,background_vert:N1,background_frag:U1,backgroundCube_vert:O1,backgroundCube_frag:F1,cube_vert:B1,cube_frag:z1,depth_vert:H1,depth_frag:G1,distance_vert:V1,distance_frag:W1,equirect_vert:q1,equirect_frag:X1,linedashed_vert:Y1,linedashed_frag:$1,meshbasic_vert:K1,meshbasic_frag:Z1,meshlambert_vert:J1,meshlambert_frag:j1,meshmatcap_vert:Q1,meshmatcap_frag:tx,meshnormal_vert:ex,meshnormal_frag:ix,meshphong_vert:nx,meshphong_frag:sx,meshphysical_vert:rx,meshphysical_frag:ax,meshtoon_vert:ox,meshtoon_frag:lx,points_vert:cx,points_frag:hx,shadow_vert:dx,shadow_frag:fx,sprite_vert:ux,sprite_frag:px},Rr=class extends ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Ka(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ra(5,5,5),r=new Ie({name:"CubemapFromEquirect",uniforms:Ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gi,blending:Er});r.uniforms.tEquirect.value=e;let a=new be(n,r),o=e.minFilter;return e.minFilter===Wi&&(e.minFilter=ze),new ir(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Ic=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ir(1,10,null),this._boxMesh=new be(new ra(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ns||t.mapping===sr?(this._cubemapMaterial===null&&(this._cubemapMaterial=c0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=l0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=c0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=l0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Dc(s,t,e){return new Rr(s,{minFilter:Wi,generateMipmaps:t,type:qi,colorSpace:Ua,depthBuffer:e})}function ha(s,t,e){return new Ie({name:s,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:gi,blending:Er,depthTest:!1,depthWrite:!1})}function l0(s){return ha(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function c0(s){return ha(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var mx=256,h0=256,gx=512,Vd=class{constructor(t){this._cubeMapGenerator=new Ic(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Rc(6/r),16),mx),o=Math.min(2*a,h0),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Dc(a,!1,!1),i.texture.minFilter=ze);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=xx());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===Ns||t.mapping===sr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Rc(n),h0),gx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Dc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function xx(){return ha("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var vt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},ps={basic:{uniforms:Xi([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:Xi([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:Xi([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:Xi([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:Xi([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:Xi([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:Xi([vt.points,vt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:Xi([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:Xi([vt.common,vt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:Xi([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:Xi([vt.sprite,vt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:Xi([vt.common,vt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:Xi([vt.lights,vt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};ps.physical={uniforms:Xi([ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Pc={r:0,b:0,g:0},yx=new de,k0=new te;k0.set(-1,0,0,0,1,0,0,0,1);function vx(s,t,e,i,n,r){let a=new Wt(0),o=n===!0?0:1,l,c,h=null,f=0,d=null,p=new WeakMap,u=null;function x(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){let y=w.mapping;(y===Ns||y===sr||y===no||y===so)&&M.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(M):w=t.get(w)}return w}function m(M){let w=M.background,y=p.get(M);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},p.set(M,y));let S=M.backgroundBlurriness;if(y.texture!==w||y.version!==w.pmremVersion||y.blurriness!==S){let R=w.image;if(!(R&&(w.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;u===null&&(u=new Vd(s)),y.renderTarget=u.fromTexture(w,S,y.renderTarget),y.texture!==w&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),w.addEventListener("dispose",y.onTextureDispose),y.texture=w),y.version=w.pmremVersion,y.blurriness=S}return y.renderTarget.texture}function g(M){let w=!1,y=x(M);y===null?b(a,o):y&&y.isColor&&(b(y,1),w=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(M,w){let y=x(w);y&&y.isCubeTexture?(c===void 0&&(c=new be(new ra(1,1,1),new Ie({name:"BackgroundCubeMaterial",uniforms:Ar(ps.backgroundCube.uniforms),vertexShader:ps.backgroundCube.vertexShader,fragmentShader:ps.backgroundCube.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yx.makeRotationFromEuler(w.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(k0),c.material.toneMapped=ye.getTransfer(y.colorSpace)!==Pe,(h!==y||f!==y.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,d=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new be(new pn(2,2),new Ie({name:"BackgroundMaterial",uniforms:Ar(ps.background.uniforms),vertexShader:ps.background.vertexShader,fragmentShader:ps.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ye.getTransfer(y.colorSpace)!==Pe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,d=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function b(M,w){M.getRGB(Pc,Ld(s)),e.buffers.color.setClear(Pc.r,Pc.g,Pc.b,w,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return a},setClearColor:function(M,w=1){a.set(M),o=w,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,b(a,o)},render:g,addToRenderList:v,dispose:_}}function _x(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(k,U,P,B,Y){let q=!1,z=f(k,B,P,U);r!==z&&(r=z,c(r.object)),q=p(k,B,P,Y),q&&u(k,B,P,Y),Y!==null&&t.update(Y,s.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,_(k,U,P,B),Y!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return s.createVertexArray()}function c(k){return s.bindVertexArray(k)}function h(k){return s.deleteVertexArray(k)}function f(k,U,P,B){let Y=B.wireframe===!0,q=i[U.id];q===void 0&&(q={},i[U.id]=q);let z=k.isInstancedMesh===!0?k.id:0,J=q[z];J===void 0&&(J={},q[z]=J);let X=J[P.id];X===void 0&&(X={},J[P.id]=X);let K=X[Y];return K===void 0&&(K=d(l()),X[Y]=K),K}function d(k){let U=[],P=[],B=[];for(let Y=0;Y<e;Y++)U[Y]=0,P[Y]=0,B[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:P,attributeDivisors:B,object:k,attributes:{},index:null}}function p(k,U,P,B){let Y=r.attributes,q=U.attributes,z=0,J=P.getAttributes();for(let X in J)if(J[X].location>=0){let lt=Y[X],ct=q[X];if(ct===void 0&&(X==="instanceMatrix"&&k.instanceMatrix&&(ct=k.instanceMatrix),X==="instanceColor"&&k.instanceColor&&(ct=k.instanceColor)),lt===void 0||lt.attribute!==ct||ct&&lt.data!==ct.data)return!0;z++}return r.attributesNum!==z||r.index!==B}function u(k,U,P,B){let Y={},q=U.attributes,z=0,J=P.getAttributes();for(let X in J)if(J[X].location>=0){let lt=q[X];lt===void 0&&(X==="instanceMatrix"&&k.instanceMatrix&&(lt=k.instanceMatrix),X==="instanceColor"&&k.instanceColor&&(lt=k.instanceColor));let ct={};ct.attribute=lt,lt&&lt.data&&(ct.data=lt.data),Y[X]=ct,z++}r.attributes=Y,r.attributesNum=z,r.index=B}function x(){let k=r.newAttributes;for(let U=0,P=k.length;U<P;U++)k[U]=0}function m(k){g(k,0)}function g(k,U){let P=r.newAttributes,B=r.enabledAttributes,Y=r.attributeDivisors;P[k]=1,B[k]===0&&(s.enableVertexAttribArray(k),B[k]=1),Y[k]!==U&&(s.vertexAttribDivisor(k,U),Y[k]=U)}function v(){let k=r.newAttributes,U=r.enabledAttributes;for(let P=0,B=U.length;P<B;P++)U[P]!==k[P]&&(s.disableVertexAttribArray(P),U[P]=0)}function b(k,U,P,B,Y,q,z){z===!0?s.vertexAttribIPointer(k,U,P,Y,q):s.vertexAttribPointer(k,U,P,B,Y,q)}function _(k,U,P,B){x();let Y=B.attributes,q=P.getAttributes(),z=U.defaultAttributeValues;for(let J in q){let X=q[J];if(X.location>=0){let K=Y[J];if(K===void 0&&(J==="instanceMatrix"&&k.instanceMatrix&&(K=k.instanceMatrix),J==="instanceColor"&&k.instanceColor&&(K=k.instanceColor)),K!==void 0){let lt=K.normalized,ct=K.itemSize,Bt=t.get(K);if(Bt===void 0)continue;let Z=Bt.buffer,xt=Bt.type,St=Bt.bytesPerElement,Mt=xt===s.INT||xt===s.UNSIGNED_INT||K.gpuType===ql;if(K.isInterleavedBufferAttribute){let ht=K.data,qt=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,We=K.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let Yt=0;Yt<X.locationSize;Yt++)g(X.location+Yt,ht.meshPerAttribute);k.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Yt=0;Yt<X.locationSize;Yt++)m(X.location+Yt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Yt=0;Yt<X.locationSize;Yt++)b(X.location+Yt,ct/X.locationSize,xt,lt,qt*St,(We+ct/X.locationSize*Yt)*St,Mt)}else{if(K.isInstancedBufferAttribute){for(let ht=0;ht<X.locationSize;ht++)g(X.location+ht,K.meshPerAttribute);k.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ht=0;ht<X.locationSize;ht++)m(X.location+ht);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let ht=0;ht<X.locationSize;ht++)b(X.location+ht,ct/X.locationSize,xt,lt,ct*St,ct/X.locationSize*ht*St,Mt)}}else if(z!==void 0){let lt=z[J];if(lt!==void 0)switch(lt.length){case 2:s.vertexAttrib2fv(X.location,lt);break;case 3:s.vertexAttrib3fv(X.location,lt);break;case 4:s.vertexAttrib4fv(X.location,lt);break;default:s.vertexAttrib1fv(X.location,lt)}}}}v()}function M(){R();for(let k in i){let U=i[k];for(let P in U){let B=U[P];for(let Y in B){let q=B[Y];for(let z in q)h(q[z].object),delete q[z];delete B[Y]}}delete i[k]}}function w(k){if(i[k.id]===void 0)return;let U=i[k.id];for(let P in U){let B=U[P];for(let Y in B){let q=B[Y];for(let z in q)h(q[z].object),delete q[z];delete B[Y]}}delete i[k.id]}function y(k){for(let U in i){let P=i[U];for(let B in P){let Y=P[B];if(Y[k.id]===void 0)continue;let q=Y[k.id];for(let z in q)h(q[z].object),delete q[z];delete Y[k.id]}}}function S(k){for(let U in i){let P=i[U],B=k.isInstancedMesh===!0?k.id:0,Y=P[B];if(Y!==void 0){for(let q in Y){let z=Y[q];for(let J in z)h(z[J].object),delete z[J];delete Y[q]}delete P[B],Object.keys(P).length===0&&delete i[U]}}}function R(){A(),a=!0,r!==n&&(r=n,c(r.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function bx(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Mx(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(y){return!(y!==an&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let S=y===qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==sn&&y!==rn&&!S&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Xt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:u,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:_,maxSamples:M,samples:w}}function wx(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Wn,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||i!==0||n;return n=d,i=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,p){let u=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=s.get(f);if(!n||u===null||u.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,b=v*4,_=g.clippingState||null;l.value=_,_=h(u,d,b,p);for(let M=0;M!==b;++M)_[M]=e[M];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,p,u){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,u!==!0||m===null){let g=p+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,_=p;b!==x;++b,_+=4)a.copy(f[b]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var d0=256,Sx=3,Ex=20,P0=256,L0=16,Tx=3,Ax=new O,Rx=new Wt,lr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ic(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=Ax}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,u=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Rx));let m=new ir(i,n,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=u,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(d0,Rc(t))}_fromTexture(t,e){t.mapping===Ns||t.mapping===sr?this._setSize(t.image.length===0?d0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Dc(t,!1,!1),i=Math.log2(t)-Sx;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Dc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Cx(),this._integrationMaterial=kx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/L0);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-Tx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(P0*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Px());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Cx(){return ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${P0}u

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
	`)}function kx(){return ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:L0}},`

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
	`)}function Px(){return ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ex}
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
	`)}function Lx(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===no||p===so)if(t.has(d)){let u=t.get(d).texture;return o(u,d.mapping)}else{let u=d.image;if(u&&u.height>0){let x=new Rr(u.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,u=p===no||p===so,x=p===Ns||p===sr;if(u||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new lr(s)),m=u?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return u&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new lr(s)),m=u?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,p){return p===no?d.mapping=Ns:p===so&&(d.mapping=sr),d}function l(d){let p=0,u=6;for(let x=0;x<u;x++)d[x]!==void 0&&p++;return p===u}function c(d){let p=d.target;p.removeEventListener("dispose",c);let u=t.get(p);u!==void 0&&(t.delete(p),u.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let u=e.get(p);u!==void 0&&(e.delete(p),u.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:f}}function Ix(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&rs("WebGLRenderer: "+i+" extension not supported."),n}}}function Dx(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(u=>delete n[u]);function o(u){l(u.target)}function l(u){u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete n[u.id],a.unregister(u);let x=r.get(u);x&&(t.remove(x),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function c(u,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(u){let x=u.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function f(u){let x=u.index,m=u.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,b=m.count>=65535?Wa:Va,_=new b(Math.ceil(v/3)*6,1),M=_.array;if(x!==null){let y=x.array;g=x.version;for(let S=0,R=0;S<v;S+=3){let A=y[S+0],k=y[S+1],U=y[S+2];M[R++]=A,M[R++]=k,M[R++]=k,M[R++]=U,M[R++]=U,M[R++]=A}}else{g=m.version;for(let y=0,S=0;y<v;y+=3){let R=y+0,A=y+1,k=y+2;M[S++]=R,M[S++]=A,M[S++]=A,M[S++]=k,M[S++]=k,M[S++]=R}}_.version=g;let w=r.get(u);w&&t.remove(w),r.set(u,_)}function d(u){let x=r.get(u);if(x){let m=u.index;m!==null&&x.version<m.version&&f(u)}else f(u);return r.get(u)}function p(){for(let u in n){let x=n[u].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function Nx(s,t,e){let i;function n(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){s.drawElements(i,d,r,f*a),e.update(d,i,1)}function c(f,d,p){p!==0&&(s.drawElementsInstanced(i,d,r,f*a,p),e.update(d,i,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,p);let x=0;for(let m=0;m<p;m++)x+=d[m];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ux(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Zt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Ox(s,t,e){let i=new WeakMap,n=new ne;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==f){let R=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,u=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;p===!0&&(b=1),u===!0&&(b=2),x===!0&&(b=3);let _=o.attributes.position.count*b,M=1;_>t.maxTextureSize&&(M=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*M*4*f),y=new za(w,_,M,f);y.type=rn,y.needsUpdate=!0;let S=b*4;for(let A=0;A<f;A++){let k=m[A],U=g[A],P=v[A],B=_*M*4*A;for(let Y=0;Y<k.count;Y++){let q=Y*S;p===!0&&(n.fromBufferAttribute(k,Y),w[B+q+0]=n.x,w[B+q+1]=n.y,w[B+q+2]=n.z,w[B+q+3]=0),u===!0&&(n.fromBufferAttribute(U,Y),w[B+q+4]=n.x,w[B+q+5]=n.y,w[B+q+6]=n.z,w[B+q+7]=0),x===!0&&(n.fromBufferAttribute(P,Y),w[B+q+8]=n.x,w[B+q+9]=n.y,w[B+q+10]=n.z,w[B+q+11]=P.itemSize===4?n.w:1)}}d={count:f,texture:y,size:new zt(_,M)},i.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let u=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",u),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Fx(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Bx={[ud]:"LINEAR_TONE_MAPPING",[pd]:"REINHARD_TONE_MAPPING",[md]:"CINEON_TONE_MAPPING",[io]:"ACES_FILMIC_TONE_MAPPING",[xd]:"AGX_TONE_MAPPING",[yd]:"NEUTRAL_TONE_MAPPING",[gd]:"CUSTOM_TONE_MAPPING"};function zx(s,t,e,i,n,r){let a=new ui(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ti;h.setAttribute("position",new si([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new si([0,2,0,0,2,0],2));let f=new Tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new be(h,f),p=new Ls(-1,1,1,-1,0,1),u=null,x=null,m=!1,g,v=null,b=[],_=!1,M=performance.now();this.setSize=function(w,y){a.setSize(w,y),o!==null&&o.setSize(w,y),l!==null&&l.setSize(w,y);for(let S=0;S<b.length;S++){let R=b[S];R.setSize&&R.setSize(w,y)}},this.setEffects=function(w){b=w,_=b.length>0&&b[0].isRenderPass===!0;let y=a.width,S=a.height;b.length>0&&o===null&&(o=new ui(y,S,{type:qi,depthBuffer:!1,stencilBuffer:!1}),l=new ui(y,S,{type:qi,depthBuffer:!1,stencilBuffer:!1}));let R=n===!0&&b.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Ps(y,S),r===!0&&(c.format=fs,c.type=Tr)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<b.length;A++){let k=b[A];k.setSize&&k.setSize(y,S),R&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(w,y){if(m||w.toneMapping===nn&&b.length===0)return!1;if(v=y,y!==null){let S=y.width,R=y.height;(a.width!==S||a.height!==R)&&this.setSize(S,R)}return _===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=nn,!0},this.hasRenderPass=function(){return _},this.end=function(w){w.toneMapping=g,m=!0;let y=performance.now(),S=(y-M)/1e3;M=y;let R=a,A=o;for(let k=0;k<b.length;k++){let U=b[k];U.enabled!==!1&&(U.render(w,A,R,S),U.needsSwap!==!1&&(R=A,A=A===o?l:o))}if(u!==w.outputColorSpace||x!==w.toneMapping){u=w.outputColorSpace,x=w.toneMapping,f.defines={},ye.getTransfer(u)===Pe&&(f.defines.SRGB_TRANSFER="");let k=Bx[x];k&&(f.defines[k]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,w.setRenderTarget(v),w.render(d,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var I0=new Gi,D0=new Ps(1,1),N0=new Za(1),U0=new za,O0=new Ml,F0=new Ka,f0=[],u0=[],p0=new Float32Array(16),m0=new Float32Array(9),g0=new Float32Array(4);function da(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=f0[n];if(r===void 0&&(r=new Float32Array(n),f0[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function xi(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function yi(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Uc(s,t){let e=u0[t];e===void 0&&(e=new Int32Array(t),u0[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Hx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Gx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xi(e,t))return;s.uniform2fv(this.addr,t),yi(e,t)}}function Vx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xi(e,t))return;s.uniform3fv(this.addr,t),yi(e,t)}}function Wx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xi(e,t))return;s.uniform4fv(this.addr,t),yi(e,t)}}function qx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(xi(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),yi(e,t)}else{if(xi(e,i))return;g0.set(i),s.uniformMatrix2fv(this.addr,!1,g0),yi(e,i)}}function Xx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(xi(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),yi(e,t)}else{if(xi(e,i))return;m0.set(i),s.uniformMatrix3fv(this.addr,!1,m0),yi(e,i)}}function Yx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(xi(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),yi(e,t)}else{if(xi(e,i))return;p0.set(i),s.uniformMatrix4fv(this.addr,!1,p0),yi(e,i)}}function $x(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Kx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xi(e,t))return;s.uniform2iv(this.addr,t),yi(e,t)}}function Zx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xi(e,t))return;s.uniform3iv(this.addr,t),yi(e,t)}}function Jx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xi(e,t))return;s.uniform4iv(this.addr,t),yi(e,t)}}function jx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Qx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xi(e,t))return;s.uniform2uiv(this.addr,t),yi(e,t)}}function ty(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xi(e,t))return;s.uniform3uiv(this.addr,t),yi(e,t)}}function ey(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xi(e,t))return;s.uniform4uiv(this.addr,t),yi(e,t)}}function Oc(s){return s.version===0&&(s.compareFunction=Cd,s.needsUpdate=!0),s}function iy(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Oc(D0):r=I0,e.setTexture2D(t||r,n)}function ny(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||O0,n)}function sy(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Oc(N0):r=F0,e.setTextureCube(t||r,n)}function ry(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||U0,n)}function ay(s){switch(s){case 5126:return Hx;case 35664:return Gx;case 35665:return Vx;case 35666:return Wx;case 35674:return qx;case 35675:return Xx;case 35676:return Yx;case 5124:case 35670:return $x;case 35667:case 35671:return Kx;case 35668:case 35672:return Zx;case 35669:case 35673:return Jx;case 5125:return jx;case 36294:return Qx;case 36295:return ty;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return iy;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return sy;case 36289:case 36303:case 36311:case 36292:return ry}}function oy(s,t){s.uniform1fv(this.addr,t)}function ly(s,t){let e=da(t,this.size,2);s.uniform2fv(this.addr,e)}function cy(s,t){let e=da(t,this.size,3);s.uniform3fv(this.addr,e)}function hy(s,t){let e=da(t,this.size,4);s.uniform4fv(this.addr,e)}function dy(s,t){let e=da(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function fy(s,t){let e=da(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function uy(s,t){let e=da(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function py(s,t){s.uniform1iv(this.addr,t)}function my(s,t){s.uniform2iv(this.addr,t)}function gy(s,t){s.uniform3iv(this.addr,t)}function xy(s,t){s.uniform4iv(this.addr,t)}function yy(s,t){s.uniform1uiv(this.addr,t)}function vy(s,t){s.uniform2uiv(this.addr,t)}function _y(s,t){s.uniform3uiv(this.addr,t)}function by(s,t){s.uniform4uiv(this.addr,t)}function My(s,t,e){let i=this.cache,n=t.length,r=Uc(e,n);xi(i,r)||(s.uniform1iv(this.addr,r),yi(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Oc(D0):a=I0;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function wy(s,t,e){let i=this.cache,n=t.length,r=Uc(e,n);xi(i,r)||(s.uniform1iv(this.addr,r),yi(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||O0,r[a])}function Sy(s,t,e){let i=this.cache,n=t.length,r=Uc(e,n);xi(i,r)||(s.uniform1iv(this.addr,r),yi(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Oc(N0):a=F0;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Ey(s,t,e){let i=this.cache,n=t.length,r=Uc(e,n);xi(i,r)||(s.uniform1iv(this.addr,r),yi(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||U0,r[a])}function Ty(s){switch(s){case 5126:return oy;case 35664:return ly;case 35665:return cy;case 35666:return hy;case 35674:return dy;case 35675:return fy;case 35676:return uy;case 5124:case 35670:return py;case 35667:case 35671:return my;case 35668:case 35672:return gy;case 35669:case 35673:return xy;case 5125:return yy;case 36294:return vy;case 36295:return _y;case 36296:return by;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return wy;case 35680:case 36300:case 36308:case 36293:return Sy;case 36289:case 36303:case 36311:case 36292:return Ey}}var Wd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ay(e.type)}},qd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ty(e.type)}},Xd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Hd=/(\w+)(\])?(\[|\.)?/g;function x0(s,t){s.seq.push(t),s.map[t.id]=t}function Ay(s,t,e){let i=s.name,n=i.length;for(Hd.lastIndex=0;;){let r=Hd.exec(i),a=Hd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){x0(e,c===void 0?new Wd(o,s,t):new qd(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new Xd(o),x0(e,f)),e=f}}}var ca=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ay(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function y0(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Ry=37297,Cy=0;function ky(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var v0=new te;function Py(s){ye._getMatrix(v0,ye.workingColorSpace,s);let t=`mat3( ${v0.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(s)){case Oa:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function _0(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ky(s.getShaderSource(t),o)}else return r}function Ly(s,t){let e=Py(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Iy={[ud]:"Linear",[pd]:"Reinhard",[md]:"Cineon",[io]:"ACESFilmic",[xd]:"AgX",[yd]:"Neutral",[gd]:"Custom"};function Dy(s,t){let e=Iy[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Lc=new O;function Ny(){ye.getLuminanceCoefficients(Lc);let s=Lc.x.toFixed(4),t=Lc.y.toFixed(4),e=Lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function Oy(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Fy(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function uo(s){return s!==""}function b0(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function M0(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var By=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yd(s){return s.replace(By,zy)}function zy(s,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Yd(e)}var Hy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function w0(s){return s.replace(Hy,Gy)}function Gy(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function S0(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Vy={[Sr]:"SHADOWMAP_TYPE_PCF",[aa]:"SHADOWMAP_TYPE_VSM"};function Wy(s){return Vy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var qy={[sr]:"ENVMAP_MODE_REFRACTION"};function Xy(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":qy[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Yy={[fd]:"ENVMAP_BLENDING_MULTIPLY",[Hu]:"ENVMAP_BLENDING_MIX",[Gu]:"ENVMAP_BLENDING_ADD"};function $y(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Yy[s.combine]||"ENVMAP_BLENDING_NONE"}function Ky(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Wy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Xy(e),f=$y(e),d=Uy(e),p=Oy(r),u=n.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(uo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(uo).join(`
`),m.length>0&&(m+=`
`)):(x=[S0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),m=[S0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==nn?"#define TONE_MAPPING":"",e.toneMapping!==nn?re.tonemapping_pars_fragment:"",e.toneMapping!==nn?Dy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,Ly("linearToOutputTexel",e.outputColorSpace),Ny(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(uo).join(`
`)),a=Yd(a),a=b0(a,e),a=M0(a,e),o=Yd(o),o=b0(o,e),o=M0(o,e),a=w0(a),o=w0(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,b=g+m+o,_=y0(n,n.VERTEX_SHADER,v),M=y0(n,n.FRAGMENT_SHADER,b);n.attachShader(u,_),n.attachShader(u,M),e.index0AttributeName!==void 0?n.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(u,0,"position"),n.linkProgram(u);function w(A){if(s.debug.checkShaderErrors){let k=n.getProgramInfoLog(u)||"",U=n.getShaderInfoLog(_)||"",P=n.getShaderInfoLog(M)||"",B=k.trim(),Y=U.trim(),q=P.trim(),z=!0,J=!0;if(n.getProgramParameter(u,n.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,u,_,M);else{let X=_0(n,_,"vertex"),K=_0(n,M,"fragment");Zt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(u,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+B+`
`+X+`
`+K)}else B!==""?Xt("WebGLProgram: Program Info Log:",B):(Y===""||q==="")&&(J=!1);J&&(A.diagnostics={runnable:z,programLog:B,vertexShader:{log:Y,prefix:x},fragmentShader:{log:q,prefix:m}})}n.deleteShader(_),n.deleteShader(M),y=new ca(n,u),S=Fy(n,u)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=n.getProgramParameter(u,Ry)),R},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cy++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=_,this.fragmentShader=M,this}var Zy=0,$d=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Kd(t),e.set(t,i)),i}},Kd=class{constructor(t){this.id=Zy++,this.code=t,this.usedTimes=0}};function Jy(s){return s===rr||s===co||s===ho}function jy(s,t,e,i,n,r){let a=new Ha,o=new $d,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function u(y,S,R,A,k,U){let P=A.fog,B=k.geometry,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,q=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,z=t.get(y.envMap||Y,q),J=d[y.type],X=i.precision;y.precision!==null&&(X=i.getMaxPrecision(y.precision),X!==y.precision&&Xt("WebGLProgram.getParameters:",y.precision,"not supported, using",X,"instead."));let K=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,lt=K!==void 0?K.length:0,ct=0;B.morphAttributes.position!==void 0&&(ct=1),B.morphAttributes.normal!==void 0&&(ct=2),B.morphAttributes.color!==void 0&&(ct=3);let Bt,Z,xt,St;if(J){let bt=ps[J];Bt=bt.vertexShader,Z=bt.fragmentShader}else{Bt=y.vertexShader,Z=y.fragmentShader;let bt=o.getVertexShaderStage(y),he=o.getFragmentShaderStage(y);o.update(y,bt,he),xt=bt.id,St=he.id}let Mt=s.getRenderTarget(),ht=s.state.buffers.depth.getReversed(),qt=k.isInstancedMesh===!0,We=k.isBatchedMesh===!0,Yt=!!y.map,Le=!!y.matcap,qe=!!z,ge=qe&&z.isPMREMTexture===!0,Ri=!!y.aoMap,je=!!y.lightMap,Sn=!!y.bumpMap&&y.wireframe===!1,Xe=!!y.normalMap,On=!!y.displacementMap,Ci=!!y.emissiveMap,hn=!!y.metalnessMap,En=!!y.roughnessMap,Tn=y.anisotropy>0,F=y.clearcoat>0,An=y.diffuseRoughness>0,Ye=y.dispersion>0,$e=y.retroreflectivity>0,ut=y.iridescence>0,di=y.sheen>0,$t=y.transmission>0,ee=Tn&&!!y.anisotropyMap,C=F&&!!y.clearcoatMap,E=F&&!!y.clearcoatNormalMap,G=F&&!!y.clearcoatRoughnessMap,st=An&&!!y.diffuseRoughnessMap,nt=ut&&!!y.iridescenceMap,dt=ut&&!!y.iridescenceThicknessMap,pt=di&&!!y.sheenColorMap,et=di&&!!y.sheenRoughnessMap,it=!!y.specularMap,ft=!!y.specularColorMap,At=!!y.specularIntensityMap,L=$t&&!!y.transmissionMap,Q=$t&&!!y.thicknessMap,rt=!!y.gradientMap,ot=!!y.alphaMap,yt=y.alphaTest>0,_t=!!y.alphaHash,Kt=!!y.extensions,at=nn;y.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(at=s.toneMapping);let ae=ge?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ot={shaderID:J,shaderType:y.type,shaderName:y.name,vertexShader:Bt,fragmentShader:Z,defines:y.defines,customVertexShaderID:xt,customFragmentShaderID:St,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:X,batching:We,batchingColor:We&&k._colorsTexture!==null,instancing:qt,instancingColor:qt&&k.instanceColor!==null,instancingMorph:qt&&k.morphTexture!==null,outputColorSpace:Mt===null?s.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Yt,matcap:Le,envMap:qe,envMapMode:qe&&z.mapping,envMapPMREM:ge,envMapMaxLod:ge?ae.length-1:null,envMapSize:ge?ae[0].width:null,aoMap:Ri,lightMap:je,bumpMap:Sn,normalMap:Xe,displacementMap:On,emissiveMap:Ci,normalMapObjectSpace:Xe&&y.normalMapType===Xu,normalMapTangentSpace:Xe&&y.normalMapType===Ac,packedNormalMap:Xe&&y.normalMapType===Ac&&Jy(y.normalMap.format),metalnessMap:hn,roughnessMap:En,anisotropy:Tn,anisotropyMap:ee,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:An,diffuseRoughnessMap:st,dispersion:Ye,retroreflection:$e,iridescence:ut,iridescenceMap:nt,iridescenceThicknessMap:dt,sheen:di,sheenColorMap:pt,sheenRoughnessMap:et,specularMap:it,specularColorMap:ft,specularIntensityMap:At,transmission:$t,transmissionMap:L,thicknessMap:Q,gradientMap:rt,opaque:y.transparent===!1&&y.blending===nr&&y.alphaToCoverage===!1,alphaMap:ot,alphaTest:yt,alphaHash:_t,combine:y.combine,mapUv:Yt&&p(y.map.channel),aoMapUv:Ri&&p(y.aoMap.channel),lightMapUv:je&&p(y.lightMap.channel),bumpMapUv:Sn&&p(y.bumpMap.channel),normalMapUv:Xe&&p(y.normalMap.channel),displacementMapUv:On&&p(y.displacementMap.channel),emissiveMapUv:Ci&&p(y.emissiveMap.channel),metalnessMapUv:hn&&p(y.metalnessMap.channel),roughnessMapUv:En&&p(y.roughnessMap.channel),anisotropyMapUv:ee&&p(y.anisotropyMap.channel),clearcoatMapUv:C&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(y.sheenRoughnessMap.channel),specularMapUv:it&&p(y.specularMap.channel),specularColorMapUv:ft&&p(y.specularColorMap.channel),specularIntensityMapUv:At&&p(y.specularIntensityMap.channel),transmissionMapUv:L&&p(y.transmissionMap.channel),thicknessMapUv:Q&&p(y.thicknessMap.channel),alphaMapUv:ot&&p(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Xe||Tn),vertexNormals:!!B.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!B.attributes.uv&&(Yt||ot),fog:!!P,useFog:y.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||B.attributes.normal===void 0&&Xe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ht,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:ct,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:at,decodeVideoTexture:Yt&&y.map.isVideoTexture===!0&&ye.getTransfer(y.map.colorSpace)===Pe,decodeVideoTextureEmissive:Ci&&y.emissiveMap.isVideoTexture===!0&&ye.getTransfer(y.emissiveMap.colorSpace)===Pe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ci,flipSided:y.side===gi,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Kt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&y.extensions.multiDraw===!0||We)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function x(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)S.push(R),S.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(m(S,y),g(S,y)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function g(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let S=d[y.type],R;if(S){let A=ps[S];R=kc.clone(A.uniforms)}else R=y.uniforms;return R}function b(y,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new Ky(s,S,y,n),c.push(R),h.set(S,R)),R}function _(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function M(y){o.remove(y)}function w(){o.dispose()}return{getParameters:u,getProgramCacheKey:x,getUniforms:v,acquireProgram:b,releaseProgram:_,releaseShaderCache:M,programs:c,dispose:w}}function Qy(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function tv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function E0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function T0(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,u,x,m,g){let v=s[t];return v===void 0?(v={id:d.id,object:d,geometry:p,material:u,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},s[t]=v):(v.id=d.id,v.object=d,v.geometry=p,v.material=u,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=m,v.group=g),t++,v}function l(d,p,u,x,m,g,v){v.reversedDepth===!0&&(m=-m);let b=o(d,p,u,x,m,g);u.transmission>0?i.push(b):u.transparent===!0?n.push(b):e.push(b)}function c(d,p,u,x,m,g){let v=o(d,p,u,x,m,g);u.transmission>0?i.unshift(v):u.transparent===!0?n.unshift(v):e.unshift(v)}function h(d,p){e.length>1&&e.sort(d||tv),i.length>1&&i.sort(p||E0),n.length>1&&n.sort(p||E0)}function f(){for(let d=t,p=s.length;d<p;d++){let u=s[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:f,sort:h}}function ev(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new T0,s.set(i,[a])):n>=r.length?(a=new T0,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function iv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Wt};break;case"SpotLight":e={position:new O,direction:new O,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new O,halfWidth:new O,halfHeight:new O};break}return s[t.id]=e,e}}}function nv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var sv=0;function rv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function av(s){let t=new iv,e=nv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new O,r=new de,a=new de;function o(c){let h=0,f=0,d=0,p=0,u=0,x=0,m=0,g=0,v=0,b=0,_=0,M=0,w=0,y=0,S=0,R=0;c.sort(rv);for(let k=0,U=c.length;k<U;k++){let P=c[k],B=P.color,Y=P.intensity,q=P.distance,z=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===rr?z=P.shadow.map.texture:z=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=B.r*Y,f+=B.g*Y,d+=B.b*Y;else if(P.isSunLight){let J=t.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,K=e.get(P);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[u]=K,i.sunShadowMap[u]=z;let lt=X.getViewportCount();for(let ct=0;ct<lt;ct++)i.sunShadowMatrix[x+ct]=X.getMatrix(ct),i.sunShadowCascade[x+ct]=X._cascadeData[ct];x+=lt,u++}i.sun[p]=J,p++}else if(P.isDirectionalLight){let J=t.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,K=e.get(P);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,i.directionalShadow[m]=K,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=P.shadow.matrix,M++}i.directional[m]=J,m++}else if(P.isSpotLight){let J=t.get(P);J.position.setFromMatrixPosition(P.matrixWorld),J.color.copy(B).multiplyScalar(Y),J.distance=q,J.coneCos=Math.cos(P.angle),J.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),J.decay=P.decay,i.spot[v]=J;let X=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,X.updateMatrices(P),P.castShadow&&R++),i.spotLightMatrix[v]=X.matrix,P.castShadow){let K=e.get(P);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,i.spotShadow[v]=K,i.spotShadowMap[v]=z,y++}v++}else if(P.isRectAreaLight){let J=t.get(P);J.color.copy(B).multiplyScalar(Y),J.halfWidth.set(P.width*.5,0,0),J.halfHeight.set(0,P.height*.5,0),i.rectArea[b]=J,b++}else if(P.isPointLight){let J=t.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity),J.distance=P.distance,J.decay=P.decay,P.castShadow){let X=P.shadow,K=e.get(P);K.shadowIntensity=X.intensity,K.shadowBias=X.bias,K.shadowNormalBias=X.normalBias,K.shadowRadius=X.radius,K.shadowMapSize=X.mapSize,K.shadowCameraNear=X.camera.near,K.shadowCameraFar=X.camera.far,i.pointShadow[g]=K,i.pointShadowMap[g]=z,i.pointShadowMatrix[g]=P.shadow.matrix,w++}i.point[g]=J,g++}else if(P.isHemisphereLight){let J=t.get(P);J.skyColor.copy(P.color).multiplyScalar(Y),J.groundColor.copy(P.groundColor).multiplyScalar(Y),i.hemi[_]=J,_++}}b>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let A=i.hash;(A.sunLength!==p||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==b||A.hemiLength!==_||A.numSunShadows!==u||A.numDirectionalShadows!==M||A.numPointShadows!==w||A.numSpotShadows!==y||A.numSpotMaps!==S)&&(i.sun.length=p,i.directional.length=m,i.spot.length=v,i.rectArea.length=b,i.point.length=g,i.hemi.length=_,i.sunShadow.length=u,i.sunShadowMap.length=u,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+S-R,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=R,A.sunLength=p,A.directionalLength=m,A.pointLength=g,A.spotLength=v,A.rectAreaLength=b,A.hemiLength=_,A.numSunShadows=u,A.numDirectionalShadows=M,A.numPointShadows=w,A.numSpotShadows=y,A.numSpotMaps=S,i.version=sv++)}function l(c,h){let f=0,d=0,p=0,u=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let _=c[v];if(_.isSunLight){let M=i.sun[f];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(g),f++}else if(_.isDirectionalLight){let M=i.directional[d];M.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(g),d++}else if(_.isSpotLight){let M=i.spot[u];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(g),u++}else if(_.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let M=i.point[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),p++}else if(_.isHemisphereLight){let M=i.hemi[m];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function A0(s){let t=new av(s),e=[],i=[],n=[];function r(f){h.camera=f,e.length=0,i.length=0,n.length=0}function a(f){f.isLightProbeGrid?n.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),n.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ov(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new A0(s),t.set(n,[o])):r>=a.length?(o=new A0(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cv=`uniform sampler2D shadow_pass;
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
}`,hv=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],dv=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],R0=new de,fo=new O,Gd=new O;function fv(s,t,e){let i=new Ks,n=new zt,r=new zt,a=new ne,o=new Al,l=new Rl,c={},h=e.maxTextureSize,f={[hs]:gi,[gi]:hs,[ci]:ci},d=new Ie({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:lv,fragmentShader:cv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let u=new ti;u.setAttribute("position",new oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new be(u,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sr;let g=this.type;this.render=function(w,y,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Eu&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sr);let R=s.getRenderTarget(),A=s.getActiveCubeFace(),k=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Er),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let P=g!==this.type;P&&y.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(Y=>Y.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,Y=w.length;B<Y;B++){let q=w[B],z=q.shadow;if(z===void 0){Xt("WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;n.copy(z.mapSize);let J=z.getFrameExtents();n.multiply(J),r.copy(z.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/J.x),n.x=r.x*J.x,z.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/J.y),n.y=r.y*J.y,z.mapSize.y=r.y));let X=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||P===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===aa){if(q.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ui(n.x,n.y,{format:rr,type:qi,minFilter:ze,magFilter:ze,generateMipmaps:!1}),z.map.texture.name=q.name+".shadowMap",z.map.depthTexture=new Ps(n.x,n.y,rn),z.map.depthTexture.name=q.name+".shadowMapDepth",z.map.depthTexture.format=os,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ze,z.map.depthTexture.magFilter=Ze}else q.isPointLight?(z.map=new Rr(n.x),z.map.depthTexture=new Za(n.x,Yn)):(z.map=new ui(n.x,n.y),z.map.depthTexture=new Ps(n.x,n.y,Yn)),z.map.depthTexture.name=q.name+".shadowMap",z.map.depthTexture.format=os,this.type===Sr?(z.map.depthTexture.compareFunction=X?Rd:Ad,z.map.depthTexture.minFilter=ze,z.map.depthTexture.magFilter=ze):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ze,z.map.depthTexture.magFilter=Ze);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==n.x||z.map.height!==n.y)&&z.map.setSize(n.x,n.y);let K=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();q.isPointLight!==!0&&z.updateMatrices(q,S);let lt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let ct=0;ct<K;ct++){let Bt=z.getCamera(ct);if(q.isPointLight){let Z=z.camera,xt=z.matrix,St=q.distance||Z.far;St!==Z.far&&(Z.far=St,Z.updateProjectionMatrix()),fo.setFromMatrixPosition(q.matrixWorld),Z.position.copy(fo),Gd.copy(Z.position),Gd.add(hv[ct]),Z.up.copy(dv[ct]),Z.lookAt(Gd),Z.updateMatrixWorld(),xt.makeTranslation(-fo.x,-fo.y,-fo.z),R0.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(R0,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,ct),s.clear();else{ct===0&&(s.setRenderTarget(z.map),s.clear());let Z=z.getViewport(ct);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(a)}i=z.getFrustum(ct),_(y,S,Bt,q,lt,this.type)}z.isPointLightShadow!==!0&&this.type===aa&&v(z,S),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(R,A,k)};function v(w,y){let S=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new ui(n.x,n.y,{format:rr,type:qi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(y,null,S,d,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(y,null,S,p,x,null)}function b(w,y,S,R){let A=null,k=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(k!==void 0)A=k;else if(A=S.isPointLight===!0?l:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let U=A.uuid,P=y.uuid,B=c[U];B===void 0&&(B={},c[U]=B);let Y=B[P];Y===void 0&&(Y=A.clone(),B[P]=Y,y.addEventListener("dispose",M)),A=Y}if(A.visible=y.visible,A.wireframe=y.wireframe,R===aa?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:f[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let U=s.properties.get(A);U.light=S}return A}function _(w,y,S,R,A,k){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&k===aa)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let B=t.update(w),Y=w.material;if(Array.isArray(Y)){let q=B.groups;for(let z=0,J=q.length;z<J;z++){let X=q[z],K=Y[X.materialIndex];if(K&&K.visible){let lt=b(w,K,R,k);w.onBeforeShadow(s,w,y,S,B,lt,X),s.renderBufferDirect(S,null,B,lt,w,X),w.onAfterShadow(s,w,y,S,B,lt,X)}}}else if(Y.visible){let q=b(w,Y,R,k);w.onBeforeShadow(s,w,y,S,B,q,null),s.renderBufferDirect(S,null,B,q,w,null),w.onAfterShadow(s,w,y,S,B,q,null)}}let P=w.children;for(let B=0,Y=P.length;B<Y;B++)_(P[B],y,S,R,A,k)}function M(w){w.target.removeEventListener("dispose",M);for(let S in c){let R=c[S],A=w.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function uv(s,t){function e(){let L=!1,Q=new ne,rt=null,ot=new ne(0,0,0,0);return{setMask:function(yt){rt!==yt&&!L&&(s.colorMask(yt,yt,yt,yt),rt=yt)},setLocked:function(yt){L=yt},setClear:function(yt,_t,Kt,at,ae){ae===!0&&(yt*=at,_t*=at,Kt*=at),Q.set(yt,_t,Kt,at),ot.equals(Q)===!1&&(s.clearColor(yt,_t,Kt,at),ot.copy(Q))},reset:function(){L=!1,rt=null,ot.set(-1,0,0,0)}}}function i(){let L=!1,Q=!1,rt=null,ot=null,yt=null;return{setReversed:function(_t){if(Q!==_t){let Kt=t.get("EXT_clip_control");_t?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),Q=_t;let at=yt;yt=null,this.setClear(at)}},getReversed:function(){return Q},setTest:function(_t){_t?ht(s.DEPTH_TEST):qt(s.DEPTH_TEST)},setMask:function(_t){rt!==_t&&!L&&(s.depthMask(_t),rt=_t)},setFunc:function(_t){if(Q&&(_t=i0[_t]),ot!==_t){switch(_t){case hl:s.depthFunc(s.NEVER);break;case dl:s.depthFunc(s.ALWAYS);break;case fl:s.depthFunc(s.LESS);break;case jr:s.depthFunc(s.LEQUAL);break;case ul:s.depthFunc(s.EQUAL);break;case pl:s.depthFunc(s.GEQUAL);break;case ml:s.depthFunc(s.GREATER);break;case gl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ot=_t}},setLocked:function(_t){L=_t},setClear:function(_t){yt!==_t&&(yt=_t,Q&&(_t=1-_t),s.clearDepth(_t))},reset:function(){L=!1,rt=null,ot=null,yt=null,Q=!1}}}function n(){let L=!1,Q=null,rt=null,ot=null,yt=null,_t=null,Kt=null,at=null,ae=null;return{setTest:function(Ot){L||(Ot?ht(s.STENCIL_TEST):qt(s.STENCIL_TEST))},setMask:function(Ot){Q!==Ot&&!L&&(s.stencilMask(Ot),Q=Ot)},setFunc:function(Ot,bt,he){(rt!==Ot||ot!==bt||yt!==he)&&(s.stencilFunc(Ot,bt,he),rt=Ot,ot=bt,yt=he)},setOp:function(Ot,bt,he){(_t!==Ot||Kt!==bt||at!==he)&&(s.stencilOp(Ot,bt,he),_t=Ot,Kt=bt,at=he)},setLocked:function(Ot){L=Ot},setClear:function(Ot){ae!==Ot&&(s.clearStencil(Ot),ae=Ot)},reset:function(){L=!1,Q=null,rt=null,ot=null,yt=null,_t=null,Kt=null,at=null,ae=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},f={},d={},p=new WeakMap,u=[],x=null,m=!1,g=null,v=null,b=null,_=null,M=null,w=null,y=null,S=new Wt(0,0,0),R=0,A=!1,k=null,U=null,P=null,B=null,Y=null,q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,J=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=J>=2);let K=null,lt={},ct=s.getParameter(s.SCISSOR_BOX),Bt=s.getParameter(s.VIEWPORT),Z=new ne().fromArray(ct),xt=new ne().fromArray(Bt);function St(L,Q,rt,ot){let yt=new Uint8Array(4),_t=s.createTexture();s.bindTexture(L,_t),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Kt=0;Kt<rt;Kt++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,ot,0,s.RGBA,s.UNSIGNED_BYTE,yt):s.texImage2D(Q+Kt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,yt);return _t}let Mt={};Mt[s.TEXTURE_2D]=St(s.TEXTURE_2D,s.TEXTURE_2D,1),Mt[s.TEXTURE_CUBE_MAP]=St(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[s.TEXTURE_2D_ARRAY]=St(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Mt[s.TEXTURE_3D]=St(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(s.DEPTH_TEST),a.setFunc(jr),Xe(!1),On(ld),ht(s.CULL_FACE),je(Er);function ht(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function qt(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function We(L,Q){return L===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===Q&&d[s.READ_FRAMEBUFFER]===Q?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Q),d[s.DRAW_FRAMEBUFFER]=Q,d[s.READ_FRAMEBUFFER]=Q,!0):d[L]===Q?!1:(s.bindFramebuffer(L,Q),d[L]=Q,!0)}function Yt(L){return L===s.FRAMEBUFFER&&(L=s.DRAW_FRAMEBUFFER),d[L]||null}function Le(L,Q){let rt=u,ot=!1;if(L){rt=p.get(Q),rt===void 0&&(rt=[],p.set(Q,rt));let yt=L.textures;if(rt.length!==yt.length||rt[0]!==s.COLOR_ATTACHMENT0){for(let _t=0,Kt=yt.length;_t<Kt;_t++)rt[_t]=s.COLOR_ATTACHMENT0+_t;rt.length=yt.length,ot=!0}}else rt[0]!==s.BACK&&(rt[0]=s.BACK,ot=!0);ot&&s.drawBuffers(rt)}function qe(L){return x!==L?(s.useProgram(L),x=L,!0):!1}let ge={[Is]:s.FUNC_ADD,[Tu]:s.FUNC_SUBTRACT,[Au]:s.FUNC_REVERSE_SUBTRACT};ge[Ru]=s.MIN,ge[Cu]=s.MAX;let Ri={[Vl]:s.ZERO,[Pn]:s.ONE,[ku]:s.SRC_COLOR,[dd]:s.SRC_ALPHA,[Uu]:s.SRC_ALPHA_SATURATE,[Du]:s.DST_COLOR,[Lu]:s.DST_ALPHA,[Pu]:s.ONE_MINUS_SRC_COLOR,[Ds]:s.ONE_MINUS_SRC_ALPHA,[Nu]:s.ONE_MINUS_DST_COLOR,[Iu]:s.ONE_MINUS_DST_ALPHA,[Ou]:s.CONSTANT_COLOR,[Fu]:s.ONE_MINUS_CONSTANT_COLOR,[Bu]:s.CONSTANT_ALPHA,[zu]:s.ONE_MINUS_CONSTANT_ALPHA};function je(L,Q,rt,ot,yt,_t,Kt,at,ae,Ot){if(L===Er){m===!0&&(qt(s.BLEND),m=!1);return}if(m===!1&&(ht(s.BLEND),m=!0),L!==ds){if(L!==g||Ot!==A){if((v!==Is||M!==Is)&&(s.blendEquation(s.FUNC_ADD),v=Is,M=Is),Ot)switch(L){case nr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case eo:s.blendFunc(s.ONE,s.ONE);break;case cd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hd:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Zt("WebGLState: Invalid blending: ",L);break}else switch(L){case nr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case eo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case cd:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hd:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",L);break}b=null,_=null,w=null,y=null,S.set(0,0,0),R=0,g=L,A=Ot}return}yt=yt||Q,_t=_t||rt,Kt=Kt||ot,(Q!==v||yt!==M)&&(s.blendEquationSeparate(ge[Q],ge[yt]),v=Q,M=yt),(rt!==b||ot!==_||_t!==w||Kt!==y)&&(s.blendFuncSeparate(Ri[rt],Ri[ot],Ri[_t],Ri[Kt]),b=rt,_=ot,w=_t,y=Kt),(at.equals(S)===!1||ae!==R)&&(s.blendColor(at.r,at.g,at.b,ae),S.copy(at),R=ae),g=L,A=!1}function Sn(L,Q){L.side===ci?qt(s.CULL_FACE):ht(s.CULL_FACE);let rt=L.side===gi;Q&&(rt=!rt),Xe(rt),L.blending===nr&&L.transparent===!1?je(Er):je(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ot=L.stencilWrite;o.setTest(ot),ot&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),hn(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ht(s.SAMPLE_ALPHA_TO_COVERAGE):qt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(L){k!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),k=L)}function On(L){L!==wu?(ht(s.CULL_FACE),L!==U&&(L===ld?s.cullFace(s.BACK):L===Su?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):qt(s.CULL_FACE),U=L}function Ci(L){L!==P&&(z&&s.lineWidth(L),P=L)}function hn(L,Q,rt){L?(ht(s.POLYGON_OFFSET_FILL),(B!==Q||Y!==rt)&&(B=Q,Y=rt,a.getReversed()&&(Q=-Q,rt=-rt),s.polygonOffset(Q,rt))):qt(s.POLYGON_OFFSET_FILL)}function En(L){L?ht(s.SCISSOR_TEST):qt(s.SCISSOR_TEST)}function Tn(L){L===void 0&&(L=s.TEXTURE0+q-1),K!==L&&(s.activeTexture(L),K=L)}function F(L,Q,rt){rt===void 0&&(K===null?rt=s.TEXTURE0+q-1:rt=K);let ot=lt[rt];ot===void 0&&(ot={type:void 0,texture:void 0},lt[rt]=ot),(ot.type!==L||ot.texture!==Q)&&(K!==rt&&(s.activeTexture(rt),K=rt),s.bindTexture(L,Q||Mt[L]),ot.type=L,ot.texture=Q)}function An(){let L=lt[K];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Ye(){try{s.compressedTexImage2D(...arguments)}catch(L){Zt("WebGLState:",L)}}function $e(){try{s.compressedTexImage3D(...arguments)}catch(L){Zt("WebGLState:",L)}}function ut(){try{s.texSubImage2D(...arguments)}catch(L){Zt("WebGLState:",L)}}function di(){try{s.texSubImage3D(...arguments)}catch(L){Zt("WebGLState:",L)}}function $t(){try{s.compressedTexSubImage2D(...arguments)}catch(L){Zt("WebGLState:",L)}}function ee(){try{s.compressedTexSubImage3D(...arguments)}catch(L){Zt("WebGLState:",L)}}function C(){try{s.texStorage2D(...arguments)}catch(L){Zt("WebGLState:",L)}}function E(){try{s.texStorage3D(...arguments)}catch(L){Zt("WebGLState:",L)}}function G(){try{s.texImage2D(...arguments)}catch(L){Zt("WebGLState:",L)}}function st(){try{s.texImage3D(...arguments)}catch(L){Zt("WebGLState:",L)}}function nt(L){return f[L]!==void 0?f[L]:s.getParameter(L)}function dt(L,Q){f[L]!==Q&&(s.pixelStorei(L,Q),f[L]=Q)}function pt(L){Z.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),Z.copy(L))}function et(L){xt.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),xt.copy(L))}function it(L,Q){let rt=c.get(Q);rt===void 0&&(rt=new WeakMap,c.set(Q,rt));let ot=rt.get(L);ot===void 0&&(ot=s.getUniformBlockIndex(Q,L.name),s.uniformBlockBinding(Q,ot,ot),rt.set(L,ot))}function ft(L,Q,rt){let yt=c.get(Q).get(L);l[yt]!==rt&&(s.bindBufferBase(s.UNIFORM_BUFFER,yt,rt),l[yt]=rt)}function At(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},K=null,lt={},d={},l={},p=new WeakMap,u=[],x=null,m=!1,g=null,v=null,b=null,_=null,M=null,w=null,y=null,S=new Wt(0,0,0),R=0,A=!1,k=null,U=null,P=null,B=null,Y=null,Z.set(0,0,s.canvas.width,s.canvas.height),xt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:qt,bindFramebuffer:We,getBoundFramebuffer:Yt,drawBuffers:Le,useProgram:qe,setBlending:je,setMaterial:Sn,setFlipSided:Xe,setCullFace:On,setLineWidth:Ci,setPolygonOffset:hn,setScissorTest:En,activeTexture:Tn,bindTexture:F,unbindTexture:An,compressedTexImage2D:Ye,compressedTexImage3D:$e,texImage2D:G,texImage3D:st,pixelStorei:dt,getParameter:nt,updateUBOMapping:it,uniformBlockBinding:ft,texStorage2D:C,texStorage3D:E,texSubImage2D:ut,texSubImage3D:di,compressedTexSubImage2D:$t,compressedTexSubImage3D:ee,scissor:pt,viewport:et,reset:At}}function pv(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap,f=new Set,d,p=new WeakMap,u=new Set,x=new FinalizationRegistry(C=>u.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return m?new OffscreenCanvas(C,E):Fa("canvas")}function v(C,E,G){let st=1,nt=ee(C);if((nt.width>G||nt.height>G)&&(st=G/Math.max(nt.width,nt.height)),st<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let dt=Math.floor(st*nt.width),pt=Math.floor(st*nt.height);d===void 0&&(d=g(dt,pt));let et=E?g(dt,pt):d;return et.width=dt,et.height=pt,et.getContext("2d").drawImage(C,0,0,dt,pt),Xt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+dt+"x"+pt+")."),et}else return"data"in C&&Xt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),C;return C}function b(C){return C.type===rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function _(C){s.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(C,E,G,st,nt,dt=!1){if(C!==null){if(s[C]!==void 0)return s[C];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let pt;st&&(pt=t.get("EXT_texture_norm16"),pt||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=E;if(E===s.RED&&(G===s.FLOAT&&(et=s.R32F),G===s.HALF_FLOAT&&(et=s.R16F),G===s.UNSIGNED_BYTE&&(et=s.R8),G===s.UNSIGNED_SHORT&&pt&&(et=pt.R16_EXT),G===s.SHORT&&pt&&(et=pt.R16_SNORM_EXT)),E===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(et=s.R8UI),G===s.UNSIGNED_SHORT&&(et=s.R16UI),G===s.UNSIGNED_INT&&(et=s.R32UI),G===s.BYTE&&(et=s.R8I),G===s.SHORT&&(et=s.R16I),G===s.INT&&(et=s.R32I)),E===s.RG&&(G===s.FLOAT&&(et=s.RG32F),G===s.HALF_FLOAT&&(et=s.RG16F),G===s.UNSIGNED_BYTE&&(et=s.RG8),G===s.UNSIGNED_SHORT&&pt&&(et=pt.RG16_EXT),G===s.SHORT&&pt&&(et=pt.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(et=s.RG8UI),G===s.UNSIGNED_SHORT&&(et=s.RG16UI),G===s.UNSIGNED_INT&&(et=s.RG32UI),G===s.BYTE&&(et=s.RG8I),G===s.SHORT&&(et=s.RG16I),G===s.INT&&(et=s.RG32I)),E===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(et=s.RGB8UI),G===s.UNSIGNED_SHORT&&(et=s.RGB16UI),G===s.UNSIGNED_INT&&(et=s.RGB32UI),G===s.BYTE&&(et=s.RGB8I),G===s.SHORT&&(et=s.RGB16I),G===s.INT&&(et=s.RGB32I)),E===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(et=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(et=s.RGBA16UI),G===s.UNSIGNED_INT&&(et=s.RGBA32UI),G===s.BYTE&&(et=s.RGBA8I),G===s.SHORT&&(et=s.RGBA16I),G===s.INT&&(et=s.RGBA32I)),E===s.RGB&&(G===s.UNSIGNED_SHORT&&pt&&(et=pt.RGB16_EXT),G===s.SHORT&&pt&&(et=pt.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(et=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(et=s.R11F_G11F_B10F)),E===s.RGBA){let it=dt?Oa:ye.getTransfer(nt);G===s.FLOAT&&(et=s.RGBA32F),G===s.HALF_FLOAT&&(et=s.RGBA16F),G===s.UNSIGNED_BYTE&&(et=it===Pe?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&pt&&(et=pt.RGBA16_EXT),G===s.SHORT&&pt&&(et=pt.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(et=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(et=s.RGB5_A1)}return(et===s.R16F||et===s.R32F||et===s.RG16F||et===s.RG32F||et===s.RGBA16F||et===s.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function y(C,E){let G;return C?E===null||E===Yn||E===Tr?G=s.DEPTH24_STENCIL8:E===rn?G=s.DEPTH32F_STENCIL8:E===oa&&(G=s.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Yn||E===Tr?G=s.DEPTH_COMPONENT24:E===rn?G=s.DEPTH_COMPONENT32F:E===oa&&(G=s.DEPTH_COMPONENT16),G}function S(C,E){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ze&&C.minFilter!==ze?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function R(C){let E=new WeakRef(C);i.get(C).__ref=E,u.add(E),x.register(C,E,E)}function A(C){let E=i.get(C).__ref;E!==void 0&&(u.delete(E),x.unregister(E))}function k(C){P(C.target)}function U(C){B(C.target)}function P(C){C.removeEventListener("dispose",k),A(C),q(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function B(C){C.removeEventListener("dispose",U),A(C),J(C)}function Y(){for(let C of u){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?B(E):P(E))}u.clear(),f.clear()}function q(C){let E=i.get(C);if(E.__webglInit===void 0)return;let G=C.source,st=p.get(G);if(st){let nt=st[E.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&z(C),Object.keys(st).length===0&&p.delete(G)}i.remove(C)}function z(C){let E=i.get(C);s.deleteTexture(E.__webglTexture);let G=C.source,st=p.get(G);delete st[E.__cacheKey],a.memory.textures--}function J(C){let E=i.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&P(G),C.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(E.__webglFramebuffer[nt]))for(let dt=0;dt<E.__webglFramebuffer[nt].length;dt++)s.deleteFramebuffer(E.__webglFramebuffer[nt][dt]);else s.deleteFramebuffer(E.__webglFramebuffer[nt]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[nt])}else{if(Array.isArray(E.__webglFramebuffer))for(let nt=0;nt<E.__webglFramebuffer.length;nt++)s.deleteFramebuffer(E.__webglFramebuffer[nt]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let nt=0;nt<E.__webglColorRenderbuffer.length;nt++)E.__webglColorRenderbuffer[nt]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[nt]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let st=C.textures;for(let nt=0,dt=st.length;nt<dt;nt++){let pt=i.get(st[nt]);pt.__webglTexture&&(s.deleteTexture(pt.__webglTexture),a.memory.textures--),i.remove(st[nt])}i.remove(C)}let X=0;function K(){X=0}function lt(){return X}function ct(C){X=C}function Bt(){let C=X;return C>=n.maxTextures&&Xt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+n.maxTextures),X+=1,C}function Z(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function xt(C,E){let G=i.get(C);if(C.isVideoTexture&&di(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let st=C.image;if(st===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{je(G,C,E);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+E)}function St(C,E){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){je(G,C,E);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+E)}function Mt(C,E){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){je(G,C,E);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+E)}function ht(C,E){let G=i.get(C);if(C.version>0&&G.__version!==C.version){Sn(G,C,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+E)}let qt={[as]:s.REPEAT,[Cn]:s.CLAMP_TO_EDGE,[xl]:s.MIRRORED_REPEAT},We={[Ze]:s.NEAREST,[Wl]:s.NEAREST_MIPMAP_NEAREST,[_d]:s.NEAREST_MIPMAP_LINEAR,[ze]:s.LINEAR,[Wu]:s.LINEAR_MIPMAP_NEAREST,[Wi]:s.LINEAR_MIPMAP_LINEAR},Yt={[$u]:s.NEVER,[Cd]:s.ALWAYS,[Ku]:s.LESS,[Ad]:s.LEQUAL,[Zu]:s.EQUAL,[Rd]:s.GEQUAL,[Ju]:s.GREATER,[ju]:s.NOTEQUAL};function Le(C,E){let G=E.magFilter,st=E.minFilter;if(E.type===rn&&E.format!==os&&E.format!==fs&&t.has("OES_texture_float_linear")===!1&&((G!==Ze||st!==Ze&&st!==Wl)&&rs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Ze,st=st!==Ze&&st!==ze&&E.mipmaps.length>0?Wl:Ze),s.texParameteri(C,s.TEXTURE_WRAP_S,qt[E.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,qt[E.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,qt[E.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,We[G]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,We[st]),E.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Yt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ze||E.minFilter!==_d&&E.minFilter!==Wi||E.type===rn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function qe(C,E){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",k),R(E));let st=E.source,nt=p.get(st);nt===void 0&&(nt={},p.set(st,nt));let dt=Z(E);if(dt!==C.__cacheKey){nt[dt]===void 0&&(nt[dt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),nt[dt].usedTimes++;let pt=nt[C.__cacheKey];pt!==void 0&&(nt[C.__cacheKey].usedTimes--,pt.usedTimes===0&&z(E)),C.__cacheKey=dt,C.__webglTexture=nt[dt].texture}return G}function ge(C,E,G){return Math.floor(Math.floor(C/G)/E)}function Ri(C,E,G,st){let dt=C.updateRanges;if(dt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,G,st,E.data);else{dt.sort((At,L)=>At.start-L.start);let pt=0;for(let At=1;At<dt.length;At++){let L=dt[pt],Q=dt[At],rt=L.start+L.count,ot=ge(Q.start,E.width,4),yt=ge(L.start,E.width,4);Q.start<=rt+1&&ot===yt&&ge(Q.start+Q.count-1,E.width,4)===ot?L.count=Math.max(L.count,Q.start+Q.count-L.start):(++pt,dt[pt]=Q)}dt.length=pt+1;let et=e.getParameter(s.UNPACK_ROW_LENGTH),it=e.getParameter(s.UNPACK_SKIP_PIXELS),ft=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let At=0,L=dt.length;At<L;At++){let Q=dt[At],rt=Math.floor(Q.start/4),ot=Math.ceil(Q.count/4),yt=rt%E.width,_t=Math.floor(rt/E.width),Kt=ot,at=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(s.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(s.TEXTURE_2D,0,yt,_t,Kt,at,G,st,E.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,et),e.pixelStorei(s.UNPACK_SKIP_PIXELS,it),e.pixelStorei(s.UNPACK_SKIP_ROWS,ft)}}function je(C,E,G){let st=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(st=s.TEXTURE_3D);let nt=qe(C,E),dt=E.source;e.bindTexture(st,C.__webglTexture,s.TEXTURE0+G);let pt=i.get(dt);if(dt.version!==pt.__version||nt===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let at=ye.getPrimaries(ye.workingColorSpace),ae=E.colorSpace===Us?null:ye.getPrimaries(E.colorSpace),Ot=E.colorSpace===Us||at===ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let it=v(E.image,!1,n.maxTextureSize);it=$t(E,it);let ft=r.convert(E.format,E.colorSpace),At=r.convert(E.type),L=w(E.internalFormat,ft,At,E.normalized,E.colorSpace,E.isVideoTexture);Le(st,E);let Q,rt=E.mipmaps,ot=E.isVideoTexture!==!0,yt=pt.__version===void 0||nt===!0,_t=dt.dataReady,Kt=S(E,it);if(E.isDepthTexture)L=y(E.format===fs,E.type),yt&&(ot?e.texStorage2D(s.TEXTURE_2D,1,L,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,L,it.width,it.height,0,ft,At,null));else if(E.isDataTexture)if(rt.length>0){ot&&yt&&e.texStorage2D(s.TEXTURE_2D,Kt,L,rt[0].width,rt[0].height);for(let at=0,ae=rt.length;at<ae;at++)Q=rt[at],ot?_t&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,Q.width,Q.height,ft,At,Q.data):e.texImage2D(s.TEXTURE_2D,at,L,Q.width,Q.height,0,ft,At,Q.data);E.generateMipmaps=!1}else ot?(yt&&e.texStorage2D(s.TEXTURE_2D,Kt,L,it.width,it.height),_t&&Ri(E,it,ft,At)):e.texImage2D(s.TEXTURE_2D,0,L,it.width,it.height,0,ft,At,it.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ot&&yt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Kt,L,rt[0].width,rt[0].height,it.depth);for(let at=0,ae=rt.length;at<ae;at++)if(Q=rt[at],E.format!==an)if(ft!==null)if(ot){if(_t)if(E.layerUpdates.size>0){let Ot=Nd(Q.width,Q.height,E.format,E.type);for(let bt of E.layerUpdates){let he=Q.data.subarray(bt*Ot/Q.data.BYTES_PER_ELEMENT,(bt+1)*Ot/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,bt,Q.width,Q.height,1,ft,he)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,Q.width,Q.height,it.depth,ft,Q.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,at,L,Q.width,Q.height,it.depth,0,Q.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?_t&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,Q.width,Q.height,it.depth,ft,At,Q.data):e.texImage3D(s.TEXTURE_2D_ARRAY,at,L,Q.width,Q.height,it.depth,0,ft,At,Q.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ot&&yt&&e.texStorage2D(s.TEXTURE_2D,Kt,L,rt[0].width,rt[0].height);for(let at=0,ae=rt.length;at<ae;at++)Q=rt[at],E.format!==an?ft!==null?ot?_t&&e.compressedTexSubImage2D(s.TEXTURE_2D,at,0,0,Q.width,Q.height,ft,Q.data):e.compressedTexImage2D(s.TEXTURE_2D,at,L,Q.width,Q.height,0,Q.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?_t&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,Q.width,Q.height,ft,At,Q.data):e.texImage2D(s.TEXTURE_2D,at,L,Q.width,Q.height,0,ft,At,Q.data)}else if(E.isDataArrayTexture)if(ot){if(yt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Kt,L,it.width,it.height,it.depth),_t)if(E.layerUpdates.size>0){let at=Nd(it.width,it.height,E.format,E.type);for(let ae of E.layerUpdates){let Ot=it.data.subarray(ae*at/it.data.BYTES_PER_ELEMENT,(ae+1)*at/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ae,it.width,it.height,1,ft,At,Ot)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ft,At,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,L,it.width,it.height,it.depth,0,ft,At,it.data);else if(E.isData3DTexture)ot?(yt&&e.texStorage3D(s.TEXTURE_3D,Kt,L,it.width,it.height,it.depth),_t&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ft,At,it.data)):e.texImage3D(s.TEXTURE_3D,0,L,it.width,it.height,it.depth,0,ft,At,it.data);else if(E.isFramebufferTexture){if(yt)if(ot)e.texStorage2D(s.TEXTURE_2D,Kt,L,it.width,it.height);else{let at=it.width,ae=it.height;for(let Ot=0;Ot<Kt;Ot++)e.texImage2D(s.TEXTURE_2D,Ot,L,at,ae,0,ft,At,null),at>>=1,ae>>=1}}else if(E.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let at=s.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==at){at.appendChild(it),f.add(E),at.onpaint=he=>{let oi=he.changedElements;for(let Fn of f)oi.includes(Fn.image)&&(Fn.needsUpdate=!0)},at.requestPaint();return}let ae;try{ae=at.getElementImageDefaultSize(it)}catch(he){if(he.name!=="InvalidStateError")throw he;at.requestPaint();return}let Ot=Math.ceil(ae.width),bt=Math.ceil(ae.height);if(Ot===0||bt===0)return;(yt||C.__width!==Ot||C.__height!==bt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ot,bt,0,s.RGBA,s.UNSIGNED_BYTE,null),C.__width=Ot,C.__height=bt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,it,{width:Ot,height:bt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ot&&yt){let at=ee(rt[0]);e.texStorage2D(s.TEXTURE_2D,Kt,L,at.width,at.height)}for(let at=0,ae=rt.length;at<ae;at++)Q=rt[at],ot?_t&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,ft,At,Q):e.texImage2D(s.TEXTURE_2D,at,L,ft,At,Q);E.generateMipmaps=!1}else if(ot){if(yt){let at=ee(it);e.texStorage2D(s.TEXTURE_2D,Kt,L,at.width,at.height)}_t&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft,At,it)}else e.texImage2D(s.TEXTURE_2D,0,L,ft,At,it);b(E)&&E.mipmapsAutoUpdate===!0&&_(st),pt.__version=dt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Sn(C,E,G){if(E.image.length!==6)return;let st=qe(C,E),nt=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+G);let dt=i.get(nt);if(nt.version!==dt.__version||st===!0){e.activeTexture(s.TEXTURE0+G);let pt=ye.getPrimaries(ye.workingColorSpace),et=E.colorSpace===Us?null:ye.getPrimaries(E.colorSpace),it=E.colorSpace===Us||pt===et?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let ft=E.isCompressedTexture||E.image[0].isCompressedTexture,At=E.image[0]&&E.image[0].isDataTexture,L=[];for(let bt=0;bt<6;bt++)!ft&&!At?L[bt]=v(E.image[bt],!0,n.maxCubemapSize):L[bt]=At?E.image[bt].image:E.image[bt],L[bt]=$t(E,L[bt]);let Q=L[0],rt=r.convert(E.format,E.colorSpace),ot=r.convert(E.type),yt=w(E.internalFormat,rt,ot,E.normalized,E.colorSpace),_t=E.isVideoTexture!==!0,Kt=dt.__version===void 0||st===!0,at=nt.dataReady,ae=S(E,Q);Le(s.TEXTURE_CUBE_MAP,E);let Ot;if(E.isDepthTexture){if(yt=y(E.format===fs,E.type),Kt)if(_t)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,yt,Q.width,Q.height);else for(let bt=0;bt<6;bt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,yt,Q.width,Q.height,0,rt,ot,null)}else if(ft){_t&&Kt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ae,yt,Q.width,Q.height);for(let bt=0;bt<6;bt++){Ot=L[bt].mipmaps;for(let he=0;he<Ot.length;he++){let oi=Ot[he];E.format!==an?rt!==null?_t?at&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,he,0,0,oi.width,oi.height,rt,oi.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,he,yt,oi.width,oi.height,0,oi.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,he,0,0,oi.width,oi.height,rt,ot,oi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,he,yt,oi.width,oi.height,0,rt,ot,oi.data)}}}else{if(Ot=E.mipmaps,_t&&Kt){Ot.length>0&&ae++;let bt=ee(L[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ae,yt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(At){_t?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,L[bt].width,L[bt].height,rt,ot,L[bt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,yt,L[bt].width,L[bt].height,0,rt,ot,L[bt].data);for(let he=0;he<Ot.length;he++){let Fn=Ot[he].image[bt].image;_t?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,he+1,0,0,Fn.width,Fn.height,rt,ot,Fn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,he+1,yt,Fn.width,Fn.height,0,rt,ot,Fn.data)}}else{_t?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,rt,ot,L[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,yt,rt,ot,L[bt]);for(let he=0;he<Ot.length;he++){let oi=Ot[he];_t?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,he+1,0,0,rt,ot,oi.image[bt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+bt,he+1,yt,rt,ot,oi.image[bt])}}}b(E)&&E.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),dt.__version=nt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Xe(C,E,G,st,nt,dt){let pt=r.convert(G.format,G.colorSpace),et=r.convert(G.type),it=w(G.internalFormat,pt,et,G.normalized,G.colorSpace),ft=i.get(E),At=i.get(G);if(At.__renderTarget=E,!ft.__hasExternalTextures){let L=Math.max(1,E.width>>dt),Q=Math.max(1,E.height>>dt);nt===s.TEXTURE_3D||nt===s.TEXTURE_2D_ARRAY?e.texImage3D(nt,dt,it,L,Q,E.depth,0,pt,et,null):e.texImage2D(nt,dt,it,L,Q,0,pt,et,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),ut(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,nt,At.__webglTexture,0,$e(E)):(nt===s.TEXTURE_2D||nt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,nt,At.__webglTexture,dt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function On(C,E,G){if(s.bindRenderbuffer(s.RENDERBUFFER,C),E.depthBuffer){let st=E.depthTexture,nt=st&&st.isDepthTexture?st.type:null,dt=y(E.stencilBuffer,nt),pt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ut(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,$e(E),dt,E.width,E.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,$e(E),dt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,dt,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,pt,s.RENDERBUFFER,C)}else{let st=E.textures;for(let nt=0;nt<st.length;nt++){let dt=st[nt],pt=r.convert(dt.format,dt.colorSpace),et=r.convert(dt.type),it=w(dt.internalFormat,pt,et,dt.normalized,dt.colorSpace);ut(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,$e(E),it,E.width,E.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,$e(E),it,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,it,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ci(C,E,G){let st=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(E.depthTexture);nt.__renderTarget=E;let dt=st?E.depthTexture.image[0]:E.depthTexture.image;(!nt.__webglTexture||dt.width!==E.width||dt.height!==E.height)&&(dt.width=E.width,dt.height=E.height,E.depthTexture.needsUpdate=!0),st?ht(E.depthTexture,0):xt(E.depthTexture,0);let pt=nt.__webglTexture,et=$e(E),it=st?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,ft=E.depthTexture.format===fs?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===os)ut(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,it,pt,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,ft,it,pt,0);else if(E.depthTexture.format===fs)ut(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,it,pt,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,ft,it,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function hn(C){let E=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let st=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),st){let nt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,st.removeEventListener("dispose",nt)};st.addEventListener("dispose",nt),E.__depthDisposeCallback=nt}E.__boundDepthTexture=st}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let st=0;st<6;st++)Ci(E.__webglFramebuffer[st],C,st);else C.texture.mipmaps.length>0?Ci(E.__webglFramebuffer[0],C,0):Ci(E.__webglFramebuffer,C,0);else if(G){E.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[st]),E.__webglDepthbuffer[st]===void 0)E.__webglDepthbuffer[st]=s.createRenderbuffer(),On(E.__webglDepthbuffer[st],C,!1);else{let nt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=E.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,dt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),On(E.__webglDepthbuffer,C,!1);else{let nt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,dt),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,dt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function En(C,E,G){let st=i.get(C);E!==void 0&&Xe(st.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&hn(C)}function Tn(C){let E=C.texture,G=i.get(C),st=i.get(E);C.addEventListener("dispose",U),R(C);let nt=C.textures,dt=C.isWebGLCubeRenderTarget===!0,pt=nt.length>1;if(pt||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=E.version,a.memory.textures++),dt){G.__webglFramebuffer=[];for(let et=0;et<6;et++)if(E.mipmaps.length>0){G.__webglFramebuffer[et]=[];for(let it=0;it<E.mipmaps.length;it++)G.__webglFramebuffer[et][it]=s.createFramebuffer()}else G.__webglFramebuffer[et]=s.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let et=0;et<E.mipmaps.length;et++)G.__webglFramebuffer[et]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(pt)for(let et=0,it=nt.length;et<it;et++){let ft=i.get(nt[et]);ft.__webglTexture===void 0&&(ft.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&ut(C)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let et=0;et<nt.length;et++){let it=nt[et];G.__webglColorRenderbuffer[et]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[et]);let ft=r.convert(it.format,it.colorSpace),At=r.convert(it.type),L=w(it.internalFormat,ft,At,it.normalized,it.colorSpace,C.isXRRenderTarget===!0),Q=$e(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Q,L,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+et,s.RENDERBUFFER,G.__webglColorRenderbuffer[et])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),On(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(dt){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),Le(s.TEXTURE_CUBE_MAP,E);for(let et=0;et<6;et++)if(E.mipmaps.length>0)for(let it=0;it<E.mipmaps.length;it++)Xe(G.__webglFramebuffer[et][it],C,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,it);else Xe(G.__webglFramebuffer[et],C,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);b(E)?_(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let et=0,it=nt.length;et<it;et++){let ft=nt[et],At=i.get(ft),L=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(L,At.__webglTexture),Le(L,ft),Xe(G.__webglFramebuffer,C,ft,s.COLOR_ATTACHMENT0+et,L,0),b(ft)&&_(L)}e.unbindTexture()}else{let et=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(et=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(et,st.__webglTexture),Le(et,E),E.mipmaps.length>0)for(let it=0;it<E.mipmaps.length;it++)Xe(G.__webglFramebuffer[it],C,E,s.COLOR_ATTACHMENT0,et,it);else Xe(G.__webglFramebuffer,C,E,s.COLOR_ATTACHMENT0,et,0);b(E)?_(et):E.mipmaps.length>0&&s.texParameteri(et,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&hn(C)}function F(C){let E=C.textures;for(let G=0,st=E.length;G<st;G++){let nt=E[G];if(b(nt)&&nt.mipmapsAutoUpdate===!0){let dt=M(C),pt=i.get(nt).__webglTexture;e.bindTexture(dt,pt),_(dt),e.unbindTexture()}}}let An=[];function Ye(C){if(C.samples>0){if(ut(C)===!1){let E=C.textures,G=C.width,st=C.height,nt=s.COLOR_BUFFER_BIT,dt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pt=i.get(C),et=E.length>1;if(et)for(let ft=0;ft<E.length;ft++)e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let ft=0;ft<E.length;ft++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(nt|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(nt|=s.STENCIL_BUFFER_BIT)),et){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,pt.__webglColorRenderbuffer[ft]);let At=i.get(E[ft]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,At,0)}s.blitFramebuffer(0,0,G,st,0,0,G,st,nt,s.NEAREST),l===!0&&(An.length=0,An.push(s.COLOR_ATTACHMENT0+ft),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&An.push(dt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,An))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),et)for(let ft=0;ft<E.length;ft++){e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,pt.__webglColorRenderbuffer[ft]);let At=i.get(E[ft]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,At,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function $e(C){return Math.min(n.maxSamples,C.samples)}function ut(C){let E=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function di(C){let E=a.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function $t(C,E){let G=C.colorSpace,st=C.format,nt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Ua&&G!==Us&&(ye.getTransfer(G)===Pe?(st!==an||nt!==sn)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",G)),E}function ee(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Bt,this.resetTextureUnits=K,this.getTextureUnits=lt,this.setTextureUnits=ct,this.setTexture2D=xt,this.setTexture2DArray=St,this.setTexture3D=Mt,this.setTextureCube=ht,this.rebindTextures=En,this.setupRenderTarget=Tn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=hn,this.setupFrameBufferTexture=Xe,this.useMultisampledRTT=ut,this.dispose=Y}function mv(s,t){function e(i,n=Us){let r,a=ye.getTransfer(n);if(i===sn)return s.UNSIGNED_BYTE;if(i===Xl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Yl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===wd)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Sd)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===bd)return s.BYTE;if(i===Md)return s.SHORT;if(i===oa)return s.UNSIGNED_SHORT;if(i===ql)return s.INT;if(i===Yn)return s.UNSIGNED_INT;if(i===rn)return s.FLOAT;if(i===qi)return s.HALF_FLOAT;if(i===Ed)return s.ALPHA;if(i===Td)return s.RGB;if(i===an)return s.RGBA;if(i===os)return s.DEPTH_COMPONENT;if(i===fs)return s.DEPTH_STENCIL;if(i===la)return s.RED;if(i===$l)return s.RED_INTEGER;if(i===rr)return s.RG;if(i===Kl)return s.RG_INTEGER;if(i===Zl)return s.RGBA_INTEGER;if(i===ro||i===ao||i===oo||i===lo)if(a===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jl||i===jl||i===Ql||i===tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ec||i===ic||i===nc||i===sc||i===rc||i===co||i===ac)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ec||i===ic)return a===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===nc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===sc)return r.COMPRESSED_R11_EAC;if(i===rc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===co)return r.COMPRESSED_RG11_EAC;if(i===ac)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===oc||i===lc||i===cc||i===hc||i===dc||i===fc||i===uc||i===pc||i===mc||i===gc||i===xc||i===yc||i===vc||i===_c)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===oc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===lc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===uc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vc)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_c)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bc||i===Mc||i===wc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===bc)return a===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sc||i===Ec||i===ho||i===Tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Sc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Tr?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xv=`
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

}`,Zd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ja(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ie({vertexShader:gv,fragmentShader:xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new pn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jd=class extends ls{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,u=null,x=typeof XRWebGLBinding<"u",m=new Zd,g={},v=e.getContextAttributes(),b=null,_=null,M=[],w=[],y=new zt,S=null,R=null,A=new Pi;A.viewport=new ne;let k=new Pi;k.viewport=new ne;let U=[A,k],P=new Hl,B=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let xt=M[Z];return xt===void 0&&(xt=new ia,M[Z]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(Z){let xt=M[Z];return xt===void 0&&(xt=new ia,M[Z]=xt),xt.getGripSpace()},this.getHand=function(Z){let xt=M[Z];return xt===void 0&&(xt=new ia,M[Z]=xt),xt.getHandSpace()};function q(Z){let xt=w.indexOf(Z.inputSource);if(xt===-1)return;let St=M[xt];St!==void 0&&(St.update(Z.inputSource,Z.frame,c||a),St.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){n.removeEventListener("select",q),n.removeEventListener("selectstart",q),n.removeEventListener("selectend",q),n.removeEventListener("squeeze",q),n.removeEventListener("squeezestart",q),n.removeEventListener("squeezeend",q),n.removeEventListener("end",z),n.removeEventListener("inputsourceschange",J);for(let Z=0;Z<M.length;Z++){let xt=w[Z];xt!==null&&(w[Z]=null,M[Z].disconnect(xt))}B=null,Y=null,m.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(b),p=null,d=null,f=null,n=null,_=null,Bt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(y.width,y.height,!1),R!==null){let Z=R.camera;Z.fov=R.fov,Z.zoom=R.zoom,Z.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(n,e)),f},this.getFrame=function(){return u},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(b=t.getRenderTarget(),n.addEventListener("select",q),n.addEventListener("selectstart",q),n.addEventListener("selectend",q),n.addEventListener("squeeze",q),n.addEventListener("squeezestart",q),n.addEventListener("squeezeend",q),n.addEventListener("end",z),n.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Mt=null,ht=null;v.depth&&(ht=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=v.stencil?fs:os,Mt=v.stencil?Tr:Yn);let qt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(qt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new ui(d.textureWidth,d.textureHeight,{format:an,type:sn,depthTexture:new Ps(d.textureWidth,d.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let St={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(n,e,St),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new ui(p.framebufferWidth,p.framebufferHeight,{format:an,type:sn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Bt.setContext(n),Bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(Z){for(let xt=0;xt<Z.removed.length;xt++){let St=Z.removed[xt],Mt=w.indexOf(St);Mt>=0&&(w[Mt]=null,M[Mt].disconnect(St))}for(let xt=0;xt<Z.added.length;xt++){let St=Z.added[xt],Mt=w.indexOf(St);if(Mt===-1){for(let qt=0;qt<M.length;qt++)if(qt>=w.length){w.push(St),Mt=qt;break}else if(w[qt]===null){w[qt]=St,Mt=qt;break}if(Mt===-1)break}let ht=M[Mt];ht&&ht.connect(St)}}function X(Z,xt){xt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(xt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let xt=Z.near,St=Z.far;m.texture!==null&&(m.depthNear>0&&(xt=m.depthNear),m.depthFar>0&&(St=m.depthFar)),P.near=k.near=A.near=xt,P.far=k.far=A.far=St,(B!==P.near||Y!==P.far)&&(n.updateRenderState({depthNear:P.near,depthFar:P.far}),B=P.near,Y=P.far),P.layers.mask=Z.layers.mask|6,A.layers.mask=P.layers.mask&-5,k.layers.mask=P.layers.mask&-3;let Mt=Z.parent,ht=P.cameras;X(P,Mt);for(let qt=0;qt<ht.length;qt++)X(ht[qt],Mt);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&Z.isPerspectiveCamera&&(R={camera:Z,fov:Z.fov,zoom:Z.zoom}),K(Z,P,Mt)};function K(Z,xt,St){St===null?Z.matrix.copy(xt.matrixWorld):(Z.matrix.copy(St.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(xt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(xt.projectionMatrix),Z.projectionMatrixInverse.copy(xt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=vl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Z){return g[Z]};let lt=null;function ct(Z,xt){if(h=xt.getViewerPose(c||a),u=xt,h!==null){let St=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let Mt=!1;St.length!==P.cameras.length&&(P.cameras.length=0,Mt=!0);for(let Yt=0;Yt<St.length;Yt++){let Le=St[Yt],qe=null;if(p!==null)qe=p.getViewport(Le);else{let Ri=f.getViewSubImage(d,Le);qe=Ri.viewport,Yt===0&&(t.setRenderTargetTextures(_,Ri.colorTexture,Ri.depthStencilTexture),t.setRenderTarget(_))}let ge=U[Yt];ge===void 0&&(ge=new Pi,ge.layers.enable(Yt),ge.viewport=new ne,U[Yt]=ge),ge.matrix.fromArray(Le.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(Le.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(qe.x,qe.y,qe.width,qe.height),Yt===0&&(P.matrix.copy(ge.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Mt===!0&&P.cameras.push(ge)}let ht=n.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let Yt=f.getDepthInformation(St[0]);Yt&&Yt.isValid&&Yt.texture&&m.init(Yt,n.renderState)}if(ht&&ht.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let Yt=0;Yt<St.length;Yt++){let Le=St[Yt].camera;if(Le){let qe=g[Le];qe||(qe=new Ja,g[Le]=qe);let ge=f.getCameraImage(Le);qe.sourceTexture=ge}}}}for(let St=0;St<M.length;St++){let Mt=w[St],ht=M[St];Mt!==null&&ht!==void 0&&ht.update(Mt,xt,c||a)}lt&&lt(Z,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),u=null}let Bt=new C0;Bt.setAnimationLoop(ct),this.setAnimationLoop=function(Z){lt=Z},this.dispose=function(){}}},yv=new de,B0=new te;B0.set(-1,0,0,0,1,0,0,0,1);function vv(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Ld(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,v,b,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&p(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),u(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===gi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===gi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),b=v.envMap,_=v.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(yv.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(B0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===gi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function u(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function _v(s,t,e,i){let n={},r={};function a(v,b){let _=b.program;i.uniformBlockBinding(v,_,n[v.id])}function o(v,b){let _=n[v.id];_===void 0&&(u(v),_=l(v),n[v.id]=_,v.addEventListener("dispose",m));let M=b.program;i.updateUBOMapping(v,M);let w=t.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let b=s.createBuffer(),_=v.__size,M=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,_,M),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(v){let b=n[v.id],_=v.uniforms,M=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let w=0,y=_.length;w<y;w++){let S=_[w];if(Array.isArray(S))for(let R=0,A=S.length;R<A;R++)h(S[R],w,R,M);else h(S,w,0,M)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,b,_,M){if(d(v,b,_,M)===!0){let w=v.__offset,y=v.value;if(Array.isArray(y)){let S=0;for(let R=0;R<y.length;R++){let A=y[R],k=x(A,!0);f(A,v.__data,S),S+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,v.__data)}}function f(v,b,_){typeof v=="number"||typeof v=="boolean"?b[_]=v:v.isMatrix3?(b[_]=v.elements[0],b[_+1]=v.elements[1],b[_+2]=v.elements[2],b[_+3]=0,b[_+4]=v.elements[3],b[_+5]=v.elements[4],b[_+6]=v.elements[5],b[_+7]=0,b[_+8]=v.elements[6],b[_+9]=v.elements[7],b[_+10]=v.elements[8],b[_+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-_),_):v.toArray(b,_)}function d(v,b,_,M){let w=v.value,y=b+"_"+_;if(Array.isArray(w)){M[y]===void 0&&(M[y]=[]);let S=M[y],R=!1;for(let A=0;A<w.length;A++)p(w[A],S,A)===!0&&(R=!0);return R}return p(w,M,y)}function p(v,b,_){if(b[_]===void 0)return typeof v=="number"||typeof v=="boolean"?b[_]=v:ArrayBuffer.isView(v)?b[_]=v.slice():b[_]=v.clone(),!0;{let M=b[_];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return b[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function u(v){let b=v.uniforms,_=0,M=16;for(let y=0,S=b.length;y<S;y++){let R=Array.isArray(b[y])?b[y]:[b[y]];for(let A=0,k=R.length;A<k;A++){let U=R[A],P=Array.isArray(U.value)?U.value:[U.value],B=Array.isArray(b[y])||Array.isArray(U.value),Y=_;for(let z=0,J=P.length;z<J;z++){let X=P[z],K=x(X,B),lt=_%M,ct=lt%K.boundary,Bt=lt+ct;_+=ct,Bt!==0&&M-Bt<K.storage&&(_+=M-Bt),z===0&&(Y=_),_+=K.storage}let q=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new q((_-Y)/Float32Array.BYTES_PER_ELEMENT),U.__offset=Y}}let w=_%M;return w>0&&(_+=M-w),v.__size=_,v.__cache={},this}function x(v,b){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let b=v.target;b.removeEventListener("dispose",m),s.deleteBuffer(n[b.id]),delete n[b.id],delete r[b.id]}function g(){for(let v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:a,update:o,dispose:g}}var bv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),us=null;function Mv(){return us===null&&(us=new en(bv,16,16,rr,qi),us.name="DFG_LUT",us.minFilter=ze,us.magFilter=ze,us.wrapS=Cn,us.wrapT=Cn,us.generateMipmaps=!1,us.needsUpdate=!0),us}var Nc=class{constructor(t={}){let{canvas:e=Qu(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=sn}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;let x=p,m=new Set([Zl,Kl,$l]),g=new Set([sn,Yn,oa,Tr,Xl,Yl]),v=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,w=null,y=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,k=!1,U=null,P=null,B=null,Y=null;this._outputColorSpace=ki;let q=0,z=0,J=null,X=-1,K=null,lt=new ne,ct=new ne,Bt=null,Z=new Wt(0),xt=0,St=e.width,Mt=e.height,ht=1,qt=null,We=null,Yt=new ne(0,0,St,Mt),Le=new ne(0,0,St,Mt),qe=!1,ge=new Ks,Ri=new Sl,je=!1,Sn=!1,Xe=new de,On=new O,Ci=new ne,hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},En=!1;function Tn(){return J===null?ht:1}let F=i;function An(T,N){return e.getContext(T,N)}let Ye,$e,ut,di,$t,ee,C,E,G,st,nt,dt,pt,et,it,ft,At,L,Q,rt,ot,yt,_t;try{let T={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",bt,!1),F===null){let N="webgl2";if(F=An(N,T),F===null)throw An(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(T){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Zt("WebGLRenderer: "+T.message),T}function Kt(){Ye=new Ix(F),Ye.init(),ot=new mv(F,Ye),$e=new Mx(F,Ye,t,ot),ut=new uv(F,Ye),$e.reversedDepthBuffer&&d&&ut.buffers.depth.setReversed(!0),P=F.createFramebuffer(),B=F.createFramebuffer(),Y=F.createFramebuffer(),di=new Ux(F),$t=new Qy,ee=new pv(F,Ye,ut,$t,$e,ot,di),C=new Lx(A),E=new Nm(F),yt=new _x(F,E),G=new Dx(F,E,di,yt),st=new Fx(F,G,E,yt,di),L=new Ox(F,$e,ee),it=new wx($t),nt=new jy(A,C,Ye,$e,yt,it),dt=new vv(A,$t),pt=new ev,et=new ov(Ye),At=new vx(A,C,ut,st,u,l),ft=new fv(A,st,$e),_t=new _v(F,di,$e,ut),Q=new bx(F,Ye,di),rt=new Nx(F,Ye,di),di.programs=nt.programs,A.capabilities=$e,A.extensions=Ye,A.properties=$t,A.renderLists=pt,A.shadowMap=ft,A.state=ut,A.info=di}x!==sn&&(R=new zx(x,e.width,e.height,o,n,r));let at=new Jd(A,F);this.xr=at,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=Ye.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ye.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(T){T===void 0||T===ht||(ht=T,this.setSize(St,Mt,!1))},this.getSize=function(T){return T.set(St,Mt)},this.setSize=function(T,N,$=!0){if(at.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=T,Mt=N,e.width=Math.floor(T*ht),e.height=Math.floor(N*ht),$===!0&&(e.style.width=T+"px",e.style.height=N+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(St*ht,Mt*ht).floor()},this.setDrawingBufferSize=function(T,N,$){St=T,Mt=N,ht=$,e.width=Math.floor(T*$),e.height=Math.floor(N*$),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(x===sn){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(lt)},this.getViewport=function(T){return T.copy(Yt)},this.setViewport=function(T,N,$,V){T.isVector4?Yt.set(T.x,T.y,T.z,T.w):Yt.set(T,N,$,V),ut.viewport(lt.copy(Yt).multiplyScalar(Tn()).round())},this.getScissor=function(T){return T.copy(Le)},this.setScissor=function(T,N,$,V){T.isVector4?Le.set(T.x,T.y,T.z,T.w):Le.set(T,N,$,V),ut.scissor(ct.copy(Le).multiplyScalar(Tn()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(T){ut.setScissorTest(qe=T)},this.setOpaqueSort=function(T){qt=T},this.setTransparentSort=function(T){We=T},this.getClearColor=function(T){return T.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,$=!0){let V=0;if(T){let W=!1;if(J!==null){let mt=J.texture.format;W=m.has(mt)}if(W){let mt=J.texture.type,Ct=g.has(mt),gt=At.getClearColor(),wt=At.getClearAlpha(),Gt=gt.r,jt=gt.g,xe=gt.b;Ct?(v[0]=Gt,v[1]=jt,v[2]=xe,v[3]=wt,F.clearBufferuiv(F.COLOR,0,v)):(b[0]=Gt,b[1]=jt,b[2]=xe,b[3]=wt,F.clearBufferiv(F.COLOR,0,b))}else V|=F.COLOR_BUFFER_BIT}N&&(V|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),R!==null&&R.dispose(),At.dispose(),pt.dispose(),et.dispose(),ee.dispose(),$t.dispose(),C.dispose(),st.dispose(),G.dispose(),yt.dispose(),_t.dispose(),nt.dispose(),at.dispose(),at.removeEventListener("sessionstart",Pf),at.removeEventListener("sessionend",Lf),pr.stop()};function ae(T){T.preventDefault(),Ba("WebGLRenderer: Context Lost."),k=!0}function Ot(){Ba("WebGLRenderer: Context Restored."),k=!1;let T=di.autoReset,N=ft.enabled,$=ft.autoUpdate,V=ft.needsUpdate,W=ft.type;Kt(),di.autoReset=T,ft.enabled=N,ft.autoUpdate=$,ft.needsUpdate=V,ft.type=W}function bt(T){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function he(T){let N=T.target;N.removeEventListener("dispose",he),oi(N)}function oi(T){Fn(T),$t.remove(T)}function Fn(T){let N=$t.get(T).programs;N!==void 0&&(N.forEach(function($){nt.releaseProgram($)}),(T.isShaderMaterial||T.isNodeMaterial)&&nt.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,$,V,W,mt){N===null&&(N=hn);let Ct=W.isMesh&&W.matrixWorld.determinantAffine()<0,gt=Xp(T,N,$,V,W);ut.setMaterial(V,Ct);let wt=$.index,Gt=1;if(V.wireframe===!0){if(wt=G.getWireframeAttribute($),wt===void 0)return;Gt=2}let jt=$.drawRange,xe=$.attributes.position,Nt=jt.start*Gt,ue=(jt.start+jt.count)*Gt;mt!==null&&(Nt=Math.max(Nt,mt.start*Gt),ue=Math.min(ue,(mt.start+mt.count)*Gt)),wt!==null?(Nt=Math.max(Nt,0),ue=Math.min(ue,wt.count)):xe!=null&&(Nt=Math.max(Nt,0),ue=Math.min(ue,xe.count));let Qe=ue-Nt;if(Qe<0||Qe===1/0)return;yt.setup(W,V,gt,$,wt);let Oe,Ne=Q;if(wt!==null&&(Oe=E.get(wt),Ne=rt,Ne.setIndex(Oe)),W.isMesh)V.wireframe===!0?(ut.setLineWidth(V.wireframeLinewidth*Tn()),Ne.setMode(F.LINES)):Ne.setMode(F.TRIANGLES);else if(W.isLine){let Fi=V.linewidth;Fi===void 0&&(Fi=1),ut.setLineWidth(Fi*Tn()),W.isLineSegments?Ne.setMode(F.LINES):W.isLineLoop?Ne.setMode(F.LINE_LOOP):Ne.setMode(F.LINE_STRIP)}else W.isPoints?Ne.setMode(F.POINTS):W.isSprite&&Ne.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))Ne.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Fi=W._multiDrawStarts,kt=W._multiDrawCounts,$i=W._multiDrawCount,Re=wt?E.get(wt).bytesPerElement:1,mr=$t.get(V).currentProgram.getUniforms();for(let Bi=0;Bi<$i;Bi++)mr.setValue(F,"_gl_DrawID",Bi),Ne.render(Fi[Bi]/Re,kt[Bi])}else if(W.isInstancedMesh)Ne.renderInstances(Nt,Qe,W.count);else if($.isInstancedBufferGeometry){let Fi=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,kt=Math.min($.instanceCount,Fi);Ne.renderInstances(Nt,Qe,kt)}else Ne.render(Nt,Qe)};function kf(T,N,$,V){U!==null&&T.isNodeMaterial&&U.setObject(V,T),je===!0&&it.setState(T,$,!1),T.transparent===!0&&T.side===ci&&T.forceSinglePass===!1?(T.side=gi,T.needsUpdate=!0,Ta(T,N,V),T.side=hs,T.needsUpdate=!0,Ta(T,N,V),T.side=ci):Ta(T,N,V)}this.compile=function(T,N,$=null){$===null&&($=T),U!==null&&U.renderStart(T,N,$),w=et.get($),w.init(N),S.push(w),$.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),T!==$&&T.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),Sn=this.localClippingEnabled,je=it.init(this.clippingPlanes,Sn),je===!0&&it.setGlobalState(this.clippingPlanes,N),U!==null&&ft.render(w.state.shadowsArray,$,N);let V=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let mt=W.material;if(mt)if(Array.isArray(mt))for(let Ct=0;Ct<mt.length;Ct++){let gt=mt[Ct];kf(gt,$,N,W),V.add(gt)}else kf(mt,$,N,W),V.add(mt)}),w=S.pop(),U!==null&&U.renderEnd(),V},this.compileAsync=function(T,N,$=null){let V=this.compile(T,N,$);return new Promise(W=>{function mt(){if(V.forEach(function(Ct){let wt=$t.get(Ct).currentProgram;(wt===void 0||wt.isReady())&&V.delete(Ct)}),V.size===0){W(T);return}setTimeout(mt,10)}Ye.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Eh=null;function Wp(T){Eh&&Eh(T)}function Pf(){pr.stop()}function Lf(){pr.start()}let pr=new C0;pr.setAnimationLoop(Wp),typeof self<"u"&&pr.setContext(self),this.setAnimationLoop=function(T){Eh=T,at.setAnimationLoop(T),T===null?pr.stop():pr.start()},at.addEventListener("sessionstart",Pf),at.addEventListener("sessionend",Lf),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;U!==null&&U.renderStart(T,N);let $=at.enabled===!0&&at.isPresenting===!0,V=R!==null&&(J===null||$)&&R.begin(A,J);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(N),N=at.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,N,J),w=et.get(T,S.length),w.init(N),w.state.textureUnits=ee.getTextureUnits(),S.push(w),Xe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Ri.setFromArrayCamera(N):ge.setFromProjectionMatrix(Xe,kn,N.reversedDepth),Sn=this.localClippingEnabled,je=it.init(this.clippingPlanes,Sn),M=pt.get(T,y.length),M.init(),y.push(M),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Ct=A.xr.getDepthSensingMesh();Ct!==null&&Th(Ct,N,-1/0,A.sortObjects)}Th(T,N,0,A.sortObjects),M.finish(),U!==null&&U.updateLights(w.state.lightsArray),A.sortObjects===!0&&M.sort(qt,We),En=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,En&&At.addToRenderList(M,T),this.info.autoReset===!0&&this.info.reset(),je===!0&&it.beginShadows();let W=w.state.shadowsArray;if(ft.render(W,T,N),je===!0&&it.endShadows(),(V&&R.hasRenderPass())===!1){let Ct=M.opaque,gt=M.transmissive;if(w.setupLights(),N.isArrayCamera){let wt=N.cameras;if(gt.length>0)for(let Gt=0,jt=wt.length;Gt<jt;Gt++){let xe=wt[Gt];Df(Ct,gt,T,xe)}En&&At.render(T);for(let Gt=0,jt=wt.length;Gt<jt;Gt++){let xe=wt[Gt];If(M,T,xe,xe.viewport)}}else gt.length>0&&Df(Ct,gt,T,N),En&&At.render(T),If(M,T,N)}J!==null&&z===0&&(ee.updateMultisampleRenderTarget(J),ee.updateRenderTargetMipmap(J)),V&&R.end(A),T.isScene===!0&&T.onAfterRender(A,T,N),yt.resetDefaultState(),X=-1,K=null,S.pop(),S.length>0?(w=S[S.length-1],ee.setTextureUnits(w.state.textureUnits),je===!0&&it.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?M=y[y.length-1]:M=null,U!==null&&U.renderEnd()};function Th(T,N,$,V){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Ct=N.isArrayCamera?Ri:ge;if(!T.frustumCulled||T.intersectsFrustum(Ct)){V&&Ci.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Xe);let gt=st.update(T),wt=T.material;wt.visible&&M.push(T,gt,wt,$,Ci.z,null,N)}}else if(T.isMesh||T.isLine||T.isPoints){let Ct=N.isArrayCamera?Ri:ge;if(!T.frustumCulled||T.intersectsFrustum(Ct)){let gt=st.update(T),wt=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ci.copy(T.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ci.copy(gt.boundingSphere.center)),Ci.applyMatrix4(T.matrixWorld).applyMatrix4(Xe)),Array.isArray(wt)){let Gt=gt.groups;for(let jt=0,xe=Gt.length;jt<xe;jt++){let Nt=Gt[jt],ue=wt[Nt.materialIndex];ue&&ue.visible&&M.push(T,gt,ue,$,Ci.z,Nt,N)}}else wt.visible&&M.push(T,gt,wt,$,Ci.z,null,N)}}}let mt=T.children;for(let Ct=0,gt=mt.length;Ct<gt;Ct++)Th(mt[Ct],N,$,V)}function If(T,N,$,V){let{opaque:W,transmissive:mt,transparent:Ct}=T;w.setupLightsView($),je===!0&&it.setGlobalState(A.clippingPlanes,$),V&&ut.viewport(lt.copy(V)),W.length>0&&Po(W,N,$),mt.length>0&&Po(mt,N,$),Ct.length>0&&Po(Ct,N,$),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Df(T,N,$,V){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let Nt=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new ui(1,1,{generateMipmaps:!0,type:Nt?qi:sn,minFilter:Wi,samples:Math.max(4,$e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let mt=w.state.transmissionRenderTarget[V.id],Ct=V.viewport||lt;mt.setSize(Ct.z*A.transmissionResolutionScale,Ct.w*A.transmissionResolutionScale);let gt=A.getRenderTarget(),wt=A.getActiveCubeFace(),Gt=A.getActiveMipmapLevel();A.setRenderTarget(mt),A.getClearColor(Z),xt=A.getClearAlpha(),xt<1&&A.setClearColor(16777215,.5),A.clear(),En&&At.render($);let jt=A.toneMapping;A.toneMapping=nn;let xe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),je===!0&&it.setGlobalState(A.clippingPlanes,V),Po(T,$,V),ee.updateMultisampleRenderTarget(mt),ee.updateRenderTargetMipmap(mt),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let ue=0,Qe=N.length;ue<Qe;ue++){let Oe=N[ue],{object:Ne,geometry:Fi,material:kt,group:$i}=Oe;if(kt.side===ci&&Ne.layers.test(V.layers)){let Re=kt.side;kt.side=gi,kt.needsUpdate=!0,Nf(Ne,$,V,Fi,kt,$i),kt.side=Re,kt.needsUpdate=!0,Nt=!0}}Nt===!0&&(ee.updateMultisampleRenderTarget(mt),ee.updateRenderTargetMipmap(mt))}A.setRenderTarget(gt,wt,Gt),A.setClearColor(Z,xt),xe!==void 0&&(V.viewport=xe),A.toneMapping=jt}function Po(T,N,$){let V=N.isScene===!0?N.overrideMaterial:null;for(let W=0,mt=T.length;W<mt;W++){let Ct=T[W],{object:gt,geometry:wt,group:Gt}=Ct,jt=Ct.material;jt.allowOverride===!0&&V!==null&&(jt=V),gt.layers.test($.layers)&&Nf(gt,N,$,wt,jt,Gt)}}function Nf(T,N,$,V,W,mt){U!==null&&W.isNodeMaterial&&U.setObject(T,W),T.onBeforeRender(A,N,$,V,W,mt),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(A,N,$,V,T,mt),W.transparent===!0&&W.side===ci&&W.forceSinglePass===!1?(W.side=gi,W.needsUpdate=!0,A.renderBufferDirect($,N,V,W,T,mt),W.side=hs,W.needsUpdate=!0,A.renderBufferDirect($,N,V,W,T,mt),W.side=ci):A.renderBufferDirect($,N,V,W,T,mt),T.onAfterRender(A,N,$,V,W,mt)}function Uf(T){let N=0;for(let $ of T)$.texture!==null&&N++;return N}function Ta(T,N,$){N.isScene!==!0&&(N=hn);let V=$t.get(T),W=w.state.lights,mt=w.state.shadowsArray,Ct=W.state.version,gt=nt.getParameters(T,W.state,mt,N,$,w.state.lightProbeGridArray),wt=nt.getProgramCacheKey(gt),Gt=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,V.fog=N.fog;let jt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=C.get(T.envMap||V.environment,jt),V.envMapRotation=V.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Gt===void 0&&(T.addEventListener("dispose",he),Gt=new Map,V.programs=Gt,V.programVariants=new Map);let xe=Gt.get(wt);if(xe!==void 0){if(V.currentProgram===xe&&V.lightsStateVersion===Ct)return Ff(T,gt),xe}else gt.uniforms=nt.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,$,gt),T.onBeforeCompile(gt,A),xe=nt.acquireProgram(gt,wt),Gt.set(wt,xe),V.uniforms=gt.uniforms;let Nt=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Nt.clippingPlanes=it.uniform),Ff(T,gt),V.needsLights=$p(T),V.lightsStateVersion=Ct,V.needsLights&&(Nt.ambientLightColor.value=W.state.ambient,Nt.sunLights.value=W.state.sun,Nt.sunLightShadows.value=W.state.sunShadow,Nt.directionalLights.value=W.state.directional,Nt.directionalLightShadows.value=W.state.directionalShadow,Nt.spotLights.value=W.state.spot,Nt.spotLightShadows.value=W.state.spotShadow,Nt.rectAreaLights.value=W.state.rectArea,Nt.ltc_1.value=W.state.rectAreaLTC1,Nt.ltc_2.value=W.state.rectAreaLTC2,Nt.pointLights.value=W.state.point,Nt.pointLightShadows.value=W.state.pointShadow,Nt.hemisphereLights.value=W.state.hemi,Nt.sunShadowMatrix.value=W.state.sunShadowMatrix,Nt.sunShadowCascade.value=W.state.sunShadowCascade,Nt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Nt.spotLightMatrix.value=W.state.spotLightMatrix,Nt.spotLightMap.value=W.state.spotLightMap,Nt.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Uf(w.state.lightProbeGridArray),V.currentProgram=xe,V.uniformsList=null,xe}function qp(T,N,$,V,W){let mt=$t.get(T),Ct=mt.currentProgram.id+","+V+","+W,gt=mt.programVariants.get(Ct);return gt===void 0?(gt=Ta(T,N,$),mt.programVariants.set(Ct,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=V,mt.toneMapping=W),gt}function Of(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=ca.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function Ff(T,N){let $=$t.get(T);$.outputColorSpace=N.outputColorSpace,$.batching=N.batching,$.batchingColor=N.batchingColor,$.instancing=N.instancing,$.instancingColor=N.instancingColor,$.instancingMorph=N.instancingMorph,$.skinning=N.skinning,$.morphTargets=N.morphTargets,$.morphNormals=N.morphNormals,$.morphColors=N.morphColors,$.morphTargetsCount=N.morphTargetsCount,$.numClippingPlanes=N.numClippingPlanes,$.numIntersection=N.numClipIntersection,$.vertexAlphas=N.vertexAlphas,$.vertexTangents=N.vertexTangents,$.toneMapping=N.toneMapping}function Xp(T,N,$,V,W){N.isScene!==!0&&(N=hn),ee.resetTextureUnits();let mt=N.fog,Ct=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,gt=J===null?A.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ye.workingColorSpace,wt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Gt=C.get(V.envMap||Ct,wt),jt=V.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,xe=!!$.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Nt=!!$.morphAttributes.position,ue=!!$.morphAttributes.normal,Qe=!!$.morphAttributes.color,Oe=nn;V.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Oe=A.toneMapping);let Ne=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Fi=Ne!==void 0?Ne.length:0,kt=$t.get(V),$i=w.state.lights;if(je===!0&&(Sn===!0||T!==K)){let Fe=T===K&&V.id===X;it.setState(V,T,Fe)}let Re=!1,mr=!1;V.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==$i.state.version||W.isBatchedMesh&&kt.batching===!1||!W.isBatchedMesh&&kt.batching===!0||W.isBatchedMesh&&kt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&kt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&kt.instancing===!1||!W.isInstancedMesh&&kt.instancing===!0||W.isSkinnedMesh&&kt.skinning===!1||!W.isSkinnedMesh&&kt.skinning===!0||W.isInstancedMesh&&kt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&kt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&kt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&kt.instancingMorph===!1&&W.morphTexture!==null||kt.envMap!==Gt||V.fog===!0&&kt.fog!==mt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==it.numPlanes||kt.numIntersection!==it.numIntersection)||kt.vertexAlphas!==jt||kt.vertexTangents!==xe||kt.morphTargets!==Nt||kt.morphNormals!==ue||kt.morphColors!==Qe||kt.morphTargetsCount!==Fi||kt.numLightProbeGrids!==Uf(w.state.lightProbeGridArray)?Re=!0:(kt.outputColorSpace!==gt||kt.toneMapping!==Oe)&&(mr=!0):(Re=!0,kt.__version=V.version);let Bi=kt.currentProgram;(Re===!0||mr===!0)&&(Bi=mr===!0?qp(V,N,W,gt,Oe):Ta(V,N,W),U&&V.isNodeMaterial&&U.onUpdateProgram(V,Bi,kt));let Lo=!1,Gs=!1,gr=!1,Se=Bi.getUniforms(),wi=kt.uniforms;if(ut.useProgram(Bi.program)&&(Lo=!0,Gs=!0,gr=!0),V.id!==X&&(X=V.id,Gs=!0),Lo||K!==T){ut.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Se.setValue(F,"projectionMatrix",T.projectionMatrix),Se.setValue(F,"viewMatrix",T.matrixWorldInverse);let fi=Se.map.cameraPosition;fi!==void 0&&fi.setValue(F,On.setFromMatrixPosition(T.matrixWorld)),$e.logarithmicDepthBuffer&&Se.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Se.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),K!==T&&(K=T,Gs=!0,gr=!0)}if(kt.needsLights&&($i.state.sunShadowMap.length>0&&Se.setValue(F,"sunShadowMap",$i.state.sunShadowMap,ee),$i.state.directionalShadowMap.length>0&&Se.setValue(F,"directionalShadowMap",$i.state.directionalShadowMap,ee),$i.state.spotShadowMap.length>0&&Se.setValue(F,"spotShadowMap",$i.state.spotShadowMap,ee),$i.state.pointShadowMap.length>0&&Se.setValue(F,"pointShadowMap",$i.state.pointShadowMap,ee)),W.isSkinnedMesh){Se.setOptional(F,W,"bindMatrix"),Se.setOptional(F,W,"bindMatrixInverse");let Fe=W.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),Se.setValue(F,"boneTexture",Fe.boneTexture,ee))}W.isBatchedMesh&&(Se.setOptional(F,W,"batchingTexture"),Se.setValue(F,"batchingTexture",W._matricesTexture,ee),Se.setOptional(F,W,"batchingIdTexture"),Se.setValue(F,"batchingIdTexture",W._indirectTexture,ee),Se.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&Se.setValue(F,"batchingColorTexture",W._colorsTexture,ee));let Bn=$.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&L.update(W,$,Bi),(Gs||kt.receiveShadow!==W.receiveShadow)&&(kt.receiveShadow=W.receiveShadow,Se.setValue(F,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&N.environment!==null&&(wi.envMapIntensity.value=N.environmentIntensity),wi.dfgLUT!==void 0&&(wi.dfgLUT.value=Mv()),Gs){if(Se.setValue(F,"toneMappingExposure",A.toneMappingExposure),kt.needsLights&&Yp(wi,gr),mt&&V.fog===!0&&dt.refreshFogUniforms(wi,mt),dt.refreshMaterialUniforms(wi,V,ht,Mt,w.state.transmissionRenderTarget[T.id]),kt.needsLights&&kt.numLightProbeGrids>0){let Fe=_,fi=0;for(let is of w.state.lightProbeGridArray)is.texture!==null&&(Fe.textures[fi]=is.texture,Fe.min[fi]=is.boundingBox.min,Fe.max[fi]=is.boundingBox.max,Fe.resolution[fi]=is.resolution,Fe.intensity[fi]=is.intensity,fi++);for(let is in Fe)Fe[is].length=fi;wi.probesSH.value=Fe.textures,wi.probesMin.value=Fe.min,wi.probesMax.value=Fe.max,wi.probesResolution.value=Fe.resolution,wi.probesIntensity.value=Fe.intensity}ca.upload(F,Of(kt),wi,ee)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ca.upload(F,Of(kt),wi,ee),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Se.setValue(F,"center",W.center),Se.setValue(F,"modelViewMatrix",W.modelViewMatrix),Se.setValue(F,"normalMatrix",W.normalMatrix),Se.setValue(F,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Fe=V.uniformsGroups;for(let fi=0,is=Fe.length;fi<is;fi++){let zf=Fe[fi];_t.update(zf,Bi),_t.bind(zf,Bi)}}return Bi}function Yp(T,N){T.ambientLightColor.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function $p(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(T,N,$){let V=$t.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),$t.get(T.texture).__webglTexture=N,$t.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:$,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let $=$t.get(T);$.__webglFramebuffer=N,$.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,$=0){J=T,q=N,z=$;let V=null,W=!1,mt=!1;if(T){let gt=$t.get(T);if(gt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(F.FRAMEBUFFER,gt.__webglFramebuffer),lt.copy(T.viewport),ct.copy(T.scissor),Bt=T.scissorTest,ut.viewport(lt),ut.scissor(ct),ut.setScissorTest(Bt),X=-1;return}else if(gt.__webglFramebuffer===void 0)ee.setupRenderTarget(T);else if(gt.__hasExternalTextures)ee.rebindTextures(T,$t.get(T.texture).__webglTexture,$t.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let jt=T.depthTexture;if(gt.__boundDepthTexture!==jt){if(jt!==null&&$t.has(jt)&&(T.width!==jt.image.width||T.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(T)}}let wt=T.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(mt=!0);let Gt=$t.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Gt[N])?V=Gt[N][$]:V=Gt[N],W=!0):T.samples>0&&ee.useMultisampledRTT(T)===!1?V=$t.get(T).__webglMultisampledFramebuffer:Array.isArray(Gt)?V=Gt[$]:V=Gt,lt.copy(T.viewport),ct.copy(T.scissor),Bt=T.scissorTest}else lt.copy(Yt).multiplyScalar(ht).round(),ct.copy(Le).multiplyScalar(ht).round(),Bt=qe;if($!==0&&(V=P),ut.bindFramebuffer(F.FRAMEBUFFER,V)&&ut.drawBuffers(T,V),ut.viewport(lt),ut.scissor(ct),ut.setScissorTest(Bt),W){let gt=$t.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,gt.__webglTexture,$)}else if(mt){let gt=N;for(let wt=0;wt<T.textures.length;wt++){let Gt=$t.get(T.textures[wt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+wt,Gt.__webglTexture,$,gt)}}else if(T!==null&&$!==0){let gt=$t.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,gt.__webglTexture,$)}X=-1};function Bf(T){let N=$t.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=$e.textureFormatReadable(T.format),N.__typeReadable=$e.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,$,V,W,mt,Ct,gt=0){if(!(T&&T.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=$t.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ct!==void 0&&(wt=wt[Ct]),Array.isArray(wt)&&(wt=wt[0]),wt){let Gt=ut.getBoundFramebuffer(F.READ_FRAMEBUFFER);ut.bindFramebuffer(F.READ_FRAMEBUFFER,wt);try{let jt=T.textures[gt],xe=jt.format,Nt=jt.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+gt);let ue=Bf(jt);if(ue.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-V&&$>=0&&$<=T.height-W&&F.readPixels(N,$,V,W,ot.convert(xe),ot.convert(Nt),mt)}finally{ut.bindFramebuffer(F.READ_FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(T,N,$,V,W,mt,Ct,gt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=$t.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ct!==void 0&&(wt=wt[Ct]),Array.isArray(wt)&&(wt=wt[0]),wt)if(N>=0&&N<=T.width-V&&$>=0&&$<=T.height-W){let Gt=ut.getBoundFramebuffer(F.READ_FRAMEBUFFER);ut.bindFramebuffer(F.READ_FRAMEBUFFER,wt);let jt=T.textures[gt],xe=jt.format,Nt=jt.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+gt);let ue=Bf(jt);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Qe),F.bufferData(F.PIXEL_PACK_BUFFER,mt.byteLength,F.STREAM_READ),F.readPixels(N,$,V,W,ot.convert(xe),ot.convert(Nt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(F.READ_FRAMEBUFFER,Gt);let Oe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await e0(F,Oe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Qe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,mt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Qe),F.deleteSync(Oe),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,$=0){let V=Math.pow(2,-$),W=Math.floor(T.image.width*V),mt=Math.floor(T.image.height*V),Ct=N!==null?N.x:0,gt=N!==null?N.y:0;ee.setTexture2D(T,0),ut.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,Ct,gt,W,mt),ut.unbindTexture()},this.copyTextureToTexture=function(T,N,$=null,V=null,W=0,mt=0){let Ct,gt,wt,Gt,jt,xe,Nt,ue,Qe,Oe=T.isCompressedTexture?T.mipmaps[mt]:T.image;if($!==null)Ct=$.max.x-$.min.x,gt=$.max.y-$.min.y,wt=$.isBox3?$.max.z-$.min.z:1,Gt=$.min.x,jt=$.min.y,xe=$.isBox3?$.min.z:0;else{let Se=Math.pow(2,-W);Ct=Math.floor(T.width*Se),gt=Math.floor(T.height*Se),T.isDataArrayTexture?wt=Oe.depth:T.isData3DTexture?wt=Math.floor(Oe.depth*Se):wt=1,Gt=0,jt=0,xe=0}V!==null?(Nt=V.x,ue=V.y,Qe=V.z):(Nt=0,ue=0,Qe=0);let Ne=ot.convert(N.format),Fi=ot.convert(N.type),kt;N.isData3DTexture?(ee.setTexture3D(N,0),kt=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(ee.setTexture2DArray(N,0),kt=F.TEXTURE_2D_ARRAY):(ee.setTexture2D(N,0),kt=F.TEXTURE_2D),ut.activeTexture(F.TEXTURE0),ut.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),ut.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ut.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let $i=ut.getParameter(F.UNPACK_ROW_LENGTH),Re=ut.getParameter(F.UNPACK_IMAGE_HEIGHT),mr=ut.getParameter(F.UNPACK_SKIP_PIXELS),Bi=ut.getParameter(F.UNPACK_SKIP_ROWS),Lo=ut.getParameter(F.UNPACK_SKIP_IMAGES);ut.pixelStorei(F.UNPACK_ROW_LENGTH,Oe.width),ut.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Oe.height),ut.pixelStorei(F.UNPACK_SKIP_PIXELS,Gt),ut.pixelStorei(F.UNPACK_SKIP_ROWS,jt),ut.pixelStorei(F.UNPACK_SKIP_IMAGES,xe);let Gs=T.isDataArrayTexture||T.isData3DTexture,gr=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let Se=$t.get(T),wi=$t.get(N),Bn=$t.get(Se.__renderTarget),Fe=$t.get(wi.__renderTarget);ut.bindFramebuffer(F.READ_FRAMEBUFFER,Bn.__webglFramebuffer),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let fi=0;fi<wt;fi++)Gs&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$t.get(T).__webglTexture,W,xe+fi),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$t.get(N).__webglTexture,mt,Qe+fi)),F.blitFramebuffer(Gt,jt,Gt+Ct,jt+gt,Nt,ue,Nt+Ct,ue+gt,F.DEPTH_BUFFER_BIT,F.NEAREST);ut.bindFramebuffer(F.READ_FRAMEBUFFER,null),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||$t.has(T)){let Se=$t.get(T),wi=$t.get(N);ut.bindFramebuffer(F.READ_FRAMEBUFFER,B),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,Y);for(let Bn=0;Bn<wt;Bn++)Gs?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Se.__webglTexture,W,xe+Bn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Se.__webglTexture,W),gr?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,wi.__webglTexture,mt,Qe+Bn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,wi.__webglTexture,mt),W!==0?F.blitFramebuffer(Gt,jt,Gt+Ct,jt+gt,Nt,ue,Nt+Ct,ue+gt,F.COLOR_BUFFER_BIT,F.NEAREST):gr?F.copyTexSubImage3D(kt,mt,Nt,ue,Qe+Bn,Gt,jt,Ct,gt):F.copyTexSubImage2D(kt,mt,Nt,ue,Gt,jt,Ct,gt);ut.bindFramebuffer(F.READ_FRAMEBUFFER,null),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else gr?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(kt,mt,Nt,ue,Qe,Ct,gt,wt,Ne,Fi,Oe.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(kt,mt,Nt,ue,Qe,Oe.width,Oe.height,wt,Ne,Oe.data):F.texSubImage3D(kt,mt,Nt,ue,Qe,Ct,gt,wt,Ne,Fi,Oe):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,mt,Nt,ue,Ct,gt,Ne,Fi,Oe.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,mt,Nt,ue,Oe.width,Oe.height,Ne,Oe.data):F.texSubImage2D(F.TEXTURE_2D,mt,Nt,ue,Ct,gt,Ne,Fi,Oe);ut.pixelStorei(F.UNPACK_ROW_LENGTH,$i),ut.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Re),ut.pixelStorei(F.UNPACK_SKIP_PIXELS,mr),ut.pixelStorei(F.UNPACK_SKIP_ROWS,Bi),ut.pixelStorei(F.UNPACK_SKIP_IMAGES,Lo),mt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(kt),ut.unbindTexture()},this.initRenderTarget=function(T){$t.get(T).__webglFramebuffer===void 0&&ee.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ee.setTextureCube(T,0):T.isData3DTexture?ee.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ee.setTexture2DArray(T,0):ee.setTexture2D(T,0),ut.unbindTexture()},this.resetState=function(){q=0,z=0,J=null,ut.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var tt={ink:"#09080a",gold:"#e8c36c",goldL:"#fff1cb",goldD:"#8d6524",text:"#f5ecdc",dim:"#aea38f",faint:"rgba(245,236,220,.14)",blue:"#58aaff",red:"#ff6350",green:"#83e394",line:"rgba(232,195,108,.36)",glass:"rgba(12,10,13,.76)",deep:"rgba(8,7,9,.9)"},wv={ui:"Sora",num:'"Barlow Condensed"',cap:"Cinzel"},z0=Math.PI*2,Ke=(s,t=0,e=1)=>s<t?t:s>e?e:s,Sv={gear:"M10.3 2h3.4l.6 2.6 1.9.8 2.3-1.4 2.4 2.4-1.4 2.3.8 1.9 2.7.6v3.4l-2.7.6-.8 1.9 1.4 2.3-2.4 2.4-2.3-1.4-1.9.8-.6 2.8h-3.4l-.6-2.8-1.9-.8-2.3 1.4-2.4-2.4 1.4-2.3-.8-1.9L1 14.6v-3.4l2.7-.6.8-1.9-1.4-2.3 2.4-2.4 2.3 1.4 1.9-.8zM12 8.4a3.6 3.6 0 100 7.2 3.6 3.6 0 000-7.2z",board:"M4 3h16v18H4zM6.4 5.4v3h11.2v-3zM6.4 10.6v2h7v-2zM6.4 14.6v2h9.4v-2z",bag:"M7 8V6.6a5 5 0 0110 0V8h3.4L22 21H2L3.6 8zm2.4 0h5.2V6.6a2.6 2.6 0 00-5.2 0z",back:"M14.8 3.6L6.4 12l8.4 8.4 2-2L10.4 12l6.4-6.4z",x:"M5.6 3.4L12 9.8l6.4-6.4 2.2 2.2L14.2 12l6.4 6.4-2.2 2.2L12 14.2l-6.4 6.4-2.2-2.2L9.8 12 3.4 5.6z",plus:"M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z",check:"M9.4 18.8L3 12.4l2.4-2.4 4 4L18.6 4.8 21 7.2z",lock:"M6 10V8a6 6 0 0112 0v2h1.6v11H4.4V10zm2.8 0h6.4V8a3.2 3.2 0 00-6.4 0z",sword:"M20.6 2.4l-1 5.2-9 9 1.6 1.6-1.6 1.6-2.4-2.4-3.4 3.6-1.8-1.8 3.6-3.4-2.4-2.4 1.6-1.6L7.4 13.4l9-9z",horn:"M3 9l12-5v13L3 13zM4 14.6l3.6 1.3V21H5.4zM17 7.4a5 5 0 010 6.4z",home:"M12 2.6L22 11h-2.8v10h-5v-6.4H9.8V21h-5V11H2z",creep:"M12 3a7 7 0 017 7v4l-2 2v4H7v-4l-2-2v-4a7 7 0 017-7zM8 10v3h2.8v-3zm5.2 0v3H16v-3z",tower:"M6 2h3v2h1.6V2h2.8v2H15V2h3v6l-1.6 1.6V18H18v3.6H6V18h1.6V9.6L6 8zm4.6 9.4V16h2.8v-4.6a1.4 1.4 0 00-2.8 0z",flash:"M13.6 1.8L4.4 13.4h6L9 22.2 19.6 9.6h-6.4z",user:"M12 2.6a4.8 4.8 0 110 9.6 4.8 4.8 0 010-9.6zM2.8 21.4c.4-5 4-7.6 9.2-7.6s8.8 2.6 9.2 7.6z",users:"M8.4 4a4 4 0 110 8 4 4 0 010-8zM.8 20c.3-4.400 3.200-6.600 7.600-6.600s7.300 2.200 7.600 6.600zM16.600 5a3.400 3.400 0 11-.6 6.700 6 6 0 000-6.600zM17.400 13.500c3.400.3 5.500 2.400 5.800 6.500h-5c-.1-2.600-.9-4.700-2.400-6.200z",sound:"M3 8.600h4L12.400 4v16L7 15.400H3zM15 8a5.400 5.400 0 010 8zM17.400 4.600a9 9 0 010 14.800l-1.200-1.800a7 7 0 000-11.200z",star:"M12 1.800l3 6.700 7.300.8-5.400 4.900 1.500 7.200L12 17.700l-6.400 3.700 1.500-7.200L1.700 9.300 9 8.500z",skull:"M12 2c5.200 0 8.600 3.400 8.600 8.200 0 2.900-1.200 5-3.200 6.400V21h-3v-2h-1v2h-2.800v-2h-1v2h-3v-4.400c-2-1.400-3.200-3.500-3.200-6.400C3.400 5.400 6.800 2 12 2zM8.400 9a2.200 2.200 0 100 4.400 2.200 2.200 0 000-4.400zm7.200 0a2.200 2.200 0 100 4.400 2.200 2.200 0 000-4.400z",coin:"M12 2a10 10 0 110 20 10 10 0 010-20zm0 3a7 7 0 100 14 7 7 0 000-14zm-1.400 2.600h2.800v8.800h-2.800z",heart:"M12 21S2.400 15 2.400 8.600A5.200 5.200 0 0112 6a5.200 5.200 0 019.600 2.600C21.600 15 12 21 12 21z",wifi:"M12 17.400a2.200 2.200 0 110 4.400 2.200 2.200 0 010-4.400zM4.600 13.600a10.600 10.600 0 0114.800 0l-2 2.200a7.600 7.600 0 00-10.800 0zM1 9.600a15.600 15.600 0 0122 0l-2 2.200a12.600 12.600 0 00-18 0z",turn:"M12 4V1l5 4-5 4V6.400a6 6 0 105.700 4.200l2.500-.8A8.600 8.600 0 1112 4z",book:"M3 3.600c3.400-.6 6.400 0 9 1.800 2.600-1.800 5.600-2.400 9-1.800v15.800c-3.400-.6-6.400 0-9 1.800-2.600-1.800-5.600-2.400-9-1.800zM5.400 6v11.200c2-.1 3.800.2 5.400 1V7.400C9.200 6.300 7.400 5.900 5.400 6z",shield:"M12 2l8.600 3v7c0 5-3.400 8.400-8.600 10-5.200-1.600-8.600-5-8.600-10V5z",crown:"M2.600 6.400l5 4L12 3.600l4.400 6.800 5-4L19.600 18H4.400zM4.600 19.400h14.800v2.200H4.600z",full:"M3 3h7v2.600H5.600V10H3zm11 0h7v7h-2.600V5.600H14zM3 14h2.600v4.400H10V21H3zm15.400 0H21v7h-7v-2.600h4.400z",globe:"M12 2a10 10 0 110 20 10 10 0 010-20zm-7.400 8.700a7.700 7.700 0 000 2.600h3a18 18 0 010-2.600zm5.400 0a16 16 0 000 2.600h4a16 16 0 000-2.600zm6.400 0a18 18 0 010 2.600h3a7.700 7.700 0 000-2.600zM12 4.600c-.7.700-1.300 1.900-1.700 3.700h3.400c-.4-1.800-1-3-1.700-3.700zm0 14.800c.7-.7 1.300-1.900 1.700-3.700h-3.400c.4 1.800 1 3 1.700 3.700z",copy:"M8 2h13v14h-4v-2.600h1.400V4.600h-7.800V6H8zM3 8h13v14H3zm2.600 2.600v8.800h7.800v-8.800z"},H0={},Ev=s=>H0[s]||(H0[s]=new Path2D(Sv[s])),Fc=class{constructor(t){this.cv=t,this.g=t.getContext("2d"),this.z=[],this.zNew=[],this.an={},this.sc={},this.ptr=new Map,this.dirty=!0,this.pic={},this.grads=new Map,this.now=0,this.hover=null}size(t,e,i,n){this.touch=n;let r=n||e<520?400:Math.max(480,Math.min(620,e/1.45));this.k=e/r*i,this.css=e/r,this.w=t/this.css,this.h=r,this.dpr=i;let a=Math.round(t*i),o=Math.round(e*i);(this.cv.width!==a||this.cv.height!==o)&&(this.cv.width=a,this.cv.height=o),this.dirty=!0,this.g.setTransform(this.k,0,0,this.k,0,0)}begin(t=!0){let e=this.g;e.setTransform(this.k,0,0,this.k,0,0),e.globalAlpha=1,t&&e.clearRect(0,0,this.w,this.h),this.zNew=[],this.moving=!1}end(){this.z=this.zNew,this.dirty=this.moving}zone(t,e,i,n,r,a,o={}){let l={id:t,x:e,y:i,w:n,h:r,fn:a,...o};this.clip&&(l.clip=this.clip),this.zNew.push(l);let c=this.press;return c&&c.id===t&&c.in?1:0}find(t,e){for(let i=this.z.length-1;i>=0;i--){let n=this.z[i],r=n.pad||0;if(!(n.clip&&(t<n.clip[0]||e<n.clip[1]||t>n.clip[0]+n.clip[2]||e>n.clip[1]+n.clip[3]))&&t>=n.x-r&&e>=n.y-r&&t<=n.x+n.w+r&&e<=n.y+n.h+r)return n}return null}down(t,e,i){var l;let n=e/this.css,r=i/this.css,a=this.find(n,r);if(!a)return!1;let o=null;for(let c=this.z.length-1;c>=0;c--){let h=this.z[c];if(h.scroll&&n>=h.x&&r>=h.y&&n<=h.x+h.w&&r<=h.y+h.h){o=h;break}}return this.press={p:t,id:a.id,z:a,in:!0,x:n,y:r,x0:n,y0:r,s:o,sy:o&&((l=this.sc[o.scroll])==null?void 0:l.v)||0,t:this.now,drag:!1},a.drag&&a.fn(n,r,0),this.dirty=!0,!0}move(t,e,i){let n=this.press,r=e/this.css,a=i/this.css;if(!n||n.p!==t){let o=this.touch?null:this.find(r,a),l=o&&!o.scroll?o.id:null;return l!==this.hover&&(this.hover=l,this.dirty=!0),!!n}if(n.z.drag)return n.z.fn(r,a,1),this.dirty=!0,!0;if(n.s&&(n.drag||Math.abs(a-n.y0)>7)){n.drag=!0,n.in=!1;let o=this.sc[n.s.scroll];o.vel=n.y-a,o.v=Ke(n.sy+n.y0-a,-20,o.max+20)}else{let o=n.z;n.in=r>o.x-14&&a>o.y-14&&r<o.x+o.w+14&&a<o.y+o.h+14}return n.x=r,n.y=a,this.dirty=!0,!0}up(t){var i;let e=this.press;return!e||e.p!==t?!1:(this.press=null,this.dirty=!0,e.z.drag?(e.z.fn(e.x,e.y,2),!0):(e.in&&!e.drag&&e.z.fn&&((i=this.tap)==null||i.call(this,e.z),e.z.fn(e.x,e.y)),!0))}wheel(t,e,i){let n=t/this.css,r=e/this.css;for(let a=this.z.length-1;a>=0;a--){let o=this.z[a];if(o.scroll&&n>=o.x&&r>=o.y&&n<=o.x+o.w&&r<=o.y+o.h){let l=this.sc[o.scroll];return l.to=Ke((l.to??l.v)+i/this.css,0,l.max),this.dirty=!0,!0}}return!1}scroll(t,e,i,n,r,a,o){var d,p;let l=this.sc[t]||(this.sc[t]={v:0,vel:0});l.max=Math.max(0,a-r),(d=this.press)!=null&&d.drag&&((p=this.press.s)==null?void 0:p.scroll)===t||(l.to!=null?(l.v+=(l.to-l.v)*.25,Math.abs(l.to-l.v)<.3?(l.v=l.to,l.to=null):this.moving=!0):Math.abs(l.vel)>.2&&(l.v+=l.vel,l.vel*=.93,this.moving=!0),l.v<0&&(l.v*=.7,this.moving=l.v<-.3||this.moving),l.v>l.max&&(l.v+=(l.max-l.v)*.3,l.v-l.max>.3&&(this.moving=!0))),this.zNew.push({id:"sc"+t,x:e,y:i,w:n,h:r,fn:null,scroll:t});let h=this.g;h.save(),h.beginPath(),h.rect(e,i,n,r),h.clip();let f=this.clip;if(this.clip=[e,i,n,r],o(i-l.v),this.clip=f,h.restore(),l.max>1){let u=Math.max(20,r*r/a),x=Ke(l.v/l.max);h.fillStyle="rgba(232,195,108,.35)",h.fillRect(e+n-2,i+(r-u)*x,1.6,u),l.v<l.max-2&&this.fadeEdge(e,i+r-18,n,18,1),l.v>2&&this.fadeEdge(e,i,n,14,0)}}fadeEdge(t,e,i,n,r){let a=this.g,o=a.createLinearGradient(0,e,0,e+n);o.addColorStop(r?0:1,"rgba(10,9,11,0)"),o.addColorStop(r?1:0,"rgba(10,9,11,.85)"),a.fillStyle=o,a.fillRect(t,e,i,n)}ease(t,e,i=14,n){let r=this.an,a=r[t];a==null&&(a=n??e);let o=1-Math.exp(-i*(this.dt||.016));return a+=(e-a)*o,Math.abs(e-a)<.002?a=e:this.moving=!0,r[t]=a,a}font(t,e="ui",i=600){this.g.font=`${i} ${t}px ${wv[e]}, sans-serif`}text(t,e,i,n,r={}){let a=this.g,o=n;if(this.font(o,r.f,r.w??(r.f==="num"?700:r.f==="cap"?900:600)),a.textAlign=r.al||"left",a.textBaseline=r.bl||"middle","letterSpacing"in a&&(a.letterSpacing=(r.ls||0)+"px"),t=String(t),r.max){let l=a.measureText(t).width;if(l>r.max&&(o=Math.max(n*.72,n*r.max/l),this.font(o,r.f,r.w??(r.f==="num"?700:r.f==="cap"?900:600)),a.measureText(t).width>r.max+.5)){for(;t.length>1&&a.measureText(t+"\u2026").width>r.max;)t=t.slice(0,-1);t+="\u2026"}}return r.a!=null&&(a.globalAlpha=r.a),r.ol?(a.lineJoin="round",a.lineWidth=r.ol,a.strokeStyle=r.olc||"rgba(6,5,8,.9)",a.strokeText(t,e,i)):r.sh!==0&&(a.fillStyle="rgba(0,0,0,.55)",a.fillText(t,e,i+Math.max(.6,n*.06))),a.fillStyle=r.c==="gold"?this.gold(i-n*.45,n*.9):r.c||tt.text,a.fillText(t,e,i),r.a!=null&&(a.globalAlpha=1),r.ls&&(a.letterSpacing="0px"),a.measureText(t).width}width(t,e,i,n){return this.font(e,i,n??(i==="num"?700:600)),this.g.measureText(t).width}lines(t,e,i,n,r){this.font(i,n,r??400);let a=[];for(let o of String(t).split(`
`)){let l="";for(let c of o.split(" ")){let h=l?l+" "+c:c;this.g.measureText(h).width>e&&l?(a.push(l),l=c):l=h}a.push(l)}return a}wrap(t,e,i,n,r,a={}){let o=this.lines(t,n,r,a.f,a.w??400),l=a.lh||r*1.45;return a.dry||o.forEach((c,h)=>this.text(c,a.al==="center"?e+n/2:e,i+h*l+l/2,r,{w:400,c:tt.dim,sh:0,...a})),o.length*l}gold(t,e){let i=this.g,n=i.createLinearGradient(0,t,0,t+e);return n.addColorStop(0,"#fff3d0"),n.addColorStop(.45,"#edc970"),n.addColorStop(.56,"#c8943a"),n.addColorStop(1,"#f1d48a"),n}shape(t,e,i,n,r=7){let a=this.g;a.beginPath(),a.moveTo(t+r,e),a.lineTo(t+i,e),a.lineTo(t+i,e+n-r),a.lineTo(t+i-r,e+n),a.lineTo(t,e+n),a.lineTo(t,e+r),a.closePath()}panel(t,e,i,n,r={}){let a=this.g,o=r.cut??8;this.shape(t,e,i,n,o);let l=a.createLinearGradient(0,e,0,e+n);l.addColorStop(0,r.top||"rgba(27,23,28,.86)"),l.addColorStop(1,r.bot||"rgba(9,8,10,.9)"),a.fillStyle=r.fill||l,r.a!=null&&(a.globalAlpha=r.a),a.fill(),a.globalAlpha=1,r.line!==0&&(a.lineWidth=r.lw||.8,a.strokeStyle=r.line||tt.line,a.stroke(),r.trim!==0&&o>4&&(a.strokeStyle=tt.gold,a.lineWidth=1.3,a.beginPath(),a.moveTo(t,e+o+9),a.lineTo(t,e+o),a.lineTo(t+o,e),a.lineTo(t+o+9,e),a.moveTo(t+i,e+n-o-9),a.lineTo(t+i,e+n-o),a.lineTo(t+i-o,e+n),a.lineTo(t+i-o-9,e+n),a.stroke()))}rule(t,e,i,n=1){let r=this.g,a=r.createLinearGradient(t,0,t+i,0);a.addColorStop(0,"rgba(232,195,108,0)"),a.addColorStop(.5,`rgba(232,195,108,${.55*n})`),a.addColorStop(1,"rgba(232,195,108,0)"),r.fillStyle=a,r.fillRect(t,e,i,.8)}glyph(t,e,i,n,r=tt.text,a){let o=this.g;o.save(),o.translate(e-n/2,i-n/2),o.scale(n/24,n/24),a!=null&&(o.globalAlpha=a),o.fillStyle=r==="gold"?tt.gold:r,o.fill(Ev(t),"evenodd"),o.restore()}btn(t,e,i,n,r,a,o,l={}){let c=this.zone(t,e,i,n,r,l.dis?null:o,{pad:l.pad??2,snd:l.snd}),h=this.ease("h"+t,this.hover===t&&!l.dis?1:0,16),f=this.ease("p"+t,c?1:0,30),d=this.g,p=l.kind==="gold",u=1-f*.035;d.save(),d.translate(e+n/2,i+r/2),d.scale(u,u);let x=-n/2,m=-r/2,g=l.cut??Math.min(9,r*.26);if(this.shape(x,m,n,r,g),p){let M=d.createLinearGradient(0,m,0,-m);l.dis?(M.addColorStop(0,"#4b4438"),M.addColorStop(1,"#2f2a24")):(M.addColorStop(0,"#ffe9ad"),M.addColorStop(.48,"#e8bd5c"),M.addColorStop(.52,"#d6a340"),M.addColorStop(1,"#a8742a")),d.fillStyle=M,d.fill(),d.lineWidth=1,d.strokeStyle=l.dis?"#5d5444":"#fff4d2",d.stroke(),l.dis||(d.save(),this.shape(x+2.4,m+2.4,n-4.8,r-4.8,g-1),d.lineWidth=.7,d.strokeStyle="rgba(92,55,10,.55)",d.stroke(),d.restore(),h>0&&(d.globalAlpha=h*.25,d.fillStyle="#fff",this.shape(x,m,n,r,g),d.fill(),d.globalAlpha=1))}else{let M=d.createLinearGradient(0,m,0,-m);l.on?(M.addColorStop(0,"rgba(112,82,34,.92)"),M.addColorStop(1,"rgba(54,38,16,.95)")):(M.addColorStop(0,`rgba(${36+h*22},${31+h*18},${35+h*8},.86)`),M.addColorStop(1,"rgba(14,12,15,.92)")),d.fillStyle=M,d.fill(),d.lineWidth=l.on?1.2:.8,d.strokeStyle=l.on?tt.gold:h>.3?"rgba(232,195,108,.75)":tt.line,d.stroke()}let v=l.dis?"rgba(245,236,220,.35)":p?"#2a1806":l.on?tt.goldL:l.c||tt.text,b=l.size||Math.min(15,r*.4),_=0;if(l.icon){let M=a?this.width(a,b):0,w=l.is||b*1.25,y=M?w+6+M:w;this.glyph(l.icon,-y/2+w/2,0,w,v),_=-y/2+w+6}a&&this.text(a,l.icon?_:0,.4,b,{al:l.icon?"left":"center",c:v,sh:p?0:1,max:n-(l.icon?34:12),w:p?800:600,ls:l.ls}),d.restore()}round(t,e,i,n,r,a,o={}){let l=this.zone(t,e-n,i-n,n*2,n*2,a,{pad:5}),c=this.g,h=this.ease("h"+t,this.hover===t?1:0,16),f=l?.93:1;c.beginPath(),c.arc(e,i,n*f,0,z0),c.fillStyle=`rgba(${14+h*30},${12+h*22},${15+h*8},.74)`,c.fill(),c.lineWidth=.9,c.strokeStyle=o.on?tt.gold:tt.line,c.stroke(),this.glyph(r,e,i,n*(o.is||1.02)*f,o.c||tt.text),o.badge&&(c.beginPath(),c.arc(e+n*.72,i-n*.72,4,0,z0),c.fillStyle=tt.red,c.fill())}slider(t,e,i,n,r,a){let o=this.g;this.zone(t,e-8,i-14,n+16,28,(l,c,h)=>a(Ke((l-e)/n),h),{drag:1}),o.fillStyle="rgba(245,236,220,.16)",o.fillRect(e,i-1.5,n,3),o.fillStyle=tt.gold,o.fillRect(e,i-1.5,n*r,3),o.save(),o.translate(e+n*r,i),o.rotate(Math.PI/4),o.fillStyle=tt.goldL,o.fillRect(-5,-5,10,10),o.lineWidth=1,o.strokeStyle=tt.goldD,o.strokeRect(-5,-5,10,10),o.restore()}toggle(t,e,i,n,r){let a=this.ease("t"+t,n?1:0,18),o=this.g;this.zone(t,e,i-11,42,22,()=>r(!n),{pad:6}),this.shape(e,i-9,42,18,5),o.fillStyle=n?"rgba(160,116,42,.9)":"rgba(40,36,40,.9)",o.fill(),o.lineWidth=.8,o.strokeStyle=n?tt.gold:tt.faint,o.stroke(),o.save(),o.translate(e+11+a*20,i),o.rotate(Math.PI/4),o.fillStyle=n?tt.goldL:"#8b8274",o.fillRect(-4.6,-4.6,9.2,9.2),o.restore()}sheet(t,e,i){this.pic[t]={img:e,map:i},this.dirty=!0}icon(t,e,i,n,r,a=r,o={}){let l=this.pic[t],c=l==null?void 0:l.map[e],h=this.g;if(o.a!=null&&(h.globalAlpha=o.a),c){let f=o.crop||[0,0,1,1];h.drawImage(l.img,c[0]+c[2]*f[0],c[1]+c[3]*f[1],c[2]*f[2],c[3]*f[3],i,n,r,a)}else h.fillStyle="#241f26",h.fillRect(i,n,r,a),this.text(String(e).slice(0,2).toUpperCase(),i+r/2,n+a/2,r*.4,{al:"center",c:tt.dim});h.globalAlpha=1}tile(t,e,i,n,r,a={}){let o=this.g;e?(o.save(),this.shape(i,n,r,r,r*.17),o.clip(),this.icon(t,e,i,n,r,r,{a:a.dim?.4:1}),o.restore()):(this.shape(i,n,r,r,r*.17),o.fillStyle="rgba(20,17,21,.72)",o.fill()),this.shape(i,n,r,r,r*.17),o.lineWidth=a.on?1.8:.9,o.strokeStyle=a.on?tt.goldL:a.c||(e?"rgba(232,195,108,.62)":tt.faint),o.stroke()}};var Lt=[],vi={},xn={},ri={};var fa=6.283185307179586,Os=3.141592653589793,_i=30,Ii=1/_i,Vt=s=>Math.round(s*_i),Ji=(s,t,e)=>s<t?t:s>e?e:s;var ve=(s,t)=>Math.sqrt(s*s+t*t),It=(s,t)=>ve(s.x-t.x,s.y-t.y);function Cr(s){for(;s>Os;)s-=fa;for(;s<-Os;)s+=fa;return s}function Si(s){s=Cr(s),s>Os/2?s=Os-s:s<-Os/2&&(s=-Os-s);let t=s*s;return s*(1+t*(-1/6+t*(1/120+t*(-1/5040+t*(1/362880-t/39916800)))))}var Di=s=>Si(s+Os/2);function G0(s){let t=s/(1+Math.sqrt(1+s*s)),e=t/(1+Math.sqrt(1+t*t)),i=e*e;return 4*e*(1+i*(-1/3+i*(1/5+i*(-1/7+i*(1/9-i/11)))))}function Ei(s,t){let e=t<0?-t:t,i=s<0?-s:s;if(e===0&&i===0)return 0;let n=e>=i?G0(i/e):Os/2-G0(e/i);return t<0&&(n=Os-n),s<0?-n:n}function jd(s){s.rng=s.rng+1831565813|0;let t=Math.imul(s.rng^s.rng>>>15,1|s.rng);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}var cr=[],ai={};function Ht(s,t,e,i,n,r=[],a="",o={}){let l={id:s,name:t,cat:e,cost:i,stats:n,from:r,text:a,n:cr.length+1,tier:r.length?i>1300?3:2:1,...o};cr.push(l),ai[s]=l}Ht("blade1","Whittled Blade","atk",260,{ad:14});Ht("loop1","Quick Loop","atk",260,{as:10});Ht("tooth1","Lucky Tooth","atk",300,{cc:6});Ht("fang1","Leech Fang","atk",340,{ls:7});Ht("page1","Old Page","mag",260,{ap:18});Ht("bead1","Blue Bead","mag",220,{mp:220,mpr:2});Ht("vest1","Quilted Vest","def",230,{ar:13});Ht("wool1","Wool Charm","def",230,{mr:13});Ht("heart1","Red Bead","def",300,{hp:200});Ht("boots1","Worn Boots","boot",250,{ms:.4},[],"",{boot:1});Ht("knife1","Forager\u2019s Knife","jng",300,{ad:6,ap:8},[],"Deals 45% more damage to monsters. Monster kills give 25% more gold.",{p:"forage"});Ht("blade2","Soldier\u2019s Edge","atk",700,{ad:32},["blade1"]);Ht("barb2","Piercing Barb","atk",760,{ad:18,pen:10},["blade1"]);Ht("loop2","Twin Loops","atk",660,{as:22},["loop1"]);Ht("tooth2","Keen Tooth","atk",720,{cc:14},["tooth1"]);Ht("fang2","Red Fang","atk",800,{ad:16,ls:11},["fang1"]);Ht("page2","Bound Pages","mag",740,{ap:42},["page1"]);Ht("lens2","Clear Lens","mag",760,{ap:24,mpen:10},["page1"]);Ht("calm2","Calm Stone","mag",640,{mp:350,mpr:4,cdr:6,ap:14},["bead1"]);Ht("mail2","Ring Mail","def",660,{ar:32},["vest1"]);Ht("cloak2","Warding Cloak","def",660,{mr:32},["wool1"]);Ht("belt2","Stout Belt","def",760,{hp:480},["heart1"]);Ht("boots_ar","Marching Boots","boot",720,{ms:.65,ar:22},["boots1"],"",{boot:1});Ht("boots_mr","Warded Boots","boot",720,{ms:.65,mr:22},["boots1"],"",{boot:1});Ht("boots_as","Swift Boots","boot",720,{ms:.65,as:16},["boots1"],"",{boot:1});Ht("boots_mp","Glass Slippers","boot",720,{ms:.65,mpen:10},["boots1"],"",{boot:1});Ht("boots_cd","Restless Boots","boot",720,{ms:.65,cdr:10},["boots1"],"",{boot:1});Ht("boots_fast","Courier\u2019s Boots","boot",700,{ms:1},["boots1"],"",{boot:1});Ht("kingbreaker","Kingbreaker","atk",1980,{ad:45,as:25},["blade2","loop2"],"Basic attacks also deal 7% of the target\u2019s current HP (at most 60 to monsters).",{p:"kingbreaker"});Ht("sundown","Sundown Edge","atk",2250,{ad:95},["blade2","blade2"],"Gain 14% more attack.",{p:"sundown"});Ht("cuts","Thousand Cuts","atk",1850,{as:32,cc:10,ad:14},["loop2","tooth1"],"Each basic attack gives 6% attack speed for 3 s, up to 6 times.",{p:"cuts"});Ht("storm","Storm Knuckle","atk",1900,{as:25,cc:20},["loop2","tooth2"],"Every third basic attack throws lightning at 3 enemies for 90 + 25% attack.",{p:"storm"});Ht("grin","Grinning Skull","atk",2050,{ad:45,cc:22,cd:35},["tooth2","blade2"],"Critical hits deal 35% more.");Ht("drink","Widow\u2019s Drink","atk",1950,{ad:55,ls:18},["fang2","blade2"],"Below 40% HP, lifesteal is doubled.",{p:"drink"});Ht("splitter","Splitter","atk",1880,{ad:48,apen:32},["barb2","blade1"],"Ignores 32% of the target\u2019s armour.");Ht("oath","Hunter\u2019s Oath","atk",1780,{ad:50,cdr:10,msp:4,mp:250},["blade2","calm2"],"After a skill, the next basic attack deals 65% attack more. Once every 1.5 s.",{p:"oath"});Ht("drum","War Drum","atk",1820,{ad:38,hp:480,cdr:10},["blade2","belt2"],"Each hit on a hero adds 3% damage for 4 s, up to 5 times.",{p:"drum"});Ht("shears","Night Shears","atk",1840,{ad:58,pen:16,msp:4},["barb2","blade2"],"The first hit on a hero after 5 s without fighting deals 110 + 30% attack more.",{p:"shears"});Ht("leash","Last Leash","atk",1790,{ad:42,hp:300,as:12},["blade2","heart1"],"Basic attacks slow by 18% for 1 s and cut the target\u2019s healing by 40% for 3 s.",{p:"leash"});Ht("lantern","Deep Lantern","mag",2200,{ap:88},["page2","page2"],"Gain 20% more magic power.",{p:"lantern"});Ht("cinder","Cinder Crown","mag",1900,{ap:62,hp:350},["page2","heart1"],"Skills burn for 2.4% of the target\u2019s max HP over 3 s.",{p:"cinder"});Ht("thunder","Quiet Thunder","mag",1850,{ap:68,mp:300,msp:4},["page2","calm2"],"A skill hit calls a bolt for 110 + 30% magic power. Once every 6 s.",{p:"thunder"});Ht("needle","Glass Needle","mag",1880,{ap:58,ampen:35},["lens2","page1"],"Ignores 35% of the target\u2019s magic resistance.");Ht("chime","Frost Chime","mag",1780,{ap:55,hp:420,cdr:5},["page2","heart1"],"Skills slow by 16% for 1.5 s.",{p:"chime"});Ht("clock","Hourless Clock","mag",1760,{ap:52,hp:260,mp:400,cdr:10},["calm2","page1"],"Grows with every minute it\u2019s held: 4 magic power and 25 HP, up to 8 times.",{p:"clock"});Ht("ladle","Soul Ladle","mag",1820,{ap:60,sv:18,hp:260},["page2","fang1"],"Skills heal for 18% of the damage they deal.");Ht("stillwater","Stillwater Charm","mag",1780,{ap:48,ar:28,cdr:8},["page2","vest1"],"Use: turn to still water for 2 s. Nothing can touch you, and you can\u2019t act. 80 s cooldown.",{p:"stillwater",act:80});Ht("bramble","Bramble Coat","def",1700,{ar:72,hp:200},["mail2","mail2"],"Sends back 28% of each basic attack\u2019s damage.",{p:"bramble"});Ht("bulwark","Cold Bulwark","def",1760,{ar:52,hp:380,cdr:10,mp:200},["mail2","calm2"],"Enemies within reach of you attack 25% slower.",{p:"bulwark"});Ht("mantle","Evening Mantle","def",1760,{mr:58,hp:500,hpr:6},["cloak2","belt2"],"Each magic hit cuts the next by 6% for 5 s, up to 5 times.",{p:"mantle"});Ht("heartwood","Heartwood Plate","def",1800,{hp:1150},["belt2","belt2"],"Out of combat, heal 2% of max HP a second.",{p:"heartwood"});Ht("dawn","Second Dawn","def",1900,{ar:34,mr:24,hp:300,ad:12},["mail2","heart1"],"When you\u2019d fall, rise again after 2.5 s with 35% HP. 180 s cooldown.",{p:"dawn"});Ht("seal","Dominion Seal","def",1720,{ar:48,hp:420,cdr:10},["mail2","heart1"],"Enemies near you heal 45% less.",{p:"seal"});Ht("ember","Ember Mail","def",1680,{hp:700,ar:28},["belt2","vest1"],"Burns everything near you for 28 + 1.3% of your max HP a second.",{p:"ember"});Ht("gravel","Gravel Heart","def",1780,{hp:780,mr:34},["belt2","cloak2"],"Falling under 40% HP gives a shield of 22% max HP. 60 s cooldown.",{p:"gravel"});for(let s of cr)s.sum=s.from.reduce((t,e)=>t+ai[e].cost,0);var Ti=s=>cr[s-1];var ii=104,ni=46,ms=.5,In=ii/ms,ua=ni/ms,Ln=s=>s.concat(s.map(t=>t.length===5?[-t[0],-t[1],-t[2],-t[3],t[4]]:[-t[0],-t[1],t[2]])),W0=[{key:"crownfall",name:"Crownfall",line:"A broken palace above the clouds, at sunrise",walk:Ln([[-41,0,-37,0,8.6],[-40,0,0,0,5.4],[-34,-6,-28,-12.5,2.7],[-28,-12.5,-21,-13.2,2.8],[-21,-13.4,-21,-13.4,4.3],[-21,-13,-10,-13.4,2.5],[-10.5,-13.6,-10.5,-13.6,3.6],[-10,-13.4,0,-14,2.6],[0,-14.4,0,-14.4,5.2],[0,-14,0,0,2.9],[-20,-11,-17.5,-4,2.1],[-10,-12,-7.6,-4,2],[-34,6,-29,12.5,2.7],[-29,12.5,-23,13.4,2.8],[-22.5,13.4,-22.5,13.4,4.3],[-22,13.4,-10,13,2.5],[-11,13.4,-11,13.4,3.4],[-22,11,-20,4,2.1]]),rock:Ln([[-15.6,-13.2,1.1],[-26.5,9.6,.9]]),brush:Ln([[-4.6,-4.7,-1.8,-4.9,1.15],[-14.6,4.7,-12,4.9,1.1],[-5.6,-13.4,-4,-13.8,1.2],[-27.4,-13.6,-26,-13.8,1.1],[-16.6,13.2,-15,13,1.15]]),camps:Ln([[-21,-13.8,1],[-22.8,13.8,2],[-10.5,-14,3],[-11,13.8,3]]),pits:[[0,-15,5],[0,15,4]]},{key:"lanterndeep",name:"Lantern Deep",line:"A drowned temple town, lit by its lanterns",walk:Ln([[-41,0,-37,0,8.6],[-40,0,0,0,5.4],[-35,-6.5,-31,-14,2.6],[-31,-14,-20,-15,2.4],[-24,-14.6,-24,-14.6,4.1],[-20,-15,-12,-11.4,2.3],[-12.4,-11.6,-12.4,-11.6,3.5],[-12,-11.4,0,-14,2.4],[0,-14.4,0,-14.4,5.4],[0,-14,0,0,3.1],[-25,-12,-25,-4,2.1],[-13,-10,-12,-4,2.2],[-35,6.5,-30,11.6,2.6],[-30,11.6,-20,11.8,2.5],[-20,12.4,-20,12.4,4.2],[-20,13,-11,15.6,2.4],[-10.6,15,-10.6,15,3.5],[-10,15,0,14.4,2.4],[-19,10,-16.5,4,2.1]]),rock:Ln([[-17.2,-12.6,.9],[-28,12.4,.8]]),brush:Ln([[-6.8,4.7,-4,4.9,1.15],[-18,-4.7,-15.4,-4.9,1.1],[-6.6,-12.6,-5,-13,1.2],[-31.2,-12,-31.4,-13.4,1.1],[-15.6,14.2,-14,14.8,1.1],[-12.6,-6.8,-12.6,-7.6,1.1]]),camps:Ln([[-24.2,-15,1],[-20,13,2],[-12.6,-12.2,3],[-10.6,15.6,3]]),pits:[[0,-15,5],[0,15,4]]},{key:"rootwild",name:"Rootwild",line:"An old fortress the giant trees took back",walk:Ln([[-41,0,-37,0,8.6],[-40,0,0,0,5.4],[-34,-6,-27,-10.6,2.8],[-27,-10.6,-19,-14.6,2.6],[-19,-14.4,-19,-14.4,4.3],[-19,-14.4,-9,-11.6,2.5],[-9.4,-11.6,-9.4,-11.6,3.4],[-9,-11.6,0,-14,2.5],[0,-14.4,0,-14.4,5.4],[0,-14,0,0,3],[-18,-12,-20,-4,2.2],[-8.6,-10,-8,-4,2],[-34,6,-28,14.4,2.7],[-28,14.4,-18,12.6,2.6],[-25.4,14,-25.4,14,4.3],[-18,12.6,-8,13.6,2.4],[-13,13.4,-13,13.4,3.6],[-8,13.6,0,14.4,2.4],[-24,12,-22.6,4,2.1]]),rock:Ln([[-23.4,-12.4,1],[-20.4,13.6,.8]]),brush:Ln([[-9.6,4.7,-6.4,4.9,1.2],[-15.4,-4.7,-12.4,-4.9,1.2],[-3.4,-6.2,-3.2,-7.4,1.1],[-14.4,-13.2,-13,-12.8,1.2],[-30.6,11,-29.8,12.4,1.1],[-7,13.4,-5.4,13.8,1.2],[-20.4,-8,-20.2,-7,1.1]]),camps:Ln([[-19,-15,1],[-25.6,14.6,2],[-9.4,-12.2,3],[-13,14,3]]),pits:[[0,-15,5],[0,15,4]]}],zc=40,Ai=45.6,q0=[[-13.4,0],[-26.6,0]],Tv=.25;function V0(s,t,e){let i=e[2]-e[0],n=e[3]-e[1],r=i*i+n*n,a=r?Ji(((s-e[0])*i+(t-e[1])*n)/r,0,1):0,o=s-e[0]-i*a,l=t-e[1]-n*a;return Math.sqrt(o*o+l*l)-e[4]}var Av=(s,t,e)=>{let i=Ji(.5+.5*(t-s)/e,0,1);return t+(s-t)*i-e*i*(1-i)},Qd=[];function ji(s){if(Qd[s])return Qd[s];let t={...W0[s],n:s},e=new Float64Array((In+1)*(ua+1));for(let n=0;n<=ua;n++)for(let r=0;r<=In;r++){let a=r*ms-ii/2,o=n*ms-ni/2,l=99;for(let c of t.walk)l=Av(l,V0(a,o,c),1.6);for(let c of t.rock){let h=a-c[0],f=o-c[1];l=Math.max(l,c[2]-Math.sqrt(h*h+f*f))}e[n*(In+1)+r]=-l}t.free=e;let i=new Uint8Array(In*ua);for(let n=0;n<ua;n++)for(let r=0;r<In;r++){let a=(r+.5)*ms-ii/2,o=(n+.5)*ms-ni/2;for(let l=0;l<t.brush.length;l++)V0(a,o,t.brush[l])<Tv&&(i[n*In+r]=l+1)}return t.br=i,Qd[s]=t,t}var gs=W0.map((s,t)=>({n:t,key:s.key,name:s.name,line:s.line}));function Dn(s,t,e){let i=Ji((t+ii/2)/ms,0,In-.001),n=Ji((e+ni/2)/ms,0,ua-.001),r=Math.floor(i),a=Math.floor(n),o=i-r,l=n-a,c=a*(In+1)+r,h=s.free;return(h[c]*(1-o)+h[c+1]*o)*(1-l)+(h[c+In+1]*(1-o)+h[c+In+2]*o)*l}var Bc=.25;function Hc(s,t,e){let i=!1;for(let n=0;n<3;n++){let r=Dn(s,t.x,t.y);if(r>=e)break;i=!0;let a=Dn(s,t.x+Bc,t.y)-Dn(s,t.x-Bc,t.y),o=Dn(s,t.x,t.y+Bc)-Dn(s,t.x,t.y-Bc),l=Math.sqrt(a*a+o*o);if(l<1e-6){t.x*=.98,t.y*=.9;continue}let c=(e-r)/l;t.x+=a*c,t.y+=o*c}return i}function X0(s,t,e){let i=Math.floor((t+ii/2)/ms),n=Math.floor((e+ni/2)/ms);return i<0||n<0||i>=In||n>=ua?0:s.br[n*In+i]}function po(s,t,e,i){let n={x:Ji(t,-ii/2+1,ii/2-1),y:Ji(e,-ni/2+1,ni/2-1)};for(let r=0;r<40&&Dn(s,n.x,n.y)<i;r++)Hc(s,n,i);return n}var ei=ii,pa=ni,tf=[];function Rv(s){if(tf[s.n])return tf[s.n];let t=new Float32Array(ei*pa);for(let e=0;e<pa;e++)for(let i=0;i<ei;i++){let n=Dn(s,i+.5-ii/2,e+.5-ni/2);t[e*ei+i]=n<.6?0:n<1.2?1.6:1}return tf[s.n]=t}function Gc(s,t,e,i,n){let r=Rv(s),a=(w,y)=>{let S=po(s,w,y,.65),R=Math.floor(S.x+ii/2),A=Math.floor(S.y+ni/2);if(r[A*ei+R])return A*ei+R;let k=1e9,U=-1;for(let P=A-3;P<=A+3;P++)for(let B=R-3;B<=R+3;B++){if(B<0||P<0||B>=ei||P>=pa||!r[P*ei+B])continue;let Y=(B-R)*(B-R)+(P-A)*(P-A);Y<k&&(k=Y,U=P*ei+B)}return U},o=a(t,e),l=a(i,n);if(o<0||l<0)return[[i,n]];let c=new Float32Array(ei*pa).fill(1e9),h=new Int32Array(ei*pa).fill(-1),f=l%ei,d=l/ei|0,p=w=>ve(w%ei-f,(w/ei|0)-d),u=[[p(o),o]];c[o]=0;let x=w=>{u.push(w);let y=u.length-1;for(;y;){let S=y-1>>1;if(u[S][0]<=u[y][0])break;[u[S],u[y]]=[u[y],u[S]],y=S}},m=()=>{let w=u[0],y=u.pop();if(u.length){u[0]=y;let S=0;for(;;){let R=S*2+1;if(R>=u.length||(R+1<u.length&&u[R+1][0]<u[R][0]&&R++,u[S][0]<=u[R][0]))break;[u[R],u[S]]=[u[S],u[R]],S=R}}return w};for(;u.length;){let[,w]=m();if(w===l)break;let y=w%ei,S=w/ei|0;for(let R=-1;R<=1;R++)for(let A=-1;A<=1;A++){if(!A&&!R)continue;let k=y+A,U=S+R;if(k<0||U<0||k>=ei||U>=pa)continue;let P=U*ei+k;if(!r[P]||A&&R&&(!r[S*ei+k]||!r[U*ei+y]))continue;let B=c[w]+r[P]*(A&&R?1.414:1);B<c[P]&&(c[P]=B,h[P]=w,x([B+p(P),P]))}}if(h[l]<0&&o!==l)return[[i,n]];let g=[];for(let w=l;w>=0&&w!==o;w=h[w])g.push([w%ei+.5-ii/2,(w/ei|0)+.5-ni/2]);g.reverse();let v=(w,y,S,R)=>{let A=ve(S-w,R-y);for(let k=.5;k<A;k+=.5)if(Dn(s,w+(S-w)*k/A,y+(R-y)*k/A)<.62)return!1;return!0},b=[],_=t,M=e;for(let w=0;w<g.length;){let y=w;for(;y+1<g.length&&y-w<14&&v(_,M,g[y+1][0],g[y+1][1]);)y++;b.push(g[y]),[_,M]=g[y],w=y+1}if(b.length){let w=po(s,i,n,.6);b[b.length-1]=[w.x,w.y]}else b.push([i,n]);return b}var I={HERO:0,CREEP:1,TOWER:2,CORE:3,MON:4,PET:5},J0=["melee","ranged","siege","super","boss"],Rt={TIDE:1,EMBER:2,PACK:3,LURK:4,BOSS:5},bi=[{key:"skip",name:"Skip",cd:100,range:4,cast:"dir",text:"Skip 4 steps at once, even through a wall."},{key:"gust",name:"Gust",cd:80,cast:"self",text:"Run 45% faster for 5 s. Slows can\u2019t catch you."},{key:"mend",name:"Mend",cd:85,cast:"self",text:"Heal 14% of max HP and clear burns."},{key:"shake",name:"Shake Off",cd:85,cast:"self",text:"Break free of any stun, root or slow and shrug off new ones for 1.2 s."},{key:"ward",name:"Ward",cd:75,cast:"self",text:"A shield of 420 + 65 per level for 4 s."},{key:"spite",name:"Spite",cd:75,cast:"self",text:"For 3 s take 35% less and send back 25% of it."},{key:"reap",name:"Reap",cd:85,range:5,cast:"unit",text:"True damage to one enemy hero: 120 + 25 per level and 13% of their missing HP."},{key:"cull",name:"Cull",cd:40,range:4,cast:"unit",text:"Heavy true damage to a monster or creep: 520 + 80 per level. Heals you if it falls."}],ef=15,Cv=300,mo=Vt(5),nf=9.5,ga=128,j0=[],Q0=[];for(let s=0;s<ga;s++)j0.push(Di(s/ga*fa)),Q0.push(Si(s/ga*fa));var Zn=(s,t)=>{let e=Math.atan2(t,s);return(Math.round(e/fa*ga)+ga)%ga},Wc=s=>105+52*(s-1);function tp({seed:s=1,map:t=0,heroes:e}){let i={tick:0,rng:s|0,map:t,next:1,u:[],pr:[],zn:[],tm:[],wl:[],ev:[],over:0,win:-1,kills:[0,0],tk:[0,0],first:0,wave:0,camp:[],boss:[0,0]};e.forEach((r,a)=>{var c;let o=Lt[r.h],l={id:i.next++,k:I.HERO,t:a,h:r.h,x:a?Ai:-Ai,y:0,r:.5,f:a?Math.fround(3.140625):0,hp:1,mhp:1,mp:1,mmp:1,lv:1,xp:0,gold:Cv,made:0,inv:[0,0,0,0,0,0],sk:[0,0,0],cd:[0,0,0,0,0],cdm:[1,1,1,1,1],rc:[0,0,0],rx:[0,0,0],ry:[0,0,0],sp:r.spell??0,st:[],s:null,m:null,d:1,at:0,att:0,atw:0,atid:0,atn:0,ac:0,cast:null,dash:null,buf:null,rec:0,dead:0,ld:9999,lf:9999,kk:0,kd:0,ka:0,lh:0,dmg:0,tdm:0,tak:0,str:0,src:0,srt:0,p:{},ip:{},vis:3,br:0,mv:0,hgt:0,ag:0,ko:0,z:0};ys(l),(c=o.init)==null||c.call(o,i,l),i.u.push(l),ep(i,l),l.hp=l.mhp,l.mp=l.mmp});for(let r=0;r<2;r++){let a=r?1:-1;q0.forEach(([o,l],c)=>i.u.push(Y0(i,I.TOWER,r,-o*a,l,c))),i.u.push(Y0(i,I.CORE,r,a*zc,0,2))}let n=ji(t);for(let r of n.camps)i.camp.push({x:r[0],y:r[1],k:r[2],at:Vt(r[2]===Rt.PACK?35:30),up:0});for(let r of n.pits)i.camp.push({x:r[0],y:r[1],k:r[2],at:Vt(r[2]===Rt.BOSS?180:45),up:0});return i}function Y0(s,t,e,i,n,r){let a=[2900,3600,4600][r];return{id:s.next++,k:t,t:e,n:r,x:i,y:n,r:r===2?1.5:1,f:0,hp:a,mhp:a,sh:r===0?900:0,s:{ar:40,mr:40},m:{dr:0,da:0},st:[],tgt:0,tt:0,hot:0,ac:0,vis:3,ld:9999,dead:0,z:0,br:0}}var le=(s,t)=>{if(!t)return null;for(let e of s.u)if(e.id===t)return e;return null};var Xc=(s,t)=>s.u[t.t?0:1],Kn=s=>s&&!s.dead&&s.hp>0,Ce=s=>s.k===I.HERO,ke=s=>s.k===I.TOWER||s.k===I.CORE;var Te=(s,t)=>t>1||s.t===t||s.vis>>t&1,me=s=>Kn(s)&&!(s.m&&s.m.ut),xs=(s,t)=>t.k===I.CORE&&s.u.some(e=>e.k===I.TOWER&&e.t===t.t&&!e.dead)?!0:t.k===I.TOWER&&t.n===1&&s.u.some(e=>e.k===I.TOWER&&e.t===t.t&&e.n===0&&!e.dead),He=(s,t)=>{if(!s.inv)return 0;for(let e of s.inv)if(e&&Ti(e).p===t)return 1;return 0};function ep(s,t){var h;let e=Lt[t.h],i=e.base,n=e.grow,r=t.lv-1,a={hp:i.hp+n.hp*r,mp:i.mp+(n.mp||0)*r,ad:i.ad+n.ad*r,ap:0,ar:i.ar+n.ar*r,mr:i.mr+n.mr*r,as:0,cc:0,cd:80,ls:0,sv:0,pen:0,apen:0,mpen:0,ampen:0,cdr:0,ms:i.ms,msp:0,hpr:i.hpr+(n.hpr||0)*r,mpr:i.mpr+(n.mpr||0)*r,bas:i.as,bad:0,range:i.range};a.bad=a.ad,a.as=n.as*r;let o=0;for(let f of t.inv){if(!f)continue;let d=Ti(f);if(d.boot){if(o)continue;o=1}for(let p in d.stats)a[p]=(a[p]||0)+d.stats[p]}if(He(t,"clock")){let f=Math.min(8,t.ip.clock||0);a.ap+=4*f,a.hp+=25*f}(h=e.stats)==null||h.call(e,s,t,a),He(t,"sundown")&&(a.ad*=1.14),He(t,"lantern")&&(a.ap*=1.2),Ae(t,"tide")&&(a.cdr+=10,a.mpr+=6+t.lv),a.cdr=Math.min(40,a.cdr),a.cc=Math.min(100,a.cc),a.pmul=(t.p.adp||0)/100+1,a.ad*=a.pmul;let l=t.mhp>1?t.hp/t.mhp:1,c=t.mhp;t.mhp=Math.round(a.hp),t.s?t.mhp>c?t.hp+=t.mhp-c:t.hp=Math.min(t.hp,t.mhp):t.hp=t.mhp*l,t.mmp=Math.round(a.mp),t.mp=Math.min(t.mp,t.mmp),t.s=a,t.d=0}var sf=s=>s.s.ms*(1+(s.s.msp+s.m.ms)/100)*(1-s.m.slow),rf=s=>Ji(s.s.bas*(1+(s.s.as+s.m.as)/100)*(1-s.m.chill),.35,3),kr=s=>s.s.range+(s.m.rng||0),Ae=(s,t)=>{for(let e of s.st)if(e.k===t)return e;return null};function Tt(s,t,e,i,n,r=0,a=null){if(!Kn(e))return null;let o=Math.round(n*_i),l=null;for(let c of e.st)c.k===i&&(i!=="shield"||c.x===a)&&(l=c);return l?(l.t=Math.max(l.t,o),l.T=Math.max(l.T,o),l.v=Math.max(l.v,r),l.src=t?t.id:0):(l={k:i,t:o,T:o,v:r,src:t?t.id:0,x:a},e.st.push(l)),ys(e),l}var Ni=(s,t)=>{s.st=s.st.filter(e=>e.k!==t),ys(s)},ip={stun:1,root:1,sil:1,air:1,slow:1,blind:1};function ce(s,t,e,i,n,r=0){return!Kn(e)||ke(e)||e.k===I.MON&&e.n===Rt.BOSS||e.k===I.CREEP&&e.n===4||e.m.free&&ip[i]||e.m.ut?!1:(Tt(s,t,e,i,n,r),(i==="stun"||i==="air")&&(e.cast&&!e.cast.solid&&kv(s,e),e.dash&&!e.dash.solid&&(e.dash=null),e.at=0),i!=="slow"&&(e.rec=0),Ce(e)&&t&&Ce(t)&&(np(s,t,e),i!=="slow"&&s.ev.push({k:"cc",u:e.id,v:i,s:n})),!0)}function kv(s,t){t.cast=null,s.ev.push({k:"halt",u:t.id})}var Pv={stun:0,root:0,sil:0,slow:0,ms:0,as:0,dr:0,da:0,inv:0,camo:0,ut:0,free:0,chill:0,cut:0,ground:0,blind:0,rng:0,sh:0};function ys(s){let t={...Pv};for(let e of s.st)switch(e.k){case"stun":case"air":t.stun=1;break;case"root":t.root=1;break;case"sil":t.sil=1;break;case"slow":t.slow=Math.max(t.slow,e.v);break;case"ms":case"ms2":t.ms+=e.v;break;case"as":case"cuts":case"as2":t.as+=e.v;break;case"dr":case"dr2":t.dr=1-(1-t.dr)*(1-e.v);break;case"da":case"drum":t.da+=e.v;break;case"inv":t.inv=1;break;case"camo":t.camo=1;break;case"ut":t.ut=1;break;case"free":t.free=1;break;case"chill":t.chill=Math.max(t.chill,e.v);break;case"cut":t.cut=Math.max(t.cut,e.v);break;case"ground":t.ground=1;break;case"blind":t.blind=1;break;case"rng":t.rng+=e.v;break;case"shield":t.sh+=e.v;break}t.free&&(t.stun=t.root=t.sil=t.slow=t.chill=0),s.m=t}function Bs(s,t,e,i,n,r="a"){Tt(s,t,e,"shield",n,i,r),s.ev.push({k:"shield",u:e.id,v:i})}function on(s,t,e,i){if(!Kn(t)||e<=0)return 0;let n=Math.min(t.mhp-t.hp,e*(1-(t.m?t.m.cut:0)));return t.hp+=n,!i&&n>=1&&s.ev.push({k:"heal",u:t.id,v:n}),n}function np(s,t,e){e.src=t.id,e.srt=s.tick}function Ut(s,t,e,i,n=0,r={}){var h,f;if(!Kn(e)||i<=0||e.m&&e.m.ut||ke(e)&&xs(s,e))return 0;let a=t&&t.k===I.PET&&le(s,t.own)||t,o=t&&t.s,l=i;if(n<2&&e.s){let d=n?e.s.mr:e.s.ar;a&&a.s&&a.k===I.HERO&&(d=n?Math.max(0,d-a.s.mpen)*(1-a.s.ampen/100):Math.max(0,d-a.s.pen)*(1-a.s.apen/100)),t&&t.pierce&&(d*=1-t.pierce),l*=120/(120+d)}if(a&&a.m&&a.m.da&&(l*=1+a.m.da/100),e.m&&e.m.dr&&(l*=1-e.m.dr),e.k===I.MON&&a&&Ce(a)&&He(a,"forage")&&(l*=1.45),ke(e)&&a){if(a.k===I.HERO||a.k===I.PET){let d=0;for(let p of s.u)p.k===I.CREEP&&p.t===a.t&&!p.dead&&It(p,e)<8.5&&(d=1);l*=d?1:.3}n===1&&(l*=.7)}if(n===1&&Ce(e)&&He(e,"mantle")){let d=Math.min(5,e.ip.mant||0);l*=1-.06*d,e.ip.mant=Math.min(5,d+1),e.ip.mantt=s.tick}if(Ce(e)){let d=(f=(h=Lt[e.h]).taken)==null?void 0:f.call(h,s,e,a,l,n,r);d!=null&&(l=d)}if(l<.5)return 0;let c=l;if(e.ld=0,e.sh>0){let d=Math.min(e.sh,l);e.sh-=d,l-=d,e.sh<=0&&d&&(s.ev.push({k:"plate",u:e.id,x:e.x,y:e.y}),a&&Ce(a)&&ma(s,a,120))}if(e.m&&e.m.sh>0){for(let d of e.st){if(d.k!=="shield"||l<=0)continue;let p=Math.min(d.v,l);d.v-=p,l-=p,d.v<=0&&(d.t=0)}e.st=e.st.filter(d=>d.k!=="shield"||d.v>0),ys(e)}if(e.hp-=l,a&&Ce(a)){Ce(e)&&(a.dmg+=c),ke(e)&&(a.tdm+=c),r.dot||(a.lf=0),Ce(e)&&e.t!==a.t&&(np(s,a,e),a.ag=Vt(2.2),a.agt=e.id);let d=r.basic?a.s.ls:r.skill?a.s.sv+a.s.ls*.3:0;r.basic&&He(a,"drink")&&a.hp<a.mhp*.4&&(d*=2),(e.k===I.TOWER||e.k===I.CORE)&&(d=0),d&&on(s,a,c*d*(r.aoe?.5:1)/100,!0),r.skill&&!r.proc&&Lv(s,a,e,r)}if(Ce(e)&&(e.tak+=c,e.rec=0,r.basic&&a&&a.k!==I.TOWER&&a.k!==I.CORE&&He(e,"bramble")&&Ut(s,e,a,24+c*.28,1,{proc:1,dot:1}),Ae(e,"spite")&&a&&!r.proc&&!ke(a)&&Ut(s,e,a,c*.25,1,{proc:1,dot:1}),He(e,"gravel")&&e.hp<e.mhp*.4&&e.hp>0&&!(e.ip.grav>s.tick)&&(e.ip.grav=s.tick+Vt(60),Bs(s,e,e,e.mhp*.22,4,"gravel"))),t&&s.ev.push({k:"dmg",u:e.id,by:a?a.id:0,v:c,ty:n,c:r.crit?1:0,b:r.basic?1:0,d:r.dot?1:0,x:e.x,y:e.y}),e.k===I.MON&&a&&!e.back){e.tgt=a.id,e.idle=0;for(let d of s.u)d.k===I.MON&&d.cmp===e.cmp&&!d.tgt&&!d.back&&(d.tgt=a.id)}return e.hp<=0&&sp(s,e,a),c}function Lv(s,t,e,i){e.k===I.TOWER||e.k===I.CORE||(He(t,"chime")&&ce(s,t,e,"slow",1.5,.16),He(t,"cinder")&&!i.dot&&Tt(s,t,e,"cinder",3,1),He(t,"thunder")&&!(t.ip.thun>s.tick)&&(t.ip.thun=s.tick+Vt(6),s.ev.push({k:"bolt",x:e.x,y:e.y}),Ut(s,t,e,110+t.s.ap*.3,1,{skill:1,proc:1})))}function af(s,t,e,i=1,n=0){var h;if(!me(e))return;let r=t.s,a=Lt[t.h],o={a:r.ad*(a.apb,1)+(a.apb||0)*r.ap,mul:i,type:a.magic?1:0,crit:jd(s)*100<r.cc,x:0,xt:0};(h=a.basic)==null||h.call(a,s,t,e,o,n);let l=o.a*o.mul;o.crit&&(l*=1+r.cd/100),t.ip.oath&&!n&&(l+=r.ad*.65,t.ip.oath=0,t.ip.oatht=s.tick+Vt(1.5)),!n&&He(t,"shears")&&Ce(e)&&t.ip.shr>=Vt(5)&&(l+=110+r.ad*.3,s.ev.push({k:"snip",x:e.x,y:e.y})),Ce(e)&&(t.ip.shr=0);let c={basic:1,crit:o.crit?1:0,aoe:n};if(Ut(s,t,e,l,o.type,c),o.x&&Ut(s,t,e,o.x,o.xt,{skill:1,proc:1}),!(n||!Kn(t))){if(He(t,"kingbreaker")&&!ke(e)&&Kn(e)&&Ut(s,t,e,Math.min(e.k===I.HERO?9999:60,e.hp*.07),0,{basic:1,proc:1,dot:1}),He(t,"cuts")){let f=Ae(t,"cuts");Tt(s,t,t,"cuts",3,Math.min(36,(f?f.v:0)+6))}if(He(t,"storm")&&(t.ip.storm=(t.ip.storm||0)+1,t.ip.storm>=3)){t.ip.storm=0;let f=0;for(let d of _e(s,t,e.x,e.y,4)){if(f++>=3)break;s.ev.push({k:"arc",x:f===1?t.x:e.x,y:f===1?t.y:e.y,x2:d.x,y2:d.y}),Ut(s,t,d,90+r.ad*.25,1,{proc:1,skill:1})}}if(He(t,"drum")&&Ce(e)){let f=Ae(t,"drum");Tt(s,t,t,"drum",4,Math.min(15,(f?f.v:0)+3))}He(t,"leash")&&!ke(e)&&(ce(s,t,e,"slow",1,.18),Tt(s,t,e,"cut",3,.4)),Ae(t,"ember")&&!ke(e)&&(Tt(s,t,e,"burn",2,10+t.lv*3),ce(s,t,e,"slow",1,a.base.range>3?.12:.24))}}var Pr=af;function ma(s,t,e){t.gold+=e,t.made+=e}function Vc(s,t,e){if(!(t.lv>=ef)){for(t.xp+=e;t.lv<ef&&t.xp>=Wc(t.lv);)t.xp-=Wc(t.lv),t.lv++,t.d=1,s.ev.push({k:"level",u:t.id,v:t.lv});t.lv>=ef&&(t.xp=0)}}var Iv=s=>s.lv-s.sk[0]-s.sk[1]-s.sk[2],Nn=(s,t)=>Iv(s)>0&&(t<2?s.sk[t]<6&&s.sk[t]<Math.ceil(s.lv/2):s.sk[2]<3&&s.lv>=4+s.sk[2]*4),Fs=s=>s.tick/(60*_i);function sp(s,t,e){var i,n,r,a,o,l,c,h;if(Ce(t)){if(He(t,"dawn")&&!(t.ip.dawn>s.tick)){t.ip.dawn=s.tick+Vt(180),t.hp=1,t.st=[],t.cast=null,t.dash=null,Tt(s,t,t,"ut",2.5),Tt(s,t,t,"stun",2.5),Tt(s,t,t,"dawn",2.5),s.ev.push({k:"dawn",u:t.id});return}if(t.hp=0,(n=(i=Lt[t.h]).fall)!=null&&n.call(i,s,t,e))return;let f=e&&Ce(e)?e:null;!f&&t.src&&s.tick-t.srt<Vt(10)&&(f=le(s,t.src)),t.dead=Math.round(Vt(Math.min(34,5+t.lv*1.25+Fs(s)*.7))),t.kd++,t.st=[],ys(t),t.cast=null,t.dash=null,t.buf=null,t.at=0,t.rec=0,t.rc=[0,0,0];let d=200;f?(t.str>1&&(d+=Math.min(300,(t.str-1)*70)),f.str<-1&&(d+=0),t.str<-1&&(d=Math.max(90,200+(t.str+1)*35)),s.first||(s.first=1,d+=100,s.ev.push({k:"first",u:f.id})),f.kk++,f.str=f.str>0?f.str+1:1,s.kills[f.t]++,ma(s,f,d),Vc(s,f,90+t.lv*24+Math.max(0,t.lv-f.lv)*30),(a=(r=Lt[f.h]).kill)==null||a.call(r,s,f,t),s.tick-(f.ko||-9999)<Vt(10)&&s.ev.push({k:"multi",u:f.id}),f.ko=s.tick,Ae(t,"tide")&&Tt(s,f,f,"tide",60),Ae(t,"ember")&&Tt(s,f,f,"ember",60),f.d=1):s.kills[1-t.t]++,t.str=t.str<0?t.str-1:-1,s.ev.push({k:"kill",u:t.id,by:f?f.id:e?e.id:0,v:f?d:0,x:t.x,y:t.y,s:f?f.str:0});return}if(t.hp=0,t.dead=1,t.k===I.CREEP){for(let f of[s.u[0],s.u[1]]){if(f.t===t.t||f.dead)continue;let d=e&&e.id===f.id,p=It(f,t)<11;if(d||p){Vc(s,f,t.xp);let u=d?t.gold:t.gold*.4;ma(s,f,u),d&&f.lh++,s.ev.push({k:"gold",u:f.id,v:u,x:t.x,y:t.y,l:d?1:0}),d&&((l=(o=Lt[f.h]).farm)==null||l.call(o,s,f,t))}}s.ev.push({k:"die",u:t.id,n:t.n,x:t.x,y:t.y,kk:t.k})}else if(t.k===I.MON){let f=s.camp[t.cmp];f.up--,f.up<=0&&(f.at=s.tick+Vt([0,75,75,60,80,120][t.n]),t.n===Rt.BOSS&&s.boss[0]++);let d=e&&Ce(e)?e:null;if(s.ev.push({k:"die",u:t.id,n:t.n,x:t.x,y:t.y,kk:t.k}),d){let p=t.gold*(He(d,"forage")?1.25:1);if(ma(s,d,p),Vc(s,d,t.xp),d.lh++,s.ev.push({k:"gold",u:d.id,v:p,x:t.x,y:t.y,l:1}),(h=(c=Lt[d.h]).farm)==null||h.call(c,s,d,t),t.n===Rt.TIDE&&Tt(s,d,d,"tide",75),t.n===Rt.EMBER&&Tt(s,d,d,"ember",75),t.n===Rt.LURK&&(on(s,d,d.mhp*.16),d.mp=Math.min(d.mmp,d.mp+d.mmp*.16),Tt(s,d,d,"ms",4,25)),(t.n===Rt.TIDE||t.n===Rt.EMBER)&&(s.ev.push({k:"buff",u:d.id,v:t.n}),d.d=1),t.n===Rt.BOSS){s.ev.push({k:"bossdown",u:d.id}),Bs(s,d,d,d.mhp*.2,45,"boss");let u=ap(s,d.t,4);s.u.push(u)}}}else if(ke(t)){s.tk[1-t.t]++,s.ev.push({k:"tower",u:t.id,t:t.t,n:t.n,x:t.x,y:t.y});let f=s.u[1-t.t];ma(s,f,[250,300,0][t.n]),Vc(s,f,90),t.k===I.CORE&&(s.over=s.tick,s.win=1-t.t,s.ev.push({k:"win",t:s.win}))}else t.k===I.PET&&s.ev.push({k:"die",u:t.id,n:t.n,x:t.x,y:t.y,kk:t.k})}function _e(s,t,e,i,n,r={}){let a=[];for(let o of s.u){if(o.t===t.t||!me(o)||ke(o)&&!r.build||r.hero&&!Ce(o))continue;let l=ve(o.x-e,o.y-i);l<=n+o.r&&a.push([l,o])}return a.sort((o,l)=>o[0]-l[0]||o[1].id-l[1].id),a.map(o=>o[1])}function go(s,t,e,i,n,r,a,o={}){let l=n-e,c=r-i,h=l*l+c*c||1,f=[];for(let d of s.u){if(d.t===t.t||!me(d)||ke(d)&&!o.build)continue;let p=Ji(((d.x-e)*l+(d.y-i)*c)/h,0,1);ve(d.x-e-l*p,d.y-i-c*p)<=a+d.r&&f.push(d)}return f}function rp(s,t,e,i,n,r,a={}){let o=Ei(r,n);return _e(s,t,t.x,t.y,e,a).filter(l=>It(l,t)<.8||Math.abs(Cr(Ei(l.y-t.y,l.x-t.x)-o))<=i)}function Ui(s,t,e){let i={id:s.next++,h:e.h,t:t.t,src:t.id,x:e.x??t.x,y:e.y??t.y,dx:e.dx??0,dy:e.dy??0,sp:e.sp,r:e.r??.35,left:e.left??99,tg:e.tg??0,n:e.n??0,v:e.v??0,lv:e.lv??1,hits:[],pierce:e.pierce??0,wall:e.wall?1:0,big:e.big?1:0,age:0,acc:e.acc??0,z:e.z??0,dl:e.dl??0,tx:e.tx??0,ty:e.ty??0,keep:e.keep??0};return s.pr.push(i),i}function Qi(s,t,e){let i={id:s.next++,h:e.h,t:t.t,src:t.id,x:e.x,y:e.y,x2:e.x2??e.x,y2:e.y2??e.y,r:e.r,age:0,T:Math.round(e.secs*_i),every:e.every?Math.round(e.every*_i):0,lv:e.lv??1,n:0,v:e.v??0,on:1,f:e.f??0,fol:e.fol??0,hits:[]};return s.zn.push(i),i}function xo(s,t,e,i,n={}){s.tm.push({t:Math.max(1,Math.round(e*_i)),h:i,u:t.id,a:n})}function xa(s,t,e,i,n,r,a={}){let o=t.x+e*n,l=t.y+i*n;if(a.over){let f=po(ji(s.map),o,l,t.r+.05);o=f.x,l=f.y}let c=ve(o-t.x,l-t.y),h=Math.max(1,Math.round(c/r*_i));t.dash={t:h,T:h,vx:(o-t.x)/h,vy:(l-t.y)/h,h:a.h??"",over:a.over?1:0,solid:a.solid?1:0,stop:a.stop?1:0,hop:a.hop??0,lv:a.lv??1,hits:[],w:a.w??.9,n:a.n??0},t.at=0,c>.01&&(t.f=Ei(i,e))}function yo(s,t,e,i){let n=po(ji(s.map),e,i,t.r+.05);s.ev.push({k:"blink",u:t.id,x:t.x,y:t.y,x2:n.x,y2:n.y}),t.x=n.x,t.y=n.y,t.dash=null}function vo(s,t,e){let i={id:s.next++,k:I.PET,t:t.t,own:t.id,n:e.n,x:e.x,y:e.y,r:e.r??.45,f:t.f,hp:e.hp,mhp:e.hp,s:{ar:e.ar??20,mr:e.mr??20,ms:e.ms??5,range:e.range??1.4,ad:e.ad},m:null,st:[],life:Math.round(e.secs*_i),age:0,tgt:0,ac:0,at:0,att:0,atw:0,atn:0,vis:0,ld:9999,dead:0,rate:e.rate??1,hug:e.hug??0,lv:e.lv??1,z:0,br:0,mv:0,ghost:e.ghost??0,xt:0};return ys(i),e.ghost&&(i.m.ut=1),s.u.push(i),i}var fe=(s,t,e)=>{let i=s.n[t];return Array.isArray(i)?i.length>2?i[Math.min(i.length,e)-1]:i[0]+i[1]*(e-1):i},ie=(s,t,e,i)=>{let n=t.r&&t.r[e];return fe(t,e,i)+(n?(n.ad||0)*s.s.ad+(n.ap||0)*s.s.ap+(n.hp||0)*s.mhp:0)};function ap(s,t,e){let i=Fs(s),n=1+i*.11+Math.max(0,i-7)*.14,r=[{hp:640,ad:28,as:.8,range:1.1,ar:8,gold:42,xp:34,r:.42,ms:3.3},{hp:410,ad:46,as:.8,range:4.6,ar:2,gold:36,xp:30,r:.4,ms:3.3},{hp:900,ad:78,as:.6,range:5.6,ar:16,gold:70,xp:46,r:.55,ms:3.3},{hp:1900,ad:120,as:.8,range:1.4,ar:28,gold:60,xp:50,r:.62,ms:3.5},{hp:4600,ad:210,as:.6,range:1.9,ar:45,gold:120,xp:90,r:.95,ms:3.2}][e],a=t?1:-1,o={id:s.next++,k:I.CREEP,n:e,t,x:a*(zc-2.4),y:0,r:r.r,f:t?Math.fround(3.140625):0,hp:r.hp*n,mhp:r.hp*n,s:{ar:r.ar+i*1.2,mr:r.ar,ms:r.ms*(1+Math.min(.35,Math.max(0,i-7)*.06)),range:r.range,ad:r.ad*n},m:null,st:[],as:r.as,tgt:0,ac:0,at:0,att:0,atw:0,atn:0,vis:0,gold:Math.round(r.gold*(1+i*.02)),xp:r.xp,ld:9999,dead:0,sw:0,z:0,br:0,mv:0,lane:0};return ys(o),o}function Dv(s){let t=Vt(25),e=Vt(10);if(s.tick<e)return;let i=(s.tick-e)%t,n=Math.floor((s.tick-e)/t);i===0&&(s.wave=n+1,n===0&&s.ev.push({k:"wave"}));let r=Vt(.75);if(i%r)return;let a=i/r,o=[0,0];for(let l of s.u)l.k===I.TOWER&&l.dead&&(o[l.t]|=1<<l.n);for(let l=0;l<2;l++){let h=[o[1-l]===3?3:0,0,1,1];if(n%3===2&&h.splice(2,0,2),Fs(s)>9&&h.push(3),a<h.length){let f=ap(s,l,h[a]);f.lane=(a%2?1:-1)*(.7+a%3*.35)*(l?-1:1),f.y=f.lane,s.u.push(f)}}}var Nv=[null,{hp:1500,ad:74,as:.7,range:1.5,ar:20,gold:70,xp:85,r:.75},{hp:1500,ad:80,as:.7,range:1.5,ar:20,gold:70,xp:85,r:.75},{hp:720,ad:40,as:.9,range:1.2,ar:8,gold:38,xp:42,r:.5},{hp:1100,ad:0,as:.5,range:1.2,ar:16,gold:60,xp:60,r:.6},{hp:7600,ad:215,as:.55,range:2.6,ar:45,gold:180,xp:230,r:1.35}];function Uv(s){s.camp.forEach((t,e)=>{if(t.up>0||s.tick<t.at||t.k===Rt.BOSS&&s.tick<Vt(180))return;let i=Nv[t.k],n=Fs(s),r=1+n*.11,a=t.k===Rt.PACK?2:1;for(let o=0;o<a;o++){let l=a>1?o?.95:-.95:0,c={id:s.next++,k:I.MON,n:t.k,t:2,x:t.x+l,y:t.y+(o?.35:0),hx:t.x+l,hy:t.y+(o?.35:0),r:i.r,f:t.y>0?-1.5:1.5,hp:i.hp*r,mhp:i.hp*r,s:{ar:i.ar+n,mr:i.ar+n,ms:4.2,range:i.range,ad:i.ad*r},m:null,st:[],as:i.as,tgt:0,ac:0,at:0,att:0,atw:0,atn:0,vis:0,gold:Math.round(i.gold*(1+n*.03)),xp:Math.round(i.xp*(1+n*.05)),ld:9999,dead:0,cmp:e,back:0,idle:0,z:0,br:0,mv:0,sl:0};ys(c),s.u.push(c)}t.up=a,t.k===Rt.BOSS&&s.ev.push({k:"bossup"})})}function of(s,t,e,i,n){let r=_i/i;t.at=1,t.atw=Math.max(2,Math.round(r*n)),t.att=t.atw,t.ac=Math.round(r),t.atid=e.id,t.atn=(t.atn+1)%60,t.f=Ei(e.y-t.y,e.x-t.x),s.ev.push({k:"atk",u:t.id,n:t.atn,T:t.ac,w:t.atw,tg:e.id})}var qc=(s,t,e)=>It(s,t)<=e+t.r;function $0(s,t,e,i){let n=null,r=1e9;for(let a of s.u){if(a.t===t.t||!me(a)||!Te(a,t.t))continue;let o=ke(a);if(o&&xs(s,a)||e===2&&(o||Ce(a))||e===3&&!o)continue;let l=It(a,t)-a.r;if(l>i)continue;let c=l;Ce(a)?c-=100-a.hp/a.mhp*.5:o?c+=4:a.k===I.MON&&!a.tgt?c+=6:a.hp<t.s.ad*.95&&(c-=3),e===2&&a.k!==I.MON&&(c+=a.hp/a.mhp*2),c<r&&(r=c,n=a)}return n}function Je(s,t){return Lt[s.h].skills[t+1]}var op=(s,t,e)=>{let i=Je(s,t),n=i.cd.length>2?i.cd[Math.min(i.cd.length,e)-1]:i.cd[0]+i.cd[1]*(e-1);return Math.round(Vt(n)*(1-s.s.cdr/100))},Yc=(s,t,e)=>{let i=Je(s,t),n=i.mp?i.mp[0]+(i.mp[1]||0)*(e-1):0;return Ae(s,"tide")?n*.7:n};function Jn(s,t,e){return t.dead?"dead":e<3?t.sk[e]?t.rc[e]>0?Je(t,e).rcfree||!(t.m.stun||t.m.sil)?"":"held":t.cd[e]>0?"cooling":t.mp<Yc(t,e,t.sk[e])?"mana":t.m.stun||t.m.sil||t.m.ground&&Je(t,e).moves?"held":"":"locked":t.cd[e]>0?"cooling":e===3?t.m.stun&&bi[t.sp].key!=="shake"?"held":"":e===4&&(t.m.stun||!vs(t))?"held":""}var vs=s=>{for(let t of s.inv)if(t&&Ti(t).act)return t;return 0};function Ov(s,t,e,i,n){let r=bi[t.sp],a=e-t.x,o=i-t.y,l=ve(a,o);switch(l>.01?(a/=l,o/=l):(a=Di(t.f),o=Si(t.f)),r.key){case"skip":if(t.m.ground||t.m.root)return!1;yo(s,t,t.x+a*Math.min(4,Math.max(1.5,l)),t.y+o*Math.min(4,Math.max(1.5,l)));break;case"gust":Tt(s,t,t,"ms2",5,45),Ni(t,"slow"),Tt(s,t,t,"light",5);break;case"mend":t.st=t.st.filter(c=>c.k!=="burn"&&c.k!=="cinder"&&c.k!=="bleed"),on(s,t,t.mhp*.14);break;case"shake":t.st=t.st.filter(c=>!ip[c.k]&&c.k!=="chill"&&c.k!=="ground"),Tt(s,t,t,"free",1.2);break;case"ward":Bs(s,t,t,420+65*t.lv,4,"ward");break;case"spite":Tt(s,t,t,"spite",3),Tt(s,t,t,"dr2",3,.35);break;case"reap":{let c=le(s,n);if((!c||!Ce(c)||c.t===t.t||!me(c)||It(c,t)>5.6)&&(c=_e(s,t,t.x,t.y,5,{hero:1}).find(h=>Te(h,t.t))),!c)return!1;s.ev.push({k:"reap",x:c.x,y:c.y,u:c.id}),Ut(s,t,c,120+25*t.lv+(c.mhp-c.hp)*.13,2,{proc:1});break}case"cull":{let c=le(s,n);if((!c||Ce(c)||ke(c)||!me(c)||c.t===t.t||It(c,t)>5)&&(c=_e(s,t,t.x,t.y,4).filter(h=>!Ce(h)).sort((h,f)=>f.mhp-h.mhp||h.id-f.id)[0]),!c)return!1;s.ev.push({k:"cull",x:c.x,y:c.y}),Ut(s,t,c,520+80*t.lv,2,{proc:1}),c.dead&&on(s,t,t.mhp*.08);break}}return t.cd[3]=t.cdm[3]=Vt(r.cd),s.ev.push({k:"spell",u:t.id,v:t.sp}),!0}function Fv(s,t){let e=Ti(vs(t));e.p==="stillwater"&&(t.cast=null,t.dash=null,Tt(s,t,t,"ut",2),Tt(s,t,t,"stun",2),Tt(s,t,t,"still",2)),t.cd[4]=t.cdm[4]=Vt(e.act),s.ev.push({k:"use",u:t.id,v:e.n})}function Bv(s,t,e){var u,x;let i=e[0]-1;if(i===3)return Ov(s,t,e[1],e[2],e[3]);if(i===4)return Fv(s,t);let n=Je(t,i),r=t.sk[i],a=e[1],o=e[2],l=a-t.x,c=o-t.y,h=ve(l,c);if(h<.05?(l=Di(t.f),c=Si(t.f),h=0):(l/=h,c/=h),t.rc[i]>0&&n.re){let m=n.rewind??0;return n.re(s,t,r,{ax:a,ay:o,dx:l,dy:c,l:h,tg:e[3]})?(s.ev.push({k:"recast",u:t.id,s:i,x:t.x,y:t.y,w:m}),!0):!1}let d=null;if(n.cast==="unit"){d=le(s,e[3]);let m=n.range+.9;if(!d||d.t===t.t||!me(d)||!Te(d,t.t)||It(d,t)>m+d.r||n.heroes&&!Ce(d)||ke(d)){let g=_e(s,t,t.x,t.y,n.range,{hero:n.heroes}).filter(v=>Te(v,t.t));d=g.find(Ce)||g[0]}if(!d)return!1;a=d.x,o=d.y,l=a-t.x,c=o-t.y,h=ve(l,c)||1,l/=h,c/=h}if(n.cast==="point"&&h>n.range&&(a=t.x+l*n.range,o=t.y+c*n.range,h=n.range),n.check&&!n.check(s,t,{ax:a,ay:o,dx:l,dy:c,l:h,tg:d}))return!1;t.mp-=Yc(t,i,r),n.hold||(t.cd[i]=t.cdm[i]=Math.max(1,op(t,i,r))),n.cast!=="self"&&(t.f=Ei(c,l));let p={s:i,t:0,T:Math.max(0,Vt(n.wind??.2)),ax:a,ay:o,dx:l,dy:c,l:h,tg:d?d.id:0,lv:r,go:0,mv:n.walk?1:0,solid:n.solid?1:0,E:Math.max(0,Vt((n.wind??.2)+(n.tail??.12)))};return t.at=0,t.rec=0,Ae(t,"inv")&&!n.quiet&&Ni(t,"inv"),Ae(t,"camo")&&!n.quiet&&Ni(t,"camo"),s.ev.push({k:"cast",u:t.id,s:i,x:t.x,y:t.y,ax:a,ay:o,T:p.T,E:p.E}),He(t,"oath")&&!(t.ip.oatht>s.tick)&&(t.ip.oath=1),(x=(u=Lt[t.h]).used)==null||x.call(u,s,t,i),t.cast=p,p.T===0&&lp(s,t),!0}function lp(s,t){let e=t.cast;e.go=1;let i=Je(t,e.s);s.ev.push({k:"fire",u:t.id,s:e.s,x:t.x,y:t.y,ax:e.ax,ay:e.ay}),i.fire(s,t,e.lv,{...e,tgt:le(s,e.tg)})}function _s(s,t){let e=s.inv.slice(),i=[],n=a=>{let o=a.cost-a.sum;for(let l of a.from){let c=ai[l].n,h=e.indexOf(c);h>=0?(e[h]=0,i.push(h)):o+=n(ai[l])}return o};return{cost:n(t),use:i}}function zs(s,t){let e=_s(s,t);return s.gold<e.cost?"gold":t.boot&&s.inv.some((i,n)=>i&&Ti(i).boot&&!e.use.includes(n))?"boot":t.tier===3&&s.inv.includes(t.n)?"have":!e.use.length&&!s.inv.includes(0)?"full":""}function zv(s,t,e){let i=Ti(e);if(!i||zs(t,i))return;let n=_s(t,i);t.gold-=n.cost;for(let r of n.use)t.inv[r]=0;t.inv[n.use.length?Math.min(...n.use):t.inv.indexOf(0)]=e,t.d=1,i.p==="clock"&&t.ip.clock==null&&(t.ip.clock=0),s.ev.push({k:"buy",u:t.id,v:e})}var lf=s=>Math.floor(Ti(s).cost*.6),Hv={m:-1,a:0,t:0,x:null};function Gv(s,t,e){let i=e.x;if(i)if(i[0]===10)zv(s,t,i[1]);else if(i[0]===11){let n=t.inv[i[1]];n&&(t.inv[i[1]]=0,t.gold+=lf(n),t.d=1,s.ev.push({k:"sell",u:t.id}))}else i[0]===12?Nn(t,i[1])&&(t.sk[i[1]]++,t.d=1,s.ev.push({k:"learn",u:t.id,s:i[1]})):i[0]===13?!t.dead&&!t.m.stun&&!t.rec&&!t.cast&&t.ld>15&&(t.rec=mo,s.ev.push({k:"recall",u:t.id})):i[0]===14?(s.over=s.tick,s.win=1-t.t,s.ev.push({k:"win",t:s.win,q:1})):i[0]===15?s.ev.push({k:"emote",u:t.id,v:i[1]}):i[0]<=5&&!t.dead&&(t.buf=[i[0],i[1],i[2],i[3]||0,9],t.rec=0)}var Vv=s=>!s.dead&&!s.m.stun;function Wv(s,t,e){var h,f,d,p,u,x;let i=ji(s.map),n=Lt[t.h];t.d&&ep(s,t),t.ld++,t.lf++,t.ip.shr==null&&(t.ip.shr=0),t.ip.shr++,t.ag>0&&t.ag--;for(let m=0;m<5;m++)t.cd[m]>0&&t.cd[m]--;for(let m=0;m<3;m++)t.rc[m]>0&&--t.rc[m]===0&&((f=(h=Je(t,m)).lapse)==null||f.call(h,s,t),Je(t,m).hold&&(t.cd[m]=t.cdm[m]=op(t,m,t.sk[m])));if(Gv(s,t,e),s.tick%6===0&&s.tick>Vt(10)&&ma(s,t,.62),t.dead){--t.dead===0&&(t.x=t.t?Ai:-Ai,t.y=0,t.f=t.t?Math.fround(3.140625):0,t.hp=t.mhp,t.mp=t.mmp,t.st=[],ys(t),t.src=0,t.p.back=1,(d=n.init)==null||d.call(n,s,t,!0),s.ev.push({k:"rise",u:t.id}));return}let r=ve(t.x-(t.t?Ai:-Ai),t.y)<5.2;if(s.tick%15===0){if(on(s,t,t.s.hpr*.5*1,!0),t.mp=Math.min(t.mmp,t.mp+t.s.mpr*.5),r&&(on(s,t,t.mhp*.09,!0),t.mp=Math.min(t.mmp,t.mp+t.mmp*.09)),He(t,"heartwood")&&t.ld>Vt(6)&&on(s,t,t.mhp*.01,!0),He(t,"ember"))for(let m of _e(s,t,t.x,t.y,2.6))Ut(s,t,m,(28+t.mhp*.013)*.5*(m.k===I.HERO?1:1.3),1,{dot:1});if(He(t,"bulwark"))for(let m of _e(s,t,t.x,t.y,5,{hero:1}))Tt(s,t,m,"chill",.7,.25);if(He(t,"seal"))for(let m of _e(s,t,t.x,t.y,6,{hero:1}))Tt(s,t,m,"cut",.7,.45)}if(s.tick%Vt(60)===0&&He(t,"clock")&&t.ip.clock<8&&(t.ip.clock++,t.d=1),t.ip.mant&&s.tick-t.ip.mantt>Vt(5)&&(t.ip.mant=0),(p=n.tick)==null||p.call(n,s,t,e),t.dead)return;if(t.rec>0&&(e.m>=0||e.a?t.rec=0:--t.rec===0&&(s.ev.push({k:"homed",u:t.id,x:t.x,y:t.y}),t.x=t.t?Ai:-Ai,t.y=0,t.f=t.t?Math.fround(3.140625):0),t.rec===0&&s.ev.push({k:"halt",u:t.id})),t.buf){let m=t.buf[0]-1,g=!t.cast||t.cast.go&&t.cast.s!==m||((u=K0(t,m))==null?void 0:u.any);(!Jn(s,t,m)&&g&&!(t.dash&&!((x=K0(t,m))!=null&&x.any))&&Bv(s,t,t.buf)||--t.buf[4]<=0)&&(t.buf=null)}if(t.mv=0,t.dash&&qv(s,t,i),t.cast){let m=t.cast;if(m.t++,!m.go&&m.t>=m.T&&lp(s,t),t.cast===m&&m.t>=m.E&&(t.cast=null),t.cast&&!(t.cast.mv||t.cast.go&&e.m>=0))return}if(!Vv(t)||t.dash){t.at===1&&(t.at=0);return}t.ac>0&&t.ac--;let a=kr(t);if(t.at===1){let m=le(s,t.atid);if(!me(m)||!Te(m,t.t)||It(t,m)>a+m.r+1.6)t.at=0,t.ac=0;else if(e.m>=0&&!e.a&&t.att>2)t.at=0,t.ac=0;else{t.f=Ei(m.y-t.y,m.x-t.x),--t.att<=0&&(t.at=0,t.lf=0,Ae(t,"inv")&&Ni(t,"inv"),Ae(t,"camo")&&Ni(t,"camo"),n.attack?n.attack(s,t,m):n.shot?Ui(s,t,{h:"basic",tg:m.id,sp:n.shot,r:.2,n:t.atn,z:1}):(s.ev.push({k:"hit",u:m.id,by:t.id,x:m.x,y:m.y}),af(s,t,m)));return}}let o=e.m>=0,l=o?j0[e.m]:0,c=o?Q0[e.m]:0;if(e.a&&!t.rec){let m=le(s,e.t);if((!m||m.t===t.t||!me(m)||!Te(m,t.t)||ke(m)&&xs(s,m))&&(m=$0(s,t,e.a,a+(o?0:3.2))||(e.a>1?$0(s,t,1,a):null)),m){if(qc(t,m,a)){if(t.ac<=0){of(s,t,m,rf(t),n.wind??.32);return}o||(t.f=Ei(m.y-t.y,m.x-t.x))}else if(!o){let g=It(t,m)||1;l=(m.x-t.x)/g,c=(m.y-t.y)/g,o=!0}}}if(o&&!t.m.root){let m=sf(t)*Ii;Ae(t,"light")&&(m=Math.max(m,t.s.ms*(1+(t.s.msp+t.m.ms)/100)*Ii)),t.x+=l*m,t.y+=c*m,t.f=Ei(c,l),t.mv=1,t.rec=0}}var K0=(s,t)=>t<3?Je(s,t):{any:1};function qv(s,t,e){let i=t.dash;t.x+=i.vx,t.y+=i.vy,!i.over&&Hc(e,t,t.r)&&ve(i.vx,i.vy)>0,i.t--;let n=ri[i.h];if(n&&n(s,t,i),t.dash===i&&i.t<=0){t.dash=null;let r=ri[`${i.h}End`];r&&r(s,t,i)}}function $n(s,t,e,i){let n=ve(t,e);n<1e-4||(s.x+=t/n*i,s.y+=e/n*i,s.f=Ei(e,t),s.mv=1)}function cp(s,t,e,i){return t.at===1?me(e)?(t.f=Ei(e.y-t.y,e.x-t.x),--t.att<=0&&(t.at=0,t.s.range>3?Ui(s,t,{h:"creep",tg:e.id,sp:t.n===2?9:11,r:.2,n:t.n,z:1}):(s.ev.push({k:"hit",u:e.id,by:t.id,x:e.x,y:e.y}),hp(s,t,e))),!0):(t.at=0,!0):qc(t,e,t.s.range)&&t.ac<=0?(of(s,t,e,i,.4),!0):qc(t,e,t.s.range)}function hp(s,t,e){let i=t.s.ad;t.k===I.CREEP&&(Ce(e)&&(i*=.75),ke(e)&&(i*=t.n===2?1.5:t.n===4?1.6:.8),e.k===I.CREEP&&t.n<4&&(i*=1.1)),Ut(s,t,e,i,0,{basic:1})}function Xv(s,t){if(t.ld++,t.mv=0,t.ac>0&&t.ac--,t.m.stun){t.at=0;return}let e=le(s,t.tgt);if(e&&(!me(e)||!Te(e,t.t)||It(e,t)>7||ke(e)&&xs(s,e))&&(e=null,t.tgt=0),t.sw>0&&--t.sw===0&&e&&Ce(e)&&(e=null),!e||s.tick%8===t.id%8){let a=s.u[1-t.t];if(a.ag>0&&a.agt===s.u[t.t].id&&me(a)&&Te(a,t.t)&&It(a,t)<4.6&&!t.at)e=a,t.sw=Vt(2.4);else if(!e||Ce(e)&&!t.sw){let o=1e9,l=null;for(let c of s.u){if(c.t===t.t||c.t===2||!me(c)||!Te(c,t.t)||ke(c)&&xs(s,c))continue;let h=It(c,t)-c.r;if(h>5.8)continue;let f=h+(Ce(c)?3.5:ke(c)?1.6:0);f<o&&(o=f,l=c)}e=l}t.tgt=e?e.id:0}if(e){if(cp(s,t,e,t.as*(1-t.m.chill)))return;t.m.root||$n(t,e.x-t.x,e.y-t.y,t.s.ms*Ii*(1-t.m.slow));return}if(t.at=0,t.m.root)return;let i=t.t?-1:1,n=i*zc-t.x,r=t.lane-t.y;for(let a of s.u)ke(a)&&!a.dead&&a.t===t.t&&Math.abs(a.x-t.x)<2.6&&(a.x-t.x)*i>-.6&&(r=(t.lane<0?-2.1:2.1)-t.y);$n(t,Math.sign(n)*1,Ji(r*.8,-.9,.9),t.s.ms*Ii*(1-t.m.slow))}function Yv(s,t){if(t.ld++,t.mv=0,t.ac>0&&t.ac--,t.m.stun){t.at=0;return}let e=le(s,t.tgt),i=ve(t.x-t.hx,t.y-t.hy),n=t.n===Rt.BOSS?5.5:6.5;if(t.back||t.tgt&&(!me(e)||i>n||It(e,t)>9||!Te(e,2))){t.back=1,t.tgt=0,t.at=0,t.hp=Math.min(t.mhp,t.hp+t.mhp*.2*Ii),i>.25?$n(t,t.hx-t.x,t.hy-t.y,6*Ii):t.hp>=t.mhp&&(t.back=0);return}if(t.n===Rt.LURK){if(t.tgt&&e){let r=s.tick*.02+t.id,a=t.x-e.x+(t.hx-t.x)*.55+Di(Cr(r))*.6,o=t.y-e.y+(t.hy-t.y)*.55+Si(Cr(r))*.6;$n(t,a,o,3.4*Ii*(1-t.m.slow)*(t.m.root?0:1))}else{let r=s.tick*.006+t.id,a=t.hx+Di(Cr(r))*2.2,o=t.hy+Si(Cr(r*2))*1.1;ve(a-t.x,o-t.y)>.2&&$n(t,a-t.x,o-t.y,1.3*Ii)}return}if(e){if(t.n===Rt.BOSS){if(t.sl>0){if(--t.sl===0){s.ev.push({k:"slam",x:t.x,y:t.y,r:3.6});for(let r of s.u)r.t!==2&&me(r)&&!ke(r)&&It(r,t)<3.6+r.r&&(Ut(s,t,r,t.s.ad*1.5,0,{}),ce(s,t,r,"air",.7));t.ac=Vt(.9)}return}if(t.ac<=0&&!t.at&&t.atn%4===3&&It(e,t)<4.5){t.sl=Vt(1.05),t.atn++,s.ev.push({k:"slamup",x:t.x,y:t.y,r:3.6,T:t.sl,u:t.id});return}}cp(s,t,e,t.as*(1-t.m.chill))||t.m.root||$n(t,e.x-t.x,e.y-t.y,t.s.ms*Ii*(1-t.m.slow))}}function $v(s,t){if(t.ld++,t.hot>0&&t.hot--,t.ac>0&&t.ac--,t.dead)return;if(Fs(s)>13&&s.tick%30===0){if(t.hp-=t.mhp*.004*(1+(Fs(s)-13)*.5),t.hp<=0&&!xs(s,t)){sp(s,t,s.u[s.kills[0]===s.kills[1]?1-t.t:s.kills[0]>s.kills[1]?0:1].t!==t.t?s.u[1-t.t]:null);return}t.hp=Math.max(1,t.hp)}let e=t.k===I.CORE?7.4:7,i=le(s,t.tgt),n=s.u[1-t.t];if(i&&(!me(i)||It(i,t)>e+i.r||!Te(i,t.t))&&(i=null),n.ag>0&&n.agt===s.u[t.t].id&&me(n)&&Te(n,t.t)&&It(n,t)<=e+n.r&&(i=n),!i){let a=1e9;for(let o of s.u){if(o.t===t.t||o.t===2||ke(o)||!me(o)||!Te(o,t.t))continue;let l=It(o,t);if(l>e+o.r)continue;let c=l+(Ce(o)?100:(o.k===I.PET,0));c<a&&(a=c,i=o)}}let r=i?i.id:0;r!==t.tgt&&(t.tgt=r,t.tt=0,i&&Ce(i)&&(s.ev.push({k:"aim",u:t.id,tg:r}),t.ac=Math.max(t.ac,Vt(.45)))),i&&t.ac<=0&&(t.ac=Vt(1.05),Ui(s,t,{h:"tower",tg:i.id,sp:15,r:.3,n:t.tt,z:t.k===I.CORE?5:4}),s.ev.push({k:"tshot",u:t.id,tg:i.id}),t.tt=Math.min(6,t.tt+1))}function Kv(s,t){let e=le(s,t.own);if(t.age++,t.mv=0,t.ld++,t.ac>0&&t.ac--,--t.life<=0||!e||e.dead&&t.hug!==2){t.dead||(t.dead=1,s.ev.push({k:"petgone",u:t.id,n:t.n,x:t.x,y:t.y}));return}let i=ri[`pet_${t.n}`];i&&i(s,t,e)}function _o(s,t,e,i){if(t.m.stun){t.at=0;return}if(t.at===1){if(!me(e)){t.at=0;return}t.f=Ei(e.y-t.y,e.x-t.x),--t.att<=0&&(t.at=0,i(e));return}if(qc(t,e,t.s.range)){t.ac<=0&&of(s,t,e,t.rate,.35);return}!t.m.root&&t.s.ms&&$n(t,e.x-t.x,e.y-t.y,t.s.ms*Ii*(1-t.m.slow))}vi.basic={hit(s,t,e){let i=le(s,t.src);i&&(s.ev.push({k:"hit",u:e.id,by:i.id,x:e.x,y:e.y}),Lt[i.h].land?Lt[i.h].land(s,i,e,t):af(s,i,e))}};vi.creep={hit(s,t,e){let i=le(s,t.src);i?hp(s,i,e):Ut(s,null,e,30,0,{}),s.ev.push({k:"hit",u:e.id,by:t.src,x:e.x,y:e.y})}};vi.tower={hit(s,t,e){let i=le(s,t.src);if(!i)return;s.ev.push({k:"thit",u:e.id,x:e.x,y:e.y});let n=Fs(s);Ce(e)?Ut(s,{...i,pierce:.35},e,(235+n*11)*(1+.32*t.n),0,{}):e.k===I.PET?Ut(s,i,e,260+e.mhp*.1,2,{}):Ut(s,i,e,e.n===2?190+e.mhp*.16:e.n>=3?220+n*14:150+e.mhp*.3,2,{})}};function Zv(s){var i,n,r;let t=ji(s.map),e=s.pr;for(let a of e){if(a.end)continue;a.age++;let o=vi[a.h];if(a.dl>0){a.dl--;continue}a.sp+=a.acc*Ii;let l=a.sp*Ii;if(a.tg){let f=le(s,a.tg);if(!f||!Kn(f)){a.end=1,(i=o.miss)==null||i.call(o,s,a);continue}let d=f.x-a.x,p=f.y-a.y,u=ve(d,p);if(u<=l+f.r*.6){a.x=f.x,a.y=f.y,a.end=1,me(f)&&o.hit(s,a,f);continue}a.dx=d/u,a.dy=p/u,a.x+=a.dx*l,a.y+=a.dy*l,a.t<2&&Z0(s,a)&&(a.end=1);continue}o.steer&&o.steer(s,a);let c=a.x,h=a.y;if(a.x+=a.dx*l,a.y+=a.dy*l,a.left-=l,o.hit){let f=le(s,a.src)||{t:a.t,id:a.src},d=go(s,f,c,h,a.x,a.y,a.r).filter(p=>!a.hits.includes(p.id));d.sort((p,u)=>ve(p.x-c,p.y-h)-ve(u.x-c,u.y-h)||p.id-u.id);for(let p of d)if(!(o.only&&!o.only(s,a,p))){if(a.hits.push(p.id),o.hit(s,a,p),a.pierce<=0){a.end=1;break}a.pierce<99&&a.pierce--}}if(!a.end){if(!a.big&&Z0(s,a)||a.wall&&Dn(t,a.x,a.y)<0){a.end=1,s.ev.push({k:"clunk",x:a.x,y:a.y,h:a.h}),(n=o.stop)==null||n.call(o,s,a);continue}a.left<=0&&(a.end=1,(r=o.stop)==null||r.call(o,s,a))}}s.pr=s.pr.filter(a=>!a.end)}function Z0(s,t){for(let e of s.wl)if(e.t!==t.t&&Jv(e,t.x,t.y)<e.r+.1)return s.ev.push({k:"clunk",x:t.x,y:t.y,h:t.h}),!0;return!1}function Jv(s,t,e){let i=s.x2-s.x1,n=s.y2-s.y1,r=Ji(((t-s.x1)*i+(e-s.y1)*n)/(i*i+n*n||1),0,1);return ve(t-s.x1-i*r,e-s.y1-n*r)}function jv(s){var t;for(let e of s.zn){e.age++;let i=xn[e.h];if(e.fol){let n=le(s,e.src);n&&!n.dead?(e.x=n.x,e.y=n.y):e.on=0}i.each&&i.each(s,e),e.on&&e.every&&e.age%e.every===0&&i.tick(s,e),e.on&&e.age>=e.T&&(e.on=0,(t=i.end)==null||t.call(i,s,e))}s.zn=s.zn.filter(e=>e.on)}function Qv(s){let t=ji(s.map);for(let e of s.u)!e.dead&&!ke(e)&&(e.br=X0(t,e.x,e.y));for(let e of s.u){if(ke(e))continue;let i=e.t<2?1<<e.t:0;for(let n=0;n<2;n++)if(!(e.t===n||e.dead)){if(Ae(e,"reveal")){i|=1<<n;continue}for(let r of s.u){if(r.t!==n||r.dead)continue;let a=It(r,e),o=ke(r)?8.5:r.k===I.HERO?nf:7.5;if(!(a>o)&&!(e.m.inv&&!(ke(r)&&a<3.4))&&!(e.m.camo&&a>2.6)&&!(e.br&&r.br!==e.br&&a>1.6&&e.lf>20)){i|=1<<n;break}}}e.vis=i|4}}function dp(s,t){var a,o;if(s.tick++,s.ev=[],s.over){for(let l of s.u)l.mv=0,l.at=0;return s}let e=ji(s.map);if(Dv(s),Uv(s),s.tm.length){let l=[];for(let c of s.tm)--c.t<=0&&l.push(c);s.tm=s.tm.filter(c=>c.t>0);for(let c of l){let h=le(s,c.u);h&&ri[c.h](s,h,c.a)}}for(let l of s.u){if(l.dead||!l.st.length)continue;let c=!1;for(let h of l.st){if(h.t--,(h.k==="burn"||h.k==="bleed"||h.k==="cinder")&&h.t%15===0&&!l.dead){let f=le(s,h.src),d=h.k==="cinder"?Math.min(l.mhp*.004,l.k===I.HERO?999:30):h.v*.5;if(Ut(s,f,l,d,h.k==="bleed"?0:h.k==="burn"?2:1,{dot:1}),l.dead||!l.st.length)break}h.t<=0&&(c=!0)}if(c&&!l.dead){let h=l.st.filter(f=>f.t<=0);l.st=l.st.filter(f=>f.t>0);for(let f of h)f.k==="dawn"&&(l.hp=l.mhp*.35,s.ev.push({k:"dawned",u:l.id})),f.k==="tide"&&(l.d=1),l.k===I.HERO&&((o=(a=Lt[l.h]).over)==null||o.call(a,s,l,f));ys(l)}}let i=jd(s)<.5?1:0;for(let l=0;l<2;l++){let c=l^i;Wv(s,s.u[c],t[c]||Hv)}let n=s.u.slice();i&&n.reverse();for(let l of n)l.dead&&l.k!==I.TOWER||(l.k===I.CREEP?Xv(s,l):l.k===I.TOWER||l.k===I.CORE?$v(s,l):l.k===I.MON?Yv(s,l):l.k===I.PET&&Kv(s,l));if(Zv(s),jv(s),s.wl.length){for(let l of s.wl)l.left--;s.wl=s.wl.filter(l=>l.left>0)}let r=s.u;for(let l=2;l<r.length;l++){let c=r[l];if(!(c.dead||ke(c)||c.m.ut))for(let h=l+1;h<r.length;h++){let f=r[h];if(f.dead||ke(f)||f.k===I.PET&&f.ghost||c.k===I.PET&&c.ghost)continue;let d=f.x-c.x,p=f.y-c.y,u=(c.r+f.r)*.92,x=d*d+p*p;if(x>=u*u)continue;let m=Math.sqrt(x)||.01,g=(u-m)*.28,v=x>1e-6?d/m:l&1?1:-1,b=x>1e-6?p/m:.3,_=c.at?.35:1,M=f.at?.35:1;c.x-=v*g*_,c.y-=b*g*_,f.x+=v*g*M,f.y+=b*g*M}}for(let l of r)if(!(l.dead||ke(l))&&!(l.dash&&l.dash.over)){if(l.k!==I.PET||!l.ghost)for(let c of r){if(!ke(c)||c.dead)continue;let h=l.x-c.x,f=l.y-c.y,d=c.r+l.r*.8,p=h*h+f*f;if(p<d*d){let u=Math.sqrt(p)||.01;l.x=c.x+(p>1e-6?h/u:0)*d,l.y=c.y+(p>1e-6?f/u:1)*d}}for(let c of s.wl){let h=c.x2-c.x1,f=c.y2-c.y1,d=Ji(((l.x-c.x1)*h+(l.y-c.y1)*f)/(h*h+f*f||1),0,1),p=l.x-c.x1-h*d,u=l.y-c.y1-f*d,x=ve(p,u),m=c.r+l.r;if(x<m&&!(l.dash&&l.dash.over)){let g=x>1e-5?p/x:-f,v=x>1e-5?u/x:h;l.x+=g*(m-x),l.y+=v*(m-x)}}Hc(e,l,Math.min(l.r,.7))}for(let l=0;l<2;l++){let c=r[l];!c.dead&&s.tick%10===0&&ve(c.x-(c.t?-Ai:Ai),c.y)<4.6&&Ut(s,null,c,c.mhp*.12,2,{})}return s.tick%3===0&&Qv(s),s.u=r.filter(l=>!l.dead||l.k===I.HERO||ke(l)),s}var fp={ad:["Attack",""],ap:["Magic",""],hp:["Health",""],mp:["Mana",""],ar:["Armor",""],mr:["Magic armor",""],as:["Attack speed","%"],cc:["Crit chance","%"],cd:["Crit damage","%"],ls:["Lifesteal","%"],sv:["Skill lifesteal","%"],pen:["Armor pierce",""],apen:["Armor pierce","%"],mpen:["Magic pierce",""],ampen:["Magic pierce","%"],cdr:["Faster skills","%"],ms:["Speed",""],msp:["Speed","%"],hpr:["Health back",""],mpr:["Mana back",""]},up=(s,t)=>{var e,i;return[((e=fp[s])==null?void 0:e[0])||s,"+"+(s==="ms"?Math.round(t*20):t)+(((i=fp[s])==null?void 0:i[1])||"")]},$c=s=>s<10&&s%1?Math.round(s*10)/10:Math.round(s);function Kc(s,t,e){let i=s.cd?s.cd.length===3?3:6:1;return(s.text||"").replace(/\{(\w+)\}/g,(n,r)=>{var c,h;let a=(c=s.n)==null?void 0:c[r];if(a==null)return"";if(typeof a=="number")return $c(a);if(e&&t)return $c((h=s.r)!=null&&h[r]?ie(e,s,r,t):fe(s,r,t));let o=$c(fe(s,r,1)),l=$c(fe(s,r,i));return o===l?o:`${o} to ${l}`})}var pp=["Damage","Toughness","Control","Moving"],Zc=["The last hit on a creep gives the most gold. Wait for the health bar to be nearly empty.","Towers shoot creeps first. Walk in behind your wave, never ahead of it.","Hit a hero under their tower and the tower turns on you.","Brush hides you until you attack. It hides them too.","The blue beast gives mana and quicker skills. The red one makes your hits burn and slow.","The big one in the pit joins your creeps and walks for their core.","Going home takes five seconds and heals you fast. Any hit stops it.","Each tower shot in a row hurts more. Step out, let it forget you, step back in.","Glowing item by the map? You can afford it. One tap buys it, wherever you stand.","Skills need levels: tap the plus. The last one opens at level 4."],ya=s=>"sp_"+bi[s].key;var Ue=Math.PI*2,Mo=s=>{let t=Math.max(0,Math.ceil(s));return(t/60|0)+":"+String(t%60).padStart(2,"0")},ln=Math.hypot,cf={tide:["shield","#58c8ff"],emberb:["flash","#ff8a4a"],ember:["flash","#ff8a4a"],crown:["crown","#ffd36a"],ms2:["turn","#a6f0ff"],free:["shield","#fff1cb"],spite:["skull","#ff8a7a"],ward:["shield","#fff1cb"]},bo=["Good luck","Well played","Oops","Come closer"],t_={0:"Q",1:"E",2:"R",3:"F",4:"G"};function jc(s){let t=Lt[s.h],e=i=>s.inv.includes(ai[i].n);for(let i of t.build){if(e(i))continue;let n=ai[i];if(zs(s,n)==="")return{it:n,ok:!0,goal:n};let r=null,a=l=>{for(let c of l.from){let h=ai[c];(!s.inv.includes(h.n)||l.from.filter(f=>f===c).length>s.inv.filter(f=>f===h.n).length)&&(zs(s,h)===""&&(!r||h.cost>r.cost)&&(r=h),a(h))}};if(a(n),r)return{it:r,ok:!0,goal:n};let o=_s(s,n).cost;if(n.from.length){let l=null,c=h=>{for(let f of h.from){let d=ai[f];s.inv.includes(d.n)||((!l||d.cost<l.cost)&&(l=d),c(d))}};if(c(n),l&&l.cost<o)return{it:l,ok:!1,goal:n}}return{it:n,ok:!1,goal:n}}return null}var Jc=class{constructor(t,e){this.ui=t,this.G=e,this.keys=new Set,this.q=[],this.w=[],this.sig=new Map,this.news=[],this.ptr=null,this.att=null,this.sk=null,this.stick=null,this.goal=null,this.mouse=[0,0],this.tapA=0,this.flash=[0,0,0,0,0],this.was=[],this.pulse=0,this.lock=0}get S(){return this.G.S}get u(){return this.G.S.u[this.G.me]}get e(){return this.G.S.u[1-this.G.me]}layout(){let t=this.ui,e=t.w,i=t.h,n=t.sl||0,r=t.sr||0,a=e-r,o=n,l=this.touch=this.G.touch();this.lw=e,this.lh=i,this.w=[],this.b={};let c=this.b,h=(u,x)=>this.w.push({id:u,...x}),f=Ke(this.G.set.btn??1,.8,1.25),d=(u,x,m)=>({x:a-u*f,y:i-x*f,r:m*f}),p=e/2;if(h("score",{r:[p-126,4,252,44],sig:()=>this.sScore(),draw:u=>this.dScore(u)}),l){c.map=[o+8,8,168,74.3],c.gold=[o+8,88,74,26],c.rec=[o+86,87,90,28],c.atk=d(66,64,38),c.s=[d(146,48,27),d(128,116,27),d(66,156,30),d(207,38,19.5),d(207,84,17)],c.cr=d(21,108,14.5),c.tw=d(21,24,14.5),c.home=d(256,26,15),c.no={x:a-60,y:116,r:25},c.plus=c.s.slice(0,3).map((u,x)=>({x:u.x-(x===2?33:31)*f,y:u.y-31*f,r:12.5*f})),c.stick={x:o+98,y:i-100,r:54},c.gear={x:a-22,y:22,r:14},c.board={x:a-57,y:22,r:14},c.talk={x:a-92,y:22,r:14},c.info=[a-152,14,40,16],c.st=[p-90,i-26,180,22],h("atk",{c:c.atk,sig:()=>"a"+(this.att?this.att.m:0)+(this.u.dead?"d":""),draw:()=>this.dAtk()});for(let u=0;u<5;u++)h("s"+u,{c:c.s[u],pad:3,sig:()=>this.sSkill(u),draw:()=>this.dSkill(u,c.s[u])});for(let u=0;u<3;u++)h("p"+u,{c:c.plus[u],pad:2.5,sig:()=>Nn(this.u,u)?"y"+Math.round(4*Math.sin(this.time*4)):"",draw:()=>Nn(this.u,u)&&this.dPlus(c.plus[u])});for(let[u,x,m,g]of[["cr",c.cr,"creep",2],["tw",c.tw,"tower",3]])h(u,{c:x,sig:()=>{var v;return((v=this.att)==null?void 0:v.m)===g?"o":"f"},draw:()=>{var v;return this.dSmall(x,m,((v=this.att)==null?void 0:v.m)===g)}});h("home",{c:c.home,sig:()=>this.u.rec>0?"r"+(this.u.rec/5|0):this.u.dead?"d":"n",draw:()=>this.dSmall(c.home,"home",this.u.rec>0,this.u.rec>0?1-this.u.rec/mo:0)}),h("stick",{r:[o,i-210,Math.max(200,e*.4-o),210],sig:()=>{let u=this.stick;return u?`${u.bx|0},${u.by|0},${u.x|0},${u.y|0}`:"i"},draw:()=>this.dStick()}),h("no",{c:c.no,pad:3,sig:()=>this.sk&&this.sk.far?"c"+this.sk.off:"",draw:()=>{var u;return((u=this.sk)==null?void 0:u.far)&&this.dNo()}})}else{let x=Math.max(o+8,Math.min(p-260,a-520-236)),m=i-76;c.bar=[x,m,520,70],c.map=[a-226,i-108,218,96.4],c.gold=[x+438,m+40,74,24],c.rec=[a-226,i-146,104,32],c.gear={x:a-24,y:24,r:15},c.board={x:a-62,y:24,r:15},c.talk={x:a-100,y:24,r:15},c.info=[a-170,16,46,16],c.st=[x+66,m-26,220,22],c.s=[0,1,2,3,4].map(g=>({x:x+236+[0,47,94,139,175][g]+(g>2?17:21),y:m+(g>2?30:32),r:g>2?16:21,sq:1})),c.plus=c.s.slice(0,3).map(g=>({x:g.x,y:m-13,r:11})),h("bar",{r:[x-2,m-2,238,74],sig:()=>{let g=this.u;return`${g.hp|0},${g.mhp|0},${g.mp|0},${g.mmp|0},${g.lv},${g.xp|0},${g.dead?1:0},${this.shOf(g)|0}`},draw:()=>this.dBar()});for(let g=0;g<5;g++)h("s"+g,{r:[c.s[g].x-c.s[g].r-2.5,c.s[g].y-c.s[g].r-3,c.s[g].r*2+5,c.s[g].r*2+16],sig:()=>this.sSkill(g),draw:()=>this.dSkill(g,c.s[g])});for(let g=0;g<3;g++)h("p"+g,{c:c.plus[g],pad:2.5,sig:()=>Nn(this.u,g)?"y"+Math.round(4*Math.sin(this.time*4)):"",draw:()=>Nn(this.u,g)&&this.dPlus(c.plus[g])});h("inv",{r:[x+434,m-1,84,40],sig:()=>this.u.inv.join(),draw:()=>this.dInv(x+438,m+4)}),c.home={x:x+418,y:m+52,r:11},h("home",{c:c.home,sig:()=>this.u.rec>0?"r"+(this.u.rec/5|0):"n",draw:()=>this.dSmall(c.home,"home",this.u.rec>0,this.u.rec>0?1-this.u.rec/mo:0)})}h("map",{r:[c.map[0]-2,c.map[1]-2,c.map[2]+4,c.map[3]+4],sig:()=>"m"+(this.time*12|0),draw:()=>this.dMap(c.map)}),h("gold",{r:c.gold,sig:()=>`${this.u.gold|0}`,draw:()=>this.dGold(c.gold)}),h("rec",{r:[c.rec[0]-2,c.rec[1]-2,c.rec[2]+4,c.rec[3]+4],sig:()=>{let u=this.nb=jc(this.u);return u?`${u.it.n},${u.ok?"y"+Math.round(3*Math.sin(this.time*5)):"n"+(this.u.gold/Math.max(1,_s(this.u,u.it).cost)*40|0)}`:""},draw:()=>this.dRec(c.rec)});for(let[u,x]of[["gear","gear"],["board","board"],["talk","horn"]])h(u,{c:c[u],sig:()=>"1",draw:()=>this.dSmall(c[u],x)});h("info",{r:c.info,sig:()=>`${this.G.fps|0},${this.G.ping|0}`,draw:u=>{let x=this.G.ping;this.G.online?t.text(x+" ms",u[0]+u[2],u[1]+8,10.5,{f:"num",w:600,al:"right",c:x<90?tt.green:x<180?tt.gold:tt.red}):this.G.set.fps&&t.text((this.G.fps|0)+" fps",u[0]+u[2],u[1]+8,10.5,{f:"num",w:600,al:"right",c:tt.dim})}}),h("st",{r:[c.st[0],c.st[1]-2,c.st[2],c.st[3]+4],sig:()=>this.sSt(),draw:u=>this.dSt(c.st)}),h("news",{r:[p-190,50,380,54],sig:()=>this.news.length?"n"+(this.time*30|0):"",draw:()=>this.dNews(p,74)}),h("mid",{r:[p-130,i*.62,260,62],sig:()=>this.sMid(),draw:u=>this.dMid(p,u[1])});{let u=Math.min(c.talk.x-66,a-142),x=c.talk.y+c.talk.r+6;c.say=[u,x,134,bo.length*28+8],h("say",{r:[u-2,x-2,138,c.say[3]+4],sig:()=>this.talk?"o":"",draw:()=>this.talk&&this.dTalk(c.say)})}this.G.set.tips&&h("tip",{r:[p-170,this.touch?i-84:i-178,340,46],sig:()=>this.tip||"",draw:u=>this.tip&&this.dTip(u)}),this.redo()}redo(){this.sig.clear(),this.all=!0}shOf(t){let e=0;for(let i of t.st)i.k==="shield"&&(e+=i.v);return e}frame(t){let e=this.ui,i=e.g;if(this.time=(this.time||0)+t,this.hide)return;(e.w!==this.lw||e.h!==this.lh||this.touch!==this.G.touch())&&this.layout();let n=this.u;for(let r=0;r<5;r++){let a=Jn(this.S,n,r);this.was[r]==="cooling"&&a===""&&(this.flash[r]=.5),this.was[r]=a,this.flash[r]>0&&(this.flash[r]-=t)}for(let r of this.news)r.t+=t;this.news=this.news.filter(r=>r.t<r.T),this.err&&(this.err.t-=t,this.err.t<=0&&(this.err=null)),this.tips(t),this.aimView(),i.setTransform(e.k,0,0,e.k,0,0),this.all&&(i.clearRect(0,0,e.w,e.h),this.all=!1);for(let r of this.w){let a=r.sig();this.sig.get(r.id)!==a&&(this.sig.set(r.id,a),r.c?(i.globalCompositeOperation="destination-out",i.beginPath(),i.arc(r.c.x,r.c.y,r.c.r+(r.pad??1.5),0,Ue),i.fillStyle="#000",i.fill(),i.globalCompositeOperation="source-over"):i.clearRect(...r.r),a!==""&&(i.save(),i.beginPath(),r.c?i.arc(r.c.x,r.c.y,r.c.r+(r.pad??1.5),0,Ue):i.rect(...r.r),i.clip(),r.draw(r.r),i.restore()))}}disc(t,e,i,n,r){let a=this.ui.g,o=a.createRadialGradient(t,e-i*.5,i*.1,t,e,i);o.addColorStop(0,n?"rgba(120,90,42,.86)":"rgba(46,40,46,.72)"),o.addColorStop(1,n?"rgba(48,32,12,.9)":"rgba(10,9,12,.78)"),a.beginPath(),a.arc(t,e,i-.6,0,Ue),a.fillStyle=o,a.fill(),a.lineWidth=1.1,a.strokeStyle=n?tt.goldL:r?"rgba(232,195,108,.22)":"rgba(232,195,108,.55)",a.stroke()}ringG(t,e,i,n){let r=this.ui.g;r.beginPath(),r.arc(t,e,i,0,Ue),r.lineWidth=n,r.strokeStyle=this.ui.gold(e-i,i*2),r.stroke()}dAtk(){var l,c;let t=this.b.atk,e=this.ui.g,i=((l=this.att)==null?void 0:l.m)===1,n=i?.94:1,r=t.r*n,a=e.createRadialGradient(t.x,t.y-r*.4,r*.1,t.x,t.y,r);a.addColorStop(0,i?"rgba(168,124,48,.92)":"rgba(92,70,34,.82)"),a.addColorStop(.72,i?"rgba(84,56,18,.94)":"rgba(30,23,15,.84)"),a.addColorStop(1,"rgba(10,8,8,.9)"),e.beginPath(),e.arc(t.x,t.y,r-1,0,Ue),e.fillStyle=a,e.fill(),this.ringG(t.x,t.y,r-1.4,2.4),e.beginPath(),e.arc(t.x,t.y,r-5.2,0,Ue),e.lineWidth=.7,e.strokeStyle="rgba(232,195,108,.4)",e.stroke();let o="at_"+Lt[this.u.h].key;if((c=this.ui.pic.ic)!=null&&c.map[o]){let h=r-5.4;e.save(),e.beginPath(),e.arc(t.x,t.y,h,0,Ue),e.clip(),this.ui.icon("ic",o,t.x-h*1.04,t.y-h*1.04,h*2.08,h*2.08,{a:this.u.dead?.4:1});let f=e.createRadialGradient(t.x,t.y-h*.2,h*.5,t.x,t.y,h);f.addColorStop(0,"rgba(8,6,10,0)"),f.addColorStop(1,"rgba(8,6,10,.62)"),e.fillStyle=f,e.fillRect(t.x-h,t.y-h,h*2,h*2),e.restore()}else this.ui.glyph("sword",t.x,t.y,r*.95,this.u.dead?"rgba(245,236,220,.3)":"#ffe9b4")}dSmall(t,e,i,n){if(this.disc(t.x,t.y,t.r,i),this.ui.glyph(e,t.x,t.y,t.r*1.02,i?tt.goldL:"#dccfb6"),n){let r=this.ui.g;r.beginPath(),r.arc(t.x,t.y,t.r-1,-Math.PI/2,-Math.PI/2+Ue*n),r.lineWidth=2.2,r.strokeStyle=tt.goldL,r.stroke()}}dPlus(t){let e=this.ui.g,i=.5+.5*Math.sin(this.time*4);e.beginPath(),e.arc(t.x,t.y,t.r+2*i,0,Ue),e.fillStyle=`rgba(255,214,120,${.16+i*.16})`,e.fill(),e.beginPath(),e.arc(t.x,t.y,t.r-1,0,Ue);let n=e.createLinearGradient(0,t.y-t.r,0,t.y+t.r);n.addColorStop(0,"#ffeab0"),n.addColorStop(1,"#b57f2e"),e.fillStyle=n,e.fill(),e.lineWidth=1,e.strokeStyle="#fff4d4",e.stroke(),this.ui.glyph("plus",t.x,t.y,t.r*1.05,"#3a2206")}iconOf(t){let e=this.u;if(t<3)return["ic",Lt[e.h].key+"_"+Je(e,t).key];if(t===3)return["ic","sp_"+bi[e.sp].key];let i=vs(e);return i?["ic","it_"+Ti(i).id]:null}sSkill(t){var c;let e=this.u;if(t===4&&!vs(e))return"";let i=this.was[t],n=((c=this.sk)==null?void 0:c.i)===t?"h":"",r=e.cd[t],a=e.cdm[t]||1,o=t<3?e.sk[t]:1,l=t<3&&e.rc[t]>0;return`${i},${n},${i==="cooling"?(r>150?"s"+Math.ceil(r/30):"t"+Math.ceil(r/3))+","+(r/a*48|0):""},${o},${l?"r"+(e.rc[t]/3|0):""},${this.flash[t]>0?"f"+(this.flash[t]*30|0):""},${t===4?vs(e):""}`}dSkill(t,e){var x;let i=this.u,n=this.ui,r=n.g,a=this.iconOf(t);if(!a)return;let o=this.was[t],l=t<3&&i.rc[t]>0,c=((x=this.sk)==null?void 0:x.i)===t,h=e.r*(c?.95:1),f=e.x,d=e.y,p=o&&o!=="held",u=m=>{e.sq?n.shape(f-m,d-m,m*2,m*2,m*.34):(r.beginPath(),r.arc(f,d,m,0,Ue))};if(r.save(),u(h-1.5),r.clip(),r.fillStyle="#151116",r.fillRect(f-h,d-h,h*2,h*2),n.icon(a[0],a[1],f-h,d-h,h*2,h*2,{a:o==="locked"?.28:1}),o==="cooling"||o==="dead"){r.fillStyle="rgba(8,7,12,.5)",r.fillRect(f-h,d-h,h*2,h*2);let m=i.cd[t]/(i.cdm[t]||1);r.beginPath(),r.moveTo(f,d),r.arc(f,d,h*1.5,-Math.PI/2-Ue*m,-Math.PI/2),r.closePath(),r.fillStyle="rgba(6,5,10,.58)",r.fill()}else o==="mana"?(r.fillStyle="rgba(20,50,130,.62)",r.fillRect(f-h,d-h,h*2,h*2)):o==="held"&&(r.fillStyle="rgba(60,10,10,.42)",r.fillRect(f-h,d-h,h*2,h*2));if(this.flash[t]>0&&(r.fillStyle=`rgba(255,240,200,${this.flash[t]*1.3})`,r.fillRect(f-h,d-h,h*2,h*2)),r.restore(),u(h-1.2),r.lineWidth=t===2?2.4:1.7,r.strokeStyle=p?"rgba(170,150,112,.5)":n.gold(d-h,h*2),r.stroke(),l&&(r.beginPath(),r.arc(f,d,h-1.2,-Math.PI/2,-Math.PI/2+Ue*Ke(i.rc[t]/150)),r.lineWidth=3,r.strokeStyle="#fff3c8",r.stroke()),o==="cooling"){let m=i.cd[t]/30;n.text(m<5?m.toFixed(1):Math.ceil(m),f,d+.5,h*.86,{f:"num",al:"center",ol:3})}if(o==="locked"&&n.glyph("lock",f,d,h*.72,"rgba(245,236,220,.6)"),t<3){let m=t<2?6:3,g=i.sk[t];for(let v=0;v<m;v++)if(e.sq)r.fillStyle=v<g?tt.gold:"rgba(245,236,220,.2)",r.fillRect(f-h+1+v*(h*2-2)/m,d+h+1.4,(h*2-2)/m-1.2,2.2);else{let b=Math.PI/2+(m/2-v-.5)*.26,_=f+Math.cos(b)*(h+.6),M=d+Math.sin(b)*(h+.6);r.save(),r.translate(_,M),r.rotate(b+Math.PI/4),r.fillStyle="#0b090b",r.fillRect(-2.7,-2.7,5.4,5.4),r.fillStyle=v<g?"#ffdf92":"#5b5144",r.fillRect(-1.8,-1.8,3.6,3.6),r.restore()}}e.sq&&(n.text(t_[t],f-h+2.5,d-h+7,10.5,{f:"num",ol:2.6,c:tt.goldL}),t<3&&i.sk[t]&&n.text(Math.round(Yc(i,t,i.sk[t])),f+h-2,d-h+7,9,{f:"num",al:"right",ol:2.6,c:"#8cc4ff"}))}dStick(){let t=this.stick,e=this.b.stick,i=this.ui.g,n=t?t.bx:e.x,r=t?t.by:e.y,a=e.r,o=t?t.x-n:0,l=t?t.y-r:0,c=ln(o,l);c>a*.72&&(o*=a*.72/c,l*=a*.72/c),i.globalAlpha=t?1:.62;let h=i.createRadialGradient(n,r,a*.2,n,r,a);h.addColorStop(0,"rgba(10,9,12,.22)"),h.addColorStop(.86,"rgba(10,9,12,.42)"),h.addColorStop(1,"rgba(10,9,12,.62)"),i.beginPath(),i.arc(n,r,a,0,Ue),i.fillStyle=h,i.fill(),i.lineWidth=1.2,i.strokeStyle="rgba(232,195,108,.55)",i.stroke();for(let d=0;d<4;d++){let p=d*Math.PI/2;i.save(),i.translate(n+Math.cos(p)*(a-8),r+Math.sin(p)*(a-8)),i.rotate(p),i.beginPath(),i.moveTo(4,0),i.lineTo(-2,-3.6),i.lineTo(-2,3.6),i.closePath(),i.fillStyle="rgba(232,195,108,.6)",i.fill(),i.restore()}if(t&&c>8){let d=Math.atan2(l,o);i.beginPath(),i.arc(n,r,a-.5,d-.42,d+.42),i.lineWidth=3,i.strokeStyle="#ffe7a8",i.stroke()}let f=i.createRadialGradient(n+o,r+l-8,2,n+o,r+l,23);f.addColorStop(0,"rgba(255,240,205,.92)"),f.addColorStop(.5,"rgba(206,164,86,.9)"),f.addColorStop(1,"rgba(108,74,28,.9)"),i.beginPath(),i.arc(n+o,r+l,22,0,Ue),i.fillStyle=f,i.fill(),i.lineWidth=1,i.strokeStyle="rgba(255,246,220,.8)",i.stroke(),i.globalAlpha=1}dTalk([t,e,i,n]){let r=this.ui;r.panel(t,e,i,n,{cut:8,trim:0}),bo.forEach((a,o)=>{r.text(a,t+i/2,e+18+o*28,12,{al:"center"}),o&&r.rule(t+6,e+4+o*28,i-12,.6)})}dNo(){let t=this.b.no,e=this.ui.g,i=this.sk.off;e.beginPath(),e.arc(t.x,t.y,t.r,0,Ue),e.fillStyle=i?"rgba(180,34,24,.88)":"rgba(60,14,12,.7)",e.fill(),e.lineWidth=1.6,e.strokeStyle=i?"#ffd0c4":"rgba(255,120,100,.7)",e.stroke(),this.ui.glyph("x",t.x,t.y,t.r*.9,"#ffe4dc")}sScore(){let t=this.S,e=i=>i.dead?Math.ceil(i.dead/30):0;return`${t.kills},${t.tick/30|0},${t.tk},${this.b2()},${e(t.u[0])},${e(t.u[1])}`}b2(){let t="";for(let e of this.S.u)(e.k===I.TOWER||e.k===I.CORE)&&(t+=e.dead?0:e.hp<e.mhp*.35?1:2);return t}dScore([t,e,i]){let n=this.ui,r=n.g,a=this.S,o=this.G.me,l=t+i/2;n.panel(l-86,e+1,172,27,{cut:8,trim:0,top:"rgba(24,20,25,.84)",bot:"rgba(9,8,10,.88)"}),n.text(Mo(Math.floor(a.tick/30)),l,e+15,14,{f:"num",w:600,al:"center",c:tt.text}),[o,1-o].forEach((c,h)=>{let f=h?1:-1,d=h?tt.red:tt.blue,p=a.u[c],u=l+f*104,x=Lt[p.h];n.text(a.kills[c],l+f*48,e+15,21,{f:"num",al:"center",c:h?"#ff8f80":"#8cc6ff"}),r.beginPath(),r.arc(u,e+19,17.5,0,Ue),r.fillStyle="#0b090c",r.fill(),r.save(),r.beginPath(),r.arc(u,e+19,16,0,Ue),r.clip(),n.icon("pt",x.key,u-17,e+2,34,34,{a:p.dead?.35:1}),r.restore(),r.beginPath(),r.arc(u,e+19,16.6,0,Ue),r.lineWidth=1.8,r.strokeStyle=d,r.stroke(),p.dead&&n.text(Math.ceil(p.dead/30),u,e+19.5,17,{f:"num",al:"center",ol:3,c:"#ffd9d0"});let m=a.u.filter(g=>(g.k===I.TOWER||g.k===I.CORE)&&g.t===c);for(let g=0;g<3;g++){let v=m.find(M=>g<2?M.k===I.TOWER&&M.n===g:M.k===I.CORE),b=v&&!v.dead,_=l+f*(24+g*16);n.glyph(g<2?"tower":"crown",_,e+36,11,b?v.hp<v.mhp*.35?"#ffcf6a":d:"rgba(150,140,130,.32)")}})}dGold([t,e,i,n]){let r=this.ui;r.shape(t+.5,e+.5,i-1,n-1,6),r.g.fillStyle="rgba(14,12,15,.8)",r.g.fill(),r.g.lineWidth=.9,r.g.strokeStyle="rgba(232,195,108,.6)",r.g.stroke(),r.glyph("coin",t+13,e+n/2,15,"#ffd36a"),r.text(this.u.gold|0,t+25,e+n/2+.5,15.5,{f:"num",w:600,c:"#ffe9b4",max:i-30})}dRec([t,e,i,n]){let r=this.nb,a=this.ui,o=a.g;if(!r)return;let l=_s(this.u,r.it).cost,c=.5+.5*Math.sin(this.time*5);a.shape(t,e,i,n,6),o.fillStyle=r.ok?`rgba(${70+c*30},${50+c*22},18,.9)`:"rgba(14,12,15,.74)",o.fill(),o.lineWidth=r.ok?1.6:.8,o.strokeStyle=r.ok?`rgba(255,226,150,${.7+c*.3})`:tt.line,o.stroke(),r.ok||(o.fillStyle="rgba(232,195,108,.55)",o.fillRect(t+n,e+n-3,(i-n-4)*Ke(this.u.gold/l),1.6)),a.tile("ic","it_"+r.it.id,t+3,e+3,n-6,{dim:!r.ok,c:"rgba(232,195,108,.5)"}),a.text(r.ok?"Buy":r.it.name,t+n+3,e+n*.3,10,{c:r.ok?tt.goldL:tt.dim,max:i-n-8}),a.text(l,t+n+3,e+n*.7,13,{f:"num",w:600,c:r.ok?"#ffe9b4":"#b9a883"})}dInv(t,e){let i=this.u;for(let n=0;n<6;n++)this.ui.tile("ic",i.inv[n]?"it_"+Ti(i.inv[n]).id:null,t+n%3*25.5,e+(n/3|0)*17.5,16.4)}dBar(){let t=this.ui,e=t.g,[i,n]=this.b.bar,r=this.u,a=Lt[r.h];t.panel(i,n,526,70,{cut:10}),e.save(),t.shape(i+6,n+6,56,58,9),e.clip(),t.icon("pt",a.key,i+5,n+6,58,58,{a:r.dead?.4:1}),e.restore(),t.shape(i+6,n+6,56,58,9),e.lineWidth=1,e.strokeStyle=tt.gold,e.stroke();let o=(l,c,h,f,d,p,u)=>{e.fillStyle="rgba(0,0,0,.55)",e.fillRect(i+70,l,156,c);let x=e.createLinearGradient(0,l,0,l+c);x.addColorStop(0,f),x.addColorStop(1,d),e.fillStyle=x;let m=Math.max(1,h+(u||0));e.fillRect(i+71,l+1,154*h/m,c-2),u&&(e.fillStyle="#e9eeff",e.fillRect(i+71+154*h/m,l+1,154*u/m,c-2)),t.text(p,i+148,l+c/2+.5,11,{f:"num",w:600,al:"center",ol:2.4})};t.text(a.name,i+70,n+13,12.5),t.text("Level "+r.lv,i+226,n+13,12,{f:"num",w:600,al:"right",c:tt.goldL}),o(n+22,15,Ke(r.hp/r.mhp),"#8df08f","#2f9a43",`${Math.ceil(r.hp)} / ${Math.round(r.mhp)}`,this.shOf(r)/r.mhp),o(n+40,12,Ke(r.mp/Math.max(1,r.mmp)),"#7cc4ff","#2463c4",`${r.mp|0} / ${r.mmp|0}`),e.fillStyle="rgba(0,0,0,.5)",e.fillRect(i+70,n+56,156,4),e.fillStyle=tt.gold,e.fillRect(i+70,n+56,156*(r.lv>=15?1:Ke(r.xp/this.G.xpNeed(r.lv))),4)}sSt(){let t="";for(let e of this.u.st)cf[e.k]&&(t+=e.k+(e.t/e.T*20|0)+" ");return t}dSt([t,e,i,n]){let r=this.u.st.filter(l=>cf[l.k]),a=r.length,o=this.ui.g;r.forEach((l,c)=>{let[h,f]=cf[l.k],d=this.touch?t+i/2+(c-(a-1)/2)*25:t+12+c*25,p=e+n/2;o.beginPath(),o.arc(d,p,9.6,0,Ue),o.fillStyle="rgba(10,9,12,.78)",o.fill(),this.ui.glyph(h,d,p,11,f),o.beginPath(),o.arc(d,p,9.6,-Math.PI/2,-Math.PI/2+Ue*Ke(l.t/l.T)),o.lineWidth=1.7,o.strokeStyle=f,o.stroke()})}dMap([t,e,i,n]){let r=this.ui,a=r.g,o=this.S,l=this.G.me,c=i/ii,h=u=>t+(u+ii/2)*c,f=u=>e+(u+ni/2)*c;r.shape(t,e,i,n,7),a.save(),a.clip(),a.globalAlpha=.94,this.G.mapPic?a.drawImage(this.G.mapPic,t,e,i,n):(a.fillStyle="#1b1a1e",a.fillRect(t,e,i,n)),a.globalAlpha=1;let d=u=>u===2?"#e8c36c":u===l?"#58aaff":"#ff5a48";for(let u of o.camp)if(u.up||u.at){let x=u.up,m=u.k===Rt.TIDE||u.k===Rt.BOSS;if(x){a.save(),a.translate(h(u.x),f(u.y)),a.rotate(Math.PI/4);let g=m?3:1.9;a.fillStyle="rgba(0,0,0,.6)",a.fillRect(-g-.8,-g-.8,g*2+1.6,g*2+1.6),a.fillStyle=u.k===Rt.BOSS?"#ff9a5a":u.k===Rt.TIDE?"#6fd0ff":"#ffd36a",a.fillRect(-g,-g,g*2,g*2),a.restore()}else if(m){let g=Math.ceil((u.at-o.tick)/30);g>0&&g<60&&r.text(g,h(u.x),f(u.y),8.5,{f:"num",al:"center",ol:2.2,c:tt.goldL})}}for(let u of o.u)if(!u.dead){if(u.k===I.TOWER||u.k===I.CORE){let x=u.k===I.CORE?4:3;a.fillStyle="rgba(0,0,0,.7)",a.fillRect(h(u.x)-x-.8,f(u.y)-x-.8,x*2+1.6,x*2+1.6),a.fillStyle=d(u.t),a.fillRect(h(u.x)-x,f(u.y)-x,x*2,x*2),a.fillStyle="rgba(0,0,0,.55)",a.fillRect(h(u.x)-x,f(u.y)-x,x*2,x*2*(1-u.hp/u.mhp))}else if(u.k===I.CREEP){if(!Te(u,l))continue;a.beginPath(),a.arc(h(u.x),f(u.y),u.n>1?1.9:1.4,0,Ue),a.fillStyle=d(u.t),a.fill()}}for(let u of[1-l,l]){let x=o.u[u];if(x.dead||!Te(x,l))continue;let m=h(x.x),g=f(x.y),v=7;a.beginPath(),a.arc(m,g,v+1.3,0,Ue),a.fillStyle=d(u),a.fill(),a.save(),a.beginPath(),a.arc(m,g,v,0,Ue),a.clip(),r.icon("pt",Lt[x.h].key,m-v,g-v,v*2,v*2),a.restore()}let p=this.G.view;if(p.cull){a.lineWidth=.7,a.strokeStyle="rgba(255,255,255,.4)";let u=p.cull[2]-3;a.strokeRect(h(p.cull[0]-u),f(p.cull[1]-8),u*2*c,15*c)}for(let u of this.pings||[]){let x=this.time-u.t;x<2.4&&(a.beginPath(),a.arc(h(u.x),f(u.y),2+x*9%9,0,Ue),a.lineWidth=1.2,a.strokeStyle=u.c,a.stroke())}a.restore(),r.shape(t,e,i,n,7),a.lineWidth=1,a.strokeStyle="rgba(232,195,108,.6)",a.stroke()}say(t,e={}){this.news.length&&this.news.at(-1).s===t||(this.news.push({s:t,t:0,T:e.T||2.6,...e}),this.news.length>3&&this.news.shift())}dNews(t,e){let i=this.news[0],n=this.ui,r=n.g;this.news.length>1&&i.t<i.T-.3&&i.t>1.1&&(i.t=i.T-.3);let a=Ke(i.t/.22),o=Ke((i.T-i.t)/.3),l=Math.min(a,o),c=1-(1-a)**3,h=(i.big?180:140)*c;r.globalAlpha=l;let f=i.c||tt.gold,d=r.createLinearGradient(t-h,0,t+h,0);d.addColorStop(0,"rgba(8,7,10,0)"),d.addColorStop(.25,"rgba(8,7,10,.8)"),d.addColorStop(.75,"rgba(8,7,10,.8)"),d.addColorStop(1,"rgba(8,7,10,0)"),r.fillStyle=d,r.fillRect(t-h,e-17,h*2,34);let p=r.createLinearGradient(t-h,0,t+h,0);p.addColorStop(0,"rgba(232,195,108,0)"),p.addColorStop(.5,f),p.addColorStop(1,"rgba(232,195,108,0)"),r.fillStyle=p,r.fillRect(t-h,e-17.4,h*2,1),r.fillRect(t-h,e+16.4,h*2,1);let u=0;if(i.a){let x=n.width(i.s,i.big?17:14,"ui",800)/2+24;for(let[m,g,v]of[[i.a,-1,i.ac],[i.b,1,i.bc]]){if(!m)continue;let b=t+g*x*c;r.save(),r.beginPath(),r.arc(b,e,14,0,Ue),r.clip(),n.icon("pt",m,b-15,e-15,30,30,{a:l}),r.restore(),r.globalAlpha=l,r.beginPath(),r.arc(b,e,14,0,Ue),r.lineWidth=1.8,r.strokeStyle=v,r.stroke()}}r.globalAlpha=l,n.text(i.s,t+u,e+.5-(i.sub?6:0),i.big?17:14,{al:"center",c:i.tc||"#fff3d6",w:800,ls:i.big?.6:.2,max:330,a:l}),i.sub&&n.text(i.sub,t,e+9.5,10.5,{al:"center",c:tt.dim,a:l}),r.globalAlpha=1}sMid(){let t=this.u;return t.dead?"d"+(t.dead/3|0):t.rec>0?"r"+(t.rec/3|0):this.err?this.err.s:""}dMid(t,e){let i=this.u,n=this.ui,r=n.g;if(i.dead){n.panel(t-110,e+4,220,52,{cut:9}),n.text("Back in",t-94,e+21,12,{c:tt.dim}),n.text((i.dead/30).toFixed(1)+" s",t+94,e+21,18,{f:"num",al:"right",c:tt.goldL}),this.dead0=Math.max(this.dead0||0,i.dead),r.fillStyle="rgba(245,236,220,.15)",r.fillRect(t-94,e+34,188,3),r.fillStyle=tt.gold,r.fillRect(t-94,e+34,188*(1-i.dead/this.dead0),3),n.text(this.by||"Spend your gold while you wait",t,e+46,10,{al:"center",c:tt.dim,max:200});return}if(this.dead0=0,i.rec>0){let a=1-i.rec/mo;n.panel(t-90,e+8,180,34,{cut:8,trim:0}),n.text("Going home",t-78,e+20,11.5),n.text((i.rec/30).toFixed(1),t+78,e+20,14,{f:"num",al:"right",c:tt.goldL}),r.fillStyle="rgba(245,236,220,.15)",r.fillRect(t-78,e+31,156,3),r.fillStyle="#9fd4ff",r.fillRect(t-78,e+31,156*a,3);return}this.err&&n.text(this.err.s,t,e+24,13,{al:"center",ol:3,c:"#ffb3a6"})}no(t){this.err={s:t,t:1.1},this.G.snd("no")}tips(t){if(!this.G.set.tips)return;let e=this.S,i=this.u,n=this.touch,r=this.tipN??0,a=[[n?"Drag on the left side to walk":"Walk with W A S D or the right mouse button",()=>(this.moved=(this.moved||0)+(i.mv?t:0))>1.2],["Tap the + to learn your first skill",()=>i.sk[0]+i.sk[1]+i.sk[2]>0],[n?"Tap the glowing item to buy it":"Press P for the shop, or click the glowing item",()=>i.inv.some(o=>o)],[n?"Hold the gold button to attack. The last hit on a creep gives the gold":"Hold the left mouse button to attack. The last hit on a creep gives the gold",()=>i.lh>2],[n?"Drag a skill to aim it, let go to use it":"Hold a skill key to aim with the mouse, let go to use it",()=>this.used>1],["Let your creeps walk under the tower first: it shoots them before you",()=>e.tick>3e3]];if(r>=a.length){this.tip="",this.tipEnd||(this.tipEnd=1,this.G.saveSet({tips:!1}));return}this.tip=i.dead?"":a[r][0],a[r][1]()&&(this.tipN=r+1)}dTip([t,e,i,n]){let r=this.ui,a=r.lines(this.tip,i-36,12,"ui",600),o=14+a.length*15;r.panel(t+4,e+n-o-2,i-8,o,{cut:8,top:"rgba(34,27,18,.9)"}),a.forEach((l,c)=>r.text(l,t+i/2,e+n-o-2+14+c*15,12,{al:"center",c:tt.goldL}))}in(t,e,i,n=4){return t&&ln(e-t.x,i-t.y)<=t.r+n}down(t,e,i,n=0,r){var f,d;let a=this.ui,o=e/a.css,l=i/a.css,c=this.b,h=p=>p&&o>=p[0]&&l>=p[1]&&o<=p[0]+p[2]&&l<=p[1]+p[3];if(!(this.hide||!c)){if(r&&(this.mouse=[e,i]),this.in(c.gear,o,l,6))return this.G.open("settings");if(this.in(c.board,o,l,6))return this.G.open("board");if(this.talk){if(this.talk=0,h(c.say)){this.q.push([15,Ke((l-c.say[1]-4)/28|0,0,bo.length-1)]);return}if(this.in(c.talk,o,l,6))return}else if(this.in(c.talk,o,l,6)){this.talk=1;return}if(h(c.gold))return this.G.open("shop");if(h(c.rec)&&this.nb){this.nb.ok?this.q.push([10,this.nb.it.n]):this.G.open("shop");return}for(let p=0;p<3;p++)if(Nn(this.u,p)&&this.in(c.plus[p],o,l,7)){this.q.push([12,p]),this.G.snd("up");return}if(h(c.map)){(d=(f=this.G).peek)==null||d.call(f,(o-c.map[0])/c.map[2]*ii-ii/2,(l-c.map[1])/c.map[3]*ni-ni/2,1),this.peekId=t;return}if(this.in(c.home,o,l,5)){this.recall();return}if(!this.touch){for(let p=0;p<5;p++)if(Math.abs(o-c.s[p].x)<c.s[p].r&&Math.abs(l-c.s[p].y)<c.s[p].r){this.cast(p,this.auto(p));return}n===2?(this.walkTo(e,i),this.rmb=t):n===0&&(this.att={id:t,m:1,mouse:1});return}for(let[p,u]of[[c.atk,1],[c.cr,2],[c.tw,3]])if(this.in(p,o,l,5)){this.att={id:t,m:u},this.tapA=8;return}for(let p=0;p<5;p++)if(this.in(c.s[p],o,l,5)){if(p===4&&!vs(this.u))break;let u=Jn(this.S,this.u,p);if(u){this.why(p,u);return}this.sk={id:t,i:p,x0:o,y0:l,x:o,y:l,far:!1,off:0};return}if(o<a.w*.46&&l>116&&!this.stick){let p=c.stick,u=Ke(o,(a.sl||0)+p.r*.75,a.w*.4),x=Ke(l,150,a.h-p.r*.75);this.stick={id:t,bx:u,by:x,x:o,y:l}}}}move(t,e,i,n){var l,c,h,f;let r=this.ui,a=e/r.css,o=i/r.css;if(n&&(this.mouse=[e,i],this.rmb===t&&this.rmbT!==(this.time*8|0)&&(this.rmbT=this.time*8|0,this.walkTo(e,i))),((l=this.stick)==null?void 0:l.id)===t){let d=this.stick;d.x=a,d.y=o;let p=ln(a-d.bx,o-d.by),u=this.b.stick.r*1.35;p>u&&(d.bx+=(a-d.bx)*(p-u)/p*.9,d.by+=(o-d.by)*(p-u)/p*.9)}if(((c=this.sk)==null?void 0:c.id)===t){let d=this.sk;d.x=a,d.y=o,ln(a-d.x0,o-d.y0)>9&&(d.far=!0),d.off=this.touch&&this.in(this.b.no,a,o,10)?1:0}if(this.peekId===t){let d=this.b.map;(f=(h=this.G).peek)==null||f.call(h,(a-d[0])/d[2]*ii-ii/2,(o-d[1])/d[3]*ni-ni/2,1)}}up(t){var e,i,n,r,a;if(((e=this.stick)==null?void 0:e.id)===t&&(this.stick=null),((i=this.att)==null?void 0:i.id)===t&&(this.att=null),this.rmb===t&&(this.rmb=null),this.peekId===t&&(this.peekId=null,(r=(n=this.G).peek)==null||r.call(n,0,0,0)),((a=this.sk)==null?void 0:a.id)===t){let o=this.sk;this.sk=null,o.off||this.cast(o.i,o.far?this.byDrag(o):this.auto(o.i))}}drop(){var t,e;this.stick=this.att=this.sk=this.rmb=this.goal=this.peekId=null,this.keys.clear(),(e=(t=this.G).peek)==null||e.call(t,0,0,0)}key(t,e){var n;if(!e){if(this.keys.delete(t),((n=this.sk)==null?void 0:n.key)===t){let r=this.sk;this.sk=null,this.cast(r.i,this.byMouse(r.i))}return}if(this.keys.has(t))return;this.keys.add(t);let i={KeyQ:0,KeyE:1,KeyR:2,KeyF:3,KeyG:4}[t];if(i!=null){if((this.keys.has("ControlLeft")||this.keys.has("ShiftLeft"))&&i<3){Nn(this.u,i)&&this.q.push([12,i]);return}let r=Jn(this.S,this.u,i);if(r){i===4&&!vs(this.u)||this.why(i,r);return}this.G.set.quick?this.cast(i,this.byMouse(i)):this.sk={key:t,i,far:!0,off:0,mouse:1};return}if(t==="Digit1"||t==="Digit2"||t==="Digit3"){let r=+t[5]-1;Nn(this.u,r)&&this.q.push([12,r])}t==="KeyB"&&this.recall(),t==="Escape"&&this.sk&&(this.sk=null)}recall(){this.u.dead||this.u.rec>0||(this.goal=null,this.q.push([13]))}why(t,e){if(e==="cooling")return this.G.snd("no");this.no({locked:t<2?"Learn this skill first":"Opens at level 4",mana:"Not enough mana",held:"You can\u2019t use skills right now",dead:""}[e]||"")}world(t,e){let i=this.ui;return this.G.view.ground(t/(i.w*i.css),e/(i.h*i.css))}walkTo(t,e){var l,c;let[i,n]=this.world(t,e),r=this.u,a=this.under(i,n);if(a){this.lock=a.id,this.hunt=1,this.goal=null;return}this.hunt=0;let o=Gc(this.G.M,r.x,r.y,i,n);this.goal=o&&o.length?o:null,(c=(l=this.G.view.vfx)==null?void 0:l.tapMark)==null||c.call(l,i,n)}under(t,e){let i=null,n=1.3;for(let r of this.S.u)if(r.t!==this.G.me&&me(r)&&Te(r,this.G.me)){let a=ln(r.x-t,r.y-e)-r.r;a<n&&(n=a,i=r)}return i}byDrag(t){let e=this.u,i=this.reach(t.i),n=t.x-t.x0,r=t.y-t.y0,a=ln(n,r)||1,o=Ke(a/62)*i;return[e.x+n/a*o,e.y+r/a*o,0]}byMouse(t){let[e,i]=this.world(...this.mouse),n=this.under(e,i);return[e,i,n?n.id:0]}reach(t){return t<3?Je(this.u,t).range||3:bi[this.u.sp].range||3}castOf(t){return t<3?Je(this.u,t).cast:t===3?bi[this.u.sp].cast:"self"}auto(t){let e=this.S,i=this.u,n=this.G.me,r=this.castOf(t),a=t<3?Je(i,t):bi[i.sp],o=this.reach(t);if(r==="self")return[i.x,i.y,0];let l=this.way();if(l&&(a.moves||a.key==="skip")&&r==="dir")return[i.x+l[0]*o,i.y+l[1]*o,0];let c=null,h=1e9;for(let d of e.u){if(d.t===n||!me(d)||!Te(d,n)||d.k===I.TOWER||d.k===I.CORE)continue;let p=ln(d.x-i.x,d.y-i.y);if(p>o+1.2+d.r||t===3&&a.key==="reap"&&d.k!==I.HERO||t===3&&a.key==="cull"&&d.k===I.HERO)continue;let u=p-(d.k===I.HERO?100:0)+(d.k===I.MON&&!d.tgt?5:0);t===3&&a.key==="cull"&&(u=-d.mhp),u<h&&(h=u,c=d)}if(c){let d=c.x,p=c.y;if(c.mv&&c.k===I.HERO&&r!=="unit"){let u=(a.wind??.2)+ln(d-i.x,p-i.y)*.03,x=this.G.view.ents.get(c.id);x&&(d+=(x.x-x.px)*30*u*.7,p+=(x.y-x.py)*30*u*.7)}return[d,p,c.id]}let f=l||[Math.cos(i.f),Math.sin(i.f)];return[i.x+f[0]*o*.9,i.y+f[1]*o*.9,0]}cast(t,e){let i=Jn(this.S,this.u,t);if(i)return this.why(t,i);if(this.castOf(t)==="unit"&&!e[2]){let n=this.auto(t);if(!n[2])return this.no("No one in reach");e=n}this.used=(this.used||0)+(t<3?1:0),this.goal=null,this.hunt=0,this.q.push([t+1,e[0],e[1],e[2]||0])}way(){let t=this.stick;if(t){let r=t.x-t.bx,a=t.y-t.by,o=ln(r,a);return o>7?[r/o,a/o]:null}let e=this.keys,i=(e.has("KeyD")||e.has("ArrowRight")?1:0)-(e.has("KeyA")||e.has("ArrowLeft")?1:0),n=(e.has("KeyS")||e.has("ArrowDown")?1:0)-(e.has("KeyW")||e.has("ArrowUp")?1:0);if(i||n){let r=ln(i,n);return this.goal=null,this.hunt=0,[i/r,n/r]}return null}cmd(){let t=this.u,e=this.S,i=-1,n=0,r=0,a=this.way();if(a)i=Zn(a[0],a[1]);else if(this.goal){for(;this.goal.length&&ln(this.goal[0][0]-t.x,this.goal[0][1]-t.y)<.35;)this.goal.shift();this.goal.length?i=Zn(this.goal[0][0]-t.x,this.goal[0][1]-t.y):this.goal=null}if(this.att){if(n=this.att.m,this.att.mouse){let l=this.under(...this.world(...this.mouse));l&&(this.lock=l.id),r=this.lock}}else(this.keys.has("Space")||this.tapA>0)&&(n=1);if(this.tapA>0&&this.tapA--,!n&&this.hunt){let l=e.u.find(c=>c.id===this.lock);l&&me(l)&&Te(l,this.G.me)?(n=1,r=l.id,i<0&&ln(l.x-t.x,l.y-t.y)>kr(t)+l.r+2.5&&(i=Zn(l.x-t.x,l.y-t.y))):this.hunt=0}t.dead&&(this.goal=null,this.hunt=0,i=-1,n=0);let o=this.q.length?this.q.shift():null;return{m:i,a:n,t:r,x:o}}aimView(){var r;let t=this.G.view,e=this.sk,i=this.u;if(i.dead&&e&&(this.sk=null),!this.sk)t.aim=null,t.lead=null;else{let a=e.i,o=this.castOf(a),l=e.mouse?this.byMouse(a):e.far?this.byDrag(e):this.auto(a),c=this.reach(a),h=l[0]-i.x,f=l[1]-i.y,d=ln(h,f)||1;h/=d,f/=d;let p=a<3?Je(i,a):bi[i.sp];t.aim={dx:h,dy:f,l:Math.min(d,c),range:o==="self"?((r=p.ind)==null?void 0:r[1])||0:c,ind:p.ind,cast:o,off:e.off,tg:l[2]},t.lead=c>9&&o!=="self"?[h*Math.min(5,c*.35),f*Math.min(3.5,c*.25)]:null}let n=e_(this.S,i);t.lock=n||0}},e_=(s,t)=>{let e=t.at>0||t.atid?t.atid:0;if(!e)return 0;let i=s.u.find(n=>n.id===e);return i&&!i.dead&&ln(i.x-t.x,i.y-t.y)<14?e:0};var i_=[["you","For you","star"],["atk","Attack","sword"],["mag","Magic","book"],["def","Defense","shield"],["boot","Boots","turn"],["jng","Jungle","skull"]],n_=[["auto","Auto"],["low","Low"],["mid","Medium"],["high","High"]],va=class{constructor(t,e){this.ui=t,this.G=e,this.name=null,this.tab="you",this.sel=null}open(t){if(this.name===t)return this.close();if(this.name=t,this.t0=0,this.ui.an.pop=0,t==="shop"){let e=jc(this.G.u);this.sel=e?e.goal.n:this.sel||cr[0].n,this.tab="you"}this.ui.press=null,this.ui.dirty=!0,this.G.snd("open")}close(){this.name&&(this.name=null,this.G.snd("close"),this.G.closed())}frame(t){this.t0+=t;let e=this.t0*4|0;if(!this.ui.dirty&&e===this.beat)return;this.beat=e;let i=this.ui;i.begin();let n=i.ease("pop",1,18,0);i.g.fillStyle=`rgba(5,4,7,${.62*n})`,i.g.fillRect(0,0,i.w,i.h),i.zone("dimmer",0,0,i.w,i.h,()=>this.close()),i.g.save(),i.g.translate(0,(1-n)*14),this[this.name](),i.g.restore(),i.end()}head(t,e,i,n,r){let a=this.ui;a.text(n,t+18,e+22,17,{w:800}),r==null||r(t+18+a.width(n,17,"ui",800)+16,e+22),a.round("px",t+i-22,e+21,14,"x",()=>this.close()),a.rule(t+8,e+41,i-16,1)}frameBox(t,e){let i=this.ui,n=(i.sl||0)+10,r=(i.sr||0)+10,a=Math.min(t,i.w-n-r),o=Math.min(e,i.h-16),l=n+(i.w-n-r-a)/2,c=(i.h-o)/2;return i.panel(l,c,a,o,{cut:14,top:"rgba(30,25,29,.97)",bot:"rgba(12,10,13,.98)"}),i.zone("box",l,c,a,o,null),[l,c,a,o]}shop(){let t=this.ui,e=this.G,i=e.u,n=t.g,[r,a,o,l]=this.frameBox(900,560),c=Lt[i.h];this.head(r,a,o,"Shop",(m,g)=>{t.glyph("coin",m+8,g,17,"#ffd36a"),t.text(i.gold|0,m+21,g+.5,18,{f:"num",c:"#ffe9b4"})});let h=96,f=Math.min(262,o*.33),d=a+48,p=l-58;i_.forEach(([m,g,v],b)=>{let _=Math.min(44,(p-25)/6);t.btn("tab"+m,r+10,d+b*(_+5),h,_,g,()=>{this.tab=m,t.sc.shop&&(t.sc.shop.v=0)},{icon:v,on:this.tab===m,size:12,is:14})});let u=r+h+22,x=o-h-f-46;this.tab==="you"?this.plan(u,d,x,p,i,c):this.goods(u,d,x,p,i),this.detail(r+o-f-12,d,f,p,i)}plan(t,e,i,n,r,a){let o=this.ui,l=jc(r),c=a.build.map(f=>ai[f]),h=24+c.length*62;o.scroll("shop",t,e,i,n,h,f=>{o.text(`A good build for ${a.name}, in order`,t+2,f+10,11.5,{c:tt.dim,w:600}),c.forEach((d,p)=>{let u=f+24+p*62,x=r.inv.includes(d.n),m=this.sel===d.n,g=x?0:_s(r,d).cost;o.zone("pl"+p,t,u,i-6,57,()=>{this.sel=d.n}),o.shape(t,u,i-6,57,8),o.g.fillStyle=m?"rgba(120,88,38,.42)":"rgba(255,240,210,.045)",o.g.fill(),o.g.lineWidth=m?1.3:.7,o.g.strokeStyle=m?tt.gold:tt.faint,o.g.stroke(),o.tile("ic","it_"+d.id,t+7,u+6.5,44,{on:(l==null?void 0:l.goal)===d}),o.text(d.name,t+60,u+17,13,{max:i-150,c:x?tt.goldL:tt.text});let v=t+60;for(let b of d.from){let _=ai[b];o.tile("ic","it_"+b,v,u+28,22,{dim:!x&&!r.inv.includes(_.n),on:this.sel===_.n}),o.zone("pf"+p+b+v,v,u+28,22,22,()=>{this.sel=_.n},{pad:3}),v+=27}x?o.glyph("check",t+i-26,u+28,16,"#9be7a4"):o.text(g,t+i-18,u+28,17,{f:"num",al:"right",c:r.gold>=g?"#ffe9b4":"#a4977c"})})})}goods(t,e,i,n,r){let a=this.ui,o=cr.filter(p=>p.cat===this.tab&&!p.hid),l=[[1,"First pieces"],[2,"Middle pieces"],[3,"Finished"]].map(([p,u])=>[u,o.filter(x=>this.tab==="boot"?x.tier===1==(p===1)&&p<3:x.tier===p)]).filter(p=>p[1].length),c=Math.max(3,Math.floor((i-6)/74)),h=(i-6)/c,f=76,d=l.reduce((p,u)=>p+24+Math.ceil(u[1].length/c)*f,0);a.scroll("shop",t,e,i,n,d,p=>{let u=p;for(let[x,m]of l)a.text(x,t+2,u+11,11.5,{c:tt.dim}),u+=22,m.forEach((g,v)=>{let b=t+v%c*h,_=u+(v/c|0)*f,M=r.inv.includes(g.n),w=this.sel===g.n,y=_s(r,g).cost,S=r.gold>=y;a.zone("g"+g.n,b,_,h,f-2,()=>{this.sel=g.n});let R=46;a.tile("ic","it_"+g.id,b+(h-R)/2,_+2,R,{on:w,dim:!S&&!M&&!w}),M&&a.glyph("check",b+h/2+R/2-5,_+7,12,"#9be7a4"),a.text(y,b+h/2,_+60,14,{f:"num",al:"center",c:S?"#ffe9b4":"#a4977c"})}),u+=Math.ceil(m.length/c)*f+2})}detail(t,e,i,n,r){let a=this.ui,o=a.g,l=this.sel?Ti(this.sel):null;a.panel(t,e,i,n,{cut:9,trim:0,top:"rgba(40,33,34,.6)",bot:"rgba(18,15,18,.7)"});let c=66,h=38;if(l){a.tile("ic","it_"+l.id,t+11,e+11,50,{on:1}),a.text(l.name,t+70,e+24,14.5,{w:800,max:i-80}),a.text(`${l.cost} gold`,t+70,e+43,14,{f:"num",w:600,c:tt.gold});let p=e+n-c-h-12,u=p-(e+68)-4,x=Object.entries(l.stats),m=l.text?a.lines(l.text,i-26,11.5):[],g=x.length*17+(m.length?6+m.length*16.5:0)+(l.from.length?40:0);a.scroll("det",t+4,e+66,i-8,u,g,w=>{let y=w+9;for(let[S,R]of x){let[A,k]=up(S,R);a.text(A,t+13,y,12,{c:tt.dim,w:600}),a.text(k,t+i-16,y,15,{f:"num",w:600,al:"right"}),y+=17}if(m.length){y+=4;for(let S of m)a.text(S,t+13,y,11.5,{w:400,c:"#e8dcc2",sh:0}),y+=16.5}if(l.from.length){y+=12,a.text("Made from",t+13,y,11,{c:tt.dim});let S=t+84;l.from.forEach((R,A)=>{a.tile("ic","it_"+R,S,y-14,28,{dim:!r.inv.includes(ai[R].n)}),a.zone("mf"+A,S,y-14,28,28,()=>{this.sel=ai[R].n}),S+=34})}});let v=r.inv.indexOf(l.n),b=zs(r,l),_=_s(r,l).cost;v>=0&&this.slot!=null&&r.inv[this.slot]===l.n?a.btn("sell",t+10,p,i-20,h,`Sell for ${lf(l.n)}`,()=>{this.G.order([11,this.slot]),this.slot=null},{size:14}):a.btn("buy",t+10,p,i-20,h,b===""?`Buy for ${_}`:b==="gold"?`${Math.ceil(_-r.gold)} more gold`:b==="have"?"You own this":b==="boot"?"One pair of boots is enough":"Your bag is full",()=>this.G.order([10,l.n]),{kind:"gold",dis:b!=="",size:14.5,snd:"buy"})}let f=Math.min(34,(i-20-25)/6),d=e+n-56;a.text("Your bag",t+12,d,10.5,{c:tt.dim});for(let p=0;p<6;p++){let u=r.inv[p],x=t+10+p*(f+(i-20-f*6)/5);a.tile("ic",u?"it_"+Ti(u).id:null,x,d+11,f,{on:this.slot===p&&u}),u&&a.zone("bag"+p,x,d+11,f,f,()=>{this.sel=u,this.slot=this.slot===p?null:p})}this.slot!=null&&!r.inv[this.slot]&&(this.slot=null)}board(){let t=this.ui,e=this.G,i=e.S,n=e.me,[r,a,o,l]=this.frameBox(800,380);this.head(r,a,o,"Score",(_,M)=>t.text(Mo(i.tick/30),_,M+.5,17,{f:"num",w:600,c:tt.dim}));let c=[["K / D",.36],["Creeps",.45],["Gold",.54],["Damage",.635],["Towers",.725]];for(let[_,M]of c)t.text(_,r+o*M,a+54,10.5,{al:"center",c:tt.dim});t.text("Items",r+o*.885,a+54,10.5,{al:"center",c:tt.dim}),[n,1-n].forEach((_,M)=>{let w=i.u[_],y=Lt[w.h],S=a+64+M*62,R=M?tt.red:tt.blue;t.shape(r+10,S,o-20,56,8),t.g.fillStyle=M?"rgba(110,30,22,.24)":"rgba(26,60,120,.26)",t.g.fill(),t.g.fillStyle=R,t.g.fillRect(r+10,S+8,2,48),t.g.save(),t.shape(r+20,S+5,46,46,8),t.g.clip(),t.icon("pt",y.key,r+20,S+5,46,46,{a:w.dead?.4:1}),t.g.restore(),t.text(M?e.names[1]:e.names[0],r+76,S+19,13,{w:800,max:o*.2}),t.text(`${y.name}, level ${w.lv}`,r+76,S+38,11,{c:tt.dim,max:o*.22});let A=[`${w.kk} / ${w.kd}`,w.lh,w.made|0,w.dmg|0,w.tdm|0];c.forEach(([,k],U)=>t.text(A[U],r+o*k,S+28,17,{f:"num",w:600,al:"center"}));for(let k=0;k<6;k++)t.tile("ic",w.inv[k]?"it_"+Ti(w.inv[k]).id:null,r+o*.785+k*27,S+16,24)});let h=i.u[n],f=Lt[h.h],d=a+196;this.sk=this.sk??0,t.rule(r+8,d-4,o-16,.8);for(let _=0;_<5;_++){let w=r+18+_*52,y=_===0?f.key+"_"+f.skills[0].key:_<4?f.key+"_"+Je(h,_-1).key:ya(h.sp);t.tile("ic",y,w,d+10,44,{on:this.sk===_}),t.zone("sk"+_,w,d+10,44,44,()=>{this.sk=_})}let p=this.sk,u=p===0?f.skills[0]:p<4?Je(h,p-1):bi[h.sp],x=p>0&&p<4?Math.max(1,h.sk[p-1]):1;t.text(u.name,r+18,d+72,14,{w:800}),t.text(p===0?"Always on":p===4?"Battle spell":h.sk[p-1]?"Level "+x:"Not learned yet",r+26+t.width(u.name,14,"ui",800),d+72.5,11,{c:tt.dim}),t.wrap(p===4?u.text:Kc(u,x,h),r+18,d+82,o*.62,12,{c:"#e2d6be"});let m=r+o*.7,g=o*.27,v=h.s;[["Attack",v.ad|0],["Magic",v.ap|0],["Armor",v.ar|0],["Magic armor",v.mr|0],["Attack speed",(v.bas*(1+v.as/100)).toFixed(2)],["Crit chance",(v.cc|0)+"%"],["Lifesteal",(v.ls|0)+"%"],["Faster skills",(v.cdr|0)+"%"],["Speed",Math.round(v.ms*(1+v.msp/100)*20)]].forEach(([_,M],w)=>{let y=d+14+w*17.4;t.text(_,m,y,11,{c:tt.dim}),t.text(M,m+g,y,14,{f:"num",w:600,al:"right"})})}settings(){let t=this.ui,e=this.G,i=e.set,n=!!e.S,[r,a,o,l]=this.frameBox(620,384);this.head(r,a,o,n&&e.paused?"Paused":"Settings");let c=r+o*.5,h=r+20,f=c+14,d=o*.5-34,p=a+60,u=(g,v,b)=>t.text(g,v,b,12.5,{});u("Music",h,p),t.slider("mus",h+92,p,d-96,i.music,(g,v)=>e.saveSet({music:g},v)),u("Sounds",h,p+36),t.slider("sfx",h+92,p+36,d-96,i.sfx,(g,v)=>{e.saveSet({sfx:g},v),v===2&&e.snd("gold")}),u("Buttons",h,p+72),t.slider("btn",h+92,p+72,d-96,(i.btn-.8)/.45,(g,v)=>e.saveSet({btn:Math.round((.8+g*.45)*100)/100},v)),u("Camera",h,p+108),t.slider("cam",h+92,p+108,d-96,(i.cam-.85)/.4,(g,v)=>e.saveSet({cam:Math.round((.85+g*.4)*100)/100},v)),t.text("near",h+92,p+126,9.5,{c:tt.dim}),t.text("far",h+d-4,p+126,9.5,{c:tt.dim,al:"right"});let x=(g,v,b,_)=>{let M=p+g*36;u(v,f,M-(_?6:0)),_&&t.text(_,f,M+9,9.5,{c:tt.dim,w:400,sh:0}),t.toggle("t"+b,f+d-42,M,i[b],w=>e.saveSet({[b]:w},2))};x(0,"Tips","tips"),x(1,"Shake","shake","The camera kicks on big hits"),x(2,"Quick cast","quick","Keys fire at once, no aiming"),x(3,"Frame count","fps"),p+=152,u("Picture",h,p),n_.forEach(([g,v],b)=>t.btn("q"+g,h+92+b*92,p-14,86,28,v,()=>e.saveSet({quality:g},2),{on:i.quality===g,size:12})),t.text(n?"Picture changes start with the next match.":"Auto measures your device and settles by itself.",h+92,p+26,10,{c:tt.dim,w:400,sh:0});let m=a+l-52;n?this.sure?(t.text("Give up and lose this match?",h,m+19,13,{c:"#ffb3a6"}),t.btn("gu2",r+o-236,m,104,38,"Give up",()=>{this.sure=0,this.close(),e.order([14])},{size:13.5,c:"#ff9b8c"}),t.btn("gu3",r+o-124,m,104,38,"Keep going",()=>{this.sure=0},{kind:"gold",size:13.5})):(t.btn("gu",h,m,120,38,"Give up",()=>{this.sure=1},{size:13.5}),t.btn("res",r+o-180,m,160,38,e.paused?"Resume":"Back to the match",()=>this.close(),{kind:"gold",size:13.5})):(document.fullscreenEnabled!==!1&&e.fullscreen&&t.btn("fs",h,m,150,38,"Full screen",()=>e.fullscreen(),{icon:"full",size:13}),t.btn("ok",r+o-140,m,120,38,"Done",()=>this.close(),{kind:"gold",size:14}))}};var jn=(s,t)=>Lt[s]={id:s,...t},Oi=s=>s.k===I.HERO,_a=s=>s.k===I.TOWER||s.k===I.CORE,Me=(s,t)=>Lt[s.h].skills[t];var Ft=(s,t,e)=>s.ev.push({k:"fx",f:t,...e}),yn=(s,t)=>le(s,t.src);jn(0,{key:"onyx",name:"Onyx",title:"the Long Shot",role:"Marksman",kind:"Ranged",weapon:"War bow",hard:2,bars:[8,3,5,5],base:{hp:2140,mp:430,ad:118,ar:17,mr:15,as:.88,ms:4.35,hpr:7,mpr:4,range:5.9},grow:{hp:129,mp:60,ad:9.6,ar:3.1,mr:2,as:2.3,hpr:.6,mpr:.4},shot:17,wind:.34,build:["boots_as","cuts","grin","storm","splitter","drink"],spell:0,skills:[{key:"p",name:"Dead Aim",text:"Every fourth arrow is a broadhead: it deals {m}% more and slows by 25% for 1 s. Arrows deal 10% more to anyone over 4.5 steps away.",n:{m:55}},{key:"rico",name:"Ricochet",text:"A heavy arrow for {d} damage. It springs off the first enemy to two more nearby for 70% of that.",cast:"dir",range:8.5,ind:["line",.4],cd:[9,-.6],mp:[55,6],wind:.22,n:{d:[190,45]},r:{d:{ad:.75}},fire(s,t,e,i){Ui(s,t,{h:"rico",dx:i.dx,dy:i.dy,sp:19,r:.4,left:8.5,lv:e,z:1})}},{key:"fade",name:"Fade",text:"Fade into your coat for {s} s: enemies can\u2019t see you unless they\u2019re close, and you move 30% faster. Your next arrow deals {d} more.",cast:"self",cd:[15,-1],mp:[60,5],wind:0,quiet:1,any:1,n:{s:[2.6,.25],d:[90,30]},r:{d:{ad:.35}},fire(s,t,e){Tt(s,t,t,"camo",fe(this,"s",e)),Tt(s,t,t,"ms",fe(this,"s",e),30),Tt(s,t,t,"fadehit",fe(this,"s",e)+1.5,ie(t,this,"d",e)),Ft(s,"puff",{x:t.x,y:t.y,c:"dark"})}},{key:"long",name:"Long Shot",text:"Plant your feet, then loose one arrow a very long way. It flies through creeps and hits the first hero for {d} damage plus {m}% of their missing HP. The kick throws you back.",cast:"dir",range:22,ind:["line",.5],cd:[34,28,22],mp:[100,10],wind:.95,tail:.25,n:{d:[420,180],m:[14,4]},r:{d:{ad:1.25}},fire(s,t,e,i){Ui(s,t,{h:"long",dx:i.dx,dy:i.dy,sp:34,r:.5,left:22,lv:e,z:1,big:1,pierce:99}),xa(s,t,-i.dx,-i.dy,1.8,13,{h:"recoil"}),t.f=Ei(i.dy,i.dx)}}],basic(s,t,e,i){t.p.n=(t.p.n||0)+1,t.p.n>=4&&(t.p.n=0,i.mul+=.55,ce(s,t,e,"slow",1,.25),Ft(s,"broad",{x:e.x,y:e.y})),It(t,e)>4.5&&(i.mul*=1.1);let n=Ae(t,"fadehit");n&&(i.x=n.v,Ni(t,"fadehit"))}});vi.rico={hit(s,t,e){let i=le(s,t.src),n=Me(i,1);Ut(s,i,e,ie(i,n,"d",t.lv),0,{skill:1}),t.end=1;let r=e,a=[e.id];for(let o=0;o<2;o++){let l=_e(s,i,r.x,r.y,4.6).find(c=>!a.includes(c.id));if(!l)break;a.push(l.id),Ui(s,i,{h:"rico2",x:r.x,y:r.y,tg:l.id,sp:17,dl:3+o*7,lv:t.lv,z:1}),r=l}}};vi.rico2={hit(s,t,e){let i=le(s,t.src);Ut(s,i,e,ie(i,Me(i,1),"d",t.lv)*.7,0,{skill:1})}};vi.long={hit(s,t,e){let i=le(s,t.src),n=Me(i,3),r=ie(i,n,"d",t.lv);if(!Oi(e))return void Ut(s,i,e,r*.6,0,{skill:1});Ut(s,i,e,r+(e.mhp-e.hp)*fe(n,"m",t.lv)/100,0,{skill:1}),ce(s,i,e,"slow",1.5,.4),Ft(s,"longhit",{x:e.x,y:e.y,dx:t.dx,dy:t.dy}),t.end=1}};jn(1,{key:"ken",name:"Ken",title:"the Trapper",role:"Marksman",kind:"Ranged",weapon:"Throwing hatchets",hard:2,bars:[7,4,7,4],base:{hp:2240,mp:420,ad:120,ar:19,mr:15,as:.86,ms:4.4,hpr:7,mpr:4,range:5.2},grow:{hp:138,mp:55,ad:9.4,ar:3.3,mr:2,as:2,hpr:.6,mpr:.4},shot:13,wind:.36,build:["boots_as","kingbreaker","oath","storm","splitter","drink"],spell:0,skills:[{key:"p",name:"Old Tracks",text:"Hatchets deal {m}% more to anyone slowed, rooted or stunned, and you run 20% faster toward the hunt for 1.5 s.",n:{m:25}},{key:"net",name:"Snare Net",text:"Throw a weighted net. The first enemy it catches takes {d} damage and can\u2019t move for {s} s.",cast:"dir",range:8,ind:["line",.6],cd:[11,-.7],mp:[60,6],wind:.24,n:{d:[170,40],s:[1.1,.08]},r:{d:{ad:.6}},fire(s,t,e,i){Ui(s,t,{h:"net",dx:i.dx,dy:i.dy,sp:14,r:.6,left:8,lv:e,z:1})}},{key:"toss",name:"Big Throw",text:"Heave a boulder onto a spot. It lands for {d} damage and slows by 45% for 1.5 s.",cast:"point",range:7,ind:["circle",1.9],cd:[9,-.6],mp:[60,6],wind:.32,n:{d:[230,50]},r:{d:{ad:.7}},fire(s,t,e,i){Ft(s,"boulder",{x:t.x,y:t.y,x2:i.ax,y2:i.ay,T:Vt(.62)}),Qi(s,t,{h:"mark",x:i.ax,y:i.ay,r:1.9,secs:.62,lv:e}),xo(s,t,.62,"kenland",{x:i.ax,y:i.ay,lv:e})}},{key:"slide",name:"Rockslide",text:"Whistle down a rockslide along your aim. Three boulders roll one after another, each dealing {d} damage and throwing enemies up.",cast:"dir",range:14,ind:["line",1.7],cd:[42,36,30],mp:[110,15],wind:.5,tail:.2,n:{d:[230,90]},r:{d:{ad:.65}},fire(s,t,e,i){for(let n=0;n<3;n++){let r=(n-1)*1.05;Ui(s,t,{h:"slide",x:t.x-i.dx*1.5-i.dy*r,y:t.y-i.dy*1.5+i.dx*r,dx:i.dx,dy:i.dy,sp:9.5,acc:5,r:1.05,left:15.5,dl:2+n*8,lv:e,pierce:99,n,big:1})}}}],basic(s,t,e,i){e.m&&(e.m.slow||e.m.root||e.m.stun)&&(i.mul+=.25,Tt(s,t,t,"ms",1.5,20))}});vi.net={hit(s,t,e){let i=le(s,t.src),n=Me(i,1);Ut(s,i,e,ie(i,n,"d",t.lv),0,{skill:1}),ce(s,i,e,"root",fe(n,"s",t.lv))&&Tt(s,i,e,"netted",fe(n,"s",t.lv)),Tt(s,i,e,"ground",fe(n,"s",t.lv)),Ft(s,"nethit",{x:e.x,y:e.y})}};xn.mark={tick(){}};ri.kenland=(s,t,e)=>{let i=Me(t,2);Ft(s,"boulderhit",{x:e.x,y:e.y,r:1.9});for(let n of _e(s,t,e.x,e.y,1.9))Ut(s,t,n,ie(t,i,"d",e.lv),0,{skill:1,aoe:1}),ce(s,t,n,"slow",1.5,.45)};vi.slide={hit(s,t,e){let i=le(s,t.src);Ut(s,i,e,ie(i,Me(i,3),"d",t.lv),0,{skill:1,aoe:1}),ce(s,i,e,"air",.55),Ft(s,"slidehit",{x:e.x,y:e.y})},stop(s,t){Ft(s,"boulderhit",{x:t.x,y:t.y,r:1})}};jn(2,{key:"emman",name:"Emman",title:"the Poacher",role:"Fighter",kind:"Melee",weapon:"Felling axe",hard:2,bars:[7,6,6,5],base:{hp:2460,mp:400,ad:124,ar:23,mr:15,as:.84,ms:4.55,hpr:10,mpr:4,range:1.9},grow:{hp:159,mp:50,ad:9.6,ar:3.7,mr:2.4,as:1.8,hpr:.9,mpr:.4},wind:.38,build:["boots_ar","drum","drink","sundown","dawn","splitter"],spell:5,skills:[{key:"p",name:"Fresh Trail",text:"Axe swings hit everyone in front and leave a bleed: {b} damage over 3 s, up to 5 deep. At 5 he smells blood: 30% attack speed and 14% lifesteal for 4 s.",n:{b:"9 + 5 a level"}},{key:"trap",name:"Bear Trap",text:"Toss an iron trap. The first enemy to step in takes {d} damage and is held for {s} s. Two traps can wait for up to 30 s.",cast:"point",range:5.5,ind:["circle",.9],cd:[10,-.6],mp:[50,5],wind:.2,n:{d:[180,45],s:[1,.07]},r:{d:{ad:.6}},fire(s,t,e,i){let n=s.zn.filter(r=>r.h==="trap"&&r.src===t.id);n.length>=2&&(n[0].on=0),Ft(s,"toss",{x:t.x,y:t.y,x2:i.ax,y2:i.ay,T:9,w:"trap"}),Qi(s,t,{h:"trap",x:i.ax,y:i.ay,r:.95,secs:30,lv:e})}},{key:"drive",name:"The Drive",text:"Charge ahead with your shoulder. Hits everyone on the way for {d} damage and stuns the first hero for 0.7 s. Your next swing comes at once.",cast:"dir",range:5,ind:["line",.8],cd:[11,-.8],mp:[55,5],wind:.08,moves:1,n:{d:[190,45]},r:{d:{ad:.7}},fire(s,t,e,i){xa(s,t,i.dx,i.dy,5,15,{h:"drive",lv:e}),t.cast=null}},{key:"bear",name:"Loose the Catch",text:"Open the cage. A brown bear hunts the nearest enemy for {s} s: its pounce stuns for 0.8 s and each maul deals {d} damage.",cast:"self",cd:[48,42,36],mp:[100,10],wind:.45,n:{s:[10,1.5],d:[120,50]},r:{d:{ad:.45}},fire(s,t,e){let i=1300+e*700+t.mhp*.2;vo(s,t,{n:"bear",x:t.x+Di(t.f)*1.4,y:t.y+Si(t.f)*1.4,hp:i,ar:40,mr:40,ms:6.4,range:1.5,r:.8,ad:1,rate:1.05,secs:fe(this,"s",e),lv:e}),Ft(s,"roar",{x:t.x,y:t.y})}}],attack(s,t,e){let i=Di(t.f),n=Si(t.f);s.ev.push({k:"hit",u:e.id,by:t.id,x:e.x,y:e.y}),Pr(s,t,e);for(let r of rp(s,t,2.1,1.1,i,n))r!==e&&r.id!==e.id&&Pr(s,t,r,.5,1)},basic(s,t,e,i,n){if(_a(e))return;let r=Ae(e,"bleed"),a=Math.min(5,(r?r.n||1:0)+1),o=Tt(s,t,e,"bleed",3,a*(9+5*t.lv)/3);o&&(o.n=a),a>=5&&Oi(e)&&(Tt(s,t,t,"as",4,30),Tt(s,t,t,"blood",4)),Ae(t,"blood")&&on(s,t,t.s.ad*.14,!0)}});xn.trap={each(s,t){if(t.age<12)return;let e=yn(s,t),i=e&&_e(s,e,t.x,t.y,t.r-.15).find(r=>!_a(r));if(!i)return;t.on=0;let n=Me(e,1);Ut(s,e,i,ie(e,n,"d",t.lv),0,{skill:1}),ce(s,e,i,"root",fe(n,"s",t.lv)),Tt(s,e,i,"ground",1),Tt(s,e,i,"trapped",fe(n,"s",t.lv)),Tt(s,e,i,"reveal",2),Ft(s,"trapsnap",{x:i.x,y:i.y})}};ri.drive=(s,t,e)=>{for(let i of _e(s,t,t.x+Di(t.f)*.5,t.y+Si(t.f)*.5,.9))if(!e.hits.includes(i.id)){if(e.hits.push(i.id),Ut(s,t,i,ie(t,Me(t,2),"d",e.lv),0,{skill:1,aoe:1}),Oi(i)){ce(s,t,i,"stun",.7),Ft(s,"bash",{x:i.x,y:i.y}),t.dash=null,t.ac=0;return}ce(s,t,i,"air",.4)}};ri.driveEnd=(s,t)=>{t.ac=0};ri.pet_bear=(s,t,e)=>{let i=le(s,t.tgt);if(!me(i)||!Te(i,t.t)||It(i,t)>11){let n=_e(s,t,t.x,t.y,9).filter(r=>Te(r,t.t)&&!(r.k===I.MON&&!r.tgt));i=n.find(Oi)||n[0],t.tgt=i?i.id:0}else if(!Oi(i)&&s.tick%20===0){let n=Xc(s,e);me(n)&&Te(n,t.t)&&It(n,t)<8&&(t.tgt=n.id)}if(!i){It(t,e)>2.4&&$n(t,e.x-t.x,e.y-t.y,t.s.ms/_i);return}if(t.dash){t.x+=t.dash.vx,t.y+=t.dash.vy,t.mv=1,--t.dash.t<=0&&(t.dash=null,It(t,i)<2.4&&(Ut(s,t,i,ie(e,Me(e,3),"d",t.lv)*1.2,0,{skill:1}),ce(s,e,i,"stun",.8),Ft(s,"bash",{x:i.x,y:i.y})));return}if(Oi(i)&&!t.xt&&It(t,i)<5&&It(t,i)>1.6&&!t.m.stun){t.xt=1;let n=10;t.dash={t:n,T:n,vx:(i.x-t.x)/n,vy:(i.y-t.y)/n,hop:1},t.f=Ei(i.y-t.y,i.x-t.x),s.ev.push({k:"pounce",u:t.id});return}_o(s,t,i,n=>{Ut(s,t,n,ie(e,Me(e,3),"d",t.lv),0,{skill:1}),s.ev.push({k:"hit",u:n.id,by:t.id,x:n.x,y:n.y})})};jn(3,{key:"bourbon",name:"Bourbon",title:"the Titan",role:"Tank",kind:"Melee",weapon:"Stone fists",hard:1,bars:[4,9,9,3],base:{hp:2650,mp:430,ad:116,ar:26,mr:17,as:.78,ms:4.3,hpr:11,mpr:4.5,range:1.8},grow:{hp:185,mp:55,ad:7.8,ar:4.2,mr:2.8,as:1.2,hpr:1,mpr:.4},wind:.42,build:["boots_ar","ember","bramble","gravel","bulwark","heartwood"],spell:4,skills:[{key:"p",name:"Moss and Stone",text:"After {t} s without being hit, stone grows over him: a shield of {v}% max HP. His fists deal 3% of his max HP more while it holds.",n:{t:7,v:9}},{key:"lash",name:"Root Lash",text:"Roots tear up in a line for {d} damage and hold everyone they reach for {s} s.",cast:"dir",range:6.5,ind:["line",.8],cd:[11,-.7],mp:[60,6],wind:.35,n:{d:[200,45],s:[.9,.07]},r:{d:{hp:.04,ap:.5}},fire(s,t,e,i){Ui(s,t,{h:"lash",dx:i.dx,dy:i.dy,sp:12,r:.8,left:6.5,lv:e,pierce:99,big:1})}},{key:"wall",name:"Earth Wall",text:"Raise a wall of rock for {s} s. It stops people and shots, and throws up anyone standing there for {d} damage.",cast:"point",range:5,ind:["wall",2.4],cd:[15,-.9],mp:[70,5],wind:.25,n:{d:[170,40],s:[2.8,.2]},r:{d:{hp:.03,ap:.5}},fire(s,t,e,i){let r=-i.dy,a=i.dx,o=fe(this,"s",e);s.wl.push({id:s.next++,t:t.t,x1:i.ax-r*2.4,y1:i.ay-a*2.4,x2:i.ax+r*2.4,y2:i.ay+a*2.4,r:.5,left:Vt(o),T:Vt(o)});for(let l of go(s,t,i.ax-r*2.4,i.ay-a*2.4,i.ax+r*2.4,i.ay+a*2.4,1))Ut(s,t,l,ie(t,this,"d",e),1,{skill:1,aoe:1}),ce(s,t,l,"air",.6);Ft(s,"wallup",{x:i.ax,y:i.ay,dx:r,dy:a})}},{key:"last",name:"The Last Stone",text:"Bourbon brings the floor down. For 2 s the ground around him breaks for {d} damage each half second and slows by 40%; then it bursts, stunning for {s} s. He takes 40% less while it lasts and three little stones get up to help.",cast:"self",cd:[52,46,40],mp:[120,10],wind:.35,tail:2,solid:1,ind:["self",4.6],n:{d:[90,45],s:[1.1,.2]},r:{d:{hp:.02,ap:.3}},fire(s,t,e){Tt(s,t,t,"dr",2.1,.4),Tt(s,t,t,"free",2.05),Qi(s,t,{h:"last",x:t.x,y:t.y,r:4.6,secs:2,every:.5,lv:e})}}],tick(s,t){s.tick%5||(t.ld>Vt(7)&&!Ae(t,"mossed")&&(Bs(s,t,t,t.mhp*.09,60,"moss"),Tt(s,t,t,"mossed",60),Ft(s,"moss",{x:t.x,y:t.y})),Ae(t,"mossed")&&!t.st.some(e=>e.k==="shield"&&e.x==="moss")&&Ni(t,"mossed"))},basic(s,t,e,i){Ae(t,"mossed")&&(i.x=t.mhp*.03,i.xt=1)}});vi.lash={hit(s,t,e){let i=le(s,t.src),n=Me(i,1);Ut(s,i,e,ie(i,n,"d",t.lv),1,{skill:1,aoe:1}),ce(s,i,e,"root",fe(n,"s",t.lv)),Tt(s,i,e,"rooted",fe(n,"s",t.lv)),Ft(s,"lashhit",{x:e.x,y:e.y})}};xn.last={tick(s,t){let e=yn(s,t);if(e){Ft(s,"quake",{x:t.x,y:t.y,r:t.r,n:t.age});for(let i of _e(s,e,t.x,t.y,t.r))Ut(s,e,i,ie(e,Me(e,3),"d",t.lv),1,{skill:1,aoe:1}),ce(s,e,i,"slow",.7,.4)}},end(s,t){let e=yn(s,t);if(!(!e||e.dead)){Ft(s,"lastburst",{x:t.x,y:t.y,r:t.r});for(let i of _e(s,e,t.x,t.y,t.r))Ut(s,e,i,ie(e,Me(e,3),"d",t.lv)*1.4,1,{skill:1,aoe:1}),ce(s,e,i,"air",.4),ce(s,e,i,"stun",fe(Me(e,3),"s",t.lv));for(let i=0;i<3;i++){let n=e.f+(i-1)*1.1;vo(s,e,{n:"little",x:e.x+Di(n)*1.5,y:e.y+Si(n)*1.5,hp:380+e.mhp*.12,ar:30,mr:30,ms:4.8,range:1.1,r:.36,ad:20+e.lv*5+e.mhp*.008,rate:.9,secs:9,lv:t.lv})}}}};ri.pet_little=(s,t,e)=>{let i=le(s,t.tgt);if(!me(i)||!Te(i,t.t)||It(i,t)>7){let n=_e(s,t,t.x,t.y,5.5,{build:1}).filter(r=>Te(r,t.t)&&!(r.k===I.MON&&!r.tgt)&&!(_a(r)&&xs(s,r)));i=n.find(Oi)||n[0],t.tgt=i?i.id:0}if(!i){It(t,e)>2&&$n(t,e.x-t.x,e.y-t.y,t.s.ms/_i);return}_o(s,t,i,n=>{Ut(s,t,n,t.s.ad,1,{proc:1}),s.ev.push({k:"hit",u:n.id,by:t.id,x:n.x,y:n.y})})};jn(4,{key:"harry",name:"Harry",title:"the Angler",role:"Tank",kind:"Melee",weapon:"Rod and storm lantern",hard:2,bars:[5,8,8,4],base:{hp:2580,mp:440,ad:114,ar:24,mr:17,as:.82,ms:4.35,hpr:10,mpr:4.5,range:2.7},grow:{hp:176,mp:55,ad:7.8,ar:3.9,mr:2.7,as:1.4,hpr:1,mpr:.4},wind:.42,magic:1,apb:.4,build:["boots_mr","ember","bulwark","mantle","heartwood","seal"],spell:0,skills:[{key:"p",name:"Lamplight",text:"His lantern shows hidden enemies within 4 steps and scorches everyone there for {d} damage a second. A hook that lands makes it burn twice as hot for 3 s.",n:{d:"12 + 3 a level + 0.5% max HP"}},{key:"reel",name:"Reel In",text:"Cast the hook a long way. It drags the first enemy back to you for {d} damage and stuns for {s} s.",cast:"dir",range:8.8,ind:["line",.45],cd:[14,-.8],mp:[70,5],wind:.32,tail:.3,n:{d:[210,45],s:[.5,.05]},r:{d:{hp:.03,ap:.6}},fire(s,t,e,i){Ui(s,t,{h:"reel",dx:i.dx,dy:i.dy,sp:17,r:.45,left:8.8,lv:e,wall:1,z:1})}},{key:"gill",name:"Gill Net",text:"Cast a wide net. Everyone under it takes {d} damage, is slowed by 50% for {s} s and can\u2019t dash.",cast:"point",range:5.5,ind:["circle",2.3],cd:[11,-.6],mp:[60,5],wind:.28,n:{d:[170,40],s:[1.6,.12]},r:{d:{hp:.025,ap:.6}},fire(s,t,e,i){Ft(s,"toss",{x:t.x,y:t.y,x2:i.ax,y2:i.ay,T:10,w:"gill"}),Qi(s,t,{h:"mark",x:i.ax,y:i.ay,r:2.3,secs:.34,lv:e}),xo(s,t,.34,"gill",{x:i.ax,y:i.ay,lv:e})}},{key:"flood",name:"Flood Tide",text:"The tide comes in around him for 3.5 s and moves with him: {d} damage each half second, a 35% slow and a steady pull. It ends in a wave that throws everyone up. He gains a shield of {v} + 12% max HP.",cast:"self",cd:[48,42,36],mp:[110,10],wind:.4,ind:["self",4.4],n:{d:[65,30],v:[260,170]},r:{d:{hp:.01,ap:.3}},fire(s,t,e){Bs(s,t,t,fe(this,"v",e)+t.mhp*.12,4,"tide"),Qi(s,t,{h:"flood",x:t.x,y:t.y,r:4.4,secs:3.5,every:.5,lv:e,fol:1})}}],tick(s,t){if(s.tick%10)return;let e=Ae(t,"hot")?2:1;for(let i of _e(s,t,t.x,t.y,3.2))Ut(s,t,i,(12+3*t.lv+t.mhp*.005)/3*e,1,{dot:1}),Oi(i)&&Tt(s,t,i,"reveal",.5)}});vi.reel={hit(s,t,e){let i=le(s,t.src),n=Me(i,1);if(Ut(s,i,e,ie(i,n,"d",t.lv),1,{skill:1}),Tt(s,i,i,"hot",3),Ft(s,"hooked",{x:e.x,y:e.y,u:e.id,by:i.id}),!Kn(e)||e.k===I.MON&&e.n===Rt.BOSS||e.k===I.CREEP&&e.n===4||e.m.free||e.m.ut)return;let r=It(e,i)||1,a=Math.max(0,r-1.3);e.dash=null,ce(s,i,e,"stun",a/16+fe(n,"s",t.lv)),Oi(e)?(e.dash={t:Math.max(1,Math.round(a/16*_i)),T:9,vx:0,vy:0,h:"reeled",over:1,solid:1,stop:0,hop:0,lv:1,hits:[],w:1,n:i.id},e.dash.vx=(i.x-e.x)/r*(a/e.dash.t),e.dash.vy=(i.y-e.y)/r*(a/e.dash.t)):(e.x=i.x+(e.x-i.x)/r*1.4,e.y=i.y+(e.y-i.y)/r*1.4,e.k===I.MON&&(e.tgt=i.id))}};ri.reeled=()=>{};ri.gill=(s,t,e)=>{let i=Me(t,2);Ft(s,"gillhit",{x:e.x,y:e.y,r:2.3});for(let n of _e(s,t,e.x,e.y,2.3))Ut(s,t,n,ie(t,i,"d",e.lv),1,{skill:1,aoe:1}),ce(s,t,n,"slow",fe(i,"s",e.lv),.5),Tt(s,t,n,"ground",fe(i,"s",e.lv)),Tt(s,t,n,"netted",fe(i,"s",e.lv))};xn.flood={each(s,t){let e=yn(s,t);if(e)for(let i of _e(s,e,t.x,t.y,t.r)){if(i.m.free||i.k===I.MON&&i.n===Rt.BOSS)continue;let n=It(i,e);n>1.4&&(i.x+=(e.x-i.x)/n*.035,i.y+=(e.y-i.y)/n*.035)}},tick(s,t){let e=yn(s,t);if(e)for(let i of _e(s,e,t.x,t.y,t.r))Ut(s,e,i,ie(e,Me(e,3),"d",t.lv),1,{skill:1,aoe:1}),ce(s,e,i,"slow",.7,.35)},end(s,t){let e=yn(s,t);if(!(!e||e.dead)){Ft(s,"floodend",{x:t.x,y:t.y,r:t.r});for(let i of _e(s,e,t.x,t.y,t.r))Ut(s,e,i,ie(e,Me(e,3),"d",t.lv)*1.6,1,{skill:1,aoe:1}),ce(s,e,i,"air",.8)}}};jn(5,{key:"shade",name:"Shade",title:"the Hush",role:"Assassin",kind:"Melee",weapon:"Crow-feather sickles",hard:3,bars:[9,3,4,8],base:{hp:2240,mp:420,ad:122,ar:19,mr:15,as:.92,ms:4.65,hpr:8,mpr:4,range:1.7},grow:{hp:142,mp:50,ad:10,ar:3.2,mr:2,as:2,hpr:.7,mpr:.4},wind:.3,build:["boots_cd","shears","oath","sundown","splitter","drink"],spell:6,skills:[{key:"p",name:"Hush",text:"Cuts from behind deal {m}% more. Every creep or monster you finish gives back 3% of missing HP, a hero 12% of max HP.",n:{m:30}},{key:"snuff",name:"Snuff",text:"Throw a black feather for {d} damage. It marks for 4 s; your next cut on the mark deals {b} more and gives back 45% of this cooldown.",cast:"dir",range:7,ind:["line",.4],cd:[8,-.5],mp:[45,4],wind:.16,walk:1,n:{d:[185,46],b:[105,32]},r:{d:{ad:.7},b:{ad:.45}},fire(s,t,e,i){Ui(s,t,{h:"snuff",dx:i.dx,dy:i.dy,sp:18,r:.4,left:7,lv:e,z:1})}},{key:"behind",name:"Behind You",text:"Step out of the dark behind an enemy: {d} damage and a 35% slow for 1 s.",cast:"unit",range:5.4,cd:[12,-.8],mp:[55,4],wind:.05,moves:1,n:{d:[210,50]},r:{d:{ad:.9}},fire(s,t,e,i){let n=i.tgt;if(!me(n))return;let r=Oi(n)?n.f:Ei(n.y-t.y,n.x-t.x);Ft(s,"feathers",{x:t.x,y:t.y}),yo(s,t,n.x-Di(r)*1.15,n.y-Si(r)*1.15),t.f=Ei(n.y-t.y,n.x-t.x),t.ac=0,Ut(s,t,n,ie(t,this,"d",e),0,{skill:1}),ce(s,t,n,"slow",1,.35),Ft(s,"feathers",{x:t.x,y:t.y}),Ft(s,"cut",{x:n.x,y:n.y,a:t.f})}},{key:"vanish",name:"Vanish",text:"Gone in smoke for {s} s: nobody can see you and you move 40% faster. The first cut out of hiding deals {d} plus {m}% of missing HP and silences for 1 s.",cast:"self",cd:[42,36,30],mp:[90,10],wind:.1,quiet:1,n:{s:[3.5,.5],d:[220,110],m:[12,3]},r:{d:{ad:.8}},fire(s,t,e){let i=fe(this,"s",e);Ft(s,"smoke",{x:t.x,y:t.y}),Tt(s,t,t,"inv",i),Tt(s,t,t,"ms",i,40),Tt(s,t,t,"hush",i+1.5,e)}}],basic(s,t,e,i){if(!_a(e)){let a=e.f,o=t.x-e.x,l=t.y-e.y;Di(a)*o+Si(a)*l<-.25*(ve(o,l)||1)&&(i.mul+=.3,Ft(s,"back",{x:e.x,y:e.y}))}let n=Ae(e,"snuffed");n&&n.src===t.id&&(Ni(e,"snuffed"),i.x+=ie(t,Me(t,1),"b",Math.max(1,t.sk[0])),t.cd[0]=Math.max(0,t.cd[0]-Math.round(t.cdm[0]*.45)));let r=Ae(t,"hush");if(r&&!_a(e)){let a=Me(t,3);Ni(t,"hush"),Ni(t,"ms"),i.x+=ie(t,a,"d",r.v)+(e.mhp-e.hp)*fe(a,"m",r.v)/100,ce(s,t,e,"sil",1),Ft(s,"hushcut",{x:e.x,y:e.y,a:t.f})}},kill(s,t){on(s,t,t.mhp*.12)},farm(s,t){on(s,t,(t.mhp-t.hp)*.03+8,!0)}});vi.snuff={hit(s,t,e){let i=le(s,t.src);Ut(s,i,e,ie(i,Me(i,1),"d",t.lv),0,{skill:1}),Tt(s,i,e,"snuffed",4,1),Ft(s,"snuffhit",{x:e.x,y:e.y})}};jn(6,{key:"william",name:"William",title:"the Mechanic",role:"Fighter",kind:"Melee",weapon:"Great wrench and Greg",hard:2,bars:[6,7,5,4],base:{hp:2440,mp:450,ad:119,ar:22,mr:16,as:.85,ms:4.4,hpr:9,mpr:5,range:1.9},grow:{hp:159,mp:60,ad:9,ar:3.6,mr:2.4,as:1.6,hpr:.8,mpr:.5},wind:.38,build:["boots_cd","drum","oath","leash","dawn","sundown"],spell:4,skills:[{key:"p",name:"Good Dog",text:"Greg runs with William and bites whoever he\u2019s fighting for {d} damage. Nobody can hurt Greg. He is a good dog.",n:{d:"14 + 5 a level + 22% attack"}},{key:"coil",name:"Coil Post",text:"Hammer down a sparking coil for {s} s. It zaps the nearest enemy every second for {d} damage. Two can stand at once.",cast:"point",range:4,ind:["circle",4.6],cd:[11,-.7],mp:[60,5],wind:.3,n:{d:[70,18],s:[9,.5]},r:{d:{ad:.25,ap:.3}},fire(s,t,e,i){let n=s.u.filter(r=>r.k===I.PET&&r.n==="coil"&&r.own===t.id&&!r.dead);n.length>=2&&(n[0].life=1),vo(s,t,{n:"coil",x:i.ax,y:i.ay,hp:420+90*e+t.mhp*.1,ar:30,mr:30,ms:0,range:4.6,r:.42,ad:ie(t,this,"d",e),rate:1,secs:fe(this,"s",e),lv:e,hug:1}),Ft(s,"plant",{x:i.ax,y:i.ay})}},{key:"fetch",name:"Fetch!",text:"Send Greg charging down a line. He hits everyone for {d} damage, and the first hero he reaches is pinned for {s} s.",cast:"dir",range:7.5,ind:["line",.7],cd:[12,-.7],mp:[55,5],wind:.18,walk:1,n:{d:[190,45],s:[.8,.06]},r:{d:{ad:.65}},fire(s,t,e,i){Ui(s,t,{h:"greg",dx:i.dx,dy:i.dy,sp:13,r:.7,left:7.5,lv:e,pierce:99,big:1});for(let n of s.u)n.n==="greg"&&n.own===t.id&&(n.away=Vt(.8))}},{key:"mech",name:"The Big Suit",text:"William bolts himself into his walking suit for {s} s: slams down for {d} damage and a 0.8 s stun, gains a shield of {v} + 15% max HP, and every blow hits the ground around it for 60% more.",cast:"self",cd:[55,48,41],mp:[110,10],wind:.55,solid:1,ind:["self",3.2],n:{s:[9,1.5],d:[250,120],v:[350,250]},r:{d:{ad:.8}},fire(s,t,e){let i=fe(this,"s",e);Tt(s,t,t,"mech",i),Tt(s,t,t,"rng",i,.7),Tt(s,t,t,"dr",i,.12),Bs(s,t,t,fe(this,"v",e)+t.mhp*.15,i,"mech"),Ft(s,"mechslam",{x:t.x,y:t.y,r:3.2});for(let n of _e(s,t,t.x,t.y,3.2))Ut(s,t,n,ie(t,this,"d",e),0,{skill:1,aoe:1}),ce(s,t,n,"stun",.8)}}],init(s,t){t.p.greg=0},tick(s,t){s.tick%10===0&&!s.u.some(e=>e.k===I.PET&&e.n==="greg"&&e.own===t.id&&!e.dead)&&vo(s,t,{n:"greg",x:t.x-.9,y:t.y+.6,hp:9999,ms:6.6,range:1.2,r:.36,ad:1,rate:.8,secs:99999,ghost:1,hug:1})},attack(s,t,e){if(s.ev.push({k:"hit",u:e.id,by:t.id,x:e.x,y:e.y}),Ae(t,"mech")){Ft(s,"mechhit",{x:e.x,y:e.y,r:2}),Pr(s,t,e,1.6);for(let i of _e(s,t,e.x,e.y,2))i.id!==e.id&&Pr(s,t,i,.9,1)}else Pr(s,t,e);t.p.bite=e.id,t.p.bitet=s.tick+Vt(3)}});ri.pet_coil=(s,t,e)=>{_o(s,t,_e(s,t,t.x,t.y,t.s.range).filter(i=>Te(i,t.t)&&!(i.k===I.MON&&!i.tgt)).sort((i,n)=>Oi(n)-Oi(i))[0]||t,i=>{i!==t&&(Ft(s,"zap",{x:t.x,y:t.y,x2:i.x,y2:i.y}),Ut(s,t,i,t.s.ad,1,{skill:1,proc:1}))})};ri.pet_greg=(s,t,e)=>{if(t.away>0){t.away--,t.x=e.x,t.y=e.y;return}let i=le(s,e.p.bitet>s.tick?e.p.bite:0);if(i&&me(i)&&It(i,e)<5&&Te(i,e.t)){_o(s,t,i,o=>{Ut(s,t,o,14+5*e.lv+e.s.ad*.22,0,{proc:1}),s.ev.push({k:"bite",u:o.id,x:o.x,y:o.y})});return}t.at=0;let n=e.x-Di(e.f)*1-Si(e.f)*.8,r=e.y-Si(e.f)*1+Di(e.f)*.8,a=ve(n-t.x,r-t.y);a>6?(t.x=n,t.y=r):a>.35?$n(t,n-t.x,r-t.y,Math.min(a,Math.min(t.s.ms,2.4+a*3)/_i)):t.f=e.f};vi.greg={hit(s,t,e){let i=le(s,t.src),n=Me(i,2);Ut(s,i,e,ie(i,n,"d",t.lv),0,{skill:1}),Ft(s,"bitehit",{x:e.x,y:e.y}),Oi(e)&&(ce(s,i,e,"stun",fe(n,"s",t.lv)),t.end=1,mp(s,i,t),i.p.bite=e.id,i.p.bitet=s.tick+Vt(4))},stop(s,t){let e=le(s,t.src);e&&mp(s,e,t)}};var mp=(s,t,e)=>{for(let i of s.u)i.n==="greg"&&i.own===t.id&&(i.away=0,i.x=e.x,i.y=e.y)};jn(7,{key:"mae",name:"Mae",title:"the Canopy",role:"Mage",kind:"Ranged",weapon:"Paper umbrella",hard:3,bars:[8,3,6,7],base:{hp:2200,mp:500,ad:108,ar:16,mr:16,as:.86,ms:4.5,hpr:7,mpr:6,range:4.8},grow:{hp:133,mp:85,ad:6,ar:3,mr:2.2,as:1.4,hpr:.6,mpr:.7},shot:14,wind:.32,magic:1,apb:.45,build:["boots_mp","thunder","lantern","needle","stillwater","cinder"],spell:0,skills:[{key:"p",name:"Open and Shut",text:"Each time the umbrella leaves her hand or comes back, she gains a shield of {v} for 2 s and her next petals deal {d} more and slow by 30%.",n:{v:"45 + 14 a level + 25% magic power",d:"40 + 12 a level + 35% magic power"}},{key:"wind",name:"Paper Wind",text:"Send the umbrella spinning to a spot, {d} damage to all it passes. It stays open there; use it again to send it on.",cast:"point",range:7,ind:["line",.9],cd:[6.5,-.4],mp:[55,6],wind:.16,walk:1,n:{d:[225,54]},r:{d:{ap:.7}},fire(s,t,e,i){let n=hf(s,t),r=n?n.x:t.x,a=n?n.y:t.y,o=i.ax-r,l=i.ay-a,c=ve(o,l)||1;n?n.on=0:Qc(s,t),Ui(s,t,{h:"wind",x:r,y:a,dx:o/c,dy:l/c,sp:15,r:.9,left:Math.max(.5,c),lv:e,pierce:99,big:1,tx:i.ax,ty:i.ay})}},{key:"step",name:"Canopy Step",text:"Umbrella out: glide to it in a blink, shake off slows, and burst petals for {d} damage. Umbrella in hand: a short glide.",cast:"dir",range:4.2,ind:["line",.5],cd:[12,-.8],mp:[60,5],wind:0,moves:1,n:{d:[210,45]},r:{d:{ap:.55}},fire(s,t,e,i){let n=hf(s,t);if(n&&It(n,t)<13){Ft(s,"petals",{x:t.x,y:t.y,r:1}),yo(s,t,n.x,n.y),n.on=0,Qc(s,t),Ni(t,"slow"),Ft(s,"petals",{x:t.x,y:t.y,r:2.4});for(let r of _e(s,t,t.x,t.y,2.4))Ut(s,t,r,ie(t,this,"d",e),1,{skill:1,aoe:1}),ce(s,t,r,"slow",1.2,.35)}else xa(s,t,i.dx,i.dy,4.2,14,{h:"glide",lv:e,over:1});t.cast=null}},{key:"fall",name:"Lantern Fall",text:"Over the umbrella (or over Mae) paper lanterns come down for 1.8 s: {d} damage each time one lands, pulling everyone in. The last one stuns for {s} s.",cast:"self",cd:[40,35,30],mp:[120,15],wind:.3,ind:["self",3.6],n:{d:[140,62],s:[.9,.15]},r:{d:{ap:.38}},fire(s,t,e){let n=hf(s,t)||t;Qi(s,t,{h:"fall",x:n.x,y:n.y,r:3.6,secs:1.8,every:.36,lv:e})}}],basic(s,t,e,i){Ae(t,"openshut")&&(Ni(t,"openshut"),i.x=40+12*t.lv+.35*t.s.ap,i.xt=1,ce(s,t,e,"slow",1.2,.3),Ft(s,"petals",{x:e.x,y:e.y,r:.8}))}});var hf=(s,t)=>s.zn.find(e=>e.h==="brolly"&&e.src===t.id&&e.on),Qc=(s,t)=>{Bs(s,t,t,45+14*t.lv+.25*t.s.ap,2,"mae"),Tt(s,t,t,"openshut",5),Tt(s,t,t,"ms",1.2,16)};vi.wind={hit(s,t,e){let i=le(s,t.src);Ut(s,i,e,ie(i,Me(i,1),"d",t.lv),1,{skill:1,aoe:1}),Ft(s,"windhit",{x:e.x,y:e.y})},stop(s,t){let e=le(s,t.src);e&&!e.dead&&Qi(s,e,{h:"brolly",x:t.x,y:t.y,r:1.1,secs:7,lv:t.lv})}};xn.brolly={each(s,t){let e=yn(s,t);!e||e.dead?t.on=0:t.age>12&&It(t,e)<.8&&(t.on=0,Qc(s,e),e.cd[0]=Math.max(0,e.cd[0]-Vt(1.5)),Ft(s,"catch",{x:e.x,y:e.y}))},end(s,t){let e=yn(s,t);Ft(s,"fold",{x:t.x,y:t.y}),e&&!e.dead&&Qc(s,e)}};ri.glide=()=>{};xn.fall={each(s,t){let e=yn(s,t);if(e)for(let i of _e(s,e,t.x,t.y,t.r)){if(i.m.free||i.k===I.MON&&i.n===Rt.BOSS)continue;let n=It(i,t);n>.7&&(i.x+=(t.x-i.x)/n*.03,i.y+=(t.y-i.y)/n*.03)}},tick(s,t){let e=yn(s,t);if(e){t.n++,Ft(s,"lampfall",{x:t.x,y:t.y,r:t.r,n:t.n});for(let i of _e(s,e,t.x,t.y,t.r))Ut(s,e,i,ie(e,Me(e,3),"d",t.lv),1,{skill:1,aoe:1}),t.n>=5?ce(s,e,i,"stun",fe(Me(e,3),"s",t.lv)):ce(s,e,i,"slow",.5,.25)}}};jn(8,{key:"kalpe",name:"Kalpe",title:"the Ninja",role:"Assassin",kind:"Melee",weapon:"Katana",hard:3,bars:[9,4,4,9],base:{hp:2270,mp:410,ad:123,ar:20,mr:15,as:.93,ms:4.7,hpr:8,mpr:4.5,range:1.8},grow:{hp:144,mp:45,ad:10,ar:3.3,mr:2,as:2.2,hpr:.7,mpr:.4},wind:.28,build:["boots_cd","drum","sundown","shears","splitter","drink"],spell:6,skills:[{key:"p",name:"One Breath",text:"Every third cut is drawn from the sheath: {m}% more damage, and it heals him for 2% of max HP. After a skill the next cut reaches 2.4 steps further.",n:{m:40}},{key:"star",name:"Three Stars",text:"Throw three great shuriken in a fan. Each deals {d} damage on the way out and half on the way back, and slows by 25%.",cast:"dir",range:6.5,ind:["cone",.42],cd:[8.5,-.5],mp:[50,4],wind:.14,walk:1,n:{d:[115,28]},r:{d:{ad:.42}},fire(s,t,e,i){let n=Ei(i.dy,i.dx);for(let r=-1;r<=1;r++)Ui(s,t,{h:"star",dx:Di(n+r*.3),dy:Si(n+r*.3),sp:16,r:.42,left:6.5,lv:e,pierce:99,z:1,n:r})}},{key:"log",name:"Smoke Step",text:"Dash away and leave a log in the smoke. Within {s} s, use it again to swap back. Both ends burst for {d} damage.",cast:"dir",range:4.6,ind:["line",.5],cd:[13,-1],mp:[55,4],wind:0,moves:1,hold:1,rcfree:1,n:{d:[120,32],s:[4,.2]},r:{d:{ad:.45}},fire(s,t,e,i){t.rx[1]=t.x,t.ry[1]=t.y,t.rc[1]=Vt(fe(this,"s",e)),df(s,t,e),Qi(s,t,{h:"log",x:t.x,y:t.y,r:.5,secs:fe(this,"s",e),lv:e,f:t.f}),xa(s,t,i.dx,i.dy,4.6,18,{h:"smoke",lv:e,over:1}),t.cast=null},re(s,t,e){if(t.m.root)return!1;let i=t.rx[1],n=t.ry[1];for(let r of s.zn)r.h==="log"&&r.src===t.id&&(r.on=0);return t.rc[1]=0,t.cd[1]=t.cdm[1]=Math.round(Vt(13-(e-1))*(1-t.s.cdr/100)),df(s,t,e),yo(s,t,i,n),df(s,t,e),Tt(s,t,t,"reach",4,1),!0}},{key:"hawk",name:"Falling Hawk",text:"Leap out of sight, then fall on a spot blade first: {d} damage plus {m}% of missing HP. If a hero falls to it, it\u2019s ready again in 4 s.",cast:"point",range:7,ind:["circle",2.4],cd:[40,34,28],mp:[90,10],wind:.12,tail:.1,solid:1,moves:1,n:{d:[290,130],m:[12,3]},r:{d:{ad:.95}},fire(s,t,e,i){Tt(s,t,t,"ut",.75),Qi(s,t,{h:"mark",x:i.ax,y:i.ay,r:2.4,secs:.7,lv:e}),Ft(s,"leap",{x:t.x,y:t.y}),xa(s,t,i.dx,i.dy,Math.max(.3,i.l),Math.max(.3,i.l)/.7,{h:"hawk",lv:e,over:1,solid:1,hop:7}),t.cast=null}}],used(s,t,e){Tt(s,t,t,"reach",4,1),e===2&&(t.p.hawk=0)},tick(s,t){let e=Ae(t,"reach");e&&!Ae(t,"rng")&&Tt(s,t,t,"rng",e.t/_i,2.4)},attack(s,t,e){if(Ae(t,"reach")){Ni(t,"reach"),Ni(t,"rng");let i=It(t,e);if(i>1.7+e.r){let n=t.f;Ft(s,"lunge",{x:t.x,y:t.y,a:n}),t.x+=Di(n)*(i-1.1-e.r*.6),t.y+=Si(n)*(i-1.1-e.r*.6)}}s.ev.push({k:"hit",u:e.id,by:t.id,x:e.x,y:e.y}),Pr(s,t,e)},basic(s,t,e,i){t.p.n=(t.p.n||0)+1,t.p.n>=3&&(t.p.n=0,i.mul+=.4,on(s,t,t.mhp*.02),Ft(s,"iai",{x:e.x,y:e.y,a:t.f}))}});var df=(s,t,e)=>{Ft(s,"smoke",{x:t.x,y:t.y});for(let i of _e(s,t,t.x,t.y,1.9))Ut(s,t,i,ie(t,Me(t,2),"d",e),0,{skill:1,aoe:1})};xn.log={tick(){}};ri.smoke=()=>{};vi.star={hit(s,t,e){let i=le(s,t.src);Ut(s,i,e,ie(i,Me(i,1),"d",t.lv)*(t.keep?.5:1),0,{skill:1,aoe:1}),ce(s,i,e,"slow",1,.25),Ft(s,"starhit",{x:e.x,y:e.y})},steer(s,t){if(!t.keep&&t.left<.7&&(t.keep=1,t.left=14,t.hits=[],t.sp=15),t.keep){let e=le(s,t.src);if(!e||e.dead){t.left=0;return}let i=It(e,t);i<.8&&(t.left=0),t.dx=(e.x-t.x)/(i||1),t.dy=(e.y-t.y)/(i||1)}}};ri.hawk=()=>{};ri.hawkEnd=(s,t,e)=>{Ni(t,"ut");let i=Me(t,3);Ft(s,"hawkhit",{x:t.x,y:t.y,r:2.4});let n=0;for(let r of _e(s,t,t.x,t.y,2.4))Ut(s,t,r,ie(t,i,"d",e.lv)+(Oi(r)?(r.mhp-r.hp)*fe(i,"m",e.lv)/100:0),0,{skill:1,aoe:1}),Oi(r)&&r.dead&&(n=1),ce(s,t,r,"slow",1,.4);n&&(t.cd[2]=Math.min(t.cd[2],Vt(4)))};jn(9,{key:"calli",name:"Calli",title:"the Dusk",role:"Mage",kind:"Ranged",weapon:"Great ink brush",hard:2,bars:[9,2,6,5],base:{hp:2140,mp:520,ad:106,ar:15,mr:16,as:.84,ms:4.35,hpr:6,mpr:6.5,range:5.3},grow:{hp:129,mp:90,ad:5.6,ar:2.9,mr:2.2,as:1.2,hpr:.6,mpr:.8},shot:13,wind:.34,magic:1,apb:.45,build:["boots_mp","thunder","cinder","needle","lantern","ladle"],spell:0,skills:[{key:"p",name:"Wet Ink",text:"Skills and basic hits leave ink, up to 3 deep. At 3 it bursts for {d} damage and blinds for 1 s: a blinded hero sees only what\u2019s next to them.",n:{d:"60 + 14 a level + 28% magic power"}},{key:"stroke",name:"Brush Stroke",text:"One long stroke of ink for {d} damage. The wet line stays 2.5 s and slows whoever crosses it by 35%.",cast:"dir",range:7.5,ind:["line",.9],cd:[7,-.4],mp:[60,7],wind:.3,n:{d:[240,56]},r:{d:{ap:.72}},fire(s,t,e,i){let n=t.x+i.dx*7.5,r=t.y+i.dy*7.5;Qi(s,t,{h:"stroke",x:t.x+i.dx*.6,y:t.y+i.dy*.6,x2:n,y2:r,r:.9,secs:2.5,every:.2,lv:e});for(let a of go(s,t,t.x,t.y,n,r,.9))Ut(s,t,a,ie(t,this,"d",e),1,{skill:1,aoe:1}),th(s,t,a);Ft(s,"stroke",{x:t.x,y:t.y,x2:n,y2:r})}},{key:"blot",name:"Ink Blot",text:"Throw the ink pot. Half a second later it bursts for {d} damage and holds everyone in it for {s} s.",cast:"point",range:7,ind:["circle",2],cd:[11,-.6],mp:[75,7],wind:.22,n:{d:[190,45],s:[.85,.06]},r:{d:{ap:.55}},fire(s,t,e,i){Ft(s,"toss",{x:t.x,y:t.y,x2:i.ax,y2:i.ay,T:15,w:"pot"}),Qi(s,t,{h:"mark",x:i.ax,y:i.ay,r:2,secs:.5,lv:e}),xo(s,t,.5,"blot",{x:i.ax,y:i.ay,lv:e})}},{key:"tide",name:"Ink Tide",text:"A black wave rolls out for {d} damage, slows by 60% and blinds for 2 s. If it catches a hero, Calli turns to shadow for 3 s: unseen and 45% faster.",cast:"dir",range:14,ind:["line",2.6],cd:[44,38,32],mp:[130,15],wind:.45,n:{d:[360,160]},r:{d:{ap:.95}},fire(s,t,e,i){Ui(s,t,{h:"tide",x:t.x-i.dx,y:t.y-i.dy,dx:i.dx,dy:i.dy,sp:11,r:2.6,left:15,lv:e,pierce:99,big:1})}}],basic(s,t,e){_a(e)||th(s,t,e)}});function th(s,t,e){if(!Kn(e))return;let i=Ae(e,"ink"),n=(i?i.v:0)+1;n>=3?(Ni(e,"ink"),Ft(s,"inkburst",{x:e.x,y:e.y}),Ut(s,t,e,60+14*t.lv+.28*t.s.ap,1,{skill:1,proc:1}),ce(s,t,e,"blind",1)):Tt(s,t,e,"ink",5,n)}xn.stroke={tick(s,t){let e=yn(s,t);if(e)for(let i of go(s,e,t.x,t.y,t.x2,t.y2,t.r))ce(s,e,i,"slow",.4,.35)}};ri.blot=(s,t,e)=>{let i=Me(t,2);Ft(s,"blothit",{x:e.x,y:e.y,r:2});for(let n of _e(s,t,e.x,e.y,2))Ut(s,t,n,ie(t,i,"d",e.lv),1,{skill:1,aoe:1}),ce(s,t,n,"root",fe(i,"s",e.lv)),th(s,t,n)};vi.tide={hit(s,t,e){let i=le(s,t.src);Ut(s,i,e,ie(i,Me(i,3),"d",t.lv),1,{skill:1,aoe:1}),ce(s,i,e,"slow",2,.6),ce(s,i,e,"blind",2),th(s,i,e),Ft(s,"tidehit",{x:e.x,y:e.y}),Oi(e)&&!i.dead&&(Tt(s,i,i,"inv",3),Tt(s,i,i,"ms",3,45),Tt(s,i,i,"shadow",3))}};jn(10,{key:"henry",name:"King Henry",title:"the Cataract",role:"Fighter",kind:"Melee",weapon:"The Keep, a war maul",hard:1,bars:[7,8,6,3],base:{hp:2560,mp:420,ad:122,ar:24,mr:17,as:.76,ms:4.35,hpr:11,mpr:4,range:2.1},grow:{hp:176,mp:50,ad:9.4,ar:3.9,mr:2.6,as:1.3,hpr:1,mpr:.4},wind:.44,build:["boots_ar","drum","gravel","leash","dawn","sundown"],spell:4,skills:[{key:"p",name:"High Water",text:"Every blow and every hit he takes fills the keep. When it\u2019s full, his next blow breaks the dam: {d} damage to all around it and he heals 6% of max HP.",n:{d:"70 + 14 a level + 60% attack + 3% of their max HP"}},{key:"gate",name:"Floodgate",text:"Bring the maul down and send a surge ahead for {d} damage. It slows by 40% for {s} s.",cast:"dir",range:6.5,ind:["line",1.2],cd:[8.5,-.5],mp:[55,5],wind:.36,n:{d:[210,50],s:[1.3,.1]},r:{d:{ad:.8}},fire(s,t,e,i){Ui(s,t,{h:"surge",dx:i.dx,dy:i.dy,sp:13,r:1.2,left:6.5,lv:e,pierce:99,big:1}),Ft(s,"maul",{x:t.x+i.dx*1.3,y:t.y+i.dy*1.3})}},{key:"moat",name:"Royal Moat",text:"A ring of water stands round him for {s} s: he takes 25% less, gains a shield of {v}, and it cuts whoever stays near for {d} damage a second.",cast:"self",cd:[14,-.8],mp:[65,5],wind:.05,walk:1,ind:["self",2.6],n:{s:[3,.15],v:[220,70],d:[70,20]},r:{v:{hp:.05},d:{ad:.3}},fire(s,t,e){let i=fe(this,"s",e);Bs(s,t,t,ie(t,this,"v",e),i,"moat"),Tt(s,t,t,"dr",i,.25),Tt(s,t,t,"moat",i),Qi(s,t,{h:"moat",x:t.x,y:t.y,r:2.6,secs:i,every:.5,lv:e,fol:1})}},{key:"fall",name:"The Cataract",text:"He lifts the keep and the great fall comes down on a spot: {d} damage and a stun of {s} s. The pool stays 4 s and heals him {h}% of max HP a second while he stands in it.",cast:"point",range:7,ind:["circle",3.2],cd:[46,40,34],mp:[110,10],wind:.5,n:{d:[380,160],s:[.9,.2],h:[3,1]},r:{d:{ad:1}},fire(s,t,e,i){Qi(s,t,{h:"mark",x:i.ax,y:i.ay,r:3.2,secs:.6,lv:e}),Ft(s,"fallstart",{x:i.ax,y:i.ay,r:3.2,T:Vt(.6)}),xo(s,t,.6,"cataract",{x:i.ax,y:i.ay,lv:e})}}],taken(s,t,e,i){return e&&e.k===I.HERO&&(t.p.w=Math.min(100,(t.p.w||0)+Math.min(14,i/t.mhp*220))),null},basic(s,t,e,i,n){if(!n)if((t.p.w||0)>=100){t.p.w=0,Ft(s,"dam",{x:e.x,y:e.y,r:2.6});let r=70+14*t.lv+t.s.ad*.6;for(let a of _e(s,t,e.x,e.y,2.6,{build:1}))Ut(s,t,a,r+(a.k===I.HERO?a.mhp*.03:0),0,{skill:1,proc:1});on(s,t,t.mhp*.06)}else t.p.w=Math.min(100,(t.p.w||0)+(Oi(e)?24:17))}});vi.surge={hit(s,t,e){let i=le(s,t.src),n=Me(i,1);Ut(s,i,e,ie(i,n,"d",t.lv),0,{skill:1,aoe:1}),ce(s,i,e,"slow",fe(n,"s",t.lv),.4)}};xn.moat={tick(s,t){let e=yn(s,t);if(e)for(let i of _e(s,e,e.x,e.y,2.6))Ut(s,e,i,ie(e,Me(e,2),"d",t.lv)*.5,0,{skill:1,aoe:1,proc:1})}};ri.cataract=(s,t,e)=>{let i=Me(t,3);Ft(s,"cataract",{x:e.x,y:e.y,r:3.2});for(let n of _e(s,t,e.x,e.y,3.2))Ut(s,t,n,ie(t,i,"d",e.lv),0,{skill:1,aoe:1}),ce(s,t,n,"stun",fe(i,"s",e.lv));Qi(s,t,{h:"pool",x:e.x,y:e.y,r:3.2,secs:4,every:.5,lv:e.lv})};xn.pool={tick(s,t){let e=yn(s,t);if(e){!e.dead&&It(e,t)<t.r&&on(s,e,e.mhp*fe(Me(e,3),"h",t.lv)/200);for(let i of _e(s,e,t.x,t.y,t.r))ce(s,e,i,"slow",.6,.25)}}};var bs=[0,1,2,3,4,5,6,7,8,9,10];var Lr=[{name:"Easy",line:"Slow hands. Good for learning a hero.",lag:24,aim:1.6,skill:.3,last:.35,dodge:0,brave:.72,jungle:0,combo:.3},{name:"Normal",line:"Plays the lane and picks its fights.",lag:13,aim:.8,skill:.62,last:.68,dodge:.2,brave:.95,jungle:.6,combo:.7},{name:"Hard",line:"Farms well, trades well, comes for you when you\u2019re low.",lag:7,aim:.35,skill:.9,last:.92,dodge:.55,brave:1.05,jungle:1,combo:1},{name:"Legend",line:"Quick, patient and rude about your mistakes.",lag:3,aim:.12,skill:1,last:1,dodge:.85,brave:1.12,jungle:1,combo:1}],s_={onyx:[{w:"poke"},{w:"buff",d:7.5,out:1},{w:"kill",hp:.55,d:15,min:3}],ken:[{w:"hold"},{w:"poke"},{w:"kill",hp:.7,d:7,held:1}],emman:[{w:"feet"},{w:"in",d:5.2,out:1},{w:"self",d:7,hp:.8}],bourbon:[{w:"hold"},{w:"feet",out:1},{w:"self",d:3,hp:.85}],harry:[{w:"hold",min:2.4},{w:"poke"},{w:"self",d:3.2,hp:.85}],shade:[{w:"poke"},{w:"in",d:5.2},{w:"buff",d:6,hp:.65,out:1}],william:[{w:"feet"},{w:"hold"},{w:"self",d:2.6,hp:.85}],mae:[{w:"poke"},{w:"canopy",out:1},{w:"canopyult",hp:.8}],kalpe:[{w:"poke"},{w:"in",d:6,out:1},{w:"kill",hp:.62,d:7}],calli:[{w:"poke"},{w:"hold"},{w:"kill",hp:.72,d:9}],henry:[{w:"poke"},{w:"self",d:2.6},{w:"kill",hp:.75,d:7}]};var hr=s=>s.k===I.TOWER||s.k===I.CORE;function So(s,t=1){let e=t*7919+13;return{L:Lr[s],lv:s,r:()=>(e=Math.imul(e,1103515245)+12345&2147483647)/2147483647,think:0,mode:"lane",path:null,pt:0,px:0,py:0,seenAt:-999,sx:0,sy:0,fhp:1,wait:0,side:1,sidet:0,camp:-1,last:null,talk:0,goal:[0,0],cmd:null,tilt:0}}function gp(s,t,e,i){let n=Lt[t.h],r=t.s,a=n.magic?Math.max(0,e.s.mr-r.mpen)*(1-r.ampen/100):Math.max(0,e.s.ar-r.pen)*(1-r.apen/100),l=(r.ad+(n.apb||0)*r.ap)*(1+r.cc/100*(r.cd/100))*(120/(120+a))*rf(t)*i*(n.base.range>3?.8:.72);for(let c=0;c<3;c++){if(!t.sk[c]||t.cd[c]>Vt(i*.4)||t.mp<40)continue;let h=Je(t,c);(h.n||{}).d&&(l+=ie(t,h,"d",t.sk[c])*(c===2?1.25:.8)*(120/(120+a)))}return Ae(t,"ember")&&(l*=1.1),l}var eh=s=>s.hp+(s.m?s.m.sh:0);function vp(s,t,e){let i={m:-1,a:0,t:0,x:null},n=e.L;if(s.tick%9===t.t*4){let o=Lt[t.h];for(let c of o.order||[2,0,1])if(Nn(t,c)&&(c===2||t.sk[c]<=t.sk[1-c]+(c===(o.main??0)?2:0)||!Nn(t,1-c)))return{...i,...e.last,x:[12,c]};let l=r_(s,t,e);if(l)return{...i,...e.last,x:l}}if(t.dead)return e.path=null,e.mode="lane",e.last=null,i;let r=Xc(s,t);me(r)&&Te(r,t.t)&&(e.seenAt=s.tick,e.sx=r.x,e.sy=r.y),s.tick>=e.think&&(e.think=s.tick+Math.max(2,Math.round(n.lag*(.6+e.r()*.8))),a_(s,t,e,r));let a=f_(s,t,e,r,i);return e.last={m:a.m,a:a.a,t:a.t},a}function r_(s,t,e){let i=Lt[t.h];for(let n of i.build){let r=ai[n];if(t.inv.includes(r.n))continue;if(!zs(t,r))return[10,r.n];let a=[],o=t.inv.slice(),l=h=>{for(let f of h.from){let d=o.indexOf(ai[f].n);d>=0?o[d]=0:(a.push(ai[f]),l(ai[f]))}};l(r),a.sort((h,f)=>f.cost-h.cost);let c=t.inv.filter(h=>!h).length;for(let h of a)if(!zs(t,h)&&(c>1||h.from.length))return[10,h.n];if(!(r.boot&&t.gold<r.cost&&s.tick<Vt(60)))return null}return null}function cn(s,t,e,i){for(let n of s.u){if(!hr(n)||n.t===t.t||n.dead)continue;let r=(n.k===I.CORE?7.4:7)+t.r+.5;if(ve(n.x-e,n.y-i)>r)continue;let a=0;for(let o of s.u)o.t===t.t&&!o.dead&&(o.k===I.CREEP||o.k===I.PET&&!o.ghost)&&It(o,n)<7.2&&(a+=o.hp/o.mhp>.25?1:.4);if(a<1.6||n.tgt===t.id)return n}return null}function a_(s,t,e,i){let n=e.L,r=t.t?-1:1,a=t.hp/t.mhp,o=me(i)&&Te(i,t.t),l=ve(t.x-(t.t?Ai:-Ai),t.y)<5.4,c=o?It(t,i):99;if(e.side=e.r()<.5?1:-1,l&&(a<.94||t.mp<t.mmp*.8))return void(e.mode="heal");let h=1;if(i.dead)h=9;else{let x=gp(s,t,i,4),m=gp(s,i,t,4),g=0,v=0;for(let y of s.u)y.k!==I.CREEP||y.dead||(y.t===t.t&&o&&It(y,i)<5&&g++,y.t!==t.t&&y.t<2&&It(y,t)<5&&v++);let b=eh(i)/(x+g*45+1),_=eh(t)/(m+v*45+1);if(h=_/b*n.brave*(e.tilt?1.1:1),e.kill=b,e.die=_,cn(s,t,i.x,i.y)){let S=(235+Fs(s)*11)*2.4;h*=eh(t)-S>m*.7&&b<.62?.95:.35}s.u.find(y=>hr(y)&&y.t===t.t&&!y.dead&&It(y,t)<6.5&&It(y,i)<7)&&(h*=1.35)}e.edge=h;let f=a<.24||a<.36&&h<.9;if(e.mode==="flee"&&a<.6&&!(h>1.7&&o))return;if(f&&!(o&&c<7&&e.kill<.45&&h>1.05))return void(e.mode="flee");if(o&&c<9.5&&h>1.06&&(a>.35||h>1.6))return void(e.mode="fight");if(o&&c<6.5&&h<.62)return void(e.mode="back");if(t.mp<t.mmp*.1&&a<.5&&!o)return void(e.mode="flee");let d=_p(s,t),p=ji(s.map);if(n.jungle&&t.lv>=2&&a>.5&&e.r()<n.jungle){let u=i.dead>Vt(6)||d.front*r>4||!d.theirs&&d.front*r>-14,x=-1,m=99;if(s.camp.forEach((g,v)=>{if(!g.up||g.k===Rt.BOSS&&!(t.lv>=7&&a>.7&&(i.dead>Vt(9)||t.lv>=i.lv+2&&s.tick-e.seenAt>Vt(6)))||!(g.x*r<-1)&&g.k!==Rt.BOSS&&g.k!==Rt.LURK&&!(h>1.4))return;let _=ve(g.x-t.x,g.y-t.y)-(g.k===Rt.TIDE||g.k===Rt.EMBER?7:0)-(g.k===Rt.BOSS?14:0);_<m&&(m=_,x=v)}),x>=0&&u&&(m<17||i.dead)&&d.push<2)return e.camp=x,void(e.mode="jungle");if(e.mode==="jungle"&&x===e.camp&&x>=0&&d.push<3)return}e.mode="lane"}function _p(s,t){let e=t.t?-1:1,i=null,n=0,r=0,a=null;for(let l of s.u)l.k!==I.CREEP||l.dead||(l.t===t.t?(n++,(i===null||l.x*e>i*e)&&(i=l.x)):(r++,(a===null||l.x*e<a*e)&&(a=l.x)));let o=0;for(let l of s.u)l.k===I.CREEP&&!l.dead&&l.t===1-t.t&&l.x*e<-10&&o++;return{front:i??-e*26,ours:n,theirs:r,near:a,push:o}}function vn(s,t,e,i,n,r,a=.6){let o=ji(s.map),l=ve(n-t.x,r-t.y);if(l<a)return i;let c=n,h=r,f=l<9;if(f)for(let u=.6;u<l;u+=.6)Dn(o,t.x+(n-t.x)*u/l,t.y+(r-t.y)*u/l)<.5&&(f=!1);if(!f){for((!e.path||s.tick>e.pt||ve(e.px-n,e.py-r)>2.5)&&(e.path=Gc(o,t.x,t.y,n,r),e.pt=s.tick+45,e.px=n,e.py=r);e.path.length>1&&ve(e.path[0][0]-t.x,e.path[0][1]-t.y)<1;)e.path.shift();[c,h]=e.path[0]}let d=c-t.x,p=h-t.y;for(let u of s.u){if(!hr(u)||u.dead)continue;let x=u.x-t.x,m=u.y-t.y,g=ve(x,m);if(g<u.r+1.6&&x*d+m*p>0){let v=x*p-m*d>0?1:-1;d=-m*v/g,p=x*v/g}}return i.m=Zn(d,p),i}var xp=(s,t,e,i)=>{let n=t.t?Ai:-Ai;return vn(s,t,e,i,n,0)};function o_(s,t,e,i,n){let r=e.L,a=It(s,t),o=(i?a/i:0)+n,l=t.mv&&!t.m.stun&&!t.m.root?sf(t):0,c=(e.r()-.5)*2*r.aim,h=(e.r()-.5)*2*r.aim,f=r.aim>1?.35:.85;return[t.x+Math.cos(t.f)*l*o*f+c,t.y+Math.sin(t.f)*l*o*f+h]}var l_={rico:19,long:34,net:14,slide:12,lash:12,reel:17,snuff:18,fetch:13,wind:15,star:16,tide:11,gate:13};function c_(s,t,e,i,n,r){if(s.tick<e.wait||t.cast||t.dash)return null;let a=Lt[t.h],o=s_[a.key]||[],l=e.L,c=i.hp/i.mhp,h=t.hp/t.mhp,f=r==="fight",d=r==="flee"||r==="back",p=t.t?-1:1,u=i.m.stun||i.m.root||i.m.slow>.3,x=f?[2,1,0]:[0,1,2];for(let m of x){let g=o[m],v=Je(t,m);if(!g||Jn(s,t,m))continue;if(t.rc[m]>0){if(a.key==="kalpe"&&(h<.35||d||f&&t.rc[m]<14&&It({x:t.rx[m],y:t.ry[m]},i)<2.4))return[m+1,t.x,t.y,0];let S=g.re;if(S&&S(s,t,i,n,f,d))return[m+1,i.x,i.y,i.id];continue}let b=v.range||g.d||3;if(g.out&&d&&n<6.5){if(g.w==="canopy"){let R=s.zn.find(A=>A.h==="brolly"&&A.src===t.id);if(R&&It(R,i)<n+.5)continue;return[m+1,t.x-p*4,t.y,0]}if(g.w==="feet"){let R=Math.max(.1,n);return[m+1,t.x+(i.x-t.x)/R*Math.min(2.2,n*.6),t.y+(i.y-t.y)/R*Math.min(2.2,n*.6),i.id]}if(v.cast==="self")return[m+1,t.x,t.y,0];let S=t.x-p*4;return[m+1,S,t.y*.7,0]}if(d&&g.w!=="hold"&&g.w!=="poke")continue;if(e.r()>l.skill){e.wait=s.tick+6;continue}if(g.hp&&c>g.hp&&!(f&&e.edge>2.2)||g.held&&!u&&c>.4||g.min&&n<g.min||!f&&!d&&t.mp<t.mmp*.38)continue;let[_,M]=o_(t,i,e,l_[v.key]||0,v.wind||.1),w=ve(_-t.x,M-t.y),y=!1;switch(g.w){case"poke":case"hold":y=w<b+(v.cast==="point"?1:-.1);break;case"feet":y=(f||d)&&w<b+.8;break;case"in":y=f&&n>1.7&&n<g.d;break;case"self":y=f&&n<g.d;break;case"buff":y=f&&n<g.d;break;case"kill":y=(f||c<.3)&&w<g.d+.5&&!(g.min&&n<g.min);break;case"canopy":{let S=s.zn.find(R=>R.h==="brolly"&&R.src===t.id);y=f&&S&&It(S,i)<2.6&&(c<.6||n>5.5);break}case"canopyult":{let S=s.zn.find(R=>R.h==="brolly"&&R.src===t.id)||t;y=It(S,i)<2.9;break}default:y=g.ok?g.ok(s,t,i,n,f,d):!1}if(y&&!(cn(s,t,_,M)&&v.moves&&!(c<.25))&&!((v.key==="net"||v.key==="reel"||v.key==="snuff"||v.key==="rico")&&h_(s,t,_,M,v.key==="net"?.6:.45,n)))return e.wait=s.tick+Math.round((v.wind||.1)*_i)+3+Math.round((1-l.combo)*30),[m+1,_,M,i.id]}return null}function h_(s,t,e,i,n,r){let a=ve(e-t.x,i-t.y)||1,o=(e-t.x)/a,l=(i-t.y)/a;for(let c of s.u){if(c.t===t.t||c.k===I.HERO||hr(c)||!me(c))continue;let h=(c.x-t.x)*o+(c.y-t.y)*l;if(!(h<0||h>r-.4)&&Math.abs((c.x-t.x)*l-(c.y-t.y)*o)<n+c.r)return!0}return!1}function d_(s,t,e,i,n){let r=bi[t.sp].key;if(e.lv<1&&e.r()<.97)return null;if(vs(t)&&!Jn(s,t,4)&&t.hp<t.mhp*.28&&n<6)return[5,t.x,t.y,0];if(Jn(s,t,3))return null;let a=t.hp/t.mhp,o=t.t?-1:1;switch(r){case"skip":return e.mode==="flee"&&n<4.5?[4,t.x-o*4,t.y*.6,0]:e.mode==="fight"&&e.kill<.3&&n>kr(t)+1&&n<kr(t)+4&&!cn(s,t,i.x,i.y)?[4,i.x,i.y,0]:null;case"gust":return(e.mode==="flee"||e.mode==="fight"&&e.kill<.5)&&n<7?[4,t.x,t.y,0]:null;case"mend":return a<.38&&n<9?[4,t.x,t.y,0]:null;case"shake":return(t.m.stun||t.m.root)&&n<6&&a<.7?[4,t.x,t.y,0]:null;case"ward":return a<.42&&n<6.5?[4,t.x,t.y,0]:null;case"spite":return a<.6&&n<3&&e.mode==="fight"?[4,t.x,t.y,0]:null;case"reap":return n<5&&eh(i)<120+25*t.lv+(i.mhp-i.hp)*.13?[4,i.x,i.y,i.id]:null;case"cull":{let l=s.u.find(c=>(c.k===I.MON||c.k===I.CREEP&&c.n>=2)&&c.t!==t.t&&me(c)&&It(c,t)<4&&c.hp<520+80*t.lv&&c.hp>400);return l?[4,l.x,l.y,l.id]:null}}return null}function yp(s,t,e,i,n){if(t.cast||s.tick<e.wait||e.r()>e.L.skill*.5||t.mp<t.mmp*(i.k===I.MON?.35:.55))return null;for(let r of[0,1]){let a=Je(t,r);if(!(Jn(s,t,r)||t.rc[r]>0||!a.n.d||a.moves&&a.key!=="behind"||a.cast==="self")&&!(i.k!==I.MON&&n<3)&&!(It(i,t)>(a.range||3)-.3))return e.wait=s.tick+20,[r+1,i.x,i.y,i.id]}return null}function wo(s,t,e,i){if(!e.L.dodge||i.m<0&&t.at)return!1;for(let n of s.pr){if(n.t===t.t||n.tg||n.dl>12)continue;let r=t.x-n.x,a=t.y-n.y,o=r*n.dx+a*n.dy;if(o<0||o>Math.min(9,n.left))continue;let l=r*n.dy-a*n.dx;if(Math.abs(l)>n.r+t.r+.25||(e.dp!==n.id&&(e.dp=n.id,e.dy=e.r()<e.L.dodge),!e.dy))continue;let c=l>=0?1:-1;return i.m=Zn(n.dy*c,-n.dx*c),i.a=0,!0}for(let n of s.zn){if(n.t===t.t||n.h!=="mark"&&n.h!=="last"&&n.h!=="fall"||It(n,t)>n.r+t.r||(e.dz!==n.id&&(e.dz=n.id,e.dy=e.r()<e.L.dodge),!e.dy))continue;let r=It(n,t)||.1;return i.m=Zn((t.x-n.x)/r,(t.y-n.y)/r),i.a=0,!0}return!1}function f_(s,t,e,i,n){let r=t.t?-1:1,a=me(i)&&Te(i,t.t),o=a?It(t,i):99,l=kr(t),c=l<3;if(a&&o<10){let _=d_(s,t,e,i,o)||(e.mode!=="heal"?c_(s,t,e,i,o,e.mode):null);_&&(n.x=_)}switch(e.mode){case"heal":return t.hp>t.mhp*.95&&t.mp>t.mmp*.85&&(e.mode="lane"),vn(s,t,e,n,t.t?Ai:-Ai,0,1.5);case"flee":{let _=t.x*r<-29||s.tick-e.seenAt>Vt(3)&&!(a&&o<12),M=s.u.some(w=>w.t!==t.t&&w.t<2&&!w.dead&&!hr(w)&&It(w,t)<8);if(_&&!M&&!cn(s,t,t.x,t.y)){if(t.rec)return n;if(t.ld>Vt(1.2))return n.x||(n.x=[13]),n}return xp(s,t,e,n),t.rec||wo(s,t,e,n),n}case"back":return vn(s,t,e,n,t.x-r*5,t.y*.85),o<l+i.r&&t.ac<=0&&!c&&e.r()<.4&&(n.a=1),wo(s,t,e,n),n;case"fight":{if(!a){if(s.tick-e.seenAt<Vt(2.5)&&!cn(s,t,e.sx,e.sy))return vn(s,t,e,n,e.sx,e.sy);e.mode="lane";break}return cn(s,t,i.x,i.y)&&e.edge<1.06&&cn(s,t,t.x,t.y)?vn(s,t,e,n,t.x-r*5,t.y):t.at!==1&&wo(s,t,e,n)?n:(n.t=i.id,o<=l+i.r?t.ac<=1||t.at?(n.a=1,n):(!c&&o<l-.6&&!i.m.root?vn(s,t,e,n,t.x-(i.x-t.x)-r*.8,t.y-(i.y-t.y)+e.side,.1):c&&e.L.lag<10&&o>1.3?vn(s,t,e,n,i.x,i.y,.9):!c&&e.L.lag<10&&(n.m=Zn(-(i.y-t.y)*e.side,(i.x-t.x)*e.side)),n):cn(s,t,i.x,i.y)&&e.edge<1.4?(n.a=1,n):vn(s,t,e,n,i.x,i.y,.4))}case"jungle":{let _=s.camp[e.camp];if(!_||!_.up){e.mode="lane";break}let M=null,w=99;for(let y of s.u)if(y.k===I.MON&&y.cmp===e.camp&&!y.dead){let S=It(y,t);S<w&&(w=S,M=y)}return M?t.hp<t.mhp*.33?(e.mode="flee",xp(s,t,e,n)):s.zn.length===0&&M.sl>0&&w<4.6?(n.m=Zn(t.x-M.x,t.y-M.y),n):w<=l+M.r?(n.a=2,n.t=M.id,n.x||(n.x=yp(s,t,e,M,1)),n):vn(s,t,e,n,M.x,M.y,.4):vn(s,t,e,n,_.x,_.y)}}let h=_p(s,t),f=null,d=1e9,p=0,u=t.s.ad+(Lt[t.h].apb||0)*t.s.ap;for(let _ of s.u){if(_.t===t.t||_.t===2||_.k===I.HERO||!me(_)||!Te(_,t.t))continue;let M=It(_,t)-_.r;if(M>9)continue;if(hr(_)){if(xs(s,_)||cn(s,t,_.x-r*2.4,_.y))continue;let S=30+M;S<d&&(d=S,f=_);continue}p++;let w=M+_.hp/_.mhp*3;_.hp<u*1.05?w-=12:_.hp<u*2.1&&e.L.last>.6&&h.front&&(w+=1.5),cn(s,t,_.x-r*Math.min(l,3),_.y)&&(w+=16),w<d&&(d=w,f=_)}if(a&&o<l+i.r&&t.ac<=0&&!cn(s,t,t.x,t.y)&&e.edge>.8&&e.r()<.3+e.L.skill*.4&&!(f&&f.hp<u&&f.k===I.CREEP))return n.a=1,n.t=i.id,n;let x=h.front,m=x-r*(c?.4:Math.min(l*.72,4));if(f&&!cn(s,t,t.x,t.y)){if(It(f,t)<=l+f.r)return t.ac<=1||t.at?(n.a=hr(f)?3:2,n.t=f.id,n.x||(n.x=yp(s,t,e,f,p)),n):t.at!==1&&wo(s,t,e,n)?n:!c&&a&&o<l+1.5?vn(s,t,e,n,t.x-r*1.5,t.y+e.side*1.2,.2):n;if(!cn(s,t,f.x-r*l*.8,f.y)&&(e.edge>.75||!a||o>6||f.hp<u)&&(f.x*r<x*r+(c?2.6:1.5)||f.hp<u*1.1||hr(f)||!h.ours))return vn(s,t,e,n,f.x-r*(c?.6:l*.8),f.y+(c?0:e.side*.6),.3)}if(t.at!==1&&wo(s,t,e,n))return n;let g=m;h.ours||(g=-r*24);let v=cn(s,t,g,0);v&&(g=v.x-r*9.2);let b=Ji(t.y*.6+e.side*1.4,-3.4,3.4);return Math.abs(g-t.x)<1.4&&Math.abs(t.y)<4?(s.tick%40<12&&(n.m=Zn(.2*e.side,e.side*(t.y*e.side>2.4?-1:1))),n):vn(s,t,e,n,g,b,.5)}var bp={Marksman:"horn",Fighter:"sword",Tank:"shield",Assassin:"skull",Mage:"star"},u_=s=>Math.random()*s|0,p_=[["crown","Win","Break their two towers, then the core behind them. Or be ahead when time runs out."],["creep","Creeps","A wave walks down the lane every 30 seconds. Land the last hit for the most gold, and let your wave take the tower\u2019s shots."],["tower","Towers","They shoot creeps first. Hit a hero near their tower and it turns on you, and each shot in a row hurts more."],["skull","Jungle","Above and below the lane are beasts worth gold. Two of them lend you their strength. The great beast in the pit joins your push."],["bag","Items","Gold buys items anywhere, at any time. The glowing item beside the map is the next good one for your hero."],["book","Skills","Every level gives a point. Two skills open at once, the great one at level 4. Every hero also has something that is always on."]],ih=class{constructor(t){this.app=t,this.name="",this.t=0,this.side=0,this.sk=1,this.G={set:t.set,S:null,snd:e=>t.audio.play(e),saveSet:(e,i)=>t.saveSet(e,i),closed:()=>{t.ui.dirty=!0},fullscreen:()=>t.full()},this.panels=new va(t.ui,this.G)}get pick(){return this.app.set.pick}save(){this.app.saveSet({pick:this.pick},2)}go(t,e){this.name=t,this.arg=e,this.t=0;let i=this.app.ui;i.an={},i.press=null,i.dirty=!0,i.sc.grid&&(i.sc.grid.v||=0),this.stage()}stage(){let t=this.app.show,e=this.name;e==="home"?(t.pose(.42,1,0),t.tdim=0,t.shade=.8,t.blur=0):e==="select"||e==="heroes"?(t.pose(-.05,e==="select"?.96:.98,e==="select"?-.2:-.16),t.tdim=.42,t.shade=.35,t.blur=3):(t.pose(.5,.9,0),t.tdim=.62,t.shade=.6,t.blur=3),t.bare=e==="loading",e!=="loading"&&e!=="end"&&(t.show(this.side&&this.pick.foe>=0&&e==="select"?this.pick.foe:this.pick.me,{}),t.place(gs[Math.max(0,this.pick.map)].key))}frame(t){var r;this.t+=t;let e=this.app.ui;if(this.panels.name)return this.panels.frame(t);let i=this.name==="loading"||this.name==="online";if(!e.dirty&&!i||i&&!e.dirty&&this.t-(this.lt||0)<.05&&this.t>(this.lt||0))return;this.lt=this.t,e.begin();let n=e.ease("in",1,9,0);this.a=n,e.g.save(),e.g.translate(0,(1-n)*10),(r=this[this.name])==null||r.call(this),e.g.restore(),e.end()}drag(t){let e=this.app.show;e.hold=1,e.to+=t*.011}get L(){return(this.app.ui.sl||0)+14}get R(){return this.app.ui.w-(this.app.ui.sr||0)-14}top(t,e){let i=this.app.ui;i.round("back",this.L+15,26,16,"back",e),i.text(t,this.L+42,26.5,18,{w:800})}home(){let t=this.app.ui,e=this.L+16,i=this.R,n=t.h,r=t.g,a=this.pick,o=Lt[a.me];t.zone("stage",t.w*.45,0,t.w*.55,n,()=>{},{drag:0,turn:1});let l=n/400,c=Math.min(330*l,t.w*.42);t.pic.logo?r.drawImage(t.pic.logo.img,e-8,26*l,c,c*t.pic.logo.r):t.text("PARCADIA",e,72*l,46*l,{f:"cap",c:"gold",ls:1});let h=n*.45,f=246*Math.min(1.15,l);t.text("One lane. One rival. Take their core.",e+2,h-22*l,13.5,{c:"#d9cdb4",w:600}),t.btn("play",e,h,f,56,"Play",()=>{var v;this.side=0,(v=this.app.net)==null||v.leave(),this.go("select",{online:0})},{kind:"gold",size:21,cut:12,snd:"go"}),t.btn("online",e,h+64,f,44,this.app.friends?"Play a friend online":"Online play is on its way",()=>this.go("online"),{dis:!this.app.friends,icon:"users",size:14.5,cut:10});let d=(f-12)/3,p=h+116;t.btn("heroes",e,p,d,40,"Heroes",()=>{this.side=0,this.go("heroes")},{size:12.5}),t.btn("how",e+d+6,p,d,40,"How to play",()=>this.go("how"),{size:11.5}),t.btn("setb",e+(d+6)*2,p,d,40,"Settings",()=>this.panels.open("settings"),{size:12.5});let u=t.w*.5+t.w*.5*.42,x=n-34,m=210,g=r.createLinearGradient(u-m,0,u+m,0);g.addColorStop(0,"rgba(8,7,10,0)"),g.addColorStop(.5,"rgba(8,7,10,.62)"),g.addColorStop(1,"rgba(8,7,10,0)"),r.fillStyle=g,r.fillRect(u-m,x-25,m*2,50),t.text(o.name,u,x-7,21,{al:"center",w:800,c:tt.goldL}),t.text(`${o.title}, ${o.role.toLowerCase()}`,u,x+12,11.5,{al:"center",c:tt.dim}),t.round("pv",u-128,x,17,"back",()=>this.turn(-1)),r.save(),r.translate(u+128,x),r.scale(-1,1),r.translate(-u-128,-x),t.round("nx",u+128,x,17,"back",()=>this.turn(1)),r.restore(),this.app.canFull()&&t.round("full",i-16,28,16,"full",()=>this.app.full()),t.round("snd",i-(this.app.canFull()?56:16),28,16,"sound",()=>{var b,_;let v=this.app.set.sfx+this.app.set.music>0;this.app.saveSet(v?{sfx:0,music:0,was:[this.app.set.sfx,this.app.set.music]}:{sfx:((b=this.app.set.was)==null?void 0:b[0])||.8,music:((_=this.app.set.was)==null?void 0:_[1])||.6},2)},{on:this.app.set.sfx+this.app.set.music>0})}turn(t){let e=bs.length,i=bs.indexOf(this.pick.me);this.pick.me=bs[(i+t+e)%e],this.pick.spell=Lt[this.pick.me].spell,this.save(),this.stage()}heroes(){this.roster(!1)}select(){this.roster(!0)}roster(t){var B,Y;let e=this.app.ui,i=e.g,n=this.L,r=this.R,a=e.h,o=this.pick,l=(B=this.arg)!=null&&B.online?this.app.net:null,c=t&&this.side===1&&!l,h=c?o.foe:o.me;this.top(t?c?"Choose your rival":"Choose your hero":"Heroes",()=>{l?(l.leave(),this.go("online")):this.go("home")});let f=t?66:0,d=Ke(e.w*.25,190,262),p=52,u=3,x=(d-8-(u-1)*7)/u,m=x+17,g=c?[-1,...bs]:bs,v=Math.ceil(g.length/u)*m+6;e.zone("stage",n+d,p,r-n-d-250,a-p-f,()=>{},{turn:1}),e.scroll("grid",n,p,d,a-p-f-8,v,q=>g.forEach((z,J)=>{let X=n+J%u*(x+7),K=q+2+(J/u|0)*m,lt=h===z,ct=Lt[z];if(e.zone("h"+z,X,K,x,m-3,()=>{c?o.foe=z:l!=null&&l.ready||(o.me=z,o.spell=ct.spell),this.sk=1,this.save(),this.stage(),l==null||l.tellPick()}),e.shape(X,K,x,x,9),i.save(),i.clip(),z<0)i.fillStyle="rgba(40,34,40,.9)",i.fillRect(X,K,x,x),e.text("?",X+x/2,K+x/2+2,x*.6,{f:"cap",c:"gold",al:"center"});else{let Bt=i.createLinearGradient(0,K,0,K+x);Bt.addColorStop(0,"#3a3038"),Bt.addColorStop(1,"#141015"),i.fillStyle=Bt,i.fillRect(X,K,x,x),e.icon("pt",ct.key,X,K,x,x)}i.restore(),e.shape(X,K,x,x,9),i.lineWidth=lt?2.2:.8,i.strokeStyle=lt?tt.goldL:"rgba(232,195,108,.42)",i.stroke(),z>=0&&(i.fillStyle="rgba(8,7,10,.72)",i.beginPath(),i.arc(X+x-10,K+11,8,0,7),i.fill(),e.glyph(bp[ct.role],X+x-10,K+11,10,"#e9d6a4")),e.text(z<0?"Anyone":ct.name,X+x/2,K+x+8,11,{al:"center",max:x,c:lt?tt.goldL:tt.text})}));let b=Lt[h<0?o.me:h],_=Ke(e.w*.29,226,300),M=r-_,w=a-p-f-8+0;if(h>=0){let q=(n+d+M)/2,z=a-f-(t?38:92),J=Math.min(170,(M-n-d)/2),X=i.createLinearGradient(q-J,0,q+J,0);X.addColorStop(0,"rgba(8,7,10,0)"),X.addColorStop(.5,"rgba(8,7,10,.66)"),X.addColorStop(1,"rgba(8,7,10,0)"),i.fillStyle=X,i.fillRect(q-J,z-19,J*2,46),e.text(b.name,q,z,23,{al:"center",w:800,c:tt.goldL}),e.text(b.title,q,z+18,11.5,{al:"center",c:"#d2c6ae"}),e.panel(M,p,_,w,{cut:10});let K=p+17;e.glyph(bp[b.role],M+20,K,15,tt.gold),e.text(b.role,M+33,K,13.5,{w:800}),e.text(`${b.kind}, ${b.weapon.toLowerCase()}`,M+_-12,K,11,{al:"right",c:tt.dim,max:_-50-e.width(b.role,13.5,"ui",800)}),K+=17;let lt=(_-36)/2;b.bars.forEach((Mt,ht)=>{let qt=M+12+ht%2*(lt+12),We=K+(ht/2|0)*21;e.text(pp[ht],qt,We+5,10,{c:tt.dim}),i.fillStyle="rgba(245,236,220,.13)",i.fillRect(qt,We+13,lt,3),i.fillStyle=tt.gold,i.fillRect(qt,We+13,lt*Mt/10,3)}),K+=50;let ct=Math.min(44,(_-24-24)/4);for(let Mt=0;Mt<4;Mt++){let ht=M+12+Mt*((_-24-ct)/3);e.tile("ic",b.key+"_"+b.skills[Mt].key,ht,K,ct,{on:this.sk===Mt}),e.zone("sk"+Mt,ht,K,ct,ct,()=>{this.sk=Mt,Mt?this.app.show.act(Mt-1):this.app.show.act(-1)})}K+=ct+14;let Bt=b.skills[this.sk];e.text(Bt.name,M+12,K,13.5,{w:800,max:_-80}),e.text(this.sk===0?"Always on":`${Bt.cd[0]} s`,M+_-12,K,11,{al:"right",c:tt.gold}),K+=12;let Z=Kc(Bt,1),xt=e.lines(Z,_-26,11.5).length*16.6,St=p+w-K-(t&&!c?56:8);if(e.scroll("txt",M+6,K,_-12,St,xt+6,Mt=>e.wrap(Z,M+13,Mt+2,_-26,11.5,{c:"#e6dbc4"})),t&&!c){let Mt=p+w-48;e.rule(M+8,Mt-4,_-16,.7),e.tile("ic",ya(o.spell),M+12,Mt+5,32,{}),e.text(bi[o.spell].name,M+52,Mt+14,12,{w:800}),e.text("Battle spell",M+52,Mt+29,10,{c:tt.dim}),e.btn("spell",M+_-78,Mt+8,66,28,"Change",()=>{this.spells=1},{size:11})}}else e.text("Anyone",(n+d+M)/2,70,24,{al:"center",w:800,c:tt.goldL}),e.text("You\u2019ll see who it is when the match loads",(n+d+M)/2,90,12,{al:"center",c:tt.dim});if(!t){e.btn("playh",(n+d+M)/2-84,a-58,168,42,"Play "+b.name,()=>this.go("select",{online:0}),{kind:"gold",size:15});return}let y=a-f-2,S=r-n;e.panel(n,y,S,f-4,{cut:10});let R=(q,z,J,X,K,lt,ct)=>{e.zone(ct,q,y+5,128,52,K),e.shape(q,y+6,128,50,8),i.fillStyle=J?"rgba(120,88,38,.38)":"rgba(255,240,210,.05)",i.fill(),i.lineWidth=J?1.3:.7,i.strokeStyle=J?tt.gold:tt.faint,i.stroke(),i.save(),i.beginPath(),i.arc(q+27,y+31,20,0,7),i.clip(),z>=0?e.icon("pt",Lt[z].key,q+7,y+11,40,40):(i.fillStyle="#241f26",i.fillRect(q,y,60,60),e.text("?",q+27,y+32,22,{f:"cap",al:"center",c:"gold"})),i.restore(),i.beginPath(),i.arc(q+27,y+31,20,0,7),i.lineWidth=2,i.strokeStyle=lt,i.stroke(),e.text(X,q+54,y+22,10,{c:tt.dim}),e.text(z>=0?Lt[z].name:"Anyone",q+54,y+38,13,{w:800,max:70})};R(n+8,o.me,!c,"You",()=>{this.side=0,this.stage()},tt.blue,"s0"),l?R(n+142,((Y=l.their)==null?void 0:Y.h)??-1,0,l.their?l.their.ready?"Ready":"Choosing":"Waiting",()=>{},tt.red,"s1"):R(n+142,o.foe,c,"Rival",()=>{this.side=1,this.stage()},tt.red,"s1");let A=Ke(S*.2,124,190),k=(S-8-268-A-24)/(l?1:2),U=l?l.map??0:o.map,P=(q,z,J,X,K,lt,ct)=>{if(e.zone(q,z,y+5,J,52,lt),e.shape(z,y+6,J,50,8),i.save(),i.clip(),i.fillStyle="rgba(255,240,210,.05)",i.fillRect(z,y,J,60),ct&&e.pic.maps){let Bt=e.pic.maps;i.globalAlpha=.6;let Z=Bt.map[ct],xt=J/50,Mt=Z[2]/Z[3]>xt?Z[3]:Z[2]/xt,ht=Mt*xt;i.drawImage(Bt.img,Z[0]+(Z[2]-ht)/2,Z[1]+(Z[3]-Mt)/2,ht,Mt,z,y+6,J,50),i.globalAlpha=1;let qt=i.createLinearGradient(z,0,z+J,0);qt.addColorStop(0,"rgba(8,7,10,.86)"),qt.addColorStop(1,"rgba(8,7,10,.1)"),i.fillStyle=qt,i.fillRect(z,y,J,60)}i.restore(),e.shape(z,y+6,J,50,8),i.lineWidth=.7,i.strokeStyle=tt.faint,i.stroke(),e.text(X,z+10,y+22,10,{c:tt.dim}),e.text(K,z+10,y+38,13,{w:800,max:J-26}),lt&&e.glyph("turn",z+J-13,y+19,11,"#bcae92")};P("map",n+278,k,"Map",U<0?"Any map":gs[U].name,l&&!l.host?null:()=>{let q=this.app.maps();if(l)l.setMap(q[(q.indexOf(l.map??0)+1)%q.length]);else{let z=q.length>1?[...q,-1]:q;o.map=z[(z.indexOf(o.map)+1)%z.length],this.save()}this.stage()},U>=0?gs[U].key:null),l||P("lev",n+278+k+6,k,"Computer",Lr[o.level].name,()=>{o.level=(o.level+1)%Lr.length,this.save()}),l?e.btn("start",r-A-6,y+7,A,48,l.ready?"Waiting for them":"Ready",()=>l.setReady(!l.ready),{kind:l.ready?"":"gold",on:l.ready,size:16,dis:!l.their}):e.btn("start",r-A-6,y+7,A,48,"Start",()=>this.app.play({}),{kind:"gold",size:19,cut:11,snd:"go"}),this.spells&&this.spellBox(o,l)}spellBox(t,e){let i=this.app.ui,n=i.g;n.fillStyle="rgba(5,4,7,.66)",n.fillRect(0,0,i.w,i.h),i.zone("sd",0,0,i.w,i.h,()=>{this.spells=0});let r=Math.min(560,i.w-40),a=268,o=(i.w-r)/2,l=(i.h-a)/2;i.panel(o,l,r,a,{cut:13,top:"rgba(30,25,29,.98)",bot:"rgba(12,10,13,.99)"}),i.zone("sb",o,l,r,a,null),i.text("Battle spell",o+18,l+22,16,{w:800}),i.text("One for the whole match, on top of your hero\u2019s own skills",o+130,l+23,10.5,{c:tt.dim,max:r-180}),i.round("sx",o+r-22,l+21,13,"x",()=>{this.spells=0});let c=(r-30)/2;bi.forEach((h,f)=>{let d=o+12+f%2*(c+6),p=l+42+(f/2|0)*55,u=t.spell===f;i.zone("sp"+f,d,p,c,51,()=>{t.spell=f,this.spells=0,this.save(),e==null||e.tellPick()}),i.shape(d,p,c,51,8),n.fillStyle=u?"rgba(120,88,38,.42)":"rgba(255,240,210,.05)",n.fill(),n.lineWidth=u?1.3:.7,n.strokeStyle=u?tt.gold:tt.faint,n.stroke(),i.tile("ic",ya(f),d+6,p+6,39),i.text(h.name,d+53,p+13,12,{w:800}),i.text(`${h.cd} s`,d+c-8,p+13,10,{al:"right",c:tt.gold}),i.lines(h.text,c-62,10).slice(0,2).forEach((x,m)=>i.text(x,d+53,p+27+m*13,10,{w:400,c:"#d9cdb4",sh:0}))})}loading(){var u;let t=this.app.ui,e=t.g,i=this.arg,n=t.w,r=t.h,a=n/2,o=[i.heroes[i.me],i.heroes[1-i.me]],l=r*.665,c=Math.min(l*.8,n*.3),h=1-(1-Ke(this.t/.6))**3;t.text(gs[i.map].name,a,30,21,{al:"center",f:"cap",c:"gold",ls:1}),t.text(gs[i.map].line,a,52,11.5,{al:"center",c:tt.dim,max:n*.7}),o.forEach((x,m)=>{var S,R;let g=m?1:-1,v=Lt[x.h],b=a+g*(n*.235)-c/2+g*(1-h)*80,_=r*.165,M=m?tt.red:tt.blue;e.globalAlpha=h,t.shape(b,_,c,l,14),e.save(),e.clip();let w=e.createLinearGradient(0,_,0,_+l);if(w.addColorStop(0,m?"#4a201c":"#1c2f4e"),w.addColorStop(1,"#0d0b0f"),e.fillStyle=w,e.fillRect(b,_,c,l),(S=t.pic.cards)!=null&&S.map[v.key]){let A=t.pic.cards.map[v.key],k=A[2]/A[3],U=Math.max(c,l*k),P=U/k;e.save(),m&&(e.translate(b*2+c,0),e.scale(-1,1)),e.drawImage(t.pic.cards.img,A[0],A[1],A[2],A[3],b+(c-U)/2,_+(l-P)*.25,U,P),e.restore()}else t.icon("pt",v.key,b,_+8,c,c);let y=e.createLinearGradient(0,_+l*.6,0,_+l);y.addColorStop(0,"rgba(8,7,10,0)"),y.addColorStop(.75,"rgba(8,7,10,.92)"),e.fillStyle=y,e.fillRect(b,_+l*.55,c,l*.46),e.restore(),t.shape(b,_,c,l,14),e.lineWidth=1.6,e.strokeStyle=M,e.stroke(),e.globalAlpha=1,t.text(v.name,b+c/2,_+l-48,20,{al:"center",w:800,a:h,c:tt.goldL}),t.text(v.role,b+c/2,_+l-28,11,{al:"center",c:tt.dim,a:h}),t.text(m?i.rival||`${((R=Lr[i.level])==null?void 0:R.name)||""} bot`:"You",b+c/2,_+l-12,11,{al:"center",c:M,a:h}),t.tile("ic",ya(x.spell),b+(m?8:c-36),_+8,28)}),t.text("VS",a,r*.5,42*(1.4-.4*h),{al:"center",f:"cap",c:"gold",a:h});let f=Math.min(1,this.bar=(this.bar||0)+((((u=i.part)==null?void 0:u.call(i))||0)-(this.bar||0))*.2),d=Math.min(420,n*.5),p=r-24;e.fillStyle="rgba(245,236,220,.14)",e.fillRect(a-d/2,p,d,3),e.fillStyle=tt.gold,e.fillRect(a-d/2,p,d*f,3),e.save(),e.translate(a-d/2+d*f,p+1.5),e.rotate(Math.PI/4),e.fillStyle=tt.goldL,e.fillRect(-3.4,-3.4,6.8,6.8),e.restore(),this.tip??=u_(Zc.length),t.text(Zc[(this.tip+(this.t/6|0))%Zc.length],a,p-14,11,{al:"center",c:"#d9cdb4",max:n*.86}),i.fail&&t.text(i.fail,a,r*.5+40,12,{al:"center",c:"#ffb3a6"})}end(){let t=this.app.ui,e=t.g,i=this.arg,n=i.S,r=i.me,a=n.win===r,o=Math.min(720,t.w-24-(t.sl||0)-(t.sr||0)),l=t.w/2,c=l-o/2,h=t.h,f=1-(1-Ke(t.ease("e1",1,4,0)))**2;e.fillStyle=`rgba(6,5,8,${.55*f})`,e.fillRect(0,0,t.w,t.h+20);let d=h*.15,p=e.createLinearGradient(l-340,0,l+340,0),u=a?"232,180,80":"190,50,40";p.addColorStop(0,`rgba(${u},0)`),p.addColorStop(.5,`rgba(${u},${.34*f})`),p.addColorStop(1,`rgba(${u},0)`),e.fillStyle=p,e.fillRect(l-340,d-30,680,60),t.rule(l-300*f,d-31,600*f,1.4),t.rule(l-300*f,d+30,600*f,1.4),t.text(a?"VICTORY":"DEFEAT",l,d+1,47,{f:"cap",al:"center",c:a?"gold":"#e8a498",ls:3+8*(1-f)}),t.text(`${Mo(n.tick/30)}, ${n.kills[r]} to ${n.kills[1-r]}`,l,d+46,14,{f:"num",w:600,al:"center",c:"#d9cdb4"});let x=d+62,m=58;[["K / D",.375],["Creeps",.465],["Gold",.55],["Damage",.645],["Towers",.735]].forEach(([b,_])=>t.text(b,c+o*_,x+8,10,{al:"center",c:tt.dim})),[r,1-r].forEach((b,_)=>{let M=n.u[b],w=Lt[M.h],y=x+18+_*(m+6);t.panel(c,y,o,m,{cut:10,top:_?"rgba(70,24,20,.8)":"rgba(22,42,78,.8)",bot:"rgba(10,9,12,.9)",trim:0,line:_?"rgba(255,99,80,.4)":"rgba(88,170,255,.45)"}),e.save(),t.shape(c+7,y+6,46,46,8),e.clip(),t.icon("pt",w.key,c+7,y+6,46,46),e.restore(),t.text(_?i.names[1]:"You",c+62,y+21,14,{w:800,max:o*.2}),t.text(`${w.name}, level ${M.lv}`,c+62,y+39,11,{c:tt.dim,max:o*.23}),[[`${M.kk} / ${M.kd}`,.375],[M.lh,.465],[M.made|0,.55],[M.dmg|0,.645],[M.tdm|0,.735]].forEach(([R,A])=>t.text(R,c+o*A,y+m/2+1,17,{f:"num",w:600,al:"center"}));let S=Math.min(25,o*.2/6.6);for(let R=0;R<6;R++)t.tile("ic",M.inv[R]?"it_"+Ti(M.inv[R]).id:null,c+o*.79+R*(S+2.5),y+(m-S)/2,S)});let g=x+18+2*(m+6)+14,v=i.online;t.btn("ag",l-88,g,176,46,v?"Back to the room":"Play again",()=>v?this.app.toRoom():this.app.play({again:1}),{kind:"gold",size:16,snd:"go"}),t.btn("ch",l-88-148,g+3,140,40,v?"Leave":"Change hero",()=>{var b;this.app.leaveMatch(),v&&((b=this.app.net)==null||b.leave()),this.go(v?"home":"select",{online:0})},{size:13.5}),t.btn("hm",l+88+8,g+3,140,40,"Home",()=>{var b;this.app.leaveMatch(),(b=this.app.net)==null||b.leave(),this.go("home")},{size:13.5,icon:"home"})}online(){let t=this.app.ui,e=t.g,i=this.app.net,n=this.L,r=this.R,a=t.h,o=r-n;if(this.top("Play a friend online",()=>{i==null||i.leave(),this.go("home")}),i!=null&&i.their&&i.joined){this.side=0,this.go("select",{online:1});return}let l=Math.min(330,(o-14)/2),c=14,h=t.w/2-l-c/2,f=t.w/2+c/2,d=62,p=Math.min(310,a-d-16);if(t.panel(h,d,l,p,{cut:13}),t.panel(f,d,l,p,{cut:13}),t.text("Make a room",h+18,d+25,16,{w:800}),t.text("Join a room",f+18,d+25,16,{w:800}),i!=null&&i.host&&i.code){t.wrap("Give your friend this number. The match room opens as soon as they type it in.",h+18,d+42,l-36,12);let b=i.code,_=Math.min(46,(l-60)/5);for(let w=0;w<5;w++){let y=h+l/2-(_*5+24)/2+w*(_+6),S=d+106;t.shape(y,S,_,_*1.2,8),e.fillStyle="rgba(232,195,108,.1)",e.fill(),e.lineWidth=1,e.strokeStyle=tt.gold,e.stroke(),t.text(b[w],y+_/2,S+_*.62,_*.78,{f:"num",al:"center",c:tt.goldL})}t.btn("copy",h+l/2-90,d+p-96,180,38,this.copied?"Copied":navigator.share?"Send it":"Copy the number",()=>{this.app.share(b),this.copied=1},{icon:this.copied?"check":"copy",size:13});let M=".".repeat(1+(this.t*2|0)%3);t.text(i.err||"Waiting for your friend",h+l/2,d+p-34,12.5,{al:"center",c:i.err?"#ffb3a6":tt.dim}),i.err||t.text(M,h+l/2+t.width("Waiting for your friend",12.5)/2+2,d+p-34,12.5,{c:tt.dim})}else t.wrap("You get a five-digit number. Send it to your friend, and they type it in on their side.",h+18,d+42,l-36,12),t.btn("mk",h+l/2-90,d+p/2-8,180,50,(i==null?void 0:i.busy)==="make"?"One moment":"Make a room",()=>{this.copied=0,this.app.makeRoom()},{kind:"gold",size:16,dis:(i==null?void 0:i.busy)==="make"}),t.wrap("Works between phones and computers. Both of you need this page open.",h+18,d+p-58,l-36,11),i!=null&&i.err&&!i.host&&i.was==="make"&&t.text(i.err,h+l/2,d+p/2+58,12,{al:"center",c:"#ffb3a6",max:l-20});this.pad??="";let u=Math.min(34,(l-90)/5),x=d+44;for(let b=0;b<5;b++){let _=f+l/2-(u*5+24)/2+b*(u+6);t.shape(_,x,u,u*1.15,7),e.fillStyle="rgba(0,0,0,.35)",e.fill(),e.lineWidth=b===this.pad.length?1.6:.8,e.strokeStyle=b===this.pad.length?tt.goldL:tt.line,e.stroke(),this.pad[b]&&t.text(this.pad[b],_+u/2,x+u*.6,u*.76,{f:"num",al:"center",c:tt.goldL})}let m=x+u*1.15+10,g=Math.min(38,(d+p-34-m)/4-5),v=Math.min(74,(l-60)/3);"123456789<0>".split("").forEach((b,_)=>{let M=f+l/2-(v*3+12)/2+_%3*(v+6),w=m+(_/3|0)*(g+5);if(b===">")return t.btn("k>",M,w,v,g,"Join",()=>this.app.joinRoom(this.pad),{kind:"gold",size:13.5,dis:this.pad.length<5||(i==null?void 0:i.busy)==="join"});t.btn("k"+b,M,w,v,g,b==="<"?"":b,()=>this.type(b),{size:17,icon:b==="<"?"back":null,is:14})}),t.text((i==null?void 0:i.busy)==="join"?"Looking for the room":(i==null?void 0:i.was)==="join"&&(i==null?void 0:i.err)||"",f+l/2,d+p-17,12,{al:"center",c:i!=null&&i.busy?tt.dim:"#ffb3a6",max:l-20})}type(t){t==="<"?this.pad=(this.pad||"").slice(0,-1):(this.pad||"").length<5&&(this.pad=(this.pad||"")+t),this.app.ui.dirty=!0}how(){let t=this.app.ui,e=t.g,i=this.L,n=this.R,r=n-i,a=t.h,o=this.app.touch;this.top("How to play",()=>this.go("home"));let l=3,c=(r-16)/l,h=56,f=Math.min(122,(a-h-100)/2-8);p_.forEach(([x,m,g],v)=>{let b=i+v%l*(c+8),_=h+(v/l|0)*(f+8);t.panel(b,_,c,f,{cut:10}),e.beginPath(),e.arc(b+26,_+25,15,0,7),e.fillStyle="rgba(232,195,108,.12)",e.fill(),e.lineWidth=.8,e.strokeStyle=tt.gold,e.stroke(),t.glyph(x,b+26,_+25,17,tt.goldL),t.text(m,b+50,_+25.5,14.5,{w:800}),t.wrap(g,b+13,_+46,c-26,11,{c:"#ddd1b9",lh:15.4})});let d=h+2*(f+8)+2,p=o?[["Left side","drag to walk"],["Gold button","hold to attack"],["Skill","tap, or drag to aim"],["Plus","learn a skill"],["House","go home and heal"]]:[["W A S D","or right mouse: walk"],["Left mouse","attack"],["Q  E  R","skills"],["F and G","spell and item"],["1 2 3","learn a skill"],["B","go home and heal"],["P and Tab","shop and score"]],u=r/p.length;t.panel(i,d,r,a-d-12,{cut:10,trim:0}),p.forEach(([x,m],g)=>{t.text(x,i+u*(g+.5),d+(a-d-12)/2-9,13,{al:"center",w:800,c:tt.goldL,max:u-8}),t.text(m,i+u*(g+.5),d+(a-d-12)/2+10,10.5,{al:"center",c:tt.dim,max:u-8})})}};var m_={int8:Int8Array,uint8:Uint8Array,int16:Int16Array,uint16:Uint16Array,uint32:Uint32Array,float32:Float32Array};function dr(s){let t=new DataView(s).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,t))),i=4+t,n={};for(let[r,[a,o,l,c]]of Object.entries(e.arrays))n[r]={a:new m_[a](s,i+l,c*o),w:o,n:c};return{meta:e,A:n}}function ba({meta:s,A:t}){let e=new ti,i=t.pos.n,n=t.pos.a,r=s.scale/32767,a=new Float32Array(i*3),o=new Uint8Array(i),l=0;for(let c=0;c<i;c++)a[c*3]=n[c*4]*r,a[c*3+1]=n[c*4+1]*r,a[c*3+2]=n[c*4+2]*r,o[c]=n[c*4+3]>>7,l|=o[c];return e.setAttribute("position",new oe(a,3)),e.setAttribute("normal",new mi(new Ys(t.nor.a,4),3,0,!0)),e.setAttribute("uv",new oe(t.uv.a,2,!0)),e.setAttribute("team",new oe(o,1,!0)),t.uv2&&e.setAttribute("uv1",new oe(t.uv2.a,2,!0)),t.ji&&(e.setAttribute("skinIndex",new oe(t.ji.a,4)),e.setAttribute("skinWeight",new oe(t.jw.a,4,!0))),e.setIndex(new oe(t.idx.a,1)),e.boundingBox=new Vi(new O(...s.lo),new O(...s.hi)),e.boundingSphere=e.boundingBox.getBoundingSphere(new pi),e.boundingSphere.radius*=1.6,e.userData.team=l>0,e}function Ir(s,t={}){let e=new Zs({map:s.c,normalMap:s.n||null,roughnessMap:s.r,metalnessMap:s.r,roughness:1,metalness:1,envMapIntensity:t.env??1});e.normalScale.set(1,-1);let i=e.userData.u={uTeam:{value:new Wt(t.team||"#ffffff")},uFlash:{value:new ne(1,1,1,0)},uRim:{value:new ne(.55,.72,1,t.rim??.38)},uGone:{value:0},uGlow:{value:t.glow??2.2},uTint:{value:new ne(1,1,1,0)},uVis:{value:1},uAmb:{value:new O(1,1,1)},uCut:{value:99},uFade:{value:1}},n=t.U;return n?(i.uLP=n.uLP,i.uLC=n.uLC):(i.uLP={value:[0,0,0,0].map(()=>new ne(0,-99,0,1))},i.uLC={value:[0,0,0,0].map(()=>new O)}),e.onBeforeCompile=r=>{Object.assign(r.uniforms,i),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute float team; varying float vTeam; varying vec3 vObj, vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTeam = team; vObj = position;`).replace("#include <project_vertex>",`#include <project_vertex>
vWp = (modelMatrix * vec4(transformed, 1.)).xyz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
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
        totalEmissiveRadiance += mix(texture2D(map, vMapUv).rgb, uTeam, vTeam) * glowM * uGlow;`).replace("#include <lights_fragment_begin>",re.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= uVis;")).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.indirectDiffuse *= uAmb; reflectedLight.indirectSpecular *= .35 + .65 * uAmb;
        for (int i = 0; i < 4; i++) { vec3 d = uLP[i].xyz - vWp; float l2 = dot(d, d), r = uLP[i].w, q = saturate(1. - l2 / (r * r)); if (q > 0.) { vec3 l = (viewMatrix * vec4(d * inversesqrt(l2 + .01), 0.)).xyz; reflectedLight.directDiffuse += uLC[i] * q * q * material.diffuseColor * (.25 + .75 * saturate(dot(normal, l))); } }`).replace("#include <opaque_fragment>",`
        { float f = pow(1. - saturate(dot(normal, geometryViewDir)), 3.2);
          vec3 up = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz);
          float k = f * (.35 + .65 * saturate(dot(normal, up) * .6 + .5));
          outgoingLight += uRim.rgb * k * uRim.a;
          outgoingLight = mix(outgoingLight, uFlash.rgb, uFlash.a * (.35 + .65 * f));
          outgoingLight = gEdge < 0. ? outgoingLight * (1. + gEdge) : outgoingLight + vec3(3.2, 1.25, .3) * gEdge; }
        #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"fig2",e}function g_(s){let t=s.bones.map(([e])=>{let i=new sa;return i.name=e,i});return s.bones.forEach(([,e,i,n,r],a)=>{if(e<0)t[a].position.set(i,n,r);else{let o=s.bones[e];t[a].position.set(i-o[2],n-o[3],r-o[4]),t[e].add(t[a])}}),t[0].updateMatrixWorld(!0),new Xa(t)}function Eo(s,t,e){let i=e||ba(s),n=g_(s.meta),r=new qa(i,t);r.add(n.bones[0]),r.bind(n,new de),r.castShadow=!0,r.receiveShadow=!0,r.frustumCulled=!1;let a={};for(let l of n.bones)a[l.name]=l;let o={};for(let[l,,c,h,f]of s.meta.bones)o[l]=[c,h,f];return{mesh:r,B:a,sk:n,meta:s.meta,mat:t,restPos:o}}function Mp(s){let t=ba(s),e={},i=t.attributes.position,n=t.index.array;for(let[r,a,o]of s.meta.parts){let l=new ti;for(let f in t.attributes)l.setAttribute(f,t.attributes[f]);l.setIndex(t.index),l.setDrawRange(a,o);let c=new Vi,h=new O;for(let f=a;f<a+o;f++)c.expandByPoint(h.fromBufferAttribute(i,n[f]));l.boundingBox=c,l.boundingSphere=c.getBoundingSphere(new pi),l.userData.team=t.userData.team,e[s.meta.groups[r]]=l}return e}function ff(s,t,e){let i=s.meta.bones.findIndex(d=>d[0]===e);if(i<0)return null;let[,,n,r,a]=s.meta.bones[i],o=t.attributes.position,l=t.attributes.skinIndex,c=t.attributes.skinWeight,h=0,f=null;for(let d=0;d<o.count;d++){if(l.getX(d)!==i||c.getX(d)<.9)continue;let p=o.getX(d)-n,u=o.getY(d)-r,x=o.getZ(d)-a,m=p*p+u*u+x*x;m>h&&(h=m,f=[p,u,x])}return f}var hi=Math.PI*2,ts=Math.PI,To=48,Ap={h:0,hr:3,s:6,n:9,aL:12,wrL:16,aR:19,wrR:23,lL:26,lR:31,wL:36,wR:39,sq:42,g:43,bow:47},Ms=s=>s<=0?0:s>=1?1:s*s*(3-2*s),x_=(s,t,e)=>s<t?t:s>e?e:s,y_={s:Ms,l:s=>s,o:s=>1-(1-s)**3,i:s=>s*s*s,b:s=>1+2.2*(s-1)**3+1.2*(s-1)**2};function Dt(s,t,...e){let i={};for(let[n,r,a]of e)for(let o in r)(Array.isArray(r[o])?r[o]:[r[o]]).forEach((c,h)=>{if(c==null)return;let f=Ap[o]+h;(i[f]||=[]).push([n,c,y_[a||"s"]])});return{d:s,hit:t,tr:Object.entries(i).map(([n,r])=>[+n,r])}}function v_(s,t,e,i=1){for(let[n,r]of s.tr){let a;if(t<=r[0][0])a=r[0][1];else if(t>=r[r.length-1][0])a=r[r.length-1][1];else{let o=1;for(;r[o][0]<t;)o++;let l=r[o-1],c=r[o];a=l[1]+(c[1]-l[1])*c[2]((t-l[0])/(c[0]-l[0]))}e[n]+=(a-e[n])*i}}var wp=s=>{let t=[];for(let e in s)(Array.isArray(s[e])?s[e]:[s[e]]).forEach((i,n)=>i!=null&&t.push([Ap[e]+n,i]));return t},Sp=(s,t,e=1)=>{for(let[i,n]of t)s[i]+=(n-s[i])*e},Mi=(s,t,e,i,n=.34)=>({aR:[s,t,e,i],aL:[s-.1,-t-n,-e+.5,i+.25]}),__=Dt(1.1,0,[0,{g:[0,null,0,0],h:[0,0,0]}],[.22,{g:[-.3,null,.1,.12],s:[-.4,0,0],n:[-.5,0,0],aL:[1.2,.9,0,.5],aR:[1,1,0,.6],lL:[.5,.1,0,.5],lR:[.3,.1,0,.2]},"o"],[.55,{g:[-1.45,null,.12,.03],s:[-.1,0,0],n:[-.2,0,0],aL:[1.9,1.2,0,.3],aR:[1.7,1.3,0,.3],lL:[.5,.2,0,.6],lR:[.2,.2,0,.1]},"i"],[.68,{g:[-1.38,null,.12,.09]},"o"],[.82,{g:[-1.5,null,.14,0],aL:[2.2,1.3,0,.2],aR:[2.1,1.35,0,.2],lL:[.15,.2,0,.3],lR:[.05,.25,0,.1],n:[.1,.4,0]}],[1,{g:[-1.5,null,.14,0]}]),b_=Dt(2.4,.3,[0,{h:[0,0,0]}],[.12,{h:[0,-.12,0],s:[.35,0,0],aR:[.4,.4,0,1.4],aL:[.4,.4,0,1.4]}],[.28,{h:[0,.02,0],g:[0,null,0,.32],s:[-.25,0,0],n:[-.3,0,0],aR:[2.9,.25,0,.1],aL:[1,.9,0,1.6],lL:[.6,.1,0,1.1],lR:[-.2,.1,0,.6]},"o"],[.42,{g:[0,null,0,0],h:[0,-.08,0],lL:[0,.12,0,0],lR:[0,.12,0,0]},"i"],[.55,{h:[0,0,0],s:[-.12,.1,0],n:[-.15,0,0],aR:[2.85,.3,0,.15]}],[1,{h:[0,0,0],s:[-.1,-.1,0],aR:[2.8,.34,0,.2],aL:[.3,.7,0,1.8]}]),M_=Dt(1.2,0,[0,{s:[.25,0,.14],n:[.3,.2,.25],aL:[.2,.3,0,.3],aR:[.2,.3,0,.3],h:[0,-.05,0]}],[.5,{s:[.2,0,-.16],n:[.35,-.2,-.25]}],[1,{s:[.25,0,.14],n:[.3,.2,.25]}]),w_=Dt(.7,0,[0,{g:[-.5,null,.2]}],[1,{g:[-.9,null,.5],s:[-.2,0,0],n:[-.3,0,0],aL:[1.4,1.1,0,.4],aR:[1.5,1,0,.5],lL:[.8,.2,0,.7],lR:[.4,.2,0,.9]},"o"]),S_=Dt(.3,0,[0,{s:[.45,0,0]}],[1,{h:[0,-.1,0],s:[.62,0,0],n:[-.45,0,0],lL:[1,.05,0,.9],lR:[-.9,.05,0,.7],aL:[-.9,.35,0,.3]},"o"]),E_=Dt(1.6,0,[0,{h:[0,-.1,0],s:[.05,0,0],n:[-.15,0,0],aL:[.9,.35,.5,1.5]}],[.5,{h:[0,-.06,0],s:[-.05,0,0],n:[-.28,0,0],aL:[1.05,.4,.5,1.5]}],[1,{h:[0,-.1,0],s:[.05,0,0],n:[-.15,0,0],aL:[.9,.35,.5,1.5]}]),T_=Dt(3,0,[0,{n:[0,0,0]}],[.2,{n:[.05,.5,.05],s:[0,.15,0]}],[.45,{n:[.05,.45,.05],s:[0,.15,0]}],[.65,{n:[-.05,-.4,0],s:[0,-.1,0]}],[.85,{n:[-.05,-.4,0],s:[0,-.1,0]}],[1,{n:[0,0,0],s:[0,0,0]}]),nh=(s,t,e,i=1,n={})=>Dt(s,.42,[0,{}],[.3,{s:[.05,-.75*i,.08],h:[0,-.05,-.05],n:[0,.5*i,0],aR:t,wR:n.wa||[.3,0,0],aL:[.5,.5,0,1]},"o"],[.46,{s:[.28,.75*i,-.05],h:[0,-.08,.1],n:[0,-.45*i,0],aR:e,wR:n.wb||[-.5,0,0],aL:[-.7,.6,0,.6]},"i"],[.62,{s:[.24,.85*i,-.05],h:[0,-.07,.08]},"o"],[1,{s:[0,0,0],h:[0,0,0]}]),fr=[{hold:{aL:[.35,.2,0,.35],wL:[-.25,0,0],aR:[.05,.16,0,.5]},run:{aL:[.5,.35,0,.7],wL:[-.9,0,0]},lean:.16,atk:[Dt(.75,.46,[0,{bow:0}],[.16,{aL:[1.35,.1,0,.15],wL:[-1.5,0,0],aR:[1.35,-.25,0,.5],s:[0,-.55,0],n:[0,.5,0],bow:.05},"o"],[.44,{aL:[1.5,.05,0,.05],wL:[-1.55,0,0],aR:[1.45,.75,0,2.1],s:[-.05,-.95,0],n:[0,.9,0],bow:1,h:[0,-.03,-.03]}],[.48,{bow:0,aR:[1.3,1.1,0,1.6],s:[-.1,-1,0],h:[0,-.02,-.06]},"o"],[.7,{aR:[1,1.1,0,1.2],aL:[1.35,.1,0,.2],bow:0,n:[0,.8,0],s:[0,-.8,0]}],[1,{bow:0,s:[0,0,0],n:[0,0,0],h:[0,0,0]}])],sk:[Dt(.6,.42,[0,{bow:0}],[.38,{aL:[1.5,.05,0,.05],wL:[-1.55,0,.9],aR:[1.5,.8,0,2.2],s:[0,-1,.15],n:[0,.95,0],bow:1,h:[0,-.08,0],lL:[.4,.2,0,.3],lR:[-.4,.2,0,.2]}],[.44,{bow:0,aR:[1.2,1.3,0,1.2],s:[-.1,-1.1,.2]},"o"],[1,{bow:0,s:[0,0,0],n:[0,0,0],h:[0,0,0]}]),Dt(.55,.1,[0,{h:[0,0,0],g:[0,null,0,0]}],[.5,{h:[0,-.16,0],g:[-.35,null,0,.22],s:[.5,0,0],aL:[.9,.5,0,1],aR:[.8,.6,0,1.2],lL:[1.3,.1,0,1.5],lR:[.9,.1,0,1.5]},"o"],[1,{h:[0,-.02,0],g:[0,null,0,0],s:[.1,0,0]}]),Dt(1.4,.72,[0,{bow:0}],[.15,{h:[0,-.2,0],lL:[1,.15,0,1],lR:[-.7,.15,0,1.1],aL:[1.4,.05,0,.1],wL:[-1.5,0,0],aR:[1.4,0,0,.8],s:[.05,-.7,0],n:[0,.65,0],bow:.1},"o"],[.68,{h:[0,-.22,0],aL:[1.52,.03,0,.02],wL:[-1.55,0,0],aR:[1.5,.85,0,2.3],s:[.02,-1.05,0],n:[0,1,.05],bow:1.25}],[.725,{bow:0,h:[0,-.16,-.12],aR:[1.1,1.4,0,.9],s:[-.25,-1.1,0],aL:[1.75,.05,0,.1]},"o"],[1,{bow:0,s:[0,0,0],n:[0,0,0],h:[0,0,0]}])]},{hold:{aR:[.25,.28,0,.75],aL:[.25,.28,0,.75],wR:[.2,0,0],wL:[.2,0,0]},run:{aR:[.3,.3,0,1],aL:[.3,.3,0,1]},lean:.2,wide:.05,atk:[1,-1].map(s=>Dt(.62,.42,[0,{}],[.28,{s:[-.22,-.7*s,0],h:[0,-.02,-.08],n:[0,.6*s,0],[s>0?"aR":"aL"]:[2.7,.55,0,1.4],[s>0?"wR":"wL"]:[.3,0,0],[s>0?"aL":"aR"]:[1.3,.2,0,.3]},"o"],[.44,{s:[.42,.7*s,0],h:[0,-.06,.12],n:[-.2,-.5*s,0],[s>0?"aR":"aL"]:[1,-.1,0,.1],[s>0?"wR":"wL"]:[-.7,0,0],[s>0?"aL":"aR"]:[-.5,.5,0,.6]},"i"],[.6,{[s>0?"aR":"aL"]:[.2,-.35,0,.3],s:[.45,.8*s,0]},"o"],[1,{s:[0,0,0],h:[0,0,0],n:[0,0,0]}])),sk:[Dt(.6,.4,[0,{}],[.3,{s:[-.1,-.9,0],aR:[1.2,.9,0,.8],aL:[1.2,-.5,0,.8],n:[0,.7,0]},"o"],[.43,{s:[.3,.9,0],aR:[1.5,-.3,0,.1],aL:[1.3,.8,0,.1],n:[-.1,-.6,0],h:[0,-.05,.1]},"i"],[1,{s:[0,0,0],n:[0,0,0],h:[0,0,0]}]),Dt(.75,.5,[0,{}],[.38,{s:[-.45,0,0],h:[0,.02,-.06],n:[-.4,0,0],aR:[3,.3,0,.7],aL:[3,.3,0,.7],wR:[.6,0,0],wL:[.6,0,0]},"o"],[.52,{s:[.7,0,0],h:[0,-.1,.12],n:[-.5,0,0],aR:[.9,-.05,0,.1],aL:[.9,-.05,0,.1],wR:[-.7,0,0],wL:[-.7,0,0]},"i"],[1,{s:[0,0,0],n:[0,0,0],h:[0,0,0]}]),Dt(.9,.55,[0,{g:[0,null,0,0]}],[.3,{h:[0,-.18,0],s:[.4,-.4,0],aR:[-.7,.4,0,.8],aL:[-.7,.4,0,.8]},"o"],[.54,{h:[0,.04,0],g:[0,null,0,.28],s:[-.4,0,0],n:[-.3,0,0],aR:[3,.4,0,.3],aL:[3,.4,0,.3]},"o"],[.64,{h:[0,-.16,0],g:[0,null,0,0],s:[.6,0,0],aR:[.8,.2,0,.1],aL:[.8,.2,0,.1]},"i"],[1,{h:[0,0,0],s:[0,0,0],n:[0,0,0]}])]},{hold:{...Mi(.55,.05,-.3,1.1,.42),wR:[.5,0,.25]},run:{...Mi(.45,.1,-.3,1.25,.42),wR:[.6,0,.4]},lean:.2,wide:.07,heavy:1,atk:[Dt(.85,.44,[0,{}],[.32,{s:[-.1,-1,.1],h:[0,-.03,-.06],n:[0,.8,0],...Mi(1.5,.9,0,1,.1),wR:[.4,0,.2]},"o"],[.47,{s:[.35,.9,-.1],h:[0,-.1,.12],n:[0,-.6,0],...Mi(1.25,-.6,0,.15,.1),wR:[-.9,0,0]},"i"],[.64,{s:[.35,1.15,-.1],...Mi(.7,-.95,0,.5,0)},"o"],[1,{s:[0,0,0],h:[0,0,0],n:[0,0,0]}]),Dt(.85,.44,[0,{}],[.32,{s:[-.4,.15,0],h:[0,.02,-.08],n:[-.2,0,0],...Mi(2.9,.1,0,.9,.3),wR:[.3,0,0]},"o"],[.47,{s:[.75,0,0],h:[0,-.14,.12],n:[-.5,0,0],...Mi(.85,.02,0,.12,.3),wR:[-.75,0,0]},"i"],[.6,{s:[.8,0,0],h:[0,-.15,.12]},"o"],[1,{s:[0,0,0],h:[0,0,0],n:[0,0,0]}])],sk:[Dt(.6,.4,[0,{}],[.4,{h:[0,-.24,.05],s:[.75,.2,0],n:[-.1,0,0],aL:[1.2,.1,0,.2],aR:[-.5,.4,0,.6],lL:[.9,.1,0,1],lR:[-.6,.1,0,1]},"o"],[.55,{h:[0,-.24,.05],aL:[1,.1,0,.3],s:[.8,.2,0]}],[1,{h:[0,0,0],s:[0,0,0]}]),Dt(.6,.2,[0,{}],[.2,{s:[.5,-.4,0],h:[0,-.1,0],...Mi(1.35,.1,0,1.2,.3),wR:[.7,0,1.2],n:[-.4,.3,0]},"o"],[.7,{s:[.55,-.4,0],h:[0,-.1,.05]}],[1,{s:[0,0,0],h:[0,0,0]}]),Dt(1,.45,[0,{}],[.28,{s:[.5,0,0],h:[0,-.14,0],aR:[.4,.3,0,1.4],aL:[.4,.3,0,1.4],n:[.3,0,0]},"o"],[.46,{s:[-.5,0,0],h:[0,.02,.04],aR:[.9,1.4,0,.7],aL:[.9,1.4,0,.7],n:[-.7,0,0]},"b"],[.8,{s:[-.45,.05,0],aR:[.95,1.45,0,.75],aL:[.95,1.45,0,.75],n:[-.65,0,.06]}],[1,{s:[0,0,0],h:[0,0,0],n:[0,0,0]}])]},{hold:{aR:[.25,.42,0,.7],aL:[.25,.42,0,.7],s:[.16,0,0],n:[-.16,0,0]},run:{aR:[.2,.5,0,.7],aL:[.2,.5,0,.7]},lean:.26,wide:.1,heavy:1.4,atk:[1,-1].map(s=>Dt(.9,.42,[0,{}],[.28,{s:[.05,-.85*s,0],h:[0,-.06,-.08],n:[-.1,.7*s,0],[s>0?"aR":"aL"]:[-.5,.6,0,1.7],[s>0?"aL":"aR"]:[1,.3,0,1.2]},"o"],[.44,{s:[.35,.9*s,0],h:[0,-.1,.16],n:[-.3,-.6*s,0],[s>0?"aR":"aL"]:[1.5,-.15,0,.05],[s>0?"aL":"aR"]:[-.6,.5,0,1.3]},"i"],[.6,{[s>0?"aR":"aL"]:[1.35,-.3,0,.3]},"o"],[1,{s:[.16,0,0],h:[0,0,0],n:[-.16,0,0]}])),sk:[Dt(.6,.4,[0,{}],[.3,{s:[-.1,-.7,0],aR:[2.4,.6,0,1],n:[0,.6,0]},"o"],[.42,{s:[.45,.6,0],aR:[1.45,0,0,0],h:[0,-.08,.12],n:[-.3,-.4,0]},"i"],[.7,{aR:[.9,.3,0,1.4],s:[.1,-.3,0]}],[1,{s:[.16,0,0],h:[0,0,0],n:[-.16,0,0]}]),Dt(.75,.42,[0,{}],[.3,{h:[0,-.22,0],s:[.8,0,0],aR:[.7,.3,0,.2],aL:[.7,.3,0,.2],n:[-.2,0,0]},"o"],[.5,{h:[0,.02,0],s:[-.3,0,0],aR:[2.6,.5,0,.4],aL:[2.6,.5,0,.4],n:[-.3,0,0]},"b"],[.7,{s:[-.25,0,0],aR:[2.5,.5,0,.4],aL:[2.5,.5,0,.4]}],[1,{s:[.16,0,0],h:[0,0,0],n:[-.16,0,0]}]),Dt(1.1,.5,[0,{g:[0,null,0,0]}],[.36,{g:[0,null,0,.34],h:[0,0,0],s:[-.5,0,0],n:[-.4,0,0],aR:[3,.3,0,.5],aL:[3,.3,0,.5],lL:[.5,.2,0,1.2],lR:[.2,.2,0,1.3]},"o"],[.5,{g:[0,null,0,0],h:[0,-.22,.05],s:[.95,0,0],n:[-.6,0,0],aR:[.75,.15,0,.05],aL:[.75,.15,0,.05],lL:[.4,.25,0,.2],lR:[.2,.25,0,.2]},"i"],[.75,{h:[0,-.2,.05],s:[.9,0,0]}],[1,{s:[.16,0,0],h:[0,0,0],n:[-.16,0,0]}])]},{hold:{aR:[.2,.28,0,.9],wR:[.2,0,0],aL:[.7,.35,0,.9],wL:[-1.5,0,0]},run:{aR:[.1,.35,0,1.1],aL:[.7,.4,0,1],wL:[-1.6,0,0]},lean:.18,wide:.06,heavy:1.1,atk:[Dt(.85,.44,[0,{}],[.3,{s:[-.05,-.8,0],n:[0,.6,0],aR:[2,.9,0,.9],wR:[.5,0,0],h:[0,-.02,-.05]},"o"],[.46,{s:[.3,.7,0],n:[-.1,-.5,0],aR:[1.1,-.4,0,.15],wR:[-.7,0,0],h:[0,-.08,.1]},"i"],[1,{s:[0,0,0],n:[0,0,0],h:[0,0,0]}]),Dt(.85,.44,[0,{}],[.3,{s:[0,.8,0],n:[0,-.6,0],aL:[.3,1,0,.9],wL:[-1.2,0,0],h:[0,-.02,-.05]},"o"],[.46,{s:[.3,-.7,0],n:[-.1,.5,0],aL:[1.5,-.35,0,.1],wL:[-.6,0,0],h:[0,-.08,.1]},"i"],[1,{s:[0,0,0],n:[0,0,0],h:[0,0,0]}])],sk:[Dt(.7,.42,[0,{}],[.28,{s:[-.4,-.5,0],n:[-.1,.4,0],aR:[3.1,.4,0,1.2],wR:[.9,0,0]},"o"],[.43,{s:[.5,.3,0],n:[-.4,-.2,0],aR:[1.3,.05,0,.1],wR:[-1.1,0,0],h:[0,-.08,.1]},"i"],[.8,{s:[-.2,-.3,0],aR:[1.6,.3,0,1.5],wR:[-.4,0,0],h:[0,-.05,-.08]},"o"],[1,{s:[0,0,0],n:[0,0,0],h:[0,0,0]}]),Dt(.7,.35,[0,{g:[0,0,0,0]}],[.2,{h:[0,-.14,0],s:[.3,-.6,0],aR:[.8,1,0,.6]},"o"],[.65,{g:[0,hi,0,0],h:[0,-.06,0],s:[.1,.3,0],aR:[1.2,1.4,0,.1],aL:[1.2,1.4,0,.2]}],[1,{g:[0,hi,0,0],s:[0,0,0],h:[0,0,0]}]),Dt(1.1,.5,[0,{}],[.35,{h:[0,-.16,0],s:[.45,.2,0],aL:[.5,.2,0,1.1],n:[.2,0,0]},"o"],[.52,{h:[0,.02,0],s:[-.35,-.1,0],aL:[2.95,.15,0,.1],wL:[-3,0,0],aR:[.8,1.2,0,.4],n:[-.55,.1,0]},"b"],[.85,{s:[-.3,-.1,0],aL:[2.9,.18,0,.12],wL:[-3,0,0]}],[1,{s:[0,0,0],n:[0,0,0],h:[0,0,0]}])]},{hold:{aR:[.35,.35,0,1],aL:[.35,.35,0,1],h:[0,-.05,0],s:[.24,0,0],n:[-.24,0,0]},run:{aR:[-.9,.35,0,.35],aL:[-.9,.35,0,.35]},lean:.52,sneak:1,atk:[Dt(.6,.4,[0,{}],[.25,{s:[.1,-.8,0],aR:[1.6,1.1,0,.8],aL:[.6,.2,0,1.4],n:[-.1,.6,0]},"o"],[.42,{s:[.45,.8,0],aR:[1.2,-.65,0,.3],aL:[-.4,.6,0,.8],n:[-.4,-.5,0],h:[0,-.12,.14]},"i"],[1,{s:[.24,0,0],h:[0,-.05,0],n:[-.24,0,0]}]),Dt(.6,.4,[0,{}],[.25,{s:[.1,.8,0],aL:[1.6,1.1,0,.8],aR:[.6,.2,0,1.4],n:[-.1,-.6,0]},"o"],[.42,{s:[.45,-.8,0],aL:[1.2,-.65,0,.3],aR:[-.4,.6,0,.8],n:[-.4,.5,0],h:[0,-.12,.14]},"i"],[1,{s:[.24,0,0],h:[0,-.05,0],n:[-.24,0,0]}]),Dt(.6,.4,[0,{}],[.25,{s:[-.2,0,0],aR:[2.3,1,0,.8],aL:[2.3,1,0,.8]},"o"],[.42,{s:[.6,0,0],aR:[.9,-.6,0,.3],aL:[.9,-.6,0,.3],n:[-.5,0,0],h:[0,-.14,.14]},"i"],[1,{s:[.24,0,0],h:[0,-.05,0],n:[-.24,0,0]}])],sk:[Dt(.5,.38,[0,{}],[.28,{s:[.1,-.9,0],aR:[1.3,1,0,1.6],n:[-.1,.8,0]},"o"],[.4,{s:[.35,.7,0],aR:[1.4,.2,0,0],n:[-.3,-.4,0],h:[0,-.1,.1]},"i"],[1,{s:[.24,0,0],h:[0,-.05,0]}]),Dt(.55,.3,[0,{sq:-.25}],[.28,{sq:0,s:[-.3,0,0],aR:[2.8,.5,0,1.2],aL:[2.8,.5,0,1.2],g:[0,null,0,.12]},"o"],[.44,{s:[.75,0,0],aR:[.8,-.2,0,.1],aL:[.8,-.2,0,.1],n:[-.6,0,0],h:[0,-.16,.1],g:[0,null,0,0]},"i"],[1,{s:[.24,0,0],h:[0,-.05,0]}]),Dt(.8,.45,[0,{g:[0,0,0,0]}],[.3,{h:[0,-.2,0],s:[.6,-.5,0],aR:[.8,-.5,0,1.4],aL:[.8,-.5,0,1.4],n:[.2,0,0]},"o"],[.62,{g:[0,hi,0,.1],h:[0,0,0],s:[-.1,0,0],aR:[1.3,1.5,0,.1],aL:[1.3,1.5,0,.1],n:[-.3,0,0]}],[1,{g:[0,hi,0,0],s:[.24,0,0],h:[0,-.05,0]}])]},{hold:{aR:[.15,.25,0,.7],wR:[.9,0,.2],aL:[.1,.25,0,.6]},run:{aR:[.4,.3,0,1.5],wR:[1,0,.5]},lean:.2,wide:.04,bounce:1.3,atk:[nh(.75,[1.9,1,0,.9],[1.1,-.6,0,.15],1),Dt(.75,.44,[0,{}],[.3,{s:[-.3,-.3,0],aR:[3,.3,0,.9],wR:[.3,0,0],h:[0,.02,-.06],aL:[1.2,.3,0,.4],n:[-.2,.2,0]},"o"],[.46,{s:[.6,.35,0],aR:[.9,0,0,.1],wR:[-.8,0,0],h:[0,-.12,.12],aL:[-.6,.5,0,.5],n:[-.45,-.2,0]},"i"],[1,{s:[0,0,0],h:[0,0,0],n:[0,0,0]}])],sk:[Dt(.6,.4,[0,{}],[.38,{h:[0,-.2,.06],s:[.75,.2,0],aL:[1.2,.1,0,.2],aR:[-.6,.5,0,.6],lL:[.9,.1,0,1],lR:[-.6,.1,0,1]},"o"],[.6,{h:[0,-.18,.06],s:[.7,.2,0]}],[1,{h:[0,0,0],s:[0,0,0]}]),Dt(.6,.38,[0,{}],[.3,{s:[0,.4,0],aL:[.9,.4,0,1.9],n:[0,-.3,0]},"o"],[.42,{s:[.2,-.5,0],aL:[1.55,.05,0,0],n:[-.1,.4,0],h:[0,-.05,.08]},"b"],[.75,{aL:[1.5,.05,0,.05],s:[.2,-.5,0]}],[1,{s:[0,0,0],n:[0,0,0],h:[0,0,0]}]),Dt(.9,.55,[0,{g:[0,null,0,0]}],[.3,{h:[0,-.2,0],s:[.4,0,0],aR:[-.5,.4,0,.6],aL:[-.5,.4,0,.6]},"o"],[.55,{g:[0,null,0,.7],h:[0,0,0],s:[-.3,0,0],aR:[3,.2,0,.1],aL:[2.6,.5,0,.3],lL:[.9,.1,0,1.4],lR:[.2,.1,0,.8]},"o"],[1,{g:[0,null,0,0],s:[0,0,0]}])]},{hold:{aR:[.55,.22,0,1.5],wR:[-.95,0,.3],aL:[.15,.3,0,.5]},run:{aR:[.5,.3,0,1.6],wR:[-1.05,0,.3],aL:[-.3,.45,0,.5]},lean:.12,light:1,atk:[Dt(.7,.44,[0,{}],[.3,{s:[0,-.7,0],n:[0,.6,0],aR:[1.2,.8,0,1.6],wR:[-1,0,0],aL:[1.2,.2,0,.3]},"o"],[.46,{s:[.2,.6,0],n:[-.1,-.5,0],aR:[1.45,-.1,0,.1],wR:[-1.5,0,0],aL:[-.4,.7,0,.4],h:[0,-.04,.1]},"b"],[1,{s:[0,0,0],n:[0,0,0],h:[0,0,0]}]),Dt(.7,.44,[0,{g:[0,0,0,0]}],[.45,{g:[0,ts,0,.04],aR:[1.4,.9,0,.3],wR:[-.9,0,0],aL:[1,1.1,0,.3]}],[.8,{g:[0,hi,0,0],aR:[1.3,.1,0,.4]},"o"],[1,{g:[0,hi,0,0]}])],sk:[Dt(.65,.42,[0,{}],[.3,{s:[-.1,-1,0],n:[0,.8,0],aR:[1.4,1.2,0,.8],wR:[-.6,0,0],aL:[1.1,-.2,0,.6]},"o"],[.46,{s:[.25,.9,0],n:[-.1,-.7,0],aR:[1.4,-.6,0,.1],wR:[-1.2,0,0],aL:[.3,1.2,0,.3],h:[0,-.05,.08]},"i"],[1,{s:[0,0,0],n:[0,0,0],h:[0,0,0]}]),Dt(.6,.15,[0,{g:[0,0,0,0]}],[.45,{g:[.2,ts,0,.4],aR:[2.9,.15,0,.1],wR:[-1.4,0,0],aL:[.6,1.2,0,.3],lL:[.3,.1,0,.9],lR:[-.4,.1,0,.6],n:[-.2,0,0]},"o"],[1,{g:[0,hi,0,0],lL:[0,0,0,0],lR:[0,0,0,0]}]),Dt(1.2,.5,[0,{g:[0,0,0,0]}],[.25,{h:[0,-.15,0],s:[.3,0,0],aR:[.8,.1,0,1.4],aL:[.8,.1,0,1.4]},"o"],[.55,{g:[0,hi,0,.75],h:[0,0,0],s:[-.25,0,0],n:[-.35,0,0],aR:[3,.1,0,.05],wR:[-1.45,0,0],aL:[1.2,1.4,0,.2],lL:[.2,.1,0,.8],lR:[-.3,.1,0,.4]},"o"],[.8,{g:[0,hi*1.5,0,.6]},"l"],[1,{g:[0,hi*2,0,0],s:[0,0,0],lL:[0,0,0,0],lR:[0,0,0,0]},"i"])]},{hold:{aR:[.15,.35,0,.45],wR:[-.85,.35,0],aL:[.1,.22,0,.6],h:[0,-.04,0],s:[.14,-.2,0],n:[-.1,.2,0]},run:{aR:[-.9,.3,0,.2],wR:[.5,0,0],aL:[-.8,.3,0,.3]},lean:.5,sneak:1,atk:[nh(.62,[2.2,1.1,0,.8],[.8,-.7,0,.1],1,{wa:[.5,0,0],wb:[-.4,0,0]}),Dt(.62,.42,[0,{}],[.26,{s:[.2,.9,0],n:[-.1,-.7,0],aR:[.8,-.9,0,1.1],wR:[.2,0,0],h:[0,-.1,0]},"o"],[.44,{s:[.05,-.9,0],n:[0,.7,0],aR:[1.7,1.2,0,.05],wR:[-.4,0,0],h:[0,-.04,.12],aL:[-.6,.5,0,.7]},"i"],[.6,{aR:[2,1.4,0,.1]},"o"],[1,{s:[.14,-.2,0],h:[0,-.04,0],n:[-.1,.2,0]}]),Dt(.7,.44,[0,{g:[0,0,0,0]}],[.22,{h:[0,-.16,0],s:[.4,.8,0],aR:[.7,-.8,0,.9],wR:[.2,0,0]},"o"],[.5,{g:[0,-hi,0,.16],h:[0,0,.06],s:[.1,-.3,0],aR:[1.45,.9,0,.05],wR:[-.6,0,0],aL:[1.2,1.2,0,.3]}],[1,{g:[0,-hi,0,0],h:[0,-.04,0],s:[.14,-.2,0]}])],sk:[Dt(.45,.36,[0,{}],[.26,{s:[0,.7,0],n:[0,-.6,0],aL:[1.2,-.5,0,1.9]},"o"],[.38,{s:[.2,-.7,0],n:[-.1,.5,0],aL:[1.5,.35,0,0],h:[0,-.06,.08]},"i"],[1,{s:[.14,-.2,0],h:[0,-.04,0],n:[-.1,.2,0]}]),Dt(.5,.2,[0,{sq:0}],[.25,{aL:[1.2,-.25,0,1.7],aR:[1,-.2,0,1.9],wR:[.6,0,0],h:[0,-.12,0],s:[.25,0,0],n:[.1,0,0],sq:-.12},"o"],[.7,{sq:.05,h:[0,-.06,0]}],[1,{sq:0,h:[0,-.04,0],s:[.14,-.2,0]}]),Dt(.9,.4,[0,{}],[.34,{h:[0,-.24,-.05],s:[.55,.9,0],n:[-.4,-.7,0],aR:[.5,-.8,0,.9],wR:[-1.6,0,0],aL:[-.2,.2,0,.9],lL:[1,.15,0,.8],lR:[-.8,.15,0,.8]},"o"],[.46,{h:[0,-.16,.2],s:[.35,-1,0],n:[-.3,.8,0],aR:[1.55,1.3,0,0],wR:[-.2,0,0],aL:[-.9,.5,0,.2]},"i"],[.8,{h:[0,-.15,.16],s:[.35,-1.05,0],aR:[1.5,1.4,0,.05]}],[1,{h:[0,-.04,0],s:[.14,-.2,0],n:[-.1,.2,0]}])]},{hold:{aR:[.25,.28,0,.95],wR:[0,0,.15],aL:[.2,.3,0,.9]},run:{aR:[.3,.35,0,1.2],aL:[.1,.35,0,.9]},lean:.13,light:.6,atk:[Dt(.72,.44,[0,{}],[.3,{s:[-.05,-.8,0],n:[0,.7,0],aR:[1.9,.9,0,1],wR:[-.2,0,0],aL:[.9,.5,0,.9]},"o"],[.46,{s:[.25,.7,0],n:[-.1,-.5,0],aR:[1.3,-.4,0,.1],wR:[-1.3,0,0],aL:[.1,.9,0,.5],h:[0,-.05,.08]},"i"],[1,{s:[0,0,0],n:[0,0,0],h:[0,0,0]}]),Dt(.72,.44,[0,{}],[.3,{s:[.1,.8,0],n:[0,-.7,0],aR:[.8,-.7,0,1],wR:[-.6,0,0],h:[0,-.06,0]},"o"],[.46,{s:[0,-.8,0],n:[0,.6,0],aR:[1.7,.9,0,.1],wR:[-1.2,0,0],h:[0,0,.08]},"i"],[1,{s:[0,0,0],n:[0,0,0],h:[0,0,0]}])],sk:[Dt(.7,.42,[0,{}],[.3,{h:[0,-.14,0],s:[.4,1,0],n:[-.2,-.8,0],aR:[.5,-.8,0,.5],wR:[-1,0,0]},"o"],[.5,{h:[0,-.02,.08],s:[0,-.9,0],n:[-.1,.7,0],aR:[1.6,1,0,0],wR:[-1.1,0,0],aL:[-.3,.9,0,.4]},"i"],[.7,{aR:[2,1.2,0,.1],s:[-.1,-1,0]},"o"],[1,{s:[0,0,0],n:[0,0,0],h:[0,0,0]}]),Dt(.75,.46,[0,{}],[.32,{s:[-.4,0,0],n:[-.3,0,0],aR:[2.9,.1,0,.8],wR:[.2,0,0],aL:[2.6,0,0,1],h:[0,.03,-.04]},"o"],[.48,{s:[.65,0,0],n:[-.45,0,0],aR:[.95,0,0,.1],wR:[-1.4,0,0],aL:[.9,-.2,0,.3],h:[0,-.14,.08]},"i"],[.7,{s:[.6,0,0],h:[0,-.14,.08]}],[1,{s:[0,0,0],n:[0,0,0],h:[0,0,0]}]),Dt(1.1,.5,[0,{g:[0,0,0,0]}],[.2,{h:[0,-.16,0],s:[.3,.8,0],aR:[.8,-.5,0,.6],wR:[-1,0,0]},"o"],[.52,{g:[0,-hi,0,.15],h:[0,0,0],s:[0,-.4,0],aR:[1.45,1.1,0,0],wR:[-1.2,0,0],aL:[1.2,1.2,0,.2]}],[.62,{s:[.45,0,0],g:[0,-hi,0,0],aR:[1.5,0,0,0],wR:[-1.4,0,0],h:[0,-.1,.1],n:[-.4,0,0]},"i"],[1,{g:[0,-hi,0,0],s:[0,0,0],n:[0,0,0],h:[0,0,0]}])]},{hold:{aR:[.15,.32,0,.7],wR:[.35,0,.1],aL:[.05,.42,0,.5],s:[-.04,0,0]},run:{aR:[.3,.4,0,1.3],wR:[.6,0,.3],aL:[.1,.45,0,.6]},lean:.14,wide:.06,heavy:1.2,atk:[nh(.9,[1.9,1.1,0,.8],[1.05,-.5,0,.15],1),Dt(.9,.46,[0,{}],[.32,{s:[-.35,-.2,0],n:[-.2,.2,0],...Mi(2.9,.15,0,.9,.3),wR:[.3,0,0],h:[0,.02,-.06]},"o"],[.48,{s:[.7,.1,0],n:[-.5,0,0],...Mi(.9,0,0,.1,.3),wR:[-.75,0,0],h:[0,-.14,.12]},"i"],[.62,{s:[.72,.1,0],h:[0,-.15,.12]},"o"],[1,{s:[-.04,0,0],n:[0,0,0],h:[0,0,0]}])],sk:[Dt(.8,.45,[0,{}],[.3,{s:[-.2,0,0],...Mi(1.5,.1,0,1.7,.4),wR:[1,0,0],h:[0,.02,0],n:[-.2,0,0]},"o"],[.46,{s:[.35,0,0],...Mi(.8,.05,0,.9,.4),wR:[-.1,0,0],h:[0,-.16,.05],n:[-.3,0,0]},"i"],[.72,{h:[0,-.15,.05],s:[.33,0,0]}],[1,{s:[-.04,0,0],n:[0,0,0],h:[0,0,0]}]),Dt(.8,.42,[0,{g:[0,0,0,0]}],[.24,{s:[.2,-.9,0],aR:[1.2,1.1,0,.4],wR:[-.5,0,0],h:[0,-.1,0]},"o"],[.6,{g:[0,hi,0,0],s:[.15,.4,0],aR:[1.35,.9,0,.05],wR:[-1.1,0,0],aL:[1,1.2,0,.3],h:[0,-.1,0]}],[1,{g:[0,hi,0,0],s:[-.04,0,0],h:[0,0,0]}]),Dt(1.2,.5,[0,{g:[0,null,0,0]}],[.18,{h:[0,-.22,0],s:[.5,0,0],...Mi(.3,.2,0,.9,.4)},"o"],[.45,{g:[0,null,0,.6],h:[0,0,0],s:[-.5,0,0],n:[-.2,0,0],...Mi(3.05,.1,0,.8,.3),wR:[.4,0,0],lL:[1,.1,0,1.4],lR:[.1,.1,0,1]},"o"],[.54,{g:[0,null,0,0],h:[0,-.22,.1],s:[.85,0,0],n:[-.6,0,0],...Mi(.8,0,0,.1,.3),wR:[-.75,0,0],lL:[.5,.15,0,.5],lR:[-.4,.15,0,.5]},"i"],[.78,{h:[0,-.2,.1],s:[.8,0,0]}],[1,{s:[-.04,0,0],n:[0,0,0],h:[0,0,0]}])]}],wa={melee:{hold:{aR:[.5,.3,0,.9],wR:[.2,0,0],aL:[.7,.15,0,1.1]},run:{aR:[.4,.35,0,1],aL:[.7,.15,0,1.2]},lean:.14,bounce:1.4,atk:[nh(.8,[2.1,.9,0,.9],[.9,-.4,0,.1],1)]},super:{hold:{...Mi(.5,.1,-.2,1.1,.42),wR:[.6,0,.2]},run:{...Mi(.45,.1,-.2,1.2,.42),wR:[.7,0,.3]},lean:.16,heavy:1.3,wide:.05,atk:[Dt(.95,.46,[0,{}],[.32,{s:[-.4,0,0],...Mi(2.9,.1,0,.9,.3),wR:[.3,0,0]},"o"],[.48,{s:[.7,0,0],...Mi(.9,0,0,.1,.3),wR:[-.7,0,0],h:[0,-.12,.1]},"i"],[1,{s:[0,0,0],h:[0,0,0]}])]},ranged:{hold:{aR:[.3,.25,0,1],wR:[.1,0,0],aL:[.1,.25,0,.6]},run:{aR:[.3,.3,0,1.1]},lean:.1,bounce:1.3,atk:[Dt(.8,.46,[0,{}],[.34,{s:[-.2,-.5,0],aR:[2.7,.4,0,.8],wR:[-.2,0,0],n:[-.1,.4,0]},"o"],[.48,{s:[.4,.4,0],aR:[1.3,0,0,.1],wR:[-1,0,0],n:[-.3,-.3,0],h:[0,-.05,.08]},"i"],[1,{s:[0,0,0],h:[0,0,0]}])]}};wa.mech={hold:{aR:[.2,.35,0,.8],aL:[.2,.35,0,.8],s:[.1,0,0]},run:{aR:[.2,.4,0,.9],aL:[.2,.4,0,.9]},lean:.16,heavy:1.8,wide:.08,atk:fr[3].atk,sk:fr[3].sk};for(let s of[...fr,...Object.values(wa)])s.holdP=wp(s.hold),s.runP=wp(s.run||{});var rh=new Li,uf=new Li,sh=new Xn,pf=new O,Ma=new O,Dr=new O,Qn=new O,A_=new O(1,0,0),lE=new O(0,1,0),Ep=new O(0,0,1),Rp=[new Li().setFromAxisAngle(Ep,-ts/4),new Li().setFromAxisAngle(Ep,ts/4)],Tp=Rp.map(s=>s.clone().invert()),Yi=(s,t,e,i,n="YXZ")=>s&&s.quaternion.setFromEuler(sh.set(t,e,i,n)),_n=class{constructor(t,e){this.f=t,this.B=t.B,this.M=e,this.p=new Float32Array(To),this.off=new Float32Array(To),this.last=new Float32Array(To),this.t=Math.random()*9,this.ph=0,this.mv=0,this.act=null,this.fade=0,this.flinch=0,this.lod=0,this.sp=R_(t),this.root=t.B.root,this.hipY=t.B.hips?t.B.hips.position.y:0,this.str=t.B.string?t.B.string.position.clone():null}play(t,e={}){this.act={cl:t,t:0,r:1,...e},this.jolt(e.blend??.09)}stop(t=.16){this.act&&(this.act=null,this.jolt(t))}jolt(t){this.fade=1,this.fs=1/t,this.off.set(this.last),this.jl=1}step(t,{mv:e=0,spd:i=0,scale:n=1}={}){var d;let r=this.p,a=this.M,o=this.act;this.t+=t,this.mv+=(e-this.mv)*Math.min(1,t*14);let l=this.mv,c=a.heavy||1;r.fill(0);let h=Math.sin(this.t*2.1/Math.sqrt(c));Sp(r,a.holdP),r[1]+=h*.006-.004,r[6]+=h*.022,r[9]-=h*.018,r[12]+=h*.03,r[19]+=h*.025,r[13]+=h*.015,r[20]+=h*.015;let f=a.wide||.02;if(r[27]+=f,r[32]+=f,l>.01){this.ph=(this.ph+t*(i||5)/n/(a.sneak?1.55:1.32)*ts)%hi;let p=this.ph,u=Math.sin(p),x=Math.cos(p),m=a.lean||.15;Sp(r,a.runP,l);let g=a.sneak?.95:a.light?.7:.82,v=(_,M)=>{let w=Math.sin(M),y=Math.cos(M);r[_]+=l*(w*g+.12),r[_+3]+=l*(.25+.95*Math.max(0,y)+.1*Math.max(0,-w)),r[_+4]+=l*(.25*w-.3*Math.max(0,y))};v(26,p),v(31,p+ts),r[1]+=l*(Math.abs(x)*.055*(a.bounce||1)-.035),r[3]+=l*m*.35,r[6]+=l*m*.65,r[9]-=l*m*.8,r[4]-=l*u*.12,r[7]+=l*u*.26,r[10]-=l*u*.16,r[5]+=l*x*.03,r[8]-=l*x*.05;let b=a.sneak?.1:.55/c;r[12]-=l*u*b,r[19]+=l*u*b}if(o){o.t+=t*o.r;let p=o.at!=null?o.at:o.t/o.cl.d;o.loop&&(p%=1);let u=p>=1&&!o.hold&&!o.loop&&o.at==null;v_(o.cl,Math.min(1,p),r,1),l>.3&&!o.solid&&(r[1]=r[1]*.5),u&&this.stop(.18)}if(this.jl){for(let p=0;p<To;p++)this.off[p]-=r[p];this.off[44]=Math.abs(this.off[44])>5?0:this.off[44],this.jl=0}if(this.fade>0){this.fade=Math.max(0,this.fade-t*this.fs);let p=Ms(this.fade);for(let u=0;u<To;u++)r[u]+=this.off[u]*p}if(this.last.set(r),this.flinch>0){this.flinch=Math.max(0,this.flinch-t*6);let p=this.flinch*this.flinch;r[6]-=.16*p,r[9]-=.18*p,r[2]-=.03*p}this.apply(),(d=this.sp)==null||d.step(t)}apply(){let t=this.p,e=this.B,i=x_(-t[1],0,.3),n=0;i>.002&&(n=Math.acos(1-i/.47)),e.root.position.y=t[46],Yi(e.root,t[43],t[44],t[45]),e.root.position.z=t[43]<-.8?(t[43]+.8)*-.5:0,e.hips.position.set(t[0],this.hipY+t[1],t[2]);let r=t[42];e.root.scale.set(1-r*.5,1+r,1-r*.5),Yi(e.hips,t[3],t[4],t[5]),Yi(e.spine,t[6]*.45,t[7]*.45,t[8]*.45),Yi(e.chest,t[6]*.55,t[7]*.55,t[8]*.55),Yi(e.head,t[9],t[10],t[11]);for(let a=0;a<2;a++){let o=a?"R":"L",l=a?19:12,c=a?-1:1,h=Rp[a],f=Tp[a];rh.setFromEuler(sh.set(-t[l],c*t[l+2],c*t[l+1],"XZY")),e["arm"+o].quaternion.copy(rh).multiply(h),e["fore"+o].quaternion.copy(f).multiply(uf.setFromAxisAngle(A_,-t[l+3])).multiply(h),e["hand"+o].quaternion.copy(f).multiply(uf.setFromEuler(sh.set(-t[l+4],c*t[l+5],c*t[l+6]))).multiply(h);let d=e["weap"+o],p=a?39:36;d&&d.quaternion.copy(f).multiply(uf.setFromEuler(sh.set(-t[p],c*t[p+1],c*t[p+2]))).multiply(h);let u=a?31:26;Yi(e["leg"+o],-(t[u]+n)-t[3],c*t[u+2],c*t[u+1]-t[5]),Yi(e["shin"+o],t[u+3]+2*n,0,0),Yi(e["foot"+o],-(t[u+4]+n),0,0)}if(e.string){let a=e.string;pf.set(0,0,1).applyQuaternion(Tp[0]),a.position.copy(this.str).addScaledVector(pf,-.42*t[47])}}};function R_(s){let t=[],e=s.B,i=s.meta.tips||{};for(let l in e)if(l.startsWith("sp_")){let c=e[l],h=c.children.find(d=>d.isBone&&d.name.startsWith("sp_")),f;if(h)f=h.position.clone();else{let d=l.replace(/_\d+$/,""),p=i[d]||i[l];if(p){c.updateWorldMatrix(!0,!1);let u=pf.setFromMatrixPosition(c.matrixWorld),x=s.restPos?s.restPos[l]:null;f=x?new O(p[0]-x[0],p[1]-x[1],p[2]-x[2]):new O(0,-.1,0)}else f=new O(0,-.1,0)}f.length()<.01&&f.set(0,-.08,0),t.push({b:c,r:f,l:f.length(),d:f.clone().normalize(),p:null,v:new O})}if(!t.length)return null;let n=new Li,r=new Li,a=new O,o=new O;return{L:t,wind:new O,reset(){for(let l of t)l.p=null},step(l){let c=Math.min(l,.04);for(let h of t){let f=h.b;f.parent.updateWorldMatrix(!0,!1),f.parent.matrixWorld.decompose(a,r,o);let d=o.x;Ma.copy(f.position).applyMatrix4(f.parent.matrixWorld),Dr.copy(h.d).applyQuaternion(r);let p=h.l*d;h.p||(h.p=Ma.clone().addScaledVector(Dr,p),h.v.set(0,0,0)),Qn.copy(Ma).addScaledVector(Dr,p).sub(h.p),Qn.lengthSq()>9&&(h.p.copy(Ma).addScaledVector(Dr,p),h.v.set(0,0,0),Qn.set(0,0,0)),h.v.addScaledVector(Qn,c*150),h.v.y-=c*2.2*d,h.v.addScaledVector(this.wind,c),h.v.multiplyScalar(Math.max(0,1-c*9.5)),h.p.addScaledVector(h.v,c),Qn.copy(h.p).sub(Ma);let u=Qn.length()||1;Qn.multiplyScalar(1/u);let x=Qn.dot(Dr);x<.35&&(Qn.addScaledVector(Dr,.35-x+.2).normalize(),h.v.multiplyScalar(.6)),h.p.copy(Ma).addScaledVector(Qn,p),rh.setFromUnitVectors(Dr,Qn),n.copy(r).invert().multiply(rh).multiply(r),f.quaternion.copy(n),f.updateMatrixWorld(!0)}}}}var ah=class{constructor(t,e={}){this.f=t,this.B=t.B,this.o=e,this.t=Math.random()*9,this.ph=0,this.mv=0,this.a=null,this.dead=0,this.flinch=0,this.rest={};for(let i in t.B)this.rest[i]=t.B[i].position.clone()}play(t,e=.6){this.a={n:t,t:0,d:e}}step(t,{mv:e=0,spd:i=0,scale:n=1}={}){let r=this.B,a=this.o,o=a.heavy||1;this.t+=t,this.mv+=(e-this.mv)*Math.min(1,t*10);let l=this.mv,c=Math.sin(this.t*2/o);this.ph=(this.ph+t*(i||4)/n/(a.stride||.9)*ts)%hi;let h=this.ph,f=c*.008,d=0,p=0,u=c*.03,x=Math.sin(this.t*.7)*.12*(1-l),m=.02+c*.02,g=0,v=0,b=[0,0,0,0],_=[0,0,0,0],M=0,w=[h,h+ts,h+ts,h+hi];for(let S=0;S<4;S++)b[S]=l*Math.sin(w[S])*.55,_[S]=l*Math.max(0,Math.cos(w[S]))*.8;f+=l*Math.abs(Math.sin(h))*.03,d+=l*Math.cos(h*2)*.03,u+=l*Math.sin(h*2)*.05;let y=this.a;if(y){y.t+=t;let S=Math.min(1,y.t/y.d),R=S<.4?Ms(S/.4):S<.52?1-2*((S-.4)/.12)**2:-1+Ms((S-.52)/.48);if(y.n==="bite")p-=R*.12,d-=R*.12,u-=R*.45,m+=S<.46?Ms(S/.4)*.6:.1,b[0]+=R*.3,b[1]+=R*.3;else if(y.n==="slam"){let A=S<.5?Ms(S/.45):Math.max(0,1-((S-.5)/.1)**2);d-=A*.55,M+=A*.25,b[0]+=A*.9,b[1]+=A*.9,_[0]+=A*.9,_[1]+=A*.9,u+=A*.3,S>.55&&(f-=.08*(1-Ms((S-.55)/.45)),u+=.25*(1-Ms((S-.55)/.45))),m+=S>.3&&S<.8?.5:0}else if(y.n==="roar"){let A=Math.sin(Math.min(1,S*1.3)*ts);u-=A*.5,m+=A*.7,d-=A*.08,x+=Math.sin(y.t*40)*.02*A}else if(y.n==="hop"){let A=Math.sin(S*ts);M+=A*.35,d+=(S-.5)*.4,b[2]-=A*.5,b[3]-=A*.5}S>=1&&(this.a=null)}if(this.flinch>0&&(this.flinch=Math.max(0,this.flinch-t*5),u-=this.flinch*.25,p-=this.flinch*.03),this.dead>0){this.dead=Math.min(1,this.dead+t*1.6);let S=this.dead<.6?(this.dead/.6)**2:1;v=S*1.45,f-=S*(this.rest.body.y*.45),u+=S*.3;for(let R=0;R<4;R++)b[R]=S*(R<2?.5:-.4),_[R]=S*.4}r.root.position.y=M,r.body.position.copy(this.rest.body),r.body.position.y+=f,r.body.position.z+=p,Yi(r.body,d,0,v),Yi(r.chest,g,0,0),Yi(r.neck,u*.5,x*.5,0),Yi(r.head,u*.5-d*.5,x*.5,0),r.jaw&&Yi(r.jaw,m,0,0),["lFL","lFR","lBL","lBR"].forEach((S,R)=>{Yi(r[S],-b[R]-d*.9,0,0),Yi(r["s"+S.slice(1)],_[R],0,0)});for(let S=0;S<3;S++)r["tail"+S]&&Yi(r["tail"+S],.05*c,Math.sin(this.t*(a.wag||2.4)-S*.7)*(a.wag?.35:.18),0)}},oh=class{constructor(t){this.f=t,this.B=t.B,this.ph=0,this.a=null,this.t=0,this.flinch=0,this.dead=0,this.rz=t.B.ram?t.B.ram.position.z:0}play(t,e=.8){this.a={t:0,d:e}}step(t,{mv:e=0,spd:i=0,scale:n=1}={}){this.t+=t;let r=this.B;e>.1&&(this.ph+=t*(i||3)/n/.24);for(let a of["wFL","wFR","wBL","wBR"])r[a]&&(r[a].rotation.x=this.ph);if(r.body.rotation.x=e*Math.sin(this.t*13)*.012,r.body.rotation.z=e*Math.sin(this.t*9)*.015+this.dead*.5,this.dead>0&&(this.dead=Math.min(1,this.dead+t*2)),this.a&&r.ram){this.a.t+=t;let a=Math.min(1,this.a.t/this.a.d);r.ram.position.z=this.rz+(a<.4?-Ms(a/.4)*.26:a<.5?-.26+(a-.4)/.1*.62:.36*(1-Ms((a-.5)/.5))),a>=1&&(this.a=null)}}},ur={DEATH:__,WIN:b_,STUN:M_,AIR:w_,DASH:S_,RECALL:E_,STUDY:T_};var C_={crownfall:{lo:[.05,.075,.018],hi:[.52,.5,.13],alt:[.36,.46,.12],fl:[.95,.62,.66],fn:.05},lanterndeep:{lo:[.01,.036,.022],hi:[.17,.34,.15],alt:[.1,.27,.19],fl:[.72,.8,.98],fn:.05},rootwild:{lo:[.02,.06,.012],hi:[.36,.56,.12],alt:[.2,.46,.13],fl:[.98,.66,.2],fn:.04}};function k_(s,t){let e=4021,i=()=>(e=Math.imul(e^e>>>15,2246822519)+2654435769|0,((e^e>>>13)>>>0)/4294967296),n=[],r=[],a=[],o=[];for(let l=0;l<s;l++){let c=l/s*6.2832+i()*.9,h=.03+i()*.13,f=.72+i()*.42,d=.05+i()*.03,p=.16+i()*.34,u=c+(i()-.5)*1.6,x=Math.cos(c)*h,m=Math.sin(c)*h,g=Math.cos(c),v=Math.sin(c),b=-Math.sin(u),_=Math.cos(u),M=i(),w=n.length/3;for(let y=0;y<=t;y++){let S=y/t,R=f*(S-.16*S*S*S),A=p*S*S,k=d*(y===t?0:(1-S)**.55*(.75+.7*S)),U=Math.cos(u),P=Math.sin(u);for(let B of y===t?[0]:[-1,1])n.push(x+g*A+b*k*B,R,m+v*A+_*k*B),r.push(U*.75+b*B*.35,.55,P*.75+_*B*.35),a.push(S,M)}for(let y=0;y<t;y++){let S=w+y*2;y===t-1?o.push(S,S+1,S+2):o.push(S,S+1,S+2,S+1,S+3,S+2)}}return{P:new Float32Array(n),N:new Float32Array(r),B:new Float32Array(a),I:new Uint16Array(o)}}function P_(s,t,e,i,n,r){let a=C_[r.key];return new Ie({side:ci,uniforms:Object.assign({},s,{tB:{value:i.b},tL:{value:i.l},uS:{value:new zt(n.w,n.h)},gLo:{value:new O(...a.lo)},gHi:{value:new O(...a.hi)},gAlt:{value:new O(...a.alt)},gFl:{value:new O(...a.fl)},gFn:{value:a.fn}}),vertexShader:`#include <common>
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
        gl_FragColor=vec4(col,1.); ${e} }`})}function Cp(s,t,e,{meta:i,A:n},r,a,o,l){let c=k_(l.high?7:5,l.high?4:3),h=P_(s,t,e,r,a,o),f=[],d=n.p.a,p=n.k.a,u=i.starts,x=l.dens??1;for(let m=0;m<8;m++){let g=u[m],v=u[m+1]-g;if(!v)continue;let b=null;if(x<.99){b=[];for(let P=g;P<g+v;P++)(p[P*4+2]<50||p[P*4+3]*7%100<x*100)&&b.push(P)}let _=b?b.length:v,M=new Int16Array(_*2),w=new Uint8Array(_*4),y=99,S=-99,R=99,A=-99;for(let P=0;P<_;P++){let B=b?b[P]:g+P;M[P*2]=d[B*2],M[P*2+1]=d[B*2+1];for(let z=0;z<4;z++)w[P*4+z]=p[B*4+z];let Y=M[P*2]/500,q=M[P*2+1]/500;y=Math.min(y,Y),S=Math.max(S,Y),R=Math.min(R,q),A=Math.max(A,q)}let k=new cs;k.instanceCount=_,k.setAttribute("position",new oe(c.P,3)),k.setAttribute("normal",new oe(c.N,3)),k.setAttribute("blade",new oe(c.B,2)),k.setIndex(new oe(c.I,1)),k.setAttribute("iP",new $s(M,2,!0)),k.setAttribute("iK",new $s(w,4,!0)),k.boundingSphere=new pi(new O((y+S)/2,.5,(R+A)/2),Math.hypot(S-y,A-R)/2+1);let U=new be(k,h);U.matrixAutoUpdate=!1,U.renderOrder=0,U.name="grass"+m,f.push(U)}return f}var Un=O,bn=[{key:"crownfall",sun:[1,.8,.56],sunK:1.55,ind:1,fog:[.93,.78,.76],fogY:[-1.2,-6.8],exposure:.92,sky:[[-1,.98,.8,.72],[-.05,1.05,.84,.7],[.12,.92,.8,.84],[1,.36,.52,.92]],disc:9,env:.75,inlay:[.95,.6,.2],below:"cloud",tint:[1,.985,.96],lift:[.012,.008,.02],sat:1.1,rim:[1,.82,.62]},{key:"lanterndeep",sun:[.56,.72,1],sunK:1.25,ind:2.1,cl:.45,warm:5,fog:[.035,.07,.1],fogY:[-.7,-3.4],exposure:1.15,sky:[[-1,.02,.05,.08],[0,.1,.18,.26],[.2,.06,.11,.2],[1,.02,.035,.09]],disc:2.5,env:1,inlay:[.72,.47,.19],below:"water",wet:1,tint:[.96,1,1.05],lift:[0,.008,.02],sat:1.12,rim:[.5,.78,1]},{key:"rootwild",sun:[1,.95,.72],sunK:1.15,ind:1,fog:[.16,.24,.17],fogY:[-1,-5.5],exposure:1.08,sky:[[-1,.1,.16,.08],[0,.5,.62,.48],[.3,.62,.74,.66],[1,.42,.58,.56]],disc:3,env:.7,inlay:[.62,.5,.28],below:"deep",tint:[.98,1.02,.97],lift:[.005,.012,.008],sat:1.1,rim:[.8,1,.75]}],Ao=4;function L_(){let s=[];for(let e=0;e<Ao;e++)s.push(new ne(0,-50,0,1));let t=s.map(()=>new Un);return{uTime:{value:0},uSun:{value:new Un(0,1,0)},uSunC:{value:new Un(1,1,1)},uIk:{value:1},uEnv:{value:null},uEnvK:{value:1},uFogC:{value:new Un},uFogY:{value:new zt(-1,-6)},uLP:{value:s},uLC:{value:t},uNoise:{value:null},uFow:{value:null},uFowK:{value:0},uCl:{value:1},uWarm:{value:0},uGP:{value:[0,1,2,3].map(()=>new ne(0,99,0,1))},uTeamA:{value:new Wt("#3f8cff")},uTeamB:{value:new Wt("#ff4a3d")}}}var Sa=`
  uniform vec3 uSun, uSunC, uFogC; uniform float uIk, uEnvK, uTime, uFowK, uCl, uWarm; uniform vec2 uFogY; uniform samplerCube uEnv; uniform sampler2D uNoise, uFow;
  uniform vec4 uLP[${Ao}]; uniform vec3 uLC[${Ao}];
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
    for(int i=0;i<${Ao};i++){ vec3 d=uLP[i].xyz-P; float l2=dot(d,d), r=uLP[i].w; float f=saturate(1.-l2/(r*r)); if(f>0.){ vec3 l=d*inversesqrt(l2+.01);
      float n=saturate(dot(N,l)*.8+.2); vec3 h=normalize(l+V); col+=uLC[i]*f*f*(dif*n+F*pow(saturate(dot(N,h)),40.)*(1.-rough)*1.5); } }
    return col; }
  vec3 amb(vec3 i){ float w=max(0.,i.r-i.b*.66); return i*uIk+vec3(1.,.50,.17)*w*uWarm; }
  float clouds(vec3 P){ return mix(1.,smoothstep(.30,.62,texture2D(uNoise,P.xz*.011+vec2(uTime*.0042,uTime*.0021)).r),uCl); }
  float fow(vec3 P){ return uFowK<=0.?1.:mix(1.,texture2D(uFow,vec2((P.x+52.)/104.,(P.z+23.)/46.)).r,uFowK); }
`,Ea=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>`,Pp=`#include <common>
  #include <shadowmap_pars_vertex>`,Lp=`#include <common>
  #include <packing>
  #include <lights_pars_begin>
  #include <shadowmap_pars_fragment>
  #include <shadowmask_pars_fragment>`;function Ro(s){let t=new Ie({vertexShader:s.v,fragmentShader:s.f,lights:!!s.shadow,defines:s.defines||{},side:s.side??hs,transparent:!!s.transparent,depthWrite:s.depthWrite??!0,blending:s.blending??nr,uniforms:s.shadow?kc.clone(vt.lights):{}});return Object.assign(t.uniforms,s.u),t}function I_(s,t,e,i){return Ro({shadow:!0,defines:{HIGH:i.high?1:0,WET:e.look.wet?1:0},u:{...s,tA:{value:t.a},tB:{value:t.b},tL:{value:t.l},tI:{value:t.i},c0:{value:t.c[0]},c1:{value:t.c[1]},c2:{value:t.c[2]},c3:{value:t.c[3]},n0:{value:t.n[0]},n1:{value:t.n[1]},n2:{value:t.n[2]},n3:{value:t.n[3]},uInlay:{value:new Un(...e.look.inlay)},uPx:{value:new zt(e.w,e.h)}},v:`${Pp}
      varying vec3 vP; varying vec2 vUv;
      void main(){ vUv=uv; vec4 worldPosition=modelMatrix*vec4(position,1.); vP=worldPosition.xyz; vec3 transformedNormal=normalMatrix*vec3(0.,1.,0.);
        #include <shadowmap_vertex>
        gl_Position=projectionMatrix*viewMatrix*worldPosition; }`,f:`${Lp}
      ${Sa}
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
        gl_FragColor=vec4(col,1.); ${Ea} }`})}function kp(s,t,e={}){return Ro({shadow:!0,side:ci,defines:{CLIFF:e.cliff?1:0},u:{...s,tC:{value:t.c},tN:{value:t.n},tR:{value:t.r||t.c}},v:`${Pp}
      attribute vec4 lit; attribute float sway; varying vec3 vP,vN; varying vec2 vUv; varying vec4 vL; uniform float uTime;
      void main(){ vUv=uv; vL=vec4(lit.rgb*lit.rgb,lit.a); vec3 p=position;
        #if CLIFF
          vUv=vec2(uv.x*64.,uv.y);
        #endif
        if(sway>0.){ float h=max(0.,p.y-.6)*.35; float g=sin(uTime*1.3+p.x*.35+p.z*.25)*.6+sin(uTime*2.9+p.x*1.7+p.z*1.3)*.25; p.xz+=vec2(.075,.035)*g*h*sway; p.y+=sin(uTime*5.1+p.x*9.+p.z*7.)*.008*sway*h; }
        vec4 worldPosition=modelMatrix*vec4(p,1.); vP=worldPosition.xyz; vN=normal; vec3 transformedNormal=normalMatrix*normal;
        #include <shadowmap_vertex>
        gl_Position=projectionMatrix*viewMatrix*worldPosition; }`,f:`${Lp}
      ${Sa}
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
        gl_FragColor=vec4(col,1.); ${Ea} }`})}function Ip(s=256){let t=20261,e=()=>(t=Math.imul(t^t>>>15,2246822519)+2654435769|0,((t^t>>>13)>>>0)/4294967296),i=new Uint8Array(s*s*4),n=[[46,.09,.17],[210,.035,.075],[900,.014,.032]];for(let a=0;a<3;a++){let o=new Float32Array(s*s),l=a===0?new Float32Array(s*s):null;for(let c=0;c<n[a][0];c++){let h=e()*s,f=e()*s,d=(n[a][1]+(n[a][2]-n[a][1])*e()**1.6)*s,p=.62+.38*e(),u=e(),x=Math.ceil(d);for(let m=-x;m<=x;m++)for(let g=-x;g<=x;g++){let v=Math.floor(h)+g,b=Math.floor(f)+m,_=(v-h)/d,M=(b-f)/d,w=1-_*_-M*M;if(w<=0)continue;let y=(b%s+s)%s*s+(v%s+s)%s,S=Math.sqrt(w)*p;S>o[y]&&(o[y]=S,l&&(l[y]=u))}}for(let c=0;c<s*s;c++)i[c*4+a]=o[c]*255,l&&(i[c*4+3]=30+l[c]*225)}let r=new en(i,s,s);return r.wrapS=r.wrapT=as,r.magFilter=ze,r.minFilter=Wi,r.generateMipmaps=!0,r.needsUpdate=!0,r}function D_(s=256){let t=907,e=()=>(t=Math.imul(t^t>>>15,2246822519)+2654435769|0,((t^t>>>13)>>>0)/4294967296),i=[];for(let c=0;c<26;c++){let h=e()*6.2832,f=2+e()**1.5*13,d=Math.round(Math.cos(h)*f),p=Math.round(Math.sin(h)*f),u=Math.hypot(d,p);u&&i.push([d,p,1/u**1.05,e()*6.2832])}let n=new Float32Array(s*s*3),r=0,a=0;for(let c=0;c<s;c++)for(let h=0;h<s;h++){let f=0,d=0,p=0;for(let[x,m,g,v]of i){let b=(x*h+m*c)/s*6.2832+v,_=Math.cos(b)*g;p+=Math.sin(b)*g,f+=_*x,d+=_*m}let u=(c*s+h)*3;n[u]=f,n[u+1]=d,n[u+2]=p,r=Math.max(r,Math.abs(f),Math.abs(d)),a=Math.max(a,Math.abs(p))}let o=new Uint8Array(s*s*4);for(let c=0;c<s*s;c++)o[c*4]=127.5+n[c*3]/r*127,o[c*4+1]=127.5+n[c*3+1]/r*127,o[c*4+2]=127.5+n[c*3+2]/a*127,o[c*4+3]=255;let l=new en(o,s,s);return l.wrapS=l.wrapT=as,l.magFilter=ze,l.minFilter=Wi,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,l}var mf="varying vec3 vP; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }";function N_(s,t){return Ro({defines:{STEPS:t.high?9:4},u:{...s,uPuff:{value:Ip()}},v:mf,f:`#include <common>
      ${Sa}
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
        gl_FragColor=vec4(col,1.); ${Ea} }`})}function U_(s,t,e){return Ro({defines:{HIGH:t.high?1:0},u:{...s,uWave:{value:D_()},tRef:{value:e.w},tShore:{value:e.s}},v:mf,f:`#include <common>
      ${Sa}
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
        for(int i=0;i<${Ao};i++){ vec3 q=uLP[i].xyz-vP; float l2=dot(q,q), rr=uLP[i].w; float f=saturate(1.-l2/(rr*rr)); if(f>0.) col+=uLC[i]*f*f*(.06+pow(saturate(dot(N,normalize(normalize(q)+V))),90.)*1.6); }
        col=mix(col,uFogC,smoothstep(34.,95.,length(vP-cameraPosition))*.85);
        gl_FragColor=vec4(mix(col*.5,col,fow(vP)),1.); ${Ea} }`})}function O_(s,t){return Ro({defines:{STEPS:t.high?9:4},u:{...s,uPuff:{value:Ip()}},v:mf,f:`#include <common>
      ${Sa}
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
        gl_FragColor=vec4(col,1.); ${Ea} }`})}function F_(s=256){let t=(o,l,c)=>{let h=new Float32Array(s*s),f=1,d=0;for(let x=0;x<l;x++){let m=c<<x,g=new Float32Array(m*m),v=o+x*7919;for(let b=0;b<g.length;b++)v=Math.imul(v^v>>>15,2246822519)+2654435769|0,g[b]=((v^v>>>13)>>>0)/4294967296;for(let b=0;b<s;b++)for(let _=0;_<s;_++){let M=_/s*m,w=b/s*m,y=M|0,S=w|0,R=M-y,A=w-S;R=R*R*(3-2*R),A=A*A*(3-2*A);let k=g[S*m+y],U=g[S*m+(y+1)%m],P=g[(S+1)%m*m+y],B=g[(S+1)%m*m+(y+1)%m];h[b*s+_]+=f*(k+(U-k)*R+(P-k)*A+(k-U-P+B)*R*A)}d+=f,f*=.5}let p=9,u=-9;for(let x of h)p=Math.min(p,x),u=Math.max(u,x);return h.map(x=>(x-p)/(u-p))},e=t(11,5,4),i=t(71,6,4),n=t(131,4,16),r=new Uint8Array(s*s*4);for(let o=0;o<s*s;o++)r[o*4]=e[o]*255,r[o*4+1]=i[o]*255,r[o*4+2]=n[o]*255,r[o*4+3]=255;let a=new en(r,s,s);return a.wrapS=a.wrapT=as,a.magFilter=ze,a.minFilter=Wi,a.generateMipmaps=!0,a.needsUpdate=!0,a}function B_(s,t){let e=new un,i=new Ie({side:gi,depthWrite:!1,uniforms:{k:{value:s.sky.map(n=>new ne(...n))},d:{value:t},c:{value:new Un(...s.sun)},p:{value:s.disc}},vertexShader:"varying vec3 v; void main(){ v=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform vec4 k[4]; uniform vec3 d,c; uniform float p; varying vec3 v; void main(){ vec3 n=normalize(v); vec3 q=k[0].yzw; for(int i=1;i<4;i++) q=mix(q,k[i].yzw,smoothstep(k[i-1].x,k[i].x,n.y));
      float s=max(0.,dot(n,d)); q+=c*(pow(s,220.)*p+pow(s,14.)*.55); gl_FragColor=vec4(q,1.); }`});return e.add(new be(new Mr(50,32,20),i)),e}var lh=class s{static async load(t,e,i,n){let r=new s,a=bn[t],o="maps/"+a.key,l=[0,1,2,3,4],c=n.tile||"",h=a.below==="water",[f,d,p,u,x,m,g,v,b,_,M,...w]=await Promise.all([i.bin(o+".bin"),i.bin(o+"_g.bin"),i.tex(o+"_i"+c+".webp",!1,"grey"),i.tex(o+"_a.webp",!1,"clamp"),i.tex(o+"_b.webp",!1,"clamp"),i.tex(o+"_l.webp",!1,"clamp"),i.tex(o+"_p_c"+c+".webp",!0),i.tex(o+"_p_n"+c+".webp"),i.tex(o+"_p_r"+c+".webp"),h?i.tex(o+"_w.webp",!1,"clamp"):null,h?i.tex(o+"_s.webp",!1,"clamp"):null,...l.map(y=>i.tex(o+`_t${y}_c${c}.webp`,!0)),...l.map(y=>i.tex(o+`_t${y}_n${c}.webp`))]);return r.build(t,e,dr(f),{a:u,b:x,l:m,c:w.slice(0,5),n:w.slice(5),p:{c:g,n:v,r:b},w:_,s:M,g:dr(d),i:p},n),r}build(t,e,{meta:i,A:n},r,a){let o=this.look=bn[t],l=this.U=L_();i.look=o,this.meta=i,this.n=t;let c=new Un(...i.sun);l.uSun.value.copy(c),l.uSunC.value.set(...o.sun).multiplyScalar(o.sunK),l.uIk.value=i.ik*o.ind,l.uEnvK.value=o.env,l.uFogC.value.set(...o.fog),l.uFogY.value.set(...o.fogY),l.uCl.value=o.cl??1,l.uWarm.value=(o.warm??0)*i.ik,l.uNoise.value=F_(),l.uNoise.value.anisotropy=1;let h=this.scene=new un,f=B_(o,c),d=new Rr(64,{type:qi,generateMipmaps:!0,minFilter:Wi}),p=new ir(.1,100,d),u=e.toneMapping;e.toneMapping=nn,p.update(e,f),l.uEnv.value=d.texture;let x=new lr(e);h.environment=x.fromScene(f,.02).texture,x.dispose(),e.toneMapping=u,h.environmentIntensity=o.env;let m=i.scale/32767,g=n.pos.a,v=n.pos.n,b=new Float32Array(v*3),_=new Uint8Array(v);for(let k=0;k<v;k++)b[k*3]=g[k*4]*m,b[k*3+1]=g[k*4+1]*m,b[k*3+2]=g[k*4+2]*m,_[k]=g[k*4+3]>>7;let M={position:new oe(b,3),normal:new mi(new Ys(n.nor.a,4),3,0,!0),uv:new oe(n.uv.a,2,!0),lit:new oe(n.col.a,4,!0),sway:new oe(_,1,!0)},w=new oe(n.idx.a,1),y=kp(l,r.p),S=kp(l,{c:r.c[4],n:r.n[4]},{cliff:!0}),R=I_(l,{...r},i,a);this.mats=[y,S,R];for(let k of i.parts){let U=new ti;for(let[B,Y]of Object.entries(M))U.setAttribute(B,Y);U.setIndex(w),U.setDrawRange(k.start,k.count),k.lo?(U.boundingBox=new Vi(new Un(...k.lo),new Un(...k.hi)),U.boundingSphere=U.boundingBox.getBoundingSphere(new pi)):U.boundingSphere=new pi(new Un,90);let P=new be(U,k.n==="ground"?R:k.n==="cliff"?S:y);P.receiveShadow=!0,P.matrixAutoUpdate=!1,P.renderOrder=k.n==="ground"?1:0,P.name=k.n,h.add(P)}{let k={cloud:[N_,-10.5],water:[U_,i.water??-1.05],deep:[O_,-9]}[o.below],U=new be(new pn(400,300).rotateX(-Math.PI/2),k[0](l,a,r));U.position.y=k[1],U.renderOrder=2,U.frustumCulled=!1,h.add(U),this.mats.push(U.material)}if(r.g)for(let k of Cp(l,Sa,Ea,r.g,r,i,o,a))h.add(k),this.mats[4]=k.material;let A=this.sun=new tr(new Wt(...o.sun),o.sunK*Math.PI*.92);if(A.castShadow=a.shadow>0,a.shadow){A.shadow.mapSize.set(a.shadow,a.shadow);let k=A.shadow.camera;k.left=-21,k.right=21,k.top=17,k.bottom=-17,k.near=1,k.far=70,A.shadow.bias=-6e-4,A.shadow.normalBias=.025,A.shadow.radius=2}h.add(A,A.target),h.background=new Wt(...o.fog),this.q=a}aim(t,e){let i=this.sun,n=this.U.uSun.value,r=42/(this.q.shadow||1024),a=new Un(0,1,0).cross(n).normalize(),o=n.clone().cross(a),l=new Un(t,0,e),c=Math.round(l.dot(a)/r)*r,h=Math.round(l.dot(o)/r)*r,f=l.dot(n);l.copy(a).multiplyScalar(c).addScaledVector(o,h).addScaledVector(n,f),i.target.position.copy(l),i.position.copy(l).addScaledVector(n,34)}};var hh=O,gf=Math.PI,xE=gf*2,xf=Math.random,H=(s,t)=>s+xf()*(t-s),j={glow:0,core:1,spark:2,star:3,ring:4,wave:5,smoke:6,smoke2:7,wisp:8,flame:9,flame2:10,arc:11,arc2:12,claw:13,leaf:14,petal:15,feather:16,drop:17,crown:18,foam:19,ink:20,ink2:21,chip:22,dust:23,crack:24,crack2:25,circle:26,rune:27,bolt:28,bolt2:29,bubble:30,paper:31,ember:32,surf:33,brush:34,wind:35,shaft:36,scorch:37,pool:38,moss:39,chev:40,plus:41,speed:42,burst:43,glint:44,swirl:45,net:46,donut:47},De=s=>{let t=new Wt(s);return[t.r,t.g,t.b]},D={gold:De("#ffc24a"),amber:De("#ff9a2e"),white:De("#fff4e0"),fire:De("#ff6a1e"),red:De("#ff3b2a"),blood:De("#b3121c"),blue:De("#5cb8ff"),sea:De("#39c6d8"),deep:De("#1673a8"),foam:De("#dff6ff"),ink:De("#0c0b14"),inkb:De("#2b2f55"),dark:De("#15141c"),smoke:De("#6d6a72"),dust:De("#b8a58a"),stone:De("#8d8272"),moss:De("#6f9a3a"),leaf:De("#86b84a"),root:De("#6b4a2c"),pink:De("#ff8fa8"),petal:De("#ffb3bd"),paper:De("#f4e6c8"),volt:De("#8fe4ff"),heal:De("#7dff9a"),silver:De("#dfe8f2"),steel:De("#b9c8da"),crow:De("#23202e"),brass:De("#d8a24a"),wood:De("#9a6a3c")},z_=`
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
    vec4 e=viewMatrix*vec4(w,1.); e.xyz*=1.-iF.w/max(1.,length(e.xyz)); gl_Position=projectionMatrix*e; }`,H_=`
  uniform sampler2D t; varying vec2 vU; varying vec4 vC, vF;
  void main(){ vec3 k=texture2D(t,vU).rgb; float a=k.r*vC.a; if(vF.y>0.) a*=smoothstep(vF.y-.22,vF.y,k.b); if(a<.004) discard;
    vec3 c=mix(vC.rgb*(.55+.65*k.g*(1.-vF.x)+.45*vF.x),vec3(1.,.97,.92)*max(1.,max(vC.r,max(vC.g,vC.b))),k.g*vF.z);
    gl_FragColor=vec4(c*a,a*(1.-vF.x));
#include <tonemapping_fragment>

    #include <colorspace_fragment> }`,yf=class{constructor(t,e){this.max=e,this.n=0;let i=this.g=new cs;i.setAttribute("position",new oe(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),i.setIndex([0,1,2,0,2,3]);let n=this.b=new er(this.d=new Float32Array(e*19),19,1);n.setUsage(ar),i.setAttribute("iP",new mi(n,4,0)),i.setAttribute("iS",new mi(n,4,4)),i.setAttribute("iC",new mi(n,4,8)),i.setAttribute("iF",new mi(n,4,12)),i.setAttribute("iD",new mi(n,3,16));let r=this.m=new Ie({uniforms:{t:{value:t}},vertexShader:z_,fragmentShader:H_,transparent:!0,depthWrite:!1,blending:ds,blendSrc:Pn,blendDst:Ds,blendEquation:Is,premultipliedAlpha:!0,side:ci});this.mesh=new be(i,r),this.mesh.frustumCulled=!1,this.mesh.renderOrder=20}add(t,e,i,n,r,a,o,l,c,h,f,d,p,u,x,m,g=0,v=0,b=0){if(this.n>=this.max)return;let _=this.d,M=this.n++*19;_[M++]=t,_[M++]=e,_[M++]=i,_[M++]=n,_[M++]=r,_[M++]=a,_[M++]=o,_[M++]=l,_[M++]=c,_[M++]=h,_[M++]=f,_[M++]=d,_[M++]=p,_[M++]=u,_[M++]=x,_[M++]=m,_[M++]=g,_[M++]=v,_[M]=b}flush(){this.g.instanceCount=this.n,this.mesh.visible=this.n>0,this.n&&(this.b.clearUpdateRanges(),this.b.addUpdateRange(0,this.n*19),this.b.needsUpdate=!0),this.n=0}},vf=class{constructor(t,e=3e3){this.max=e,this.n=0,this.ni=0;let i=this.g=new ti;this.p=new Float32Array(e*3),this.c=new Float32Array(e*4),this.u=new Float32Array(e*3),this.ix=new Uint16Array(e*3);for(let[r,a,o]of[["position",this.p,3],["aC",this.c,4],["aU",this.u,3]])i.setAttribute(r,new oe(a,o).setUsage(ar));i.setIndex(new oe(this.ix,1).setUsage(ar));let n=new Ie({uniforms:{t:{value:t},uNoise:{value:null},uT:{value:0}},transparent:!0,depthWrite:!1,side:ci,blending:ds,blendSrc:Pn,blendDst:Ds,vertexShader:"attribute vec4 aC; attribute vec3 aU; varying vec4 vC; varying vec3 vU; void main(){ vC=aC; vU=aU; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D uNoise; uniform float uT; varying vec4 vC; varying vec3 vU; void main(){ float k=vU.z, v=vU.y, a=vC.a, add=1.; vec3 c=vC.rgb;
        if(k<.5){ float n=texture2D(uNoise,vec2(vU.x*.8-uT*.6,v*.9)).b; float lip=smoothstep(.70,.96,v); a*=pow(v,1.6)*(.35+.85*n)*smoothstep(1.,.965,v); c=mix(c,vec3(1.,.97,.92)*1.25,lip*.75); a=min(1.,a*(1.+lip)); }
        else if(k<1.5){ float e=1.-abs(v*2.-1.); a*=e*e; c=mix(c,vec3(1.3),smoothstep(.6,1.,e)); }
        else if(k<2.5){ float e=abs(v*2.-1.); a*=smoothstep(1.,.8,e); c*=.55+.6*(1.-e)+.25*sin(vU.x*70.+v*5.); add=0.; }
        else { float n=texture2D(uNoise,vec2(vU.x*.7-uT*.2,v*.8)).b; float e=1.-abs(v*2.-1.); a*=smoothstep(.0,.5,e+n*.6-.35); add=0.; }
        if(a<.004) discard; gl_FragColor=vec4(c*a,a*(1.-add));
#include <tonemapping_fragment>

        #include <colorspace_fragment> }`});this.m=n,this.mesh=new be(i,n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=19}strip(t,e,i){if(e<2||this.n+e*2>this.max||this.ni+e*6>this.ix.length)return;let{p:n,c:r,u:a,ix:o}=this,l=this.n,c=this.ni;for(let h=0;h<e;h++){let f=h*10;for(let d=0;d<2;d++)n[l*3]=t[f+d*3],n[l*3+1]=t[f+d*3+1],n[l*3+2]=t[f+d*3+2],r[l*4]=t[f+6],r[l*4+1]=t[f+7],r[l*4+2]=t[f+8],r[l*4+3]=t[f+9],a[l*3]=h/(e-1),a[l*3+1]=d,a[l*3+2]=i,l++;h&&(o[c++]=l-4,o[c++]=l-3,o[c++]=l-2,o[c++]=l-3,o[c++]=l-1,o[c++]=l-2)}this.n=l,this.ni=c}flush(){let t=this.g;if(t.setDrawRange(0,this.ni),this.mesh.visible=this.ni>0,this.ni)for(let[e,i]of[[t.attributes.position,3],[t.attributes.aC,4],[t.attributes.aU,3]])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*i),e.needsUpdate=!0;this.ni&&(t.index.clearUpdateRanges(),t.index.addUpdateRange(0,this.ni),t.index.needsUpdate=!0),this.n=0,this.ni=0}},Ge={disc:0,ring:1,line:2,cone:3,range:4,foot:5,bar:6},_f=class{constructor(t=48){this.max=t,this.n=0;let e=this.g=new cs;e.setAttribute("position",new oe(new Float32Array([-1,0,1,1,0,1,1,0,-1,-1,0,-1]),3)),e.setIndex([0,1,2,0,2,3]);let i=this.b=new er(this.d=new Float32Array(t*16),16,1);i.setUsage(ar),e.setAttribute("a",new mi(i,4,0)),e.setAttribute("b",new mi(i,4,4)),e.setAttribute("c",new mi(i,4,8)),e.setAttribute("d",new mi(i,4,12));let n=this.m=new Ie({uniforms:{uT:{value:0},uNoise:{value:null}},transparent:!0,depthWrite:!1,side:ci,blending:ds,blendSrc:Pn,blendDst:Ds,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"attribute vec4 a,b,c,d; varying vec2 q; varying vec4 B,K; varying float kind, fill; void main(){ kind=b.w; K=c; B=b; fill=d.x; vec2 h=b.xy; vec2 p=position.xz*h; q=position.xz*h; float s=sin(a.w),k=cos(a.w); vec3 w=vec3(a.x+p.x*k-p.y*s,a.y,a.z+p.x*s+p.y*k); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:`uniform float uT; uniform sampler2D uNoise; varying vec2 q; varying vec4 B,K; varying float kind, fill;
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

          #include <colorspace_fragment> }`});this.mesh=new be(e,n),this.mesh.frustumCulled=!1,this.mesh.renderOrder=12}add(t,e,i,n,r,a,o,l=1,c=-1,h=0,f=.045){if(this.n>=this.max)return;let d=this.d,p=this.n++*16;d[p++]=e,d[p++]=f,d[p++]=i,d[p++]=n,d[p++]=r,d[p++]=a,d[p++]=h,d[p++]=t,d[p++]=o[0],d[p++]=o[1],d[p++]=o[2],d[p++]=l,d[p]=c}flush(){this.g.instanceCount=this.n,this.mesh.visible=this.n>0,this.n&&(this.b.clearUpdateRanges(),this.b.addUpdateRange(0,this.n*16),this.b.needsUpdate=!0),this.n=0}},Mn=new hh,ws=new hh,Nr=new hh,ch=class{constructor(t,e,i){this.q=i,this.U=e,this.time=0,this.sp=new yf(t.fx,i.parts),this.rb=new vf(t.fx),this.mk=new _f,this.rb.m.uniforms.uNoise.value=this.mk.m.uniforms.uNoise.value=e.uNoise.value,this.group=new qn,this.group.add(this.mk.mesh,this.rb.mesh,this.sp.mesh),this.P=[],this.free=[],this.trails=[],this.lights=[],this.ropes=[],this.soon=[],this.shake=0,this.shx=0,this.shz=0,this.dens=i.dens??1}clear(){this.P.length=0,this.trails.length=0,this.lights.length=0,this.ropes.length=0,this.soon.length=0,this.shake=0}put(t){if(this.P.length>this.q.parts*1.2)return null;let e=this.free.pop()||{};e.t=-(t.wait||0),e.life=t.life||.4,e.f=t.f||0,e.m=t.m||0,e.x=t.x,e.y=t.y??.8,e.z=t.z,e.vx=t.vx||0,e.vy=t.vy||0,e.vz=t.vz||0,e.g=t.g||0,e.dr=t.dr||0,e.s0=t.s?t.s[0]:.3,e.s1=t.s?t.s[1]:.3,e.se=t.se??1,e.w=t.w||1,e.h=t.h||1,e.r=t.r??0,e.vr=t.vr||0;let i=t.c||D.white,n=t.k??1;e.cr=i[0]*n,e.cg=i[1]*n,e.cb=i[2]*n;let r=t.c2;return e.c2=r?1:0,r&&(e.er=r[0]*n,e.eg=r[1]*n,e.eb=r[2]*n),e.a=t.a??1,e.add=t.add??1,e.heat=t.heat??.8,e.in=t.in??.08,e.out=t.out??.4,e.ero=t.ero||0,e.z0=t.z0??.15,e.fl=t.fl??0,e.fol=t.fol||null,e.fy=t.fy||0,this.P.push(e),e}many(t,e){t=Math.max(1,Math.round(t*this.dens));for(let i=0;i<t;i++)this.put(e(i/t,i))}after(t,e){this.soon.push([t,e])}light(t,e,i,n,r,a,o=.3,l=null){this.lights.push({x:t,y:e,z:i,c:n,k:r,r:a,t:0,life:o,fol:l})}kick(t,e=0,i=0){this.shake=Math.min(1.2,Math.max(this.shake,t)),this.shx=e,this.shz=i}rope(t){return this.ropes.push(t),t}trail(t,e,i={}){let n={src:t,c:e,n:0,max:i.max||14,pts:[],on:!0,a:i.a??.9,life:i.life||.16,kind:i.kind||0,w:i.w||0};return this.trails.push(n),n}step(t,e){this.time+=t;let i=this.P,n=this.sp,r=0;for(let a=this.soon.length-1;a>=0;a--){let o=this.soon[a];(o[0]-=t)<=0&&(this.soon.splice(a,1),o[1]())}for(let a=0;a<i.length;a++){let o=i[a];if(o.t+=t,o.t>=o.life){this.free.push(o),o.fol=null;continue}if(i[r++]=o,o.t<0)continue;let l=o.dr?Math.exp(-o.dr*t):1;o.vx*=l,o.vz*=l,o.vy=o.vy*l-o.g*t,o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t,o.r+=o.vr*t,o.y<.04&&o.vy<0&&o.g>0&&(o.y=.04,o.vy*=-.32,o.vx*=.6,o.vz*=.6,o.vr*=.5);let c=o.t/o.life,h=o.se===1?1-(1-c)*(1-c):o.se===2?1-(1-c)**4:c,f=o.s0+(o.s1-o.s0)*h,d=o.a*(c<o.in?c/o.in:1)*(c>1-o.out?(1-c)/o.out:1);o.fl&&(d*=.75+.25*Math.sin(o.t*40+a));let p=o.cr,u=o.cg,x=o.cb;o.c2&&(p+=(o.er-p)*c,u+=(o.eg-u)*c,x+=(o.eb-x)*c);let m=o.x,g=o.y,v=o.z;o.fol&&(m+=o.fol.x,v+=o.fol.z,g+=o.fol.y||0),n.add(m,g,v,o.r,f*o.w,f*o.h,o.f,o.m,p,u,x,d,o.add,o.ero?o.ero*c*1.25+.001:0,o.heat,o.z0,o.vx,o.vy,o.vz)}i.length=r,this.doTrails(t,e),this.doRopes(t,e),this.doLights(t),this.shake=Math.max(0,this.shake-t*3.2*(.35+this.shake)),this.rb.m.uniforms.uT.value=this.mk.m.uniforms.uT.value=this.time,this.sp.flush(),this.rb.flush(),this.mk.flush()}doTrails(t){let e=this._t||(this._t=new Float32Array(480));this.trails=this.trails.filter(i=>{for(let a of i.pts)a[6]+=t;if(i.on){let a=[0,0,0,0,0,0,0];i.src(a)&&i.pts.push(a)}for(;i.pts.length&&(i.pts[0][6]>i.life||i.pts.length>i.max);)i.pts.shift();let n=i.pts.length;if(n<2)return i.on||n>0;let r=Math.min(46,(n-1)*3+1);for(let a=0;a<r;a++){let o=a/(r-1)*(n-1),l=Math.min(n-2,o|0),c=o-l,h=i.pts[Math.max(0,l-1)],f=i.pts[l],d=i.pts[l+1],p=i.pts[Math.min(n-1,l+2)],u=c*c,x=u*c,m=a*10;for(let b=0;b<6;b++)e[m+b]=.5*(2*f[b]+(d[b]-h[b])*c+(2*h[b]-5*f[b]+4*d[b]-p[b])*u+(3*f[b]-h[b]-3*d[b]+p[b])*x);let g=(f[6]+(d[6]-f[6])*c)/i.life,v=Math.max(0,1-g)*Math.min(1,o/1.2);e[m+6]=i.c[0],e[m+7]=i.c[1],e[m+8]=i.c[2],e[m+9]=v*i.a}return this.rb.strip(e,r,i.kind),!0})}doRopes(t,e){let i=this._r||(this._r=new Float32Array(400)),n=e.position;this.ropes=this.ropes.filter(r=>{if(r.t=(r.t||0)+t,r.life&&r.t>r.life||r.on===!1||r.get&&!r.get(r))return!1;let a=r.n||16,o=(r.a??1)*(r.life?1-(r.t/r.life)**2:1);Mn.set(r.x,r.y,r.z),ws.set(r.x2,r.y2,r.z2);let l=Mn.distanceTo(ws),c=(ws.x-Mn.x)/(l||1),h=(ws.z-Mn.z)/(l||1);if(r.jag){let u=r.t*24|0;u!==r.st&&(r.st=u,r.o=Array.from({length:a},(x,m)=>{let g=Math.sin(m/(a-1)*gf);return[(xf()-.5)*r.jag*g,(xf()-.5)*r.jag*g]}))}let f=0,d=0,p=0;for(let u=0;u<a;u++){let x=u/(a-1),m=Math.sin(x*gf),g=u*10,v=Mn.x+(ws.x-Mn.x)*x,b=Mn.y+(ws.y-Mn.y)*x-m*(r.sag||0),_=Mn.z+(ws.z-Mn.z)*x;r.jag&&(v+=-h*r.o[u][0],_+=c*r.o[u][0],b+=r.o[u][1]);let M=u?[v-f,b-d,_-p]:[ws.x-Mn.x,ws.y-Mn.y-.01,ws.z-Mn.z];f=v,d=b,p=_,Nr.set(M[0],M[1],M[2]).cross(new hh(n.x-v,n.y-b,n.z-_)).normalize().multiplyScalar((r.w||.03)*(r.taper?.25+.75*m:1)),i[g]=v-Nr.x,i[g+1]=b-Nr.y,i[g+2]=_-Nr.z,i[g+3]=v+Nr.x,i[g+4]=b+Nr.y,i[g+5]=_+Nr.z,i[g+6]=r.c[0],i[g+7]=r.c[1],i[g+8]=r.c[2],i[g+9]=o}return this.rb.strip(i,a,r.kind??2),!0})}doLights(t){let e=this.lights,i=this.U,n=0;for(let a of e)a.t+=t,a.t<a.life&&a.life>0&&(e[n++]=a);e.length=n;let r=e.map(a=>[a.k*(1-a.t/a.life)**1.4,a]).sort((a,o)=>o[0]*o[1].r-a[0]*a[1].r);for(let a=0;a<i.uLP.value.length;a++){let o=r[a],l=i.uLP.value[a],c=i.uLC.value[a];if(!o){l.set(0,-50,0,1),c.set(0,0,0);continue}let h=o[1];l.set(h.x+(h.fol?h.fol.x:0),h.y,h.z+(h.fol?h.fol.z:0),h.r),c.set(h.c[0],h.c[1],h.c[2]).multiplyScalar(o[0])}}};var Hs=Math.PI,se=Hs*2,dh=O,Et=Math.random,Jt=Math.cos,Pt=Math.sin;var we=s=>{let t=new Wt(s);return[t.r,t.g,t.b]},wn=[{a:D.gold,b:D.amber,k:0},{a:we("#ffd9a0"),b:D.wood,k:0},{a:we("#ffb35c"),b:D.blood,k:0},{a:we("#ffb648"),b:D.stone,k:0},{a:we("#8fe9e4"),b:D.sea,k:0},{a:we("#1b1826"),b:D.silver,k:3},{a:we("#ffd068"),b:D.volt,k:0},{a:D.petal,b:D.pink,k:0},{a:we("#e6f1ff"),b:we("#ff4a3a"),k:0},{a:D.ink,b:D.inkb,k:3},{a:D.gold,b:we("#ff8a1e"),k:0}],Qt=D.gold,fh=class{constructor(t){this.v=t,this.fx=t.fx,this.pool={},this.live=[],this.acc=new Map,this.reset(),this.team=[0,1,2].map(e=>Ir(t.bit.t,{U:t.U,rim:.3}))}reset(){var t,e;for(let i of this.live||[])this.free(i);this.live=[],(t=this.acc)==null||t.clear(),this.pops=[],this.stroke=new Map,this.walls=new Map,(e=this.mechs)==null||e.forEach(i=>i.o.visible=!1),this.mechs=this.mechs||new Map}bit(t,e=2){let n=(this.pool[t]||(this.pool[t]=[])).pop();return n||(n=new be(this.v.bit.p[t],this.team[0]),n.castShadow=this.v.q.shadow>0,n.frustumCulled=!0,n.userData.n=t,n.rotation.order="YXZ",this.v.scene.add(n)),n.material=this.team[e],n.visible=!0,n.scale.setScalar(1),n.rotation.set(0,0,0),n}free(t){t.visible=!1,this.pool[t.userData.n].push(t)}use(t,e,i,n,r,a=0,o=1,l=0,c=0){let h=this.bit(t,e);return h.position.set(i,n,r),h.rotation.set(l,Hs/2-a,c),h.scale.setScalar(o),this.live.push(h),h}pop(t,e,i,n,r={}){let a=this.bit(t,r.t??2);a.position.set(e,i,n),a.scale.setScalar(r.s||1);let o={m:a,vx:r.vx||0,vy:r.vy||0,vz:r.vz||0,g:r.g??14,rx:r.rx??H(-9,9),ry:r.ry??H(-9,9),rz:r.rz??H(-9,9),t:0,life:r.life||1,s:r.s||1,fn:r.fn,floor:r.floor??.05};return this.pops.push(o),o}chips(t,e,i,n={}){i=Math.ceil(i*this.fx.dens);for(let r=0;r<i;r++){let a=Et()*se,o=H(1.5,4.5)*(n.k||1);this.pop(r&1?"chip":"chipd",t+Jt(a)*.2,n.h||.3,e+Pt(a)*.2,{vx:Jt(a)*o,vz:Pt(a)*o,vy:H(2.5,6)*(n.k||1),s:H(.5,1.2)*(n.s||1),life:H(.6,1.1)})}}every(t,e,i,n){let r=(this.acc.get(t)||0)+e*i*this.fx.dens,a=0;for(;r>=1&&a++<6;)r-=1,n();this.acc.set(t,r%1)}E(t){return this.v.ents.get(t)}seen(t,e){let i=this.v.cull;return i?Math.abs(t-i[0])<i[2]+2&&e-i[1]>-i[3]-4&&e-i[1]<i[3]+2:!0}sparks(t,e,i,n,r=8,a={}){let o=this.fx,l=a.sp||6;o.many(r,()=>{let c=a.a!=null?a.a+H(-1,1)*(a.w??.6):Et()*se,h=H(.35,1)*l;return{x:t,y:e,z:i,vx:Jt(c)*h,vz:Pt(c)*h,vy:H(-.2,1)*l*(a.up??.7),g:a.g??11,dr:2.2,f:j.spark,m:2,s:[H(.16,.34)*(a.s||1),.05],h:.22,c:n,k:a.k??1.5,life:H(.18,.42)*(a.life||1),heat:1}})}dust(t,e,i=5,n={}){let r=n.c||this.dustC();this.fx.many(i,()=>{let a=Et()*se,o=H(.4,1.6)*(n.k||1);return{x:t+Jt(a)*(n.r||.2),y:H(.1,.35),z:e+Pt(a)*(n.r||.2),vx:Jt(a)*o,vz:Pt(a)*o,vy:H(.2,.7),dr:3,f:Et()<.5?j.smoke:j.dust,s:[.2*(n.s||1),H(.45,.8)*(n.s||1)],r:Et()*se,vr:H(-1,1),c:r,a:n.a??.42,add:0,heat:0,ero:1,life:H(.45,.85)*(n.life||1),out:.6}})}dustC(){return[we("#c9ab8c"),we("#6d7f86"),we("#7a7458")][this.v.map]||D.dust}ring(t,e,i,n,r=.4,a={}){this.fx.put({x:t,y:a.h??.06,z:e,f:a.f??j.wave,m:1,s:[i*(a.from??.25),i*1.05],se:2,c:n,k:a.k??1.4,a:a.a??.9,life:r,in:.02,out:.7,r:Et()*se,wait:a.wait,add:a.add??1,heat:a.heat??.8,z0:.02})}flash(t,e,i,n,r=.8,a=.14,o={}){this.fx.put({x:t,y:e,z:i,f:o.f??j.glow,s:[r,r*1.3],c:n,k:o.k??1.6,life:a,in:.01,out:.8,r:Et()*se,z0:.6,a:o.a??1})}mark(t,e,i,n,r,a,o={}){this.fx.put({x:t,y:.035,z:e,f:n,m:1,s:[i*(o.from??1),i],se:2,c:r,k:o.k??1,a:o.a??.8,life:a,in:.02,out:o.out??.5,r:o.r??Et()*se,add:o.add??0,heat:o.heat??0,ero:o.ero??0,z0:.01})}puff(t,e,i,n=10,r={}){this.fx.many(n,()=>{let a=Et()*se,o=H(.6,2.6)*(r.k||1);return{x:t+Jt(a)*.3,y:H(.2,1.4),z:e+Pt(a)*.3,vx:Jt(a)*o,vz:Pt(a)*o,vy:H(.1,1.2),dr:3.4,f:[j.smoke,j.smoke2,j.wisp][Et()*3|0],s:[.45*(r.s||1),H(.8,1.35)*(r.s||1)],r:Et()*se,vr:H(-1.4,1.4),c:i,a:r.a??.75,add:0,heat:.1,ero:.9,life:H(.5,1)*(r.life||1),out:.5,in:.04}})}petals(t,e,i,n=14,r={}){this.fx.many(n,()=>{let a=Et()*se,o=H(1,3.4)*Math.sqrt(i);return{x:t+Jt(a)*.2,y:H(.4,1.4),z:e+Pt(a)*.2,vx:Jt(a)*o,vz:Pt(a)*o,vy:H(.5,2.6),g:2.4,dr:2.4,f:r.f??j.petal,s:[H(.09,.17),H(.08,.15)],r:Et()*se,vr:H(-7,7),c:r.c||(Et()<.6?D.petal:D.paper),k:1.1,a:1,add:.05,heat:.2,life:H(.6,1.25),out:.3}})}drops(t,e,i,n,r=8,a={}){this.fx.many(r,()=>{let o=a.a!=null?a.a+H(-1,1)*.7:Et()*se,l=H(1,4)*(a.k||1);return{x:t,y:e,z:i,vx:Jt(o)*l,vz:Pt(o)*l,vy:H(1.4,4.6)*(a.k||1),g:13,dr:.8,f:j.drop,m:2,s:[H(.08,.17)*(a.s||1),.05],h:.6,c:n,k:a.gl??1.1,add:a.add??.25,heat:.6,life:H(.35,.7),out:.3}})}splash(t,e,i,n={}){let r=n.c||D.foam;this.fx.put({x:t,y:.05,z:e,f:j.foam,m:1,s:[i*.3,i],se:2,c:r,k:1,a:.95,add:.35,heat:.5,life:.6,in:.02,out:.6,r:Et()*se,z0:.02}),this.fx.many(4,(a,o)=>({x:t+Jt(a*se)*i*.35,y:.45*i*.5,z:e+Pt(a*se)*i*.35,f:j.crown,m:3,s:[i*.22,i*.52],w:1,c:r,a:.8,add:.3,heat:.6,life:.42,se:2,out:.6,in:.02})),this.drops(t,.4,e,r,10*(n.n||1),{k:.9+i*.15})}crack(t,e,i,n=Qt,r=1.6){let a=Et()<.5?j.crack:j.crack2,o=Et()*se;this.mark(t,e,i,a,[.02,.015,.02],r*1.5,{r:o,a:.85,from:.6}),this.fx.put({x:t,y:.045,z:e,f:a,m:1,s:[i*.6,i],se:2,c:n,k:2.4,a:1,life:r*.7,in:.01,out:.9,r:o,heat:1,z0:.02})}slashAt(t,e,i,n,r,a=1,o={}){this.fx.put({x:t+Jt(n)*.1,y:e,z:i+Pt(n)*.1,f:o.f??j.arc2,m:o.m??0,s:[a*.8,a*1.15],se:2,c:r,k:o.k??1.7,life:o.life??.2,in:.02,out:.7,r:o.r??Et()*se,add:o.add??1,z0:.7,ero:.6})}hit(t,e,i,n,r=1,a=0){this.fx.put({x:t,y:e,z:i,f:j.burst,s:[.25*r,.75*r],se:2,c:n,k:1.7,life:.17,in:.01,out:.7,r:Et()*se,z0:.7}),this.flash(t,e,i,n,.4*r,.1),this.sparks(t,e,i,n,6*r,{sp:5*Math.sqrt(r)})}on(t){let e=this.v,i=this.fx,n=e.S,r=this[t.k==="fx"?"x_"+t.f:"e_"+t.k];if(e.snd(t,t.x,t.y),r){if(t.x!=null&&!this.seen(t.x,t.y)&&t.k!=="tower"&&t.k!=="win")return;r.call(this,t,e,i,n)}}tint(t){let e=this.E(t);return e&&e.k===I.HERO?wn[e.h]:{a:D.white,b:D.amber,k:0}}e_atk(t,e){var r;let i=this.E(t.u);if(!i||!i.body||i.dead)return;let n=i.body;if(i.k===I.HERO||n instanceof _n){let a=n.M.atk;if(!a)return;let o=a[t.n%a.length],l=Math.max(3,t.w);n.play(o,{r:o.hit*o.d*30/l,blend:.06}),i.idle=0,i.k===I.HERO&&![0,1].includes(i.h)&&this.sweep(i,.12*(l/10),l/30+.12,Lt[i.h].kind==="Ranged"?.5:1)}else n.play&&n.play((i.k===I.MON&&i.n===Rt.BOSS,"bite"),t.w/30/.44);i.k===I.HERO&&((r=this.sweepH)!=null&&r.has(i.h))}sweep(t,e,i,n=1){if(!t.arms||!t.arms.length)return;let r=wn[t.h],a=this.fx,o=t.arms;t.trN=(t.trN||0)+1;let l=t.trN;a.after(e,()=>{if(!(t.trN!==l||t.dead||!t.o.visible))for(let c of o){let h=new dh,f=new dh,d=a.trail(p=>t.trN!==l||t.dead||!t.on?(d.on=!1,!1):(c.b.updateWorldMatrix(!0,!1),f.copy(c.t).multiplyScalar(.42).applyMatrix4(c.b.matrixWorld),h.copy(c.t).multiplyScalar(1.02).applyMatrix4(c.b.matrixWorld),p[0]=f.x,p[1]=f.y,p[2]=f.z,p[3]=h.x,p[4]=h.y,p[5]=h.z,!0),r.a,{kind:r.k,a:.85*n,life:.13});a.after(Math.max(.05,i-e),()=>d.on=!1)}})}e_cast(t,e,i){let n=this.E(t.u);if(!n||n.dead||!(n.body instanceof _n))return;let r=n.body.M.sk[t.s-1];if(!r)return;n.idle=0;let a=t.T;n.body.play(r,{r:a<=2?1.25:r.hit*r.d*30/a,solid:!0,blend:.05}),a<=2&&(n.body.act.t=r.hit*r.d*.75),n.mode="",[2,5,6,8,10,7].includes(n.h)&&this.sweep(n,Math.max(0,a/30-.14),a/30+.16);let o=wn[n.h];a>3&&i.many(5,()=>{let c=Et()*se,h=H(.6,1.1);return{x:t.x+Jt(c)*h,y:H(.3,1.6),z:t.y+Pt(c)*h,vx:-Jt(c)*h*3.4,vz:-Pt(c)*h*3.4,vy:.3,f:j.ember,s:[.05,.02],c:o.k===3?o.b:o.a,k:1.6,life:.24}}),t.s===3&&a>8&&(this.ring(t.x,t.y,1.6,o.k===3?o.b:o.a,a/30,{from:1.3,a:.5}),i.light(t.x,1.4,t.y,o.k===3?o.b:o.a,5,6,a/30+.1))}e_halt(t){let e=this.E(t.u);e&&e.body instanceof _n&&!e.dead&&(e.trN=(e.trN||0)+1,e.body.stop(.12))}e_hit(t,e,i){let n=this.E(t.by),r=this.E(t.u);if(!r)return;let a=Math.min(1.2,r.k===I.HERO?1:r.k===I.TOWER||r.k===I.CORE?1.1:.7),o=n?t.x+(n.x-t.x)*.25:t.x,l=n?t.y+(n.y-t.y)*.25:t.y;if(n&&n.k===I.HERO){let c=wn[n.h],h=Math.atan2(t.y-n.y,t.x-n.x),f=r.k===I.TOWER||r.k===I.CORE;n.h===3?(this.hit(o,a,l,c.a,1.35),this.chips(o,l,3,{h:.8,k:.6,s:.7}),this.dust(o,l,3)):c.k===3?(this.slashAt(o,a,l,h,D.silver,.95),this.slashAt(o,a,l,h,D.ink,1.1,{add:0,k:1,life:.26}),this.fx.many(4,()=>({x:o,y:a,z:l,vx:H(-2,2),vz:H(-2,2),vy:H(.5,2.4),g:3,dr:2,f:j.feather,s:[.13,.12],r:Et()*se,vr:H(-5,5),c:D.crow,add:0,heat:.05,life:H(.4,.8)}))):(this.slashAt(o,a,l,h,c.a,.95),this.hit(o,a,l,c.a,1.05)),f?this.chips(o,l,2,{h:.9,k:.7,s:.8}):(n.h===2||n.h===8||n.h===5)&&this.drops(o,a,l,D.blood,4,{a:h,s:.8,add:0,gl:1}),(n.id===e.my||r.id===e.my)&&(i.kick(.2+(n.h===3||n.h===10||n.h===2?.12:0),Jt(h),Pt(h)),r.k===I.HERO&&(e.stop=.045))}else this.flash(o,a,l,D.white,.35,.09),this.sparks(o,a,l,D.white,3,{sp:3.4,s:.7})}e_dmg(t,e){let i=this.E(t.u);i&&(t.d||(i.flash=Math.max(i.flash,i.k===I.HERO?.55:i.k===I.TOWER||i.k===I.CORE?.16:.75),i.body&&(i.body.flinch=1)),t.c&&this.seen(t.x,t.y)&&(this.fx.put({x:t.x,y:1.2,z:t.y,f:j.star,s:[.3,1.2],se:2,c:Qt,k:1.8,life:.2,r:Et(),z0:.8}),this.sparks(t.x,1,t.y,Qt,6,{sp:7})),e.num(t,i))}e_fire(){}e_die(t,e,i){let n=this.E(t.u),r=t.x,a=t.y;t.kk===I.HERO?(i.light(r,1.5,a,D.white,8,7,.5),this.ring(r,a,2.6,[1,.35,.25],.7),this.puff(r,a,D.dark,8,{a:.5}),i.many(16,()=>{let o=Et()*se,l=H(0,.6);return{x:r+Jt(o)*l,y:H(.2,1),z:a+Pt(o)*l,vy:H(1,3.2),vx:H(-.4,.4),vz:H(-.4,.4),f:j.ember,s:[H(.05,.1),.02],c:Qt,k:1.8,life:H(.8,1.8),wait:H(.4,1.2)}}),n&&n.id===e.my&&i.kick(.6)):t.kk!==I.TOWER&&t.kk!==I.CORE&&i.many(8,()=>({x:r+H(-.4,.4),y:H(.2,.8),z:a+H(-.4,.4),vy:H(.6,1.8),f:j.ember,s:[.06,.02],c:D.amber,k:1.5,life:H(.5,1),wait:H(.5,.9)}))}e_gold(t,e,i){if(!(t.u!==e.my||!t.l)){for(let n=0;n<3;n++)this.pop("coin",t.x,.6,t.y,{vx:H(-1.6,1.6),vz:H(-1.6,1.6),vy:H(3.4,5.4),s:.95,life:.55+n*.06,fn:()=>{}});e.num(t),this.fx.put({x:t.x,y:.8,z:t.y,f:j.star,s:[.15,.6],c:Qt,k:1.6,life:.25,z0:.5})}}e_level(t,e,i){let n=this.E(t.u);if(!n)return;let r={get x(){return n.sx??n.x},get z(){return n.sy??n.y}};i.put({x:0,y:2.2,z:0,fol:r,f:j.shaft,m:3,s:[.9,1.15],h:2.4,c:Qt,k:1.5,life:.9,in:.12,out:.5}),i.put({x:0,y:.06,z:0,fol:r,f:j.rune,m:1,s:[.7,1.7],se:2,c:Qt,k:1.6,life:.95,r:0,vr:1.2,out:.5}),i.many(14,()=>{let a=Et()*se,o=H(.4,.9);return{x:Jt(a)*o,y:.1,z:Pt(a)*o,fol:r,vy:H(1.5,4),f:j.ember,s:[.07,.02],c:Qt,k:2,life:H(.5,1),wait:Et()*.3}}),i.light(n.x,1.5,n.y,Qt,7,6,.8)}e_heal(t,e,i){let n=this.E(t.u);!n||n.k!==I.HERO||!n.on||t.v<40||(i.many(5,()=>({x:n.sx+H(-.5,.5),y:H(.3,1.1),z:n.sy+H(-.4,.4),vy:H(.9,1.7),f:j.plus,s:[H(.09,.16),.06],c:D.heal,k:1.4,life:H(.5,.9),wait:Et()*.2})),e.num(t,n))}e_shield(t,e,i){let n=this.E(t.u);!n||!n.on||i.put({x:n.sx,y:.95,z:n.sy,f:j.bubble,s:[1.6,1.15],se:2,c:D.steel,k:1.4,life:.3,z0:.6})}e_plate(t){this.chips(t.x,t.y,6,{h:1.6}),this.sparks(t.x,1.6,t.y,Qt,10)}e_blink(t,e,i){var o;let n=this.E(t.u),r=n&&n.k===I.HERO?wn[n.h]:{a:Qt},a=r.k===3?D.silver:r.a;for(let[l,c]of[[t.x,t.y],[t.x2,t.y2]])this.ring(l,c,1.3,a,.35),i.put({x:l,y:1,z:c,f:j.star,s:[.4,1.7],c:a,k:1.6,life:.22,z0:.6});i.rope({x:t.x,y:.9,z:t.y,x2:t.x2,y2:.9,z2:t.y2,w:.35,c:a,kind:1,life:.22,taper:1}),(o=n==null?void 0:n.body)!=null&&o.sp&&n.body.sp.reset()}e_reap(t,e,i){this.ring(t.x,t.y,1.6,D.red,.5),this.slashAt(t.x,1,t.y,0,D.red,1.6,{life:.3}),this.flash(t.x,1,t.y,D.red,1.4,.25),i.light(t.x,1.4,t.y,D.red,7,6,.4)}e_cull(t,e,i){this.slashAt(t.x,.9,t.y,0,Qt,1.4,{life:.28}),i.rope({x:t.x+.3,y:9,z:t.y-.4,x2:t.x,y2:.3,z2:t.y,w:.22,c:Qt,kind:1,jag:.8,life:.25}),this.ring(t.x,t.y,1.4,Qt,.4)}e_spell(t,e,i){let n=this.E(t.u);if(!n)return;let r={get x(){return n.sx??n.x},get z(){return n.sy??n.y}},a=[Qt,we("#bff0ff"),D.heal,D.white,D.steel,D.red,D.red,Qt][t.v]||Qt;i.put({x:0,y:.06,z:0,fol:r,f:j.rune,m:1,s:[.6,1.5],se:2,c:a,k:1.4,life:.55,vr:2,out:.5}),t.v===1&&i.many(8,()=>({x:H(-.5,.5),y:H(.3,1.4),z:H(-.5,.5),fol:r,f:j.wind,s:[.5,.9],c:a,a:.6,life:.4,wait:Et()*.5,r:Et()}))}e_use(t,e){this.e_spell({u:t.u,v:0},e,this.fx)}e_homed(t,e,i){i.put({x:t.x,y:3,z:t.y,f:j.shaft,m:3,s:[1,1.2],h:3,c:Qt,k:1.7,life:.7,out:.6}),this.ring(t.x,t.y,2,Qt,.5)}e_rise(t,e,i){let n=this.E(t.u);n&&this.e_homed({x:n.x,y:n.y},e,i)}e_tshot(t,e,i){let n=this.E(t.u);if(!n||!n.on)return;let r=n.k===I.CORE?2.9:3.7,a=we(n.team);i.put({x:n.x,y:r,z:n.y,f:j.star,s:[.8,2.2],c:a,k:2,life:.2,z0:.8}),this.flash(n.x,r,n.y,a,1.3,.16),i.light(n.x,r-.6,n.y,a,9,7,.25)}e_thit(t,e,i){let n=t.c||D.amber;this.hit(t.x,.9,t.y,n,1.5),this.ring(t.x,t.y,1.3,n,.3),i.light(t.x,1.2,t.y,n,6,5,.22),t.u===e.my&&i.kick(.5)}e_slam(t,e,i){this.crack(t.x,t.y,t.r*.95,D.fire,1.8),this.ring(t.x,t.y,t.r*1.15,D.amber,.5),this.dust(t.x,t.y,14,{r:t.r*.6,k:2,s:1.6}),this.chips(t.x,t.y,10,{k:1.2,s:1.4}),i.kick(.7),i.light(t.x,1,t.y,D.fire,10,8,.4)}e_slamup(t,e){var n,r;let i=this.E(t.u);(r=(n=i==null?void 0:i.body)==null?void 0:n.play)==null||r.call(n,"slam",t.T/30/.55),(this.slams||=[]).push({x:t.x,y:t.y,r:t.r,t:0,T:t.T/30})}e_pounce(t){var e,i,n;(n=(i=(e=this.E(t.u))==null?void 0:e.body)==null?void 0:i.play)==null||n.call(i,"hop",.36)}e_bite(t){this.fx.put({x:t.x,y:.7,z:t.y,f:j.claw,s:[.4,.7],c:D.white,k:1.5,life:.2,r:H(-.5,.5),z0:.6}),this.drops(t.x,.7,t.y,D.blood,3,{add:0,s:.8})}e_petgone(t){this.puff(t.x,t.y,t.n==="coil"?D.volt:this.dustC(),6,{a:.5}),t.n!=="bear"&&this.chips(t.x,t.y,4)}e_clunk(t){this.sparks(t.x,.9,t.y,D.white,6),this.chips(t.x,t.y,2,{h:.8,k:.6})}e_bolt(t,e,i){this.zap(t.x,9,t.y,t.x,.2,t.y,D.volt,.28),this.ring(t.x,t.y,1.3,D.volt,.3),this.flash(t.x,.7,t.y,D.volt,1.1),i.light(t.x,1.5,t.y,D.volt,8,6,.25)}e_arc(t){this.zap(t.x,1,t.y,t.x2,.9,t.y2,D.volt,.2),this.sparks(t.x2,.9,t.y2,D.volt,5)}e_snip(t){this.slashAt(t.x,1,t.y,0,D.silver,1.2),this.hit(t.x,1,t.y,D.silver,1.2)}zap(t,e,i,n,r,a,o,l=.2,c=.07){let h={x:t,y:e,z:i,x2:n,y2:r,z2:a,c:o,kind:1,jag:.55,life:l,n:14};this.fx.rope({...h,w:c*2.6,a:.5}),this.fx.rope({...h,w:c*1.1,jag:.4})}e_tower(t,e,i){let n=t.x,r=t.y;for(let a of e.ents.values())(a.k===I.TOWER||a.k===I.CORE)&&Math.abs(a.x-n)<.5&&Math.abs(a.y-r)<.5&&(a.fall=.001,a.u.uGlow.value=.15);i.kick(1.1),i.light(n,2,r,D.fire,16,12,1.1),this.ring(n,r,5,D.amber,.8),this.flash(n,1.8,r,D.amber,4,.35),this.crack(n,r,3,D.fire,3);for(let a=0;a<3;a++)i.after(a*.16,()=>{this.dust(n,r,16,{r:1.2,k:2.6,s:2.6,life:1.6}),this.chips(n,r,12,{h:2.4-a*.7,k:1.25,s:2.1}),this.puff(n,r,this.dustC(),8,{s:1.8,a:.6,life:1.6})});i.many(26,()=>({x:n+H(-1,1),y:H(.4,3),z:r+H(-1,1),vx:H(-2,2),vz:H(-2,2),vy:H(1,5),dr:1.2,f:j.ember,s:[H(.06,.13),.02],c:D.fire,c2:D.red,k:2.2,life:H(.8,2.2)}))}e_bossdown(t,e,i){i.kick(.9)}e_buff(t,e,i){let n=this.E(t.u);if(!n)return;let r=t.v===Rt.TIDE?D.sea:t.v===Rt.EMBER?D.fire:Qt;this.ring(n.x,n.y,1.8,r,.6),i.put({x:n.x,y:1.8,z:n.y,f:j.shaft,m:3,s:[.8,1],h:2,c:r,k:1.4,life:.6})}e_dawned(t,e,i){let n=this.E(t.u);n&&(this.e_homed({x:n.x,y:n.y},e,i),this.ring(n.x,n.y,3,Qt,.7))}e_learn(){}rise(t){this.dust(t.x,t.y,8,{r:.5,s:1.2}),t.n!=="coil"&&this.chips(t.x,t.y,5)}x_puff(t){this.puff(t.x,t.y,t.c==="dark"?D.dark:D.smoke,14),this.fx.many(6,()=>({x:t.x,y:1,z:t.y,vx:H(-2,2),vz:H(-2,2),vy:H(0,2),g:2,f:j.spark,m:2,s:[.12,.04],h:.25,c:Qt,k:1.6,life:.4}))}x_broad(t,e){this.hit(t.x,1,t.y,Qt,1.6),this.ring(t.x,t.y,1.1,Qt,.25)}x_longhit(t,e,i){let n=Math.atan2(t.dy,t.dx);this.hit(t.x,1,t.y,Qt,2.2),this.ring(t.x,t.y,2.6,Qt,.45),this.sparks(t.x,1,t.y,Qt,24,{a:n,w:.5,sp:13}),i.put({x:t.x,y:1,z:t.y,f:j.star,s:[1,3.4],c:D.white,k:1.8,life:.25,z0:1}),i.light(t.x,1.3,t.y,Qt,12,8,.4),i.kick(.7,Jt(n),Pt(n)),e.stop=.07}x_boulder(t,e,i){this.lob("boulder",t,t.T/30,3.2,1)}lob(t,e,i,n,r,a={}){let o=this.bit(t,a.t??2),l={m:o,t:0,life:i,s:r,lob:[e.x,e.y,e.x2,e.y2,n],rx:a.rx??7,ry:a.ry??3,rz:a.rz??0,end:a.end,grow:a.grow,trail:a.trail};return o.position.set(e.x,1.2,e.y),o.scale.setScalar(r),this.pops.push(l),l}x_boulderhit(t,e,i){this.crack(t.x,t.y,t.r*1.15,D.amber,1.4),this.ring(t.x,t.y,t.r*1.25,we("#ffd9a0"),.4),this.dust(t.x,t.y,12,{r:t.r*.5,k:2,s:1.4}),this.chips(t.x,t.y,9,{k:1.1,s:1.3}),i.kick(.45)}x_nethit(t){this.dust(t.x,t.y,4),this.sparks(t.x,.8,t.y,D.white,5)}x_slidehit(t,e,i){this.hit(t.x,.9,t.y,D.amber,1.5),this.chips(t.x,t.y,6),this.dust(t.x,t.y,6,{s:1.4}),i.kick(.4)}x_toss(t,e){let i={trap:"trap",gill:"gillnet",pot:"pot"}[t.w];this.lob(i,t,t.T/30,t.w==="gill"?2.6:1.8,t.w==="gill"?.6:1,{rx:t.w==="gill"?0:9,ry:t.w==="gill"?6:2,grow:t.w==="gill"?1.6:0})}x_trapsnap(t,e,i){this.hit(t.x,.4,t.y,D.silver,1.6),this.ring(t.x,t.y,1.5,D.silver,.3),this.dust(t.x,t.y,6),this.sparks(t.x,.3,t.y,Qt,12,{sp:7}),i.kick(.35)}x_bash(t,e,i){this.hit(t.x,1,t.y,D.white,1.9),this.ring(t.x,t.y,1.7,D.amber,.35),this.dust(t.x,t.y,6),i.kick(.55),e.stop=.05}x_roar(t,e,i){for(let r=0;r<3;r++)this.ring(t.x,t.y,2.4+r*.8,D.amber,.5,{wait:r*.1,a:.7});this.puff(t.x,t.y,this.dustC(),8,{a:.5});let n={x:t.x,y:t.y};this.chips(t.x,t.y,5),i.kick(.5)}x_moss(t,e,i){this.mark(t.x,t.y,1.3,j.moss,D.moss,1.2,{a:.9}),i.many(10,()=>{let n=Et()*se,r=H(.4,.9);return{x:t.x+Jt(n)*r,y:.1,z:t.y+Pt(n)*r,vy:H(.6,1.8),f:j.leaf,s:[.1,.07],r:Et()*se,vr:3,c:D.leaf,add:.05,life:H(.6,1.1)}})}x_lashhit(t){this.chips(t.x,t.y,4),this.dust(t.x,t.y,5),this.hit(t.x,.7,t.y,we("#c9e07a"),1.1)}x_wallup(t,e,i){for(let n=-2;n<=2;n++)this.dust(t.x+t.dx*n,t.y+t.dy*n,4,{s:1.5,k:1.4}),this.chips(t.x+t.dx*n,t.y+t.dy*n,3);i.kick(.4)}x_quake(t,e,i){i.many(9,()=>{let n=Et()*se,r=Math.sqrt(Et())*t.r;return{x:t.x+Jt(n)*r,y:.2,z:t.y+Pt(n)*r,vy:H(1,2.4),f:j.smoke,s:[.3,.8],r:Et()*6,c:this.dustC(),a:.5,add:0,ero:1,life:.7}});for(let n=0;n<5;n++){let r=Et()*se,a=Math.sqrt(Et())*t.r;this.chips(t.x+Jt(r)*a,t.y+Pt(r)*a,2,{k:1,s:1.3})}this.ring(t.x,t.y,t.r,D.amber,.4,{a:.6}),i.kick(.45)}x_lastburst(t,e,i){this.crack(t.x,t.y,t.r,D.fire,2.4),this.ring(t.x,t.y,t.r*1.25,D.amber,.55),this.ring(t.x,t.y,t.r*.9,D.white,.35),this.dust(t.x,t.y,24,{r:t.r*.7,k:2.6,s:2}),this.chips(t.x,t.y,22,{k:1.6,s:1.8});for(let n=0;n<10;n++){let r=n/10*se+H(-.2,.2),a=t.r*H(.45,.9);this.spike(t.x+Jt(r)*a,t.y+Pt(r)*a,r,H(.8,1.35))}i.kick(1),i.light(t.x,1.4,t.y,D.fire,16,11,.7),e.stop=.06}spike(t,e,i,n=1,r=.9,a="rock"){let o=this.bit(a);o.position.set(t,-1,e),o.rotation.set(.35,Hs/2-i,0),o.scale.setScalar(n),this.pops.push({m:o,t:0,life:r,s:n,up:[t,e]})}x_hooked(t,e,i){this.hit(t.x,1,t.y,D.sea,1.6),this.splash(t.x,t.y,1.1),i.kick(.4),(this.hooks||=[]).push({u:t.u,by:t.by,t:0})}x_gillhit(t,e,i){this.splash(t.x,t.y,t.r*1.05),this.ring(t.x,t.y,t.r*1.1,D.sea,.4),(this.nets||=[]).push({x:t.x,y:t.y,r:t.r,t:0}),i.kick(.3)}x_floodend(t,e,i){this.splash(t.x,t.y,t.r*1.15,{n:3}),this.ring(t.x,t.y,t.r*1.35,D.foam,.6);for(let n=0;n<12;n++){let r=n/12*se;this.drops(t.x+Jt(r)*t.r*.7,.3,t.y+Pt(r)*t.r*.7,D.foam,3,{a:r,k:1.5})}i.kick(.8),i.light(t.x,1.4,t.y,D.sea,12,10,.5)}x_feathers(t,e,i){this.puff(t.x,t.y,D.crow,8,{a:.8}),i.many(14,()=>{let n=Et()*se,r=H(1,4);return{x:t.x,y:H(.4,1.6),z:t.y,vx:Jt(n)*r,vz:Pt(n)*r,vy:H(.5,3),g:3,dr:2.4,f:j.feather,s:[H(.15,.24),.14],r:Et()*se,vr:H(-6,6),c:D.crow,add:0,heat:.05,life:H(.6,1.3)}})}x_cut(t,e,i){this.slashAt(t.x,1,t.y,t.a,D.silver,1.35),this.slashAt(t.x,1,t.y,t.a,D.ink,1.6,{add:0,k:1,life:.32}),this.drops(t.x,1,t.y,D.blood,7,{a:t.a,add:0}),i.kick(.4),e.stop=.04}x_smoke(t,e,i){this.puff(t.x,t.y,e.S&&this.isShade(t)?D.crow:we("#a9b0bb"),18,{s:1.25,k:1.3}),this.ring(t.x,t.y,1.9,D.silver,.35,{a:.6})}isShade(t){for(let e of this.v.ents.values())if(e.k===I.HERO&&e.h===5&&Math.hypot(e.x-t.x,e.y-t.y)<1)return!0;return!1}x_back(t){this.slashAt(t.x,1.1,t.y,0,D.red,.8,{life:.22}),this.fx.put({x:t.x,y:1.4,z:t.y,f:j.star,s:[.3,1],c:D.red,k:1.8,life:.22,z0:.8})}x_hushcut(t,e,i){for(let n=0;n<3;n++)this.fx.after(n*.05,()=>this.slashAt(t.x,1,t.y,t.a,n&1?D.silver:D.red,1.6+n*.2,{r:t.a+n*1.1,life:.3}));this.x_feathers(t,e,i),this.ring(t.x,t.y,2,D.silver,.4),i.kick(.7),e.stop=.07,i.light(t.x,1.3,t.y,D.red,8,6,.35)}x_snuffhit(t){this.hit(t.x,1,t.y,D.silver,1),this.puff(t.x,t.y,D.crow,5,{a:.6})}x_plant(t,e,i){this.dust(t.x,t.y,6),this.ring(t.x,t.y,1.4,D.volt,.4),this.sparks(t.x,.8,t.y,D.volt,10)}x_mechslam(t,e,i){this.crack(t.x,t.y,t.r,D.brass,2),this.ring(t.x,t.y,t.r*1.2,D.brass,.5),this.dust(t.x,t.y,18,{r:1.4,k:2.4,s:1.8}),this.chips(t.x,t.y,12,{k:1.3,s:1.4}),this.sparks(t.x,.5,t.y,D.volt,20,{sp:9}),i.light(t.x,1.6,t.y,D.volt,12,9,.5),i.kick(.9),e.stop=.06}x_mechhit(t,e,i){this.ring(t.x,t.y,t.r,D.brass,.35),this.dust(t.x,t.y,7,{k:1.5}),this.chips(t.x,t.y,4),this.sparks(t.x,.6,t.y,D.volt,8),i.kick(.4)}x_zap(t,e,i){this.zap(t.x,1.05,t.y,t.x2,.8,t.y2,D.volt,.22,.06),this.sparks(t.x2,.8,t.y2,D.volt,6),i.light(t.x,1.4,t.y,D.volt,4,4,.15)}x_bitehit(t){this.e_bite(t),this.hit(t.x,.8,t.y,D.white,1.2),this.dust(t.x,t.y,4)}x_petals(t,e,i){this.petals(t.x,t.y,t.r,10+t.r*7),t.r>1.5&&(this.ring(t.x,t.y,t.r*1.1,D.pink,.45),i.light(t.x,1.2,t.y,D.pink,6,6,.35))}x_windhit(t){this.petals(t.x,t.y,1,6),this.slashAt(t.x,.9,t.y,0,D.petal,.9,{m:1})}x_catch(t){this.petals(t.x,t.y,1,8),this.ring(t.x,t.y,1.1,D.petal,.3)}x_fold(t){this.petals(t.x,t.y,1,7)}x_lampfall(t,e,i){let n=t.n>=5;this.ring(t.x,t.y,t.r*(n?1.2:.95),D.amber,.4,{a:n?1:.7});for(let r=0;r<(n?7:3);r++){let a=Et()*se,o=Math.sqrt(Et())*t.r*.85,l=t.x+Jt(a)*o,c=t.y+Pt(a)*o;this.flash(l,.4,c,D.amber,.8,.22),i.many(6,()=>({x:l,y:.2,z:c,vx:H(-1.6,1.6),vz:H(-1.6,1.6),vy:H(1,3.4),f:Et()<.5?j.flame:j.flame2,s:[.2,.42],c:D.amber,c2:D.fire,k:1.5,life:H(.3,.55),r:H(-.4,.4),add:.8})),this.mark(l,c,.5,j.scorch,[.02,.01,.01],1.6,{a:.7}),this.petals(l,c,1,3,{f:j.paper,c:D.paper})}i.light(t.x,1.6,t.y,D.amber,n?13:7,8,.35),i.kick(n?.7:.25)}x_lunge(t,e,i){let n=wn[8].a;i.many(6,r=>({x:t.x,y:H(.5,1.4),z:t.y,vx:Jt(t.a)*H(8,14),vz:Pt(t.a)*H(8,14),f:j.spark,m:2,s:[.9,.4],h:.08,c:n,k:1.4,life:.16})),this.dust(t.x,t.y,3)}x_iai(t,e,i){let n=t.a+Hs/2;i.rope({x:t.x-Jt(n)*1.7,y:.7,z:t.y-Pt(n)*1.7,x2:t.x+Jt(n)*1.7,y2:1.5,z2:t.y+Pt(n)*1.7,w:.12,c:D.white,kind:1,life:.2,taper:1}),this.slashAt(t.x,1.05,t.y,t.a,wn[8].b,1.5,{life:.28}),this.hit(t.x,1,t.y,D.white,1.3),i.kick(.3)}x_leap(t){this.dust(t.x,t.y,9,{k:1.6}),this.ring(t.x,t.y,1.6,D.silver,.35)}x_starhit(t){this.hit(t.x,.95,t.y,D.silver,.9)}x_hawkhit(t,e,i){this.crack(t.x,t.y,t.r,we("#bfe0ff"),1.8),this.ring(t.x,t.y,t.r*1.3,D.silver,.45),i.rope({x:t.x,y:8,z:t.y-1,x2:t.x,y2:0,z2:t.y,w:.32,c:D.white,kind:1,life:.22,taper:1});for(let n=0;n<4;n++){let r=n/4*Hs+.3;i.rope({x:t.x-Jt(r)*t.r,y:.15,z:t.y-Pt(r)*t.r,x2:t.x+Jt(r)*t.r,y2:.15,z2:t.y+Pt(r)*t.r,w:.12,c:n&1?wn[8].b:D.white,kind:1,life:.3,taper:1})}this.dust(t.x,t.y,14,{r:1,k:2.2,s:1.4}),this.chips(t.x,t.y,9),this.fx.many(12,()=>{let n=Et()*se,r=H(2,6);return{x:t.x,y:.5,z:t.y,vx:Jt(n)*r,vz:Pt(n)*r,vy:H(1,4),g:4,dr:2,f:j.feather,s:[.2,.16],r:Et()*6,vr:H(-6,6),c:D.white,add:.2,life:H(.5,1)}}),i.light(t.x,1.4,t.y,D.silver,12,8,.4),i.kick(.85),e.stop=.06}ink(t,e,i,n=10){this.mark(t,e,i,Et()<.5?j.ink:j.ink2,D.ink,2.2,{a:.92,from:.4,ero:.9}),this.drops(t,.6,e,D.inkb,n,{add:0,gl:.6,s:1.3}),this.fx.many(4,()=>({x:t+H(-.3,.3),y:H(.4,1.1),z:e+H(-.3,.3),vx:H(-1,1),vz:H(-1,1),vy:H(.2,1),dr:2,f:j.wisp,s:[.4,.95],r:Et()*6,c:D.inkb,a:.7,add:0,heat:.3,ero:1,life:.6}))}x_inkburst(t,e,i){this.ink(t.x,t.y,1.5,16),this.ring(t.x,t.y,1.7,we("#8fa2ff"),.4),this.flash(t.x,1,t.y,we("#8fa2ff"),1.2,.2),i.light(t.x,1.2,t.y,we("#7f92ff"),7,6,.35)}x_stroke(t,e,i){for(let r=0;r<9;r++){let a=r/8,o=t.x+(t.x2-t.x)*a,l=t.y+(t.y2-t.y)*a;i.after(a*.12,()=>{this.drops(o,.3,l,D.inkb,3,{add:0,gl:.6,s:1.2}),r%3===1&&this.ink(o,l,.5,2)})}i.rope({x:t.x,y:.5,z:t.y,x2:t.x2,y2:.5,z2:t.y2,w:.7,c:D.ink,kind:3,life:.5}),i.rope({x:t.x,y:.55,z:t.y,x2:t.x2,y2:.55,z2:t.y2,w:.12,c:we("#9fb0ff"),kind:1,life:.25,taper:1}),i.kick(.25)}x_blothit(t,e,i){this.ink(t.x,t.y,t.r*1.1,18),this.ring(t.x,t.y,t.r*1.15,we("#8fa2ff"),.45),i.kick(.35),i.light(t.x,1,t.y,we("#7f92ff"),6,6,.3)}x_tidehit(t){this.ink(t.x,t.y,.9,8),this.hit(t.x,1,t.y,we("#9fb0ff"),1.4)}x_maul(t,e,i){this.hit(t.x,.9,t.y,Qt,1.7),this.ring(t.x,t.y,1.5,Qt,.35),this.chips(t.x,t.y,5),i.kick(.4)}x_dam(t,e,i){this.splash(t.x,t.y,t.r,{n:1.6}),this.crack(t.x,t.y,t.r*.9,D.sea,1.4),this.ring(t.x,t.y,t.r*1.2,Qt,.45),this.chips(t.x,t.y,8),i.kick(.6),i.light(t.x,1.3,t.y,D.sea,9,7,.4)}x_fallstart(t,e,i){(this.slams||=[]).push({x:t.x,y:t.y,r:t.r,t:0,T:t.T/30,c:D.sea,water:1})}x_cataract(t,e,i){this.splash(t.x,t.y,t.r*1.2,{n:3}),this.crack(t.x,t.y,t.r,D.sea,2),this.ring(t.x,t.y,t.r*1.4,D.foam,.6);for(let n=0;n<7;n++){let r=Et()*se,a=Et()*t.r*.7,o=t.x+Jt(r)*a,l=t.y+Pt(r)*a;i.put({x:o,y:3.4,z:l,f:j.shaft,m:3,s:[1.2,1.4],h:2.6,c:D.foam,k:1.1,life:.5,add:.6,out:.6})}this.chips(t.x,t.y,12),i.light(t.x,2,t.y,D.sea,14,10,.6),i.kick(1),e.stop=.06}shotEnd(t){var n;let e=t.n;if(!this.seen(t.x,t.y))return;let i=e.tg&&this.E(e.tg);if(!(e.h==="net"||e.h==="reel"||e.h==="greg"))if(e.h==="basic"||e.h==="creep"||e.h==="tower"){let r=i?.95:.8,a=i?i.x:t.x,o=i?i.y:t.y;if(e.h==="tower")return void this.e_thit({x:a,y:o,u:e.tg,c:we(this.v.team(e.t))},this.v,this.fx);if(e.h==="creep"){this.flash(a,r*.8,o,D.amber,.45,.12),this.sparks(a,.7,o,D.amber,4,{sp:3});return}let l=this.v.S.u.find(h=>h.id===e.src),c=l?l.h:0;c===7?(this.petals(a,o,.6,6),this.flash(a,r,o,D.pink,.6)):c===9?this.ink(a,o,.45,4):(this.hit(a,r,o,((n=wn[c])==null?void 0:n.a)||Qt,1),i&&i.k!==I.TOWER&&i.k!==I.CORE&&this.drops(a,r,o,D.blood,3,{add:0,s:.7}))}else e.h!=="star"&&e.h!=="wind"&&e.h!=="tide"&&e.h!=="surge"&&e.h!=="lash"&&this.sparks(t.x,.9,t.y,D.white,5)}frame(t,e){let i=this.v,n=i.S,r=this.fx,a=r.mk,o=i.time;for(let l of this.live)this.free(l);this.live.length=0,this.team.forEach((l,c)=>{l.userData.u.uTeam.value.set(i.team(c)),l.userData.u.uVis.value=1}),this.pops=this.pops.filter(l=>{var f;l.t+=t;let c=l.m,h=l.t/l.life;if(h>=1)return(f=l.end)==null||f.call(l),this.free(c),!1;if(l.lob){let[d,p,u,x,m]=l.lob;return c.position.set(d+(u-d)*h,1.2*(1-h)+m*4*h*(1-h)+.1,p+(x-p)*h),c.rotation.x+=l.rx*t,c.rotation.y+=l.ry*t,c.scale.setScalar(l.s*(1+(l.grow||0)*h)),!0}if(l.up){let d=h<.12?h/.12:h>.7?1-(h-.7)/.3:1;return c.position.y=-1.1*l.s*(1-d),!0}return l.vy-=l.g*t,c.position.x+=l.vx*t,c.position.y+=l.vy*t,c.position.z+=l.vz*t,c.rotation.x+=l.rx*t,c.rotation.y+=l.ry*t,c.rotation.z+=l.rz*t,c.position.y<l.floor&&l.vy<0&&(c.position.y=l.floor,l.vy*=-.35,l.vx*=.55,l.vz*=.55,l.rx*=.5,l.rz*=.5),c.scale.setScalar(l.s*(h>.7?(1-h)/.3:1)),!0}),this.slams&&(this.slams=this.slams.filter(l=>(l.t+=t,l.t>=l.T?!1:(a.add(Ge.disc,l.x,l.y,0,l.r,l.r,l.c||D.red,.95,l.t/l.T),!0)))),this.hooks&&(this.hooks=this.hooks.filter(l=>{l.t+=t;let c=this.E(l.by),h=this.E(l.u);return!c||!h||l.t>.7?!1:(this.line(c,h.sx,1,h.sy),this.every("hk"+l.u,t,30,()=>this.splash1(h.sx,h.sy)),!0)})),this.nets&&(this.nets=this.nets.filter(l=>{if(l.t+=t,l.t>1.1)return!1;let c=this.use("gillnet",2,l.x,.12,l.y,0,l.r/1.5*Math.min(1,.7+l.t*3));return c.scale.y*=.5*(1-l.t*.6),!0})),this.shots(t,e),this.zones(t,e),this.wallsUp(t),this.units(t,e),this.towers(t),this.aim()}splash1(t,e){this.fx.put({x:t+H(-.3,.3),y:.2,z:e+H(-.3,.3),f:j.foam,m:1,s:[.2,.7],c:D.foam,a:.5,add:.3,life:.35})}line(t,e,i,n){var a;let r=new dh(t.sx,1.8,t.sy);if((a=t.arms)!=null&&a[0]){let o=t.arms[0];o.b.updateWorldMatrix(!0,!1),r.copy(o.t).applyMatrix4(o.b.matrixWorld)}this.fx.rope({x:r.x,y:r.y,z:r.z,x2:e,y2:i,z2:n,w:.032,c:D.white,kind:2,sag:.18,life:1e-4,t:0,n:14})}shots(t,e){let i=this.v,n=this.fx,r=i.S,a=i.my;for(let o of i.pr.values()){let l=o.n;if(l.dl>0)continue;let c=o.px+(o.x-o.px)*e,h=o.py+(o.y-o.py)*e;if(!this.seen(c,h)){l.h==="greg"&&this.greg(l,c,h);continue}let f=o.x-o.px,d=o.y-o.py,p=Math.abs(f)+Math.abs(d)>.01?Math.atan2(d,f):Math.atan2(l.dy,l.dx),u=i.time;o.t=(o.t||0)+t;let x=Jt(p),m=Pt(p),g=r.u.find(M=>M.id===l.src),v=g&&g.k===I.HERO?g.h:-1,b=wn[v]||wn[0],_=(M,w=.09,y=.5)=>n.put({x:c-x*y*.4,y:1,z:h-m*y*.4,vx:x*.01,vz:m*.01,f:j.spark,m:2,s:[y,y*.6],h:w/y,c:M,k:1.4,life:.12,in:.01});switch(l.h){case"basic":if(v===0){let M=g.p.n===0;this.use("arrow",l.t,c,1.05,h,p,1),_(M?Qt:D.white,M?.16:.07,M?1.1:.7),M&&n.sp.add(c+x*.4,1.05,h+m*.4,0,.4,.4,j.glow,0,Qt[0]*1.6,Qt[1]*1.6,Qt[2],1,1,0,1,.3)}else if(v===1)this.use("hatchet",l.t,c,1,h,p,1,u*26+l.id),(u*60|0)%2&&n.put({x:c,y:1,z:h,f:j.arc,m:0,s:[.34,.3],c:b.a,k:.9,a:.5,life:.1,r:u*26});else if(v===7){for(let M=0;M<3;M++){let w=u*14+M*se/3;n.sp.add(c+Jt(w)*.2,1+Pt(w)*.2,h,w,.17,.17,j.petal,0,D.petal[0]*1.2,D.petal[1]*1.2,D.petal[2]*1.2,1,.1,0,.3,.2)}n.sp.add(c,1,h,0,.5,.5,j.glow,0,D.pink[0],D.pink[1],D.pink[2],.7,1,0,.6,.1),this.every("b"+l.id,t,26,()=>this.petals1(c,h))}else v===9?(n.sp.add(c,1,h,u*9,.34,.34,j.ink,0,.03,.03,.06,1,0,0,.1,.2),n.sp.add(c,1,h,0,.55,.55,j.glow,0,.3,.36,1,.5,1,0,.3,.1),this.every("b"+l.id,t,40,()=>n.put({x:c,y:1,z:h,f:j.drop,m:2,vx:-x,vz:-m,vy:.5,g:6,s:[.12,.04],h:.7,c:D.ink,add:0,life:.3}))):_(b.a,.1,.6);break;case"creep":{let M=D.amber;n.sp.add(c,.85,h,0,.24,.24,j.glow,0,M[0]*1.8,M[1]*1.8,M[2]*1.4,1,1,0,1,.2),this.every("b"+l.id,t,24,()=>n.put({x:c,y:.85,z:h,f:j.ember,s:[.1,.03],c:M,k:1.4,life:.25}));break}case"tower":{let M=we(i.team(l.t)),w=this.E(l.src),y=this.E(l.tg),S=2;if(w&&y){let R=Math.hypot(c-w.x,h-w.y),A=Math.hypot(y.x-w.x,y.y-w.y)||1;S=3.6+(1-3.6)*Math.min(1,R/A)}n.sp.add(c,S,h,u*7,.75,.75,j.star,0,M[0]*2,M[1]*2,M[2]*2,1,1,0,1,.3),n.sp.add(c,S,h,0,.62,.62,j.core,0,M[0]*1.6+.4,M[1]*1.6+.4,M[2]*1.6+.4,1,1,0,1,.35),this.every("b"+l.id,t,60,()=>n.put({x:c+H(-.1,.1),y:S+H(-.1,.1),z:h+H(-.1,.1),f:j.glow,s:[.42,.1],c:M,k:1.3,life:.28}));break}case"rico":case"rico2":this.use("longarrow",l.t,c,1.05,h,p,l.h==="rico"?.85:.7),_(Qt,.16,1.2),this.every("b"+l.id,t,40,()=>this.spark1(c,1.05,h,Qt));break;case"long":{this.use("longarrow",l.t,c,1.1,h,p,1.35),n.sp.add(c+x*.8,1.1,h+m*.8,0,1,1,j.glow,0,2.2,1.5,.6,1,1,0,1,.5),n.put({x:c-x*1.4,y:1.1,z:h-m*1.4,vx:x*.01,vz:m*.01,f:j.spark,m:2,s:[2.6,2],h:.15,c:Qt,k:1.8,life:.3,in:.01}),n.put({x:c,y:1.1,z:h,vx:x*.01,vz:m*.01,f:j.ring,m:0,s:[.2,.9],c:D.white,a:.7,life:.3}),this.every("b"+l.id,t,90,()=>this.spark1(c,1.1,h,Qt,3)),o.new&&(n.kick(.4),n.light(c,1.3,h,Qt,9,7,.3)),o.new=0;break}case"net":this.use("net",l.t,c,.95,h,u*9,Math.min(1,.4+o.t*3));break;case"slide":{let M=this.use("boulder",2,c,1,h,p,1.42,o.t*l.sp/1.05);this.every("b"+l.id,t,26,()=>this.dust(c-x*.8,h-m*.8,1,{s:1.6})),this.every("c"+l.id,t,7,()=>this.chips(c-x,h-m,1)),n.kick(.16);break}case"lash":{this.every("r"+l.id,t/n.dens,14,()=>{let M=H(-.45,.45);this.spike(c-m*M,h+x*M,p+H(-.6,.6),H(.75,1.15),1.1,"root"),this.dust(c,h,2,{s:1.1}),this.chips(c,h,1)});break}case"reel":{this.use("hook",l.t,c,1,h,p,1.4);let M=this.E(l.src);M&&this.line(M,c,1,h),n.sp.add(c,1,h,0,.45,.45,j.glow,0,.3,1,1,.8,1,0,.6,.2),this.every("b"+l.id,t,30,()=>this.drops(c,1,h,D.foam,1,{k:.4}));break}case"snuff":this.use("feather",l.t,c,1,h,p,1.5,0,u*9),_(D.silver,.08,.7),this.every("b"+l.id,t,30,()=>n.put({x:c,y:1,z:h,f:j.wisp,s:[.2,.5],r:Et()*6,c:D.crow,a:.7,add:0,ero:1,life:.35}));break;case"greg":this.greg(l,c,h,p),this.every("b"+l.id,t,18,()=>this.dust(c,h,1));break;case"wind":{this.use("umbrella",l.t,c,.75,h,u*22,1),n.put({x:c,y:.7,z:h,f:j.arc2,m:1,s:[1.05,1.15],c:D.petal,k:1,a:.55,life:.12,r:u*22}),this.every("b"+l.id,t,24,()=>this.petals1(c,h));break}case"star":this.use("star",l.t,c,.95,h,u*30,1.15),n.put({x:c,y:.95,z:h,f:j.arc,m:1,s:[.5,.5],c:D.silver,k:1.1,a:.6,life:.08,r:-u*30});break;case"tide":case"surge":{let M=l.r,w=v===9,y=Math.round(M*2.6);for(let S=0;S<y;S++){let R=((S+.5)/y-.5)*2*M,A=Math.cos(R/M*1.2)*.5,k=c-m*R+x*A,U=h+x*R+m*A,P=Pt(u*9+S*1.7)*.12,B=w?[.05,.055,.13]:D.sea;n.sp.add(k,.62+P,U,0,.62,.72,j.crown,3,B[0],B[1],B[2],.95,w?0:.2,0,w?.45:.6,.2)}n.sp.add(c-x*.4,.08,h-m*.4,p,M*.9,M,j.surf,1,...w?[.04,.045,.1]:[.3,.8,.85],.95,w?0:.2,0,.5,.05),this.every("b"+l.id,t,40,()=>{let S=H(-M,M);w&&n.put({x:c-m*S-x,y:.04,z:h+x*S-m,f:Et()<.5?j.ink:j.ink2,m:1,s:[.4,.75],r:Et()*6,c:D.ink,a:.85,add:0,ero:1,life:1.2,z0:.02}),this.drops(c-m*S,.7,h+x*S,w?D.inkb:D.foam,1,{add:w?0:.3,gl:w?.7:1})}),n.kick(.18);break}default:_(D.white)}o.new=0}for(let o of i.ents.values())o.ov&&o.ovT!==r.tick&&o.un&&!(o.un.away>0)&&(o.ov=null)}greg(t,e,i,n=0){for(let r of this.v.ents.values())r.k===I.PET&&r.n==="greg"&&r.un.own===t.src&&(r.ov=[e,i,n],r.ovT=this.v.S.tick)}petals1(t,e){this.fx.put({x:t+H(-.3,.3),y:H(.6,1.2),z:e+H(-.3,.3),vx:H(-.8,.8),vz:H(-.8,.8),vy:H(-.3,.6),g:1.4,f:j.petal,s:[.11,.08],r:Et()*6,vr:H(-5,5),c:Et()<.6?D.petal:D.paper,add:.05,heat:.2,life:H(.4,.8)})}spark1(t,e,i,n,r=1){this.fx.put({x:t,y:e,z:i,vx:H(-1,1)*r,vz:H(-1,1)*r,vy:H(-.4,1.2)*r,g:4,f:j.spark,m:2,s:[.14,.05],h:.25,c:n,k:1.6,life:H(.15,.35)})}zones(t){let e=this.v,i=e.S,n=this.fx,r=n.mk,a=e.time;for(let o of i.zn){let l=o.fol?this.E(o.src):null,c=l?l.sx:o.x,h=l?l.sy:o.y;if(!this.seen(c,h))continue;let f=o.age/o.T,d=e.me<0||o.t===e.me,p=d?we("#7fc4ff"):D.red,u=Math.min(1,(o.T-o.age)/8,o.age/4+.25);switch(o.h){case"mark":r.add(Ge.disc,c,h,0,o.r,o.r,p,.95,f);break;case"trap":{this.use("trap",o.t,c,.02,h,o.id,o.age<11?.001:1.1),r.add(Ge.ring,c,h,0,o.r,o.r,p,d?.55:.75),(a*2+o.id|0)%3===0&&n.sp.add(c,.3,h,a,.22,.22,j.glint,0,1,.9,.7,.8,1,0,1,.3);break}case"last":{r.add(Ge.disc,c,h,0,o.r,o.r,D.amber,.8,f),n.sp.add(c,.05,h,o.id,o.r,o.r,j.crack,1,2.4,1.1,.3,.55+.35*Pt(a*18),1,0,1,.02),this.every("z"+o.id,t,26,()=>{let x=Et()*se,m=Math.sqrt(Et())*o.r;n.put({x:c+Jt(x)*m,y:.1,z:h+Pt(x)*m,vy:H(1.5,4),f:j.ember,s:[.09,.03],c:D.fire,k:2,life:H(.3,.7)})});break}case"flood":case"moat":case"pool":{let x=o.r,m=(o.h==="moat"?.8:.9)*u;n.sp.add(c,.04,h,a*.25,x,x,j.pool,1,.12,.55,.68,m,.25,0,.5,.01),n.sp.add(c,.05,h,-a*.4,x*.8,x*.8,j.pool,1,.16,.62,.72,m*.7,.45,0,.5,.015),n.sp.add(c,.06,h,a*.6,x*(1.02+.03*Pt(a*5)),x*1.02,j.foam,1,.8,1,1,m*.9,.35,0,.5,.02),o.h!=="pool"&&n.sp.add(c,.07,h,-a*2.2,x*.8,x*.8,j.swirl,1,.5,.95,1,m*.55,.8,0,.5,.025),r.add(Ge.ring,c,h,0,x,x,p,.5),this.every("z"+o.id,t,o.h==="flood"?34:18,()=>{let g=Et()*se,v=x*H(.75,1);n.put({x:c+Jt(g)*v,y:.32,z:h+Pt(g)*v,vx:-Pt(g)*3,vz:Jt(g)*3,f:j.crown,m:3,s:[.2,.55],c:D.foam,a:.7,add:.3,life:.4,se:2}),this.drops(c+Jt(g)*v,.2,h+Pt(g)*v,D.foam,1,{k:.7})});break}case"brolly":{let x=this.use("umbrella",o.t,c,.62+Pt(a*2.4)*.05,h,a*1.6,Math.min(1,.5+o.age/8));r.add(Ge.ring,c,h,0,.8,.8,D.pink,.8*u),n.sp.add(c,.05,h,a*.7,1,1,j.rune,1,1,.55,.62,.55*u,1,0,.6,.02),this.every("z"+o.id,t,5,()=>this.petals1(c,h));break}case"fall":{r.add(Ge.disc,c,h,0,o.r,o.r,d?D.amber:D.red,.85*u,f);let x=11;for(let m=0;m<4;m++){let g=Math.floor(o.age/x)+(m>1?1:0),v=o.age%x/x-(m>1?1:0)*1,b=Math.sin(g*91.7+m*47.3+o.id)*43758.5,_=b-Math.floor(b),M=(b*7.13%1+1)%1,w=_*se,y=Math.sqrt(M)*o.r*.8,S=(1-v)*5;S>7||v>1||(this.use("lantern",o.t,c+Jt(w)*y,S*.9+.1,h+Pt(w)*y,g+m,1.15,Pt(a*6+m)*.2),n.sp.add(c+Jt(w)*y,S*.9+.35,h+Pt(w)*y,0,.8,.8,j.glow,0,2,1,.35,.8,1,0,.8,.3))}break}case"log":this.use("log",2,c,.02,h,o.f||0,1),r.add(Ge.ring,c,h,0,.75,.75,D.silver,.6*u),this.every("z"+o.id,t,5,()=>n.put({x:c+H(-.4,.4),y:.3,z:h+H(-.4,.4),vy:.5,f:j.wisp,s:[.25,.6],r:Et()*6,c:D.smoke,a:.4,add:0,ero:1,life:.8}));break;case"stroke":{let x=Math.hypot(o.x2-o.x,o.y2-o.y),m=Math.atan2(o.y2-o.y,o.x2-o.x),g=Math.min(1,o.age/5),v=o.x+(o.x2-o.x)*g/2,b=o.y+(o.y2-o.y)*g/2;n.sp.add(v,.05,b,-m,x*g/2+.3,o.r*1.05,j.brush,1,.02,.02,.045,.95*u,0,0,.12,.02),n.sp.add(v,.055,b,-m,x*g/2,o.r*.8,j.brush,1,.25,.3,.9,.22*u,1,0,.2,.025);break}default:r.add(Ge.ring,c,h,0,o.r,o.r,p,.6)}}}wallsUp(t){let e=this.v,i=e.S,n=new Set;for(let r of i.wl){n.add(r.id);let a=Math.hypot(r.x2-r.x1,r.y2-r.y1),o=Math.atan2(r.y2-r.y1,r.x2-r.x1),l=r.T-r.left,c=Math.min(1,l/4,r.left/7),h=5;for(let f=0;f<h;f++){let d=(f+.5)/h,p=Math.sin(f*2.7+r.id)*.12;this.use(f&1?"wall":"rock",r.t,r.x1+(r.x2-r.x1)*d,(c-1)*1.7-p-.1,r.y1+(r.y2-r.y1)*d,o+Hs/2+Math.sin(f*5+r.id)*.3,1.12+p)}}}units(t,e){let i=this.v,n=i.S,r=this.fx,a=r.mk,o=i.time;for(let l of i.ents.values()){let c=l.un;if(!l.on||!c||l.fade<.3||l.k===I.TOWER||l.k===I.CORE)continue;let h=l.sx,f=l.sy,d=l.gh||0,p=l.id,u=l.k===I.HERO?2.15:1.35,x=0,m=0;if(l.k===I.HERO&&!l.dead){let b=c.t===i.me;a.add(Ge.foot,h,f,0,.72,.72,b||i.me<0&&!c.t?we("#4aa0ff"):we("#ff4b3c"),l.id===i.my?.85:.6),l.id===i.lock&&a.add(Ge.ring,h,f,0,1,1,D.red,1)}else l.id===i.lock&&a.add(Ge.ring,h,f,0,c.r+.35,c.r+.35,D.red,.9);if(l.dead)continue;let g=0,v=(b,_,M,w,y=1,S=1,R=0,A=0)=>r.sp.add(h,d+_,f,A,M,M,b,R,w[0],w[1],w[2],y,S,0,.7,R===1?.02:.5);for(let b of c.st){let _=Math.min(1,b.t/6);switch(b.k){case"shield":x+=b.v,m=Math.max(m,_);break;case"stun":for(let M=0;M<3;M++){let w=o*5+M*se/3;r.sp.add(h+Jt(w)*.42,d+u+.05+Pt(w*2)*.04,f+Pt(w)*.42,o*3,.17,.17,j.star,0,2,1.5,.5,_,1,0,1,.3)}break;case"slow":g=1;break;case"sil":v(j.ring,u+.2,.26,D.silver,_);break;case"blind":v(j.ink,u-.35,.4,D.ink,_,0);break;case"netted":this.use("net",2,h,.5+d,f,p,1.05,Hs/2*0);break;case"trapped":this.use("trapshut",2,h,.04,f,p,1.15);break;case"rooted":for(let M=0;M<3;M++)this.use("root",2,h+Jt(M*2.1+p)*.42,-.1,f+Pt(M*2.1+p)*.42,M*2.1+p+Hs,.75);break;case"root":a.add(Ge.ring,h,f,0,.8,.8,D.amber,.8*_);break;case"mossed":for(let M=0;M<3;M++){let w=o*.9+M*se/3;r.sp.add(h+Jt(w)*.75,d+.7+Pt(o*2+M)*.2,f+Pt(w)*.75,w,.15,.15,j.leaf,0,D.leaf[0],D.leaf[1],D.leaf[2],1,.05,0,.2,.1)}r.sp.add(h,.04,f,p,1,1,j.moss,1,D.moss[0],D.moss[1],D.moss[2],.8,0,0,.1,.01);break;case"hot":r.sp.add(h,d+1,f,0,1.7,1.7,j.glow,0,1.3,.8,.3,.4,1,0,.4,.3),this.every("h"+p,t,12,()=>{let M=Et()*se,w=H(1,3);r.put({x:h+Jt(M)*w,y:.1,z:f+Pt(M)*w,vy:1.4,f:j.ember,s:[.08,.02],c:D.amber,k:1.8,life:.6})});break;case"snuffed":r.sp.add(h,d+u+.35+Pt(o*4)*.06,f,.4+Pt(o*2)*.2,.26,.3,j.feather,0,.12,.1,.16,1,0,0,.1,.4),r.sp.add(h,d+u+.35,f,0,.45,.45,j.ring,0,1.4,1.5,1.7,.8,1,0,.5,.35);break;case"camo":case"inv":this.every("i"+p,t,10,()=>r.put({x:h+H(-.4,.4),y:H(.2,1.4),z:f+H(-.4,.4),vy:.6,f:j.wisp,s:[.3,.6],r:Et()*6,c:D.crow,a:.45,add:0,ero:1,life:.6}));break;case"hush":case"fadehit":v(j.swirl,.05,.9,D.silver,.35*_,1,1,o*3);break;case"openshut":v(j.rune,.06,.95,D.petal,.8*_,1,1,o);break;case"reach":r.sp.add(h,d+.06,f,-c.f,1,1,j.arc2,1,1.4,1.5,1.8,.8,1,0,.6,.03);break;case"ink":for(let M=0;M<Math.min(3,b.v||1);M++){let w=o*1.6+M*se/3;r.sp.add(h+Jt(w)*.5,d+u-.1,f+Pt(w)*.5,w,.15,.17,j.drop,0,.05,.05,.12,1,0,0,.9,.3)}break;case"blood":r.sp.add(h,.05,f,o*2,1,1,j.swirl,1,1.6,.2,.12,.8,1,0,.5,.02);break;case"bleed":this.every("d"+p,t,5,()=>this.drops(h,.9,f,D.blood,1,{k:.3,add:0}));break;case"burn":this.every("d"+p,t,16,()=>r.put({x:h+H(-.3,.3),y:d+H(.2,1.1),z:f+H(-.3,.3),vy:1.2,f:Et()<.5?j.flame:j.flame2,s:[.18,.3],c:D.fire,k:1.6,life:.35}));break;case"cinder":v(j.donut,.06,1.3+.1*Pt(o*6),D.fire,.4,1,1);break;case"still":v(j.bubble,.95,1.15,we("#bfe8ff"),.9);break;case"dawn":v(j.shaft,1.3,1,Qt,.7);break;case"spite":v(j.claw,.06,.8,D.red,.8,1,1,o);break;case"ember":case"tide":if(l.k===I.HERO){let M=b.k==="ember"?D.fire:D.sea;r.sp.add(h,.05,f,o*(b.k==="ember"?.9:-.9),.98,.98,j.circle,1,M[0]*1.4,M[1]*1.4,M[2]*1.4,.5*_,1,0,.6,.015),this.every(b.k+p,t,3,()=>{let w=Et()*se;r.put({x:h+Jt(w)*.7,y:.1,z:f+Pt(w)*.7,vy:.9,f:b.k==="ember"?j.ember:j.bubble,s:[.09,.04],c:M,k:1.4,life:.8})})}break;case"mech":break;case"chill":v(j.donut,.05,.8,we("#9fdcff"),.4*_,1,1);break}}if(g&&r.sp.add(h,.05,f,o,.85,.85,j.swirl,1,.35,.65,1.2,.6,1,0,.5,.02),x>0&&r.sp.add(h,d+.95,f,o*.5,1.22,1.22,j.bubble,0,.8,.95,1.2,.6*m,.9,0,.5,.75),c.rec>0){let b=1-c.rec/150;r.sp.add(h,.06,f,o*.8,1.5,1.5,j.circle,1,1.6,1.1,.4,.9,1,0,.8,.02),r.sp.add(h,.065,f,-o*1.3,1.1,1.1,j.rune,1,1.6,1.1,.4,.4+b*.6,1,0,.8,.025),r.sp.add(h,1.9,f,0,1,1.4+b,j.shaft,3,1.4,.95,.35,.3+.6*b,1,0,.7,.2),this.every("rc"+p,t,16+b*20,()=>{let _=Et()*se,M=H(.7,1.4);r.put({x:h+Jt(_)*M,y:.1,z:f+Pt(_)*M,vy:H(1,2.6),f:j.ember,s:[.07,.02],c:Qt,k:2,life:H(.5,1)})})}if(l.k===I.HERO&&c.dash?this.every("ds"+p,t,40,()=>{let b=wn[c.h];d<.5&&this.dust(h,f,1,{s:.9}),r.put({x:h-Jt(c.f)*.5,y:d+H(.3,1.5),z:f-Pt(c.f)*.5,vx:Math.cos(c.f)*.01,vz:Math.sin(c.f)*.01,f:j.spark,m:2,s:[.9,.5],h:.1,c:b.k===3?b.b:b.a,k:1.2,a:.8,life:.2})}):l.k===I.HERO&&l.spd>3&&this.every("st"+p,t,5,()=>this.dust(h-Jt(c.f)*.3,f-Pt(c.f)*.3,1,{s:.5,a:.25})),c.k===I.HERO&&c.h===4){let b=l.B.weapL;if(b){b.updateWorldMatrix(!0,!1);let _=G_.set(0,-.35,0).applyMatrix4(b.matrixWorld);r.sp.add(_.x,_.y,_.z,0,.75,.75,j.glow,0,1.7,1,.4,.75+.1*Pt(o*11),1,0,.8,.3)}a.add(Ge.range,h,f,0,3.2,3.2,D.amber,.28)}c.k===I.PET&&c.n==="coil"&&(r.sp.add(h,1.08,f,o*3,.34,.34,j.star,0,.8,1.6,2,.8,1,0,1,.4),this.every("co"+p,t,8,()=>this.zap(h,1.05,f,h+H(-.5,.5),H(.4,1.4),f+H(-.5,.5),D.volt,.09,.02)),c.t===i.me&&a.add(Ge.range,h,f,0,c.s.range,c.s.range,D.volt,.2)),c.k===I.MON&&c.n===Rt.EMBER&&this.every("em"+p,t,9,()=>r.put({x:h+H(-.5,.5),y:H(.7,1.3),z:f+H(-.5,.5),vy:.9,f:j.ember,s:[.1,.03],c:D.fire,k:1.9,life:.7})),c.k===I.MON&&c.n===Rt.BOSS&&this.every("em"+p,t,12,()=>r.put({x:h+H(-1.2,1.2),y:H(.3,2.4),z:f+H(-1.2,1.2),vy:.8,f:j.ember,s:[.12,.03],c:Qt,k:1.7,life:1}))}this.mechSuit(t)}mechSuit(t){let e=this.v;for(let i of e.ents.values()){if(i.k!==I.HERO||i.h!==6||!e.kit.has("heroes/mech"))continue;let n=i.un&&!i.dead&&i.un.st.some(o=>o.k==="mech"),r=this.mechs.get(i.id);if(!n){r&&r.o.visible&&(r.o.visible=!1,i.swap=0,i.o.visible=i.on);continue}if(!r){let o=e.kit.get("heroes/mech");r=e.figure2(o,i.t),r.body=new _n(r.f,wa.mech),this.mechs.set(i.id,r)}r.o.visible=i.on,i.o.visible=!1,r.o.position.copy(i.o.position),r.o.rotation.y=i.a,r.o.scale.setScalar(Lt[6]?1.15:1),r.u.uTeam.value.set(i.team),r.u.uFlash.value.copy(i.u.uFlash.value),r.u.uVis.value=i.u.uVis.value,r.u.uAmb.value.copy(i.u.uAmb.value);let a=i.body.act;if(a&&a!==r.src&&a.cl){r.src=a;let o=i.body.M.atk.indexOf(a.cl);if(o>=0&&r.body.M.atk){let l=r.body.M.atk[o%r.body.M.atk.length];r.body.play(l,{r:a.r*l.d*l.hit/(a.cl.d*a.cl.hit)})}}r.body.step(t,{mv:i.mv,spd:i.spd,scale:1.7})}}towers(t){let e=this.v,i=e.S,n=this.fx,r=n.mk,a=e.me>=0?i.u[e.me]:null,o=e.time;for(let l of e.ents.values()){if(l.k!==I.TOWER&&l.k!==I.CORE)continue;let c=l.un;if(c.dead&&!l.fall&&(l.fall=1,l.u.uGlow.value=.15),l.fall){l.fall=Math.min(1,l.fall+t*1.1);let g=l.k===I.CORE?3.4:4.4;l.u.uCut.value=g-(g-1)*Math.min(1,l.fall*l.fall*1.05),l.o.position.y=-.25*l.fall,l.on&&this.every("sm"+l.id,t,5,()=>n.put({x:l.x+H(-.6,.6),y:.9,z:l.y+H(-.6,.6),vy:H(.6,1.2),vx:.3,f:Et()<.5?j.smoke:j.smoke2,s:[.5,1.5],r:Et()*6,vr:.3,c:D.dark,a:.4,add:0,ero:.9,life:2.2,out:.6}));continue}let h=l.B;if(h.ring&&(h.ring.rotation.y+=t*.7),h.ring2&&(h.ring2.rotation.y-=t*.5),h.top&&(h.top.position.y=(l.topY??=h.top.position.y)+Pt(o*1.4+l.x)*.04),l.flash=Math.max(0,l.flash-t*7),l.u.uFlash.value.w=l.flash,e.light(l,l.x,l.y+1.8),!l.on)continue;let f=we(l.team),d=l.k===I.CORE?2.6:3.75,p=e.me>=0&&c.t!==e.me;n.sp.add(l.x,d,l.y,0,1.2,1.2,j.glow,0,f[0]*1.2,f[1]*1.2,f[2]*1.2,.55+.08*Pt(o*3),1,0,.5,.6);let u=c.tgt&&this.E(c.tgt),x=e.range||7.2;if(p&&a&&!a.dead){let g=Math.hypot(a.x-c.x,a.y-c.y);g<x+3&&r.add(Ge.range,l.x,l.y,0,x,x,c.tgt===e.my?D.red:D.amber,(c.tgt===e.my?1:.65)*Math.min(1,(x+3-g)/1.5))}u&&u.k===I.HERO&&u.on&&n.rope({x:l.x,y:d,z:l.y,x2:u.sx,y2:.9,z2:u.sy,w:.05,c:D.red,kind:1,life:1e-4,a:.7+.3*Pt(o*20)}),c.sh>0&&n.sp.add(l.x,.07,l.y,o*.25,2.15,2.15,j.circle,1,Qt[0],Qt[1],Qt[2],.5,1,0,.4,.02);let m=1-c.hp/c.mhp;m>.5&&this.every("br"+l.id,t,m*6,()=>n.put({x:l.x+H(-.7,.7),y:H(.8,2.8),z:l.y+.6,vy:1,f:Et()<.5?j.flame:j.smoke,s:[.3,.6],c:Et()<.5?D.fire:D.dark,add:Et()<.5?.8:0,life:.7,ero:.6}))}}aim(){let t=this.v,e=t.aim;if(!e||t.me<0)return;let i=this.E(t.my);if(!i||i.dead)return;let n=this.fx.mk,r=i.sx,a=i.sy,o=e.off?D.red:we("#7fd0ff"),l=e.range||0;l&&l<30&&e.cast!=="self"&&n.add(Ge.range,r,a,0,l,l,o,.55);let c=e.ind||["self",1],h=Math.atan2(e.dy,e.dx),f=Math.min(l||3,22);if(c[0]==="line"){let d=e.cast==="point"?Math.max(.6,e.l):f;n.add(Ge.line,r+e.dx*d/2,a+e.dy*d/2,h,d/2,Math.max(.3,c[1]),o,1),e.cast==="point"&&n.add(Ge.ring,r+e.dx*d,a+e.dy*d,0,c[1],c[1],o,1)}else c[0]==="circle"?n.add(Ge.disc,r+e.dx*e.l,a+e.dy*e.l,0,c[1],c[1],o,1):c[0]==="cone"?n.add(Ge.cone,r,a,h,l,l,o,1,-1,c[1]):c[0]==="wall"?n.add(Ge.line,r+e.dx*e.l+e.dy*0,a+e.dy*e.l,h+Hs/2,c[1],.5,o,1):c[0]==="self"&&n.add(Ge.disc,r,a,0,c[1],c[1],o,.9);if(e.tg){let d=this.E(e.tg);d&&n.add(Ge.ring,d.sx,d.sy,0,1.05,1.05,D.red,1)}}},G_=new dh;var uh=O,es=Math.PI,bf=es*2,wf=1.15,Mf=["#2f7dff","#ff3a2c"],Dp={[Rt.TIDE]:"tide",[Rt.EMBER]:"ember",[Rt.PACK]:"pack",[Rt.LURK]:"lurk",[Rt.BOSS]:"boss"},V_={tide:{heavy:1.6,stride:.9},ember:{heavy:1.5,stride:1},pack:{heavy:.8,stride:1,wag:2},lurk:{heavy:1.2,stride:.9},boss:{heavy:3,stride:1.8},bear:{heavy:1.5,stride:1.2},little:{heavy:1.2,stride:.6},greg:{heavy:.8,stride:.8,wag:9}},W_={tide:1.3,ember:1.2,pack:1.1,lurk:1.15,boss:1.15},q_=s=>(s%=bf,s>es?s-bf:s<-es?s+bf:s),ph=(s,t,e)=>s+(t-s)*e,mh=class{constructor(t,e,i){this.R=t,this.A=e,this.q=i,this.kit=new Map,this.cam=new Pi(36,2,1,160),this.cx=0,this.cz=0,this.snd=()=>{},this.num=()=>{},this.time=0}async figs(t){let e=this.kit.get(t);if(e)return e;let i=this.q.tex,n=this.q.low?"_l":"",[r,a,o,l]=await Promise.all([this.A.bin(t+n+".bin"),this.A.tex(t+"_c"+i+".webp",!0),this.A.tex(t+"_n"+i+".webp"),this.A.tex(t+"_r"+i+".webp")]);if(e=this.kit.get(t))return e;let c=dr(r);return e={d:c,g:ba(c),t:{c:a,n:o,r:l},name:t},this.kit.set(t,e),e}async bits(){let t=this.kit.get("bits");if(t)return t;let e=this.q.tex,[i,n,r,a]=await Promise.all([this.A.bin("bits.bin"),this.A.tex("bits_c"+e+".webp",!0),this.A.tex("bits_n"+e+".webp"),this.A.tex("bits_r"+e+".webp")]),o=dr(i);return t={d:o,p:Mp(o),t:{c:n,n:r,r:a}},this.kit.set("bits",t),t}async load(t,e){this.map=t,this.M=ji(t);let i=bn[t],n=i.key,r=["creeps/melee","creeps/ranged","creeps/siege","creeps/super","beasts/tide","beasts/ember","beasts/pack","beasts/lurk","beasts/boss",`maps/${n}_tower`,`maps/${n}_core`];for(let f of e){let d=Lt[f].key;r.push("heroes/"+d),d==="emman"&&r.push("beasts/bear"),d==="bourbon"&&r.push("beasts/little"),d==="william"&&(r.push("beasts/greg","beasts/coil"),this.A.has("heroes/mech.bin")&&r.push("heroes/mech"))}let[a,o,l,c,h]=await Promise.all([lh.load(t,this.R,this.A,{high:this.q.high,shadow:this.q.shadow,tile:this.q.tex,dens:this.q.dens}),this.bits(),this.A.tex("fx"+this.q.tex+".webp",!1,"clamp"),this.A.pix(`maps/${n}_b.webp`,416,184),this.A.pix(`maps/${n}_l.webp`,208,92),...r.map(f=>this.figs(f))]);return this.w=a,this.U=a.U,this.bit=o,this.lit=c,this.amb=h,this.scene=a.scene,this.fx=new ch({fx:l},this.U,this.q),this.scene.add(this.fx.group),this.blob=this.blobs(),this.scene.add(this.blob.mesh),this.fowN=[104,46],this.fowD=new Uint8Array(4784*4).fill(255),this.fowT=new Float32Array(4784).fill(1),this.fow=new en(this.fowD,104,46),this.fow.minFilter=this.fow.magFilter=ze,this.fow.needsUpdate=!0,this.U.uFow.value=this.fow,this.U.uFowK.value=.55,this.vfx=new fh(this),this}blobs(){let e=new pn(1,1).rotateX(-es/2),i=new Ie({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:"varying vec2 v; varying float a; void main(){ v=uv*2.-1.; a=instanceMatrix[1][1]; mat4 m=instanceMatrix; m[1][1]=1.; gl_Position=projectionMatrix*viewMatrix*m*vec4(position,1.); }",fragmentShader:"varying vec2 v; varying float a; void main(){ float r=dot(v,v); if(r>1.) discard; gl_FragColor=vec4(.01,.008,.02,a*(1.-r)*(1.-r)); }"}),n=new Ya(e,i,64);return n.frustumCulled=!1,n.renderOrder=11,n.count=0,{mesh:n,n:0,m:new de,add(r,a,o,l,c){this.n>=64||(this.m.makeScale(l*2,c,l*2).setPosition(r,a,o),n.setMatrixAt(this.n++,this.m))},flush(){n.count=this.n,n.instanceMatrix.needsUpdate=!0,this.n=0}}}start(t,e){var n;for(let r of((n=this.ents)==null?void 0:n.values())||[])this.scene.remove(r.o);for(let r of this.pool?[...this.pool.values()].flat():[])this.scene.remove(r.o);this.S=t,this.me=e,this.my=e<0?0:t.u[e].id,this.lock=0,this.aim=null,this.ents=new Map,this.gone=[],this.pool=new Map,this.pr=new Map,this.fx.clear(),this.vfx.reset(),this.fowT.fill(0),this.first=1,this.win=0,this.stop=0;let i=t.u[e<0?0:e];this.cx=i.x,this.cz=i.y,this.tick(t)}team(t){return this.me<0?Mf[t]??"#c9b48a":t===2||t==null?"#c9b48a":t===(this.mt??this.me)?Mf[0]:Mf[1]}sees(t){return this.me<0||t.t===this.me||(t.vis&1<<this.me)!==0||t.k===I.TOWER||t.k===I.CORE}key(t){return t.k===I.HERO?"heroes/"+Lt[t.h].key:t.k===I.CREEP?"creeps/"+J0[t.n].replace("boss","super"):t.k===I.TOWER?`maps/${bn[this.map].key}_tower`:t.k===I.CORE?`maps/${bn[this.map].key}_core`:t.k===I.MON?"beasts/"+Dp[t.n]:"beasts/"+t.n}spawn(t){var n,r;let e=t.k===I.CREEP&&t.n===4?"beasts/boss":this.key(t),i=(n=this.pool.get(e))==null?void 0:n.pop();if(!i){let a=this.kit.get(e),o=Ir(a.t,{team:this.team(t.t),U:this.U,rim:.32}),l=Eo(a.d,o,a.g),c=a.d.meta.rig,h=e.split("/")[1],f=bn[this.map].rim;o.userData.u.uRim.value.set(f[0],f[1],f[2],.34);let d=null;c==="quad"?d=new ah(l,V_[h]):c==="cart"?d=new oh(l):c!=="still"&&(d=new _n(l,t.k===I.HERO?fr[t.h]:wa[h])),i={o:l.mesh,f:l,mat:o,u:o.userData.u,body:d,rig:c,name:e,q:h,B:l.B},t.k===I.HERO&&this.arm(i,a,t.h),this.scene.add(i.o)}return i.id=t.id,i.k=t.k,i.n=t.n,i.h=t.h,i.t=t.t,i.team=this.team(t.t),i.u.uTeam.value.set(i.team),i.u.uGone.value=0,i.u.uCut.value=99,i.u.uFlash.value.w=0,i.u.uTint.value.w=0,i.u.uFade.value=1,i.scale=t.k===I.HERO?wf:t.k===I.MON?W_[Dp[t.n]]:t.k===I.CREEP?[.84,.82,1.15,1.12,1][t.n]:t.k===I.PET&&{bear:1.15,little:.9,coil:1,greg:.95}[t.n]||1,i.x=i.px=t.x,i.y=i.py=t.y,i.a=es/2-t.f,i.h0=i.h1=0,i.fade=this.sees(t)?1:0,i.dead=0,i.age=0,i.spd=0,i.mv=0,i.idle=Math.random()*4,i.tr=null,i.mode="",i.flash=0,i.sq=0,i.hold=0,i.up=0,i.body&&(i.body.dead=0,i.body.a=null,i.body.act=null,i.body.flinch=0,(r=i.body.sp)==null||r.reset()),i.o.visible=!0,i.o.castShadow=this.q.shadow>0,i.o.rotation.set(0,i.a,0),this.ents.set(t.id,i),i}figure2(t,e){let i=Ir(t.t,{team:this.team(e),U:this.U,rim:.32}),n=Eo(t.d,i,t.g);return this.scene.add(n.mesh),n.mesh.castShadow=this.q.shadow>0,{o:n.mesh,f:n,u:i.userData.u,B:n.B}}arm(t,e,i){t.arms=[];for(let n of["weapR","weapL"])if(t.B[n]){let r=ff(e.d,e.g,n);r&&t.arms.push({b:t.B[n],t:new uh(...r)})}if(!t.arms.length)for(let n of["handR","handL"]){let r=ff(e.d,e.g,n);r&&t.arms.push({b:t.B[n],t:new uh(...r).multiplyScalar(1)})}}release(t){t.o.visible=!1,t.tr=null;let e=this.pool.get(t.name);e||this.pool.set(t.name,e=[]),e.push(t)}tick(t,e=t.ev){var r,a;this.S=t;let i=new Set;for(let o of t.u){if(o.k===I.HERO&&o.dead&&!this.ents.has(o.id))continue;i.add(o.id);let l=this.ents.get(o.id);l||(l=this.spawn(o),this.first||this.born(l,o));let c=o.x,h=o.y,f=Math.hypot(c-l.x,h-l.y);l.px=f>2.6?c:l.x,l.py=f>2.6?h:l.y,f>2.6&&((a=(r=l.body)==null?void 0:r.sp)==null||a.reset()),l.x=c,l.y=h,l.h0=l.h1,l.h1=this.height(o),l.un=o,l.spd=ph(l.spd,f>2.6?0:f*30,.35)}for(let[o,l]of this.ents)i.has(o)||(this.ents.delete(o),l.un=null,l.dead||this.kill(l),this.gone.push(l));let n=this.pr;for(let o of t.pr){let l=n.get(o.id);l?(l.px=l.x,l.py=l.y,l.x=o.x,l.y=o.y,l.n=o):(l={px:o.x,py:o.y,x:o.x,y:o.y,n:o,new:1},n.set(o.id,l)),l.tick=t.tick}for(let[o,l]of n)l.tick!==t.tick&&(n.delete(o),this.vfx.shotEnd(l));for(let o of e)this.vfx.on(o);(t.tick%6===0||this.first)&&this.seeFow(t),t.over&&!this.win&&(this.win=1),this.first=0}height(t){if(t.dash&&t.dash.hop){let e=1-t.dash.t/t.dash.T;return t.dash.hop*Math.sin(es*Math.min(1,e))**(t.dash.hop>3?.8:1)}for(let e of t.st)if(e.k==="air")return 1.5*Math.sin(es*(1-e.t/e.T))*Math.min(1,e.T/15);return 0}born(t,e){(e.k===I.CREEP||e.k===I.MON||e.k===I.PET)&&(t.up=1,e.k===I.PET&&e.n!=="greg"&&this.vfx.rise(e))}kill(t){t.dead=.001,t.deadT=t.k===I.HERO?2.6:t.k===I.MON&&t.n===Rt.BOSS?2.4:t.k===I.PET?.6:1.25,t.tr=null,t.body instanceof _n?t.body.play(ur.DEATH,{hold:!0,solid:!0,r:t.k===I.HERO?1:1.5}):t.body&&(t.body.dead=.001)}state(t,e,i){let n=t.body;if(!(n instanceof _n)||t.dead)return;let r=e.m||{},a="";e.dash&&e.dash.hop<3&&e.dash.h!=="reeled"&&e.dash.h!=="glide"&&e.dash.h!=="recoil"?a="DASH":r.air||e.dash&&e.dash.h==="reeled"?a="AIR":r.stun?a="STUN":e.rec>0?a="RECALL":this.S.over&&e.k===I.HERO&&this.S.win===e.t&&(a="WIN");for(let o of e.st)o.k==="air"&&(a="AIR");a!==t.mode&&(a?n.play(ur[a],{loop:a==="STUN"||a==="RECALL"||a==="WIN",hold:!0,solid:!0}):n.act&&Object.values(ur).includes(n.act.cl)&&n.stop(),t.mode=a),t.idle=!a&&!n.act&&t.mv<.1?t.idle+i:0,t.idle>7&&(n.play(ur.STUDY),t.idle=-5)}cam3(t){let e=this.S,i=this.me,n=this.cam,r=this.cx,a=this.cz,o=i>=0?this.ents.get(e.u[i].id):null;if(this.look)r=this.look[0],a=this.look[1];else if(o&&o.un&&!e.u[i].dead){let g=this.lead||[0,0];r=o.sx+g[0],a=o.sy+g[1]}else e.u[i<0?0:i].dead&&!this.over&&(r=this.cx,a=this.cz);let l=1-Math.exp(-t*(this.look?5:11));this.cx+=(r-this.cx)*l,this.cz+=(a-this.cz)*l;let c=Math.max(-43,Math.min(43,this.cx)),h=Math.max(-15,Math.min(15.5,this.cz)),f=this.zoom??1,d=(this.pitch??50)*es/180,p=(this.dist??20.5)*f,u=this.fx.shake*this.fx.shake*.35,x=this.time*43;n.position.set(c+Math.sin(x*1.3)*u+this.fx.shx*u,p*Math.sin(d)+Math.sin(x*1.7)*u*.6,h+.6+p*Math.cos(d)+Math.sin(x)*u),n.lookAt(c+Math.sin(x*1.3)*u*.6,.6,h+.6),n.updateMatrixWorld(),this.fxz=[c,h];let m=Math.tan(n.fov*es/360)*n.aspect*p;this.cull=[c,h,m+3,12*f]}light(t,e,i){let n=Math.max(0,Math.min(415,(e+52)/104*416|0)),r=Math.max(0,Math.min(183,(i+23)/46*184|0)),a=this.lit[(r*416+n)*4+1]/255,o=(Math.max(0,Math.min(91,r>>1))*208+(n>>1))*4,l=this.amb,c=this.U.uIk.value,h=u=>{let x=l[o+u]/255;return Math.max(.25,Math.min(1.7,x*x*c*1.25+.18))},f=t.u,d=t.ls?.15:1;t.ls=1,f.uVis.value+=(a-f.uVis.value)*d;let p=f.uAmb.value;p.x+=(h(0)-p.x)*d,p.y+=(h(1)-p.y)*d,p.z+=(h(2)-p.z)*d}frame(t,e){var d,p;let i=this.S,n=this.fx,r=this.U,a=this.stop>0?.12:1;this.stop=Math.max(0,this.stop-t),this.time+=t,r.uTime.value=this.time;let o=this.me>=0?i.u[this.me]:null;for(let u of this.ents.values())u.sx=ph(u.px,u.x,e),u.sy=ph(u.py,u.y,e);this.cam3(t);let[l,c,h,f]=this.cull;for(let u of this.ents.values()){let x=u.un,m=this.sees(x)&&!(x.away>0&&!u.ov);u.age+=t;{let R=t*(x.k===I.HERO?5:8);u.fade=m?Math.min(1,u.fade+R):Math.max(0,u.fade-R)}let g=u.sx,v=u.sy;u.ov&&(g=u.ov[0],v=u.ov[1]);let b=u.fade>.01&&Math.abs(g-l)<h&&v-c>-f-5&&v-c<f;if(u.on=b,u.o.visible=b,!b)continue;x.k===I.HERO&&x.dead?u.dead||this.kill(u):u.dead&&x.k===I.HERO&&!x.dead&&(u.dead=0,u.u.uGone.value=0,u.body.stop(.01),u.fade=1,u.o.castShadow=this.q.shadow>0);let _=ph(u.h0,u.h1,e),M=0;u.up>0&&(u.up=Math.max(0,u.up-t*2.6));let w=q_((u.ov?es/2-u.ov[2]:es/2-x.f)-u.a);x.k!==I.TOWER&&x.k!==I.CORE?u.a+=w*Math.min(1,t*(x.k===I.HERO?20:12)):u.a=0;let y=u.ov||u.spd>.6&&!(x.m&&(x.m.stun||x.m.root))?1:0;u.mv=y,u.gh=_;let S=u.scale*(((d=this.big)==null?void 0:d.call(this,u,x))??1)*(u.up>0?1-u.up*u.up*.6:1);if(u.o.position.set(g,M+_,v),u.o.rotation.y=u.a,u.o.scale.set(S,S,S),u.dead&&(u.dead+=t,u.dead>u.deadT*.5&&(u.u.uGone.value=Math.min(1,(u.dead-u.deadT*.5)/(u.deadT*.5))),u.o.castShadow=u.u.uGone.value<.5&&this.q.shadow>0,u.dead>u.deadT&&(u.o.visible=!1)),this.state(u,x,t),u.body){if(x.k===I.TOWER||x.k===I.CORE)continue;if(u.body.step(t*a*((p=x.m)!=null&&p.chill?.7:1),{mv:y,spd:u.ov?11:Math.max(2,u.spd),scale:S}),x.k===I.HERO&&y&&!u.ov&&!x.dash&&u.body.ph!=null){let R=Math.cos(u.body.ph)>0?1:0;R!==u.ft&&(u.ft=R,this.snd({k:"step",u:x.id,g:Math.abs(v)<5.6||this.map==="lanterndeep"?"stepS":"stepG",b:u.body.M.heavy>1.2?1.25:u.body.M.sneak?.5:1},g,v))}}this.look1(u,x,t,g,v,_,S)}this.gone=this.gone.filter(u=>{u.dead+=t;let x=u.dead/u.deadT;return u.u.uGone.value=Math.max(0,(x-.45)/.55),x>=1?(this.release(u),!1):(u.o.visible=u.fade>.01&&Math.abs(u.x-l)<h&&Math.abs(u.y-c)<f+4,u.body&&u.o.visible&&u.body.step(t,{}),u.flash=Math.max(0,u.flash-t*6),u.u.uFlash.value.w=u.flash,u.o.castShadow=x<.6&&this.q.shadow>0,!0)}),this.vfx.frame(t,e),this.blob.flush(),n.step(t*a,this.cam),this.w.aim(l+0,c-1.5),this.part(t),this.fowStep(t)}part(t){let e=this.U.uGP.value,i=0,n=(r,a)=>{let o=e[i++],l=Math.min(1,t*11),c=o.y>9||Math.hypot(o.x-r.sx,o.z-r.sy)>3;o.x=c?r.sx:o.x+(r.sx-o.x)*l,o.z=c?r.sy:o.z+(r.sy-o.z)*l,o.y=0,o.w=c?a*.3:o.w+(a-o.w)*Math.min(1,t*7)};for(let r of this.ents.values()){if(i>3)break;r.on&&r.k===I.HERO&&!r.dead&&n(r,1.05)}for(let r of this.ents.values()){if(i>3)break;r.on&&r.un.br&&r.k!==I.HERO&&!r.dead&&n(r,.9)}for(;i<4;i++)e[i].y=99}look1(t,e,i,n,r,a,o){let l=t.u;t.flash=Math.max(0,t.flash-i*7),l.uFlash.value.w=t.flash,this.light(t,n,r);let c=t.fade,h=0,f=e.m||{};f.inv||f.camo?h=.45:e.br&&(h=.62),c*=h||1,t.ff=t.ff==null?c:t.ff+(c-t.ff)*Math.min(1,i*10),l.uFade.value=t.ff,t.k!==I.TOWER&&t.k!==I.CORE&&!t.dead&&this.blob.add(n,.03,r,(t.k===I.HERO?.62:e.r*1.35)*(1+a*.12),(.5-Math.min(.3,a*.08))*t.ff)}seeFow(t){let[e,i]=this.fowN,n=this.fowT;if(this.me<0){n.fill(1);return}n.fill(0);for(let r of t.u){if(r.t!==this.me||r.dead||r.k===I.PET&&r.n==="greg")continue;let a=r.k===I.HERO?nf+.6:r.k===I.TOWER||r.k===I.CORE?10:8,o=r.x+52,l=r.y+23;for(let c=Math.max(0,l-a|0);c<=Math.min(i-1,l+a);c++)for(let h=Math.max(0,o-a|0);h<=Math.min(e-1,o+a);h++){let f=Math.hypot(h+.5-o,c+.5-l),d=f<a-1.6?1:f>a?0:(a-f)/1.6,p=c*e+h;d>n[p]&&(n[p]=d)}}}fowStep(t){if(this.fowA=(this.fowA||0)+t,this.fowA<.05)return;let e=Math.min(1,this.fowA*6),i=this.fowD,n=this.fowT;this.fowA=0;for(let r=0;r<n.length;r++){let a=i[r*4]+(n[r]*255-i[r*4])*e;i[r*4]=a}this.fow.needsUpdate=!0}spot(t,e,i,n={}){let r=this._v||(this._v=new uh);return r.set(t,e,i).project(this.cam),n.x=r.x*.5+.5,n.y=.5-r.y*.5,n.z=r.z,n}ground(t,e){let i=new uh(t*2-1,1-e*2,.5).unproject(this.cam).sub(this.cam.position),n=this.cam.position,r=-n.y/i.y;return[n.x+i.x*r,n.z+i.z*r]}size(t,e){this.cam.aspect=t/e,this.cam.fov=t/e<1.5?36*Math.min(1.5,1.5/(t/e))**.6:36,this.cam.updateProjectionMatrix()}dispose(){var t;for(let e of((t=this.w)==null?void 0:t.mats)||[])e.dispose()}};var Np=1400;var Co=1024;function Op(s){let t=s(Co,256),e=t.getContext("2d"),i={},n=40;e.clearRect(0,0,Co,256),e.font=`700 ${n}px "Barlow Condensed", sans-serif`,e.textBaseline="alphabetic",e.lineJoin="round";let r=3,a=0,o=(h,f,d)=>{r+f+12>Co&&(r=3,a+=50),d(r+5,a+38),i[h]=[r,a,f+10,50,f],r+=f+13};for(let h=33;h<127;h++){let f=String.fromCharCode(h),d=e.measureText(f).width;o(f,d,(p,u)=>{e.lineWidth=8,e.strokeStyle="#000",e.strokeText(f,p,u),e.fillStyle="#fff",e.fillText(f,p,u)})}o("coin",34,(h,f)=>{e.beginPath(),e.arc(h+17,f-14,16,0,7),e.fillStyle="#000",e.fill(),e.beginPath(),e.arc(h+17,f-14,13,0,7),e.fillStyle="#fff",e.fill(),e.beginPath(),e.arc(h+17,f-14,8.5,0,7),e.lineWidth=3,e.strokeStyle="#555",e.stroke()}),o("dot",30,(h,f)=>{let d=e.createRadialGradient(h+15,f-14,0,h+15,f-14,15);d.addColorStop(0,"#fff"),d.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=d,e.fillRect(h,f-29,30,30)});let l=e.getImageData(0,0,Co,256),c=new en(new Uint8Array(l.data.buffer.slice(0)),Co,256);return c.minFilter=Wi,c.magFilter=ze,c.generateMipmaps=!0,c.needsUpdate=!0,i[" "]=[0,0,0,0,10],{t:c,m:i}}var tn=(s,t=1)=>{let e=parseInt(s.slice(1),16);return[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255,t]},Ve={me:tn("#62d96b"),ally:tn("#49a6ff"),foe:tn("#ff4a3a"),mon:tn("#f0b648"),phys:tn("#ffe3b0"),mag:tn("#7fe3ff"),true:tn("#ffffff"),crit:tn("#ffb21e"),hurt:tn("#ff5648"),heal:tn("#78f08a"),gold:tn("#ffd35c"),text:tn("#fff6e4"),dim:tn("#cfc4b0")},gh=class{constructor(t){this.m=t.m;let e=this.g=new cs;e.setAttribute("position",new oe(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3)),e.setIndex([0,2,1,0,3,2]),this.d=new Float32Array(Np*16),this.b=new er(this.d,16),this.b.setUsage(ar),["iR","iU","iC","iE"].forEach((n,r)=>e.setAttribute(n,new mi(this.b,4,r*4)));let i=new Ie({uniforms:{t:{value:t.t},uS:{value:new zt(800,400)}},transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,premultipliedAlpha:!0,blending:ds,blendSrc:Pn,blendDst:Ds,vertexShader:"attribute vec4 iR,iU,iC,iE; varying vec2 vU,vQ; varying vec4 vC,vE; varying vec2 vZ; uniform vec2 uS; varying float vM; void main(){ vQ=position.xy; vC=iC; vE=iE; vZ=iR.zw; vM=iU.w<0.?1.:0.; vU=vM>.5?iU.xy:mix(iU.xy,iU.zw,position.xy)/vec2(1024.,256.); if(vM>.5) vU=iU.xy; vec2 p=(iR.xy+position.xy*iR.zw)/uS*2.-1.; gl_Position=vec4(p.x,-p.y,0.,1.); }",fragmentShader:`uniform sampler2D t; varying vec2 vU,vQ; varying vec4 vC,vE; varying vec2 vZ; varying float vM;
        void main(){ if(vM<.5){ vec4 k=texture2D(t,vU); float a=k.a*vC.a; gl_FragColor=vec4(k.rgb*vC.rgb*a,a); return; }
          // a bar: vE = part, lost part, shield part, how many marks; vU.x = frame px, vU.y = style
          vec2 p=vQ*vZ; float b=vU.x; vec2 q=min(p,vZ-p); if(q.x<b||q.y<b){ gl_FragColor=vec4(vec3(.02,.015,.02)*vC.a*.92,vC.a*.92); return; }
          vec2 z=vZ-2.*b; float x=(p.x-b)/z.x, y=(p.y-b)/z.y; vec3 c=vec3(.10,.085,.095); float tot=vE.x+vE.z, over=max(1.,tot); float hp=vE.x/over, sh=tot/over, lg=vE.y/over;
          if(x<hp){ c=vC.rgb*(y<.5?mix(1.28,1.02,y*2.):mix(.84,.66,(y-.5)*2.)); c+=vec3(1.,.95,.85)*.16*smoothstep(.30,.0,y); } else if(x<sh) c=vec3(.93,.95,1.)*(y<.5?1.:.78); else if(x<lg) c=vec3(1.,.93,.72);
          if(vE.w>1.&&x<sh){ float n=vE.w/over; float s=x*n; float w=n/z.x; float f=fract(s); float k=floor(s); float big=mod(k+1.,4.)<.5?1.:0.; if(f>1.-w*(big>.5?1.7:1.)&&s<vE.w*tot/over-.02&&(big>.5||y<.55)) c*=big>.5?.18:.45; }
          gl_FragColor=vec4(c*vC.a,vC.a); }`});this.mesh=new be(e,i),this.mesh.frustumCulled=!1,this.scene=new un,this.scene.add(this.mesh),this.cam=new wr,this.n=0,this.nums=[],this.lag=new Map,this.s=1}size(t,e,i){this.w=t,this.h=e,this.s=i,this.mesh.material.uniforms.uS.value.set(t,e)}raw(t,e,i,n,r,a,o,l,c,h,f=0,d=0,p=0,u=0){if(this.n>=Np)return;let x=this.d,m=this.n++*16;x[m++]=t,x[m++]=e,x[m++]=i,x[m++]=n,x[m++]=r,x[m++]=a,x[m++]=o,x[m++]=l,x[m++]=c[0],x[m++]=c[1],x[m++]=c[2],x[m++]=c[3]*h,x[m++]=f,x[m++]=d,x[m++]=p,x[m]=u}bar(t,e,i,n,r,a,o,l,c,h=1,f=1){this.raw(t,e,i,n,f,0,0,-1,r,h,a,o,l,c)}width(t,e){var n;let i=0;for(let r of t)i+=((n=this.m[r])==null?void 0:n[4])??16;return i*e/40}text(t,e,i,n,r,a=1,o=.5){let l=n/40,c=e-this.width(t,n)*o;for(let h of t){let f=this.m[h];f&&(f[2]&&this.raw(c-5*l,i-27*l,f[2]*l,f[3]*l,f[0],f[1],f[0]+f[2],f[1]+f[3],r,a),c+=f[4]*l)}}pic(t,e,i,n,r,a=1){let o=this.m[t];this.raw(e-n/2,i-n/2,n,n,o[0]+5,o[1]+6,o[0]+o[2]-5,o[1]+6+o[4],r,a)}pop(t){this.nums.length>60&&this.nums.shift(),this.nums.push({t:0,a:1,...t})}num(t,e,i){let n=t.my,r=e.by===n,a=e.u===n;if(e.k==="gold"){e.l&&this.pop({x:e.x,y:1.5,z:e.y,s:"+"+Math.round(e.v),c:Ve.gold,z0:14,life:1,up:1.2,coin:1});return}if(e.k==="heal"){i&&i.k===I.HERO&&(e.u===n||t.me<0)&&this.pop({x:i.sx,y:1.7,z:i.sy,s:"+"+Math.round(e.v),c:Ve.heal,z0:13,life:.8,up:1.4,dx:-.5});return}if(!(r||a||t.me<0)||e.v<1)return;let o=i&&(i.k===I.HERO||i.k===I.TOWER||i.k===I.CORE),l=e.u+":"+(e.d?"d":"")+e.ty;if(e.d){let d=this.nums.find(p=>p.key===l&&p.t<.5);if(d){d.v+=e.v,d.s=String(Math.round(d.v)),d.t=Math.min(d.t,.12);return}}let c=a?Ve.hurt:e.c?Ve.crit:e.ty===1?Ve.mag:e.ty===2?Ve.true:Ve.phys,h=e.c?23:e.d?12.5:o?16.5:13.5,f=e.c?0:(Math.random()-.5)*.9;this.pop({key:l,v:e.v,x:e.x+f*.5,y:o?2:1.3,z:e.y,s:String(Math.round(e.v))+(e.c?"!":""),c,z0:h,life:e.c?.95:.75,up:e.c?.9:1.5,dx:f*1.2,crit:e.c})}frame(t,e,i={}){var h,f,d,p,u,x;if(i.off){this.n=0;return}this.n=0;let n=t.S,r=this.s,a=this.w,o=this.h,l=t.my,c={};for(let m of t.ents.values()){let g=m.un;if(!g||!m.on||m.fade<.2||m.dead||g.dead)continue;let v=m.k===I.HERO,b=m.k===I.TOWER||m.k===I.CORE;if(m.k===I.PET&&m.n==="greg")continue;let _=v?2.18*wf:b?m.k===I.CORE?4.1:5:m.k===I.MON?m.n===Rt.BOSS?3:1.7:m.k===I.PET?1.5:g.n>1?1.75:1.72,M=t.spot(m.sx,_+(m.gh||0),m.sy,c);if(M.z>1||M.x<-.1||M.x>1.1||M.y<-.12||M.y>1.1)continue;let w=M.x*a,y=M.y*o,S=Math.max(0,g.hp/g.mhp),R=this.lag.get(m.id);R||this.lag.set(m.id,R={v:S,w:0}),S>=R.v?(R.v=S,R.w=.25):(R.w-=e,R.w<0&&(R.v=Math.max(S,R.v-e*.9)));let A=g.sh>0&&b?g.sh/g.mhp:0;for(let P of g.st)P.k==="shield"&&(A+=P.v/g.mhp);let k=t.me<0?g.t===0:g.t===t.me,U=Math.min(1,m.ff??1);if(v){let P=76*r,B=8.6*r,Y=w-P/2+7*r,q=Math.max(16*r,y-14*r),z=m.id===l&&t.me>=0?Ve.me:k?Ve.ally:Ve.foe;this.bar(Y,q,P,B,z,S,R.v,A,g.mhp/250,U,Math.max(1,1.1*r));let J=g.mmp?g.mp/g.mmp:0;this.bar(Y,q+B-1,P,3.6*r,Ve.manaC||(Ve.manaC=tn("#4f8dff")),J,0,0,0,U,Math.max(.8,.9*r)),this.bar(Y-15*r,q-1.5*r,15.5*r,14*r,Up,1,0,0,0,U,Math.max(1,r)),this.text(String(g.lv),Y-7.2*r,q+7.6*r,12.5*r,Ve.gold,U),this.text(m.id===l&&t.me>=0?i.me||"You":((h=i.names)==null?void 0:h[g.t])||Lt[g.h].name,Y+P/2-7*r,q-5.5*r,10.5*r,m.id===l&&t.me>=0?Ve.text:Ve.dim,U*.95);let X=g.m||{},K="",lt=0;for(let Bt of g.st){let Z=X_[Bt.k];Z&&Bt.t>lt&&(lt=Bt.t,K=Z)}K&&this.text(K,w,q-18*r,11*r,Ve.crit,U);let ct=(f=i.say)==null?void 0:f[m.id];if(ct){let Bt=U*Math.min(1,ct.t*4,(2.6-ct.t)*8),Z=this.width(ct.s,13*r)+18*r;this.bar(w-Z/2,q-44*r,Z,20*r,Up,1,0,0,0,Bt,Math.max(1,r)),this.text(ct.s,w,q-32*r,13*r,Ve.text,Bt)}g.rec>0&&this.bar(w-26*r,q-14*r,52*r,4.5*r,Ve.gold,1-g.rec/150,0,0,0,1,1)}else if(b){let P=84*r,B=8*r;this.bar(w-P/2,y-8*r,P,B,k?Ve.ally:Ve.foe,S,R.v,A,g.mhp/500,U,Math.max(1,r)),this.text(String(Math.ceil(g.hp+(g.sh||0))),w,y-11.5*r,10*r,Ve.text,.9)}else if(m.k===I.MON){let P=(m.n===Rt.BOSS?110:50)*r;(S<1||m.n===Rt.BOSS||m.n===Rt.TIDE)&&this.bar(w-P/2,y-6*r,P,(m.n===Rt.BOSS?7.5:5.4)*r,Ve.mon,S,R.v,A,m.n===Rt.BOSS?10:0,U,Math.max(1,r))}else{let P=(g.n>1?44:34)*r;this.bar(w-P/2,y-5*r,P,4.6*r,k?Ve.ally:Ve.foe,S,R.v,A,0,U,Math.max(.8,.9*r))}}if(this.lag.size>120)for(let m of this.lag.keys())t.ents.has(m)||this.lag.delete(m);this.nums=this.nums.filter(m=>{m.t+=e;let g=m.t/m.life;if(g>=1)return!1;let v=t.spot(m.x+(m.dx||0)*g,m.y+m.up*(1-(1-g)**2.4),m.z,c),b=m.t<.09?.6+m.t/.09*(m.crit?1:.65):m.t<.2?(m.crit?1.6:1.25)-(m.t-.09)/.11*(m.crit?.6:.25):1,_=g>.65?(1-g)/.35:1,M=m.z0*b*r,w=v.x*a,y=v.y*o;return m.coin&&this.pic("coin",w-this.width(m.s,M)/2-7*r,y-M*.1,12*r,Ve.gold,_),this.text(m.s,w,y,M,m.c,_),!0}),this.g.instanceCount=this.n,(p=(d=this.b).clearUpdateRanges)==null||p.call(d),(x=(u=this.b).addUpdateRange)==null||x.call(u,0,this.n*16),this.b.needsUpdate=!0}draw(t){if(!this.n)return;let e=t.autoClear;t.autoClear=!1,t.render(this.scene,this.cam),t.autoClear=e}reset(){this.nums=[],this.lag.clear()}},Up=tn("#2a2320"),X_={stun:"Stunned",air:"Airborne",root:"Rooted",sil:"Silenced",blind:"Blinded",netted:"Netted",still:"Still"};var Sf={[Rt.TIDE]:"Tide",[Rt.EMBER]:"Ember"},xh=class{constructor(t,e){this.app=t,this.o=e,this.me=e.me??0,this.net=e.net||null,this.online=!!e.net,this.set=t.set,this.fps=60,this.ping=0,this.acc=0,this.t=0,this.speed=1,this.paused=!1,this.bub={},this.endT=0,this.lowT=0,this.names=this.online?["You",e.net.rival||"Rival"]:["You",`${Lr[e.level].name} bot`],this.S=tp({seed:e.seed,map:e.map,heroes:e.heroes}),this.M=ji(e.map),this.bots=e.demo?[So(e.level,e.seed+1),So(e.level,e.seed+2)]:this.online?[]:this.me?[So(e.level,e.seed+7),null]:[null,So(e.level,e.seed+7)]}get u(){return this.S.u[this.me]}get e(){return this.S.u[1-this.me]}xpNeed(t){return Wc(t)}touch(){return this.app.touch}saveSet(t,e){this.app.saveSet(t,e),(t.btn!=null||t.tips!=null)&&(this.hud.lw=0),t.cam!=null&&(this.view.zoom=t.cam)}snd(t,e){this.app.audio.play(t,e)}fullscreen(){this.app.full()}async load(){let{R:t,A:e,q:i,ui:n}=this.app;return this.view=new mh(t,e,i),await this.view.load(this.o.map,this.o.heroes.map(r=>r.h)),this.view.zoom=this.set.cam,this.ov=new gh(this.app.letters||(this.app.letters=Op((r,a)=>{let o=document.createElement("canvas");return o.width=r,o.height=a,o}))),this.hud=new Jc(n,this),this.panels=new va(n,this),this.view.snd=(r,a,o)=>this.heard(r,a,o),this.view.num=(r,a)=>this.ov.num(this.view,r,a),t.toneMappingExposure=bn[this.o.map].exposure,this.view.start(this.S,this.me),this.mapPic=this.photo(),this.size(),this.warm(),this}warm(){let{R:t}=this.app,e=this.view,i=new ui(64,32);e.frame(.016,1);for(let n of e.w.scene.children)n.userData.fc=n.frustumCulled,n.frustumCulled=!1;t.setRenderTarget(i),t.render(e.scene,e.cam),t.setRenderTarget(null);for(let n of e.w.scene.children)"fc"in n.userData&&(n.frustumCulled=n.userData.fc);i.dispose(),t.compile(e.scene,e.cam)}photo(){let{R:t}=this.app,e=520,i=230,n=new Ls(-ii/2,ii/2,ni/2,-ni/2,1,80),r=new ui(e,i,{colorSpace:ki});n.position.set(0,50,0),n.up.set(0,0,-1),n.lookAt(0,0,0),n.updateMatrixWorld();let a=this.view,o=a.U,l=o.uFowK.value,c=[];o.uFowK.value=0;for(let m of a.ents.values())c.push(m.o),m.o.visible=!1;a.w.aim(0,0);let h=a.w.sun.castShadow;a.w.sun.castShadow=!1,t.setRenderTarget(r),t.render(a.scene,n);let f=new Uint8Array(e*i*4);t.readRenderTargetPixels(r,0,0,e,i,f),t.setRenderTarget(null),r.dispose(),a.w.sun.castShadow=h,o.uFowK.value=l;for(let m of c)m.visible=!0;let d=document.createElement("canvas");d.width=e,d.height=i;let p=d.getContext("2d"),u=p.createImageData(e,i),x=bn[this.o.map].exposure*.72;for(let m=0;m<i;m++)for(let g=0;g<e;g++){let v=((i-1-m)*e+g)*4,b=(m*e+g)*4,_=this.walk(g/e,m/i),M=_?1:.42;for(let w=0;w<3;w++){let y=(f[v+w]/255)**1*x;u.data[b+w]=255*Math.min(1,y)**.8*M}u.data[b+3]=255}return p.putImageData(u,0,0),d}walk(t,e){let i=this.M.free,n=ii*2+1,r=Math.min(n-1,Math.round(t*(n-1))),a=Math.min(ni*2,Math.round(e*ni*2));return i[a*n+r]>-.15}size(){let{ui:t,R:e}=this.app,i=this.app.w,n=this.app.h;this.view.size(i,n);let r=e.domElement.height||n;this.ov.size(e.domElement.width||i,r,r/t.h*.93),this.hud.lw=0}open(t){this.hud.drop(),this.hud.hide=!0,this.panels.open(t),this.paused=!this.online&&!this.S.over&&t==="settings"}closed(){this.paused=!1,this.hud.hide=!1;let t=this.app.ui;t.z=[],t.g.setTransform(t.k,0,0,t.k,0,0),t.g.clearRect(0,0,t.w,t.h),this.hud.redo()}order(t){this.hud.q.push(t),this.app.ui.dirty=!0}peek(t,e,i){this.view.look=i?[t,e]:null}frame(t){let e=this.S;this.t+=t;let i=this.S.over;i&&(this.endT+=t);let n=i&&this.endT<1.3?.35:1;if(!this.paused){this.acc+=Math.min(t,.25)*n;let r=0;if(this.net)this.net.pump(this,t),r=this.net.steps,this.net.steps&&(this.acc=this.net.frac),this.al=this.net.frac;else{for(;this.acc>=Ii&&r<6;)this.acc-=Ii,r++,this.once();r===6&&(this.acc=0),this.al=this.acc/Ii}}this.view.frame(this.paused?0:t*n,Math.min(1,this.al)),this.ov.frame(this.view,t,{names:this.names,me:"You",say:this.bub,off:this.done});for(let r in this.bub)(this.bub[r].t-=t)<=0&&delete this.bub[r];this.panels.name?this.panels.frame(t):this.hud.frame(t),i&&this.endT>3.1&&!this.done&&(this.done=1,this.panels.name&&this.panels.close(),this.app.ended(this)),this.app.audio.listen(this.view.cx,this.view.cz),this.music(t)}once(){let t=this.S,e=[0,1].map(i=>this.bots[i]?vp(t,t.u[i],this.bots[i]):this.hud.cmd());dp(t,e),this.view.tick(t),this.tell(t.ev)}music(t){if(this.lowT-=t,this.lowT>0)return;this.lowT=.4;let e=this.S,i=this.u,n=this.e,r=.25,a=Math.hypot(i.x-n.x,i.y-n.y);!i.dead&&!n.dead&&a<11&&(r=.62),!i.dead&&!n.dead&&a<11&&Math.min(i.hp/i.mhp,n.hp/n.mhp)<.5&&(r=.9),e.u.filter(c=>c.k===I.CORE).some(c=>c.hp<c.mhp*.6)&&(r=1),i.dead&&(r=.12),this.app.audio.mood(r);let l=!i.dead&&i.hp<i.mhp*.25;this.app.audio.pulse(l)}heard(t,e,i){this.app.audio.event(t,e,i,this)}tell(t){let e=this.hud,i=this.S,n=this.me,r=i.u[n],a=i.u[1-n],o=Lt[r.h].key,l=Lt[a.h].key,c=tt.blue,h=tt.red,f=p=>p===r.id,d=Lt[a.h].name;for(let p of t)switch(p.k){case"kill":{let u=i.u.find(x=>x.id===p.u);if(!u||u.k!==I.HERO)break;if(f(p.by))e.say(p.s>2?`${p.s} in a row`:`You took ${d} down`,{a:o,b:l,ac:c,bc:h,big:1,c:tt.gold,sub:p.v?`+${Math.round(p.v)} gold`:""}),this.snd("win1");else if(f(p.u)){let x=p.by===a.id;e.say(x?`${d} took you down`:"You fell",{a:x?l:null,b:x?o:null,ac:h,bc:c,big:1,c:h,tc:"#ffd0c4"}),e.by=x?`Beaten by ${d}. Spend your gold`:"Spend your gold while you wait"}else e.say(`${d} fell`,{c:tt.gold});break}case"first":e.say(f(p.u)?"First blow is yours":`First blow to ${d}`,{c:f(p.u)?tt.gold:h});break;case"tower":{let u=p.t===n;e.say(u?"Your tower has fallen":"Their tower has fallen",{big:1,c:u?h:tt.gold,tc:u?"#ffd0c4":null,sub:u?"Fall back and hold the next one":"Push on to the next one"}),(e.pings||=[]).push({t:e.time,x:p.x,y:p.y,c:u?h:tt.gold});break}case"bossup":e.say("The great beast has woken",{big:1,sub:"Whoever fells it gets it on their side"});break;case"bossdown":{let u=i.u.find(m=>m.id===p.u),x=u?u.t===n:p.u===r.id;e.say(x?"The great beast walks with you":"The great beast walks with them",{big:1,c:x?tt.gold:h,tc:x?null:"#ffd0c4"});break}case"buff":f(p.u)&&Sf[p.v]?e.say(p.v===Rt.TIDE?"Tide: more mana, quicker skills":"Ember: your hits burn and slow",{c:p.v===Rt.TIDE?"#6fd0ff":"#ff9a5a"}):p.u===a.id&&Sf[p.v]&&e.say(`${d} has ${Sf[p.v]}`,{c:h});break;case"wave":(i.wave===1||i.tick<420)&&e.say("Creeps are on their way");break;case"level":f(p.u)&&p.v===4&&e.say("Your great skill is open");break;case"emote":this.bub[p.u]={s:bo[p.v]||"",t:2.6};break;case"win":{let u=p.t===n;e.drop(),this.app.audio.mood(-1),this.snd(u?"victory":"defeat"),this.panels.name&&this.panels.close();break}case"halt":break}if(i.over&&!this.saidEnd){this.saidEnd=1;let p=i.u.find(x=>x.k===I.CORE&&x.t!==i.win);p&&(this.view.look=[p.x,p.y]),e.drop(),e.hide=!0;let u=this.app.ui;u.g.setTransform(u.k,0,0,u.k,0,0),u.g.clearRect(0,0,u.w,u.h)}}draw(){let{R:t,post:e}=this.app,i=this.view;e?e.render(i.scene,i.cam,bn[this.o.map],this.ov,i):(t.render(i.scene,i.cam),this.ov.draw(t))}dispose(){var t,e;(e=(t=this.view)==null?void 0:t.end)==null||e.call(t),this.dead=1,this.app.audio.pulse(!1)}};var yh=O,Fp=Math.PI,Y_={crownfall:{key:"#ffdcae",k:2.7,at:[2.6,5,4.2],rim:"#ffd9a0",rk:2.6,rat:[-3.2,3.4,-3.6],sky:[.46,.5,.66],low:[.34,.25,.2],env:.8},lanterndeep:{key:"#ffc98a",k:2.2,at:[2.8,3.6,4],rim:"#7fc4ff",rk:3.4,rat:[-3.2,3.6,-3.4],sky:[.18,.28,.46],low:[.2,.13,.08],env:.75},rootwild:{key:"#fff0c4",k:2.4,at:[2.4,5.4,3.6],rim:"#c8ffb0",rk:2.2,rat:[-3.2,4.2,-3.4],sky:[.42,.56,.46],low:[.16,.18,.09],env:.75}},vh=class{constructor(t,e,i){this.R=t,this.A=e,this.q=i,this.S=new un,this.cam=new Pi(24,2,.1,40),this.kit=new Map,this.f=null,this.rot=.42,this.to=.42,this.x=0,this.tx=0,this.t=0,this.dolly=1,this.k=0,this.dim=0,this.tdim=0,this.bg=new be(new pn(2,2),new Ie({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:null},a:{value:new ne(1,1,0,0)},d:{value:0},f:{value:0},uL:{value:.75},bl:{value:0},lin:{value:0}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,.9999,1.); }",fragmentShader:`uniform sampler2D t; uniform vec4 a; uniform float d,f,uL,bl,lin; varying vec2 v; void main(){ vec2 u=(v-.5)*a.xy+.5+a.zw; u.y=1.-u.y; vec3 c=textureLod(t,u,bl).rgb; if(bl>.5){ c=c*.4+.15*(textureLod(t,u+vec2(.006,0.),bl).rgb+textureLod(t,u-vec2(.006,0.),bl).rgb+textureLod(t,u+vec2(0.,.01),bl).rgb+textureLod(t,u-vec2(0.,.01),bl).rgb); }
        float l=smoothstep(.62,.0,v.x)*uL; c*=1.-l*.82; c*=1.-.55*smoothstep(.45,.0,v.y); vec2 q=v-.5; c*=1.-dot(q,q)*.75; c*=1.-d; c*=f; gl_FragColor=lin>.5?vec4(pow(c,vec3(2.2)),0.):vec4(c,1.); }`})),this.bg.frustumCulled=!1,this.bg.renderOrder=-10,this.S.add(this.bg),this.key=new tr("#fff",2.6),this.key.castShadow=!0,this.key.shadow.mapSize.set(i.high?2048:1024,i.high?2048:1024),this.key.shadow.bias=-8e-4,this.key.shadow.normalBias=.015,this.key.shadow.radius=3,Object.assign(this.key.shadow.camera,{left:-1.8,right:1.8,top:2.6,bottom:-1.2,near:.5,far:14}),this.rim=new tr("#fff",2),this.S.add(this.key,this.key.target,this.rim,this.rim.target),this.key.target.position.set(0,.8,0),this.rim.target.position.set(0,1,0);let n=this.stand=new qn,r=[[0,0],[.92,0],[.95,-.012],[.965,-.03],[.965,-.06],[.93,-.075],[.93,-.12],[1.05,-.135],[1.08,-.16],[1.08,-.24],[1.2,-.26],[1.2,-.6]].map(d=>new zt(...d)),a=(d,p)=>new ja(r.slice(d,p),96);this.stone=new Zs({color:"#2c272c",roughness:.42,metalness:0}),this.goldM=new Zs({color:"#e0a74a",roughness:.24,metalness:1});for(let[d,p,u]of[[0,2,this.stone],[1,6,this.goldM],[5,7,this.stone],[6,9,this.stone],[8,10,this.stone],[9,12,this.stone]]){let x=new be(a(d,p),u);u.side=ci,x.receiveShadow=!0,n.add(x)}let o=new be(new Qa(.7,.725,96).rotateX(-Fp/2),this.goldM);o.position.y=.002,o.receiveShadow=!0,n.add(o),this.S.add(n);let l=70,c=new Float32Array(l*3),h=new Float32Array(l);for(let d=0;d<l;d++)c[d*3]=(Math.random()-.5)*6,c[d*3+1]=Math.random()*3,c[d*3+2]=(Math.random()-.5)*4,h[d]=Math.random();let f=new ti;f.setAttribute("position",new oe(c,3)),f.setAttribute("s",new oe(h,1)),this.dust=new $a(f,new Ie({transparent:!0,depthWrite:!1,blending:ds,blendSrc:Pn,blendDst:Pn,blendSrcAlpha:Vl,blendDstAlpha:Pn,toneMapped:!1,uniforms:{t:{value:0},h:{value:600},c:{value:new Wt("#ffdca0")}},vertexShader:"attribute float s; uniform float t,h; varying float a; void main(){ vec3 p=position; p.y=mod(p.y+t*(.05+s*.06),3.); p.x+=sin(t*.3+s*40.)*.25; a=(.25+.75*sin(t*.7+s*70.)*.5+.5)*smoothstep(0.,.4,p.y)*smoothstep(3.,2.2,p.y); vec4 q=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*q; gl_PointSize=(.012+.02*s)*h/-q.z*2.; }",fragmentShader:"uniform vec3 c; varying float a; void main(){ vec2 q=gl_PointCoord*2.-1.; float r=1.-dot(q,q); if(r<0.) discard; gl_FragColor=vec4(c*r*r*a*.35,1.); }"})),this.dust.frustumCulled=!1,this.S.add(this.dust)}async place(t){var l,c,h;if(this.pl===t)return;this.pl=t;let e=Y_[t],i=await this.A.tex("ui/bg_"+t+".webp",!1,"clamp");if(this.pl!==t)return;this.bg.material.uniforms.t.value=i,this.bgA=(l=i.image)!=null&&l.width?i.image.width/i.image.height:16/9,this.key.color.set(e.key),this.key.intensity=e.k,this.key.position.set(...e.at),this.rim.color.set(e.rim),this.rim.intensity=e.rk,this.rim.position.set(...e.rat),this.frameBg();let n=new un,r=new Ie({side:gi,uniforms:{a:{value:new yh(...e.sky)},b:{value:new yh(...e.low)},k:{value:new Wt(e.key)},r:{value:new Wt(e.rim)},kd:{value:new yh(...e.at).normalize()},rd:{value:new yh(...e.rat).normalize()}},vertexShader:"varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 a,b,k,r,kd,rd; varying vec3 p; void main(){ vec3 d=normalize(p); vec3 c=mix(b,a,smoothstep(-.25,.6,d.y)); c+=k*5.*pow(max(0.,dot(d,kd)),40.)+r*6.*pow(max(0.,dot(d,rd)),50.); c+=vec3(.9)*smoothstep(.06,.0,abs(d.x-.75))*smoothstep(.1,.3,d.y)*smoothstep(.9,.6,d.y); gl_FragColor=vec4(c,1.); }"});n.add(new be(new Mr(20,32,20),r));let a=new lr(this.R),o=this.R.toneMapping;this.R.toneMapping=nn,(h=(c=this.S.environment)==null?void 0:c.dispose)==null||h.call(c),this.S.environment=a.fromScene(n,.02).texture,this.S.environmentIntensity=e.env,this.R.toneMapping=o,a.dispose(),r.dispose()}async fig(t){let e=this.kit.get(t);if(e)return e;let i="heroes/"+t,n=this.q.tex,r="",[a,o,l,c]=await Promise.all([this.A.bin(i+r+".bin"),this.A.tex(i+"_c"+n+".webp",!0),this.A.tex(i+"_n"+n+".webp"),this.A.tex(i+"_r"+n+".webp")]);if(e=this.kit.get(t))return e;let h=dr(a);return e={d:h,t:{c:o,n:l,r:c},g:ba(h)},this.kit.set(t,e),e}async show(t,e={}){this.want=t;let i=await this.fig(Lt[t].key);if(this.want!==t||this.h===t)return;let n=Ir(i.t,{team:e.team||"#2f7dff",rim:.25}),r=Eo(i.d,n,i.g);this.f&&this.S.remove(this.f.mesh),this.f=r,this.h=t,this.body=new _n(r,fr[t]),this.S.add(r.mesh),this.k=0,this.idle=1.5,this.R.compile(this.S,this.cam),this.hello=1}act(t){if(!this.body)return;let e=fr[this.h];t==="win"?this.body.play(ur.WIN,{solid:!0}):t<0?this.body.play(e.atk[this.an=((this.an||0)+1)%e.atk.length]):e.sk[t]&&this.body.play(Array.isArray(e.sk[t])?e.sk[t][0]:e.sk[t]),this.idle=0}pose(t,e=1,i=0){this.tx=t,this.near=e,this.ty=i}size(t,e){this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.dust.material.uniforms.h.value=this.R.domElement.height||e,this.frameBg()}frameBg(){let t=this.cam.aspect,e=this.bgA||16/9,i=this.bg.material.uniforms.a.value;t>e?i.set(1,e/t,0,0):i.set(t/e,1,0,0),i.x*=.97,i.y*=.97}frame(t){this.t+=t,this.dust.material.uniforms.t.value=this.t;let e=1-Math.exp(-t*7);this.x+=(this.tx-this.x)*e,this.dolly+=((this.near||1)-this.dolly)*e,this.y0=(this.y0||0)+((this.ty||0)-(this.y0||0))*e,this.dim+=(this.tdim-this.dim)*e,this.hold||(this.to+=(.42-this.to)*(1-Math.exp(-t*.35))*.6),this.rot+=(this.to-this.rot)*(1-Math.exp(-t*12));let i=this.bg.material.uniforms;i.f.value=Math.min(1,i.f.value+(i.t.value?t*2.2:0)),i.d.value=this.dim,i.bl.value=this.blur||0,i.a.value.z=Math.sin(this.t*.13)*.006-this.x*.01,i.uL.value=this.shade??.75;let n=6.4/this.dolly,r=Math.tan(this.cam.fov*Fp/360)*n*this.cam.aspect;if(this.cam.position.set(-this.x*r,1.22+this.y0,n),this.cam.lookAt(-this.x*r,.94+this.y0,0),this.f){let a=this.f.mesh;this.k=Math.min(1,this.k+t*3);let o=1-(1-this.k)**3;a.rotation.y=this.rot+(1-o)*1.1,a.scale.setScalar(.86+.14*o),this.hello&&this.k>.55&&(this.hello=0,this.act(-1)),this.idle+=t,this.idle>9&&!this.body.act&&(this.idle=0,Math.random()<.6?this.act(-1):this.body.play(ur.STUDY)),this.body.step(t,{}),this.stand.rotation.y=a.rotation.y}this.stand.visible=!!this.f&&!this.bare,this.f&&(this.f.mesh.visible=!this.bare),this.dust.visible=!this.bare}draw(t){this.bg.material.uniforms.lin.value=t?1:0,t?t.render(this.S,this.cam,null,null):this.R.render(this.S,this.cam)}};var $_="varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }",Ef=(s,t,e={})=>new Ie({vertexShader:$_,fragmentShader:s,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,...e}),_h=class{constructor(t,e={}){this.R=t,this.bloom=e.bloom!==!1,this.cam=new Ls(-1,1,1,-1,0,1),this.S=new un,this.q=new be(new pn(2,2)),this.q.frustumCulled=!1,this.S.add(this.q),this.lv=[],this.down=Ef(`uniform sampler2D t; uniform vec2 p; uniform float th; varying vec2 v;
      vec3 s(vec2 o){ vec3 c=min(texture2D(t,v+o*p).rgb,vec3(24.)); if(th>0.){ float l=max(c.r,max(c.g,c.b)); float k=max(0.,l-th); k=k*k/(k+.6); c*=k/max(l,1e-4); } return c; }
      void main(){ vec3 a=s(vec2(0.))*4.+s(vec2(1.,1.))+s(vec2(-1.,1.))+s(vec2(1.,-1.))+s(vec2(-1.,-1.)); if(th>0.){ vec3 w=vec3(0.); float n=0.; vec2 o[5]; o[0]=vec2(0.);o[1]=vec2(1.,1.);o[2]=vec2(-1.,1.);o[3]=vec2(1.,-1.);o[4]=vec2(-1.,-1.); for(int i=0;i<5;i++){ vec3 c=s(o[i]); float k=(i==0?4.:1.)/(1.+max(c.r,max(c.g,c.b))); w+=c*k; n+=k; } gl_FragColor=vec4(w/n,1.); } else gl_FragColor=vec4(a/8.,1.); }`,{t:{value:null},p:{value:new zt},th:{value:0}}),this.up=Ef("uniform sampler2D t; uniform vec2 p; uniform float k; varying vec2 v; void main(){ vec3 a=vec3(0.); a+=texture2D(t,v+vec2(-2.,0.)*p).rgb+texture2D(t,v+vec2(2.,0.)*p).rgb+texture2D(t,v+vec2(0.,2.)*p).rgb+texture2D(t,v+vec2(0.,-2.)*p).rgb; a+=2.*(texture2D(t,v+vec2(-1.,1.)*p).rgb+texture2D(t,v+vec2(1.,1.)*p).rgb+texture2D(t,v+vec2(1.,-1.)*p).rgb+texture2D(t,v+vec2(-1.,-1.)*p).rgb); gl_FragColor=vec4(a/12.*k,1.); }",{t:{value:null},p:{value:new zt},k:{value:1}},{blending:eo,transparent:!0}),this.out=Ef(`uniform sampler2D t,b; uniform vec3 tint,lift; uniform float sat,bk,keep,vig,tm,seed; varying vec2 v;
      void main(){ vec4 s=texture2D(t,v); vec3 g=texture2D(b,v).rgb*bk; float a=mix(1.,clamp(s.a,0.,1.),keep); vec3 c=toneMapping(s.rgb+g); if(keep>0.) c=mix(clamp(s.rgb+toneMapping(g)*.8,0.,1.),c,a);
        float l=dot(c,vec3(.2126,.7152,.0722)); c=max(vec3(0.),mix(vec3(l),c,sat))*tint+lift*(1.-l); vec2 q=v-.5; c*=1.-dot(q,q)*vig; gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
        gl_FragColor.rgb+=(fract(52.9829189*fract(dot(gl_FragCoord.xy+seed,vec2(.06711056,.00583715))))-.5)/255.; }`,{t:{value:null},b:{value:null},tint:{value:new O(1,1,1)},lift:{value:new O},sat:{value:1},bk:{value:.5},keep:{value:0},vig:{value:.35},seed:{value:0},tm:{value:0}},{toneMapped:!0})}size(t,e){var r;if(this.w===t&&this.h===e)return;this.w=t,this.h=e,(r=this.rt)==null||r.dispose();for(let a of this.lv)a.dispose();if(this.lv=[],this.rt=new ui(t,e,{type:qi,samples:4}),!this.bloom)return;let i=t,n=e;for(let a=0;a<6&&(i=Math.max(2,i>>1),n=Math.max(2,n>>1),!(n<6));a++)this.lv.push(new ui(i,n,{type:qi,depthBuffer:!1,format:an}))}pass(t,e){this.q.material=t,this.R.setRenderTarget(e),this.R.render(this.S,this.cam)}render(t,e,i,n){let r=this.R,a=r.autoClear,o=r.domElement;this.size(o.width,o.height),r.setRenderTarget(this.rt),r.render(t,e);let l={...r.info.render},c=r.shadowMap.autoUpdate;r.shadowMap.autoUpdate=!1;let h=this.out.uniforms;if(this.bloom&&this.lv.length){let f=this.down.uniforms,d=this.up.uniforms,p=this.rt;this.lv.forEach((u,x)=>{f.t.value=p.texture,f.p.value.set(1/p.width,1/p.height),f.th.value=x?0:i?1.05:.95,this.pass(this.down,u),p=u}),r.autoClear=!1;for(let u=this.lv.length-1;u>0;u--)d.t.value=this.lv[u].texture,d.p.value.set(1/this.lv[u].width,1/this.lv[u].height),d.k.value=.9,this.pass(this.up,this.lv[u-1]);h.b.value=this.lv[0].texture,h.bk.value=.34,r.autoClear=a}else h.bk.value=0,h.b.value=this.rt.texture;h.t.value=this.rt.texture,h.keep.value=i?0:1,i?(h.tint.value.set(...i.tint),h.lift.value.set(...i.lift).multiplyScalar(.55),h.sat.value=i.sat,h.vig.value=.42):(h.tint.value.set(1,1,1),h.lift.value.set(0,0,0),h.sat.value=1.04,h.vig.value=0),h.seed.value=(h.seed.value+5.588)%97,this.pass(this.out,null),r.shadowMap.autoUpdate=c,this.last=l,n==null||n.draw(r)}dispose(){var t;(t=this.rt)==null||t.dispose();for(let e of this.lv)e.dispose()}};var Bp={low:{name:"low",high:!1,low:!0,tex:"_m",shadow:0,parts:450,dens:.45,cap:75e4},mid:{name:"mid",high:!1,low:!0,tex:"_m",shadow:1024,parts:800,dens:.7,cap:125e4},high:{name:"high",high:!0,low:!1,tex:"",shadow:2048,parts:1500,dens:1,cap:28e5}},Tf={music:.55,sfx:.85,btn:1,cam:1,tips:!0,shake:!0,quick:!1,fps:!1,quality:"auto",auto:null,pick:{me:8,foe:-1,spell:6,map:0,level:1}},zp="parcadia",bh=class{constructor(t){var n,r,a;Object.assign(this,{R:t.R,A:t.A,audio:t.audio,touch:t.touch,aa:t.aa,el:t.el||null,store:t.store||null,insets:t.insets||(()=>[0,0]),net:t.net||null}),this.set=structuredClone(Tf);try{let o=JSON.parse(((n=this.store)==null?void 0:n.getItem(zp))||"{}");Object.assign(this.set,o,{pick:{...Tf.pick,...o.pick}})}catch{}let e=this.set.pick;bs.includes(e.me)||(e.me=Tf.pick.me),e.foe>=0&&!bs.includes(e.foe)&&(e.foe=-1),!gs[e.map]&&e.map!==-1&&(e.map=0),this.ui=new Fc(t.cv),this.ui.tap=o=>this.audio.play(o.snd||"tap"),this.match=null,this.state="boot",this.w=640,this.h=360,this.scale=1,this.fps=60,this.slowN=0,this.fr=[],this.tier();let i=this.R;i.toneMapping=io,i.shadowMap.type=Sr,i.shadowMap.enabled=this.q.shadow>0,i.info.autoReset=!0,this.show=new vh(i,this.A,{...this.q,shadow:1024}),this.menu=new ih(this),(a=(r=this.audio).vol)==null||a.call(r,this.set)}tier(){var n,r;let t=this.set,e=t.quality==="auto"?t.auto||(this.touch?"mid":"high"):t.quality;this.q={...Bp[e]||Bp.mid},this.scale=1,this.settled=0;let i=this.q.high||!this.aa;i&&(!this.post||this.post.bloom!==this.q.high)?((n=this.post)==null||n.dispose(),this.post=new _h(this.R,{bloom:this.q.high})):i||((r=this.post)==null||r.dispose(),this.post=null)}saveSet(t,e){var i,n,r;if(Object.assign(this.set,t),(t.music!=null||t.sfx!=null)&&((n=(i=this.audio).vol)==null||n.call(i,this.set)),e!==1)try{(r=this.store)==null||r.setItem(zp,JSON.stringify(this.set))}catch{}this.ui.dirty=!0}size(t,e,i=1){var a,o,l,c;this.w=Math.max(200,t),this.h=Math.max(160,e),this.dpr=i;let n=this.ui;[n.sl,n.sr]=this.insets(),n.size(this.w,this.h,Math.min(i,2),this.touch),n.sl/=n.css,n.sr/=n.css;let r=Math.min(i,Math.sqrt(this.q.cap/(this.w*this.h)),2)*this.scale;this.R.setPixelRatio(1),this.R.setSize(Math.round(this.w*r),Math.round(this.h*r),!1),this.show.size(this.w,this.h),(o=(a=this.match)==null?void 0:a.size)==null||o.call(a),this.match&&!this.menu.name&&((c=(l=this.match.hud)==null?void 0:l.redo)==null||c.call(l))}resize(){this.size(this.w,this.h,this.dpr)}canFull(){let t=this.el;return!!(t&&(t.requestFullscreen||t.webkitRequestFullscreen))&&!this.standalone}async full(t){var n,r;let e=document,i=e.fullscreenElement||e.webkitFullscreenElement;try{i&&t!==!0?await(e.exitFullscreen||e.webkitExitFullscreen).call(e):i||(await(this.el.requestFullscreen||this.el.webkitRequestFullscreen).call(this.el,{navigationUI:"hide"}),await((r=(n=screen.orientation)==null?void 0:n.lock)==null?void 0:r.call(n,"landscape").catch(()=>{})))}catch{}}get friends(){return!1}maps(){return gs.map(t=>t.n).filter(t=>this.A.has(`maps/${gs[t].key}.bin`))}async play(t={}){var f,d,p,u;if(this.busy)return;this.busy=1,this.touch&&this.canFull()&&this.full(!0);let e=this.set.pick,i=this.last,n;if(t.online)n=t.online;else if(t.again&&i)n={...i,seed:Math.random()*1e9|0};else{let x=bs.filter(v=>v!==e.me),m=e.foe>=0?e.foe:x[Math.random()*x.length|0],g=this.maps();n={map:g.includes(e.map)?e.map:g[Math.random()*g.length|0],me:0,heroes:[{h:e.me,spell:e.spell},{h:m,spell:Lt[m].spell}],seed:Math.random()*1e9|0,level:e.level}}t.demo&&(n.demo=1),this.last=n,this.leaveMatch(!0),this.tier();let r=this.A,a=r.got,o=r.want,l=0;n.part=()=>(r.want>o?(r.got-a)/(r.want-o)*.85:.1)+l*.15,n.fail=null,this.state="load",this.menu.bar=0,this.menu.tip=null,this.menu.go("loading",n),(d=(f=this.audio).scene)==null||d.call(f,"load");let c=performance.now();for(let x=0;;x++)try{let m=new xh(this,n);this.R.shadowMap.enabled=this.q.shadow>0,await m.load(),l=1,this.match=m;break}catch(m){if(console.error(m),x>1){n.fail="This could not load. Check your connection and try again.",this.busy=0,await new Promise(g=>setTimeout(g,2600)),this.menu.go("select",{online:0}),this.state="menu";return}n.fail="Trying again",await new Promise(g=>setTimeout(g,1200)),n.fail=null}n.net&&await((u=(p=n.net).begin)==null?void 0:u.call(p,this.match));let h=1500-(performance.now()-c);h>0&&!t.fast&&await new Promise(x=>setTimeout(x,h)),this.begin()}begin(){var e,i;let t=this.ui;this.busy=0,this.menu.name="",this.state="match",this.show.f&&(this.show.want=-1),this.size(this.w,this.h,this.dpr),t.z=[],t.press=null,t.g.setTransform(t.k,0,0,t.k,0,0),t.g.clearRect(0,0,t.w,t.h+40),this.match.hud.redo(),(i=(e=this.audio).scene)==null||i.call(e,"match",this.match.o.map),this.warmT=2.5,this.fr.length=0,this.R.toneMappingExposure=bn[this.match.o.map].exposure}ended(t){var e,i;this.state="end",this.menu.go("end",t),(i=(e=this.audio).scene)==null||i.call(e,"end",t.S.win===t.me)}leaveMatch(t){var i,n,r,a;let e=this.match;e&&(this.match=null,e.dispose(),(n=(i=this.R.renderLists)==null?void 0:i.dispose)==null||n.call(i)),this.R.toneMappingExposure=1.05,t||(this.state="menu",(a=(r=this.audio).scene)==null||a.call(r,"menu"),this.R.shadowMap.enabled=!0)}quit(){this.leaveMatch(),this.menu.go("home")}frame(t){var r,a;let e=this.ui;e.dt=Math.min(t,.05),e.now=performance.now();let i=Math.min(t,.1);(a=(r=this.audio).tick)==null||a.call(r,i);let n=this.match;if(n&&this.state!=="load"){if(n.fps=this.fps,n.frame(i),this.match!==n)return;this.menu.name&&this.menu.frame(i),n.draw(),this.state==="match"&&this.pace(t);return}this.show.frame(i),this.R.toneMappingExposure=1.05,this.state==="load"?(this.half=!this.half,this.half&&this.show.draw(this.post)):this.show.draw(this.post),this.menu.frame(i)}pace(t){if(t>.4)return;if(this.fr.push(t),this.warmT>0){this.warmT-=t,this.warmT<=0&&(this.fr.length=0),this.fr.length>40&&this.fr.shift();return}let e=0;for(let n of this.fr)e+=n;if(e<1.5)return;let i=e/this.fr.length;if(this.fps=1/i,this.fr.length=0,!(this.settled||this.set.quality!=="auto")){if(this.try){let n=this.try;if(this.try=0,i>n*.93&&i>.031&&i<.036){this.scale=this.was,this.settled=1,this.resize();return}}if(i>.0235){if(++this.slowN<2&&i<.04)return;this.slowN=0;let n=[1,.85,.72,.6],r=n.findIndex(a=>a<=this.scale+.01);if(r<n.length-1)this.was=this.scale,this.try=i,this.scale=n[r+1],this.resize(),this.warmT=.5;else{this.settled=1;let a={high:"mid",mid:"low"}[this.q.name];a&&this.saveSet({auto:a})}}else this.slowN=0}}down(t,e,i,n,r){var l,c,h;(c=(l=this.audio).unlock)==null||c.call(l);let a=this.match,o=this.ui;if(this.state==="match"&&a){a.panels.name?o.down(t,e,i):a.hud.down(t,e,i,n,r);return}n||(o.down(t,e,i),(h=o.press)!=null&&h.z.turn&&(this.px=e))}move(t,e,i,n){var o;let r=this.match,a=this.ui;if(this.state==="match"&&r){r.panels.name?a.move(t,e,i):r.hud.move(t,e,i,n);return}if(((o=a.press)==null?void 0:o.p)===t&&a.press.z.turn&&this.px!=null){this.menu.drag((e-this.px)/a.css),this.px=e;return}a.move(t,e,i)}up(t){this.px=null,this.show.hold=0;let e=this.match;if(this.state==="match"&&e){e.panels.name&&this.ui.up(t),e.hud.up(t);return}this.ui.up(t)}wheel(t,e,i){if(!this.ui.wheel(t,e,i)&&this.state==="match"&&this.match&&!this.match.panels.name){let n=Math.max(.85,Math.min(1.2,this.set.cam+Math.sign(i)*.03));this.match.saveSet({cam:n})}}key(t,e){var r,a,o,l;let i=this.match,n=this.menu;return e&&((a=(r=this.audio).unlock)==null||a.call(r)),this.state==="match"&&i?t==="Tab"?(e&&!i.panels.name?i.open("board"):!e&&i.panels.name==="board"&&i.panels.close(),!0):e&&t==="KeyP"?(i.panels.name==="shop"?i.panels.close():i.panels.name||i.open("shop"),!0):e&&t==="Escape"&&!i.hud.sk?(i.panels.name?i.panels.close():i.open("settings"),!0):i.panels.name?!1:(i.hud.key(t,e),/^(Space|Arrow|Tab)/.test(t)):e?n.panels.name?(t==="Escape"&&n.panels.close(),!0):(n.name==="online"&&(/^(Digit|Numpad)\d$/.test(t)?n.type(t.at(-1)):t==="Backspace"?n.type("<"):t==="Enter"&&((o=n.pad)==null?void 0:o.length)===5&&this.joinRoom(n.pad)),t==="Escape"&&(n.name==="select"||n.name==="heroes"||n.name==="how"||n.name==="online")&&(n.spells?(n.spells=0,this.ui.dirty=!0):((l=this.net)==null||l.leave(),n.go("home"))),n.name==="home"&&(t==="ArrowLeft"||t==="ArrowRight")&&n.turn(t==="ArrowLeft"?-1:1),!1):!1}away(t){var i,n;(n=(i=this.audio).away)==null||n.call(i,t);let e=this.match;t&&this.state==="match"&&e&&!e.online&&!e.S.over&&(e.hud.drop(),e.panels.name!=="settings"&&e.open("settings"))}async makeRoom(){var t,e;await((t=this.netReady)==null?void 0:t.call(this)),(e=this.net)==null||e.make(),this.ui.dirty=!0}async joinRoom(t){var e,i;await((e=this.netReady)==null?void 0:e.call(this)),(i=this.net)==null||i.join(t),this.ui.dirty=!0}toRoom(){var e;let t=this.net;this.leaveMatch(),t!=null&&t.their?((e=t.again)==null||e.call(t),this.menu.go("select",{online:1})):this.menu.go("online")}async share(t){let e=`${location.origin}${location.pathname}?room=${t}`;try{navigator.share&&this.touch?await navigator.share({title:"Parcadia",text:`Play me in Parcadia. Room ${t}`,url:e}):await navigator.clipboard.writeText(e)}catch{}}};async function Hp(s){let t=new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"));return K_(await new Response(t).arrayBuffer())}function K_(s){let t=new DataView(s),e=t.getUint32(0,!0),i=t.getUint32(4,!0),n=new Uint8Array(i),r=new Uint8Array(s),a=8+e*16,o=a;for(let f=0;f<e;f++){let d=t.getUint32(8+f*16,!0),p=t.getUint32(12+f*16,!0),u=t.getUint32(16+f*16,!0),x=t.getUint32(20+f*16,!0),m=p/u;if(u===1)for(let g=0;g<x;g++){let v=0,b=o+g*(m/x);for(let _=g;_<m;_+=x)n[d+_]=v=v+r[b++]&255}else if(u===2){let g=new Uint16Array(n.buffer,d,m),v=o+m;for(let b=0;b<x;b++){let _=0,M=b*(m/x);for(let w=b;w<m;w+=x,M++)g[w]=_=_+(r[o+M]|r[v+M]<<8)&65535}}else{let g=new Uint32Array(n.buffer,d,m);for(let v=0;v<x;v++){let b=0,_=v*(m/x);for(let M=v;M<m;M+=x,_++)g[M]=b=b+(r[o+_]|r[o+m+_]<<8|r[o+2*m+_]<<16|r[o+3*m+_]<<24)>>>0}}o+=p}let l=o,c=[];for(let f=0;f<e;f++)c.push([t.getUint32(8+f*16,!0),t.getUint32(12+f*16,!0)]);c.sort((f,d)=>f[0]-d[0]);let h=0;for(let[f,d]of c)n.set(r.subarray(l,l+f-h),h),l+=f-h,h=f+d;return n.set(r.subarray(l,l+i-h),h),n.buffer}var ko=typeof Ee>"u"?{}:Ee,Z_=Object.keys(ko).length>0,Mh=class{constructor(t="assets/"){this.base=t,this.c=new Map,this.got=0,this.want=0,this.on=null}has(t){return!Z_||t in ko||t+".z"in ko}url(t){let e=ko[t];return this.base+t+(e?"?v="+e[0]:"")}once(t,e){let i=this.c.get(t);return i||(i=e().catch(n=>{throw this.c.delete(t),n}),this.c.set(t,i)),i}async raw(t){var n,r;let e=((n=ko[t])==null?void 0:n[1])||1e5;this.want+=e;let i;for(let a=0;;a++)try{if(i=await fetch(this.url(t)),!i.ok)throw new Error(t+" "+i.status);i=await i.blob();break}catch(o){if(a>2)throw o;await new Promise(l=>setTimeout(l,500*2**a))}return this.got+=e,(r=this.on)==null||r.call(this,this.got/this.want),i}bin(t){return this.once("b"+t,async()=>Hp(await(await this.raw(t+".z")).arrayBuffer()))}tex(t,e,i){return this.once("t"+t+(e?1:0),async()=>{let n=await createImageBitmap(await this.raw(t),{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}),r=new Gi(n);return r.flipY=!1,r.generateMipmaps=!0,r.minFilter=Wi,r.magFilter=ze,r.anisotropy=i?1:4,r.wrapS=r.wrapT=i?Cn:as,e&&(r.colorSpace=ki),i==="grey"&&(r.format=la,r.unpackAlignment=1,r.anisotropy=4),r.needsUpdate=!0,r.onUpdate=()=>{var a;(a=n.close)==null||a.call(n),r.onUpdate=null},r})}async json(t){return JSON.parse(await(await this.raw(t)).text())}async img(t){return this.once("i"+t,async()=>createImageBitmap(await this.raw(t)))}async pix(t,e,i){return this.once("p"+t,async()=>{var o;let n=await createImageBitmap(await this.raw(t),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),r=document.createElement("canvas");r.width=e,r.height=i;let a=r.getContext("2d",{willReadFrequently:!0});return a.drawImage(n,0,0,e,i),(o=n.close)==null||o.call(n),a.getImageData(0,0,e,i).data})}drop(t){for(let[e,i]of this.c)t(e.slice(1))&&(this.c.delete(e),i.then(n=>{var r;return(r=n==null?void 0:n.dispose)==null?void 0:r.call(n)}).catch(()=>{}))}};var Af={crownfall:"crown",lanterndeep:"deep",rootwild:"root"},J_={crownfall:0,lanterndeep:1,rootwild:2},Vp=(s,t,e)=>s<t?t:s>e?e:s,Gp=(s,t)=>s+(t-s)*Math.random(),wh=s=>(s=Vp(s,0,1),s*s*(3-2*s)),j_={c6_2:"bark",c8_2:"puff",c8_3:"",c10_3:""},Q_={broad:["ricohit",.7],back:["crit",.6],bitehit:["bite",.9],feathers:["caw",.9],fold:["petals",.8],slidehit:["rollhit",1],smoke:["puff",.8],plant:["trapset",.8],lunge:["leap",.7],roar:["roarbear",1],lashhit:["stonehit",.8],cut:["h8",.8],stroke:["a9",.8]},t2={toss:1,boulder:1,wallup:1,mechslam:1,cast:1},e2={tower:1,coredie:1,bossdie:1,roarboss:1,lastburst:1,cataract:1,c3_3:.7,c10_1:.4,c6_3:.6,kill:.7,slam:.5},Sh=class{constructor(t){this.A=t,this.x=0,this.z=0,this.v={music:.7,sfx:.8},this.m=null,this.buf=null,this.vs=[],this.last={},this.turn={},this.lay=[],this.tr={},this.now="menu",this.low=0,this.k=.25,this.mix=[1,0,0],this.dead=0,this.held=new Map,this.small=typeof matchMedia<"u"&&matchMedia("(pointer: coarse)").matches,this.max=this.small?20:30}make(){let t=globalThis.AudioContext||globalThis.webkitAudioContext;if(!t||this.c)return;let e;try{e=new t({latencyHint:"interactive"})}catch{return}this.c=e;let i=(r,a)=>{let o=e.createGain();return o.gain.value=r,o.connect(a),o},n=e.createDynamicsCompressor();n.threshold.value=-9,n.knee.value=8,n.ratio.value=5,n.attack.value=.003,n.release.value=.16,n.connect(e.destination),this.out=i(1.3,n),this.sfx=i(1,this.out),this.amb=i(0,this.sfx),this.duck=i(1,this.out),this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=18e3,this.lp.Q.value=.4,this.lp.connect(this.duck),this.mus=i(0,this.lp),this.vol(this.v,.01)}unlock(){if(this.off)return;this.make();let t=this.c;t&&(t.state==="suspended"&&!this.hid&&t.resume().catch(()=>{}),this.started||(this.started=1,this.load()))}away(t){var i,n;this.hid=t;let e=this.c;e&&((n=(i=t?e.suspend():e.resume()).catch)==null||n.call(i,()=>{}))}vol(t,e=.08){t.music!=null&&(this.v.music=t.music),t.sfx!=null&&(this.v.sfx=t.sfx),this.c&&(this.to(this.mus.gain,this.v.music**1.6*.98,e),this.to(this.sfx.gain,this.v.sfx**1.6*2.1,e),this.v.music>0&&this.started&&this.scene(this.now,this.arg))}to(t,e,i){let n=this.c.currentTime;t.cancelScheduledValues(n),t.setTargetAtTime(e,n,Math.max(.005,i/3))}async decode(t,e,i=1){let n=await(await this.A.raw(t)).arrayBuffer(),r=globalThis.OfflineAudioContext||globalThis.webkitOfflineAudioContext,a=this.c;try{a=new r(i,1,e)}catch{}return new Promise((o,l)=>{var h;let c=a.decodeAudioData(n,o,l);(h=c==null?void 0:c.then)==null||h.call(c,o,l)})}async load(){try{let t=this.A;if(!t.has("snd/fx.json"))return;let[e,i,n]=await Promise.all([t.json("snd/fx.json"),this.decode("snd/fx.mp3",this.small?32e3:44100),t.json("snd/music.json")]),r=i.getChannelData(0),a=Math.min(r.length,i.sampleRate*.4),o=0;for(;o<a&&Math.abs(r[o])<.25;)o++;this.shift=o<a?o/i.sampleRate-e.knock:0,this.m=e.m,this.mj=n,this.buf=i,this.scene(this.now,this.arg)}catch(t){console.warn("sound",t),this.started=0}}track(t){return this.tr[t]||(this.tr[t]=this.decode(`snd/${t}.mp3`,t.startsWith("amb")?24e3:this.small?32e3:44100,2).catch(e=>(delete this.tr[t],console.warn("music",e),null)))}play(t,e=1,i){if(t==="victory"||t==="defeat")return this.sting(t==="victory"?"won":"lost");let n=this.m&&this.m[t],r=this.c;if(!n||!r||r.state!=="running"||this.v.sfx<=0||e<.02)return null;let a=r.currentTime,o=(i==null?void 0:i.p)??2,l=(i==null?void 0:i.at)||0,c=this.last[t];if(c!=null&&a+l-c<((i==null?void 0:i.gap)??.05))return null;if(this.last[t]=a+l,this.vs.length>=this.max){let M=null,w=1e9;for(let y of this.vs){let S=y.p*10+y.v+(y.end-a)*.5;S<w&&(w=S,M=y)}if(!M||w>o*10+e+1)return null;this.stop(M,.03)}let h=n.s,f=0;h.length>1&&(f=Math.random()*(h.length-1)|0,f>=(this.turn[t]??99)&&f++,f%=h.length,this.turn[t]=f);let d=((i==null?void 0:i.r)||1)*Gp(.965,1.035),p=r.createGain(),u=r.createBufferSource(),[x,m]=h[f],g=n.v*e*Gp(.9,1.05);u.buffer=this.buf,u.playbackRate.value=d,p.gain.value=g,u.connect(p);let v=p;if(i!=null&&i.pan&&r.createStereoPanner){let M=r.createStereoPanner();M.pan.value=i.pan,p.connect(M),v=M}v.connect(this.sfx),u.start(a+l,Math.max(0,x+this.shift),m+.02);let b={b:u,g:p,tail:v,p:o,v:e,end:a+l+m/d,key:i==null?void 0:i.key};this.vs.push(b),u.onended=()=>{let M=this.vs.indexOf(b);M>=0&&this.vs.splice(M,1),v.disconnect(),p.disconnect()};let _=e2[t];return _&&e>.3&&this.dip(.62*_,.5+m*.35),b}stop(t,e=.12){let i=this.c.currentTime,n=this.vs.indexOf(t);n>=0&&this.vs.splice(n,1);try{t.g.gain.setTargetAtTime(0,i,e/3),t.b.stop(i+e*1.6)}catch{}}hush(t){for(let e of[...this.vs])e.key===t&&this.stop(e)}dip(t,e){let i=this.duck.gain,n=this.c.currentTime;i.cancelScheduledValues(n),i.setTargetAtTime(1-t,n,.03),i.setTargetAtTime(1,n+e,.5)}put(t,e,i,n=1,r={}){let a=e-this.x,o=(i-this.z)*1.15,l=Math.hypot(a,o),c=r.far??23,h=l<7?1:l>c?0:1-wh((l-7)/(c-7)),f=Math.max(r.floor||0,h*h*.5+h*.5)*n;return f<.03?null:this.play(t,f,{...r,pan:Vp(a/15,-.75,.75)})}listen(t,e){this.x=t,this.z=e}event(t,e,i,n){var u,x,m;if(!this.m)return;let r=n.S,a=n.view,o=t.k,l=t.u?r.u.find(g=>g.id===t.u):null,c=n.me<0?null:r.u[n.me],h=!!c&&t.u===c.id,f=g=>!g||a.sees(g),d=(g,v,b)=>{let _=l?l.x:e,M=l?l.y:i;return _==null?null:this.put(g,e??_,i??M,v,b)},p=this.m;switch(o){case"atk":{if(!l||!f(l))return;let g=Math.max(2,t.w)/30,v="a"+l.id;if(l.k===I.HERO){let b="a"+l.h;d(b,h?.9:.75,{at:Math.max(0,g-p[b].o),key:v,p:h?3:2,r:(u=l.m)!=null&&u.mech?.72:1}),Math.random()<.2&&d("stepS",.4,{p:0})}else l.k===I.CREEP&&l.s.range>2.5&&d("cshot",.5,{at:Math.max(0,g-p.cshot.o),p:0,gap:.09});return}case"hit":{let g=l,v=r.u.find(_=>_.id===t.by);if(!g||!f(g))return;let b=g.k===I.TOWER||g.k===I.CORE;if(!v)return;if(v.k===I.HERO){let _=c&&v.id===c.id;b&&d("stonehit",.8,{p:2}),(x=v.m)!=null&&x.mech||d("h"+v.h,(_?1:g===c?.95:.75)*(b?.5:1),{p:_||g===c?3:2,r:g.k===I.CREEP?1.06:1})}else v.k===I.MON?d(v.n===Rt.BOSS?"bossbite":"bite",g===c?.9:.6,{p:2}):v.k===I.PET?d(v.n==="greg"?"bite":v.n==="bear"?"bossbite":"chit",.55,{p:1,r:v.n==="bear"?1.15:1}):v.k===I.CREEP&&d(b?"stonehit":"chit",g===c?.7:.34,{p:0,gap:.075,r:b?1.35:1});return}case"cast":{if(!l||!f(l)||l.k!==I.HERO)return;let g=this.skill(l.h,t.s);if(!g)return;let v=(t.T||0)/30,b=p[g].o;l.h===0&&t.s===2&&d("draw",.9,{key:"c"+l.id,p:3,at:Math.max(0,v-.7)}),v>.05&&b>.05?(d(g,h?1:.85,{at:Math.max(0,v-b),key:"c"+l.id,p:3}),this.held.set(l.id,t.s)):this.held.delete(l.id);return}case"fire":{if(!l||!f(l)||l.k!==I.HERO)return;if(this.held.get(l.id)===t.s){this.held.delete(l.id);for(let v of this.vs)v.key==="c"+l.id&&(v.key="k"+l.id);return}let g=this.skill(l.h,t.s);g&&d(g,h?1:.85,{p:3,key:"k"+l.id});return}case"halt":this.hush("a"+t.u),this.hush("c"+t.u),this.hush("r"+t.u),this.held.delete(t.u);return;case"dmg":if(!c||!l||!f(l))return;t.c&&(t.by===c.id||h)&&d("crit",.8,{p:2,gap:.12});return;case"cc":l&&l.k===I.HERO&&f(l)&&(t.v==="stun"||t.v==="air")&&d("stun",h?.9:.6,{gap:.3});return;case"shield":l&&l.k===I.HERO&&f(l)&&t.v>60&&d("shield",h?.7:.45,{p:1,gap:.6});return;case"plate":d("plate",.8,{floor:.2});return;case"kill":(l==null?void 0:l.k)===I.HERO&&(l=null,this.put("kill",e,i,.85,{floor:.55,p:4}));return;case"first":this.play("horn",.7,{p:4,at:.35});return;case"die":{if(!(!l||f(l)))return;t.kk===I.CREEP?this.put("cdie",e,i,.5,{p:0,gap:.08}):t.kk===I.MON?this.put(t.n===Rt.BOSS?"bossdie":"mondie",e,i,.9,{floor:t.n===Rt.BOSS?.4:0,p:3}):t.kk===I.PET&&this.put("petgone",e,i,.7,{p:1});return}case"gold":h&&this.play(t.l?"last":"gold",t.l?.9:.35,{p:2,gap:.09});return;case"level":h&&this.play("level",.85,{p:3});return;case"dawned":h&&this.play("dawned",.8,{p:3});return;case"buff":(t.v===Rt.TIDE||t.v===Rt.EMBER)&&l&&f(l)&&d(t.v===Rt.TIDE?"buffT":"buffE",h?.9:.5,{p:3});return;case"bossup":this.play("roarboss",.6,{p:4});return;case"bossdown":this.play("horn",.6,{p:4,at:.9});return;case"tower":l=null,this.put("tower",e,i,1,{floor:.5,p:5,far:40});return;case"win":{let g=r.u.find(v=>v.k===I.CORE&&v.t!==r.win);this.put("coredie",g?g.x:this.x,g?g.y:this.z,1,{floor:.9,p:5});return}case"blink":f(l)&&this.put("puff",t.x2??e,t.y2??i,.7,{r:1.12});return;case"wave":r.wave===1?this.play("horn",.75,{p:4}):this.play("wave",.28,{p:1});return;case"spell":{let g=(m=bi[t.v])==null?void 0:m.key;f(l)&&p[g]&&d(g,h?1:.8,{p:3});return}case"reap":case"cull":this.put(o,e,i,.9,{p:3});return;case"use":f(l)&&d("use",h?.9:.6,{p:2});return;case"buy":h&&this.play("buy",.8,{p:3});return;case"recall":f(l)&&d("recall",h?.9:.5,{key:"r"+l.id,p:2});return;case"homed":f(l)&&this.put("homed",e,i,h?.9:.5,{p:2});return;case"aim":c&&t.tg===c.id&&this.play("taim",1,{p:4,gap:.5});return;case"tshot":d("tshot",c&&t.tg===c.id?1:.6,{p:c&&t.tg===c.id?4:2});return;case"thit":d("thit",h?1:.6,{p:h?4:2});return;case"slamup":l&&f(l)&&d("bossbite",.7,{r:.7});return;case"slam":this.put("slam",e,i,1,{p:3});return;case"pounce":case"bite":case"clunk":case"petgone":f(l)&&d(o,o==="clunk"?.6:.75,{p:1,gap:.07});return;case"step":l&&this.put(t.g,e,i,(h?.5:.36)*(t.b||1),{p:0,gap:.03,r:t.b>1?.84:1,far:16});return;case"fx":{if(t2[t.f])return;let g=Q_[t.f],v=g?g[0]:t.f;if(!p[v]||t.f==="quake"&&t.n>1&&t.n%2)return;this.put(v,e,i,(g?g[1]:1)*(v==="zap"||v==="lampfall"?.7:.95),{p:v==="zap"?1:3,gap:.07});return}}}skill(t,e){let i=`c${t}_${e+1}`,n=j_[i];return n!=null?n&&this.m[n]?n:"":this.m[i]?i:""}pulse(t){this.low=t?this.low||.01:0}mood(t){var e;if(t<0){this.ends=1,this.layers([0,0,0],.7),this.to2((e=this.amb)==null?void 0:e.gain,.25,1);return}this.k=t}to2(t,e,i){t&&this.to(t,e,i)}layers(t,e){this.lay.forEach((i,n)=>{Math.abs(i.w-t[n])>.01&&(this.to(i.g.gain,t[n],e??(t[n]>i.w?1.1:3.6)),i.w=t[n])})}async scene(t,e){if(this.now=t,this.arg=e,!this.c||!this.buf)return;let i=this.sid=(this.sid||0)+1;if(t==="load"){this.layers(this.lay.map(n=>n.w*.45),.8);return}if(t==="end"){this.stung||this.sting(e?"won":"lost"),this.to(this.lp.frequency,18e3,.5),setTimeout(()=>{this.now==="end"&&this.set(["menu"],.72,"menu",2.5)},5600),this.amb&&this.to(this.amb.gain,0,2);return}if(this.stung=0,t==="match"){this.ends=0;let n=Af[e]||Af[Object.keys(Af)[e|0]],r=J_[e]??e|0;await this.set([0,1,2].map(a=>n+a),1,e,1.2,i),this.bed(r),this.track("won"),this.track("lost")}else if(t==="menu"){this.bed(-1),this.to(this.lp.frequency,18e3,.5),await this.set(["menu"],.85,"menu",1.4,i);for(let n in this.tr)n!=="menu"&&delete this.tr[n]}}async set(t,e,i,n,r){if(this.tag===i){this.lay[0]&&t.length===1&&this.layers([e],n);return}if(this.v.music<=0)return;let a=await Promise.all(t.map(c=>this.track(c)));if(r&&r!==this.sid||a.some(c=>!c)||this.tag===i)return;this.drop(1.2),this.tag=i;let o=this.c,l=o.currentTime+.12;this.lay=t.map((c,h)=>{let f=o.createBufferSource(),d=o.createGain(),p=this.mj[c];f.buffer=a[h],f.loop=!0,f.loopStart=p.a,f.loopEnd=p.a+p.l,d.gain.value=0,f.connect(d),d.connect(this.mus),f.start(l,p.a);let u=h===0?e:0;return u&&d.gain.setTargetAtTime(u,l,n/3),{s:f,g:d,w:u}})}drop(t){let e=this.c.currentTime;for(let i of this.lay){i.g.gain.cancelScheduledValues(e),i.g.gain.setTargetAtTime(0,e,t/4);try{i.s.stop(e+t*1.4)}catch{}i.s.onended=()=>i.g.disconnect()}this.lay=[],this.tag=""}async sting(t){if(!this.c||!this.buf||this.stung)return;this.stung=1;let e=await this.track(t);if(!e)return;let i=this.c,n=i.createBufferSource(),r=i.createGain();this.drop(.9),n.buffer=e,r.gain.value=1.25,n.connect(r),r.connect(this.mus),n.start(i.currentTime+.55),n.onended=()=>r.disconnect()}async bed(t){if(this.bz===t){t>=0&&this.to(this.amb.gain,.6,1);return}this.bz=t;let e=this.ab;if(e){this.to(this.amb.gain,0,.8);try{e.stop(this.c.currentTime+1)}catch{}this.ab=null}if(t<0)return;let i="amb"+t,n=await this.track(i);if(!n||this.bz!==t)return;let r=this.c.createBufferSource(),a=this.mj[i];r.buffer=n,r.loop=!0,r.loopStart=a.a,r.loopEnd=a.a+a.l,r.connect(this.amb),r.start(),this.ab=r,this.to(this.amb.gain,.6,2.5)}tick(t){if(!this.c||!this.buf||(this.low&&(this.low-=t,this.low<=0&&(this.low=.95,this.play("beat",.7,{p:3}))),this.now!=="match"||this.ends||this.lay.length<3)||(this.mt=(this.mt||0)-t,this.mt>0))return;this.mt=.25;let e=this.k,i=e<.2;i!==!!this.dead&&(this.dead=i,this.to(this.lp.frequency,i?700:18e3,i?.8:1.6)),e>=this.kk||!(this.kt>0)?(this.kk=e,this.kt=5):this.kt-=.25;let n=Math.max(e,this.kt>0?this.kk:0);this.layers([1-.25*wh((n-.7)/.2),.95*wh((n-.45)/.15),wh((n-.72)/.16)])}};var Ur=s=>document.getElementById(s),Cf=s=>{Ur("note").textContent=s},Rf=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1&&!matchMedia("(pointer: fine)").matches,i2=(()=>{try{return localStorage.setItem("_p","1"),localStorage.removeItem("_p"),localStorage}catch{return null}})();async function n2(){let s=Ur("gl"),t=Ur("ui"),e=Ur("bar"),i=new Mh("assets/");i.on=b=>{e.style.transform=`scaleX(${.08+.92*b})`};let n=Rf,r;try{r=new Nc({canvas:s,antialias:n,alpha:!1,powerPreference:"high-performance",stencil:!1})}catch{Cf("This browser can\u2019t draw 3D. Try the newest Chrome, Edge, Firefox or Safari.");return}let a=Ur("safe"),o=new bh({R:r,cv:t,A:i,audio:new Sh(i),touch:Rf,aa:n,store:i2,el:document.documentElement,insets:()=>{let b=getComputedStyle(a);return[parseFloat(b.paddingLeft)||0,parseFloat(b.paddingRight)||0]}});window.parcadia=o,o.standalone=matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches;let l=()=>o.size(innerWidth,innerHeight,devicePixelRatio||1);l();let c,h=()=>{l(),clearTimeout(c),c=setTimeout(l,260)};addEventListener("resize",h),addEventListener("orientationchange",h),document.addEventListener("fullscreenchange",h),await Promise.all(["800 20px Sora","600 20px Sora","400 20px Sora",'600 20px "Barlow Condensed"','700 20px "Barlow Condensed"',"900 20px Cinzel"].map(b=>document.fonts.load(b,"Aa09"))).catch(()=>{});let f=async(b,_)=>{if(i.has(`ui/${_}.webp`))try{let[M,w]=await Promise.all([i.img(`ui/${_}.webp`),i.json(`ui/${_}.json`)]);o.ui.sheet(b,M,w)}catch(M){console.warn(M)}};await Promise.all([f("ic","icons"),f("pt","faces"),f("maps","maps"),(i.has("ui/logo.webp")?i.img("ui/logo.webp"):Promise.reject(0)).then(b=>{o.ui.pic.logo={img:b,r:b.height/b.width}}).catch(()=>{}),o.show.place("crownfall"),o.show.show(o.set.pick.me)]),f("cards","cards"),o.menu.go("home"),o.state="menu",Ur("boot").classList.add("gone"),setTimeout(()=>Ur("boot").remove(),700);let d=b=>[b.clientX,b.clientY];t.addEventListener("pointerdown",b=>{b.preventDefault();try{t.setPointerCapture(b.pointerId)}catch{}o.down(b.pointerId,...d(b),b.button,b.pointerType==="mouse")}),t.addEventListener("pointermove",b=>{let _=b.pointerType==="mouse";o.move(b.pointerId,...d(b),_)});let p=b=>o.up(b.pointerId);t.addEventListener("pointerup",p),t.addEventListener("pointercancel",p),addEventListener("contextmenu",b=>b.preventDefault()),t.addEventListener("wheel",b=>{b.preventDefault(),o.wheel(...d(b),b.deltaY)},{passive:!1});for(let b of["touchstart","touchmove","gesturestart","dblclick"])document.addEventListener(b,_=>{_.cancelable&&_.preventDefault()},{passive:!1});addEventListener("keydown",b=>{b.metaKey||b.altKey||(o.key(b.code,!0)||b.ctrlKey&&/^Key[QER]$/.test(b.code)||b.code==="Tab"||b.code==="Space")&&b.preventDefault()}),addEventListener("keyup",b=>o.key(b.code,!1)),addEventListener("blur",()=>{var b,_;return(_=(b=o.match)==null?void 0:b.hud)==null?void 0:_.drop()}),document.addEventListener("visibilitychange",()=>o.away(document.hidden)),s.addEventListener("webglcontextlost",b=>{b.preventDefault(),Cf("The picture was lost. Loading again."),setTimeout(()=>location.reload(),600)}),o.netReady=async()=>{if(!o.net){let{Net:b}=await import("./net-ZXFDHSW7.js");o.net=new b(o,await(await fetch("net-config.json")).json())}};let u=new URLSearchParams(location.search).get("room");/^\d{5}$/.test(u||"")&&(o.menu.go("online"),o.menu.pad=u,o.joinRoom(u),history.replaceState(null,"",location.pathname));let x=new URLSearchParams(location.search);if(x.has("demo")){let[b,_,M]=x.get("demo").split(",").map(Number);o.set.pick={...o.set.pick,me:b||0,foe:_??7,map:M||0},o.play({demo:1})}let m=performance.now(),g=matchMedia("(orientation: portrait)"),v=b=>{var M;requestAnimationFrame(v);let _=Math.max(5e-4,(b-m)/1e3);if(m=b,Rf&&g.matches&&innerHeight>innerWidth*1.05){o.match&&!o.match.online&&((M=o.match.hud)==null||M.drop());return}try{o.frame(_)}catch(w){v.said||(v.said=1,console.error(w))}};requestAnimationFrame(v)}n2().catch(s=>{console.error(s),Cf("Something went wrong while loading. Pull down to try again.")});
