(()=>{var Bn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},zn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Q2=0,Ca=1,tl=2;var Ra=1,Vr=2,an=3,xn=0,Te=1,ln=2,vn=0,$n=1,Ia=2,Pa=3,Da=4,el=5,Dn=100,nl=101,il=102,sl=103,rl=104,ol=200,al=201,ll=202,cl=203,lr=204,cr=205,hl=206,ul=207,dl=208,fl=209,pl=210,ml=211,gl=212,_l=213,xl=214,Hr=0,Gr=1,Wr=2,Kn=3,Xr=4,qr=5,Yr=6,Zr=7,La=0,yl=1,vl=2,Mn=0,Ml=1,Sl=2,bl=3,Jr=4,El=5,Tl=6,wl=7;var Ua=300,oi=301,ai=302,$r=303,Kr=304,As=306,hr=1e3,Pn=1001,ur=1002,Xe=1003,Al=1004;var Cs=1005;var je=1006,jr=1007;var kn=1008;var en=1009,Na=1010,Fa=1011,Fi=1012,Qr=1013,Vn=1014,cn=1015,Oi=1016,to=1017,eo=1018,Bi=1020,Oa=35902,Ba=1021,za=1022,Ye=1023,Ci=1026,zi=1027,ka=1028,no=1029,Va=1030,io=1031;var so=1033,Rs=33776,Is=33777,Ps=33778,Ds=33779,ro=35840,oo=35841,ao=35842,lo=35843,co=36196,ho=37492,uo=37496,fo=37808,po=37809,mo=37810,go=37811,_o=37812,xo=37813,yo=37814,vo=37815,Mo=37816,So=37817,bo=37818,Eo=37819,To=37820,wo=37821,Ls=36492,Ao=36494,Co=36495,Ha=36283,Ro=36284,Io=36285,Po=36286;var ns=2300,dr=2301,ar=2302,xa=2400,ya=2401,va=2402;var Cl=3200,Rl=3201;var Ga=0,Il=1,Sn="",Ee="srgb",jn="srgb-linear",is="linear",Jt="srgb";var Jn=7680;var Ma=519,Pl=512,Dl=513,Ll=514,Wa=515,Ul=516,Nl=517,Fl=518,Ol=519,Sa=35044;var Xa="300 es",Ke=2e3,ss=2001;var rn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],w2=1234567,ji=Math.PI/180,Ri=180/Math.PI;function ki(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ye[i&255]+ye[i>>8&255]+ye[i>>16&255]+ye[i>>24&255]+"-"+ye[t&255]+ye[t>>8&255]+"-"+ye[t>>16&15|64]+ye[t>>24&255]+"-"+ye[e&63|128]+ye[e>>8&255]+"-"+ye[e>>16&255]+ye[e>>24&255]+ye[n&255]+ye[n>>8&255]+ye[n>>16&255]+ye[n>>24&255]).toLowerCase()}function Bt(i,t,e){return Math.max(t,Math.min(e,i))}function qa(i,t){return(i%t+t)%t}function C0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function R0(i,t,e){return i!==t?(e-i)/(t-i):0}function Qi(i,t,e){return(1-e)*i+e*t}function I0(i,t,e,n){return Qi(i,t,1-Math.exp(-e*n))}function P0(i,t=1){return t-Math.abs(qa(i,t*2)-t)}function D0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function L0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function U0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function N0(i,t){return i+Math.random()*(t-i)}function F0(i){return i*(.5-Math.random())}function O0(i){i!==void 0&&(w2=i);let t=w2+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function B0(i){return i*ji}function z0(i){return i*Ri}function k0(i){return(i&i-1)===0&&i!==0}function V0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function H0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function G0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*_,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*_,a*c);break;case"ZYZ":i.set(l*_,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ya={DEG2RAD:ji,RAD2DEG:Ri,generateUUID:ki,clamp:Bt,euclideanModulo:qa,mapLinear:C0,inverseLerp:R0,lerp:Qi,damp:I0,pingpong:P0,smoothstep:D0,smootherstep:L0,randInt:U0,randFloat:N0,randFloatSpread:F0,seededRandom:O0,degToRad:B0,radToDeg:z0,isPowerOfTwo:k0,ceilPowerOfTwo:V0,floorPowerOfTwo:H0,setQuaternionFromProperEuler:G0,normalize:be,denormalize:wi},_t=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Bt(this.x,t.x,e.x),this.y=Bt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Bt(this.x,t,e),this.y=Bt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Bt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],p=r[o+1],_=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=_,t[e+3]=x;return}if(d!==x||l!==f||c!==p||h!==_){let m=1-a,u=l*f+c*p+h*_+d*x,R=u>=0?1:-1,E=1-u*u;if(E>Number.EPSILON){let w=Math.sqrt(E),T=Math.atan2(w,u*R);m=Math.sin(m*T)/w,a=Math.sin(a*T)/w}let M=a*R;if(l=l*m+f*M,c=c*m+p*M,h=h*m+_*M,d=d*m+x*M,m===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],p=r[o+2],_=r[o+3];return t[e]=a*_+h*d+l*p-c*f,t[e+1]=l*_+h*f+c*d-a*p,t[e+2]=c*_+h*p+a*f-l*d,t[e+3]=h*_-a*d-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),f=l(n/2),p=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*p*_,this._y=c*p*d-f*h*_,this._z=c*h*_+f*p*d,this._w=c*h*d-f*p*_;break;case"YXZ":this._x=f*h*d+c*p*_,this._y=c*p*d-f*h*_,this._z=c*h*_-f*p*d,this._w=c*h*d+f*p*_;break;case"ZXY":this._x=f*h*d-c*p*_,this._y=c*p*d+f*h*_,this._z=c*h*_+f*p*d,this._w=c*h*d-f*p*_;break;case"ZYX":this._x=f*h*d-c*p*_,this._y=c*p*d+f*h*_,this._z=c*h*_-f*p*d,this._w=c*h*d+f*p*_;break;case"YZX":this._x=f*h*d+c*p*_,this._y=c*p*d+f*h*_,this._z=c*h*_-f*p*d,this._w=c*h*d-f*p*_;break;case"XZY":this._x=f*h*d-c*p*_,this._y=c*p*d-f*h*_,this._z=c*h*_+f*p*d,this._w=c*h*d+f*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Bt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(A2.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(A2.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Bt(this.x,t.x,e.x),this.y=Bt(this.y,t.y,e.y),this.z=Bt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Bt(this.x,t,e),this.y=Bt(this.y,t,e),this.z=Bt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qo.copy(this).projectOnVector(t),this.sub(qo)}reflect(t){return this.sub(qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Bt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qo=new D,A2=new qe,Ft=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],p=n[5],_=n[8],x=s[0],m=s[3],u=s[6],R=s[1],E=s[4],M=s[7],w=s[2],T=s[5],P=s[8];return r[0]=o*x+a*R+l*w,r[3]=o*m+a*E+l*T,r[6]=o*u+a*M+l*P,r[1]=c*x+h*R+d*w,r[4]=c*m+h*E+d*T,r[7]=c*u+h*M+d*P,r[2]=f*x+p*R+_*w,r[5]=f*m+p*E+_*T,r[8]=f*u+p*M+_*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,p=c*r-o*l,_=e*d+n*f+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Yo.makeScale(t,e)),this}rotate(t){return this.premultiply(Yo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Yo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Yo=new Ft;function Za(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function rs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bl(){let i=rs("canvas");return i.style.display="block",i}var C2={};function Qn(i){i in C2||(C2[i]=!0,console.warn(i))}function zl(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var R2=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),I2=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function W0(){let i={enabled:!0,workingColorSpace:jn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Jt&&(s.r=_n(s.r),s.g=_n(s.g),s.b=_n(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Jt&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Sn?is:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Qn("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Qn("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[jn]:{primaries:t,whitePoint:n,transfer:is,toXYZ:R2,fromXYZ:I2,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ee},outputColorSpaceConfig:{drawingBufferColorSpace:Ee}},[Ee]:{primaries:t,whitePoint:n,transfer:Jt,toXYZ:R2,fromXYZ:I2,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ee}}}),i}var Xt=W0();function _n(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ai(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var pi,fr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{pi===void 0&&(pi=rs("canvas")),pi.width=t.width,pi.height=t.height;let s=pi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=pi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=rs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_n(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_n(e[n]/255)*255):e[n]=_n(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},X0=0,Ii=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=ki(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Zo(s[o].image)):r.push(Zo(s[o]))}else r=Zo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Zo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var q0=0,Jo=new D,Ne=class i extends rn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Pn,s=Pn,r=je,o=kn,a=Ye,l=en,c=i.DEFAULT_ANISOTROPY,h=Sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=ki(),this.name="",this.source=new Ii(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Jo).x}get height(){return this.source.getSize(Jo).y}get depth(){return this.source.getSize(Jo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ua)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hr:t.x=t.x-Math.floor(t.x);break;case Pn:t.x=t.x<0?0:1;break;case ur:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hr:t.y=t.y-Math.floor(t.y);break;case Pn:t.y=t.y<0?0:1;break;case ur:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ne.DEFAULT_IMAGE=null;Ne.DEFAULT_MAPPING=Ua;Ne.DEFAULT_ANISOTROPY=1;var he=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],_=l[9],x=l[2],m=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,M=(p+1)/2,w=(u+1)/2,T=(h+f)/4,P=(d+x)/4,I=(_+m)/4;return E>M&&E>w?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=P/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=I/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=P/r,s=I/r),this.set(n,s,r,e),this}let R=Math.sqrt((m-_)*(m-_)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(R)<.001&&(R=1),this.x=(m-_)/R,this.y=(d-x)/R,this.z=(f-h)/R,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Bt(this.x,t.x,e.x),this.y=Bt(this.y,t.y,e.y),this.z=Bt(this.z,t.z,e.z),this.w=Bt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Bt(this.x,t,e),this.y=Bt(this.y,t,e),this.z=Bt(this.z,t,e),this.w=Bt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Bt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pr=class extends rn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Ne(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ii(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends pr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},os=class extends Ne{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var mr=class extends Ne{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ln=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ze.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ze.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ze.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ze):Ze.fromBufferAttribute(r,o),Ze.applyMatrix4(t.matrixWorld),this.expandByPoint(Ze);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ks.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ks.copy(n.boundingBox)),ks.applyMatrix4(t.matrixWorld),this.union(ks)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ze),Ze.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Yi),Vs.subVectors(this.max,Yi),mi.subVectors(t.a,Yi),gi.subVectors(t.b,Yi),_i.subVectors(t.c,Yi),En.subVectors(gi,mi),Tn.subVectors(_i,gi),Xn.subVectors(mi,_i);let e=[0,-En.z,En.y,0,-Tn.z,Tn.y,0,-Xn.z,Xn.y,En.z,0,-En.x,Tn.z,0,-Tn.x,Xn.z,0,-Xn.x,-En.y,En.x,0,-Tn.y,Tn.x,0,-Xn.y,Xn.x,0];return!$o(e,mi,gi,_i,Vs)||(e=[1,0,0,0,1,0,0,0,1],!$o(e,mi,gi,_i,Vs))?!1:(Hs.crossVectors(En,Tn),e=[Hs.x,Hs.y,Hs.z],$o(e,mi,gi,_i,Vs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ze).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ze).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},dn=[new D,new D,new D,new D,new D,new D,new D,new D],Ze=new D,ks=new Ln,mi=new D,gi=new D,_i=new D,En=new D,Tn=new D,Xn=new D,Yi=new D,Vs=new D,Hs=new D,qn=new D;function $o(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){qn.fromArray(i,r);let a=s.x*Math.abs(qn.x)+s.y*Math.abs(qn.y)+s.z*Math.abs(qn.z),l=t.dot(qn),c=e.dot(qn),h=n.dot(qn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Y0=new Ln,Zi=new D,Ko=new D,ti=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Y0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zi.subVectors(t,this.center);let e=Zi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Zi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ko.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zi.copy(t.center).add(Ko)),this.expandByPoint(Zi.copy(t.center).sub(Ko))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fn=new D,jo=new D,Gs=new D,wn=new D,Qo=new D,Ws=new D,ta=new D,Un=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fn.copy(this.origin).addScaledVector(this.direction,e),fn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){jo.copy(t).add(e).multiplyScalar(.5),Gs.copy(e).sub(t).normalize(),wn.copy(this.origin).sub(jo);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Gs),a=wn.dot(this.direction),l=-wn.dot(Gs),c=wn.lengthSq(),h=Math.abs(1-o*o),d,f,p,_;if(h>0)if(d=o*l-a,f=o*a-l,_=r*h,d>=0)if(f>=-_)if(f<=_){let x=1/h;d*=x,f*=x,p=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;else f<=-_?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=_?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(jo).addScaledVector(Gs,f),p}intersectSphere(t,e){fn.subVectors(t.center,this.origin);let n=fn.dot(this.direction),s=fn.dot(fn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fn)!==null}intersectTriangle(t,e,n,s,r){Qo.subVectors(e,t),Ws.subVectors(n,t),ta.crossVectors(Qo,Ws);let o=this.direction.dot(ta),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;wn.subVectors(this.origin,t);let l=a*this.direction.dot(Ws.crossVectors(wn,Ws));if(l<0)return null;let c=a*this.direction.dot(Qo.cross(wn));if(c<0||l+c>o)return null;let h=-a*wn.dot(ta);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class i{constructor(t,e,n,s,r,o,a,l,c,h,d,f,p,_,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,f,p,_,x,m)}set(t,e,n,s,r,o,a,l,c,h,d,f,p,_,x,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=_,u[11]=x,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/xi.setFromMatrixColumn(t,0).length(),r=1/xi.setFromMatrixColumn(t,1).length(),o=1/xi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*d,_=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+_*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=_+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*d,_=c*h,x=c*d;e[0]=f+x*a,e[4]=_*a-p,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=p*a-_,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*d,_=c*h,x=c*d;e[0]=f-x*a,e[4]=-o*d,e[8]=_+p*a,e[1]=p+_*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*d,_=a*h,x=a*d;e[0]=l*h,e[4]=_*c-p,e[8]=f*c+x,e[1]=l*d,e[5]=x*c+f,e[9]=p*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,_=a*l,x=a*c;e[0]=l*h,e[4]=x-f*d,e[8]=_*d+p,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*d+_,e[10]=f-x*d}else if(t.order==="XZY"){let f=o*l,p=o*c,_=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+x,e[5]=o*h,e[9]=p*d-_,e[2]=_*d-p,e[6]=a*h,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Z0,t,J0)}lookAt(t,e,n){let s=this.elements;return De.subVectors(t,e),De.lengthSq()===0&&(De.z=1),De.normalize(),An.crossVectors(n,De),An.lengthSq()===0&&(Math.abs(n.z)===1?De.x+=1e-4:De.z+=1e-4,De.normalize(),An.crossVectors(n,De)),An.normalize(),Xs.crossVectors(De,An),s[0]=An.x,s[4]=Xs.x,s[8]=De.x,s[1]=An.y,s[5]=Xs.y,s[9]=De.y,s[2]=An.z,s[6]=Xs.z,s[10]=De.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],p=n[13],_=n[2],x=n[6],m=n[10],u=n[14],R=n[3],E=n[7],M=n[11],w=n[15],T=s[0],P=s[4],I=s[8],b=s[12],S=s[1],A=s[5],W=s[9],H=s[13],G=s[2],Z=s[6],q=s[10],it=s[14],X=s[3],at=s[7],ft=s[11],vt=s[15];return r[0]=o*T+a*S+l*G+c*X,r[4]=o*P+a*A+l*Z+c*at,r[8]=o*I+a*W+l*q+c*ft,r[12]=o*b+a*H+l*it+c*vt,r[1]=h*T+d*S+f*G+p*X,r[5]=h*P+d*A+f*Z+p*at,r[9]=h*I+d*W+f*q+p*ft,r[13]=h*b+d*H+f*it+p*vt,r[2]=_*T+x*S+m*G+u*X,r[6]=_*P+x*A+m*Z+u*at,r[10]=_*I+x*W+m*q+u*ft,r[14]=_*b+x*H+m*it+u*vt,r[3]=R*T+E*S+M*G+w*X,r[7]=R*P+E*A+M*Z+w*at,r[11]=R*I+E*W+M*q+w*ft,r[15]=R*b+E*H+M*it+w*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],p=t[14],_=t[3],x=t[7],m=t[11],u=t[15];return _*(+r*l*d-s*c*d-r*a*f+n*c*f+s*a*p-n*l*p)+x*(+e*l*p-e*c*f+r*o*f-s*o*p+s*c*h-r*l*h)+m*(+e*c*d-e*a*p-r*o*d+n*o*p+r*a*h-n*c*h)+u*(-s*a*h-e*l*d+e*a*f+s*o*d-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],p=t[11],_=t[12],x=t[13],m=t[14],u=t[15],R=d*m*c-x*f*c+x*l*p-a*m*p-d*l*u+a*f*u,E=_*f*c-h*m*c-_*l*p+o*m*p+h*l*u-o*f*u,M=h*x*c-_*d*c+_*a*p-o*x*p-h*a*u+o*d*u,w=_*d*l-h*x*l-_*a*f+o*x*f+h*a*m-o*d*m,T=e*R+n*E+s*M+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/T;return t[0]=R*P,t[1]=(x*f*r-d*m*r-x*s*p+n*m*p+d*s*u-n*f*u)*P,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*u+n*l*u)*P,t[3]=(d*l*r-a*f*r-d*s*c+n*f*c+a*s*p-n*l*p)*P,t[4]=E*P,t[5]=(h*m*r-_*f*r+_*s*p-e*m*p-h*s*u+e*f*u)*P,t[6]=(_*l*r-o*m*r-_*s*c+e*m*c+o*s*u-e*l*u)*P,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*p+e*l*p)*P,t[8]=M*P,t[9]=(_*d*r-h*x*r-_*n*p+e*x*p+h*n*u-e*d*u)*P,t[10]=(o*x*r-_*a*r+_*n*c-e*x*c-o*n*u+e*a*u)*P,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*p-e*a*p)*P,t[12]=w*P,t[13]=(h*x*s-_*d*s+_*n*f-e*x*f-h*n*m+e*d*m)*P,t[14]=(_*a*s-o*x*s-_*n*l+e*x*l+o*n*m-e*a*m)*P,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*f+e*a*f)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,p=r*h,_=r*d,x=o*h,m=o*d,u=a*d,R=l*c,E=l*h,M=l*d,w=n.x,T=n.y,P=n.z;return s[0]=(1-(x+u))*w,s[1]=(p+M)*w,s[2]=(_-E)*w,s[3]=0,s[4]=(p-M)*T,s[5]=(1-(f+u))*T,s[6]=(m+R)*T,s[7]=0,s[8]=(_+E)*P,s[9]=(m-R)*P,s[10]=(1-(f+x))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=xi.set(s[0],s[1],s[2]).length(),o=xi.set(s[4],s[5],s[6]).length(),a=xi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Je.copy(this);let c=1/r,h=1/o,d=1/a;return Je.elements[0]*=c,Je.elements[1]*=c,Je.elements[2]*=c,Je.elements[4]*=h,Je.elements[5]*=h,Je.elements[6]*=h,Je.elements[8]*=d,Je.elements[9]*=d,Je.elements[10]*=d,e.setFromRotationMatrix(Je),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ke,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),_,x;if(l)_=r/(o-r),x=o*r/(o-r);else if(a===Ke)_=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ss)_=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ke,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),_,x;if(l)_=1/(o-r),x=o/(o-r);else if(a===Ke)_=-2/(o-r),x=-(o+r)/(o-r);else if(a===ss)_=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},xi=new D,Je=new oe,Z0=new D(0,0,0),J0=new D(1,1,1),An=new D,Xs=new D,De=new D,P2=new oe,D2=new qe,Qe=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Bt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return P2.makeRotationFromQuaternion(t),this.setFromRotationMatrix(P2,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return D2.setFromEuler(this),this.setFromQuaternion(D2,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qe.DEFAULT_ORDER="XYZ";var Pi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$0=0,L2=new D,yi=new qe,pn=new oe,qs=new D,Ji=new D,K0=new D,j0=new qe,U2=new D(1,0,0),N2=new D(0,1,0),F2=new D(0,0,1),O2={type:"added"},Q0={type:"removed"},vi={type:"childadded",child:null},ea={type:"childremoved",child:null},xe=class i extends rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Qe,n=new qe,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Ft}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yi.setFromAxisAngle(t,e),this.quaternion.multiply(yi),this}rotateOnWorldAxis(t,e){return yi.setFromAxisAngle(t,e),this.quaternion.premultiply(yi),this}rotateX(t){return this.rotateOnAxis(U2,t)}rotateY(t){return this.rotateOnAxis(N2,t)}rotateZ(t){return this.rotateOnAxis(F2,t)}translateOnAxis(t,e){return L2.copy(t).applyQuaternion(this.quaternion),this.position.add(L2.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(U2,t)}translateY(t){return this.translateOnAxis(N2,t)}translateZ(t){return this.translateOnAxis(F2,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qs.copy(t):qs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pn.lookAt(Ji,qs,this.up):pn.lookAt(qs,Ji,this.up),this.quaternion.setFromRotationMatrix(pn),s&&(pn.extractRotation(s.matrixWorld),yi.setFromRotationMatrix(pn),this.quaternion.premultiply(yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(O2),vi.child=t,this.dispatchEvent(vi),vi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Q0),ea.child=t,this.dispatchEvent(ea),ea.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(O2),vi.child=t,this.dispatchEvent(vi),vi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,t,K0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,j0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),p=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};xe.DEFAULT_UP=new D(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $e=new D,mn=new D,na=new D,gn=new D,Mi=new D,Si=new D,B2=new D,ia=new D,sa=new D,ra=new D,oa=new he,aa=new he,la=new he,In=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$e.subVectors(t,e),s.cross($e);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$e.subVectors(s,e),mn.subVectors(n,e),na.subVectors(t,e);let o=$e.dot($e),a=$e.dot(mn),l=$e.dot(na),c=mn.dot(mn),h=mn.dot(na),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(c*l-a*h)*f,_=(o*h-a*l)*f;return r.set(1-p-_,_,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gn)===null?!1:gn.x>=0&&gn.y>=0&&gn.x+gn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gn.x),l.addScaledVector(o,gn.y),l.addScaledVector(a,gn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return oa.setScalar(0),aa.setScalar(0),la.setScalar(0),oa.fromBufferAttribute(t,e),aa.fromBufferAttribute(t,n),la.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(oa,r.x),o.addScaledVector(aa,r.y),o.addScaledVector(la,r.z),o}static isFrontFacing(t,e,n,s){return $e.subVectors(n,e),mn.subVectors(t,e),$e.cross(mn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $e.subVectors(this.c,this.b),mn.subVectors(this.a,this.b),$e.cross(mn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Mi.subVectors(s,n),Si.subVectors(r,n),ia.subVectors(t,n);let l=Mi.dot(ia),c=Si.dot(ia);if(l<=0&&c<=0)return e.copy(n);sa.subVectors(t,s);let h=Mi.dot(sa),d=Si.dot(sa);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Mi,o);ra.subVectors(t,r);let p=Mi.dot(ra),_=Si.dot(ra);if(_>=0&&p<=_)return e.copy(r);let x=p*c-l*_;if(x<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(Si,a);let m=h*_-p*d;if(m<=0&&d-h>=0&&p-_>=0)return B2.subVectors(r,s),a=(d-h)/(d-h+(p-_)),e.copy(s).addScaledVector(B2,a);let u=1/(m+x+f);return o=x*u,a=f*u,e.copy(n).addScaledVector(Mi,o).addScaledVector(Si,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function ca(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Xt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Xt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Xt.workingColorSpace){if(t=qa(t,1),e=Bt(e,0,1),n=Bt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ca(o,r,t+1/3),this.g=ca(o,r,t),this.b=ca(o,r,t-1/3)}return Xt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ee){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){let n=kl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_n(t.r),this.g=_n(t.g),this.b=_n(t.b),this}copyLinearToSRGB(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return Xt.workingToColorSpace(ve.copy(this),t),Math.round(Bt(ve.r*255,0,255))*65536+Math.round(Bt(ve.g*255,0,255))*256+Math.round(Bt(ve.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xt.workingColorSpace){Xt.workingToColorSpace(ve.copy(this),e);let n=ve.r,s=ve.g,r=ve.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Xt.workingColorSpace){return Xt.workingToColorSpace(ve.copy(this),e),t.r=ve.r,t.g=ve.g,t.b=ve.b,t}getStyle(t=Ee){Xt.workingToColorSpace(ve.copy(this),t);let e=ve.r,n=ve.g,s=ve.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Cn),this.setHSL(Cn.h+t,Cn.s+e,Cn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Cn),t.getHSL(Ys);let n=Qi(Cn.h,Ys.h,e),s=Qi(Cn.s,Ys.s,e),r=Qi(Cn.l,Ys.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ve=new zt;zt.NAMES=kl;var tc=0,yn=class extends rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tc++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=$n,this.side=xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lr,this.blendDst=cr,this.blendEquation=Dn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Kn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ma,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jn,this.stencilZFail=Jn,this.stencilZPass=Jn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$n&&(n.blending=this.blending),this.side!==xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lr&&(n.blendSrc=this.blendSrc),this.blendDst!==cr&&(n.blendDst=this.blendDst),this.blendEquation!==Dn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Kn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ma&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Jn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Jn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Jn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},as=class extends yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=La,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var fe=new D,Zs=new _t,ec=0,Ue=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ec++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sa,this.updateRanges=[],this.gpuType=cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zs.fromBufferAttribute(this,e),Zs.applyMatrix3(t),this.setXY(e,Zs.x,Zs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix3(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix4(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyNormalMatrix(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.transformDirection(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=wi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wi(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wi(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wi(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),s=be(s,this.array),r=be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sa&&(t.usage=this.usage),t}};var ls=class extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var cs=class extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}},nc=0,He=new oe,ha=new xe,bi=new D,Le=new Ln,$i=new Ln,_e=new D,Fe=class i extends rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nc++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Za(t)?cs:ls)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ft().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return He.makeRotationFromQuaternion(t),this.applyMatrix4(He),this}rotateX(t){return He.makeRotationX(t),this.applyMatrix4(He),this}rotateY(t){return He.makeRotationY(t),this.applyMatrix4(He),this}rotateZ(t){return He.makeRotationZ(t),this.applyMatrix4(He),this}translate(t,e,n){return He.makeTranslation(t,e,n),this.applyMatrix4(He),this}scale(t,e,n){return He.makeScale(t,e,n),this.applyMatrix4(He),this}lookAt(t){return ha.lookAt(t),ha.updateMatrix(),this.applyMatrix4(ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bi).negate(),this.translate(bi.x,bi.y,bi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ce(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Le.setFromBufferAttribute(r),this.morphTargetsRelative?(_e.addVectors(this.boundingBox.min,Le.min),this.boundingBox.expandByPoint(_e),_e.addVectors(this.boundingBox.max,Le.max),this.boundingBox.expandByPoint(_e)):(this.boundingBox.expandByPoint(Le.min),this.boundingBox.expandByPoint(Le.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Le.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];$i.setFromBufferAttribute(a),this.morphTargetsRelative?(_e.addVectors(Le.min,$i.min),Le.expandByPoint(_e),_e.addVectors(Le.max,$i.max),Le.expandByPoint(_e)):(Le.expandByPoint($i.min),Le.expandByPoint($i.max))}Le.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)_e.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(_e));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)_e.fromBufferAttribute(a,c),l&&(bi.fromBufferAttribute(t,c),_e.add(bi)),s=Math.max(s,n.distanceToSquared(_e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ue(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new D,l[I]=new D;let c=new D,h=new D,d=new D,f=new _t,p=new _t,_=new _t,x=new D,m=new D;function u(I,b,S){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,S),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,b),_.fromBufferAttribute(r,S),h.sub(c),d.sub(c),p.sub(f),_.sub(f);let A=1/(p.x*_.y-_.x*p.y);isFinite(A)&&(x.copy(h).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(A),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(A),a[I].add(x),a[b].add(x),a[S].add(x),l[I].add(m),l[b].add(m),l[S].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let I=0,b=R.length;I<b;++I){let S=R[I],A=S.start,W=S.count;for(let H=A,G=A+W;H<G;H+=3)u(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let E=new D,M=new D,w=new D,T=new D;function P(I){w.fromBufferAttribute(s,I),T.copy(w);let b=a[I];E.copy(b),E.sub(w.multiplyScalar(w.dot(b))).normalize(),M.crossVectors(T,b);let A=M.dot(l[I])<0?-1:1;o.setXYZW(I,E.x,E.y,E.z,A)}for(let I=0,b=R.length;I<b;++I){let S=R[I],A=S.start,W=S.count;for(let H=A,G=A+W;H<G;H+=3)P(t.getX(H+0)),P(t.getX(H+1)),P(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let f=0,p=t.count;f<p;f+=3){let _=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_e.fromBufferAttribute(t,e),_e.normalize(),t.setXYZ(e,_e.x,_e.y,_e.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),p=0,_=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let u=0;u<h;u++)f[_++]=c[p++]}return new Ue(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},z2=new oe,Yn=new Un,Js=new ti,k2=new D,$s=new D,Ks=new D,js=new D,ua=new D,Qs=new D,V2=new D,tr=new D,Ce=class extends xe{constructor(t=new Fe,e=new as){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Qs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(ua.fromBufferAttribute(d,t),o?Qs.addScaledVector(ua,h):Qs.addScaledVector(ua.sub(e),h))}e.add(Qs)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(r),Yn.copy(t.ray).recast(t.near),!(Js.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(Js,k2)===null||Yn.origin.distanceToSquared(k2)>(t.far-t.near)**2))&&(z2.copy(r).invert(),Yn.copy(t.ray).applyMatrix4(z2),!(n.boundingBox!==null&&Yn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yn)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,x=f.length;_<x;_++){let m=f[_],u=o[m.materialIndex],R=Math.max(m.start,p.start),E=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=R,w=E;M<w;M+=3){let T=a.getX(M),P=a.getX(M+1),I=a.getX(M+2);s=er(this,u,t,n,c,h,d,T,P,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=_,u=x;m<u;m+=3){let R=a.getX(m),E=a.getX(m+1),M=a.getX(m+2);s=er(this,o,t,n,c,h,d,R,E,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,x=f.length;_<x;_++){let m=f[_],u=o[m.materialIndex],R=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=R,w=E;M<w;M+=3){let T=M,P=M+1,I=M+2;s=er(this,u,t,n,c,h,d,T,P,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=_,u=x;m<u;m+=3){let R=m,E=m+1,M=m+2;s=er(this,o,t,n,c,h,d,R,E,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ic(i,t,e,n,s,r,o,a){let l;if(t.side===Te?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===xn,a),l===null)return null;tr.copy(a),tr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(tr);return c<e.near||c>e.far?null:{distance:c,point:tr.clone(),object:i}}function er(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,$s),i.getVertexPosition(l,Ks),i.getVertexPosition(c,js);let h=ic(i,t,e,n,$s,Ks,js,V2);if(h){let d=new D;In.getBarycoord(V2,$s,Ks,js,d),s&&(h.uv=In.getInterpolatedAttribute(s,a,l,c,d,new _t)),r&&(h.uv1=In.getInterpolatedAttribute(r,a,l,c,d,new _t)),o&&(h.normal=In.getInterpolatedAttribute(o,a,l,c,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};In.getNormal($s,Ks,js,f.normal),h.face=f,h.barycoord=d}return h}var Nn=class i extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,p=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(d,2));function _(x,m,u,R,E,M,w,T,P,I,b){let S=M/P,A=w/I,W=M/2,H=w/2,G=T/2,Z=P+1,q=I+1,it=0,X=0,at=new D;for(let ft=0;ft<q;ft++){let vt=ft*A-H;for(let Nt=0;Nt<Z;Nt++){let te=Nt*S-W;at[x]=te*R,at[m]=vt*E,at[u]=G,c.push(at.x,at.y,at.z),at[x]=0,at[m]=0,at[u]=T>0?1:-1,h.push(at.x,at.y,at.z),d.push(Nt/P),d.push(1-ft/I),it+=1}}for(let ft=0;ft<I;ft++)for(let vt=0;vt<P;vt++){let Nt=f+vt+Z*ft,te=f+vt+Z*(ft+1),Wt=f+(vt+1)+Z*(ft+1),Y=f+(vt+1)+Z*ft;l.push(Nt,te,Y),l.push(te,Wt,Y),X+=6}a.addGroup(p,X,b),p+=X,f+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function li(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Me(i){let t={};for(let e=0;e<i.length;e++){let n=li(i[e]);for(let s in n)t[s]=n[s]}return t}function sc(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ja(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xt.workingColorSpace}var Vl={clone:li,merge:Me},rc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,oc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends yn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rc,this.fragmentShader=oc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=li(t.uniforms),this.uniformsGroups=sc(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},hs=class extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Ke,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Rn=new D,H2=new _t,G2=new _t,Ae=class extends hs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ri*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ji*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ri*2*Math.atan(Math.tan(ji*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Rn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Rn.x,Rn.y).multiplyScalar(-t/Rn.z),Rn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rn.x,Rn.y).multiplyScalar(-t/Rn.z)}getViewSize(t,e){return this.getViewBounds(t,H2,G2),e.subVectors(G2,H2)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ji*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ei=-90,Ti=1,gr=class extends xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ae(Ei,Ti,t,e);s.layers=this.layers,this.add(s);let r=new Ae(Ei,Ti,t,e);r.layers=this.layers,this.add(r);let o=new Ae(Ei,Ti,t,e);o.layers=this.layers,this.add(o);let a=new Ae(Ei,Ti,t,e);a.layers=this.layers,this.add(a);let l=new Ae(Ei,Ti,t,e);l.layers=this.layers,this.add(l);let c=new Ae(Ei,Ti,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ke)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},us=class extends Ne{constructor(t=[],e=oi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_r=class extends on{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new us(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nn(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Te,blending:vn});r.uniforms.tEquirect.value=e;let o=new Ce(s,r),a=e.minFilter;return e.minFilter===kn&&(e.minFilter=je),new gr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},We=class extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},ac={type:"move"},Di=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),u=this._getHandJoint(c,x);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,_=.005;c.inputState.pinching&&f>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ac)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new We;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var ds=class extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qe,this.environmentIntensity=1,this.environmentRotation=new Qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var da=new D,lc=new D,cc=new Ft,Ge=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=da.subVectors(n,e).cross(lc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(da),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||cc.getNormalMatrix(t),s=this.coplanarPoint(da).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zn=new ti,hc=new _t(.5,.5),nr=new D,Li=class{constructor(t=new Ge,e=new Ge,n=new Ge,s=new Ge,r=new Ge,o=new Ge){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ke,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],p=r[7],_=r[8],x=r[9],m=r[10],u=r[11],R=r[12],E=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-o,p-h,u-_,w-R).normalize(),s[1].setComponents(c+o,p+h,u+_,w+R).normalize(),s[2].setComponents(c+a,p+d,u+x,w+E).normalize(),s[3].setComponents(c-a,p-d,u-x,w-E).normalize(),n)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,p-f,u-m,w-M).normalize();else if(s[4].setComponents(c-l,p-f,u-m,w-M).normalize(),e===Ke)s[5].setComponents(c+l,p+f,u+m,w+M).normalize();else if(e===ss)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zn)}intersectsSprite(t){Zn.center.set(0,0,0);let e=hc.distanceTo(t.center);return Zn.radius=.7071067811865476+e,Zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(nr.x=s.normal.x>0?t.max.x:t.min.x,nr.y=s.normal.y>0?t.max.y:t.min.y,nr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(nr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fs=class extends yn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},xr=new D,yr=new D,W2=new oe,Ki=new Un,ir=new ti,fa=new D,X2=new D,vr=class extends xe{constructor(t=new Fe,e=new fs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)xr.fromBufferAttribute(e,s-1),yr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=xr.distanceTo(yr);t.setAttribute("lineDistance",new ce(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(s),ir.radius+=r,t.ray.intersectsSphere(ir)===!1)return;W2.copy(s).invert(),Ki.copy(t.ray).applyMatrix4(W2);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let x=p,m=_-1;x<m;x+=c){let u=h.getX(x),R=h.getX(x+1),E=sr(this,t,Ki,l,u,R,x);E&&e.push(E)}if(this.isLineLoop){let x=h.getX(_-1),m=h.getX(p),u=sr(this,t,Ki,l,x,m,_-1);u&&e.push(u)}}else{let p=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let x=p,m=_-1;x<m;x+=c){let u=sr(this,t,Ki,l,x,x+1,x);u&&e.push(u)}if(this.isLineLoop){let x=sr(this,t,Ki,l,_-1,p,_-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function sr(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(xr.fromBufferAttribute(a,s),yr.fromBufferAttribute(a,r),e.distanceSqToSegment(xr,yr,fa,X2)>n)return;fa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(fa);if(!(c<t.near||c>t.far))return{distance:c,point:X2.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var q2=new D,Y2=new D,Mr=class extends vr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)q2.fromBufferAttribute(e,s),Y2.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+q2.distanceTo(Y2);t.setAttribute("lineDistance",new ce(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ps=class extends Ne{constructor(t,e,n=Vn,s,r,o,a=Xe,l=Xe,c,h=Ci,d=1){if(h!==Ci&&h!==zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ii(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var ei=class i extends Fe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],p=[],_=0,x=[],m=n/2,u=0;R(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ce(d,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(p,2));function R(){let M=new D,w=new D,T=0,P=(e-t)/n;for(let I=0;I<=r;I++){let b=[],S=I/r,A=S*(e-t)+t;for(let W=0;W<=s;W++){let H=W/s,G=H*l+a,Z=Math.sin(G),q=Math.cos(G);w.x=A*Z,w.y=-S*n+m,w.z=A*q,d.push(w.x,w.y,w.z),M.set(Z,P,q).normalize(),f.push(M.x,M.y,M.z),p.push(H,1-S),b.push(_++)}x.push(b)}for(let I=0;I<s;I++)for(let b=0;b<r;b++){let S=x[b][I],A=x[b+1][I],W=x[b+1][I+1],H=x[b][I+1];(t>0||b!==0)&&(h.push(S,A,H),T+=3),(e>0||b!==r-1)&&(h.push(A,W,H),T+=3)}c.addGroup(u,T,0),u+=T}function E(M){let w=_,T=new _t,P=new D,I=0,b=M===!0?t:e,S=M===!0?1:-1;for(let W=1;W<=s;W++)d.push(0,m*S,0),f.push(0,S,0),p.push(.5,.5),_++;let A=_;for(let W=0;W<=s;W++){let G=W/s*l+a,Z=Math.cos(G),q=Math.sin(G);P.x=b*q,P.y=m*S,P.z=b*Z,d.push(P.x,P.y,P.z),f.push(0,S,0),T.x=Z*.5+.5,T.y=q*.5*S+.5,p.push(T.x,T.y),_++}for(let W=0;W<s;W++){let H=w+W,G=A+W;M===!0?h.push(G,G+1,H):h.push(G+1,G,H),I+=3}c.addGroup(u,I,M===!0?1:2),u+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Oe=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new _t:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new oe;for(let p=0;p<=t;p++){let _=p/t;s[p]=this.getTangentAt(_,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(Bt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,_))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Bt(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],p*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ms=class extends Oe{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new _t){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*d+this.aX,c=f*d+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Sr=class extends ms{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $a(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var rr=new D,pa=new $a,ma=new $a,ga=new $a,br=class extends Oe{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(rr.subVectors(s[0],s[1]).add(s[0]),c=rr);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(rr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=rr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),_<1e-4&&(_=x),m<1e-4&&(m=x),pa.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,_,x,m),ma.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,_,x,m),ga.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,_,x,m)}else this.curveType==="catmullrom"&&(pa.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),ma.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),ga.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(pa.calc(l),ma.calc(l),ga.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Z2(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function uc(i,t){let e=1-i;return e*e*t}function dc(i,t){return 2*(1-i)*i*t}function fc(i,t){return i*i*t}function ts(i,t,e,n){return uc(i,t)+dc(i,e)+fc(i,n)}function pc(i,t){let e=1-i;return e*e*e*t}function mc(i,t){let e=1-i;return 3*e*e*i*t}function gc(i,t){return 3*(1-i)*i*i*t}function _c(i,t){return i*i*i*t}function es(i,t,e,n,s){return pc(i,t)+mc(i,e)+gc(i,n)+_c(i,s)}var Er=class extends Oe{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(es(t,s.x,r.x,o.x,a.x),es(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tr=class extends Oe{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(es(t,s.x,r.x,o.x,a.x),es(t,s.y,r.y,o.y,a.y),es(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wr=class extends Oe{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ni=class extends Oe{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ar=class extends Oe{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ts(t,s.x,r.x,o.x),ts(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ii=class extends Oe{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ts(t,s.x,r.x,o.x),ts(t,s.y,r.y,o.y),ts(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cr=class extends Oe{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Z2(a,l.x,c.x,h.x,d.x),Z2(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},ba=Object.freeze({__proto__:null,ArcCurve:Sr,CatmullRomCurve3:br,CubicBezierCurve:Er,CubicBezierCurve3:Tr,EllipseCurve:ms,LineCurve:wr,LineCurve3:ni,QuadraticBezierCurve:Ar,QuadraticBezierCurve3:ii,SplineCurve:Cr}),gs=class extends Oe{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ba[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ba[s.type]().fromJSON(s))}return this}};var _s=class i extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,p=[],_=[],x=[],m=[];for(let u=0;u<h;u++){let R=u*f-o;for(let E=0;E<c;E++){let M=E*d-r;_.push(M,-R,0),x.push(0,0,1),m.push(E/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let R=0;R<a;R++){let E=R+c*u,M=R+c*(u+1),w=R+1+c*(u+1),T=R+1+c*u;p.push(E,M,T),p.push(M,w,T)}this.setIndex(p),this.setAttribute("position",new ce(_,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ui=class i extends Fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new D,f=new D,p=[],_=[],x=[],m=[];for(let u=0;u<=n;u++){let R=[],E=u/n,M=0;u===0&&o===0?M=.5/e:u===n&&l===Math.PI&&(M=-.5/e);for(let w=0;w<=e;w++){let T=w/e;d.x=-t*Math.cos(s+T*r)*Math.sin(o+E*a),d.y=t*Math.cos(o+E*a),d.z=t*Math.sin(s+T*r)*Math.sin(o+E*a),_.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),m.push(T+M,1-E),R.push(c++)}h.push(R)}for(let u=0;u<n;u++)for(let R=0;R<e;R++){let E=h[u][R+1],M=h[u][R],w=h[u+1][R],T=h[u+1][R+1];(u!==0||o>0)&&p.push(E,M,T),(u!==n-1||l<Math.PI)&&p.push(M,w,T)}this.setIndex(p),this.setAttribute("position",new ce(_,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xs=class i extends Fe{constructor(t=new ii(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new _t,h=new D,d=[],f=[],p=[],_=[];x(),this.setIndex(_),this.setAttribute("position",new ce(d,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(p,2));function x(){for(let E=0;E<e;E++)m(E);m(r===!1?e:0),R(),u()}function m(E){h=t.getPointAt(E/e,h);let M=o.normals[E],w=o.binormals[E];for(let T=0;T<=s;T++){let P=T/s*Math.PI*2,I=Math.sin(P),b=-Math.cos(P);l.x=b*M.x+I*w.x,l.y=b*M.y+I*w.y,l.z=b*M.z+I*w.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function u(){for(let E=1;E<=e;E++)for(let M=1;M<=s;M++){let w=(s+1)*(E-1)+(M-1),T=(s+1)*E+(M-1),P=(s+1)*E+M,I=(s+1)*(E-1)+M;_.push(w,T,I),_.push(T,P,I)}}function R(){for(let E=0;E<=e;E++)for(let M=0;M<=s;M++)c.x=E/e,c.y=M/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ba[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ys=class extends yn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Rr=class extends yn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ir=class extends yn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function or(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function xc(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var si=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Pr=class extends si{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xa,endingEnd:xa}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ya:r=t,a=2*e-n;break;case va:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ya:o=t,l=2*n-e;break;case va:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,_=(n-e)/(s-e),x=_*_,m=x*_,u=-f*m+2*f*x-f*_,R=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*_+1,E=(-1-p)*m+(1.5+p)*x+.5*_,M=p*m-p*x;for(let w=0;w!==a;++w)r[w]=u*o[h+w]+R*o[c+w]+E*o[l+w]+M*o[d+w];return r}},Dr=class extends si{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},Lr=class extends si{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Be=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=or(e,this.TimeBufferType),this.values=or(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:or(t.times,Array),values:or(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Lr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Dr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Pr(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ns:e=this.InterpolantFactoryMethodDiscrete;break;case dr:e=this.InterpolantFactoryMethodLinear;break;case ar:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ns;case this.InterpolantFactoryMethodLinear:return dr;case this.InterpolantFactoryMethodSmooth:return ar}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&xc(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ar,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,f=d-n,p=d+n;for(let _=0;_!==n;++_){let x=e[d+_];if(x!==e[f+_]||x!==e[p+_]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Be.prototype.ValueTypeName="";Be.prototype.TimeBufferType=Float32Array;Be.prototype.ValueBufferType=Float32Array;Be.prototype.DefaultInterpolation=dr;var Fn=class extends Be{constructor(t,e,n){super(t,e,n)}};Fn.prototype.ValueTypeName="bool";Fn.prototype.ValueBufferType=Array;Fn.prototype.DefaultInterpolation=ns;Fn.prototype.InterpolantFactoryMethodLinear=void 0;Fn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ur=class extends Be{constructor(t,e,n,s){super(t,e,n,s)}};Ur.prototype.ValueTypeName="color";var Nr=class extends Be{constructor(t,e,n,s){super(t,e,n,s)}};Nr.prototype.ValueTypeName="number";var Fr=class extends si{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)qe.slerpFlat(r,0,o,c-a,o,c,l);return r}},vs=class extends Be{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Fr(this.times,this.values,this.getValueSize(),t)}};vs.prototype.ValueTypeName="quaternion";vs.prototype.InterpolantFactoryMethodSmooth=void 0;var On=class extends Be{constructor(t,e,n){super(t,e,n)}};On.prototype.ValueTypeName="string";On.prototype.ValueBufferType=Array;On.prototype.DefaultInterpolation=ns;On.prototype.InterpolantFactoryMethodLinear=void 0;On.prototype.InterpolantFactoryMethodSmooth=void 0;var Or=class extends Be{constructor(t,e,n,s){super(t,e,n,s)}};Or.prototype.ValueTypeName="vector";var Br=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],_=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Hl=new Br,zr=class{constructor(t){this.manager=t!==void 0?t:Hl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};zr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ms=class extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ss=class extends Ms{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},_a=new oe,J2=new D,$2=new D,Ea=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=en,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Li,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;J2.setFromMatrixPosition(t.matrixWorld),e.position.copy(J2),$2.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($2),e.updateMatrixWorld(),_a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_a,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_a)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ri=class extends hs{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ta=class extends Ea{constructor(){super(new ri(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bs=class extends Ms{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new Ta}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var kr=class extends Ae{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Ka="\\[\\]\\.:\\/",yc=new RegExp("["+Ka+"]","g"),ja="[^"+Ka+"]",vc="[^"+Ka.replace("\\.","")+"]",Mc=/((?:WC+[\/:])*)/.source.replace("WC",ja),Sc=/(WCOD+)?/.source.replace("WCOD",vc),bc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ja),Ec=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ja),Tc=new RegExp("^"+Mc+Sc+bc+Ec+"$"),wc=["material","materials","bones","map"],wa=class{constructor(t,e,n){let s=n||ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yc,"")}static parseTrackName(t){let e=Tc.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wc.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ie.Composite=wa;ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ie.prototype.GetterByBindingType=[ie.prototype._getValue_direct,ie.prototype._getValue_array,ie.prototype._getValue_arrayElement,ie.prototype._getValue_toArray];ie.prototype.SetterByBindingTypeAndVersioning=[[ie.prototype._setValue_direct,ie.prototype._setValue_direct_setNeedsUpdate,ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_array,ie.prototype._setValue_array_setNeedsUpdate,ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_arrayElement,ie.prototype._setValue_arrayElement_setNeedsUpdate,ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_fromArray,ie.prototype._setValue_fromArray_setNeedsUpdate,ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var b7=new Float32Array(1);var K2=new oe,Es=class{constructor(t,e,n=0,s=1/0){this.ray=new Un(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Pi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return K2.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(K2),this}intersectObject(t,e=!0,n=[]){return Aa(t,this,n,e),n.sort(j2),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Aa(t[s],this,n,e);return n.sort(j2),n}};function j2(i,t){return i.distance-t.distance}function Aa(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Aa(r[o],t,e,!0)}}var Ni=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Bt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Bt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ts=class extends Mr{constructor(t=10,e=10,n=4473924,s=8947848){n=new zt(n),s=new zt(s);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let f=0,p=0,_=-a;f<=e;f++,_+=o){l.push(-a,0,_,a,0,_),l.push(_,0,-a,_,0,a);let x=f===r?n:s;x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3}let h=new Fe;h.setAttribute("position",new ce(l,3)),h.setAttribute("color",new ce(c,3));let d=new fs({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var ws=class extends rn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Qa(i,t,e,n){let s=Ac(n);switch(e){case Ba:return i*t;case ka:return i*t/s.components*s.byteLength;case no:return i*t/s.components*s.byteLength;case Va:return i*t*2/s.components*s.byteLength;case io:return i*t*2/s.components*s.byteLength;case za:return i*t*3/s.components*s.byteLength;case Ye:return i*t*4/s.components*s.byteLength;case so:return i*t*4/s.components*s.byteLength;case Rs:case Is:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ps:case Ds:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oo:case lo:return Math.max(i,16)*Math.max(t,8)/4;case ro:case ao:return Math.max(i,8)*Math.max(t,8)/2;case co:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case po:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case mo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case go:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case xo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case yo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case vo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case To:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ls:case Ao:case Co:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ha:case Ro:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Io:case Po:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ac(i){switch(i){case en:case Na:return{byteLength:1,components:1};case Fi:case Fa:case Oi:return{byteLength:2,components:1};case to:case eo:return{byteLength:2,components:4};case Vn:case Qr:case cn:return{byteLength:4,components:1};case Oa:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"179"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="179");function d0(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Rc(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,_)=>p.start-_.start);let f=0;for(let p=1;p<d.length;p++){let _=d[f],x=d[p];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,d[f]=x)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){let x=d[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ic=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pc=`#ifdef USE_ALPHAHASH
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
#endif`,Dc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fc=`#ifdef USE_AOMAP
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
#endif`,Oc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bc=`#ifdef USE_BATCHING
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
#endif`,zc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gc=`#ifdef USE_IRIDESCENCE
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
#endif`,Wc=`#ifdef USE_BUMPMAP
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
#endif`,Xc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$c=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jc=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qc=`#define PI 3.141592653589793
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
} // validated`,t1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,e1=`vec3 transformedNormal = objectNormal;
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
#endif`,n1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,s1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o1="gl_FragColor = linearToOutputTexel( gl_FragColor );",a1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,l1=`#ifdef USE_ENVMAP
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
#endif`,c1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,h1=`#ifdef USE_ENVMAP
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
#endif`,u1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d1=`#ifdef USE_ENVMAP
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
#endif`,f1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_1=`#ifdef USE_GRADIENTMAP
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
}`,x1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,y1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,M1=`uniform bool receiveShadow;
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
#endif`,S1=`#ifdef USE_ENVMAP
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
#endif`,b1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,w1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A1=`PhysicalMaterial material;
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
#endif`,C1=`struct PhysicalMaterial {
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
}`,R1=`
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
#endif`,I1=`#if defined( RE_IndirectDiffuse )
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
#endif`,P1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,F1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,z1=`#if defined( USE_POINTS_UV )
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
#endif`,k1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,W1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X1=`#ifdef USE_MORPHTARGETS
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
#endif`,q1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Z1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,J1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,j1=`#ifdef USE_NORMALMAP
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
#endif`,Q1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t4=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e4=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n4=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i4=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s4=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r4=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o4=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a4=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l4=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c4=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h4=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u4=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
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
#endif`,d4=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f4=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p4=`float getShadowMask() {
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
}`,m4=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g4=`#ifdef USE_SKINNING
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
#endif`,_4=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x4=`#ifdef USE_SKINNING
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
#endif`,y4=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v4=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M4=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S4=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b4=`#ifdef USE_TRANSMISSION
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
#endif`,E4=`#ifdef USE_TRANSMISSION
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
#endif`,T4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C4=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R4=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I4=`uniform sampler2D t2D;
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
}`,P4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D4=`#ifdef ENVMAP_TYPE_CUBE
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
}`,L4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U4=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N4=`#include <common>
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
}`,F4=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSEDEPTHBUF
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
}`,O4=`#define DISTANCE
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
}`,B4=`#define DISTANCE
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
}`,z4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V4=`uniform float scale;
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
}`,H4=`uniform vec3 diffuse;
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
}`,G4=`#include <common>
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
}`,W4=`uniform vec3 diffuse;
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
}`,X4=`#define LAMBERT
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
}`,q4=`#define LAMBERT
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
}`,Y4=`#define MATCAP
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
}`,Z4=`#define MATCAP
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
}`,J4=`#define NORMAL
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
}`,$4=`#define NORMAL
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
}`,K4=`#define PHONG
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
}`,j4=`#define PHONG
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
}`,Q4=`#define STANDARD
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
}`,th=`#define STANDARD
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
}`,eh=`#define TOON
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
}`,nh=`#define TOON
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
}`,ih=`uniform float size;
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
}`,sh=`uniform vec3 diffuse;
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
}`,rh=`#include <common>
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
}`,oh=`uniform vec3 color;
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
}`,ah=`uniform float rotation;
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
}`,lh=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:Ic,alphahash_pars_fragment:Pc,alphamap_fragment:Dc,alphamap_pars_fragment:Lc,alphatest_fragment:Uc,alphatest_pars_fragment:Nc,aomap_fragment:Fc,aomap_pars_fragment:Oc,batching_pars_vertex:Bc,batching_vertex:zc,begin_vertex:kc,beginnormal_vertex:Vc,bsdfs:Hc,iridescence_fragment:Gc,bumpmap_pars_fragment:Wc,clipping_planes_fragment:Xc,clipping_planes_pars_fragment:qc,clipping_planes_pars_vertex:Yc,clipping_planes_vertex:Zc,color_fragment:Jc,color_pars_fragment:$c,color_pars_vertex:Kc,color_vertex:jc,common:Qc,cube_uv_reflection_fragment:t1,defaultnormal_vertex:e1,displacementmap_pars_vertex:n1,displacementmap_vertex:i1,emissivemap_fragment:s1,emissivemap_pars_fragment:r1,colorspace_fragment:o1,colorspace_pars_fragment:a1,envmap_fragment:l1,envmap_common_pars_fragment:c1,envmap_pars_fragment:h1,envmap_pars_vertex:u1,envmap_physical_pars_fragment:S1,envmap_vertex:d1,fog_vertex:f1,fog_pars_vertex:p1,fog_fragment:m1,fog_pars_fragment:g1,gradientmap_pars_fragment:_1,lightmap_pars_fragment:x1,lights_lambert_fragment:y1,lights_lambert_pars_fragment:v1,lights_pars_begin:M1,lights_toon_fragment:b1,lights_toon_pars_fragment:E1,lights_phong_fragment:T1,lights_phong_pars_fragment:w1,lights_physical_fragment:A1,lights_physical_pars_fragment:C1,lights_fragment_begin:R1,lights_fragment_maps:I1,lights_fragment_end:P1,logdepthbuf_fragment:D1,logdepthbuf_pars_fragment:L1,logdepthbuf_pars_vertex:U1,logdepthbuf_vertex:N1,map_fragment:F1,map_pars_fragment:O1,map_particle_fragment:B1,map_particle_pars_fragment:z1,metalnessmap_fragment:k1,metalnessmap_pars_fragment:V1,morphinstance_vertex:H1,morphcolor_vertex:G1,morphnormal_vertex:W1,morphtarget_pars_vertex:X1,morphtarget_vertex:q1,normal_fragment_begin:Y1,normal_fragment_maps:Z1,normal_pars_fragment:J1,normal_pars_vertex:$1,normal_vertex:K1,normalmap_pars_fragment:j1,clearcoat_normal_fragment_begin:Q1,clearcoat_normal_fragment_maps:t4,clearcoat_pars_fragment:e4,iridescence_pars_fragment:n4,opaque_fragment:i4,packing:s4,premultiplied_alpha_fragment:r4,project_vertex:o4,dithering_fragment:a4,dithering_pars_fragment:l4,roughnessmap_fragment:c4,roughnessmap_pars_fragment:h4,shadowmap_pars_fragment:u4,shadowmap_pars_vertex:d4,shadowmap_vertex:f4,shadowmask_pars_fragment:p4,skinbase_vertex:m4,skinning_pars_vertex:g4,skinning_vertex:_4,skinnormal_vertex:x4,specularmap_fragment:y4,specularmap_pars_fragment:v4,tonemapping_fragment:M4,tonemapping_pars_fragment:S4,transmission_fragment:b4,transmission_pars_fragment:E4,uv_pars_fragment:T4,uv_pars_vertex:w4,uv_vertex:A4,worldpos_vertex:C4,background_vert:R4,background_frag:I4,backgroundCube_vert:P4,backgroundCube_frag:D4,cube_vert:L4,cube_frag:U4,depth_vert:N4,depth_frag:F4,distanceRGBA_vert:O4,distanceRGBA_frag:B4,equirect_vert:z4,equirect_frag:k4,linedashed_vert:V4,linedashed_frag:H4,meshbasic_vert:G4,meshbasic_frag:W4,meshlambert_vert:X4,meshlambert_frag:q4,meshmatcap_vert:Y4,meshmatcap_frag:Z4,meshnormal_vert:J4,meshnormal_frag:$4,meshphong_vert:K4,meshphong_frag:j4,meshphysical_vert:Q4,meshphysical_frag:th,meshtoon_vert:eh,meshtoon_frag:nh,points_vert:ih,points_frag:sh,shadow_vert:rh,shadow_frag:oh,sprite_vert:ah,sprite_frag:lh},ct={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},hn={basic:{uniforms:Me([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:Me([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new zt(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:Me([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:Me([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:Me([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new zt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:Me([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:Me([ct.points,ct.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:Me([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:Me([ct.common,ct.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:Me([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:Me([ct.sprite,ct.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:Me([ct.common,ct.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:Me([ct.lights,ct.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};hn.physical={uniforms:Me([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var Do={r:0,b:0,g:0},ci=new Qe,ch=new oe;function hh(i,t,e,n,s,r,o){let a=new zt(0),l=r===!0?0:1,c,h,d=null,f=0,p=null;function _(E){let M=E.isScene===!0?E.background:null;return M&&M.isTexture&&(M=(E.backgroundBlurriness>0?e:t).get(M)),M}function x(E){let M=!1,w=_(E);w===null?u(a,l):w&&w.isColor&&(u(w,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,M){let w=_(M);w&&(w.isCubeTexture||w.mapping===As)?(h===void 0&&(h=new Ce(new Nn(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:li(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:Te,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ci.copy(M.backgroundRotation),ci.x*=-1,ci.y*=-1,ci.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ch.makeRotationFromEuler(ci)),h.material.toneMapped=Xt.getTransfer(w.colorSpace)!==Jt,(d!==w||f!==w.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=w,f=w.version,p=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Ce(new _s(2,2),new tn({name:"BackgroundMaterial",uniforms:li(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Xt.getTransfer(w.colorSpace)!==Jt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(d!==w||f!==w.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=w,f=w.version,p=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function u(E,M){E.getRGB(Do,Ja(i)),n.buffers.color.setClear(Do.r,Do.g,Do.b,M,o)}function R(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),l=M,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,u(a,l)},render:x,addToRenderList:m,dispose:R}}function uh(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(S,A,W,H,G){let Z=!1,q=d(H,W,A);r!==q&&(r=q,c(r.object)),Z=p(S,H,W,G),Z&&_(S,H,W,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,M(S,A,W,H),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function d(S,A,W){let H=W.wireframe===!0,G=n[S.id];G===void 0&&(G={},n[S.id]=G);let Z=G[A.id];Z===void 0&&(Z={},G[A.id]=Z);let q=Z[H];return q===void 0&&(q=f(l()),Z[H]=q),q}function f(S){let A=[],W=[],H=[];for(let G=0;G<e;G++)A[G]=0,W[G]=0,H[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:W,attributeDivisors:H,object:S,attributes:{},index:null}}function p(S,A,W,H){let G=r.attributes,Z=A.attributes,q=0,it=W.getAttributes();for(let X in it)if(it[X].location>=0){let ft=G[X],vt=Z[X];if(vt===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(vt=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(vt=S.instanceColor)),ft===void 0||ft.attribute!==vt||vt&&ft.data!==vt.data)return!0;q++}return r.attributesNum!==q||r.index!==H}function _(S,A,W,H){let G={},Z=A.attributes,q=0,it=W.getAttributes();for(let X in it)if(it[X].location>=0){let ft=Z[X];ft===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(ft=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(ft=S.instanceColor));let vt={};vt.attribute=ft,ft&&ft.data&&(vt.data=ft.data),G[X]=vt,q++}r.attributes=G,r.attributesNum=q,r.index=H}function x(){let S=r.newAttributes;for(let A=0,W=S.length;A<W;A++)S[A]=0}function m(S){u(S,0)}function u(S,A){let W=r.newAttributes,H=r.enabledAttributes,G=r.attributeDivisors;W[S]=1,H[S]===0&&(i.enableVertexAttribArray(S),H[S]=1),G[S]!==A&&(i.vertexAttribDivisor(S,A),G[S]=A)}function R(){let S=r.newAttributes,A=r.enabledAttributes;for(let W=0,H=A.length;W<H;W++)A[W]!==S[W]&&(i.disableVertexAttribArray(W),A[W]=0)}function E(S,A,W,H,G,Z,q){q===!0?i.vertexAttribIPointer(S,A,W,G,Z):i.vertexAttribPointer(S,A,W,H,G,Z)}function M(S,A,W,H){x();let G=H.attributes,Z=W.getAttributes(),q=A.defaultAttributeValues;for(let it in Z){let X=Z[it];if(X.location>=0){let at=G[it];if(at===void 0&&(it==="instanceMatrix"&&S.instanceMatrix&&(at=S.instanceMatrix),it==="instanceColor"&&S.instanceColor&&(at=S.instanceColor)),at!==void 0){let ft=at.normalized,vt=at.itemSize,Nt=t.get(at);if(Nt===void 0)continue;let te=Nt.buffer,Wt=Nt.type,Y=Nt.bytesPerElement,lt=Wt===i.INT||Wt===i.UNSIGNED_INT||at.gpuType===Qr;if(at.isInterleavedBufferAttribute){let $=at.data,Tt=$.stride,At=at.offset;if($.isInstancedInterleavedBuffer){for(let Dt=0;Dt<X.locationSize;Dt++)u(X.location+Dt,$.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Dt=0;Dt<X.locationSize;Dt++)m(X.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Dt=0;Dt<X.locationSize;Dt++)E(X.location+Dt,vt/X.locationSize,Wt,ft,Tt*Y,(At+vt/X.locationSize*Dt)*Y,lt)}else{if(at.isInstancedBufferAttribute){for(let $=0;$<X.locationSize;$++)u(X.location+$,at.meshPerAttribute);S.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let $=0;$<X.locationSize;$++)m(X.location+$);i.bindBuffer(i.ARRAY_BUFFER,te);for(let $=0;$<X.locationSize;$++)E(X.location+$,vt/X.locationSize,Wt,ft,vt*Y,vt/X.locationSize*$*Y,lt)}}else if(q!==void 0){let ft=q[it];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(X.location,ft);break;case 3:i.vertexAttrib3fv(X.location,ft);break;case 4:i.vertexAttrib4fv(X.location,ft);break;default:i.vertexAttrib1fv(X.location,ft)}}}}R()}function w(){I();for(let S in n){let A=n[S];for(let W in A){let H=A[W];for(let G in H)h(H[G].object),delete H[G];delete A[W]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;let A=n[S.id];for(let W in A){let H=A[W];for(let G in H)h(H[G].object),delete H[G];delete A[W]}delete n[S.id]}function P(S){for(let A in n){let W=n[A];if(W[S.id]===void 0)continue;let H=W[S.id];for(let G in H)h(H[G].object),delete H[G];delete W[S.id]}}function I(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:m,disableUnusedAttributes:R}}function dh(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let _=0;_<d;_++)p+=h[_];e.update(p,n,1)}function l(c,h,d,f){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)o(c[_],h[_],f[_]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let _=0;for(let x=0;x<d;x++)_+=h[x]*f[x];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function fh(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Ye&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let I=P===Oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==en&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==cn&&!I)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=_>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:R,maxVaryings:E,maxFragmentUniforms:M,vertexTextures:w,maxSamples:T}}function ph(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ge,a=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,p){let _=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let R=r?0:n,E=R*4,M=u.clippingState||null;l.value=M,M=h(_,f,E,p);for(let w=0;w!==E;++w)M[w]=e[w];u.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=R}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,p,_){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,_!==!0||m===null){let u=p+x*4,R=f.matrixWorldInverse;a.getNormalMatrix(R),(m===null||m.length<u)&&(m=new Float32Array(u));for(let E=0,M=p;E!==x;++E,M+=4)o.copy(d[E]).applyMatrix4(R,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function mh(i){let t=new WeakMap;function e(o,a){return a===$r?o.mapping=oi:a===Kr&&(o.mapping=ai),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===$r||a===Kr)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new _r(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Hi=4,Gl=[.125,.215,.35,.446,.526,.582],di=20,t2=new ri,Wl=new zt,e2=null,n2=0,i2=0,s2=!1,ui=(1+Math.sqrt(5))/2,Vi=1/ui,Xl=[new D(-ui,Vi,0),new D(ui,Vi,0),new D(-Vi,0,ui),new D(Vi,0,ui),new D(0,ui,-Vi),new D(0,ui,Vi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],gh=new D,No=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=gh}=r;e2=this._renderer.getRenderTarget(),n2=this._renderer.getActiveCubeFace(),i2=this._renderer.getActiveMipmapLevel(),s2=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(e2,n2,i2),this._renderer.xr.enabled=s2,t.scissorTest=!1,Lo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===oi||t.mapping===ai?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),e2=this._renderer.getRenderTarget(),n2=this._renderer.getActiveCubeFace(),i2=this._renderer.getActiveMipmapLevel(),s2=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:je,minFilter:je,generateMipmaps:!1,type:Oi,format:Ye,colorSpace:jn,depthBuffer:!1},s=ql(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ql(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_h(r)),this._blurMaterial=xh(r,t,e)}return s}_compileMaterial(t){let e=new Ce(this._lodPlanes[0],t);this._renderer.compile(e,t2)}_sceneToCubeUV(t,e,n,s,r){let l=new Ae(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(Wl),d.toneMapping=Mn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let x=new as({name:"PMREM.Background",side:Te,depthWrite:!1,depthTest:!1}),m=new Ce(new Nn,x),u=!1,R=t.background;R?R.isColor&&(x.color.copy(R),t.background=null,u=!0):(x.color.copy(Wl),u=!0);for(let E=0;E<6;E++){let M=E%3;M===0?(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[E],r.y,r.z)):M===1?(l.up.set(0,0,c[E]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[E],r.z)):(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[E]));let w=this._cubeSize;Lo(s,M*w,E>2?w:0,w,w),d.setRenderTarget(s),u&&d.render(m,l),d.render(t,l)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=f,t.background=R}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===oi||t.mapping===ai;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yl());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Lo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,t2)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Xl[(s-r-1)%Xl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Ce(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*di-1),x=r/_,m=isFinite(r)?1+Math.floor(h*x):di;m>di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${di}`);let u=[],R=0;for(let P=0;P<di;++P){let I=P/x,b=Math.exp(-I*I/2);u.push(b),P===0?R+=b:P<m&&(R+=2*b)}for(let P=0;P<u.length;P++)u[P]=u[P]/R;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:E}=this;f.dTheta.value=_,f.mipInt.value=E-n;let M=this._sizeLods[s],w=3*M*(s>E-Hi?s-E+Hi:0),T=4*(this._cubeSize-M);Lo(e,w,T,3*M,2*M),l.setRenderTarget(e),l.render(d,t2)}};function _h(i){let t=[],e=[],n=[],s=i,r=i-Hi+1+Gl.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Hi?l=Gl[o-i+Hi-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,_=6,x=3,m=2,u=1,R=new Float32Array(x*_*p),E=new Float32Array(m*_*p),M=new Float32Array(u*_*p);for(let T=0;T<p;T++){let P=T%3*2/3-1,I=T>2?0:-1,b=[P,I,0,P+2/3,I,0,P+2/3,I+1,0,P,I,0,P+2/3,I+1,0,P,I+1,0];R.set(b,x*_*T),E.set(f,m*_*T);let S=[T,T,T,T,T,T];M.set(S,u*_*T)}let w=new Fe;w.setAttribute("position",new Ue(R,x)),w.setAttribute("uv",new Ue(E,m)),w.setAttribute("faceIndex",new Ue(M,u)),t.push(w),s>Hi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ql(i,t,e){let n=new on(i,t,e);return n.texture.mapping=As,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function xh(i,t,e){let n=new Float32Array(di),s=new D(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:p2(),fragmentShader:`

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
		`,blending:vn,depthTest:!1,depthWrite:!1})}function Yl(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:p2(),fragmentShader:`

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
		`,blending:vn,depthTest:!1,depthWrite:!1})}function Zl(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:p2(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vn,depthTest:!1,depthWrite:!1})}function p2(){return`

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
	`}function yh(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===$r||l===Kr,h=l===oi||l===ai;if(c||h){let d=t.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new No(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new No(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function vh(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Mh(i,t,e,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let _ in f.attributes)t.remove(f.attributes[_]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(d){let f=d.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER)}function c(d){let f=[],p=d.index,_=d.attributes.position,x=0;if(p!==null){let R=p.array;x=p.version;for(let E=0,M=R.length;E<M;E+=3){let w=R[E+0],T=R[E+1],P=R[E+2];f.push(w,T,T,P,P,w)}}else if(_!==void 0){let R=_.array;x=_.version;for(let E=0,M=R.length/3-1;E<M;E+=3){let w=E+0,T=E+1,P=E+2;f.push(w,T,T,P,P,w)}}else return;let m=new(Za(f)?cs:ls)(f,1);m.version=x;let u=r.get(d);u&&t.remove(u),r.set(d,m)}function h(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Sh(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function c(f,p,_){_!==0&&(i.drawElementsInstanced(n,p,r,f*o,_),e.update(p,n,_))}function h(f,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,_);let m=0;for(let u=0;u<_;u++)m+=p[u];e.update(m,n,1)}function d(f,p,_,x){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)c(f[u]/o,p[u],x[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,x,0,_);let u=0;for(let R=0;R<_;R++)u+=p[R]*x[R];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function bh(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Eh(i,t,e){let n=new WeakMap,s=new he;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let b=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],R=a.morphAttributes.color||[],E=0;p===!0&&(E=1),_===!0&&(E=2),x===!0&&(E=3);let M=a.attributes.position.count*E,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*w*4*d),P=new os(T,M,w,d);P.type=cn,P.needsUpdate=!0;let I=E*4;for(let S=0;S<d;S++){let A=m[S],W=u[S],H=R[S],G=M*w*4*S;for(let Z=0;Z<A.count;Z++){let q=Z*I;p===!0&&(s.fromBufferAttribute(A,Z),T[G+q+0]=s.x,T[G+q+1]=s.y,T[G+q+2]=s.z,T[G+q+3]=0),_===!0&&(s.fromBufferAttribute(W,Z),T[G+q+4]=s.x,T[G+q+5]=s.y,T[G+q+6]=s.z,T[G+q+7]=0),x===!0&&(s.fromBufferAttribute(H,Z),T[G+q+8]=s.x,T[G+q+9]=s.y,T[G+q+10]=s.z,T[G+q+11]=H.itemSize===4?s.w:1)}}f={count:d,texture:P,size:new _t(M,w)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let _=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Th(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var f0=new Ne,Jl=new ps(1,1),p0=new os,m0=new mr,g0=new us,$l=[],Kl=[],jl=new Float32Array(16),Ql=new Float32Array(9),t0=new Float32Array(4);function Wi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=$l[s];if(r===void 0&&(r=new Float32Array(s),$l[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function me(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Bo(i,t){let e=Kl[t];e===void 0&&(e=new Int32Array(t),Kl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function wh(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ah(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2fv(this.addr,t),me(e,t)}}function Ch(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pe(e,t))return;i.uniform3fv(this.addr,t),me(e,t)}}function Rh(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4fv(this.addr,t),me(e,t)}}function Ih(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;t0.set(n),i.uniformMatrix2fv(this.addr,!1,t0),me(e,n)}}function Ph(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;Ql.set(n),i.uniformMatrix3fv(this.addr,!1,Ql),me(e,n)}}function Dh(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;jl.set(n),i.uniformMatrix4fv(this.addr,!1,jl),me(e,n)}}function Lh(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Uh(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2iv(this.addr,t),me(e,t)}}function Nh(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3iv(this.addr,t),me(e,t)}}function Fh(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4iv(this.addr,t),me(e,t)}}function Oh(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Bh(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2uiv(this.addr,t),me(e,t)}}function zh(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3uiv(this.addr,t),me(e,t)}}function kh(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4uiv(this.addr,t),me(e,t)}}function Vh(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Jl.compareFunction=Wa,r=Jl):r=f0,e.setTexture2D(t||r,s)}function Hh(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||m0,s)}function Gh(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||g0,s)}function Wh(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||p0,s)}function Xh(i){switch(i){case 5126:return wh;case 35664:return Ah;case 35665:return Ch;case 35666:return Rh;case 35674:return Ih;case 35675:return Ph;case 35676:return Dh;case 5124:case 35670:return Lh;case 35667:case 35671:return Uh;case 35668:case 35672:return Nh;case 35669:case 35673:return Fh;case 5125:return Oh;case 36294:return Bh;case 36295:return zh;case 36296:return kh;case 35678:case 36198:case 36298:case 36306:case 35682:return Vh;case 35679:case 36299:case 36307:return Hh;case 35680:case 36300:case 36308:case 36293:return Gh;case 36289:case 36303:case 36311:case 36292:return Wh}}function qh(i,t){i.uniform1fv(this.addr,t)}function Yh(i,t){let e=Wi(t,this.size,2);i.uniform2fv(this.addr,e)}function Zh(i,t){let e=Wi(t,this.size,3);i.uniform3fv(this.addr,e)}function Jh(i,t){let e=Wi(t,this.size,4);i.uniform4fv(this.addr,e)}function $h(i,t){let e=Wi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Kh(i,t){let e=Wi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function jh(i,t){let e=Wi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Qh(i,t){i.uniform1iv(this.addr,t)}function t3(i,t){i.uniform2iv(this.addr,t)}function e3(i,t){i.uniform3iv(this.addr,t)}function n3(i,t){i.uniform4iv(this.addr,t)}function i3(i,t){i.uniform1uiv(this.addr,t)}function s3(i,t){i.uniform2uiv(this.addr,t)}function r3(i,t){i.uniform3uiv(this.addr,t)}function o3(i,t){i.uniform4uiv(this.addr,t)}function a3(i,t,e){let n=this.cache,s=t.length,r=Bo(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||f0,r[o])}function l3(i,t,e){let n=this.cache,s=t.length,r=Bo(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||m0,r[o])}function c3(i,t,e){let n=this.cache,s=t.length,r=Bo(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||g0,r[o])}function h3(i,t,e){let n=this.cache,s=t.length,r=Bo(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||p0,r[o])}function u3(i){switch(i){case 5126:return qh;case 35664:return Yh;case 35665:return Zh;case 35666:return Jh;case 35674:return $h;case 35675:return Kh;case 35676:return jh;case 5124:case 35670:return Qh;case 35667:case 35671:return t3;case 35668:case 35672:return e3;case 35669:case 35673:return n3;case 5125:return i3;case 36294:return s3;case 36295:return r3;case 36296:return o3;case 35678:case 36198:case 36298:case 36306:case 35682:return a3;case 35679:case 36299:case 36307:return l3;case 35680:case 36300:case 36308:case 36293:return c3;case 36289:case 36303:case 36311:case 36292:return h3}}var o2=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xh(e.type)}},a2=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=u3(e.type)}},l2=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},r2=/(\w+)(\])?(\[|\.)?/g;function e0(i,t){i.seq.push(t),i.map[t.id]=t}function d3(i,t,e){let n=i.name,s=n.length;for(r2.lastIndex=0;;){let r=r2.exec(n),o=r2.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){e0(e,c===void 0?new o2(a,i,t):new a2(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new l2(a),e0(e,d)),e=d}}}var Gi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);d3(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function n0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var f3=37297,p3=0;function m3(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var i0=new Ft;function g3(i){Xt._getMatrix(i0,Xt.workingColorSpace,i);let t=`mat3( ${i0.elements.map(e=>e.toFixed(4))} )`;switch(Xt.getTransfer(i)){case is:return[t,"LinearTransferOETF"];case Jt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function s0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+m3(i.getShaderSource(t),a)}else return r}function _3(i,t){let e=g3(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function x3(i,t){let e;switch(t){case Ml:e="Linear";break;case Sl:e="Reinhard";break;case bl:e="Cineon";break;case Jr:e="ACESFilmic";break;case Tl:e="AgX";break;case wl:e="Neutral";break;case El:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Uo=new D;function y3(){Xt.getLuminanceCoefficients(Uo);let i=Uo.x.toFixed(4),t=Uo.y.toFixed(4),e=Uo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function M3(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function S3(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Us(i){return i!==""}function r0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function o0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var b3=/^[ \t]*#include +<([\w\d./]+)>/gm;function c2(i){return i.replace(b3,T3)}var E3=new Map;function T3(i,t){let e=kt[t];if(e===void 0){let n=E3.get(t);if(n!==void 0)e=kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return c2(e)}var w3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function a0(i){return i.replace(w3,A3)}function A3(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function l0(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function C3(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ra?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Vr?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===an&&(t="SHADOWMAP_TYPE_VSM"),t}function R3(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case oi:case ai:t="ENVMAP_TYPE_CUBE";break;case As:t="ENVMAP_TYPE_CUBE_UV";break}return t}function I3(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ai:t="ENVMAP_MODE_REFRACTION";break}return t}function P3(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case La:t="ENVMAP_BLENDING_MULTIPLY";break;case yl:t="ENVMAP_BLENDING_MIX";break;case vl:t="ENVMAP_BLENDING_ADD";break}return t}function D3(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function L3(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=C3(e),c=R3(e),h=I3(e),d=P3(e),f=D3(e),p=v3(e),_=M3(r),x=s.createProgram(),m,u,R=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Us).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Us).join(`
`),u.length>0&&(u+=`
`)):(m=[l0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),u=[l0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mn?"#define TONE_MAPPING":"",e.toneMapping!==Mn?kt.tonemapping_pars_fragment:"",e.toneMapping!==Mn?x3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,_3("linearToOutputTexel",e.outputColorSpace),y3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Us).join(`
`)),o=c2(o),o=r0(o,e),o=o0(o,e),a=c2(a),a=r0(a,e),a=o0(a,e),o=a0(o),a=a0(a),e.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===Xa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let E=R+m+o,M=R+u+a,w=n0(s,s.VERTEX_SHADER,E),T=n0(s,s.FRAGMENT_SHADER,M);s.attachShader(x,w),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(A){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(x)||"",H=s.getShaderInfoLog(w)||"",G=s.getShaderInfoLog(T)||"",Z=W.trim(),q=H.trim(),it=G.trim(),X=!0,at=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,T);else{let ft=s0(s,w,"vertex"),vt=s0(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+Z+`
`+ft+`
`+vt)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(q===""||it==="")&&(at=!1);at&&(A.diagnostics={runnable:X,programLog:Z,vertexShader:{log:q,prefix:m},fragmentShader:{log:it,prefix:u}})}s.deleteShader(w),s.deleteShader(T),I=new Gi(s,x),b=S3(s,x)}let I;this.getUniforms=function(){return I===void 0&&P(this),I};let b;this.getAttributes=function(){return b===void 0&&P(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,f3)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=p3++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=T,this}var U3=0,h2=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new u2(t),e.set(t,n)),n}},u2=class{constructor(t){this.id=U3++,this.code=t,this.usedTimes=0}};function N3(i,t,e,n,s,r,o){let a=new Pi,l=new h2,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,A,W,H){let G=W.fog,Z=H.geometry,q=b.isMeshStandardMaterial?W.environment:null,it=(b.isMeshStandardMaterial?e:t).get(b.envMap||q),X=it&&it.mapping===As?it.image.height:null,at=_[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let ft=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,vt=ft!==void 0?ft.length:0,Nt=0;Z.morphAttributes.position!==void 0&&(Nt=1),Z.morphAttributes.normal!==void 0&&(Nt=2),Z.morphAttributes.color!==void 0&&(Nt=3);let te,Wt,Y,lt;if(at){let Yt=hn[at];te=Yt.vertexShader,Wt=Yt.fragmentShader}else te=b.vertexShader,Wt=b.fragmentShader,l.update(b),Y=l.getVertexShaderID(b),lt=l.getFragmentShaderID(b);let $=i.getRenderTarget(),Tt=i.state.buffers.depth.getReversed(),At=H.isInstancedMesh===!0,Dt=H.isBatchedMesh===!0,re=!!b.map,Vt=!!b.matcap,C=!!it,Zt=!!b.aoMap,Et=!!b.lightMap,Gt=!!b.bumpMap,bt=!!b.normalMap,jt=!!b.displacementMap,mt=!!b.emissiveMap,Lt=!!b.metalnessMap,de=!!b.roughnessMap,K=b.anisotropy>0,y=b.clearcoat>0,g=b.dispersion>0,L=b.iridescence>0,O=b.sheen>0,V=b.transmission>0,B=K&&!!b.anisotropyMap,st=y&&!!b.clearcoatMap,j=y&&!!b.clearcoatNormalMap,dt=y&&!!b.clearcoatRoughnessMap,pt=L&&!!b.iridescenceMap,Q=L&&!!b.iridescenceThicknessMap,rt=O&&!!b.sheenColorMap,Ct=O&&!!b.sheenRoughnessMap,Mt=!!b.specularMap,ht=!!b.specularColorMap,Ot=!!b.specularIntensityMap,U=V&&!!b.transmissionMap,nt=V&&!!b.thicknessMap,ot=!!b.gradientMap,xt=!!b.alphaMap,tt=b.alphaTest>0,J=!!b.alphaHash,St=!!b.extensions,Ut=Mn;b.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ut=i.toneMapping);let ee={shaderID:at,shaderType:b.type,shaderName:b.name,vertexShader:te,fragmentShader:Wt,defines:b.defines,customVertexShaderID:Y,customFragmentShaderID:lt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Dt,batchingColor:Dt&&H._colorsTexture!==null,instancing:At,instancingColor:At&&H.instanceColor!==null,instancingMorph:At&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:jn,alphaToCoverage:!!b.alphaToCoverage,map:re,matcap:Vt,envMap:C,envMapMode:C&&it.mapping,envMapCubeUVHeight:X,aoMap:Zt,lightMap:Et,bumpMap:Gt,normalMap:bt,displacementMap:f&&jt,emissiveMap:mt,normalMapObjectSpace:bt&&b.normalMapType===Il,normalMapTangentSpace:bt&&b.normalMapType===Ga,metalnessMap:Lt,roughnessMap:de,anisotropy:K,anisotropyMap:B,clearcoat:y,clearcoatMap:st,clearcoatNormalMap:j,clearcoatRoughnessMap:dt,dispersion:g,iridescence:L,iridescenceMap:pt,iridescenceThicknessMap:Q,sheen:O,sheenColorMap:rt,sheenRoughnessMap:Ct,specularMap:Mt,specularColorMap:ht,specularIntensityMap:Ot,transmission:V,transmissionMap:U,thicknessMap:nt,gradientMap:ot,opaque:b.transparent===!1&&b.blending===$n&&b.alphaToCoverage===!1,alphaMap:xt,alphaTest:tt,alphaHash:J,combine:b.combine,mapUv:re&&x(b.map.channel),aoMapUv:Zt&&x(b.aoMap.channel),lightMapUv:Et&&x(b.lightMap.channel),bumpMapUv:Gt&&x(b.bumpMap.channel),normalMapUv:bt&&x(b.normalMap.channel),displacementMapUv:jt&&x(b.displacementMap.channel),emissiveMapUv:mt&&x(b.emissiveMap.channel),metalnessMapUv:Lt&&x(b.metalnessMap.channel),roughnessMapUv:de&&x(b.roughnessMap.channel),anisotropyMapUv:B&&x(b.anisotropyMap.channel),clearcoatMapUv:st&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:j&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&x(b.sheenRoughnessMap.channel),specularMapUv:Mt&&x(b.specularMap.channel),specularColorMapUv:ht&&x(b.specularColorMap.channel),specularIntensityMapUv:Ot&&x(b.specularIntensityMap.channel),transmissionMapUv:U&&x(b.transmissionMap.channel),thicknessMapUv:nt&&x(b.thicknessMap.channel),alphaMapUv:xt&&x(b.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(bt||K),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Z.attributes.uv&&(re||xt),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Tt,skinning:H.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Nt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ut,decodeVideoTexture:re&&b.map.isVideoTexture===!0&&Xt.getTransfer(b.map.colorSpace)===Jt,decodeVideoTextureEmissive:mt&&b.emissiveMap.isVideoTexture===!0&&Xt.getTransfer(b.emissiveMap.colorSpace)===Jt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ln,flipSided:b.side===Te,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:St&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&b.extensions.multiDraw===!0||Dt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ee.vertexUv1s=c.has(1),ee.vertexUv2s=c.has(2),ee.vertexUv3s=c.has(3),c.clear(),ee}function u(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)S.push(A),S.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(R(S,b),E(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function R(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function E(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function M(b){let S=_[b.type],A;if(S){let W=hn[S];A=Vl.clone(W.uniforms)}else A=b.uniforms;return A}function w(b,S){let A;for(let W=0,H=h.length;W<H;W++){let G=h[W];if(G.cacheKey===S){A=G,++A.usedTimes;break}}return A===void 0&&(A=new L3(i,S,b,r),h.push(A)),A}function T(b){if(--b.usedTimes===0){let S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function P(b){l.remove(b)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:M,acquireProgram:w,releaseProgram:T,releaseShaderCache:P,programs:h,dispose:I}}function F3(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function O3(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function c0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function h0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,f,p,_,x,m){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:_,renderOrder:d.renderOrder,z:x,group:m},i[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=_,u.renderOrder=d.renderOrder,u.z=x,u.group=m),t++,u}function a(d,f,p,_,x,m){let u=o(d,f,p,_,x,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):e.push(u)}function l(d,f,p,_,x,m){let u=o(d,f,p,_,x,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):e.unshift(u)}function c(d,f){e.length>1&&e.sort(d||O3),n.length>1&&n.sort(f||c0),s.length>1&&s.sort(f||c0)}function h(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function B3(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new h0,i.set(n,[o])):s>=r.length?(o=new h0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function z3(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new zt};break;case"SpotLight":e={position:new D,direction:new D,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function k3(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var V3=0;function H3(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function G3(i){let t=new z3,e=k3(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new oe,o=new oe;function a(c){let h=0,d=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,_=0,x=0,m=0,u=0,R=0,E=0,M=0,w=0,T=0,P=0;c.sort(H3);for(let b=0,S=c.length;b<S;b++){let A=c[b],W=A.color,H=A.intensity,G=A.distance,Z=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=W.r*H,d+=W.g*H,f+=W.b*H;else if(A.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(A.sh.coefficients[q],H);P++}else if(A.isDirectionalLight){let q=t.get(A);if(q.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let it=A.shadow,X=e.get(A);X.shadowIntensity=it.intensity,X.shadowBias=it.bias,X.shadowNormalBias=it.normalBias,X.shadowRadius=it.radius,X.shadowMapSize=it.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=A.shadow.matrix,R++}n.directional[p]=q,p++}else if(A.isSpotLight){let q=t.get(A);q.position.setFromMatrixPosition(A.matrixWorld),q.color.copy(W).multiplyScalar(H),q.distance=G,q.coneCos=Math.cos(A.angle),q.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),q.decay=A.decay,n.spot[x]=q;let it=A.shadow;if(A.map&&(n.spotLightMap[w]=A.map,w++,it.updateMatrices(A),A.castShadow&&T++),n.spotLightMatrix[x]=it.matrix,A.castShadow){let X=e.get(A);X.shadowIntensity=it.intensity,X.shadowBias=it.bias,X.shadowNormalBias=it.normalBias,X.shadowRadius=it.radius,X.shadowMapSize=it.mapSize,n.spotShadow[x]=X,n.spotShadowMap[x]=Z,M++}x++}else if(A.isRectAreaLight){let q=t.get(A);q.color.copy(W).multiplyScalar(H),q.halfWidth.set(A.width*.5,0,0),q.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=q,m++}else if(A.isPointLight){let q=t.get(A);if(q.color.copy(A.color).multiplyScalar(A.intensity),q.distance=A.distance,q.decay=A.decay,A.castShadow){let it=A.shadow,X=e.get(A);X.shadowIntensity=it.intensity,X.shadowBias=it.bias,X.shadowNormalBias=it.normalBias,X.shadowRadius=it.radius,X.shadowMapSize=it.mapSize,X.shadowCameraNear=it.camera.near,X.shadowCameraFar=it.camera.far,n.pointShadow[_]=X,n.pointShadowMap[_]=Z,n.pointShadowMatrix[_]=A.shadow.matrix,E++}n.point[_]=q,_++}else if(A.isHemisphereLight){let q=t.get(A);q.skyColor.copy(A.color).multiplyScalar(H),q.groundColor.copy(A.groundColor).multiplyScalar(H),n.hemi[u]=q,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==p||I.pointLength!==_||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==u||I.numDirectionalShadows!==R||I.numPointShadows!==E||I.numSpotShadows!==M||I.numSpotMaps!==w||I.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=_,n.hemi.length=u,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=R,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=M+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=P,I.directionalLength=p,I.pointLength=_,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=u,I.numDirectionalShadows=R,I.numPointShadows=E,I.numSpotShadows=M,I.numSpotMaps=w,I.numLightProbes=P,n.version=V3++)}function l(c,h){let d=0,f=0,p=0,_=0,x=0,m=h.matrixWorldInverse;for(let u=0,R=c.length;u<R;u++){let E=c[u];if(E.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(E.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(E.isRectAreaLight){let M=n.rectArea[_];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(E.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),_++}else if(E.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function u0(i){let t=new G3(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function W3(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new u0(i),t.set(s,[a])):r>=o.length?(a=new u0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var X3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q3=`uniform sampler2D shadow_pass;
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
}`;function Y3(i,t,e){let n=new Li,s=new _t,r=new _t,o=new he,a=new Rr({depthPacking:Rl}),l=new Ir,c={},h=e.maxTextureSize,d={[xn]:Te,[Te]:xn,[ln]:ln},f=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:X3,fragmentShader:q3}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let _=new Fe;_.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ce(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ra;let u=this.type;this.render=function(T,P,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let b=i.getRenderTarget(),S=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),W=i.state;W.setBlending(vn),W.buffers.depth.getReversed()?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let H=u!==an&&this.type===an,G=u===an&&this.type!==an;for(let Z=0,q=T.length;Z<q;Z++){let it=T[Z],X=it.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let at=X.getFrameExtents();if(s.multiply(at),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,X.mapSize.y=r.y)),X.map===null||H===!0||G===!0){let vt=this.type!==an?{minFilter:Xe,magFilter:Xe}:{};X.map!==null&&X.map.dispose(),X.map=new on(s.x,s.y,vt),X.map.texture.name=it.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let ft=X.getViewportCount();for(let vt=0;vt<ft;vt++){let Nt=X.getViewport(vt);o.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),W.viewport(o),X.updateMatrices(it,vt),n=X.getFrustum(),M(P,I,X.camera,it,this.type)}X.isPointLightShadow!==!0&&this.type===an&&R(X,I),X.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(b,S,A)};function R(T,P){let I=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new on(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(P,null,I,f,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(P,null,I,p,x,null)}function E(T,P,I,b){let S=null,A=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)S=A;else if(S=I.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let W=S.uuid,H=P.uuid,G=c[W];G===void 0&&(G={},c[W]=G);let Z=G[H];Z===void 0&&(Z=S.clone(),G[H]=Z,P.addEventListener("dispose",w)),S=Z}if(S.visible=P.visible,S.wireframe=P.wireframe,b===an?S.side=P.shadowSide!==null?P.shadowSide:P.side:S.side=P.shadowSide!==null?P.shadowSide:d[P.side],S.alphaMap=P.alphaMap,S.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,S.map=P.map,S.clipShadows=P.clipShadows,S.clippingPlanes=P.clippingPlanes,S.clipIntersection=P.clipIntersection,S.displacementMap=P.displacementMap,S.displacementScale=P.displacementScale,S.displacementBias=P.displacementBias,S.wireframeLinewidth=P.wireframeLinewidth,S.linewidth=P.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let W=i.properties.get(S);W.light=I}return S}function M(T,P,I,b,S){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===an)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let H=t.update(T),G=T.material;if(Array.isArray(G)){let Z=H.groups;for(let q=0,it=Z.length;q<it;q++){let X=Z[q],at=G[X.materialIndex];if(at&&at.visible){let ft=E(T,at,b,S);T.onBeforeShadow(i,T,P,I,H,ft,X),i.renderBufferDirect(I,null,H,ft,T,X),T.onAfterShadow(i,T,P,I,H,ft,X)}}}else if(G.visible){let Z=E(T,G,b,S);T.onBeforeShadow(i,T,P,I,H,Z,null),i.renderBufferDirect(I,null,H,Z,T,null),T.onAfterShadow(i,T,P,I,H,Z,null)}}let W=T.children;for(let H=0,G=W.length;H<G;H++)M(W[H],P,I,b,S)}function w(T){T.target.removeEventListener("dispose",w);for(let I in c){let b=c[I],S=T.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var Z3={[Hr]:Gr,[Wr]:Yr,[Xr]:Zr,[Kn]:qr,[Gr]:Hr,[Yr]:Wr,[Zr]:Xr,[qr]:Kn};function J3(i,t){function e(){let U=!1,nt=new he,ot=null,xt=new he(0,0,0,0);return{setMask:function(tt){ot!==tt&&!U&&(i.colorMask(tt,tt,tt,tt),ot=tt)},setLocked:function(tt){U=tt},setClear:function(tt,J,St,Ut,ee){ee===!0&&(tt*=Ut,J*=Ut,St*=Ut),nt.set(tt,J,St,Ut),xt.equals(nt)===!1&&(i.clearColor(tt,J,St,Ut),xt.copy(nt))},reset:function(){U=!1,ot=null,xt.set(-1,0,0,0)}}}function n(){let U=!1,nt=!1,ot=null,xt=null,tt=null;return{setReversed:function(J){if(nt!==J){let St=t.get("EXT_clip_control");J?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT),nt=J;let Ut=tt;tt=null,this.setClear(Ut)}},getReversed:function(){return nt},setTest:function(J){J?$(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(J){ot!==J&&!U&&(i.depthMask(J),ot=J)},setFunc:function(J){if(nt&&(J=Z3[J]),xt!==J){switch(J){case Hr:i.depthFunc(i.NEVER);break;case Gr:i.depthFunc(i.ALWAYS);break;case Wr:i.depthFunc(i.LESS);break;case Kn:i.depthFunc(i.LEQUAL);break;case Xr:i.depthFunc(i.EQUAL);break;case qr:i.depthFunc(i.GEQUAL);break;case Yr:i.depthFunc(i.GREATER);break;case Zr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=J}},setLocked:function(J){U=J},setClear:function(J){tt!==J&&(nt&&(J=1-J),i.clearDepth(J),tt=J)},reset:function(){U=!1,ot=null,xt=null,tt=null,nt=!1}}}function s(){let U=!1,nt=null,ot=null,xt=null,tt=null,J=null,St=null,Ut=null,ee=null;return{setTest:function(Yt){U||(Yt?$(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(Yt){nt!==Yt&&!U&&(i.stencilMask(Yt),nt=Yt)},setFunc:function(Yt,un,sn){(ot!==Yt||xt!==un||tt!==sn)&&(i.stencilFunc(Yt,un,sn),ot=Yt,xt=un,tt=sn)},setOp:function(Yt,un,sn){(J!==Yt||St!==un||Ut!==sn)&&(i.stencilOp(Yt,un,sn),J=Yt,St=un,Ut=sn)},setLocked:function(Yt){U=Yt},setClear:function(Yt){ee!==Yt&&(i.clearStencil(Yt),ee=Yt)},reset:function(){U=!1,nt=null,ot=null,xt=null,tt=null,J=null,St=null,Ut=null,ee=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,p=[],_=null,x=!1,m=null,u=null,R=null,E=null,M=null,w=null,T=null,P=new zt(0,0,0),I=0,b=!1,S=null,A=null,W=null,H=null,G=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,it=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(X)[1]),q=it>=1):X.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),q=it>=2);let at=null,ft={},vt=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),te=new he().fromArray(vt),Wt=new he().fromArray(Nt);function Y(U,nt,ot,xt){let tt=new Uint8Array(4),J=i.createTexture();i.bindTexture(U,J),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let St=0;St<ot;St++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,tt):i.texImage2D(nt+St,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,tt);return J}let lt={};lt[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),lt[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),lt[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(Kn),Gt(!1),bt(Ca),$(i.CULL_FACE),Zt(vn);function $(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Tt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function At(U,nt){return d[U]!==nt?(i.bindFramebuffer(U,nt),d[U]=nt,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=nt),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function Dt(U,nt){let ot=p,xt=!1;if(U){ot=f.get(nt),ot===void 0&&(ot=[],f.set(nt,ot));let tt=U.textures;if(ot.length!==tt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let J=0,St=tt.length;J<St;J++)ot[J]=i.COLOR_ATTACHMENT0+J;ot.length=tt.length,xt=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,xt=!0);xt&&i.drawBuffers(ot)}function re(U){return _!==U?(i.useProgram(U),_=U,!0):!1}let Vt={[Dn]:i.FUNC_ADD,[nl]:i.FUNC_SUBTRACT,[il]:i.FUNC_REVERSE_SUBTRACT};Vt[sl]=i.MIN,Vt[rl]=i.MAX;let C={[ol]:i.ZERO,[al]:i.ONE,[ll]:i.SRC_COLOR,[lr]:i.SRC_ALPHA,[pl]:i.SRC_ALPHA_SATURATE,[dl]:i.DST_COLOR,[hl]:i.DST_ALPHA,[cl]:i.ONE_MINUS_SRC_COLOR,[cr]:i.ONE_MINUS_SRC_ALPHA,[fl]:i.ONE_MINUS_DST_COLOR,[ul]:i.ONE_MINUS_DST_ALPHA,[ml]:i.CONSTANT_COLOR,[gl]:i.ONE_MINUS_CONSTANT_COLOR,[_l]:i.CONSTANT_ALPHA,[xl]:i.ONE_MINUS_CONSTANT_ALPHA};function Zt(U,nt,ot,xt,tt,J,St,Ut,ee,Yt){if(U===vn){x===!0&&(Tt(i.BLEND),x=!1);return}if(x===!1&&($(i.BLEND),x=!0),U!==el){if(U!==m||Yt!==b){if((u!==Dn||M!==Dn)&&(i.blendEquation(i.FUNC_ADD),u=Dn,M=Dn),Yt)switch(U){case $n:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ia:i.blendFunc(i.ONE,i.ONE);break;case Pa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Da:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case $n:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ia:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Pa:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Da:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}R=null,E=null,w=null,T=null,P.set(0,0,0),I=0,m=U,b=Yt}return}tt=tt||nt,J=J||ot,St=St||xt,(nt!==u||tt!==M)&&(i.blendEquationSeparate(Vt[nt],Vt[tt]),u=nt,M=tt),(ot!==R||xt!==E||J!==w||St!==T)&&(i.blendFuncSeparate(C[ot],C[xt],C[J],C[St]),R=ot,E=xt,w=J,T=St),(Ut.equals(P)===!1||ee!==I)&&(i.blendColor(Ut.r,Ut.g,Ut.b,ee),P.copy(Ut),I=ee),m=U,b=!1}function Et(U,nt){U.side===ln?Tt(i.CULL_FACE):$(i.CULL_FACE);let ot=U.side===Te;nt&&(ot=!ot),Gt(ot),U.blending===$n&&U.transparent===!1?Zt(vn):Zt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let xt=U.stencilWrite;a.setTest(xt),xt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),mt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(U){S!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),S=U)}function bt(U){U!==Q2?($(i.CULL_FACE),U!==A&&(U===Ca?i.cullFace(i.BACK):U===tl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),A=U}function jt(U){U!==W&&(q&&i.lineWidth(U),W=U)}function mt(U,nt,ot){U?($(i.POLYGON_OFFSET_FILL),(H!==nt||G!==ot)&&(i.polygonOffset(nt,ot),H=nt,G=ot)):Tt(i.POLYGON_OFFSET_FILL)}function Lt(U){U?$(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function de(U){U===void 0&&(U=i.TEXTURE0+Z-1),at!==U&&(i.activeTexture(U),at=U)}function K(U,nt,ot){ot===void 0&&(at===null?ot=i.TEXTURE0+Z-1:ot=at);let xt=ft[ot];xt===void 0&&(xt={type:void 0,texture:void 0},ft[ot]=xt),(xt.type!==U||xt.texture!==nt)&&(at!==ot&&(i.activeTexture(ot),at=ot),i.bindTexture(U,nt||lt[U]),xt.type=U,xt.texture=nt)}function y(){let U=ft[at];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function g(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function L(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function O(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function V(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function B(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(U){te.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),te.copy(U))}function Ct(U){Wt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Wt.copy(U))}function Mt(U,nt){let ot=c.get(nt);ot===void 0&&(ot=new WeakMap,c.set(nt,ot));let xt=ot.get(U);xt===void 0&&(xt=i.getUniformBlockIndex(nt,U.name),ot.set(U,xt))}function ht(U,nt){let xt=c.get(nt).get(U);l.get(nt)!==xt&&(i.uniformBlockBinding(nt,xt,U.__bindingPointIndex),l.set(nt,xt))}function Ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},at=null,ft={},d={},f=new WeakMap,p=[],_=null,x=!1,m=null,u=null,R=null,E=null,M=null,w=null,T=null,P=new zt(0,0,0),I=0,b=!1,S=null,A=null,W=null,H=null,G=null,te.set(0,0,i.canvas.width,i.canvas.height),Wt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:Tt,bindFramebuffer:At,drawBuffers:Dt,useProgram:re,setBlending:Zt,setMaterial:Et,setFlipSided:Gt,setCullFace:bt,setLineWidth:jt,setPolygonOffset:mt,setScissorTest:Lt,activeTexture:de,bindTexture:K,unbindTexture:y,compressedTexImage2D:g,compressedTexImage3D:L,texImage2D:pt,texImage3D:Q,updateUBOMapping:Mt,uniformBlockBinding:ht,texStorage2D:j,texStorage3D:dt,texSubImage2D:O,texSubImage3D:V,compressedTexSubImage2D:B,compressedTexSubImage3D:st,scissor:rt,viewport:Ct,reset:Ot}}function $3(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(y,g){return p?new OffscreenCanvas(y,g):rs("canvas")}function x(y,g,L){let O=1,V=K(y);if((V.width>L||V.height>L)&&(O=L/Math.max(V.width,V.height)),O<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let B=Math.floor(O*V.width),st=Math.floor(O*V.height);d===void 0&&(d=_(B,st));let j=g?_(B,st):d;return j.width=B,j.height=st,j.getContext("2d").drawImage(y,0,0,B,st),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+B+"x"+st+")."),j}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),y;return y}function m(y){return y.generateMipmaps}function u(y){i.generateMipmap(y)}function R(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(y,g,L,O,V=!1){if(y!==null){if(i[y]!==void 0)return i[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let B=g;if(g===i.RED&&(L===i.FLOAT&&(B=i.R32F),L===i.HALF_FLOAT&&(B=i.R16F),L===i.UNSIGNED_BYTE&&(B=i.R8)),g===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(B=i.R8UI),L===i.UNSIGNED_SHORT&&(B=i.R16UI),L===i.UNSIGNED_INT&&(B=i.R32UI),L===i.BYTE&&(B=i.R8I),L===i.SHORT&&(B=i.R16I),L===i.INT&&(B=i.R32I)),g===i.RG&&(L===i.FLOAT&&(B=i.RG32F),L===i.HALF_FLOAT&&(B=i.RG16F),L===i.UNSIGNED_BYTE&&(B=i.RG8)),g===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(B=i.RG8UI),L===i.UNSIGNED_SHORT&&(B=i.RG16UI),L===i.UNSIGNED_INT&&(B=i.RG32UI),L===i.BYTE&&(B=i.RG8I),L===i.SHORT&&(B=i.RG16I),L===i.INT&&(B=i.RG32I)),g===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(B=i.RGB8UI),L===i.UNSIGNED_SHORT&&(B=i.RGB16UI),L===i.UNSIGNED_INT&&(B=i.RGB32UI),L===i.BYTE&&(B=i.RGB8I),L===i.SHORT&&(B=i.RGB16I),L===i.INT&&(B=i.RGB32I)),g===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(B=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(B=i.RGBA16UI),L===i.UNSIGNED_INT&&(B=i.RGBA32UI),L===i.BYTE&&(B=i.RGBA8I),L===i.SHORT&&(B=i.RGBA16I),L===i.INT&&(B=i.RGBA32I)),g===i.RGB&&L===i.UNSIGNED_INT_5_9_9_9_REV&&(B=i.RGB9_E5),g===i.RGBA){let st=V?is:Xt.getTransfer(O);L===i.FLOAT&&(B=i.RGBA32F),L===i.HALF_FLOAT&&(B=i.RGBA16F),L===i.UNSIGNED_BYTE&&(B=st===Jt?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT_4_4_4_4&&(B=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(B=i.RGB5_A1)}return(B===i.R16F||B===i.R32F||B===i.RG16F||B===i.RG32F||B===i.RGBA16F||B===i.RGBA32F)&&t.get("EXT_color_buffer_float"),B}function M(y,g){let L;return y?g===null||g===Vn||g===Bi?L=i.DEPTH24_STENCIL8:g===cn?L=i.DEPTH32F_STENCIL8:g===Fi&&(L=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Vn||g===Bi?L=i.DEPTH_COMPONENT24:g===cn?L=i.DEPTH_COMPONENT32F:g===Fi&&(L=i.DEPTH_COMPONENT16),L}function w(y,g){return m(y)===!0||y.isFramebufferTexture&&y.minFilter!==Xe&&y.minFilter!==je?Math.log2(Math.max(g.width,g.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?g.mipmaps.length:1}function T(y){let g=y.target;g.removeEventListener("dispose",T),I(g),g.isVideoTexture&&h.delete(g)}function P(y){let g=y.target;g.removeEventListener("dispose",P),S(g)}function I(y){let g=n.get(y);if(g.__webglInit===void 0)return;let L=y.source,O=f.get(L);if(O){let V=O[g.__cacheKey];V.usedTimes--,V.usedTimes===0&&b(y),Object.keys(O).length===0&&f.delete(L)}n.remove(y)}function b(y){let g=n.get(y);i.deleteTexture(g.__webglTexture);let L=y.source,O=f.get(L);delete O[g.__cacheKey],o.memory.textures--}function S(y){let g=n.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),n.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(g.__webglFramebuffer[O]))for(let V=0;V<g.__webglFramebuffer[O].length;V++)i.deleteFramebuffer(g.__webglFramebuffer[O][V]);else i.deleteFramebuffer(g.__webglFramebuffer[O]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[O])}else{if(Array.isArray(g.__webglFramebuffer))for(let O=0;O<g.__webglFramebuffer.length;O++)i.deleteFramebuffer(g.__webglFramebuffer[O]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let O=0;O<g.__webglColorRenderbuffer.length;O++)g.__webglColorRenderbuffer[O]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[O]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let L=y.textures;for(let O=0,V=L.length;O<V;O++){let B=n.get(L[O]);B.__webglTexture&&(i.deleteTexture(B.__webglTexture),o.memory.textures--),n.remove(L[O])}n.remove(y)}let A=0;function W(){A=0}function H(){let y=A;return y>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+s.maxTextures),A+=1,y}function G(y){let g=[];return g.push(y.wrapS),g.push(y.wrapT),g.push(y.wrapR||0),g.push(y.magFilter),g.push(y.minFilter),g.push(y.anisotropy),g.push(y.internalFormat),g.push(y.format),g.push(y.type),g.push(y.generateMipmaps),g.push(y.premultiplyAlpha),g.push(y.flipY),g.push(y.unpackAlignment),g.push(y.colorSpace),g.join()}function Z(y,g){let L=n.get(y);if(y.isVideoTexture&&Lt(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&L.__version!==y.version){let O=y.image;if(O===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(O.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{lt(L,y,g);return}}else y.isExternalTexture&&(L.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+g)}function q(y,g){let L=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&L.__version!==y.version){lt(L,y,g);return}e.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+g)}function it(y,g){let L=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&L.__version!==y.version){lt(L,y,g);return}e.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+g)}function X(y,g){let L=n.get(y);if(y.version>0&&L.__version!==y.version){$(L,y,g);return}e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+g)}let at={[hr]:i.REPEAT,[Pn]:i.CLAMP_TO_EDGE,[ur]:i.MIRRORED_REPEAT},ft={[Xe]:i.NEAREST,[Al]:i.NEAREST_MIPMAP_NEAREST,[Cs]:i.NEAREST_MIPMAP_LINEAR,[je]:i.LINEAR,[jr]:i.LINEAR_MIPMAP_NEAREST,[kn]:i.LINEAR_MIPMAP_LINEAR},vt={[Pl]:i.NEVER,[Ol]:i.ALWAYS,[Dl]:i.LESS,[Wa]:i.LEQUAL,[Ll]:i.EQUAL,[Fl]:i.GEQUAL,[Ul]:i.GREATER,[Nl]:i.NOTEQUAL};function Nt(y,g){if(g.type===cn&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===je||g.magFilter===jr||g.magFilter===Cs||g.magFilter===kn||g.minFilter===je||g.minFilter===jr||g.minFilter===Cs||g.minFilter===kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(y,i.TEXTURE_WRAP_S,at[g.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,at[g.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,at[g.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,ft[g.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,ft[g.minFilter]),g.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,vt[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Xe||g.minFilter!==Cs&&g.minFilter!==kn||g.type===cn&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let L=t.get("EXT_texture_filter_anisotropic");i.texParameterf(y,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function te(y,g){let L=!1;y.__webglInit===void 0&&(y.__webglInit=!0,g.addEventListener("dispose",T));let O=g.source,V=f.get(O);V===void 0&&(V={},f.set(O,V));let B=G(g);if(B!==y.__cacheKey){V[B]===void 0&&(V[B]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,L=!0),V[B].usedTimes++;let st=V[y.__cacheKey];st!==void 0&&(V[y.__cacheKey].usedTimes--,st.usedTimes===0&&b(g)),y.__cacheKey=B,y.__webglTexture=V[B].texture}return L}function Wt(y,g,L){return Math.floor(Math.floor(y/L)/g)}function Y(y,g,L,O){let B=y.updateRanges;if(B.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,L,O,g.data);else{B.sort((Q,rt)=>Q.start-rt.start);let st=0;for(let Q=1;Q<B.length;Q++){let rt=B[st],Ct=B[Q],Mt=rt.start+rt.count,ht=Wt(Ct.start,g.width,4),Ot=Wt(rt.start,g.width,4);Ct.start<=Mt+1&&ht===Ot&&Wt(Ct.start+Ct.count-1,g.width,4)===ht?rt.count=Math.max(rt.count,Ct.start+Ct.count-rt.start):(++st,B[st]=Ct)}B.length=st+1;let j=i.getParameter(i.UNPACK_ROW_LENGTH),dt=i.getParameter(i.UNPACK_SKIP_PIXELS),pt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let Q=0,rt=B.length;Q<rt;Q++){let Ct=B[Q],Mt=Math.floor(Ct.start/4),ht=Math.ceil(Ct.count/4),Ot=Mt%g.width,U=Math.floor(Mt/g.width),nt=ht,ot=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ot),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),e.texSubImage2D(i.TEXTURE_2D,0,Ot,U,nt,ot,L,O,g.data)}y.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,j),i.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),i.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function lt(y,g,L){let O=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(O=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(O=i.TEXTURE_3D);let V=te(y,g),B=g.source;e.bindTexture(O,y.__webglTexture,i.TEXTURE0+L);let st=n.get(B);if(B.version!==st.__version||V===!0){e.activeTexture(i.TEXTURE0+L);let j=Xt.getPrimaries(Xt.workingColorSpace),dt=g.colorSpace===Sn?null:Xt.getPrimaries(g.colorSpace),pt=g.colorSpace===Sn||j===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Q=x(g.image,!1,s.maxTextureSize);Q=de(g,Q);let rt=r.convert(g.format,g.colorSpace),Ct=r.convert(g.type),Mt=E(g.internalFormat,rt,Ct,g.colorSpace,g.isVideoTexture);Nt(O,g);let ht,Ot=g.mipmaps,U=g.isVideoTexture!==!0,nt=st.__version===void 0||V===!0,ot=B.dataReady,xt=w(g,Q);if(g.isDepthTexture)Mt=M(g.format===zi,g.type),nt&&(U?e.texStorage2D(i.TEXTURE_2D,1,Mt,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,Mt,Q.width,Q.height,0,rt,Ct,null));else if(g.isDataTexture)if(Ot.length>0){U&&nt&&e.texStorage2D(i.TEXTURE_2D,xt,Mt,Ot[0].width,Ot[0].height);for(let tt=0,J=Ot.length;tt<J;tt++)ht=Ot[tt],U?ot&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ht.width,ht.height,rt,Ct,ht.data):e.texImage2D(i.TEXTURE_2D,tt,Mt,ht.width,ht.height,0,rt,Ct,ht.data);g.generateMipmaps=!1}else U?(nt&&e.texStorage2D(i.TEXTURE_2D,xt,Mt,Q.width,Q.height),ot&&Y(g,Q,rt,Ct)):e.texImage2D(i.TEXTURE_2D,0,Mt,Q.width,Q.height,0,rt,Ct,Q.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){U&&nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Mt,Ot[0].width,Ot[0].height,Q.depth);for(let tt=0,J=Ot.length;tt<J;tt++)if(ht=Ot[tt],g.format!==Ye)if(rt!==null)if(U){if(ot)if(g.layerUpdates.size>0){let St=Qa(ht.width,ht.height,g.format,g.type);for(let Ut of g.layerUpdates){let ee=ht.data.subarray(Ut*St/ht.data.BYTES_PER_ELEMENT,(Ut+1)*St/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,Ut,ht.width,ht.height,1,rt,ee)}g.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,ht.width,ht.height,Q.depth,rt,ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,Mt,ht.width,ht.height,Q.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ot&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,ht.width,ht.height,Q.depth,rt,Ct,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,Mt,ht.width,ht.height,Q.depth,0,rt,Ct,ht.data)}else{U&&nt&&e.texStorage2D(i.TEXTURE_2D,xt,Mt,Ot[0].width,Ot[0].height);for(let tt=0,J=Ot.length;tt<J;tt++)ht=Ot[tt],g.format!==Ye?rt!==null?U?ot&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,ht.width,ht.height,rt,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,Mt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ot&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,ht.width,ht.height,rt,Ct,ht.data):e.texImage2D(i.TEXTURE_2D,tt,Mt,ht.width,ht.height,0,rt,Ct,ht.data)}else if(g.isDataArrayTexture)if(U){if(nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Mt,Q.width,Q.height,Q.depth),ot)if(g.layerUpdates.size>0){let tt=Qa(Q.width,Q.height,g.format,g.type);for(let J of g.layerUpdates){let St=Q.data.subarray(J*tt/Q.data.BYTES_PER_ELEMENT,(J+1)*tt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,Q.width,Q.height,1,rt,Ct,St)}g.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,rt,Ct,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Mt,Q.width,Q.height,Q.depth,0,rt,Ct,Q.data);else if(g.isData3DTexture)U?(nt&&e.texStorage3D(i.TEXTURE_3D,xt,Mt,Q.width,Q.height,Q.depth),ot&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,rt,Ct,Q.data)):e.texImage3D(i.TEXTURE_3D,0,Mt,Q.width,Q.height,Q.depth,0,rt,Ct,Q.data);else if(g.isFramebufferTexture){if(nt)if(U)e.texStorage2D(i.TEXTURE_2D,xt,Mt,Q.width,Q.height);else{let tt=Q.width,J=Q.height;for(let St=0;St<xt;St++)e.texImage2D(i.TEXTURE_2D,St,Mt,tt,J,0,rt,Ct,null),tt>>=1,J>>=1}}else if(Ot.length>0){if(U&&nt){let tt=K(Ot[0]);e.texStorage2D(i.TEXTURE_2D,xt,Mt,tt.width,tt.height)}for(let tt=0,J=Ot.length;tt<J;tt++)ht=Ot[tt],U?ot&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,rt,Ct,ht):e.texImage2D(i.TEXTURE_2D,tt,Mt,rt,Ct,ht);g.generateMipmaps=!1}else if(U){if(nt){let tt=K(Q);e.texStorage2D(i.TEXTURE_2D,xt,Mt,tt.width,tt.height)}ot&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt,Ct,Q)}else e.texImage2D(i.TEXTURE_2D,0,Mt,rt,Ct,Q);m(g)&&u(O),st.__version=B.version,g.onUpdate&&g.onUpdate(g)}y.__version=g.version}function $(y,g,L){if(g.image.length!==6)return;let O=te(y,g),V=g.source;e.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+L);let B=n.get(V);if(V.version!==B.__version||O===!0){e.activeTexture(i.TEXTURE0+L);let st=Xt.getPrimaries(Xt.workingColorSpace),j=g.colorSpace===Sn?null:Xt.getPrimaries(g.colorSpace),dt=g.colorSpace===Sn||st===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let pt=g.isCompressedTexture||g.image[0].isCompressedTexture,Q=g.image[0]&&g.image[0].isDataTexture,rt=[];for(let J=0;J<6;J++)!pt&&!Q?rt[J]=x(g.image[J],!0,s.maxCubemapSize):rt[J]=Q?g.image[J].image:g.image[J],rt[J]=de(g,rt[J]);let Ct=rt[0],Mt=r.convert(g.format,g.colorSpace),ht=r.convert(g.type),Ot=E(g.internalFormat,Mt,ht,g.colorSpace),U=g.isVideoTexture!==!0,nt=B.__version===void 0||O===!0,ot=V.dataReady,xt=w(g,Ct);Nt(i.TEXTURE_CUBE_MAP,g);let tt;if(pt){U&&nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Ot,Ct.width,Ct.height);for(let J=0;J<6;J++){tt=rt[J].mipmaps;for(let St=0;St<tt.length;St++){let Ut=tt[St];g.format!==Ye?Mt!==null?U?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,St,0,0,Ut.width,Ut.height,Mt,Ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,St,Ot,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,St,0,0,Ut.width,Ut.height,Mt,ht,Ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,St,Ot,Ut.width,Ut.height,0,Mt,ht,Ut.data)}}}else{if(tt=g.mipmaps,U&&nt){tt.length>0&&xt++;let J=K(rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Ot,J.width,J.height)}for(let J=0;J<6;J++)if(Q){U?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,rt[J].width,rt[J].height,Mt,ht,rt[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ot,rt[J].width,rt[J].height,0,Mt,ht,rt[J].data);for(let St=0;St<tt.length;St++){let ee=tt[St].image[J].image;U?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,St+1,0,0,ee.width,ee.height,Mt,ht,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,St+1,Ot,ee.width,ee.height,0,Mt,ht,ee.data)}}else{U?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Mt,ht,rt[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ot,Mt,ht,rt[J]);for(let St=0;St<tt.length;St++){let Ut=tt[St];U?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,St+1,0,0,Mt,ht,Ut.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,St+1,Ot,Mt,ht,Ut.image[J])}}}m(g)&&u(i.TEXTURE_CUBE_MAP),B.__version=V.version,g.onUpdate&&g.onUpdate(g)}y.__version=g.version}function Tt(y,g,L,O,V,B){let st=r.convert(L.format,L.colorSpace),j=r.convert(L.type),dt=E(L.internalFormat,st,j,L.colorSpace),pt=n.get(g),Q=n.get(L);if(Q.__renderTarget=g,!pt.__hasExternalTextures){let rt=Math.max(1,g.width>>B),Ct=Math.max(1,g.height>>B);V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?e.texImage3D(V,B,dt,rt,Ct,g.depth,0,st,j,null):e.texImage2D(V,B,dt,rt,Ct,0,st,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,y),mt(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,O,V,Q.__webglTexture,0,jt(g)):(V===i.TEXTURE_2D||V>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,O,V,Q.__webglTexture,B),e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(y,g,L){if(i.bindRenderbuffer(i.RENDERBUFFER,y),g.depthBuffer){let O=g.depthTexture,V=O&&O.isDepthTexture?O.type:null,B=M(g.stencilBuffer,V),st=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=jt(g);mt(g)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j,B,g.width,g.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,j,B,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,B,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,y)}else{let O=g.textures;for(let V=0;V<O.length;V++){let B=O[V],st=r.convert(B.format,B.colorSpace),j=r.convert(B.type),dt=E(B.internalFormat,st,j,B.colorSpace),pt=jt(g);L&&mt(g)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,dt,g.width,g.height):mt(g)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,dt,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,dt,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(y,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,y),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let O=n.get(g.depthTexture);O.__renderTarget=g,(!O.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),Z(g.depthTexture,0);let V=O.__webglTexture,B=jt(g);if(g.depthTexture.format===Ci)mt(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0,B):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0);else if(g.depthTexture.format===zi)mt(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0,B):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0);else throw new Error("Unknown depthTexture format")}function re(y){let g=n.get(y),L=y.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==y.depthTexture){let O=y.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),O){let V=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,O.removeEventListener("dispose",V)};O.addEventListener("dispose",V),g.__depthDisposeCallback=V}g.__boundDepthTexture=O}if(y.depthTexture&&!g.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");let O=y.texture.mipmaps;O&&O.length>0?Dt(g.__webglFramebuffer[0],y):Dt(g.__webglFramebuffer,y)}else if(L){g.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[O]),g.__webglDepthbuffer[O]===void 0)g.__webglDepthbuffer[O]=i.createRenderbuffer(),At(g.__webglDepthbuffer[O],y,!1);else{let V=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=g.__webglDepthbuffer[O];i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,B)}}else{let O=y.texture.mipmaps;if(O&&O.length>0?e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),At(g.__webglDepthbuffer,y,!1);else{let V=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,B)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(y,g,L){let O=n.get(y);g!==void 0&&Tt(O.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&re(y)}function C(y){let g=y.texture,L=n.get(y),O=n.get(g);y.addEventListener("dispose",P);let V=y.textures,B=y.isWebGLCubeRenderTarget===!0,st=V.length>1;if(st||(O.__webglTexture===void 0&&(O.__webglTexture=i.createTexture()),O.__version=g.version,o.memory.textures++),B){L.__webglFramebuffer=[];for(let j=0;j<6;j++)if(g.mipmaps&&g.mipmaps.length>0){L.__webglFramebuffer[j]=[];for(let dt=0;dt<g.mipmaps.length;dt++)L.__webglFramebuffer[j][dt]=i.createFramebuffer()}else L.__webglFramebuffer[j]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){L.__webglFramebuffer=[];for(let j=0;j<g.mipmaps.length;j++)L.__webglFramebuffer[j]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(st)for(let j=0,dt=V.length;j<dt;j++){let pt=n.get(V[j]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(y.samples>0&&mt(y)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let j=0;j<V.length;j++){let dt=V[j];L.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[j]);let pt=r.convert(dt.format,dt.colorSpace),Q=r.convert(dt.type),rt=E(dt.internalFormat,pt,Q,dt.colorSpace,y.isXRRenderTarget===!0),Ct=jt(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,rt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,L.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),At(L.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(B){e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture),Nt(i.TEXTURE_CUBE_MAP,g);for(let j=0;j<6;j++)if(g.mipmaps&&g.mipmaps.length>0)for(let dt=0;dt<g.mipmaps.length;dt++)Tt(L.__webglFramebuffer[j][dt],y,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt);else Tt(L.__webglFramebuffer[j],y,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);m(g)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(st){for(let j=0,dt=V.length;j<dt;j++){let pt=V[j],Q=n.get(pt),rt=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(rt=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,Q.__webglTexture),Nt(rt,pt),Tt(L.__webglFramebuffer,y,pt,i.COLOR_ATTACHMENT0+j,rt,0),m(pt)&&u(rt)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(j=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,O.__webglTexture),Nt(j,g),g.mipmaps&&g.mipmaps.length>0)for(let dt=0;dt<g.mipmaps.length;dt++)Tt(L.__webglFramebuffer[dt],y,g,i.COLOR_ATTACHMENT0,j,dt);else Tt(L.__webglFramebuffer,y,g,i.COLOR_ATTACHMENT0,j,0);m(g)&&u(j),e.unbindTexture()}y.depthBuffer&&re(y)}function Zt(y){let g=y.textures;for(let L=0,O=g.length;L<O;L++){let V=g[L];if(m(V)){let B=R(y),st=n.get(V).__webglTexture;e.bindTexture(B,st),u(B),e.unbindTexture()}}}let Et=[],Gt=[];function bt(y){if(y.samples>0){if(mt(y)===!1){let g=y.textures,L=y.width,O=y.height,V=i.COLOR_BUFFER_BIT,B=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=n.get(y),j=g.length>1;if(j)for(let pt=0;pt<g.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,st.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,st.__webglMultisampledFramebuffer);let dt=y.texture.mipmaps;dt&&dt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let pt=0;pt<g.length;pt++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(V|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(V|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,st.__webglColorRenderbuffer[pt]);let Q=n.get(g[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Q,0)}i.blitFramebuffer(0,0,L,O,0,0,L,O,V,i.NEAREST),l===!0&&(Et.length=0,Gt.length=0,Et.push(i.COLOR_ATTACHMENT0+pt),y.depthBuffer&&y.resolveDepthBuffer===!1&&(Et.push(B),Gt.push(B),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Gt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Et))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let pt=0;pt<g.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,st.__webglColorRenderbuffer[pt]);let Q=n.get(g[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,st.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Q,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&l){let g=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function jt(y){return Math.min(s.maxSamples,y.samples)}function mt(y){let g=n.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Lt(y){let g=o.render.frame;h.get(y)!==g&&(h.set(y,g),y.update())}function de(y,g){let L=y.colorSpace,O=y.format,V=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||L!==jn&&L!==Sn&&(Xt.getTransfer(L)===Jt?(O!==Ye||V!==en)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),g}function K(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=W,this.setTexture2D=Z,this.setTexture2DArray=q,this.setTexture3D=it,this.setTextureCube=X,this.rebindTextures=Vt,this.setupRenderTarget=C,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=mt}function K3(i,t){function e(n,s=Sn){let r,o=Xt.getTransfer(s);if(n===en)return i.UNSIGNED_BYTE;if(n===to)return i.UNSIGNED_SHORT_4_4_4_4;if(n===eo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Oa)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Na)return i.BYTE;if(n===Fa)return i.SHORT;if(n===Fi)return i.UNSIGNED_SHORT;if(n===Qr)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===cn)return i.FLOAT;if(n===Oi)return i.HALF_FLOAT;if(n===Ba)return i.ALPHA;if(n===za)return i.RGB;if(n===Ye)return i.RGBA;if(n===Ci)return i.DEPTH_COMPONENT;if(n===zi)return i.DEPTH_STENCIL;if(n===ka)return i.RED;if(n===no)return i.RED_INTEGER;if(n===Va)return i.RG;if(n===io)return i.RG_INTEGER;if(n===so)return i.RGBA_INTEGER;if(n===Rs||n===Is||n===Ps||n===Ds)if(o===Jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Rs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Is)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ps)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ds)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Rs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Is)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ps)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ds)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ro||n===oo||n===ao||n===lo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===co||n===ho||n===uo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===co||n===ho)return o===Jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fo||n===po||n===mo||n===go||n===_o||n===xo||n===yo||n===vo||n===Mo||n===So||n===bo||n===Eo||n===To||n===wo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===po)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===go)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_o)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===So)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Eo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===To)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wo)return o===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ls||n===Ao||n===Co)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ls)return o===Jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ao)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Co)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ha||n===Ro||n===Io||n===Po)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ls)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ro)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Po)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Fo=class extends Ne{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}},j3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q3=`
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

}`,d2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Fo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new tn({vertexShader:j3,fragmentShader:Q3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new _s(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},f2=class extends rn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,_=null,x=new d2,m={},u=e.getContextAttributes(),R=null,E=null,M=[],w=[],T=new _t,P=null,I=new Ae;I.viewport=new he;let b=new Ae;b.viewport=new he;let S=[I,b],A=new kr,W=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let lt=M[Y];return lt===void 0&&(lt=new Di,M[Y]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(Y){let lt=M[Y];return lt===void 0&&(lt=new Di,M[Y]=lt),lt.getGripSpace()},this.getHand=function(Y){let lt=M[Y];return lt===void 0&&(lt=new Di,M[Y]=lt),lt.getHandSpace()};function G(Y){let lt=w.indexOf(Y.inputSource);if(lt===-1)return;let $=M[lt];$!==void 0&&($.update(Y.inputSource,Y.frame,c||o),$.dispatchEvent({type:Y.type,data:Y.inputSource}))}function Z(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",q);for(let Y=0;Y<M.length;Y++){let lt=w[Y];lt!==null&&(w[Y]=null,M[Y].disconnect(lt))}W=null,H=null,x.reset();for(let Y in m)delete m[Y];t.setRenderTarget(R),p=null,f=null,d=null,s=null,E=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",q),u.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(T),typeof XRWebGLBinding<"u"&&(d=new XRWebGLBinding(s,e)),d!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,Tt=null,At=null;u.depth&&(At=u.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=u.stencil?zi:Ci,Tt=u.stencil?Bi:Vn);let Dt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};f=d.createProjectionLayer(Dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),E=new on(f.textureWidth,f.textureHeight,{format:Ye,type:en,depthTexture:new ps(f.textureWidth,f.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:u.stencil,colorSpace:t.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let $={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,$),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new on(p.framebufferWidth,p.framebufferHeight,{format:Ye,type:en,colorSpace:t.outputColorSpace,stencilBuffer:u.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q(Y){for(let lt=0;lt<Y.removed.length;lt++){let $=Y.removed[lt],Tt=w.indexOf($);Tt>=0&&(w[Tt]=null,M[Tt].disconnect($))}for(let lt=0;lt<Y.added.length;lt++){let $=Y.added[lt],Tt=w.indexOf($);if(Tt===-1){for(let Dt=0;Dt<M.length;Dt++)if(Dt>=w.length){w.push($),Tt=Dt;break}else if(w[Dt]===null){w[Dt]=$,Tt=Dt;break}if(Tt===-1)break}let At=M[Tt];At&&At.connect($)}}let it=new D,X=new D;function at(Y,lt,$){it.setFromMatrixPosition(lt.matrixWorld),X.setFromMatrixPosition($.matrixWorld);let Tt=it.distanceTo(X),At=lt.projectionMatrix.elements,Dt=$.projectionMatrix.elements,re=At[14]/(At[10]-1),Vt=At[14]/(At[10]+1),C=(At[9]+1)/At[5],Zt=(At[9]-1)/At[5],Et=(At[8]-1)/At[0],Gt=(Dt[8]+1)/Dt[0],bt=re*Et,jt=re*Gt,mt=Tt/(-Et+Gt),Lt=mt*-Et;if(lt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Lt),Y.translateZ(mt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),At[10]===-1)Y.projectionMatrix.copy(lt.projectionMatrix),Y.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let de=re+mt,K=Vt+mt,y=bt-Lt,g=jt+(Tt-Lt),L=C*Vt/K*de,O=Zt*Vt/K*de;Y.projectionMatrix.makePerspective(y,g,L,O,de,K),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ft(Y,lt){lt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(lt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let lt=Y.near,$=Y.far;x.texture!==null&&(x.depthNear>0&&(lt=x.depthNear),x.depthFar>0&&($=x.depthFar)),A.near=b.near=I.near=lt,A.far=b.far=I.far=$,(W!==A.near||H!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),W=A.near,H=A.far),A.layers.mask=Y.layers.mask|6,I.layers.mask=A.layers.mask&3,b.layers.mask=A.layers.mask&5;let Tt=Y.parent,At=A.cameras;ft(A,Tt);for(let Dt=0;Dt<At.length;Dt++)ft(At[Dt],Tt);At.length===2?at(A,I,b):A.projectionMatrix.copy(I.projectionMatrix),vt(Y,A,Tt)};function vt(Y,lt,$){$===null?Y.matrix.copy(lt.matrixWorld):(Y.matrix.copy($.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(lt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(lt.projectionMatrix),Y.projectionMatrixInverse.copy(lt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ri*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(A)},this.getCameraTexture=function(Y){return m[Y]};let Nt=null;function te(Y,lt){if(h=lt.getViewerPose(c||o),_=lt,h!==null){let $=h.views;p!==null&&(t.setRenderTargetFramebuffer(E,p.framebuffer),t.setRenderTarget(E));let Tt=!1;$.length!==A.cameras.length&&(A.cameras.length=0,Tt=!0);for(let Vt=0;Vt<$.length;Vt++){let C=$[Vt],Zt=null;if(p!==null)Zt=p.getViewport(C);else{let Gt=d.getViewSubImage(f,C);Zt=Gt.viewport,Vt===0&&(t.setRenderTargetTextures(E,Gt.colorTexture,Gt.depthStencilTexture),t.setRenderTarget(E))}let Et=S[Vt];Et===void 0&&(Et=new Ae,Et.layers.enable(Vt),Et.viewport=new he,S[Vt]=Et),Et.matrix.fromArray(C.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(C.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),Vt===0&&(A.matrix.copy(Et.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),Tt===!0&&A.cameras.push(Et)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){let Vt=d.getDepthInformation($[0]);Vt&&Vt.isValid&&Vt.texture&&x.init(Vt,s.renderState)}if(At&&At.includes("camera-access")&&(t.state.unbindTexture(),d))for(let Vt=0;Vt<$.length;Vt++){let C=$[Vt].camera;if(C){let Zt=m[C];Zt||(Zt=new Fo,m[C]=Zt);let Et=d.getCameraImage(C);Zt.sourceTexture=Et}}}for(let $=0;$<M.length;$++){let Tt=w[$],At=M[$];Tt!==null&&At!==void 0&&At.update(Tt,lt,c||o)}Nt&&Nt(Y,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),_=null}let Wt=new d0;Wt.setAnimationLoop(te),this.setAnimationLoop=function(Y){Nt=Y},this.dispose=function(){}}},hi=new Qe,t7=new oe;function e7(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Ja(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,R,E,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,M)):u.isMeshMatcapMaterial?(r(m,u),_(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),x(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,R,E):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Te&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Te&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let R=t.get(u),E=R.envMap,M=R.envMapRotation;E&&(m.envMap.value=E,hi.copy(M),hi.x*=-1,hi.y*=-1,hi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),m.envMapRotation.value.setFromMatrix4(t7.makeRotationFromEuler(hi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,R,E){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*R,m.scale.value=E*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,R){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Te&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=R.texture,m.transmissionSamplerSize.value.set(R.width,R.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,u){u.matcap&&(m.matcap.value=u.matcap)}function x(m,u){let R=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(R.matrixWorld),m.nearDistance.value=R.shadow.camera.near,m.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function n7(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(R,E){let M=E.program;n.uniformBlockBinding(R,M)}function c(R,E){let M=s[R.id];M===void 0&&(_(R),M=h(R),s[R.id]=M,R.addEventListener("dispose",m));let w=E.program;n.updateUBOMapping(R,w);let T=t.render.frame;r[R.id]!==T&&(f(R),r[R.id]=T)}function h(R){let E=d();R.__bindingPointIndex=E;let M=i.createBuffer(),w=R.__size,T=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,M),M}function d(){for(let R=0;R<a;R++)if(o.indexOf(R)===-1)return o.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(R){let E=s[R.id],M=R.uniforms,w=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,P=M.length;T<P;T++){let I=Array.isArray(M[T])?M[T]:[M[T]];for(let b=0,S=I.length;b<S;b++){let A=I[b];if(p(A,T,b,w)===!0){let W=A.__offset,H=Array.isArray(A.value)?A.value:[A.value],G=0;for(let Z=0;Z<H.length;Z++){let q=H[Z],it=x(q);typeof q=="number"||typeof q=="boolean"?(A.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,W+G,A.__data)):q.isMatrix3?(A.__data[0]=q.elements[0],A.__data[1]=q.elements[1],A.__data[2]=q.elements[2],A.__data[3]=0,A.__data[4]=q.elements[3],A.__data[5]=q.elements[4],A.__data[6]=q.elements[5],A.__data[7]=0,A.__data[8]=q.elements[6],A.__data[9]=q.elements[7],A.__data[10]=q.elements[8],A.__data[11]=0):(q.toArray(A.__data,G),G+=it.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(R,E,M,w){let T=R.value,P=E+"_"+M;if(w[P]===void 0)return typeof T=="number"||typeof T=="boolean"?w[P]=T:w[P]=T.clone(),!0;{let I=w[P];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return w[P]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function _(R){let E=R.uniforms,M=0,w=16;for(let P=0,I=E.length;P<I;P++){let b=Array.isArray(E[P])?E[P]:[E[P]];for(let S=0,A=b.length;S<A;S++){let W=b[S],H=Array.isArray(W.value)?W.value:[W.value];for(let G=0,Z=H.length;G<Z;G++){let q=H[G],it=x(q),X=M%w,at=X%it.boundary,ft=X+at;M+=at,ft!==0&&w-ft<it.storage&&(M+=w-ft),W.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=M,M+=it.storage}}}let T=M%w;return T>0&&(M+=w-T),R.__size=M,R.__cache={},this}function x(R){let E={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(E.boundary=4,E.storage=4):R.isVector2?(E.boundary=8,E.storage=8):R.isVector3||R.isColor?(E.boundary=16,E.storage=12):R.isVector4?(E.boundary=16,E.storage=16):R.isMatrix3?(E.boundary=48,E.storage=48):R.isMatrix4?(E.boundary=64,E.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),E}function m(R){let E=R.target;E.removeEventListener("dispose",m);let M=o.indexOf(E.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function u(){for(let R in s)i.deleteBuffer(s[R]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}var Oo=class{constructor(t={}){let{canvas:e=Bl(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=new Uint32Array(4),x=new Int32Array(4),m=null,u=null,R=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,w=!1;this._outputColorSpace=Ee;let T=0,P=0,I=null,b=-1,S=null,A=new he,W=new he,H=null,G=new zt(0),Z=0,q=e.width,it=e.height,X=1,at=null,ft=null,vt=new he(0,0,q,it),Nt=new he(0,0,q,it),te=!1,Wt=new Li,Y=!1,lt=!1,$=new oe,Tt=new D,At=new he,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function Vt(){return I===null?X:1}let C=n;function Zt(v,N){return e.getContext(v,N)}try{let v={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"179"}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),C===null){let N="webgl2";if(C=Zt(N,v),C===null)throw Zt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let Et,Gt,bt,jt,mt,Lt,de,K,y,g,L,O,V,B,st,j,dt,pt,Q,rt,Ct,Mt,ht,Ot;function U(){Et=new vh(C),Et.init(),Mt=new K3(C,Et),Gt=new fh(C,Et,t,Mt),bt=new J3(C,Et),Gt.reversedDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),jt=new bh(C),mt=new F3,Lt=new $3(C,Et,bt,mt,Gt,Mt,jt),de=new mh(M),K=new yh(M),y=new Rc(C),ht=new uh(C,y),g=new Mh(C,y,jt,ht),L=new Th(C,g,y,jt),Q=new Eh(C,Gt,Lt),j=new ph(mt),O=new N3(M,de,K,Et,Gt,ht,j),V=new e7(M,mt),B=new B3,st=new W3(Et),pt=new hh(M,de,K,bt,L,p,l),dt=new Y3(M,L,Gt),Ot=new n7(C,jt,Gt,bt),rt=new dh(C,Et,jt),Ct=new Sh(C,Et,jt),jt.programs=O.programs,M.capabilities=Gt,M.extensions=Et,M.properties=mt,M.renderLists=B,M.shadowMap=dt,M.state=bt,M.info=jt}U();let nt=new f2(M,C);this.xr=nt,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let v=Et.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Et.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(v){v!==void 0&&(X=v,this.setSize(q,it,!1))},this.getSize=function(v){return v.set(q,it)},this.setSize=function(v,N,z=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=v,it=N,e.width=Math.floor(v*X),e.height=Math.floor(N*X),z===!0&&(e.style.width=v+"px",e.style.height=N+"px"),this.setViewport(0,0,v,N)},this.getDrawingBufferSize=function(v){return v.set(q*X,it*X).floor()},this.setDrawingBufferSize=function(v,N,z){q=v,it=N,X=z,e.width=Math.floor(v*z),e.height=Math.floor(N*z),this.setViewport(0,0,v,N)},this.getCurrentViewport=function(v){return v.copy(A)},this.getViewport=function(v){return v.copy(vt)},this.setViewport=function(v,N,z,k){v.isVector4?vt.set(v.x,v.y,v.z,v.w):vt.set(v,N,z,k),bt.viewport(A.copy(vt).multiplyScalar(X).round())},this.getScissor=function(v){return v.copy(Nt)},this.setScissor=function(v,N,z,k){v.isVector4?Nt.set(v.x,v.y,v.z,v.w):Nt.set(v,N,z,k),bt.scissor(W.copy(Nt).multiplyScalar(X).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(v){bt.setScissorTest(te=v)},this.setOpaqueSort=function(v){at=v},this.setTransparentSort=function(v){ft=v},this.getClearColor=function(v){return v.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor(...arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha(...arguments)},this.clear=function(v=!0,N=!0,z=!0){let k=0;if(v){let F=!1;if(I!==null){let et=I.texture.format;F=et===so||et===io||et===no}if(F){let et=I.texture.type,ut=et===en||et===Vn||et===Fi||et===Bi||et===to||et===eo,yt=pt.getClearColor(),gt=pt.getClearAlpha(),It=yt.r,Pt=yt.g,wt=yt.b;ut?(_[0]=It,_[1]=Pt,_[2]=wt,_[3]=gt,C.clearBufferuiv(C.COLOR,0,_)):(x[0]=It,x[1]=Pt,x[2]=wt,x[3]=gt,C.clearBufferiv(C.COLOR,0,x))}else k|=C.COLOR_BUFFER_BIT}N&&(k|=C.DEPTH_BUFFER_BIT),z&&(k|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),pt.dispose(),B.dispose(),st.dispose(),mt.dispose(),de.dispose(),K.dispose(),L.dispose(),ht.dispose(),Ot.dispose(),O.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",sn),nt.removeEventListener("sessionend",v2),Gn.stop()};function ot(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let v=jt.autoReset,N=dt.enabled,z=dt.autoUpdate,k=dt.needsUpdate,F=dt.type;U(),jt.autoReset=v,dt.enabled=N,dt.autoUpdate=z,dt.needsUpdate=k,dt.type=F}function tt(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function J(v){let N=v.target;N.removeEventListener("dispose",J),St(N)}function St(v){Ut(v),mt.remove(v)}function Ut(v){let N=mt.get(v).programs;N!==void 0&&(N.forEach(function(z){O.releaseProgram(z)}),v.isShaderMaterial&&O.releaseShaderCache(v))}this.renderBufferDirect=function(v,N,z,k,F,et){N===null&&(N=Dt);let ut=F.isMesh&&F.matrixWorld.determinant()<0,yt=S0(v,N,z,k,F);bt.setMaterial(k,ut);let gt=z.index,It=1;if(k.wireframe===!0){if(gt=g.getWireframeAttribute(z),gt===void 0)return;It=2}let Pt=z.drawRange,wt=z.attributes.position,Ht=Pt.start*It,$t=(Pt.start+Pt.count)*It;et!==null&&(Ht=Math.max(Ht,et.start*It),$t=Math.min($t,(et.start+et.count)*It)),gt!==null?(Ht=Math.max(Ht,0),$t=Math.min($t,gt.count)):wt!=null&&(Ht=Math.max(Ht,0),$t=Math.min($t,wt.count));let ue=$t-Ht;if(ue<0||ue===1/0)return;ht.setup(F,k,yt,z,gt);let ne,Qt=rt;if(gt!==null&&(ne=y.get(gt),Qt=Ct,Qt.setIndex(ne)),F.isMesh)k.wireframe===!0?(bt.setLineWidth(k.wireframeLinewidth*Vt()),Qt.setMode(C.LINES)):Qt.setMode(C.TRIANGLES);else if(F.isLine){let Rt=k.linewidth;Rt===void 0&&(Rt=1),bt.setLineWidth(Rt*Vt()),F.isLineSegments?Qt.setMode(C.LINES):F.isLineLoop?Qt.setMode(C.LINE_LOOP):Qt.setMode(C.LINE_STRIP)}else F.isPoints?Qt.setMode(C.POINTS):F.isSprite&&Qt.setMode(C.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Qn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Qt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Et.get("WEBGL_multi_draw"))Qt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Rt=F._multiDrawStarts,ae=F._multiDrawCounts,qt=F._multiDrawCount,Ie=gt?y.get(gt).bytesPerElement:1,fi=mt.get(k).currentProgram.getUniforms();for(let Pe=0;Pe<qt;Pe++)fi.setValue(C,"_gl_DrawID",Pe),Qt.render(Rt[Pe]/Ie,ae[Pe])}else if(F.isInstancedMesh)Qt.renderInstances(Ht,ue,F.count);else if(z.isInstancedBufferGeometry){let Rt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,ae=Math.min(z.instanceCount,Rt);Qt.renderInstances(Ht,ue,ae)}else Qt.render(Ht,ue)};function ee(v,N,z){v.transparent===!0&&v.side===ln&&v.forceSinglePass===!1?(v.side=Te,v.needsUpdate=!0,zs(v,N,z),v.side=xn,v.needsUpdate=!0,zs(v,N,z),v.side=ln):zs(v,N,z)}this.compile=function(v,N,z=null){z===null&&(z=v),u=st.get(z),u.init(N),E.push(u),z.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),v!==z&&v.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),u.setupLights();let k=new Set;return v.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let et=F.material;if(et)if(Array.isArray(et))for(let ut=0;ut<et.length;ut++){let yt=et[ut];ee(yt,z,F),k.add(yt)}else ee(et,z,F),k.add(et)}),u=E.pop(),k},this.compileAsync=function(v,N,z=null){let k=this.compile(v,N,z);return new Promise(F=>{function et(){if(k.forEach(function(ut){mt.get(ut).currentProgram.isReady()&&k.delete(ut)}),k.size===0){F(v);return}setTimeout(et,10)}Et.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let Yt=null;function un(v){Yt&&Yt(v)}function sn(){Gn.stop()}function v2(){Gn.start()}let Gn=new d0;Gn.setAnimationLoop(un),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(v){Yt=v,nt.setAnimationLoop(v),v===null?Gn.stop():Gn.start()},nt.addEventListener("sessionstart",sn),nt.addEventListener("sessionend",v2),this.render=function(v,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(N),N=nt.getCamera()),v.isScene===!0&&v.onBeforeRender(M,v,N,I),u=st.get(v,E.length),u.init(N),E.push(u),$.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Wt.setFromProjectionMatrix($,Ke,N.reversedDepth),lt=this.localClippingEnabled,Y=j.init(this.clippingPlanes,lt),m=B.get(v,R.length),m.init(),R.push(m),nt.enabled===!0&&nt.isPresenting===!0){let et=M.xr.getDepthSensingMesh();et!==null&&Wo(et,N,-1/0,M.sortObjects)}Wo(v,N,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(at,ft),re=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,re&&pt.addToRenderList(m,v),this.info.render.frame++,Y===!0&&j.beginShadows();let z=u.state.shadowsArray;dt.render(z,v,N),Y===!0&&j.endShadows(),this.info.autoReset===!0&&this.info.reset();let k=m.opaque,F=m.transmissive;if(u.setupLights(),N.isArrayCamera){let et=N.cameras;if(F.length>0)for(let ut=0,yt=et.length;ut<yt;ut++){let gt=et[ut];S2(k,F,v,gt)}re&&pt.render(v);for(let ut=0,yt=et.length;ut<yt;ut++){let gt=et[ut];M2(m,v,gt,gt.viewport)}}else F.length>0&&S2(k,F,v,N),re&&pt.render(v),M2(m,v,N);I!==null&&P===0&&(Lt.updateMultisampleRenderTarget(I),Lt.updateRenderTargetMipmap(I)),v.isScene===!0&&v.onAfterRender(M,v,N),ht.resetDefaultState(),b=-1,S=null,E.pop(),E.length>0?(u=E[E.length-1],Y===!0&&j.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,R.pop(),R.length>0?m=R[R.length-1]:m=null};function Wo(v,N,z,k){if(v.visible===!1)return;if(v.layers.test(N.layers)){if(v.isGroup)z=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(N);else if(v.isLight)u.pushLight(v),v.castShadow&&u.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||Wt.intersectsSprite(v)){k&&At.setFromMatrixPosition(v.matrixWorld).applyMatrix4($);let ut=L.update(v),yt=v.material;yt.visible&&m.push(v,ut,yt,z,At.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||Wt.intersectsObject(v))){let ut=L.update(v),yt=v.material;if(k&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),At.copy(v.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),At.copy(ut.boundingSphere.center)),At.applyMatrix4(v.matrixWorld).applyMatrix4($)),Array.isArray(yt)){let gt=ut.groups;for(let It=0,Pt=gt.length;It<Pt;It++){let wt=gt[It],Ht=yt[wt.materialIndex];Ht&&Ht.visible&&m.push(v,ut,Ht,z,At.z,wt)}}else yt.visible&&m.push(v,ut,yt,z,At.z,null)}}let et=v.children;for(let ut=0,yt=et.length;ut<yt;ut++)Wo(et[ut],N,z,k)}function M2(v,N,z,k){let F=v.opaque,et=v.transmissive,ut=v.transparent;u.setupLightsView(z),Y===!0&&j.setGlobalState(M.clippingPlanes,z),k&&bt.viewport(A.copy(k)),F.length>0&&Bs(F,N,z),et.length>0&&Bs(et,N,z),ut.length>0&&Bs(ut,N,z),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function S2(v,N,z,k){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[k.id]===void 0&&(u.state.transmissionRenderTarget[k.id]=new on(1,1,{generateMipmaps:!0,type:Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float")?Oi:en,minFilter:kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xt.workingColorSpace}));let et=u.state.transmissionRenderTarget[k.id],ut=k.viewport||A;et.setSize(ut.z*M.transmissionResolutionScale,ut.w*M.transmissionResolutionScale);let yt=M.getRenderTarget(),gt=M.getActiveCubeFace(),It=M.getActiveMipmapLevel();M.setRenderTarget(et),M.getClearColor(G),Z=M.getClearAlpha(),Z<1&&M.setClearColor(16777215,.5),M.clear(),re&&pt.render(z);let Pt=M.toneMapping;M.toneMapping=Mn;let wt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),u.setupLightsView(k),Y===!0&&j.setGlobalState(M.clippingPlanes,k),Bs(v,z,k),Lt.updateMultisampleRenderTarget(et),Lt.updateRenderTargetMipmap(et),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let $t=0,ue=N.length;$t<ue;$t++){let ne=N[$t],Qt=ne.object,Rt=ne.geometry,ae=ne.material,qt=ne.group;if(ae.side===ln&&Qt.layers.test(k.layers)){let Ie=ae.side;ae.side=Te,ae.needsUpdate=!0,b2(Qt,z,k,Rt,ae,qt),ae.side=Ie,ae.needsUpdate=!0,Ht=!0}}Ht===!0&&(Lt.updateMultisampleRenderTarget(et),Lt.updateRenderTargetMipmap(et))}M.setRenderTarget(yt,gt,It),M.setClearColor(G,Z),wt!==void 0&&(k.viewport=wt),M.toneMapping=Pt}function Bs(v,N,z){let k=N.isScene===!0?N.overrideMaterial:null;for(let F=0,et=v.length;F<et;F++){let ut=v[F],yt=ut.object,gt=ut.geometry,It=ut.group,Pt=ut.material;Pt.allowOverride===!0&&k!==null&&(Pt=k),yt.layers.test(z.layers)&&b2(yt,N,z,gt,Pt,It)}}function b2(v,N,z,k,F,et){v.onBeforeRender(M,N,z,k,F,et),v.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),F.onBeforeRender(M,N,z,k,v,et),F.transparent===!0&&F.side===ln&&F.forceSinglePass===!1?(F.side=Te,F.needsUpdate=!0,M.renderBufferDirect(z,N,k,F,v,et),F.side=xn,F.needsUpdate=!0,M.renderBufferDirect(z,N,k,F,v,et),F.side=ln):M.renderBufferDirect(z,N,k,F,v,et),v.onAfterRender(M,N,z,k,F,et)}function zs(v,N,z){N.isScene!==!0&&(N=Dt);let k=mt.get(v),F=u.state.lights,et=u.state.shadowsArray,ut=F.state.version,yt=O.getParameters(v,F.state,et,N,z),gt=O.getProgramCacheKey(yt),It=k.programs;k.environment=v.isMeshStandardMaterial?N.environment:null,k.fog=N.fog,k.envMap=(v.isMeshStandardMaterial?K:de).get(v.envMap||k.environment),k.envMapRotation=k.environment!==null&&v.envMap===null?N.environmentRotation:v.envMapRotation,It===void 0&&(v.addEventListener("dispose",J),It=new Map,k.programs=It);let Pt=It.get(gt);if(Pt!==void 0){if(k.currentProgram===Pt&&k.lightsStateVersion===ut)return T2(v,yt),Pt}else yt.uniforms=O.getUniforms(v),v.onBeforeCompile(yt,M),Pt=O.acquireProgram(yt,gt),It.set(gt,Pt),k.uniforms=yt.uniforms;let wt=k.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(wt.clippingPlanes=j.uniform),T2(v,yt),k.needsLights=E0(v),k.lightsStateVersion=ut,k.needsLights&&(wt.ambientLightColor.value=F.state.ambient,wt.lightProbe.value=F.state.probe,wt.directionalLights.value=F.state.directional,wt.directionalLightShadows.value=F.state.directionalShadow,wt.spotLights.value=F.state.spot,wt.spotLightShadows.value=F.state.spotShadow,wt.rectAreaLights.value=F.state.rectArea,wt.ltc_1.value=F.state.rectAreaLTC1,wt.ltc_2.value=F.state.rectAreaLTC2,wt.pointLights.value=F.state.point,wt.pointLightShadows.value=F.state.pointShadow,wt.hemisphereLights.value=F.state.hemi,wt.directionalShadowMap.value=F.state.directionalShadowMap,wt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,wt.spotShadowMap.value=F.state.spotShadowMap,wt.spotLightMatrix.value=F.state.spotLightMatrix,wt.spotLightMap.value=F.state.spotLightMap,wt.pointShadowMap.value=F.state.pointShadowMap,wt.pointShadowMatrix.value=F.state.pointShadowMatrix),k.currentProgram=Pt,k.uniformsList=null,Pt}function E2(v){if(v.uniformsList===null){let N=v.currentProgram.getUniforms();v.uniformsList=Gi.seqWithValue(N.seq,v.uniforms)}return v.uniformsList}function T2(v,N){let z=mt.get(v);z.outputColorSpace=N.outputColorSpace,z.batching=N.batching,z.batchingColor=N.batchingColor,z.instancing=N.instancing,z.instancingColor=N.instancingColor,z.instancingMorph=N.instancingMorph,z.skinning=N.skinning,z.morphTargets=N.morphTargets,z.morphNormals=N.morphNormals,z.morphColors=N.morphColors,z.morphTargetsCount=N.morphTargetsCount,z.numClippingPlanes=N.numClippingPlanes,z.numIntersection=N.numClipIntersection,z.vertexAlphas=N.vertexAlphas,z.vertexTangents=N.vertexTangents,z.toneMapping=N.toneMapping}function S0(v,N,z,k,F){N.isScene!==!0&&(N=Dt),Lt.resetTextureUnits();let et=N.fog,ut=k.isMeshStandardMaterial?N.environment:null,yt=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:jn,gt=(k.isMeshStandardMaterial?K:de).get(k.envMap||ut),It=k.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Pt=!!z.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),wt=!!z.morphAttributes.position,Ht=!!z.morphAttributes.normal,$t=!!z.morphAttributes.color,ue=Mn;k.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(ue=M.toneMapping);let ne=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Qt=ne!==void 0?ne.length:0,Rt=mt.get(k),ae=u.state.lights;if(Y===!0&&(lt===!0||v!==S)){let Se=v===S&&k.id===b;j.setState(k,v,Se)}let qt=!1;k.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==ae.state.version||Rt.outputColorSpace!==yt||F.isBatchedMesh&&Rt.batching===!1||!F.isBatchedMesh&&Rt.batching===!0||F.isBatchedMesh&&Rt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Rt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Rt.instancing===!1||!F.isInstancedMesh&&Rt.instancing===!0||F.isSkinnedMesh&&Rt.skinning===!1||!F.isSkinnedMesh&&Rt.skinning===!0||F.isInstancedMesh&&Rt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Rt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Rt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Rt.instancingMorph===!1&&F.morphTexture!==null||Rt.envMap!==gt||k.fog===!0&&Rt.fog!==et||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==j.numPlanes||Rt.numIntersection!==j.numIntersection)||Rt.vertexAlphas!==It||Rt.vertexTangents!==Pt||Rt.morphTargets!==wt||Rt.morphNormals!==Ht||Rt.morphColors!==$t||Rt.toneMapping!==ue||Rt.morphTargetsCount!==Qt)&&(qt=!0):(qt=!0,Rt.__version=k.version);let Ie=Rt.currentProgram;qt===!0&&(Ie=zs(k,N,F));let fi=!1,Pe=!1,qi=!1,le=Ie.getUniforms(),ke=Rt.uniforms;if(bt.useProgram(Ie.program)&&(fi=!0,Pe=!0,qi=!0),k.id!==b&&(b=k.id,Pe=!0),fi||S!==v){bt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),le.setValue(C,"projectionMatrix",v.projectionMatrix),le.setValue(C,"viewMatrix",v.matrixWorldInverse);let we=le.map.cameraPosition;we!==void 0&&we.setValue(C,Tt.setFromMatrixPosition(v.matrixWorld)),Gt.logarithmicDepthBuffer&&le.setValue(C,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&le.setValue(C,"isOrthographic",v.isOrthographicCamera===!0),S!==v&&(S=v,Pe=!0,qi=!0)}if(F.isSkinnedMesh){le.setOptional(C,F,"bindMatrix"),le.setOptional(C,F,"bindMatrixInverse");let Se=F.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),le.setValue(C,"boneTexture",Se.boneTexture,Lt))}F.isBatchedMesh&&(le.setOptional(C,F,"batchingTexture"),le.setValue(C,"batchingTexture",F._matricesTexture,Lt),le.setOptional(C,F,"batchingIdTexture"),le.setValue(C,"batchingIdTexture",F._indirectTexture,Lt),le.setOptional(C,F,"batchingColorTexture"),F._colorsTexture!==null&&le.setValue(C,"batchingColorTexture",F._colorsTexture,Lt));let Ve=z.morphAttributes;if((Ve.position!==void 0||Ve.normal!==void 0||Ve.color!==void 0)&&Q.update(F,z,Ie),(Pe||Rt.receiveShadow!==F.receiveShadow)&&(Rt.receiveShadow=F.receiveShadow,le.setValue(C,"receiveShadow",F.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(ke.envMap.value=gt,ke.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&N.environment!==null&&(ke.envMapIntensity.value=N.environmentIntensity),Pe&&(le.setValue(C,"toneMappingExposure",M.toneMappingExposure),Rt.needsLights&&b0(ke,qi),et&&k.fog===!0&&V.refreshFogUniforms(ke,et),V.refreshMaterialUniforms(ke,k,X,it,u.state.transmissionRenderTarget[v.id]),Gi.upload(C,E2(Rt),ke,Lt)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Gi.upload(C,E2(Rt),ke,Lt),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&le.setValue(C,"center",F.center),le.setValue(C,"modelViewMatrix",F.modelViewMatrix),le.setValue(C,"normalMatrix",F.normalMatrix),le.setValue(C,"modelMatrix",F.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let Se=k.uniformsGroups;for(let we=0,Xo=Se.length;we<Xo;we++){let Wn=Se[we];Ot.update(Wn,Ie),Ot.bind(Wn,Ie)}}return Ie}function b0(v,N){v.ambientLightColor.needsUpdate=N,v.lightProbe.needsUpdate=N,v.directionalLights.needsUpdate=N,v.directionalLightShadows.needsUpdate=N,v.pointLights.needsUpdate=N,v.pointLightShadows.needsUpdate=N,v.spotLights.needsUpdate=N,v.spotLightShadows.needsUpdate=N,v.rectAreaLights.needsUpdate=N,v.hemisphereLights.needsUpdate=N}function E0(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(v,N,z){let k=mt.get(v);k.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),mt.get(v.texture).__webglTexture=N,mt.get(v.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:z,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,N){let z=mt.get(v);z.__webglFramebuffer=N,z.__useDefaultFramebuffer=N===void 0};let T0=C.createFramebuffer();this.setRenderTarget=function(v,N=0,z=0){I=v,T=N,P=z;let k=!0,F=null,et=!1,ut=!1;if(v){let gt=mt.get(v);if(gt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(C.FRAMEBUFFER,null),k=!1;else if(gt.__webglFramebuffer===void 0)Lt.setupRenderTarget(v);else if(gt.__hasExternalTextures)Lt.rebindTextures(v,mt.get(v.texture).__webglTexture,mt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let wt=v.depthTexture;if(gt.__boundDepthTexture!==wt){if(wt!==null&&mt.has(wt)&&(v.width!==wt.image.width||v.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Lt.setupDepthRenderbuffer(v)}}let It=v.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(ut=!0);let Pt=mt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Pt[N])?F=Pt[N][z]:F=Pt[N],et=!0):v.samples>0&&Lt.useMultisampledRTT(v)===!1?F=mt.get(v).__webglMultisampledFramebuffer:Array.isArray(Pt)?F=Pt[z]:F=Pt,A.copy(v.viewport),W.copy(v.scissor),H=v.scissorTest}else A.copy(vt).multiplyScalar(X).floor(),W.copy(Nt).multiplyScalar(X).floor(),H=te;if(z!==0&&(F=T0),bt.bindFramebuffer(C.FRAMEBUFFER,F)&&k&&bt.drawBuffers(v,F),bt.viewport(A),bt.scissor(W),bt.setScissorTest(H),et){let gt=mt.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+N,gt.__webglTexture,z)}else if(ut){let gt=N;for(let It=0;It<v.textures.length;It++){let Pt=mt.get(v.textures[It]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+It,Pt.__webglTexture,z,gt)}}else if(v!==null&&z!==0){let gt=mt.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,gt.__webglTexture,z)}b=-1},this.readRenderTargetPixels=function(v,N,z,k,F,et,ut,yt=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=mt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ut!==void 0&&(gt=gt[ut]),gt){bt.bindFramebuffer(C.FRAMEBUFFER,gt);try{let It=v.textures[yt],Pt=It.format,wt=It.type;if(!Gt.textureFormatReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=v.width-k&&z>=0&&z<=v.height-F&&(v.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+yt),C.readPixels(N,z,k,F,Mt.convert(Pt),Mt.convert(wt),et))}finally{let It=I!==null?mt.get(I).__webglFramebuffer:null;bt.bindFramebuffer(C.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(v,N,z,k,F,et,ut,yt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=mt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&ut!==void 0&&(gt=gt[ut]),gt)if(N>=0&&N<=v.width-k&&z>=0&&z<=v.height-F){bt.bindFramebuffer(C.FRAMEBUFFER,gt);let It=v.textures[yt],Pt=It.format,wt=It.type;if(!Gt.textureFormatReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ht=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ht),C.bufferData(C.PIXEL_PACK_BUFFER,et.byteLength,C.STREAM_READ),v.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+yt),C.readPixels(N,z,k,F,Mt.convert(Pt),Mt.convert(wt),0);let $t=I!==null?mt.get(I).__webglFramebuffer:null;bt.bindFramebuffer(C.FRAMEBUFFER,$t);let ue=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await zl(C,ue,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ht),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,et),C.deleteBuffer(Ht),C.deleteSync(ue),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,N=null,z=0){let k=Math.pow(2,-z),F=Math.floor(v.image.width*k),et=Math.floor(v.image.height*k),ut=N!==null?N.x:0,yt=N!==null?N.y:0;Lt.setTexture2D(v,0),C.copyTexSubImage2D(C.TEXTURE_2D,z,0,0,ut,yt,F,et),bt.unbindTexture()};let w0=C.createFramebuffer(),A0=C.createFramebuffer();this.copyTextureToTexture=function(v,N,z=null,k=null,F=0,et=null){et===null&&(F!==0?(Qn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=F,F=0):et=0);let ut,yt,gt,It,Pt,wt,Ht,$t,ue,ne=v.isCompressedTexture?v.mipmaps[et]:v.image;if(z!==null)ut=z.max.x-z.min.x,yt=z.max.y-z.min.y,gt=z.isBox3?z.max.z-z.min.z:1,It=z.min.x,Pt=z.min.y,wt=z.isBox3?z.min.z:0;else{let Ve=Math.pow(2,-F);ut=Math.floor(ne.width*Ve),yt=Math.floor(ne.height*Ve),v.isDataArrayTexture?gt=ne.depth:v.isData3DTexture?gt=Math.floor(ne.depth*Ve):gt=1,It=0,Pt=0,wt=0}k!==null?(Ht=k.x,$t=k.y,ue=k.z):(Ht=0,$t=0,ue=0);let Qt=Mt.convert(N.format),Rt=Mt.convert(N.type),ae;N.isData3DTexture?(Lt.setTexture3D(N,0),ae=C.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Lt.setTexture2DArray(N,0),ae=C.TEXTURE_2D_ARRAY):(Lt.setTexture2D(N,0),ae=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,N.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,N.unpackAlignment);let qt=C.getParameter(C.UNPACK_ROW_LENGTH),Ie=C.getParameter(C.UNPACK_IMAGE_HEIGHT),fi=C.getParameter(C.UNPACK_SKIP_PIXELS),Pe=C.getParameter(C.UNPACK_SKIP_ROWS),qi=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ne.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ne.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,It),C.pixelStorei(C.UNPACK_SKIP_ROWS,Pt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,wt);let le=v.isDataArrayTexture||v.isData3DTexture,ke=N.isDataArrayTexture||N.isData3DTexture;if(v.isDepthTexture){let Ve=mt.get(v),Se=mt.get(N),we=mt.get(Ve.__renderTarget),Xo=mt.get(Se.__renderTarget);bt.bindFramebuffer(C.READ_FRAMEBUFFER,we.__webglFramebuffer),bt.bindFramebuffer(C.DRAW_FRAMEBUFFER,Xo.__webglFramebuffer);for(let Wn=0;Wn<gt;Wn++)le&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,mt.get(v).__webglTexture,F,wt+Wn),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,mt.get(N).__webglTexture,et,ue+Wn)),C.blitFramebuffer(It,Pt,ut,yt,Ht,$t,ut,yt,C.DEPTH_BUFFER_BIT,C.NEAREST);bt.bindFramebuffer(C.READ_FRAMEBUFFER,null),bt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(F!==0||v.isRenderTargetTexture||mt.has(v)){let Ve=mt.get(v),Se=mt.get(N);bt.bindFramebuffer(C.READ_FRAMEBUFFER,w0),bt.bindFramebuffer(C.DRAW_FRAMEBUFFER,A0);for(let we=0;we<gt;we++)le?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ve.__webglTexture,F,wt+we):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ve.__webglTexture,F),ke?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Se.__webglTexture,et,ue+we):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Se.__webglTexture,et),F!==0?C.blitFramebuffer(It,Pt,ut,yt,Ht,$t,ut,yt,C.COLOR_BUFFER_BIT,C.NEAREST):ke?C.copyTexSubImage3D(ae,et,Ht,$t,ue+we,It,Pt,ut,yt):C.copyTexSubImage2D(ae,et,Ht,$t,It,Pt,ut,yt);bt.bindFramebuffer(C.READ_FRAMEBUFFER,null),bt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else ke?v.isDataTexture||v.isData3DTexture?C.texSubImage3D(ae,et,Ht,$t,ue,ut,yt,gt,Qt,Rt,ne.data):N.isCompressedArrayTexture?C.compressedTexSubImage3D(ae,et,Ht,$t,ue,ut,yt,gt,Qt,ne.data):C.texSubImage3D(ae,et,Ht,$t,ue,ut,yt,gt,Qt,Rt,ne):v.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,et,Ht,$t,ut,yt,Qt,Rt,ne.data):v.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,et,Ht,$t,ne.width,ne.height,Qt,ne.data):C.texSubImage2D(C.TEXTURE_2D,et,Ht,$t,ut,yt,Qt,Rt,ne);C.pixelStorei(C.UNPACK_ROW_LENGTH,qt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ie),C.pixelStorei(C.UNPACK_SKIP_PIXELS,fi),C.pixelStorei(C.UNPACK_SKIP_ROWS,Pe),C.pixelStorei(C.UNPACK_SKIP_IMAGES,qi),et===0&&N.generateMipmaps&&C.generateMipmap(ae),bt.unbindTexture()},this.copyTextureToTexture3D=function(v,N,z=null,k=null,F=0){return Qn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(v,N,z,k,F)},this.initRenderTarget=function(v){mt.get(v).__webglFramebuffer===void 0&&Lt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Lt.setTextureCube(v,0):v.isData3DTexture?Lt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Lt.setTexture2DArray(v,0):Lt.setTexture2D(v,0),bt.unbindTexture()},this.resetState=function(){T=0,P=0,I=null,bt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ke}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Xt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xt._getUnpackColorSpace()}};var _0={type:"change"},g2={type:"start"},y0={type:"end"},zo=new Un,x0=new Ge,s7=Math.cos(70*Ya.DEG2RAD),ge=new D,Re=2*Math.PI,Kt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},m2=1e-6,ko=class extends ws{constructor(t,e=null){super(t,e),this.state=Kt.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Bn.ROTATE,MIDDLE:Bn.DOLLY,RIGHT:Bn.PAN},this.touches={ONE:zn.ROTATE,TWO:zn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new qe,this._lastTargetPosition=new D,this._quat=new qe().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ni,this._sphericalDelta=new Ni,this._scale=1,this._panOffset=new D,this._rotateStart=new _t,this._rotateEnd=new _t,this._rotateDelta=new _t,this._panStart=new _t,this._panEnd=new _t,this._panDelta=new _t,this._dollyStart=new _t,this._dollyEnd=new _t,this._dollyDelta=new _t,this._dollyDirection=new D,this._mouse=new _t,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=o7.bind(this),this._onPointerDown=r7.bind(this),this._onPointerUp=a7.bind(this),this._onContextMenu=p7.bind(this),this._onMouseWheel=h7.bind(this),this._onKeyDown=u7.bind(this),this._onTouchStart=d7.bind(this),this._onTouchMove=f7.bind(this),this._onMouseDown=l7.bind(this),this._onMouseMove=c7.bind(this),this._interceptControlDown=m7.bind(this),this._interceptControlUp=g7.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(_0),this.update(),this.state=Kt.NONE}update(t=null){let e=this.object.position;ge.copy(e).sub(this.target),ge.applyQuaternion(this._quat),this._spherical.setFromVector3(ge),this.autoRotate&&this.state===Kt.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Re:n>Math.PI&&(n-=Re),s<-Math.PI?s+=Re:s>Math.PI&&(s-=Re),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(ge.setFromSpherical(this._spherical),ge.applyQuaternion(this._quatInverse),e.copy(this.target).add(ge),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=ge.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=ge.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(zo.origin.copy(this.object.position),zo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(zo.direction))<s7?this.object.lookAt(this.target):(x0.setFromNormalAndCoplanarPoint(this.object.up,this.target),zo.intersectPlane(x0,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>m2||8*(1-this._lastQuaternion.dot(this.object.quaternion))>m2||this._lastTargetPosition.distanceToSquared(this.target)>m2?(this.dispatchEvent(_0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Re/60*this.autoRotateSpeed*t:Re/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ge.setFromMatrixColumn(e,0),ge.multiplyScalar(-t),this._panOffset.add(ge)}_panUp(t,e){this.screenSpacePanning===!0?ge.setFromMatrixColumn(e,1):(ge.setFromMatrixColumn(e,0),ge.crossVectors(this.object.up,ge)),ge.multiplyScalar(t),this._panOffset.add(ge)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ge.copy(s).sub(this.target);let r=ge.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Re*this._rotateDelta.x/e.clientHeight),this._rotateUp(Re*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Re*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Re*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Re*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Re*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Re*this._rotateDelta.x/e.clientHeight),this._rotateUp(Re*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new _t,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function r7(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function o7(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function a7(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(y0),this.state=Kt.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function l7(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Bn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Kt.DOLLY;break;case Bn.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Kt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Kt.ROTATE}break;case Bn.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Kt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Kt.PAN}break;default:this.state=Kt.NONE}this.state!==Kt.NONE&&this.dispatchEvent(g2)}function c7(i){switch(this.state){case Kt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Kt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Kt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function h7(i){this.enabled===!1||this.enableZoom===!1||this.state!==Kt.NONE||(i.preventDefault(),this.dispatchEvent(g2),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(y0))}function u7(i){this.enabled!==!1&&this._handleKeyDown(i)}function d7(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case zn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Kt.TOUCH_ROTATE;break;case zn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Kt.TOUCH_PAN;break;default:this.state=Kt.NONE}break;case 2:switch(this.touches.TWO){case zn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Kt.TOUCH_DOLLY_PAN;break;case zn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Kt.TOUCH_DOLLY_ROTATE;break;default:this.state=Kt.NONE}break;default:this.state=Kt.NONE}this.state!==Kt.NONE&&this.dispatchEvent(g2)}function f7(i){switch(this._trackPointer(i),this.state){case Kt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Kt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Kt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Kt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Kt.NONE}}function p7(i){this.enabled!==!1&&i.preventDefault()}function m7(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function g7(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var nn={runs:{normal:[[.04972,26.80526,2704.92297,74.90159,120.42887,80.12865,50.07636,2633.39456,24.21008,50.28661,3101.97778,65.74331,231.48129,341.3347,94.6159,77.37942,22.0199,47.68148,41.70979,18.33506],[.09972,26.64591,2704.70874,74.77483,120.39359,80.113,50.8122,2633.26476,26.23847,51.6978,3101.88847,65.73823,231.96801,341.20248,94.57501,76.96391,22.02174,47.32911,40.8095,22.72075],[.14972,26.97796,2704.97629,76.05686,120.42487,80.05045,51.24372,2633.29623,26.942,49.6983,3101.63398,65.71791,229.49362,341.36702,94.65179,77.48801,22.55552,47.43399,41.77246,16.16869],[.19972,26.98958,2707.73337,74.97111,120.34668,80.39334,50.4558,2636.69056,26.14806,50.59918,3103.19741,65.76933,229.32446,341.8733,94.4509,77.57187,22.62741,47.54407,39.694,18.91073],[.24972,26.95044,2705.45281,74.16803,120.42138,80.40189,49.53733,2634.72017,26.01987,48.67647,3103.98512,65.81919,231.9695,341.39809,94.61555,77.41438,22.38603,47.32256,42.09817,19.75377],[.29972,26.6764,2702.36843,75.23036,120.38201,80.09268,48.64837,2631.20907,25.6545,50.38176,3100.72858,65.82467,229.43194,340.87796,94.57085,77.12727,21.99037,47.55569,40.52038,19.2088],[.34972,27.03554,2701.50243,74.03274,120.42277,79.91123,51.79615,2630.10872,26.36169,48.23758,3100.19932,65.77187,230.59011,340.86737,94.65643,76.61766,21.92929,47.37734,41.64401,16.1161],[.39972,26.71367,2701.54905,74.46183,120.38963,79.83914,50.07373,2630.52221,25.86101,48.66614,3099.14159,65.69491,229.8803,341.35474,94.6071,77.02734,22.06324,47.4164,40.38403,18.0314],[.44972,26.57378,2702.01184,74.42388,120.39385,79.94259,50.33569,2630.96178,25.9849,49.54508,3098.47546,65.63902,233.5791,341.21882,94.62119,77.43606,22.46738,47.41252,40.94282,19.11319],[.49972,26.49887,2704.42205,75.15565,120.38899,80.26532,50.16007,2633.90089,25.81928,50.4029,3100.5444,65.68934,230.19318,341.11514,94.66385,77.43507,22.55067,47.58944,40.96881,17.86695],[.54972,26.6678,2706.48002,75.51774,120.39822,80.3651,49.55921,2636.09768,24.21946,51.44973,3103.33354,65.75936,232.55622,340.98707,94.66701,77.58073,22.61911,47.54844,40.98906,19.12216],[.59972,27.11857,2704.9136,74.72775,120.38986,80.14949,50.32702,2634.08333,25.69492,50.67184,3102.32285,65.80859,231.72491,341.39559,94.63886,77.07855,22.14062,47.94335,40.92646,16.73454],[.64972,26.91238,2702.87111,75.45102,120.42039,79.99735,50.52358,2631.45927,24.94379,50.85087,3101.1225,65.77817,230.88328,341.14946,94.66463,76.91279,22.0687,47.95895,41.49113,20.41945],[.69972,27.26029,2701.66488,75.05222,120.41166,80.0992,49.69049,2631.21567,25.24729,50.72141,3100.54562,65.76813,230.75677,341.03106,94.50561,77.37915,22.25882,48.00743,41.49327,17.04942],[.74972,26.96717,2703.93272,74.64906,120.40865,80.22126,48.17809,2632.44343,24.85364,49.11746,3102.69546,65.78005,231.06612,340.38988,94.51056,77.39642,22.05631,48.04551,40.87523,17.42189],[.79972,26.76398,2703.53454,73.52307,120.43125,80.03703,51.53835,2631.93129,27.48738,47.97818,3102.91111,65.7877,232.79283,340.87245,94.59029,76.93105,21.86916,47.69843,42.00571,15.44654],[.84972,26.87369,2703.84501,76.09225,120.37857,80.12474,50.48246,2633.03386,27.93165,50.56175,3101.85889,65.77081,230.53686,340.99671,94.57663,77.39711,22.09968,47.7817,40.92449,17.00525],[.89972,26.82378,2705.85894,74.28105,120.43433,80.39736,48.84017,2634.82136,25.21261,49.80405,3102.70553,65.80747,230.09822,340.72649,94.4711,77.51979,21.99526,47.57416,41.50423,18.84435],[.94972,27.06171,2704.42047,74.74865,120.36834,80.16729,48.98232,2632.68147,24.85992,50.40315,3102.06508,65.82921,230.27308,341.06166,94.67551,76.78343,22.24113,47.51388,40.17698,16.84516],[.99972,26.84052,2703.19296,75.3105,120.39364,80.12287,48.83406,2631.74284,26.49656,49.32809,3100.07357,65.81502,228.10156,340.80823,94.55689,77.54032,22.18037,47.60434,41.22851,19.20538],[1.04972,26.55619,2702.56491,75.16279,120.38184,80.13173,52.15356,2631.67312,25.13734,48.5799,3098.98248,65.79701,231.70137,341.00145,94.73154,77.31914,21.83132,47.68131,40.52727,19.72335],[1.09972,26.86128,2700.85311,74.78873,120.42368,80.03951,49.50585,2629.25381,24.63013,49.57783,3098.37202,65.77233,231.57283,340.7661,94.70861,77.17807,22.0124,47.35743,41.67499,17.77233],[1.14972,26.7316,2702.15974,74.68413,120.41277,80.12352,48.30012,2631.04537,25.26603,50.13934,3099.28904,65.77453,231.83129,341.28071,94.61052,77.55029,22.25457,47.45551,40.83097,16.82853],[1.19972,26.51075,2702.55844,74.79166,120.38863,80.1235,50.15187,2631.46858,26.42731,49.1273,3099.37857,65.77903,228.24033,341.10607,94.4866,77.19766,22.28374,47.59995,40.84615,18.26353],[1.24972,27.30018,2702.86556,75.14761,120.40291,80.10045,49.08925,2631.41383,23.31586,50.00071,3097.7344,65.76683,227.60168,341.15608,94.68347,77.06065,22.06231,47.55027,41.12895,17.85466],[1.29972,27.41873,2702.80822,76.06313,120.3837,80.27628,49.39085,2631.08214,24.90445,51.92613,3098.64769,65.78806,232.11633,341.05124,94.49066,77.31957,22.1832,47.46768,40.35515,18.54067],[1.34972,26.80323,2700.60618,74.80965,120.40898,80.1275,49.23183,2629.25799,27.64093,49.76215,3097.8919,65.78024,231.01016,341.50969,94.63247,76.94612,22.22399,47.63073,41.00463,19.81566],[1.39972,26.84871,2698.57095,74.64915,120.40425,79.97881,50.66891,2626.99638,26.71629,49.68559,3095.71149,65.73977,232.29571,341.0878,94.57922,76.97342,21.7761,47.47427,40.32962,20.46525],[1.44972,26.85555,2700.19025,74.53767,120.3945,80.03574,51.49421,2629.20941,25.79326,51.50297,3097.55161,65.70299,230.41584,341.08475,94.78544,77.14441,21.94963,47.51854,41.3162,20.38738],[1.49972,27.23386,2701.75287,75.0479,120.38243,80.08007,49.20237,2630.68211,27.82842,49.78482,3099.69223,65.71363,230.91505,341.38035,94.44026,77.39627,21.9983,47.66354,41.39956,16.80147],[1.54972,27.18992,2703.93881,74.54793,120.42249,80.26226,50.96905,2632.43911,25.16215,47.27057,3101.82593,65.74896,231.70208,341.3437,94.76331,77.53933,22.0046,47.58296,40.78873,16.76636],[1.59972,26.62288,2704.37614,76.25736,120.37773,80.38222,48.8837,2633.77764,23.76933,48.12463,3102.02985,65.81472,229.06576,341.1759,94.34198,77.33279,22.3035,47.79787,41.24583,17.85793],[1.64972,26.69914,2703.88488,75.57465,120.40126,80.29395,51.8298,2632.75157,24.79105,49.41609,3100.85658,65.8435,231.25111,341.16955,94.69558,77.58257,22.36895,47.78296,41.02275,17.51194],[1.69972,27.00836,2703.18026,75.14948,120.39187,80.28649,50.36723,2631.63013,25.10782,50.12962,3100.65281,65.87585,232.287,341.03126,94.53252,77.19809,21.74918,47.89722,40.5729,18.02789],[1.74972,26.80902,2700.66803,74.87346,120.37892,80.0051,49.15699,2628.97426,24.68016,47.95581,3099.06471,65.84462,231.09616,340.93615,94.72405,76.9294,21.91988,47.80624,40.49222,18.39801],[1.79972,26.97518,2700.61389,75.35459,120.44407,80.04493,50.76379,2628.83873,24.29741,49.08123,3099.98762,65.80281,233.4225,341.24267,94.65357,77.73728,22.00996,47.82671,41.66354,17.69497],[1.84972,27.07493,2703.76189,75.41697,120.37703,80.24957,48.08181,2632.15286,26.81805,50.73941,3099.86161,65.81882,233.40091,341.31027,94.58104,77.51725,22.35278,48.09581,40.30837,17.4839],[1.89972,26.52694,2704.14707,75.40419,120.39495,80.29788,50.90508,2633.01182,23.48124,49.50404,3100.03555,65.8213,231.36163,341.38093,94.78365,77.45011,22.47033,48.16683,41.29905,18.21353],[1.94972,26.74986,2703.82452,74.90554,120.38225,80.30806,50.80475,2632.6214,25.33875,49.90607,3100.92113,65.89965,234.1642,341.22566,94.5583,77.24112,22.14931,48.27342,40.71022,16.41801],[1.99972,26.77297,2702.04932,74.44958,120.42691,80.28377,50.61168,2630.10702,25.89087,49.56901,3100.67876,65.94353,235.13769,340.89456,94.62205,77.24374,22.06645,48.49249,41.51244,17.86003],[2.04972,26.85267,2702.44872,75.00933,120.37034,80.17718,49.80645,2630.02296,26.46343,49.26578,3099.80364,65.95175,234.26887,341.28827,94.49278,76.9711,21.7459,48.53148,40.65017,18.13536],[2.09972,26.78179,2703.24624,75.63021,120.40354,80.02169,49.8599,2631.33659,24.70238,49.13519,3099.57697,65.8896,235.4199,341.36559,94.77067,77.27815,22.36811,48.6387,41.84347,19.77346],[2.14972,26.89613,2702.94676,74.54115,120.39974,80.1103,50.58701,2632.26307,26.45546,50.21587,3100.48488,65.86046,233.23448,341.85882,94.48273,77.44584,22.31389,48.51954,41.11529,17.25504],[2.19972,26.75494,2703.97313,75.0824,120.41286,80.24926,48.2864,2633.66616,24.62298,48.67486,3100.23379,65.89036,234.5759,342.33885,94.49174,77.52392,22.30917,48.43644,41.1868,18.6786],[2.24972,26.94562,2702.61454,75.08243,120.38328,80.13784,49.18121,2631.04192,26.38496,50.04249,3098.29659,65.93316,235.53786,342.21116,94.49643,77.00733,22.3197,48.71112,40.57282,18.25301],[2.29972,26.56786,2702.21079,74.39934,120.39323,80.04561,49.47347,2631.66267,25.23978,51.43577,3098.39253,65.87521,231.26419,342.78723,94.70729,77.50227,22.68495,48.07709,41.70318,19.12977],[2.34972,27.18482,2705.08908,74.86408,120.39781,80.25443,51.43211,2634.75966,25.22862,49.33162,3100.45221,65.8573,230.67145,342.81482,94.50508,77.42452,22.53223,47.82224,40.83461,19.01484],[2.39972,27.07533,2703.14629,74.23673,120.41704,80.2068,50.16837,2633.04789,27.71839,49.33623,3100.6054,65.85948,231.44431,342.43357,94.40873,77.24895,22.38825,47.62276,42.0984,17.4971],[2.44972,27.07532,2702.2982,75.38564,120.38537,80.08992,50.10313,2632.2466,25.3076,49.45536,3097.42897,65.83727,230.76606,342.41861,94.59788,77.30838,22.72119,47.34622,41.04935,18.86607],[2.49972,27.00942,2701.82102,75.20795,120.39458,79.95331,49.11222,2630.49534,25.68039,51.22584,3097.42745,65.78695,229.40284,342.71042,94.75257,77.22946,22.56844,47.33765,41.521,17.68033],[2.54972,26.93123,2703.0065,74.58429,120.38,80.05481,49.76837,2631.44817,28.11346,50.52838,3098.68387,65.73368,229.90862,342.28195,94.63855,77.59341,22.54109,47.6274,40.49984,18.56859],[2.59972,27.09517,2705.92768,74.77554,120.39404,80.32954,51.07606,2634.77114,26.6279,49.60495,3101.89527,65.77039,228.73158,342.28076,94.62146,77.76313,22.36948,47.44953,41.60048,19.14879],[2.64972,27.08568,2706.80161,76.1674,120.39108,80.24081,50.37209,2635.42803,23.55195,50.8097,3103.14215,65.81596,228.96503,342.613,94.68682,77.34628,22.4046,47.5739,39.98576,18.28606],[2.69972,26.75213,2706.70636,75.04107,120.38894,80.04835,49.07991,2634.88525,25.63439,49.13145,3103.65463,65.79136,228.52774,342.87546,94.65391,77.08337,22.28877,47.61062,40.82989,17.58471],[2.74972,26.95097,2709.84903,75.39498,120.42277,80.23305,49.23362,2639.47785,26.28374,49.98239,3104.55215,65.77827,230.44838,343.60284,94.62804,77.59631,23.06468,47.31503,41.66041,18.04717],[2.79972,26.64886,2709.57404,74.62787,120.38823,80.18675,49.39322,2638.58877,23.24066,50.70376,3105.29231,65.77937,231.2889,342.90172,94.40344,77.51387,22.61926,47.56967,40.96943,17.93428],[2.84972,27.30978,2709.86494,75.67196,120.41746,80.14567,48.341,2639.01128,25.27645,49.22948,3104.98503,65.78366,232.59201,343.21053,94.61423,77.3088,22.75101,47.50244,41.48344,19.51168],[2.89972,27.11188,2707.23331,74.04828,120.40696,79.90926,49.92716,2636.6825,24.36524,48.43531,3102.87661,65.75107,233.54965,343.73175,94.47954,77.32028,22.8218,47.47754,41.47015,18.00322],[2.94972,26.98786,2708.32747,75.45653,120.38992,79.96729,49.70023,2637.68773,25.60901,49.63609,3102.935,65.7087,230.98437,343.33226,94.62098,77.27634,22.69872,47.32128,40.56913,18.31548],[2.99972,26.71933,2710.13654,74.93135,120.42555,79.88593,49.44157,2639.39062,24.31601,49.82206,3103.48556,65.64941,231.05902,344.05445,94.61866,77.33109,23.01429,47.43105,41.76981,15.79891],[3.04972,26.65919,2713.07119,74.53506,120.4003,80.10281,49.37361,2642.34166,25.029,50.94274,3107.06431,65.67171,232.8372,343.89254,94.62929,77.59536,22.98275,47.76218,40.66523,18.73552],[3.09972,26.94327,2713.1237,74.90453,120.42233,79.9057,50.3874,2642.39406,24.79162,50.09673,3107.20159,65.70328,232.34546,344.1285,94.51789,77.2799,23.24602,47.78648,42.07547,19.1931],[3.14972,26.89275,2711.95211,74.62222,120.37641,79.7341,47.83001,2641.5915,26.24082,52.19695,3105.51144,65.67363,232.4836,344.47437,94.74218,77.02491,23.12658,47.95136,40.78307,18.30302],[3.19972,27.08957,2714.35264,75.33995,120.40769,79.85259,49.66533,2644.47587,22.74964,50.4449,3107.14665,65.63463,233.46321,344.2361,94.54869,77.39644,23.46506,48.2027,41.45565,14.68011],[3.24972,26.85013,2716.33609,75.50751,120.40164,79.99562,49.90631,2645.93137,26.25459,49.08863,3111.56214,65.65838,234.10083,344.14031,94.46597,77.29979,23.22829,48.2594,40.72254,19.47537],[3.29972,26.65227,2717.00805,74.29546,120.42817,80.06641,51.5061,2647.36229,26.22743,49.68491,3110.98332,65.70253,231.26394,344.81559,94.18122,77.34286,23.40998,47.46407,42.07963,20.53659],[3.34972,26.78643,2715.79315,74.8847,120.4225,79.97464,50.89245,2645.2569,24.40027,50.44977,3111.70225,65.70344,230.5015,344.1418,94.42627,77.26985,22.78421,47.25476,42.18111,19.01069],[3.39972,27.09215,2715.15753,74.83193,120.41093,79.79939,50.17724,2644.08007,24.7186,51.19892,3110.19443,65.66041,229.80528,343.99565,94.34941,77.16116,23.04373,47.20099,41.88497,19.9117],[3.44972,26.70291,2712.7492,75.28009,120.38724,79.75171,48.61651,2642.61129,24.64456,50.97896,3108.15298,65.60635,227.03921,344.20381,94.49299,77.18843,23.10776,46.54699,40.91731,18.8293],[3.49972,26.51935,2713.87585,75.41994,120.39559,79.9412,51.33868,2643.02811,24.49733,49.37381,3108.23148,65.55067,229.34363,343.74002,94.29927,77.62508,22.82885,46.51603,41.28818,17.69843],[3.54972,27.03724,2711.40935,74.83319,120.37875,79.92583,50.20698,2640.948,26.42886,50.27504,3106.95798,65.58752,229.41511,343.89523,94.65476,76.95236,22.81284,47.04691,40.6631,17.22603],[3.59972,26.77092,2709.06077,74.70053,120.38901,79.724,50.47103,2638.1944,25.09271,51.61091,3103.68822,65.54712,230.68889,343.46506,94.5509,77.23774,22.94575,46.90776,41.22903,17.05888],[3.64972,26.88268,2710.43247,75.31167,120.40856,79.92815,50.46159,2639.95664,25.46799,50.85558,3103.21425,65.53483,231.16896,343.48896,94.69807,77.54052,22.99293,46.97348,41.38297,16.9199],[3.69972,27.0949,2709.00763,74.70273,120.37891,79.98097,51.34367,2637.63097,23.35729,49.51859,3103.9088,65.57338,228.23076,343.00672,94.5365,77.16183,22.87784,46.9076,40.98141,19.48199],[3.74972,26.90762,2708.17562,74.47136,120.38565,79.98153,50.85202,2637.69939,24.3275,49.48486,3102.36595,65.58131,228.23741,342.46414,94.68893,77.1795,22.50639,46.99371,41.25271,17.7642],[3.79972,26.88643,2706.696,75.43951,120.40338,80.00071,50.50244,2635.8588,24.13264,48.78152,3101.70778,65.57133,226.45681,342.32098,94.48993,77.36826,22.60598,46.20786,41.68755,20.24419],[3.84972,27.23706,2705.40779,74.49198,120.36903,79.90232,51.12066,2633.88646,23.73476,50.10543,3102.9157,65.53626,224.23924,341.48922,94.76596,76.91481,22.15535,45.83119,40.67371,18.03511],[3.89972,26.91472,2704.721,75.07818,120.40153,79.80897,49.61846,2633.80065,26.59964,51.31297,3101.97999,65.4744,223.81703,341.54404,94.77108,76.93769,22.21804,45.52359,40.55557,17.28926],[3.94972,27.06613,2708.6232,74.86254,120.36467,79.97804,49.76211,2637.78571,25.20262,50.87734,3103.5246,65.36842,223.95514,341.50659,94.72448,77.3004,22.686,45.18037,40.4404,19.76227],[3.99972,27.18977,2711.03958,75.73711,120.42418,80.09721,50.1195,2640.19793,25.13791,50.29095,3106.36231,65.38551,220.79842,341.61013,94.83976,77.85281,22.2941,44.69909,40.8277,16.77364],[4.04972,27.05754,2713.64979,75.92666,120.40191,80.3257,50.08795,2643.50485,24.43191,49.98447,3112.83634,65.42336,221.73615,341.44583,94.52903,77.60072,22.40599,45.2276,41.40271,18.31603],[4.09972,27.20258,2713.90747,76.05774,120.431,80.23794,50.29797,2642.59543,21.9234,50.78464,3112.99634,65.46249,220.80213,341.05933,94.59311,77.49363,22.11561,45.1482,41.90046,19.993],[4.14972,27.23238,2710.78665,75.08948,120.37895,79.98871,49.88866,2639.48009,26.12182,49.45026,3108.53206,65.40919,220.26432,341.18778,94.57667,77.24698,22.10711,45.08013,40.3944,19.4181],[4.19972,26.34333,2708.27267,75.23498,120.41063,79.66604,50.2038,2637.14273,24.24566,50.29328,3104.2571,65.33302,220.12273,341.80752,94.74637,76.97333,22.4187,45.05506,41.58852,16.92971],[4.24972,27.02161,2708.71434,74.61281,120.37698,79.7388,51.77072,2637.60966,24.41303,51.36496,3106.12199,65.25577,222.25192,341.38442,94.69656,77.2386,22.31433,44.90562,40.95159,19.08924],[4.29972,26.93636,2710.66342,75.71185,120.39642,79.97095,48.15417,2639.94677,25.25877,48.65025,3108.08819,65.21513,221.85772,341.39093,94.50629,77.48519,22.58111,44.94393,40.67963,21.23277],[4.34972,26.86699,2711.82986,74.19752,120.40555,80.13674,49.76532,2640.28038,24.56836,49.88971,3111.3919,65.2683,220.50059,340.63064,94.63148,77.73244,22.19775,44.71901,41.07263,17.28108],[4.39972,27.03166,2712.39931,74.81661,120.42607,80.20116,50.92631,2641.65452,25.33961,49.16725,3109.95843,65.35464,219.60886,341.08331,94.3917,77.1158,22.42866,44.83885,41.54588,17.71029],[4.44972,26.48307,2709.78305,75.16148,120.39602,79.97934,50.9066,2638.51686,25.82268,50.07009,3109.15568,65.3472,219.65445,340.42802,94.6265,77.11688,22.05503,44.62186,41.70113,16.72207],[4.49972,26.99392,2710.92678,75.11346,120.43094,80.07529,50.19579,2639.11281,23.99275,48.84528,3109.88855,65.33579,219.5802,341.1118,94.48593,77.50422,22.18989,44.59497,41.19926,15.31862],[4.54972,26.69446,2710.94946,75.40869,120.40225,80.12269,52.34194,2639.80817,23.46259,50.09493,3107.87248,65.32605,223.22294,341.06844,94.64145,77.42509,22.33908,45.17292,41.0228,16.14721],[4.59972,26.75007,2710.81871,75.39745,120.39122,80.07342,49.80972,2639.7161,25.57104,49.25245,3107.50967,65.35528,222.7613,340.67252,94.71746,77.0526,22.25306,45.36662,40.30366,21.64048],[4.64972,26.97449,2708.79919,74.31301,120.4129,79.84908,50.63035,2636.70275,24.15694,51.29682,3107.99169,65.33088,224.20266,340.48387,94.64842,77.01317,21.71959,45.26252,41.22585,17.67979],[4.69972,27.1419,2709.88646,75.35775,120.41575,79.92282,49.66945,2638.29021,28.04991,49.39672,3108.71756,65.29076,223.9558,340.70798,94.50849,77.36015,21.87003,45.58928,41.24807,14.49408],[4.74972,26.90297,2708.61993,76.10986,120.36048,80.08316,49.36199,2637.10496,26.28493,51.67679,3107.49297,65.32676,224.005,340.00925,94.73123,77.16882,21.93067,45.77531,40.6275,19.76239],[4.79972,26.86768,2707.66375,75.85651,120.41056,79.96876,47.69739,2636.32761,24.06846,48.37254,3104.93287,65.35748,223.3273,340.70249,94.60273,77.34883,22.2737,45.53532,41.59299,18.3871],[4.84972,26.96356,2711.1673,75.02632,120.3837,80.31398,52.54258,2640.23829,24.88718,49.27214,3108.52162,65.36554,222.69068,340.04739,94.69687,77.347,22.42778,45.47345,40.61739,19.47509],[4.89972,26.91606,2706.89263,75.68077,120.43635,80.0174,51.7322,2635.84651,25.81,50.66591,3106.67761,65.42876,222.4363,339.6138,94.38992,76.93234,21.87072,45.51166,42.41236,15.09287],[4.94972,27.10551,2705.37769,75.60945,120.39113,80.02392,51.98359,2634.07341,24.88077,50.0213,3103.79368,65.39409,221.97294,339.53124,94.65649,77.04466,21.77645,45.42615,41.16808,20.35549],[4.99972,26.67796,2703.06813,76.08038,120.4278,80.0291,49.758,2631.05187,25.65991,50.46187,3103.01422,65.39428,221.9643,339.36328,94.63519,77.1649,21.50051,45.51261,41.54665,18.19753],[5.04972,26.90023,2702.4456,75.72842,120.39013,80.02123,48.70183,2631.13085,25.11283,48.37079,3102.64606,65.42471,221.92012,339.08045,94.653,77.16335,21.29333,45.53675,41.13094,19.80496],[5.09972,26.84026,2702.29529,75.37804,120.42649,80.01113,50.09236,2630.76482,25.70207,50.48724,3101.62116,65.37905,224.53214,338.80285,94.55681,77.15367,21.80509,45.57922,41.54298,18.08725],[5.14972,26.80758,2702.69219,75.2815,120.37151,80.13195,50.68633,2630.96624,26.56184,49.02292,3102.81984,65.41198,223.68328,339.19183,94.63646,77.40408,21.4709,45.64208,40.37023,19.75706],[5.19972,27.09983,2704.39546,75.33434,120.42849,80.29416,49.41318,2633.21075,24.46605,48.30869,3102.83334,65.45467,223.24372,339.13052,94.55673,77.32533,21.82405,45.60803,41.95889,15.76475],[5.24972,26.89655,2704.54402,75.38124,120.36587,80.32288,50.93135,2631.17771,25.88889,50.58137,3104.72168,65.52339,222.50524,338.79185,94.78152,77.27807,21.35513,45.88462,40.92378,16.73248],[5.29972,26.94936,2703.24915,75.21849,120.39362,80.15431,51.25534,2631.66968,26.23858,51.13722,3102.63999,65.53883,222.01648,338.66266,94.55973,77.08663,21.17943,45.73502,41.15201,17.13758],[5.34972,26.92903,2702.60845,75.8726,120.38805,79.94207,50.28149,2630.66127,25.05215,49.87397,3102.09338,65.47453,221.97654,339.3852,94.8825,76.52708,21.88494,45.68489,41.29284,17.47098],[5.39972,26.81065,2702.87076,75.32659,120.38077,79.8424,48.67114,2631.18365,24.43935,51.19262,3102.19176,65.38259,223.14398,339.85146,94.75727,77.14979,22.0344,45.4452,40.529,17.23599],[5.44972,26.70429,2705.1842,74.93506,120.39336,80.06961,50.78688,2633.36927,24.49226,50.66659,3103.33878,65.37656,222.70269,339.84269,94.83446,77.18885,21.83604,45.51089,41.06212,17.36405],[5.49972,26.95753,2707.44147,75.44834,120.37442,80.09025,50.77445,2635.38641,25.17662,48.21596,3104.38246,65.37649,222.92236,340.08084,94.84505,77.1066,21.86179,45.64686,40.46831,18.64869],[5.54972,26.86154,2707.5451,74.89852,120.40468,80.17703,49.97515,2635.67372,24.03736,49.3627,3106.92568,65.42199,224.79465,339.77309,94.70575,77.57006,21.92194,45.88972,40.8103,18.0367],[5.59972,26.66698,2707.29943,75.29898,120.41137,80.33564,49.90275,2635.48906,26.49228,51.38224,3107.53333,65.50291,226.86968,339.58775,94.48715,77.1856,21.85626,46.22818,41.5971,17.44337],[5.64972,26.471,2705.28409,74.59182,120.44482,80.14151,50.53804,2634.87447,25.52768,51.54558,3106.13868,65.5516,226.0844,339.46356,94.62539,77.10203,21.91024,46.52856,41.42847,16.36402],[5.69972,26.86806,2705.47861,75.33044,120.42753,80.23166,49.62111,2634.84886,23.23231,49.56535,3105.40314,65.54141,227.18283,339.47846,94.37673,77.51224,21.98716,46.7954,42.15318,19.31227],[5.74972,26.60526,2701.71743,74.53651,120.41912,80.01626,50.45016,2629.98422,25.58703,48.85733,3102.56736,65.62804,227.57022,339.38161,94.49993,76.70533,21.76679,47.05192,41.53982,19.32002],[5.79972,26.72892,2699.4235,75.2738,120.39962,79.87966,48.74634,2627.24102,23.91924,50.44989,3098.89423,65.575,229.64045,339.54454,94.49402,77.15769,21.46062,47.46706,41.35756,18.8643],[5.84972,26.87121,2701.32311,74.93232,120.40195,80.19642,49.61462,2629.73736,24.35142,52.46596,3098.19854,65.60433,233.28943,339.80434,94.57545,77.48302,21.85733,47.7668,40.78865,17.64464],[5.89972,26.85353,2701.56163,74.30817,120.38291,80.3375,49.15868,2628.58367,25.4516,50.16405,3100.56599,65.72956,233.172,339.75639,94.60414,77.26871,21.76578,48.1416,41.38738,17.29803],[5.94972,26.58828,2701.19991,75.18272,120.38039,80.27318,50.43562,2629.79946,23.19492,49.91992,3099.7583,65.80845,233.82561,339.49126,94.57304,77.23192,21.85295,48.4927,40.99146,17.1624],[5.99972,27.09024,2702.65181,74.79617,120.3955,80.20479,50.63677,2630.34551,25.99177,49.70025,3099.85676,65.85916,234.31507,340.09407,94.78099,77.37635,21.8381,48.63967,41.37924,17.32131],[6.04972,26.81384,2701.6437,75.01527,120.38222,80.22104,48.31053,2630.51984,23.94534,50.23392,3100.75298,65.88019,233.6357,340.20246,94.55937,77.39873,21.64329,48.40924,40.84949,18.74072],[6.09972,27.18079,2701.09014,75.05332,120.41022,80.07003,49.11381,2629.14838,24.01405,48.43992,3100.72843,65.88329,234.67587,340.22574,94.81252,77.06998,21.60431,48.71868,40.88645,17.36442],[6.14972,26.89478,2702.57563,74.6228,120.39499,80.11851,50.07324,2630.69291,24.93518,49.28042,3102.08892,65.86848,235.16679,339.96317,94.42746,77.05411,21.70763,48.56751,41.19921,17.47549],[6.19972,26.88753,2701.66795,74.60905,120.41202,80.05643,49.27811,2629.3058,26.32082,50.18433,3101.24272,65.86571,236.80834,339.44311,94.64375,77.19405,21.88018,48.69616,41.33995,18.34595],[6.24972,26.93349,2702.78568,75.31839,120.40899,80.23946,50.00693,2630.57432,25.32164,49.57739,3102.00583,65.894,237.94335,340.08758,94.4419,77.79576,21.77215,48.71441,42.0807,17.51795],[6.29972,27.14024,2702.71783,75.64339,120.36348,80.34307,50.13281,2631.6993,23.93086,50.06301,3102.54736,65.94251,235.69425,340.09954,94.48703,77.52886,21.70912,48.95006,40.73025,18.79419],[6.34972,26.57008,2704.16292,74.90864,120.41264,80.28526,49.24592,2632.96952,25.11349,50.2399,3102.27379,66.00513,235.0518,340.09567,94.63364,77.48959,22.14238,49.15536,41.5439,18.79569],[6.39972,26.99939,2703.98775,75.30154,120.38879,80.20471,50.59334,2632.91403,24.63928,49.89871,3102.6934,66.03499,236.24118,340.34501,94.45071,77.16945,21.85565,49.35657,41.23399,20.38522],[6.44972,26.56277,2701.17015,74.5579,120.38903,80.00312,49.35459,2629.80785,24.28971,49.30453,3100.30431,66.03246,237.33789,340.62794,94.73853,77.24115,21.83691,49.40064,41.17368,19.01947],[6.49972,26.84297,2701.66921,75.05002,120.39882,80.16156,51.16455,2630.57587,24.89544,49.4911,3099.20127,66.00686,239.55574,340.56086,94.39177,77.33188,22.23307,49.41765,41.04075,16.33527],[6.54972,27.08216,2702.3154,75.03101,120.38448,80.14241,48.37385,2630.16209,25.31564,49.46445,3100.07318,66.0035,237.66184,340.62999,94.75221,77.40002,21.71921,49.68629,41.04099,18.63099],[6.59972,26.95236,2704.08903,75.33941,120.39228,80.21664,50.94695,2633.12603,24.15482,49.80247,3100.37779,66.01843,239.04837,340.67401,94.49488,77.27888,22.33893,49.73909,41.22858,17.85819],[6.64972,26.86237,2705.97947,73.84257,120.41029,80.21528,51.31747,2634.59325,24.84858,49.04219,3103.52033,66.08546,240.68617,341.19412,94.75236,77.16183,21.95061,49.91404,40.94642,16.54708],[6.69972,26.81413,2706.91736,74.42865,120.36719,80.25296,49.37897,2636.6409,25.23446,49.3267,3104.99382,66.07858,240.1097,341.43233,94.48226,77.26729,22.44254,49.93321,40.81359,19.60073],[6.74972,26.97571,2707.25231,75.39527,120.39338,80.06914,49.82149,2635.46338,22.22429,49.173,3105.57481,66.06837,239.45637,341.4414,94.8418,77.14873,22.10402,50.0123,41.01235,18.81633],[6.79972,26.65243,2709.02609,74.73864,120.38766,80.07229,49.78919,2638.22469,23.39818,49.13414,3104.62311,66.06977,243.73591,342.09881,94.70505,77.47239,22.92331,50.57341,39.94365,19.17654],[6.84972,26.94881,2708.83195,75.91004,120.41859,79.79789,49.28399,2637.13681,25.77219,50.80096,3106.12298,66.07079,242.93724,342.13126,94.83507,77.14005,22.45236,50.86439,41.01132,19.04041],[6.89972,27.30057,2712.96209,74.74044,120.41884,79.97367,49.31713,2641.55597,25.15914,46.75555,3107.46522,66.04801,245.32526,342.90881,94.63411,77.60657,22.90981,51.19178,40.83186,17.24882],[6.94972,26.57892,2715.33676,74.19553,120.41672,80.04258,49.63525,2643.80807,24.24135,49.62363,3109.53548,66.1157,248.36612,343.25333,94.67523,77.56701,23.31344,51.61068,41.19472,15.23345],[6.99972,26.88077,2716.85869,75.14522,120.40361,80.06901,48.81494,2645.48301,26.17163,49.97958,3112.25389,66.19617,246.8096,343.06221,94.59016,77.63211,22.61194,51.55884,41.12987,18.53994],[7.04972,27.37974,2715.74136,74.6578,120.43597,80.02454,50.2352,2645.1695,23.80387,50.66847,3111.84925,66.22501,245.86839,343.53314,94.5402,77.38739,22.73963,51.86289,41.91482,17.24597],[7.09972,26.87435,2715.35318,74.91062,120.42663,80.13713,49.32144,2645.38164,24.52926,49.17854,3110.60269,66.26489,246.55852,343.72814,94.29478,77.6057,22.97358,51.9733,41.75292,19.2458],[7.14972,27.04482,2715.35099,75.04042,120.42718,80.02707,47.66995,2644.94515,24.44081,49.47324,3110.68134,66.30458,246.92479,343.19728,94.49464,77.19059,22.97937,52.21123,41.69859,16.54419],[7.19972,26.60774,2712.79792,75.71457,120.38629,79.74018,51.47041,2641.92872,24.26975,50.10524,3108.30519,66.29499,249.68278,343.639,94.38177,76.92132,22.87966,52.1119,40.8692,20.35393],[7.24972,26.82993,2709.53989,74.58004,120.41584,79.45729,50.60935,2638.57999,24.56443,50.99629,3106.73499,66.21688,251.89641,343.33783,94.6474,77.05801,22.55327,52.34691,41.3875,17.49375],[7.29972,26.74785,2713.41019,74.87103,120.40926,79.78896,48.82387,2642.88434,25.45427,50.70494,3107.9167,66.1879,247.96176,343.94673,94.39009,77.5882,22.85377,52.26666,41.66358,15.21084],[7.34972,26.94454,2715.89431,75.17591,120.39135,80.04956,50.04521,2644.89189,24.88209,50.96822,3110.33976,66.22037,248.2989,343.68444,94.59349,77.32633,22.91772,52.05728,41.40711,17.58634],[7.39972,26.69105,2715.98401,74.65777,120.38478,80.05437,49.97306,2645.07045,23.83343,49.41678,3109.64001,66.31525,248.88257,343.65204,94.63954,77.28597,22.80351,52.16559,40.77787,18.05242],[7.44972,27.04965,2715.60098,74.88906,120.40106,79.83684,50.34797,2644.95693,22.33202,50.09033,3110.10513,66.29702,247.5208,343.76603,94.66375,77.35327,22.95349,52.20436,41.15109,20.01938],[7.49972,26.73648,2716.15134,75.23782,120.38425,79.8191,49.22597,2645.81033,24.35472,49.97332,3108.7099,66.31498,250.51655,344.39926,94.6028,77.22651,23.31362,52.23502,40.49366,18.0546],[7.54972,26.80478,2716.36905,75.55926,120.41168,79.77182,50.19935,2645.27361,24.67379,49.87671,3110.48146,66.28728,252.01065,344.04425,94.64554,77.15735,23.00586,52.13887,41.51892,18.21733],[7.59972,26.94738,2715.78517,75.10435,120.38077,79.64211,50.202,2645.09037,23.89581,48.93593,3109.85154,66.24008,250.0236,344.58897,94.66258,77.27445,23.33666,52.1309,40.29763,19.26858],[7.64972,26.71807,2717.90787,74.92515,120.42565,79.76397,51.48661,2646.89821,23.88756,48.73856,3111.38814,66.23106,249.60492,344.34641,94.64167,77.28785,23.21182,52.04668,41.735,16.752],[7.69972,26.83248,2716.22727,75.20227,120.39872,79.78281,51.44096,2646.34155,24.77969,50.28427,3110.53535,66.22844,251.31441,344.32362,94.36922,77.3191,23.11557,52.0355,41.51722,18.00305],[7.74972,26.72086,2715.8332,74.80554,120.39154,79.88119,51.95358,2645.51831,24.89746,49.10499,3108.86453,66.26116,246.23186,343.99744,94.57998,77.44476,23.31254,52.00782,40.84093,19.54615],[7.79972,26.51088,2715.04543,75.18632,120.42159,79.99191,50.38227,2644.73603,24.57659,48.95366,3107.98937,66.29544,246.48352,343.46616,94.50682,77.22919,23.38293,51.39953,41.91058,17.28883],[7.84972,26.63791,2714.24515,75.17399,120.39615,79.88236,50.32651,2643.71927,24.41352,49.81859,3110.05005,66.30204,244.37888,343.17183,94.56,77.15416,23.08507,51.43191,40.39236,17.99071],[7.89972,26.81946,2714.38598,76.0401,120.41624,79.78481,49.16909,2643.99978,24.21292,49.22609,3109.23061,66.26798,246.15979,343.90558,94.53045,76.92425,23.29344,51.23579,41.59026,17.39327],[7.94972,26.9744,2712.78393,74.98207,120.38453,79.59782,48.88198,2642.94931,24.81671,48.18755,3107.18257,66.18668,246.26089,343.3685,94.62829,76.77855,23.07966,50.9759,40.50553,18.46727],[7.99972,27.19559,2712.12793,74.35579,120.43099,79.68773,49.46544,2641.87524,26.5614,50.6782,3107.32075,66.09647,242.84933,343.10404,94.45666,77.02138,23.15673,51.04183,41.73065,17.76627],[8.04972,27.16214,2712.03298,75.77918,120.40944,79.82743,50.91596,2640.70632,26.01182,50.52594,3107.44842,66.08198,244.25542,342.6762,94.49118,77.07045,22.76273,50.79731,41.6458,20.24571],[8.09972,26.81341,2709.14717,75.26141,120.40663,79.83354,50.75571,2638.79218,24.02749,50.17507,3106.21099,66.10141,243.66415,342.33758,94.43972,76.89108,22.62987,50.6279,40.51062,17.47809],[8.14972,26.90704,2708.62594,74.74352,120.43007,79.84442,47.53469,2637.82338,25.68246,50.38312,3105.73285,66.08617,243.13692,342.12728,94.47324,77.18015,22.34834,50.52013,41.7291,17.07754],[8.19972,26.84618,2709.19517,75.36024,120.38487,80.01553,47.56733,2638.63962,25.26118,51.09308,3106.75313,66.13991,241.54014,341.35912,94.47231,77.58477,22.40476,50.41126,40.68794,16.41208],[8.24972,26.79242,2707.66051,74.93345,120.41411,80.05666,48.61304,2636.06312,25.47692,50.04412,3105.90948,66.17497,242.28855,340.50099,94.50536,77.05465,22.04072,50.50157,41.26897,18.25623],[8.29972,26.67272,2706.33162,74.73473,120.37536,80.08872,51.34734,2634.95389,24.6764,48.73638,3104.04396,66.17613,241.0177,340.90667,94.56554,77.22829,21.9108,49.92652,40.94738,19.94434],[8.34972,26.74524,2704.55234,75.36569,120.38273,79.93393,50.47902,2632.95583,25.36293,49.94996,3102.71951,66.1345,237.52489,340.28938,94.6133,76.95862,22.11025,49.77861,40.95161,18.93374],[8.39972,27.12729,2702.45433,74.90157,120.37934,79.79767,49.43659,2631.07492,26.43696,49.88407,3101.39106,66.06412,238.46136,340.64607,94.67554,76.99249,22.00592,49.57364,40.70218,17.50882],[8.44972,26.85583,2702.84119,74.78021,120.368,79.90887,48.27613,2630.93094,26.02538,49.78288,3100.14071,66.01797,239.48604,340.29516,94.68679,77.17354,21.87537,49.41468,41.16497,15.93396],[8.49972,27.14386,2704.64206,75.29668,120.41187,80.13708,49.9762,2633.50265,26.3085,49.53385,3100.60304,66.01554,237.20794,340.36444,94.67007,77.47183,22.46757,49.46194,41.05878,19.49449],[8.54972,27.2935,2703.08425,75.05096,120.35455,80.24872,51.25386,2631.35833,26.14897,49.10679,3099.85906,66.05787,239.41021,340.17552,94.68659,77.13399,21.92592,49.50427,39.97814,18.67818],[8.59972,26.87537,2701.13753,75.32026,120.4167,80.12482,50.534,2629.56025,24.17219,48.93907,3098.36698,66.10447,237.68335,340.10448,94.7929,76.98843,21.90923,49.45386,41.125,19.50499],[8.64972,26.81796,2699.67995,75.633,120.34011,79.92064,49.71114,2627.36652,24.89587,50.54466,3097.35577,66.04775,238.43706,340.28792,94.95508,76.84895,21.83943,49.55535,39.43979,18.86916],[8.69972,26.65365,2699.77215,75.29562,120.42383,79.97,50.38686,2627.59593,24.59739,50.49958,3097.21263,66.02044,238.40036,339.83647,94.9642,77.39061,21.73629,49.70111,40.80322,20.53846],[8.74972,27.03697,2701.72786,74.67049,120.41351,80.09709,49.84027,2629.7807,24.33865,50.40488,3100.43499,66.0254,235.74504,339.8246,94.7319,77.13773,21.98435,49.41122,40.13056,15.53058],[8.79972,27.08858,2704.22454,76.02923,120.41924,80.3018,50.76806,2632.37809,23.89884,50.2955,3103.04758,66.03957,237.90614,339.78152,94.66746,77.43701,21.76943,49.25297,41.19213,19.11799],[8.84972,27.04116,2702.03759,74.5415,120.41902,80.20367,48.67012,2630.06627,25.90882,50.50379,3101.97947,66.05642,236.54876,339.29274,94.66653,77.15653,21.4542,49.36829,41.10647,17.07113],[8.89972,27.14364,2700.86369,75.32939,120.40913,80.24675,48.90548,2628.70141,25.13982,49.14285,3100.28622,66.07612,237.19009,339.20791,94.4803,77.38511,21.63634,49.25778,41.24668,18.91605],[8.94972,26.7418,2699.6133,74.29933,120.41501,80.31972,48.5814,2628.2771,24.84155,49.91477,3097.81572,66.06598,236.13328,339.7041,94.55218,77.49151,21.93197,49.13564,41.38361,18.14788],[8.99972,26.68893,2696.777,75.10449,120.39266,80.33626,48.90677,2624.81436,23.86374,48.90797,3097.56488,66.12896,236.31105,338.91634,94.63543,77.10249,21.58429,48.99555,40.96533,18.45924],[9.04972,26.67212,2695.0834,75.2189,120.41764,80.26823,50.01418,2623.36251,25.00288,51.50274,3097.4005,66.12603,237.17342,338.12458,94.64586,77.04598,21.19923,49.37751,40.79448,20.89478],[9.09972,26.899,2693.73453,75.94301,120.40276,80.03089,50.65987,2620.70101,25.96756,51.86484,3093.87625,66.08469,237.04589,338.4276,94.68174,76.81021,21.24112,49.55738,41.26473,17.93188],[9.14972,27.07352,2693.25229,75.20154,120.40359,80.12408,49.52696,2621.46422,24.81582,49.94717,3092.96443,66.02731,237.61453,338.29205,94.68086,77.36332,21.48326,49.62316,40.87905,18.14091],[9.19972,26.79134,2695.02526,74.58971,120.40552,80.29592,49.43008,2623.07449,27.23093,50.40388,3095.4011,66.06117,238.7611,338.58485,94.80513,77.22214,21.21896,49.56873,40.89607,16.49751],[9.24972,27.24562,2694.70563,74.72302,120.4082,80.33721,50.32896,2622.39407,25.20186,49.97169,3096.37425,66.12089,239.72184,338.02777,94.78115,77.18699,21.21178,49.80257,40.9711,18.19385],[9.29972,26.80465,2696.04398,75.24817,120.38804,80.40594,50.87959,2624.09048,24.9673,48.80211,3095.06207,66.15425,240.21945,338.23449,94.69434,77.4913,21.50156,50.07292,39.82933,16.74021],[9.34972,27.1719,2697.22923,75.43752,120.40644,80.52464,49.78004,2624.71507,22.95717,50.1628,3096.43235,66.24174,241.52241,338.65427,94.8291,77.3511,21.31219,50.2732,40.83741,14.21808],[9.39972,26.69721,2697.32194,75.09083,120.3967,80.4502,49.25183,2625.57903,25.54047,50.89074,3097.22559,66.29194,240.08303,338.27741,94.63976,77.11581,21.49429,50.80899,40.70845,21.59395],[9.44972,26.83333,2695.97846,74.65534,120.43289,80.17894,49.28741,2623.51632,26.14579,51.90681,3096.50149,66.29256,243.05318,338.52544,94.7813,76.7896,21.15067,50.96815,40.86732,18.88841],[9.49972,26.80388,2695.37365,74.28769,120.39797,80.11369,50.81449,2623.05396,25.58021,50.45701,3096.22453,66.25142,244.13135,338.61623,94.54461,77.30168,21.32603,51.25747,40.94741,17.76349],[9.54972,26.68816,2697.2464,75.05333,120.4367,80.445,50.38937,2625.66118,24.84093,49.81443,3098.26595,66.25927,243.64856,338.26129,94.72543,77.72486,21.31121,50.67743,41.65239,16.67721],[9.59972,27.63412,2700.84373,74.49205,120.41929,80.83171,48.82901,2628.8871,22.18593,49.68751,3101.68274,66.39779,241.06022,338.81174,94.3677,77.76947,21.46834,50.8541,41.81628,19.55986],[9.64972,26.65178,2696.90128,75.32563,120.39863,80.50706,50.062,2624.46047,22.54024,50.18301,3098.2435,66.43422,243.08214,338.90178,94.65135,76.73998,21.08811,50.79476,40.65577,21.15152],[9.69972,27.25366,2692.66547,75.04048,120.39266,80.16463,49.19213,2620.9028,23.8946,50.3926,3094.01678,66.37154,239.50012,338.63987,94.66771,76.9724,21.07866,50.51424,41.08701,17.3189],[9.74972,26.85294,2691.66017,75.18372,120.37821,80.04246,48.9995,2619.89425,23.84827,50.9667,3091.45515,66.2704,240.67919,339.25118,94.74947,76.88944,21.50541,50.38655,40.51327,17.92955],[9.79972,26.78195,2691.59707,74.47276,120.39113,80.10463,50.53945,2619.31073,23.05499,50.08689,3091.55124,66.20385,240.98732,338.80986,94.80132,77.33523,21.44703,50.7008,41.11676,18.31292],[9.84972,26.49203,2694.38446,74.75305,120.43322,80.2133,49.6148,2622.6585,24.82341,49.56789,3094.65798,66.1965,243.49406,338.80374,94.62485,77.32736,21.22245,50.72411,41.18828,17.83224],[9.89972,27.0891,2697.08417,75.29581,120.4224,80.45934,48.88776,2625.28028,25.46806,50.18419,3097.88191,66.27227,243.2879,339.15958,94.44541,77.40038,21.41906,51.01738,41.69805,18.60559],[9.94972,26.89684,2695.15084,74.7701,120.41798,80.3152,51.02266,2622.73277,24.80479,48.63777,3097.31942,66.28716,243.22541,338.49357,94.48733,77.41419,21.49267,50.94782,41.35399,17.09265],[9.99972,27.03937,2694.60832,75.12769,120.40554,80.32079,49.50022,2622.81804,25.87444,51.58874,3095.02108,66.31805,244.65453,339.42535,94.51725,77.11908,21.34446,51.20973,40.68119,17.85919],[10.04972,27.03661,2694.35948,74.62318,120.39515,80.28413,51.03398,2622.3066,24.69025,50.32379,3093.82904,66.34374,244.64195,339.45732,94.62158,77.16597,21.39088,51.21813,41.55449,18.83387],[10.09972,26.78642,2693.456,74.5735,120.38339,80.1717,51.44893,2621.33896,24.48179,50.56545,3093.92063,66.33121,246.26901,339.66198,94.74767,77.49788,21.50089,51.50295,40.55887,19.80761],[10.14972,26.99848,2693.45289,74.0566,120.40351,80.31128,48.61727,2621.40451,26.10876,49.70018,3095.05533,66.35649,245.8344,339.43136,94.58213,77.46374,21.35575,51.53126,41.27939,19.0858],[10.19972,26.38287,2694.30319,74.45437,120.40823,80.40715,50.01498,2624.80325,26.70768,52.12465,3093.29892,66.38173,246.09446,340.38893,94.54193,77.59101,21.8649,51.70172,41.46362,15.56619],[10.24972,27.03916,2697.37733,74.54875,120.40445,80.52831,50.07038,2625.79062,26.32009,50.33921,3096.28087,66.45038,244.84486,340.08219,94.63425,77.41271,21.495,51.64741,41.37973,19.70489],[10.29972,26.96968,2697.68417,75.50771,120.38642,80.31672,49.59861,2626.67493,23.99783,51.02781,3096.34192,66.43929,244.2687,340.72353,94.49754,77.25118,21.96201,51.72027,41.35183,16.47963],[10.34972,27.03115,2696.48806,73.89312,120.38685,80.27563,49.38709,2624.94278,26.99658,50.824,3094.97975,66.44082,247.15555,340.81993,94.71166,77.14325,21.84158,51.9578,41.27258,18.83293],[10.39972,27.14771,2696.1427,74.87611,120.40237,80.34177,49.68871,2624.72398,25.72444,47.55578,3094.13982,66.47045,247.60766,340.87556,94.55315,77.44222,21.97362,52.19292,41.32092,16.50246],[10.44972,27.02203,2699.29258,75.30246,120.3837,80.50675,49.84531,2626.90458,24.50556,50.23059,3096.68476,66.48877,246.90615,340.72972,94.73798,77.79475,22.03474,52.17095,40.47416,21.36597],[10.49972,26.99165,2699.30404,75.24838,120.38986,80.37457,51.83806,2627.09068,23.47193,48.3189,3096.35004,66.52191,249.04309,341.40277,94.5859,77.57776,21.99659,52.20791,40.66609,17.37728],[10.54972,26.5924,2699.3518,75.29681,120.3842,80.21808,49.79571,2627.84715,26.24284,49.64199,3096.12551,66.51156,247.4554,341.89676,94.69459,76.82901,22.18217,52.38885,40.3602,18.09638],[10.59972,26.95987,2699.14845,73.91861,120.41423,79.97161,49.33038,2627.74296,25.8979,48.33968,3095.25184,66.45901,248.96905,342.19579,94.69125,77.16636,22.16618,52.33961,41.13872,17.71226],[10.64972,27.27524,2701.45334,74.84177,120.39412,80.00957,51.25731,2629.43568,25.43957,50.83806,3096.84117,66.40583,249.48567,342.69288,94.77944,77.30899,22.39334,52.46468,40.45862,19.907],[10.69972,26.77282,2702.66599,74.4717,120.40129,80.02921,49.87709,2630.96236,25.82151,50.8661,3100.0577,66.37795,248.66521,342.69011,94.55417,77.4319,22.32668,52.36845,41.06956,16.47806],[10.74972,27.08933,2705.79465,74.85032,120.42898,80.27841,51.00393,2636.0433,25.00772,49.94396,3102.50594,66.40123,250.12197,343.2502,94.52341,77.85201,22.69253,52.4581,42.2764,16.44059],[10.79972,26.98075,2706.63703,74.54675,120.39475,80.24867,50.44647,2635.40747,25.12279,50.3428,3102.9189,66.4882,249.35984,343.22151,94.4144,77.16517,22.59939,52.49052,41.14575,14.81824],[10.84972,27.05977,2705.00989,75.23873,120.42008,80.14755,50.62842,2634.79076,25.16978,50.30409,3101.28013,66.49703,248.65433,343.27607,94.33019,77.37632,22.64278,52.54184,41.6393,19.00443],[10.89972,26.99118,2703.23618,74.07032,120.39081,80.03967,48.98382,2632.86402,25.293,50.70576,3098.62224,66.47401,249.13808,342.94781,94.39434,77.2806,22.43838,52.56894,41.0269,18.25286],[10.94972,27.47571,2701.30164,74.98348,120.42624,79.91943,50.46805,2630.44905,25.8588,51.32884,3096.86409,66.45397,250.68483,343.63778,94.48248,77.08592,22.60299,52.69852,42.07014,15.85166],[10.99972,27.2044,2701.73304,74.29545,120.40417,80.08466,49.16026,2631.01949,25.86556,49.36115,3097.05942,66.44074,252.42758,343.20024,94.53317,77.62923,22.57246,52.63529,41.22267,18.18016],[11.04972,26.75291,2705.40028,75.89331,120.40454,80.38666,49.14643,2634.82496,25.13104,51.11777,3098.64973,66.49245,249.89949,343.24834,94.49809,77.51461,22.80893,52.86713,41.56773,18.47325],[11.09972,26.95569,2705.11911,75.11618,120.36751,80.33912,49.63351,2634.79019,24.57558,48.24518,3099.73401,66.54592,250.24531,343.43212,94.57225,77.63221,22.85939,52.93229,40.88358,17.91516],[11.14972,26.80518,2707.18981,75.06236,120.41094,80.56385,49.55175,2635.96582,26.15544,48.3621,3102.18537,66.65553,251.44179,342.83513,94.46742,77.90377,22.26839,53.07281,42.19664,17.14743],[11.19972,26.83968,2702.8694,73.92999,120.39293,80.26807,49.51532,2631.48918,23.46254,50.37468,3099.48118,66.69229,249.37726,342.80782,94.49435,77.01909,22.52759,52.91133,41.54846,19.89404],[11.24972,26.56055,2698.83371,74.76624,120.38648,79.84554,50.82058,2628.48208,25.53621,49.92129,3095.56261,66.59155,250.70592,342.84557,94.63894,76.91237,22.10359,52.93284,40.64377,20.56974],[11.29972,26.97037,2700.28489,73.84943,120.35487,79.76054,48.37188,2629.05959,25.40647,50.1293,3094.01012,66.46839,249.15682,343.00741,94.8143,77.05779,22.80194,52.5821,40.88426,19.24112],[11.34972,27.19345,2702.9475,74.8264,120.41156,79.93132,50.77674,2631.78399,25.65677,49.30496,3097.28508,66.39265,251.97797,343.10621,94.7177,77.61535,22.68606,52.75771,40.78003,19.55842],[11.39972,26.61401,2704.73386,74.26706,120.39058,80.13349,48.01253,2633.59849,24.73229,50.64924,3100.77355,66.42218,249.50834,342.22002,94.64023,77.47849,22.54344,52.72355,40.46769,20.01675],[11.44972,27.03051,2708.89701,74.53535,120.42881,80.3134,50.9061,2638.26872,26.0617,50.17129,3103.53641,66.45216,251.21612,342.79264,94.59858,77.81232,22.5519,52.63437,41.25848,20.39312],[11.49972,26.72993,2711.07576,74.08117,120.40016,80.2582,49.14854,2640.02638,25.17688,50.28227,3105.38312,66.50499,248.54103,342.87578,94.63042,77.43154,22.79451,52.45293,41.49024,16.23989],[11.54972,26.99816,2712.06519,74.46809,120.40235,80.29214,49.74865,2641.5116,26.74488,50.37783,3107.24985,66.48068,249.70443,342.92652,94.51858,77.50974,22.73912,52.05775,40.25993,20.92449],[11.59972,27.24048,2712.90877,75.4729,120.39793,80.2044,50.06457,2642.6783,27.20528,48.73588,3107.84174,66.51485,246.66987,343.55726,94.61604,77.37738,22.70481,51.94946,41.23331,15.34821],[11.64972,26.80753,2710.34917,75.22999,120.39344,79.91001,50.43739,2639.53755,22.57265,49.28547,3106.64264,66.44542,245.36264,343.02173,94.60212,76.79221,22.42903,51.76355,40.56745,17.31969],[11.69972,26.64187,2709.18721,75.0299,120.41486,79.76218,48.79766,2638.75532,25.20418,48.5697,3104.43713,66.31312,246.93431,343.0223,94.51286,77.35001,22.87415,51.58411,41.44908,19.50325],[11.74972,26.99026,2712.14203,74.36903,120.39307,79.93567,49.15984,2640.63,25.57145,50.91969,3107.53833,66.24182,247.5815,342.8393,94.54372,77.21707,22.55252,51.29212,40.858,18.38318],[11.79972,26.9038,2711.13923,74.14903,120.41899,79.8777,50.3255,2639.80111,25.28998,52.94737,3108.39832,66.18583,243.29492,342.656,94.49547,77.34851,22.35436,50.54868,41.03151,18.08689],[11.84972,26.68834,2713.85096,74.8183,120.42507,80.09433,49.08693,2643.5458,27.52846,49.08967,3110.01222,66.16482,241.37768,343.08176,94.52063,77.65744,23.02567,50.19358,41.15899,18.19959],[11.89972,26.77563,2716.11784,75.0573,120.40038,80.32876,50.45413,2645.57458,26.54625,50.91457,3114.00578,66.1801,240.69597,342.31211,94.44223,77.36437,22.3857,49.97507,41.49444,19.42073],[11.94972,27.18076,2716.2201,74.83059,120.40222,80.0157,49.29671,2644.50521,26.33498,51.14044,3112.62359,66.13359,237.07605,342.61766,94.54256,77.42751,22.32464,49.4203,41.28021,16.04754],[11.99972,26.94855,2717.35162,74.18127,120.3706,79.97666,49.45337,2646.51498,23.79423,48.90343,3112.32794,66.04439,236.38433,343.24017,94.62976,77.63066,22.87529,49.04704,40.30039,19.51175],[12.04972,26.46142,2718.5815,74.43466,120.40605,79.80109,50.72824,2647.79005,23.73817,50.38281,3114.2074,65.9664,235.50791,343.21721,94.6532,77.35862,22.71729,48.82334,41.48873,18.90465],[12.09972,26.89603,2718.12561,74.52164,120.37568,79.69896,51.03786,2647.38272,25.41814,49.98318,3114.2138,65.82912,236.46175,343.49291,94.5936,77.32213,22.57231,48.49963,40.61125,19.7713],[12.14972,26.66721,2720.43791,75.19204,120.44448,79.67624,47.85429,2648.96036,25.02825,50.42279,3115.49219,65.7304,233.57776,343.37697,94.64842,77.19994,22.83232,48.21606,41.48507,19.99345],[12.19972,27.10554,2723.40231,74.56501,120.39889,79.84608,49.37843,2653.1596,24.487,50.11892,3117.60911,65.71479,233.24011,344.01208,94.46835,77.70647,23.20613,47.97196,41.63165,15.72988],[12.24972,26.93301,2724.15705,75.41759,120.38526,79.95238,50.91652,2653.7378,23.90164,51.66152,3118.59696,65.72558,231.33039,344.16159,94.54498,77.27935,23.14708,47.74961,41.54152,18.81289],[12.29972,26.76295,2722.17046,75.36716,120.39636,79.69738,49.90151,2651.14114,26.69147,48.55467,3117.27722,65.65087,231.97061,343.98482,94.6422,77.26529,22.84401,47.25416,41.55717,17.01104],[12.34972,26.49819,2724.95492,74.76825,120.42736,79.82173,48.59241,2654.43245,24.20551,48.51687,3120.21954,65.60615,229.8318,343.89389,94.33243,77.42032,23.06227,47.14835,41.0529,18.57331],[12.39972,26.76222,2723.70964,75.14546,120.4458,79.68535,49.20438,2653.44357,25.14931,50.36274,3119.539,65.53885,228.84029,344.10058,94.40823,76.97138,23.28092,46.34488,41.96497,16.36552],[12.44972,27.25035,2722.41791,75.19575,120.3914,79.55782,50.41685,2650.42463,27.10013,50.69406,3117.94081,65.44539,229.75033,343.53473,94.35864,77.1499,22.59266,46.27522,40.65306,15.29233],[12.49972,26.69598,2722.38519,74.35989,120.40551,79.64869,47.88694,2652.17433,23.96036,49.59773,3117.61113,65.36723,226.38173,343.65915,94.54298,77.48779,23.18115,45.97361,41.85387,18.02069],[12.54972,26.86015,2725.16359,76.06397,120.38766,79.89314,51.37301,2655.07643,25.94762,49.10696,3120.11093,65.37997,224.09809,343.77765,94.35319,77.36908,23.00843,45.22379,41.62222,18.98663],[12.59972,27.0762,2725.20494,75.78663,120.40895,79.8555,50.93515,2654.34975,23.67007,49.31464,3120.79834,65.33801,222.13643,343.23419,94.44901,77.1388,22.75335,44.75454,42.13036,19.00223],[12.64972,26.95001,2722.5906,74.28865,120.37435,79.50496,51.62768,2650.64602,26.21348,49.195,3119.03505,65.22244,220.35127,343.4559,94.53508,76.77316,22.68039,44.28174,40.46267,17.42051],[12.69972,27.1041,2725.58482,74.55368,120.3854,79.59448,49.93033,2654.6025,25.10739,50.40829,3117.7527,65.1267,219.58123,343.78374,94.70906,77.1412,23.19065,43.73413,41.35744,18.29477],[12.74972,27.13898,2726.04733,75.014,120.39167,79.77936,50.48578,2655.73182,26.7219,50.17381,3118.98762,65.06868,217.60706,343.96307,94.59823,77.55133,23.65155,43.57875,41.22514,20.68412],[12.79972,27.19407,2723.9498,74.55079,120.39055,79.73258,49.40078,2653.95584,24.96243,49.97473,3119.13115,65.02343,213.53136,343.19737,94.59561,77.20168,23.24823,43.21539,41.24637,18.20356],[12.84972,26.69807,2721.93085,74.79325,120.39856,79.43771,51.23445,2650.47603,24.4784,50.96272,3117.95675,64.93741,213.44622,343.18994,94.64617,76.89076,22.86463,42.8166,41.12406,15.50021],[12.89972,26.76279,2722.13456,75.21778,120.37906,79.50611,50.86337,2651.3176,24.82097,49.73706,3116.25888,64.83213,213.0462,343.19821,94.56606,77.19457,23.01324,42.22382,41.51893,16.41551],[12.94972,27.07252,2723.50823,75.49351,120.41158,79.65876,51.48994,2653.0975,25.44008,47.84187,3118.44566,64.77765,208.66661,343.02028,94.52008,76.75415,22.9486,42.15188,41.55315,18.11964],[12.99972,27.06359,2722.71509,75.33851,120.40566,79.77566,49.32971,2651.75696,25.50928,52.69799,3119.50281,64.75958,209.44144,342.35245,94.55914,77.43462,22.76253,41.65299,41.4583,18.03682],[13.04972,26.86675,2720.81425,75.4041,120.42915,79.76721,48.95014,2650.75186,24.68556,48.67113,3117.76351,64.7631,208.64977,342.40915,94.40527,76.89185,22.82179,41.79146,41.88277,18.35695],[13.09972,27.02934,2716.15527,74.94499,120.38299,79.48125,49.87619,2644.80605,26.0236,49.89707,3113.9215,64.7154,208.20807,341.56537,94.52531,76.8434,22.32836,41.82301,41.21986,17.0578],[13.14972,26.81632,2714.6324,75.96847,120.3977,79.55477,50.20413,2643.35,25.37795,49.96268,3112.17246,64.67594,207.7553,341.0828,94.5037,76.89207,22.37452,41.64508,41.2698,16.7983],[13.19972,26.80525,2716.186,74.89362,120.37266,79.72451,52.34734,2644.49883,27.04383,51.50649,3112.65511,64.67194,208.17694,341.30789,94.88436,77.25861,22.42382,41.62092,40.74947,17.71437],[13.24972,27.12626,2715.77978,75.42455,120.37102,79.91339,49.27737,2644.4685,24.07731,50.37136,3111.98454,64.67718,207.63974,341.22695,94.57388,77.3563,22.5995,41.43756,40.83846,17.89252],[13.29972,26.92328,2716.89402,75.29916,120.38148,79.95578,51.99609,2645.49814,26.06284,50.11167,3112.67396,64.70766,206.61795,340.89527,95.00859,77.45379,22.5598,41.3293,40.24775,20.31983],[13.34972,26.85742,2719.09467,75.05876,120.4087,79.95756,49.7881,2647.00948,25.8106,50.87429,3116.46174,64.7172,205.72058,340.43038,94.769,77.21028,22.34322,41.13171,41.06448,16.49214],[13.39972,26.54063,2718.50205,75.53329,120.39249,79.75699,49.59495,2647.14206,24.68524,49.00168,3117.14625,64.69483,202.93122,340.76289,94.93474,76.96796,22.18975,41.0407,40.69951,18.28312],[13.44972,26.78054,2720.36397,74.83148,120.406,79.81441,48.85895,2649.63886,25.89241,50.06714,3117.4331,64.65457,204.19012,340.87759,94.68111,77.3273,22.45437,40.76783,40.7002,19.83448],[13.49972,27.23258,2719.71452,75.29841,120.41363,79.8082,50.82879,2648.57976,28.60805,50.51414,3118.30479,64.5884,204.42527,340.73432,94.56219,77.36771,22.0952,40.58684,41.7208,18.64583],[13.54972,26.91286,2720.89796,76.40392,120.41471,79.98033,49.03788,2649.91023,23.87036,51.52911,3119.30834,64.58747,203.42035,340.81578,94.6001,77.52113,22.5822,40.52883,40.4951,15.86473],[13.59972,26.81613,2718.37239,75.47294,120.42847,79.88365,46.64061,2646.77826,26.86099,49.25155,3117.29258,64.6171,202.74631,340.66604,94.55305,77.05207,22.22801,40.30473,41.87285,19.00121],[13.64972,26.83878,2715.39567,74.4972,120.38316,79.77718,49.34364,2643.76056,25.52043,50.40143,3115.06344,64.5511,202.12766,340.18861,94.75267,76.83116,22.09349,39.83638,39.84079,15.08718],[13.69972,26.91391,2713.63685,75.26109,120.42214,79.71419,48.6928,2642.47955,26.20855,50.86255,3111.50755,64.50115,201.28456,340.08584,94.59303,77.06306,22.09818,39.81769,41.90518,18.94285],[13.74972,26.81134,2710.93486,74.82743,120.38878,79.6767,48.83246,2639.77278,24.08056,51.60108,3110.67997,64.43361,200.06479,339.62058,94.75019,76.7746,22.01673,39.70162,39.97386,20.06206],[13.79972,26.86692,2711.13207,74.75386,120.42719,79.72866,47.84712,2639.70271,25.30788,49.76618,3110.77142,64.41153,201.09576,339.46924,94.65082,76.90584,21.90917,40.39663,41.24247,17.86353],[13.84972,26.83188,2710.43572,75.41812,120.39243,79.86064,49.03852,2639.03705,23.34193,48.84727,3109.16799,64.44782,202.75201,339.08169,94.62251,77.36019,21.94066,40.56409,40.14653,20.38421],[13.89972,27.2876,2712.12307,75.83283,120.41418,80.18517,50.84916,2640.44768,24.14039,49.45834,3110.41055,64.54714,207.12234,339.10663,94.6477,77.31396,21.96942,41.00417,41.87076,17.52015],[13.94972,27.02524,2709.59674,74.7452,120.39909,80.11902,50.02906,2636.98724,24.79707,49.15732,3109.60106,64.64491,204.87422,339.04073,94.6344,77.15382,21.64817,41.36171,40.51202,17.13334],[13.99972,26.58282,2706.62941,76.06227,120.41747,79.95968,50.71282,2634.83294,23.32754,50.05829,3106.28638,64.70376,207.20952,338.61212,94.67227,76.7887,21.74454,41.27851,41.50778,21.61456],[14.04972,27.12582,2704.8119,74.85452,120.39715,79.86933,50.46421,2633.6301,25.89441,48.85748,3104.4299,64.70064,205.08297,338.59514,94.57493,76.98751,21.51753,41.67468,40.71014,19.53018],[14.09972,26.91743,2704.91734,74.92486,120.40076,80.0589,50.96061,2632.89911,25.68883,49.63298,3105.89823,64.7296,207.53651,338.30979,94.60785,77.32103,21.36651,42.13164,41.16715,19.84893],[14.14972,26.77939,2704.61396,75.37097,120.38411,80.16892,47.85255,2632.96537,25.93102,49.97604,3103.59815,64.79262,209.44283,338.70287,94.77819,77.30183,21.877,42.08088,40.19023,18.51192],[14.19972,26.60821,2703.59004,75.98235,120.39432,80.16629,48.79008,2630.81657,26.38417,49.95975,3103.01809,64.85577,209.96362,338.28167,94.74389,76.88089,21.56813,42.37204,40.56441,19.09483],[14.24972,27.31094,2701.57126,75.2129,120.39101,79.92697,49.78465,2629.12791,24.35359,48.12417,3102.38867,64.87358,210.81855,337.9246,94.84936,76.91876,21.51014,42.48191,40.89114,17.87184],[14.29972,27.06692,2703.9885,75.59614,120.3909,80.02163,50.36555,2632.59636,23.92858,49.91571,3102.19754,64.86483,212.11843,338.96982,94.77183,77.28327,21.83084,42.84921,41.17902,17.31642],[14.34972,26.9316,2703.90701,74.70069,120.40621,80.05889,50.20767,2631.18654,26.51959,49.81452,3103.25211,64.93003,214.0105,339.10258,94.78911,77.30654,21.71945,43.16866,41.08078,20.24171],[14.39972,26.87887,2703.54587,75.48334,120.40517,80.14526,49.01441,2631.5732,23.72324,49.17854,3103.00339,64.9717,214.65999,338.79506,94.69281,77.16495,21.68138,43.39848,40.70087,17.15991],[14.44972,27.00403,2701.65049,76.29852,120.41007,79.99538,49.39799,2629.44602,24.91748,51.12738,3101.486,65.05072,214.00344,339.19524,94.81365,76.89451,21.36934,43.78299,40.59237,18.84067],[14.49972,27.44166,2702.67112,74.59319,120.38353,80.02273,51.26903,2630.31294,25.39158,50.23152,3101.10667,65.03594,219.00625,339.00056,94.84228,77.091,21.49598,43.95792,39.94131,21.07031],[14.54972,27.01293,2702.57489,74.23702,120.41314,80.03442,51.06387,2630.53794,24.75272,50.38105,3101.02654,65.08133,220.02481,339.31099,94.79081,77.15894,21.52813,44.72324,41.12319,18.69585],[14.59972,26.84032,2701.80563,74.99759,120.39406,80.11718,49.06618,2630.33664,25.854,50.64314,3101.50469,65.15309,222.06408,338.90447,94.69534,77.32461,21.85114,45.20523,40.61271,17.84698],[14.64972,27.00841,2702.75081,74.6951,120.40763,80.29408,50.25618,2630.75567,25.35458,48.67203,3102.25683,65.27994,223.12695,339.20201,94.59324,77.56694,21.59666,45.66836,41.19882,16.35034],[14.69972,26.98688,2702.33533,75.87624,120.42837,80.48306,48.41169,2631.14477,24.30797,49.12509,3102.84931,65.43425,223.91204,339.235,94.51655,77.57722,21.85809,46.03394,42.01755,18.33914],[14.74972,26.65082,2698.50714,75.4574,120.3894,80.25309,51.03363,2625.65964,24.71523,48.74137,3100.60819,65.54897,226.21001,338.70922,94.59145,77.26706,20.94436,46.4657,41.47846,16.1401],[14.79972,26.46428,2697.44552,74.89307,120.39304,80.13838,51.24421,2625.50756,25.8708,48.79896,3098.84918,65.56278,224.58596,338.67325,94.71022,77.07305,21.55679,46.44777,41.18913,18.90718],[14.84972,27.08446,2696.27509,75.20387,120.37017,80.02075,51.19387,2623.50163,24.9655,50.9652,3095.48601,65.56984,226.06137,339.02283,94.68536,77.13245,21.48065,46.89353,40.23427,17.69397],[14.89972,26.95601,2695.83662,74.74491,120.4208,80.07043,49.86805,2623.85857,23.98313,49.76124,3095.55491,65.55957,229.53837,339.39447,94.61357,77.17808,21.39505,47.12645,41.2057,20.70513],[14.94972,26.91228,2696.66517,74.22371,120.40095,80.1572,50.49021,2625.13865,24.0723,50.3188,3095.85872,65.5856,228.12125,339.59007,94.64936,77.33799,21.83168,47.25277,41.07907,15.7917],[14.99972,26.81561,2696.78602,74.94441,120.39152,80.29914,48.7894,2624.36154,24.15298,50.14332,3096.37746,65.69168,230.76516,339.37758,94.59106,77.29278,21.67931,47.63503,41.79769,18.03143],[15.04972,26.64471,2695.69889,74.93195,120.40342,80.41296,49.89955,2625.07412,27.3527,49.12691,3096.16257,65.78778,233.90017,339.47274,94.57185,77.64877,21.45421,48.23442,41.13938,19.36638],[15.09972,27.04366,2696.26098,74.57985,120.39852,80.37754,48.43004,2624.03959,25.24691,49.84687,3095.22993,65.86326,233.51553,339.75776,94.59091,77.21099,21.7372,48.64035,40.93708,19.18316],[15.14972,26.85757,2697.69627,75.3249,120.39626,80.39758,47.94373,2625.53684,24.75883,48.29543,3095.76965,65.91815,235.67227,339.70393,94.73823,77.33483,22.04967,48.94739,40.78182,18.88974],[15.19972,26.88773,2696.55867,75.49215,120.38282,80.11801,50.94064,2625.09291,24.98206,50.05713,3094.9474,65.96367,235.73622,340.22307,94.71056,76.90578,21.68594,49.4344,40.70583,16.50108],[15.24972,27.00754,2696.68221,74.99865,120.38511,80.01629,50.16739,2624.29469,26.58833,49.35404,3094.6629,65.94186,238.52924,340.64883,94.90761,77.27682,21.5097,49.79678,41.03852,15.79497],[15.29972,26.71618,2697.50703,74.52361,120.40026,80.15412,52.01084,2626.08604,25.36711,50.14615,3096.61323,65.97114,239.08002,340.61449,94.55441,77.26172,21.70207,49.78136,41.37711,19.22537],[15.34972,26.90201,2698.73736,74.58993,120.40416,80.08118,50.83706,2627.63645,25.48245,51.15489,3098.21008,65.9909,239.8392,340.59171,94.6206,77.49672,21.73928,49.98287,40.80378,19.40179],[15.39972,26.99871,2703.84743,74.48692,120.42952,80.4403,50.16466,2632.92674,23.74559,50.93242,3102.10673,66.08941,238.83168,340.97697,94.49136,78.1266,22.02385,50.49356,41.81478,17.35566],[15.44972,26.59586,2706.16293,74.68821,120.43203,80.71688,50.10105,2635.52482,24.88803,48.75468,3106.48991,66.23977,241.40993,340.93858,94.23145,77.96376,21.78635,50.80983,41.01265,16.90894],[15.49972,26.91702,2703.10631,75.22488,120.45242,80.34268,49.55851,2631.17947,23.29755,49.9041,3103.18879,66.31903,242.71407,341.12644,94.29609,77.08481,21.57612,51.13751,43.11596,18.21159],[15.54972,27.00104,2699.64033,75.32022,120.36631,80.05922,50.36641,2628.28958,26.4025,51.09908,3099.10028,66.30493,244.62357,341.34184,94.47896,77.21017,21.99018,50.8678,40.22143,18.21948],[15.59972,26.395,2702.17933,74.64565,120.42183,80.19638,49.69717,2631.63421,24.95884,48.38365,3098.02462,66.28181,244.23158,342.39815,94.69476,77.52353,22.50717,51.27853,41.05865,18.06506],[15.64972,27.04961,2703.51597,74.72713,120.35298,80.22658,48.40798,2631.95633,24.32014,51.47799,3100.36622,66.31165,243.5863,342.54013,94.61312,77.32175,22.24707,51.21896,40.35267,17.80892],[15.69972,27.13965,2704.93751,74.48271,120.39471,80.08454,51.08297,2633.50392,22.87087,52.02001,3101.19999,66.30572,246.11504,342.79381,94.8268,77.02778,22.32648,51.45478,40.81297,19.04103],[15.74972,26.8625,2706.41145,75.4302,120.39044,79.99622,47.59913,2635.16644,26.36312,49.23609,3102.3616,66.26848,243.52383,343.75974,94.56187,77.17889,22.57389,51.70197,40.5579,16.34769],[15.79972,27.14519,2709.80433,74.14774,120.43166,80.06185,49.86011,2638.51441,24.98299,49.361,3104.23409,66.23424,246.48288,343.60942,94.52201,77.53167,22.81514,51.7903,41.61039,17.6102],[15.84972,26.81607,2710.0554,74.59927,120.38651,80.11855,50.65556,2639.19752,26.02684,49.52884,3104.86347,66.30006,245.95389,344.29891,94.48745,77.45109,22.77471,51.93655,41.22953,18.02905],[15.89972,26.52457,2709.73267,74.90858,120.42644,80.06013,48.41279,2640.13335,25.03677,51.00838,3103.58865,66.30588,248.16074,344.15285,94.47903,77.08731,22.92763,52.30142,41.57757,17.605],[15.94972,27.03494,2709.05979,74.89493,120.4177,80.18446,51.16616,2638.72676,24.32587,49.97964,3104.93484,66.3577,250.54911,343.33986,94.39297,77.50872,22.55392,52.51357,41.52239,18.16795],[15.99972,26.82976,2706.56082,75.34117,120.44495,80.15275,51.4818,2636.08438,24.84678,49.33782,3101.57377,66.41129,249.50623,343.62822,94.23466,77.22103,22.6428,52.75735,42.15552,17.52967],[16.04972,26.86371,2702.44184,74.76121,120.40023,79.94057,49.83166,2631.42999,25.39347,48.27058,3098.76168,66.42115,248.37052,343.53238,94.34938,77.13408,22.33082,52.00932,41.54345,15.79035],[16.09972,26.81191,2702.21384,76.31048,120.39655,79.96877,49.66111,2632.2926,24.51573,49.98087,3095.81015,66.39213,247.17966,344.21679,94.60053,77.01896,23.18675,52.17649,41.75889,17.76261],[16.14972,27.06199,2701.10424,74.81428,120.38232,79.96983,50.55632,2630.895,23.21119,48.78993,3093.87349,66.36493,248.64804,344.03705,94.56833,77.40021,22.93677,51.68595,40.7107,15.42278],[16.19972,27.06029,2700.10543,75.10705,120.38208,79.87433,50.09965,2630.04723,25.76331,50.05533,3092.90143,66.33488,247.16168,343.84834,94.81536,76.84724,22.75282,51.81396,41.38157,17.31505],[16.24972,26.94536,2700.74024,74.42373,120.37544,79.72369,50.79956,2628.92207,27.34063,50.24593,3095.85958,66.26263,246.48331,343.50564,94.66517,77.19858,22.57005,51.60077,39.89035,17.53102],[16.29972,26.69172,2704.20905,75.58891,120.44148,80.04727,50.25451,2633.68421,24.21486,51.62138,3099.67003,66.251,246.94251,343.39048,94.5666,77.49788,22.62706,51.72773,41.8203,20.35104],[16.34972,26.3747,2704.53687,74.79492,120.39636,80.09206,49.7942,2634.011,24.80749,49.95889,3099.11054,66.28961,247.08314,343.54952,94.62134,77.54848,22.86121,51.38093,40.45127,16.48169],[16.39972,27.01259,2705.14657,74.54238,120.41748,80.27527,48.14943,2635.02654,25.99192,50.05127,3099.94675,66.35144,246.21065,343.32132,94.60001,77.75995,22.89812,51.56228,41.32169,18.19336],[16.44972,26.80365,2705.17981,75.49237,120.42256,80.33854,49.99743,2634.16852,24.60738,50.53793,3102.21575,66.38668,246.62136,342.9368,94.36943,77.35148,22.47798,51.45019,41.38626,19.41587],[16.49972,27.10128,2701.6179,74.56009,120.419,80.06902,49.78679,2630.74658,25.00529,49.02086,3099.67966,66.38885,244.83362,342.54051,94.18847,77.40561,22.04955,51.14247,42.03565,17.50489],[16.54972,26.9808,2700.78801,75.25493,120.38981,80.15435,48.78959,2629.969,24.72831,51.45458,3098.92892,66.36018,243.95338,342.40482,94.42033,77.19753,22.0165,50.91167,40.83289,19.76756],[16.59972,26.59659,2701.94576,74.945,120.40403,80.10077,49.82853,2630.48171,24.96281,48.7056,3098.09168,66.30738,241.74378,342.58939,94.44454,77.1757,22.5248,50.87986,41.48186,19.39221],[16.64972,26.51853,2698.94752,74.82075,120.39109,80.02869,51.88893,2628.34625,23.53374,49.14138,3095.91953,66.2727,243.99568,342.40807,94.49978,77.15172,22.45308,50.67846,41.23571,16.71805],[16.69972,26.73919,2699.98091,75.46651,120.39194,80.18674,50.6845,2630.11751,24.88245,50.32077,3094.29928,66.2566,241.47526,342.49763,94.43955,77.53573,22.9469,50.65986,41.46228,16.02463],[16.74972,27.17786,2700.53785,75.32442,120.40242,80.36143,49.74651,2629.85887,24.92514,49.54327,3097.0641,66.29648,241.80992,342.3058,94.62145,77.52512,22.32987,50.45003,40.78887,18.81713],[16.79972,27.2072,2700.90815,75.1566,120.44151,80.46763,49.59921,2630.23779,23.95276,49.35619,3097.38668,66.34426,241.48965,341.98362,94.34368,77.78755,22.52641,50.3733,41.59901,19.49785],[16.84972,27.10431,2700.73469,74.75318,120.3729,80.3873,50.39256,2629.8307,24.36255,50.96747,3096.64456,66.36283,239.4705,341.97543,94.56402,77.3318,22.26085,50.33568,41.01419,18.35261],[16.89972,27.08767,2698.73094,75.37587,120.37124,80.21566,49.00038,2628.34346,23.90908,50.4267,3096.33555,66.34184,241.74476,341.97335,94.57432,77.3647,22.16195,50.29779,40.86308,14.83571],[16.94972,26.80858,2700.63345,75.12339,120.38899,80.23589,49.80523,2628.90389,24.53331,50.08683,3096.48883,66.30421,238.43106,342.28982,94.66061,77.13017,22.64314,50.08534,41.25812,17.93145],[16.99972,27.21535,2698.33117,74.24507,120.38361,79.99171,49.82229,2627.03285,25.28408,49.79755,3095.2571,66.21449,239.55586,341.89578,94.6344,76.96095,22.3077,50.02088,40.45419,19.25131],[17.04972,27.36698,2697.82228,75.66172,120.37397,79.98999,48.70199,2626.81247,27.69364,49.84497,3092.68711,66.13362,242.17996,342.3171,94.75319,77.32061,22.40607,49.81908,41.21764,18.74894],[17.09972,27.05138,2698.82018,75.01012,120.34439,80.12741,50.25465,2627.02226,26.37369,49.64361,3094.17884,66.11115,237.98475,342.05021,94.79763,77.4937,22.21554,49.7186,39.66021,18.50819],[17.14972,27.09882,2702.73702,75.00447,120.41536,80.4457,50.96354,2632.76087,26.47029,50.6306,3097.30323,66.13858,237.53943,342.29289,94.56546,77.63943,22.69332,49.52844,42.08292,18.41241],[17.19972,26.57774,2702.82724,74.25448,120.40324,80.50706,49.31702,2631.72572,25.6222,48.77906,3099.38996,66.1824,235.68709,341.96507,94.54167,77.53512,22.35203,49.46661,40.90097,20.24853],[17.24972,26.44123,2698.49076,75.43579,120.41305,80.30889,50.47483,2627.95458,23.17103,50.10531,3095.73261,66.21896,235.77092,341.85459,94.46816,77.25043,22.34492,49.20998,42.00044,18.2327],[17.29972,27.07802,2695.47786,75.25193,120.39719,80.22682,49.71428,2624.09969,24.16057,50.06475,3093.19935,66.17321,238.93288,341.3369,94.6992,77.29808,22.04604,49.27067,40.90202,19.82073],[17.34972,27.12817,2691.70222,75.1513,120.40696,80.02285,52.663,2620.00799,24.86313,49.95989,3089.27266,66.14895,237.17489,341.27232,94.46089,76.77395,21.62385,49.25212,41.02774,17.12684],[17.39972,26.51629,2690.5567,74.88076,120.42751,80.14011,51.37306,2619.52327,25.21088,48.91603,3087.18394,66.06976,237.73054,340.97377,94.64958,77.60011,21.99942,49.25303,41.09869,18.03438],[17.44972,27.30547,2690.96136,75.1373,120.40519,80.35641,50.1261,2619.37261,24.01707,50.54916,3090.03385,66.10511,237.26933,340.2485,94.50773,77.56872,21.91269,48.98898,41.0921,17.88818],[17.49972,26.75139,2691.70652,75.48511,120.40565,80.54207,49.87529,2620.13827,24.16309,50.82549,3090.24491,66.14639,235.29648,340.48523,94.54256,77.87898,21.87793,49.28887,40.95778,17.61616],[17.54972,26.80044,2690.9435,75.00854,120.39679,80.55785,49.13685,2619.97945,25.63644,47.67566,3089.22214,66.23426,233.84694,339.69391,94.56084,77.32623,21.54698,49.12832,41.35473,17.2734],[17.59972,27.0119,2690.37999,74.73225,120.39008,80.45286,49.7399,2618.10432,25.89391,49.8942,3088.66289,66.24243,234.34547,339.77354,94.71927,77.44504,21.58534,49.3103,40.78497,16.01705],[17.64972,26.93656,2689.63736,74.77583,120.4095,80.42765,50.11625,2617.56526,23.86277,48.67116,3088.48835,66.24104,237.57302,339.44125,94.69834,77.17305,21.48138,49.13683,40.92915,16.95718],[17.69972,27.20374,2689.19619,75.46794,120.3786,80.41133,53.14644,2617.47318,24.15153,51.18063,3089.60402,66.17966,235.97153,339.34327,94.65008,77.64037,21.21998,49.15344,40.65618,18.58384],[17.74972,26.66848,2690.0251,74.24063,120.40424,80.58717,49.50024,2618.6176,26.13914,50.28494,3089.04903,66.21201,234.20958,339.31002,94.80011,77.49443,21.48284,49.0773,41.24787,19.07427],[17.79972,27.08218,2689.40623,73.86929,120.38405,80.44508,49.89704,2617.35184,24.99026,50.59681,3089.19341,66.18507,233.61749,338.87062,94.69935,76.90913,21.38193,48.36831,40.95205,22.09778],[17.84972,26.80589,2689.79764,74.77583,120.40709,80.37406,50.42589,2618.37513,25.13056,49.50417,3089.64833,66.08963,230.95768,339.12241,94.641,77.52023,21.44931,48.29796,40.80328,19.8972],[17.89972,26.84368,2690.26915,74.96309,120.42282,80.44361,49.77729,2618.70692,25.23697,50.44829,3089.65589,66.08442,231.38512,338.88915,94.5275,77.76095,21.53624,48.08525,40.68766,19.56747],[17.94972,26.76019,2692.55854,74.93902,120.41111,80.64676,48.93502,2620.88624,26.12192,50.95352,3092.1341,66.05431,229.48889,339.04448,94.65518,77.78001,21.48209,47.88751,40.74524,18.34993],[17.99972,26.71476,2695.56279,74.63567,120.41264,80.83816,49.48846,2624.62867,24.95989,51.43322,3095.15282,66.09202,231.57912,338.90652,94.46775,77.79212,21.50447,47.56632,41.04695,19.71782],[18.04972,26.83694,2694.51779,74.55404,120.4084,80.66955,49.31741,2623.06313,26.23748,50.2258,3095.73832,66.11764,229.18445,339.16621,94.67093,77.24598,21.08385,47.80184,41.34019,19.98223],[18.09972,27.33601,2693.69894,74.48606,120.40108,80.47513,48.88278,2621.52521,24.25835,50.18097,3093.58844,66.06331,228.16855,339.00689,94.58879,77.32507,21.09212,47.36258,41.09737,17.53436],[18.14972,27.06215,2693.01145,75.1423,120.37719,80.35473,51.38589,2620.57876,25.88309,49.18153,3093.82557,65.97666,230.09379,339.05161,94.76958,77.29384,21.14651,47.22835,40.78979,16.8383],[18.19972,26.99965,2696.12638,73.69599,120.39007,80.41357,49.33615,2623.76152,25.10694,50.07722,3096.29279,65.91936,230.55597,338.87171,94.68353,77.73509,21.35252,46.95586,40.75804,20.14173],[18.24972,27.19273,2699.05682,75.38721,120.40266,80.61146,50.59317,2627.85462,23.23991,50.07128,3097.67485,65.89814,226.64806,339.11538,94.74866,77.63444,21.77527,47.01878,40.41537,17.09593],[18.29972,26.73677,2701.3439,75.36833,120.41618,80.61477,49.14434,2629.29472,26.88306,49.91398,3099.90719,65.91716,229.19409,339.79626,94.62688,77.70061,21.95974,47.27416,41.35025,18.5509],[18.34972,27.05897,2700.39722,74.72966,120.41871,80.50909,48.79632,2629.04408,23.94004,51.14431,3100.50455,65.91453,225.48216,339.70166,94.6292,77.14827,21.80501,47.31928,41.05991,18.70254],[18.39972,27.237,2696.14138,75.17159,120.39943,80.12207,48.66605,2624.10035,24.51172,49.13612,3098.61943,65.83388,227.57567,339.18893,94.59017,77.18534,21.05458,47.22839,40.81876,16.93515],[18.44972,27.24652,2697.17357,74.59107,120.40054,80.14956,47.30985,2625.82018,25.77481,50.64714,3098.8604,65.74669,229.66058,339.43085,94.57665,77.28725,21.28026,47.36291,40.93772,16.02962],[18.49972,26.74588,2699.41257,74.70172,120.37731,80.14342,51.13951,2626.67509,26.75643,49.52185,3100.68146,65.71633,230.8396,339.34315,94.61037,77.03049,21.25597,47.18711,40.69861,16.36163],[18.54972,26.88435,2702.98245,74.69984,120.43601,80.2088,49.02594,2630.78119,26.55492,50.44501,3102.09342,65.64607,227.20892,340.28485,94.56812,77.51654,21.68005,47.00192,41.53772,18.62331],[18.59972,27.10307,2705.62628,74.94613,120.40439,80.2882,50.05869,2633.88993,24.93577,48.73059,3104.12164,65.64164,228.53966,341.31303,94.42992,77.76939,21.97865,46.61077,40.69542,19.30203],[18.64972,26.77097,2707.55447,74.65209,120.39686,80.34666,48.77819,2636.30479,24.71267,49.34498,3104.52692,65.66188,226.15279,341.25566,94.5062,77.70836,22.2393,46.74989,41.90972,18.85844],[18.69972,26.99988,2708.7739,74.97073,120.41261,80.30519,51.12111,2638.33505,25.12169,51.10626,3105.06033,65.6825,227.25293,341.74051,94.48181,77.28079,22.328,46.61173,41.01348,17.03774],[18.74972,26.67187,2710.13137,74.72312,120.40573,80.2688,50.81257,2638.12698,25.94158,48.76486,3108.63057,65.67517,226.8414,341.67349,94.49003,77.58047,22.06004,46.41929,41.70329,17.47098],[18.79972,26.57422,2711.7616,74.9039,120.40159,80.24753,50.85966,2640.75351,25.32056,51.38846,3109.62761,65.65143,227.38615,342.02089,94.55765,77.75426,22.2289,46.44214,41.01696,17.84809],[18.84972,27.06974,2712.93578,74.82546,120.37591,80.32903,50.69028,2642.14016,25.32944,51.98255,3111.31298,65.64505,224.18918,342.5986,94.39317,77.59506,22.43707,46.36363,41.43232,17.39295],[18.89972,26.83681,2714.22098,74.17334,120.3936,80.16735,51.98526,2643.42118,24.07987,49.04671,3110.0819,65.63277,226.9419,343.07835,94.56888,77.46931,22.80534,46.3706,40.90512,17.93731],[18.94972,27.05702,2710.78831,74.96028,120.39976,79.82658,48.85204,2640.05255,25.27992,50.07419,3108.15854,65.53919,225.17622,342.80082,94.3545,76.82926,22.5079,46.21772,41.63116,17.1179],[18.99972,26.80396,2710.68889,74.05691,120.40106,79.66745,49.48534,2639.92663,24.31941,49.91978,3106.48238,65.42967,227.01824,343.27588,94.46877,77.17934,22.67838,45.85414,41.3788,19.55416],[19.04972,26.84089,2712.07048,75.85306,120.39754,79.8133,49.25877,2640.62165,24.64263,50.52086,3107.63101,65.3509,223.83063,343.33012,94.48447,77.22398,22.91281,45.73815,41.26157,16.21139],[19.09972,26.8202,2712.82089,75.98081,120.40293,79.92418,50.45181,2642.27873,24.0338,49.5075,3108.96401,65.34082,223.69572,343.07837,94.37621,77.21612,22.74957,45.34344,41.89313,16.5366],[19.14972,26.79719,2713.37004,74.60739,120.39455,80.13643,49.40764,2642.81795,24.59016,50.06234,3108.73328,65.35212,222.17356,342.91857,94.47577,77.67158,22.6912,45.2177,41.2852,16.98898],[19.19972,26.91638,2711.07135,75.06436,120.42961,80.10789,49.39313,2639.87796,24.4856,50.07295,3107.40406,65.38946,221.79944,342.91807,94.33837,77.48507,22.61787,45.06609,41.88548,18.93677],[19.24972,26.62985,2710.02509,75.30205,120.38014,79.95566,50.72802,2638.65019,26.24143,49.79026,3105.23286,65.3846,218.51569,342.97197,94.52415,76.91583,22.4008,44.88882,40.65581,20.40851],[19.29972,27.10414,2708.43222,75.93802,120.38048,79.77781,47.08296,2637.20511,25.73979,49.4319,3104.80926,65.30446,223.12579,342.97135,94.58743,77.16759,22.26973,44.99335,40.7286,18.15981],[19.34972,26.98499,2710.11893,75.02945,120.38316,79.9351,48.64552,2639.81233,24.40303,49.89774,3105.25966,65.26328,221.61891,343.16447,94.6137,77.2457,22.82731,45.09744,40.32244,19.96398],[19.39972,27.28587,2708.86654,75.38008,120.39559,79.76583,49.21321,2637.03334,25.60261,49.36639,3104.85212,65.24704,220.61338,342.68833,94.64882,77.19053,22.43467,45.05925,41.69089,16.65323],[19.44972,26.89743,2710.33014,75.22712,120.39006,79.91023,50.8397,2639.29532,24.45324,48.68484,3106.74532,65.22528,224.34848,342.28919,94.49884,77.43947,22.3535,45.21268,41.03991,17.92558],[19.49972,26.9988,2711.37739,75.15694,120.41314,80.01639,49.53439,2640.55904,23.14152,50.96585,3107.17622,65.26998,220.4128,342.37303,94.58324,77.55123,22.69864,45.14498,41.23558,17.10942],[19.54972,26.66829,2711.8767,74.58351,120.40251,80.10351,49.97055,2640.97956,25.69873,50.43567,3108.43546,65.33717,221.83687,342.34042,94.3992,77.2743,22.73706,45.10677,41.27092,18.85891],[19.59972,26.63525,2711.92043,75.12205,120.39242,80.08224,51.78283,2640.64084,27.30607,50.69426,3107.79659,65.34593,219.62368,342.21883,94.66902,77.17932,22.41656,45.22697,41.15971,17.08279],[19.64972,27.04457,2711.42044,74.95354,120.37698,80.10787,49.4114,2641.10424,23.88303,50.32935,3106.96251,65.36052,224.33425,342.57756,94.49377,77.3778,23.13517,45.22351,40.61324,17.5917],[19.69972,26.71174,2710.70914,75.74546,120.41865,79.9906,49.02598,2640.02543,28.21219,48.87112,3107.24671,65.39463,220.80757,342.36349,94.53451,76.99809,22.54733,45.22739,42.23098,22.92487],[19.74972,27.07578,2710.01223,75.4701,120.3625,79.88141,50.50005,2639.64578,23.78191,50.65051,3106.00156,65.33759,220.58986,342.01388,94.54158,77.21864,22.46422,45.22866,40.26625,16.45123],[19.79972,27.18734,2710.66156,75.38632,120.40556,80.04477,49.35117,2639.78443,23.81281,50.12645,3107.51352,65.33221,219.88123,341.89705,94.5945,77.09512,22.35726,44.82321,41.35229,16.56034],[19.84972,27.01997,2707.81102,74.71735,120.37773,79.84259,48.72374,2636.43791,26.78977,49.774,3105.69236,65.28814,219.49011,341.58804,94.46295,77.36053,22.2563,44.73489,41.0879,20.02227],[19.89972,27.09325,2709.3152,75.67563,120.40414,80.05217,49.96687,2637.74756,26.40974,48.47893,3106.03481,65.30407,221.68677,341.3581,94.63145,77.52905,22.31691,44.71373,41.70934,17.63249],[19.94972,26.96311,2711.12586,75.4794,120.38812,80.26821,47.82852,2640.54812,25.90554,49.19546,3108.0616,65.31993,216.96244,341.55858,94.41347,77.49167,22.45497,44.65794,41.24299,18.35559],[19.99972,26.92923,2713.18826,75.02047,120.4062,80.33548,49.2129,2641.82428,24.50032,49.9502,3109.93748,65.38891,217.49324,341.15749,94.79266,77.32612,22.32947,44.39247,40.7337,19.26807],[20.04972,26.96789,2711.27561,75.74831,120.39346,80.03976,49.80067,2639.91797,23.37697,50.22526,3109.28043,65.37327,219.23205,340.90841,94.58756,77.26881,22.26799,44.32974,40.69912,17.96324],[20.09972,26.81344,2710.20136,75.79398,120.41828,79.88791,48.36806,2638.89115,25.33443,50.62075,3108.44227,65.29591,217.64008,340.93803,94.76617,77.12769,22.34712,44.25847,41.15832,19.59548],[20.14972,26.52079,2709.74406,75.43709,120.41317,79.84276,49.5273,2638.12605,23.505,48.83095,3106.54328,65.24254,216.70089,341.61651,94.57703,76.84671,22.22185,44.1467,41.14607,18.77098],[20.19972,27.33623,2705.92196,74.5565,120.36266,79.48925,51.40426,2633.98458,25.0028,49.0027,3103.93626,65.13698,217.91375,341.51795,94.68481,76.54223,22.1242,43.87726,41.20155,18.82376],[20.24972,26.92387,2708.05185,76.04623,120.40078,79.69571,49.52044,2636.68903,25.92237,49.83887,3101.09259,65.04776,219.27734,341.7907,94.70479,77.33944,22.72428,43.98612,40.66509,15.8258],[20.29972,26.79209,2710.46894,75.10981,120.37961,80.1553,50.27333,2639.4037,25.21493,51.24476,3106.41231,65.08424,214.61684,341.60206,94.764,77.5012,22.59627,43.66909,40.85953,18.32509],[20.34972,26.52985,2711.29672,74.93772,120.40313,80.23073,49.04711,2639.98822,26.88575,49.4826,3107.64271,65.1364,216.33145,341.2989,94.53532,77.51315,22.49184,43.56748,41.26185,17.83617],[20.39972,26.78996,2711.45346,75.2632,120.38456,80.32081,50.71612,2639.35895,24.77995,49.0663,3107.16506,65.22814,213.80874,341.21932,94.72327,77.46274,22.408,43.55274,40.46995,17.38199],[20.44972,27.08189,2708.48244,75.45343,120.39113,80.2091,50.0598,2637.23677,24.71235,49.62257,3105.88614,65.2538,212.43357,341.06557,94.73614,76.91366,22.19551,43.3162,41.04415,19.68204],[20.49972,26.8819,2706.02002,76.26895,120.35939,79.9673,49.54532,2634.72211,24.41374,49.19765,3104.2216,65.20149,215.81786,340.73386,94.89957,77.06128,21.96776,43.24324,40.27369,18.88042],[20.54972,26.97766,2704.42696,74.45077,120.39132,79.8595,49.48581,2632.1962,25.62222,50.60451,3103.85537,65.12116,215.58463,340.27786,94.75452,76.8391,21.79278,43.55059,40.74112,17.1207],[20.59972,27.05619,2706.18608,75.0307,120.39267,79.929,50.4459,2633.8723,24.97874,49.66668,3102.40719,65.08883,215.43119,340.43751,94.7431,77.18172,22.1714,43.23826,40.78409,17.46623],[20.64972,26.97118,2705.29429,75.49934,120.3829,79.84873,49.6561,2633.36734,25.52643,49.63154,3103.27185,65.03539,216.67653,340.49118,94.80783,76.91367,22.13915,43.54904,40.44974,19.43347],[20.69972,27.10803,2705.75541,76.03075,120.38671,79.86327,49.90557,2633.46589,24.94717,52.00705,3101.18605,65.01911,214.93931,340.65701,94.85275,77.04068,22.28907,43.29259,40.17943,19.5704],[20.74972,26.57045,2708.73896,74.67662,120.42682,80.16433,50.05665,2638.85593,23.40029,49.86699,3105.28023,65.03538,215.19695,340.39179,94.6305,77.56629,22.60644,43.45705,40.74504,18.24109],[20.79972,26.92918,2709.985,74.19454,120.39002,80.26862,51.51147,2638.78553,25.60545,48.64222,3109.07022,65.12569,214.17156,340.17819,94.654,77.75136,21.90338,43.80652,40.28593,18.44324],[20.84972,26.90505,2709.62865,74.89297,120.44957,80.19073,49.04481,2638.11362,22.45996,49.42822,3107.17665,65.14073,215.92073,340.38058,94.6137,77.1998,22.06223,43.51838,41.68331,20.38788],[20.89972,26.90818,2707.28619,75.03017,120.36955,80.03819,47.98915,2636.99312,24.8577,51.37872,3106.12675,65.16431,216.35647,340.67585,94.64005,77.17927,22.31132,43.48981,39.87902,14.83586],[20.94972,27.19141,2709.25352,74.84846,120.42736,80.13071,50.79189,2637.12038,23.78623,48.0225,3108.50477,65.14031,216.18696,340.45017,94.72202,77.40117,21.9299,43.70546,41.58091,19.11314],[20.99972,26.81919,2709.79101,74.59647,120.38829,79.98055,51.11177,2637.69963,25.54222,50.91721,3106.75642,65.12629,215.02627,340.89265,94.6946,77.21548,22.02295,43.58981,40.68686,18.36391],[21.04972,26.79638,2709.93751,74.99076,120.41622,80.00727,50.00332,2638.00487,25.07821,49.6583,3108.82592,65.11684,215.73696,340.92699,94.59261,77.56901,21.81047,43.93376,41.19358,17.54692],[21.09972,27.00194,2710.80873,74.53167,120.4078,80.10591,49.20468,2639.18813,24.05508,49.97637,3106.66837,65.1418,216.75666,340.97451,94.50505,77.20873,22.38742,44.13594,41.58466,18.84568],[21.14972,26.79845,2706.31841,74.76282,120.38663,79.97587,50.42006,2635.68677,25.58393,50.0749,3104.14247,65.15619,216.59096,340.81385,94.6169,76.95305,22.22919,44.12179,40.62035,18.71322],[21.19972,26.99274,2705.04092,74.21138,120.41291,79.96707,49.47779,2633.46767,25.31414,50.19487,3103.37039,65.14494,218.90394,340.47805,94.67607,77.31258,22.11072,44.40582,40.57937,18.97985],[21.24972,26.85136,2705.54937,75.082,120.39274,80.07473,50.37757,2633.86028,26.09743,51.56274,3102.4973,65.15815,217.25777,340.90184,94.65606,77.17579,21.96166,44.46695,41.64232,18.70153],[21.29972,26.78675,2705.10447,74.42665,120.36308,79.97803,50.20768,2633.90075,24.87379,51.03665,3103.43351,65.19553,219.20784,340.21593,94.89086,76.98187,22.03791,44.86552,40.12398,17.52948],[21.34972,27.25823,2707.15156,74.81791,120.38886,80.0422,49.46521,2634.86516,25.6667,50.4923,3105.05918,65.20231,220.58019,340.18398,94.65169,77.30672,21.84999,45.32785,40.80683,19.76218],[21.39972,26.8675,2708.87796,76.46695,120.39566,80.07067,50.6939,2637.42159,24.80573,49.57242,3106.21334,65.27612,222.78858,340.85038,94.72996,77.52945,22.30795,45.50053,40.60789,18.71366],[21.44972,27.16963,2709.3593,75.01913,120.40209,80.10753,50.24328,2637.50361,25.58991,50.88546,3106.72903,65.34395,223.69055,340.85444,94.69718,77.19502,22.27781,45.99869,41.58341,18.62424],[21.49972,26.69613,2708.08812,74.79349,120.37598,79.96752,49.13982,2636.58434,24.21107,49.5737,3105.09625,65.37365,225.6137,341.05663,94.72134,77.03492,22.22566,46.3289,40.59661,17.95418],[21.54972,27.07426,2707.29686,75.55536,120.4295,79.82338,49.83239,2635.97304,24.78412,49.65719,3105.91139,65.38577,226.63229,341.24911,94.5771,77.00479,21.96805,46.10264,41.62949,18.3762],[21.59972,26.78141,2709.35275,74.79506,120.40728,80.01685,50.84214,2638.55362,25.82937,50.21028,3107.05738,65.38713,227.04117,341.10917,94.40585,77.6723,22.29969,46.13086,41.23286,15.75383],[21.64972,26.50299,2710.79504,75.01335,120.44574,80.27394,50.26886,2639.33591,25.39721,50.18568,3107.21142,65.47254,225.52025,341.22665,94.38332,77.37048,22.43889,46.4616,42.16598,20.83441],[21.69972,27.21081,2707.1416,75.76497,120.40207,80.08212,50.48832,2635.08425,25.19812,50.6947,3105.6712,65.53434,228.34741,341.56457,94.37422,77.31214,21.93393,46.75073,41.06911,18.35689],[21.74972,26.76928,2707.30973,74.69096,120.43354,80.0346,50.11599,2636.19715,25.65898,49.95176,3105.10911,65.55775,228.95779,341.63387,94.47148,77.41667,22.08748,46.80549,41.95165,17.55795],[21.79972,27.13342,2706.95703,74.45388,120.40657,80.17251,50.35415,2635.7406,25.48358,48.60991,3105.73636,65.59528,228.30943,341.39524,94.35638,77.72879,22.02709,46.78967,40.97984,18.28631],[21.84972,26.6862,2705.85256,74.35092,120.38825,80.09733,51.23816,2634.53815,23.41755,50.37273,3103.88783,65.67027,228.25842,341.77663,94.45692,77.00539,22.10944,47.03915,41.32553,17.91819],[21.89972,26.99208,2705.60006,74.84565,120.38578,79.92109,49.777,2635.0863,26.69764,51.8644,3101.48974,65.62123,227.41776,342.32001,94.61823,77.02181,22.33391,46.99527,41.45584,18.66683],[21.94972,26.89253,2706.47552,75.32504,120.37331,80.00208,51.48016,2636.29984,24.74441,51.25972,3102.79121,65.59672,228.17458,342.06244,94.63988,77.29369,22.60553,46.98612,40.89866,17.26633],[21.99972,26.36901,2709.86785,75.18839,120.38581,80.11193,50.14327,2638.53807,24.25601,48.29311,3103.68727,65.61074,229.08791,342.58562,94.55171,77.51419,22.97048,47.18114,40.84992,16.43523],[22.04972,27.0114,2710.04849,74.71547,120.41278,80.12027,49.44962,2639.5235,26.3182,50.2189,3104.7719,65.6612,229.19188,342.82995,94.76528,77.05966,22.79246,47.45723,41.23066,19.14314],[22.09972,26.77111,2708.62614,74.3354,120.4,79.91363,48.1384,2637.43913,22.33527,50.68726,3103.42383,65.6346,231.35619,342.94105,94.65882,77.35601,22.81645,47.58063,40.69578,17.14897],[22.14972,26.88333,2708.49665,74.85606,120.36513,79.93062,48.84569,2636.90822,24.20826,49.58535,3104.36534,65.65921,230.19276,342.72421,94.68606,77.12071,22.42443,47.63909,40.72107,19.13604],[22.19972,27.05575,2706.02288,75.26451,120.3949,79.71649,49.6128,2635.36866,24.65311,49.11668,3101.5872,65.62372,231.62767,342.82082,94.56827,76.99365,22.77755,47.65338,41.46396,17.96704],[22.24972,26.83166,2706.78329,75.07068,120.37666,79.70439,50.12962,2634.71841,24.9174,51.25147,3102.24367,65.59244,232.28393,342.45513,94.66009,77.04693,22.26953,47.79287,40.45686,17.49932],[22.29972,26.98381,2708.78447,74.2828,120.42288,79.81107,50.08325,2637.86938,23.42038,50.85395,3103.3505,65.59642,232.49935,342.78926,94.5256,77.49991,22.48433,47.99079,41.07262,14.83347],[22.34972,26.66935,2710.48611,74.59439,120.39757,80.04294,50.34997,2639.00985,25.15677,50.03105,3104.81841,65.64853,233.28644,342.80564,94.52133,77.49094,22.84985,47.72107,41.16367,16.28494],[22.39972,26.87363,2710.0107,75.29553,120.42488,80.24649,48.35087,2639.65173,26.66426,50.25441,3105.7383,65.72908,232.7424,342.64617,94.37501,77.41318,22.72861,47.85303,41.91675,19.30878],[22.44972,26.73546,2708.09193,75.6311,120.39269,80.13388,49.50769,2636.23994,25.07041,50.21606,3105.65801,65.8212,231.78951,342.32498,94.56045,77.39363,22.29173,47.91418,41.14264,19.88927],[22.49972,26.74263,2708.46556,73.62663,120.4176,80.08622,49.67928,2637.60644,24.52727,49.5862,3104.71252,65.84302,230.18423,342.66259,94.53479,77.17712,22.57398,48.16423,41.90442,19.35179],[22.54972,26.99738,2706.88089,75.11357,120.38205,79.84854,50.78413,2635.37031,24.89222,49.61881,3101.93994,65.78991,233.3151,342.73002,94.66289,77.1592,22.29164,47.90006,40.15855,18.80923],[22.59972,26.59391,2708.73979,74.67662,120.37955,79.95024,47.51223,2637.65493,24.1321,49.67906,3103.58677,65.7349,232.87308,343.11253,94.68307,77.54326,22.40799,48.03789,41.16412,17.0191],[22.64972,26.83737,2711.4173,75.1605,120.43331,80.222,49.50159,2641.31179,25.18179,50.29594,3106.97251,65.76605,228.83495,342.67453,94.60598,77.56344,22.87616,47.85786,42.21054,19.33434],[22.69972,26.82719,2710.8344,74.64442,120.38577,80.13028,48.17075,2640.31064,24.40546,49.07934,3106.53097,65.82369,232.31919,342.70503,94.4924,77.30692,22.41076,47.88038,40.49779,18.17831],[22.74972,26.81113,2710.92139,74.38443,120.4228,80.06721,48.88409,2639.64994,26.70316,48.41665,3108.0887,65.79653,233.03601,342.70715,94.53677,77.20077,22.29598,47.74716,41.53678,16.69778],[22.79972,26.86348,2709.1448,74.34031,120.38915,79.79647,50.05029,2637.7842,27.65338,50.95275,3105.37172,65.76476,234.86645,342.94237,94.4525,76.94221,22.45174,48.05955,40.46107,17.93227],[22.84972,27.32276,2707.40729,74.81319,120.41374,79.74287,49.16098,2635.35828,24.74173,50.51497,3103.2245,65.67281,233.1261,342.77384,94.5721,77.05971,22.48895,47.85982,41.82122,17.02101],[22.89972,27.18392,2707.66175,74.7014,120.40889,80.03905,50.81858,2637.023,24.73249,48.62746,3102.91048,65.66789,231.94582,342.87008,94.52364,77.58002,22.69902,48.0161,41.69901,16.54634],[22.94972,26.9963,2706.03445,74.23714,120.4039,80.15828,50.29074,2634.77056,25.6899,51.24169,3103.00347,65.76388,232.43388,341.83869,94.45751,77.27628,22.29679,48.20211,41.48123,19.91144],[22.99972,26.9708,2705.14633,75.39118,120.42506,80.1346,49.57268,2634.19091,25.60052,52.14908,3102.39815,65.84495,233.67309,341.50347,94.58776,77.26755,22.25297,48.05111,41.68614,19.15843],[23.04972,27.02188,2702.9547,75.45732,120.37168,80.04674,49.61324,2632.33741,27.32961,50.14034,3100.55743,65.82085,233.83243,341.08757,94.69114,77.27004,21.95974,48.51484,40.82189,17.25467],[23.09972,26.96553,2705.38671,74.79278,120.3852,80.3542,51.07644,2634.7253,24.38656,50.39496,3101.20846,65.87903,233.63197,341.27493,94.57466,77.35002,22.29799,48.39844,41.7409,20.21161],[23.14972,26.69842,2701.34793,74.95146,120.37758,80.02735,50.17025,2630.44187,24.05417,51.31216,3099.01182,65.90701,234.25434,340.99654,94.74528,76.9186,22.08296,48.243,41.08663,21.0743],[23.19972,26.85802,2699.4592,75.03089,120.36315,79.73968,49.7815,2627.16384,26.76672,50.24075,3096.95658,65.81868,234.58197,340.71024,94.79683,76.69049,21.97696,48.49461,40.64962,16.05958],[23.24972,26.89917,2700.62838,74.80749,120.3999,79.82827,50.63544,2629.32418,25.70298,50.34062,3096.65177,65.74435,234.66448,340.75248,94.84838,77.15786,21.90797,48.36088,40.85092,18.37967],[23.29972,27.08992,2703.01164,75.05043,120.37759,80.14072,49.0503,2631.1903,24.29286,50.50884,3100.24468,65.7695,233.33061,340.4305,94.69546,77.65114,21.9956,48.54073,40.30581,18.89107],[23.34972,27.03722,2704.30507,75.11475,120.4075,80.32317,49.95534,2632.95965,23.97705,50.01401,3104.64677,65.84541,235.05373,340.52257,94.59115,77.74064,21.77171,48.49138,40.88106,19.24656],[23.39972,27.15777,2702.68983,75.89501,120.40864,80.25462,49.55271,2631.03935,24.06968,48.3529,3103.01741,65.91876,233.98269,339.75855,94.51157,77.35293,21.47723,48.2672,41.73529,16.63006],[23.44972,26.61973,2700.45621,74.20618,120.39105,80.18927,52.38524,2628.87045,26.31398,51.19597,3099.912,65.90916,235.74247,340.16499,94.59216,77.15816,21.53326,48.46527,40.93938,18.34645],[23.49972,26.99794,2698.57482,75.335,120.41077,80.20039,49.65421,2627.27366,26.79438,49.5887,3098.12346,65.92627,231.48169,339.19002,94.49769,77.30111,21.52185,48.49618,40.95963,18.0695],[23.54972,27.09126,2700.32974,74.82809,120.38548,80.38163,49.10597,2628.74502,25.27057,48.87109,3099.15851,65.95023,235.17279,339.46999,94.65809,77.44629,21.49225,48.58386,41.24186,17.70679],[23.59972,26.92787,2700.02506,74.78385,120.39416,80.48443,48.34253,2627.64296,25.93881,50.05963,3099.83015,66.03345,233.72185,339.22503,94.54836,77.5437,21.62086,48.52954,40.82488,18.0934],[23.64972,27.11566,2701.52097,75.57448,120.43217,80.6351,49.60064,2630.91295,22.97703,51.91467,3102.34821,66.08492,235.57659,339.70696,94.61994,77.55278,21.7063,48.62894,41.13369,16.10231],[23.69972,26.99738,2698.83118,74.5082,120.36792,80.34442,51.67372,2626.67,26.92996,48.76506,3099.12125,66.13075,234.69472,339.25983,94.48883,76.78227,21.39465,48.78477,40.3938,20.55255],[23.74972,26.95597,2695.75943,75.3309,120.4098,79.90301,49.66956,2623.81867,24.65153,49.60895,3095.6336,66.02254,234.55812,339.58117,94.78762,76.52713,21.76064,48.83224,41.14216,17.72688],[23.79972,26.8677,2696.53991,75.11224,120.39281,79.88337,50.90564,2625.07334,26.89859,49.65303,3095.38349,65.91225,235.6516,339.33457,94.727,77.22886,22.08354,48.51194,40.91349,16.53369],[23.84972,26.87851,2698.54121,74.95812,120.38245,80.11237,49.71729,2626.59069,24.23111,49.95432,3097.76028,65.88129,234.74964,339.49574,94.74118,77.25279,21.57899,48.74177,41.12979,19.94057],[23.89972,26.51528,2699.09407,75.05507,120.40454,80.21477,49.10881,2627.96641,25.16901,49.75147,3098.64035,65.88592,234.8563,339.28766,94.78005,77.48062,21.79743,48.73748,40.72972,17.35245],[23.94972,26.87304,2700.63002,73.84372,120.41196,80.2762,51.40875,2628.19447,24.87154,49.36845,3100.28444,65.92467,235.25317,339.40314,94.64136,77.28464,21.65282,48.63809,41.22627,16.6275],[23.99972,27.11776,2702.89251,74.84499,120.42117,80.44471,49.74604,2631.39999,25.54511,49.50681,3101.99253,65.94366,235.3421,339.84744,94.59526,77.78439,21.73528,48.75791,42.12644,18.89355]],"reactor-cooling-disturbance":[[.04972,26.80526,2704.92297,74.90159,120.42887,80.12865,50.07636,2633.39456,24.21008,50.28661,3101.97778,65.74331,231.48129,341.3347,94.6159,77.37942,22.0199,47.68148,41.70979,18.33506],[.09972,26.64591,2704.70874,74.77483,120.39359,80.113,50.8122,2633.26476,26.23847,51.6978,3101.88847,65.73823,231.96801,341.20248,94.57501,76.96391,22.02174,47.32911,40.8095,22.72075],[.14972,26.97796,2704.97629,76.05686,120.42487,80.05045,51.24372,2633.29623,26.942,49.6983,3101.63398,65.71791,229.49362,341.36702,94.65179,77.48801,22.55552,47.43399,41.77246,16.16869],[.19972,26.98958,2707.73337,74.97111,120.34668,80.39334,50.4558,2636.69056,26.14806,50.59918,3103.19741,65.76933,229.32446,341.8733,94.4509,77.57187,22.62741,47.54407,39.694,18.91073],[.24972,26.95044,2705.45281,74.16803,120.42138,80.40189,49.53733,2634.72017,26.01987,48.67647,3103.98512,65.81919,231.9695,341.39809,94.61555,77.41438,22.38603,47.32256,42.09817,19.75377],[.29972,26.6764,2702.36843,75.23036,120.38201,80.09268,48.64837,2631.20907,25.6545,50.38176,3100.72858,65.82467,229.43194,340.87796,94.57085,77.12727,21.99037,47.55569,40.52038,19.2088],[.34972,27.03554,2701.50243,74.03274,120.42277,79.91123,51.79615,2630.10872,26.36169,48.23758,3100.19932,65.77187,230.59011,340.86737,94.65643,76.61766,21.92929,47.37734,41.64401,16.1161],[.39972,26.71367,2701.54905,74.46183,120.38963,79.83914,50.07373,2630.52221,25.86101,48.66614,3099.14159,65.69491,229.8803,341.35474,94.6071,77.02734,22.06324,47.4164,40.38403,18.0314],[.44972,26.57378,2702.01184,74.42388,120.39385,79.94259,50.33569,2630.96178,25.9849,49.54508,3098.47546,65.63902,233.5791,341.21882,94.62119,77.43606,22.46738,47.41252,40.94282,19.11319],[.49972,26.49887,2704.42205,75.15565,120.38899,80.26532,50.16007,2633.90089,25.81928,50.4029,3100.5444,65.68934,230.19318,341.11514,94.66385,77.43507,22.55067,47.58944,40.96881,17.86695],[.54972,26.6678,2706.48002,75.51774,120.39822,80.3651,49.55921,2636.09768,24.21946,51.44973,3103.33354,65.75936,232.55622,340.98707,94.66701,77.58073,22.61911,47.54844,40.98906,19.12216],[.59972,27.11857,2704.9136,74.72775,120.38986,80.14949,50.32702,2634.08333,25.69492,50.67184,3102.32285,65.80859,231.72491,341.39559,94.63886,77.07855,22.14062,47.94335,40.92646,16.73454],[.64972,26.91238,2702.87111,75.45102,120.42039,79.99735,50.52358,2631.45927,24.94379,50.85087,3101.1225,65.77817,230.88328,341.14946,94.66463,76.91279,22.0687,47.95895,41.49113,20.41945],[.69972,27.26029,2701.66488,75.05222,120.41166,80.0992,49.69049,2631.21567,25.24729,50.72141,3100.54562,65.76813,230.75677,341.03106,94.50561,77.37915,22.25882,48.00743,41.49327,17.04942],[.74972,26.96717,2703.93272,74.64906,120.40865,80.22126,48.17809,2632.44343,24.85364,49.11746,3102.69546,65.78005,231.06612,340.38988,94.51056,77.39642,22.05631,48.04551,40.87523,17.42189],[.79972,26.76398,2703.53454,73.52307,120.43125,80.03703,51.53835,2631.93129,27.48738,47.97818,3102.91111,65.7877,232.79283,340.87245,94.59029,76.93105,21.86916,47.69843,42.00571,15.44654],[.84972,26.87369,2703.84501,76.09225,120.37857,80.12474,50.48246,2633.03386,27.93165,50.56175,3101.85889,65.77081,230.53686,340.99671,94.57663,77.39711,22.09968,47.7817,40.92449,17.00525],[.89972,26.82378,2705.85894,74.28105,120.43433,80.39736,48.84017,2634.82136,25.21261,49.80405,3102.70553,65.80747,230.09822,340.72649,94.4711,77.51979,21.99526,47.57416,41.50423,18.84435],[.94972,27.06171,2704.42047,74.74865,120.36834,80.16729,48.98232,2632.68147,24.85992,50.40315,3102.06508,65.82921,230.27308,341.06166,94.67551,76.78343,22.24113,47.51388,40.17698,16.84516],[.99972,26.84052,2703.19296,75.3105,120.39364,80.12287,48.83406,2631.74284,26.49656,49.32809,3100.07357,65.81502,228.10156,340.80823,94.55689,77.54032,22.18037,47.60434,41.22851,19.20538],[1.04972,26.55619,2702.56491,75.16279,120.38184,80.13173,52.15356,2631.67312,25.13734,48.5799,3098.98248,65.79701,231.70137,341.00145,94.73154,77.31914,21.83132,47.68131,40.52727,19.72335],[1.09972,26.86128,2700.85311,74.78873,120.42368,80.03951,49.50585,2629.25381,24.63013,49.57783,3098.37202,65.77233,231.57283,340.7661,94.70861,77.17807,22.0124,47.35743,41.67499,17.77233],[1.14972,26.7316,2702.15974,74.68413,120.41277,80.12352,48.30012,2631.04537,25.26603,50.13934,3099.28904,65.77453,231.83129,341.28071,94.61052,77.55029,22.25457,47.45551,40.83097,16.82853],[1.19972,26.51075,2702.55844,74.79166,120.38863,80.1235,50.15187,2631.46858,26.42731,49.1273,3099.37857,65.77903,228.24033,341.10607,94.4866,77.19766,22.28374,47.59995,40.84615,18.26353],[1.24972,27.30018,2702.86556,75.14761,120.40291,80.10045,49.08925,2631.41383,23.31586,50.00071,3097.7344,65.76683,227.60168,341.15608,94.68347,77.06065,22.06231,47.55027,41.12895,17.85466],[1.29972,27.41873,2702.80822,76.06313,120.3837,80.27628,49.39085,2631.08214,24.90445,51.92613,3098.64769,65.78806,232.11633,341.05124,94.49066,77.31957,22.1832,47.46768,40.35515,18.54067],[1.34972,26.80323,2700.60618,74.80965,120.40898,80.1275,49.23183,2629.25799,27.64093,49.76215,3097.8919,65.78024,231.01016,341.50969,94.63247,76.94612,22.22399,47.63073,41.00463,19.81566],[1.39972,26.84871,2698.57095,74.64915,120.40425,79.97881,50.66891,2626.99638,26.71629,49.68559,3095.71149,65.73977,232.29571,341.0878,94.57922,76.97342,21.7761,47.47427,40.32962,20.46525],[1.44972,26.85555,2700.19025,74.53767,120.3945,80.03574,51.49421,2629.20941,25.79326,51.50297,3097.55161,65.70299,230.41584,341.08475,94.78544,77.14441,21.94963,47.51854,41.3162,20.38738],[1.49972,27.23386,2701.75287,75.0479,120.38243,80.08007,49.20237,2630.68211,27.82842,49.78482,3099.69223,65.71363,230.91505,341.38035,94.44026,77.39627,21.9983,47.66354,41.39956,16.80147],[1.54972,27.18992,2703.93881,74.54793,120.42249,80.26226,50.96905,2632.43911,25.16215,47.27057,3101.82593,65.74896,231.70208,341.3437,94.76331,77.53933,22.0046,47.58296,40.78873,16.76636],[1.59972,26.62288,2704.37614,76.25736,120.37773,80.38222,48.8837,2633.77764,23.76933,48.12463,3102.02985,65.81472,229.06576,341.1759,94.34198,77.33279,22.3035,47.79787,41.24583,17.85793],[1.64972,26.69914,2703.88488,75.57465,120.40126,80.29395,51.8298,2632.75157,24.79105,49.41609,3100.85658,65.8435,231.25111,341.16955,94.69558,77.58257,22.36895,47.78296,41.02275,17.51194],[1.69972,27.00836,2703.18026,75.14948,120.39187,80.28649,50.36723,2631.63013,25.10782,50.12962,3100.65281,65.87585,232.287,341.03126,94.53252,77.19809,21.74918,47.89722,40.5729,18.02789],[1.74972,26.80902,2700.66803,74.87346,120.37892,80.0051,49.15699,2628.97426,24.68016,47.95581,3099.06471,65.84462,231.09616,340.93615,94.72405,76.9294,21.91988,47.80624,40.49222,18.39801],[1.79972,26.97518,2700.61389,75.35459,120.44407,80.04493,50.76379,2628.83873,24.29741,49.08123,3099.98762,65.80281,233.4225,341.24267,94.65357,77.73728,22.00996,47.82671,41.66354,17.69497],[1.84972,27.07493,2703.76189,75.41697,120.37703,80.24957,48.08181,2632.15286,26.81805,50.73941,3099.86161,65.81882,233.40091,341.31027,94.58104,77.51725,22.35278,48.09581,40.30837,17.4839],[1.89972,26.52694,2704.14707,75.40419,120.39495,80.29788,50.90508,2633.01182,23.48124,49.50404,3100.03555,65.8213,231.36163,341.38093,94.78365,77.45011,22.47033,48.16683,41.29905,18.21353],[1.94972,26.74986,2703.82452,74.90554,120.38225,80.30806,50.80475,2632.6214,25.33875,49.90607,3100.92113,65.89965,234.1642,341.22566,94.5583,77.24112,22.14931,48.27342,40.71022,16.41801],[1.99972,26.77297,2702.04932,74.44958,120.42691,80.28377,50.61168,2630.10702,25.89087,49.56901,3100.67876,65.94353,235.13769,340.89456,94.62205,77.24374,22.06645,48.49249,41.51244,17.86003],[2.04972,26.85267,2702.44872,75.00933,120.37034,80.17718,49.80645,2630.02296,26.46343,49.26578,3099.80364,65.95175,234.26887,341.28827,94.49278,76.9711,21.7459,48.53148,40.65017,18.13536],[2.09972,26.78179,2703.24624,75.63021,120.40354,80.02169,49.8599,2631.33659,24.70238,49.13519,3099.57697,65.8896,235.4199,341.36559,94.77067,77.27815,22.36811,48.6387,41.84347,19.77346],[2.14972,26.89613,2702.94676,74.54115,120.39974,80.1103,50.58701,2632.26307,26.45546,50.21587,3100.48488,65.86046,233.23448,341.85882,94.48273,77.44584,22.31389,48.51954,41.11529,17.25504],[2.19972,26.75494,2703.97313,75.0824,120.41286,80.24926,48.2864,2633.66616,24.62298,48.67486,3100.23379,65.89036,234.5759,342.33885,94.49174,77.52392,22.30917,48.43644,41.1868,18.6786],[2.24972,26.94562,2702.61454,75.08243,120.38328,80.13784,49.18121,2631.04192,26.38496,50.04249,3098.29659,65.93316,235.53786,342.21116,94.49643,77.00733,22.3197,48.71112,40.57282,18.25301],[2.29972,26.56786,2702.21079,74.39934,120.39323,80.04561,49.47347,2631.66267,25.23978,51.43577,3098.39253,65.87521,231.26419,342.78723,94.70729,77.50227,22.68495,48.07709,41.70318,19.12977],[2.34972,27.18482,2705.08908,74.86408,120.39781,80.25443,51.43211,2634.75966,25.22862,49.33162,3100.45221,65.8573,230.67145,342.81482,94.50508,77.42452,22.53223,47.82224,40.83461,19.01484],[2.39972,27.07533,2703.14629,74.23673,120.41704,80.2068,50.16837,2633.04789,27.71839,49.33623,3100.6054,65.85948,231.44431,342.43357,94.40873,77.24895,22.38825,47.62276,42.0984,17.4971],[2.44972,27.07532,2702.2982,75.38564,120.38537,80.08992,50.10313,2632.2466,25.3076,49.45536,3097.42897,65.83727,230.76606,342.41861,94.59788,77.30838,22.72119,47.34622,41.04935,18.86607],[2.49972,27.00942,2701.82102,75.20795,120.39458,79.95331,49.11222,2630.49534,25.68039,51.22584,3097.42745,65.78695,229.40284,342.71042,94.75257,77.22946,22.56844,47.33765,41.521,17.68033],[2.54972,26.93123,2703.0065,74.58429,120.38,80.05481,49.76837,2631.44817,28.11346,50.52838,3098.68387,65.73368,229.90862,342.28195,94.63855,77.59341,22.54109,47.6274,40.49984,18.56859],[2.59972,27.09517,2705.92768,74.77554,120.39404,80.32954,51.07606,2634.77114,26.6279,49.60495,3101.89527,65.77039,228.73158,342.28076,94.62146,77.76313,22.36948,47.44953,41.60048,19.14879],[2.64972,27.08568,2706.80161,76.1674,120.39108,80.24081,50.37209,2635.42803,23.55195,50.8097,3103.14215,65.81596,228.96503,342.613,94.68682,77.34628,22.4046,47.5739,39.98576,18.28606],[2.69972,26.75213,2706.70636,75.04107,120.38894,80.04835,49.07991,2634.88525,25.63439,49.13145,3103.65463,65.79136,228.52774,342.87546,94.65391,77.08337,22.28877,47.61062,40.82989,17.58471],[2.74972,26.95097,2709.84903,75.39498,120.42277,80.23305,49.23362,2639.47785,26.28374,49.98239,3104.55215,65.77827,230.44838,343.60284,94.62804,77.59631,23.06468,47.31503,41.66041,18.04717],[2.79972,26.64886,2709.57404,74.62787,120.38823,80.18675,49.39322,2638.58877,23.24066,50.70376,3105.29231,65.77937,231.2889,342.90172,94.40344,77.51387,22.61926,47.56967,40.96943,17.93428],[2.84972,27.30978,2709.86494,75.67196,120.41746,80.14567,48.341,2639.01128,25.27645,49.22948,3104.98503,65.78366,232.59201,343.21053,94.61423,77.3088,22.75101,47.50244,41.48344,19.51168],[2.89972,27.11188,2707.23331,74.04828,120.40696,79.90926,49.92716,2636.6825,24.36524,48.43531,3102.87661,65.75107,233.54965,343.73175,94.47954,77.32028,22.8218,47.47754,41.47015,18.00322],[2.94972,26.98786,2708.32747,75.45653,120.38992,79.96729,49.70023,2637.68773,25.60901,49.63609,3102.935,65.7087,230.98437,343.33226,94.62098,77.27634,22.69872,47.32128,40.56913,18.31548],[2.99972,26.71933,2710.13654,74.93135,120.42555,79.88593,49.44157,2639.39062,24.31601,49.82206,3103.48556,65.64941,231.05902,344.05445,94.61866,77.33109,23.01429,47.43105,41.76981,15.79891],[3.04972,26.65919,2713.07119,74.53506,120.4003,80.10281,49.37361,2642.34166,25.029,50.94274,3107.06431,65.67171,232.8372,343.89254,94.62929,77.59536,22.98275,47.76218,40.66523,18.73552],[3.09972,26.94327,2713.1237,74.90453,120.42233,79.9057,50.3874,2642.39406,24.79162,50.09673,3107.20159,65.70328,232.34546,344.1285,94.51789,77.2799,23.24602,47.78648,42.07547,19.1931],[3.14972,26.89275,2711.95211,74.62222,120.37641,79.7341,47.83001,2641.5915,26.24082,52.19695,3105.51144,65.67363,232.4836,344.47437,94.74218,77.02491,23.12658,47.95136,40.78307,18.30302],[3.19972,27.08957,2714.35264,75.33995,120.40769,79.85259,49.66533,2644.47587,22.74964,50.4449,3107.14665,65.63463,233.46321,344.2361,94.54869,77.39644,23.46506,48.2027,41.45565,14.68011],[3.24972,26.85013,2716.33609,75.50751,120.40164,79.99562,49.90631,2645.93137,26.25459,49.08863,3111.56214,65.65838,234.10083,344.14031,94.46597,77.29979,23.22829,48.2594,40.72254,19.47537],[3.29972,26.65227,2717.00805,74.29546,120.42817,80.06641,51.5061,2647.36229,26.22743,49.68491,3110.98332,65.70253,231.26394,344.81559,94.18122,77.34286,23.40998,47.46407,42.07963,20.53659],[3.34972,26.78643,2715.79315,74.8847,120.4225,79.97464,50.89245,2645.2569,24.40027,50.44977,3111.70225,65.70344,230.5015,344.1418,94.42627,77.26985,22.78421,47.25476,42.18111,19.01069],[3.39972,27.09215,2715.15753,74.83193,120.41093,79.79939,50.17724,2644.08007,24.7186,51.19892,3110.19443,65.66041,229.80528,343.99565,94.34941,77.16116,23.04373,47.20099,41.88497,19.9117],[3.44972,26.70291,2712.7492,75.28009,120.38724,79.75171,48.61651,2642.61129,24.64456,50.97896,3108.15298,65.60635,227.03921,344.20381,94.49299,77.18843,23.10776,46.54699,40.91731,18.8293],[3.49972,26.51935,2713.87585,75.41994,120.39559,79.9412,51.33868,2643.02811,24.49733,49.37381,3108.23148,65.55067,229.34363,343.74002,94.29927,77.62508,22.82885,46.51603,41.28818,17.69843],[3.54972,27.03724,2711.40935,74.83319,120.37875,79.92583,50.20698,2640.948,26.42886,50.27504,3106.95798,65.58752,229.41511,343.89523,94.65476,76.95236,22.81284,47.04691,40.6631,17.22603],[3.59972,26.77092,2709.06077,74.70053,120.38901,79.724,50.47103,2638.1944,25.09271,51.61091,3103.68822,65.54712,230.68889,343.46506,94.5509,77.23774,22.94575,46.90776,41.22903,17.05888],[3.64972,26.88268,2710.43247,75.31167,120.40856,79.92815,50.46159,2639.95664,25.46799,50.85558,3103.21425,65.53483,231.16896,343.48896,94.69807,77.54052,22.99293,46.97348,41.38297,16.9199],[3.69972,27.0949,2709.00763,74.70273,120.37891,79.98097,51.34367,2637.63097,23.35729,49.51859,3103.9088,65.57338,228.23076,343.00672,94.5365,77.16183,22.87784,46.9076,40.98141,19.48199],[3.74972,26.90762,2708.17562,74.47136,120.38565,79.98153,50.85202,2637.69939,24.3275,49.48486,3102.36595,65.58131,228.23741,342.46414,94.68893,77.1795,22.50639,46.99371,41.25271,17.7642],[3.79972,26.88643,2706.696,75.43951,120.40338,80.00071,50.50244,2635.8588,24.13264,48.78152,3101.70778,65.57133,226.45681,342.32098,94.48993,77.36826,22.60598,46.20786,41.68755,20.24419],[3.84972,27.23706,2705.40779,74.49198,120.36903,79.90232,51.12066,2633.88646,23.73476,50.10543,3102.9157,65.53626,224.23924,341.48922,94.76596,76.91481,22.15535,45.83119,40.67371,18.03511],[3.89972,26.91472,2704.721,75.07818,120.40153,79.80897,49.61846,2633.80065,26.59964,51.31297,3101.97999,65.4744,223.81703,341.54404,94.77108,76.93769,22.21804,45.52359,40.55557,17.28926],[3.94972,27.06613,2708.6232,74.86254,120.36467,79.97804,49.76211,2637.78571,25.20262,50.87734,3103.5246,65.36842,223.95514,341.50659,94.72448,77.3004,22.686,45.18037,40.4404,19.76227],[3.99972,27.18977,2711.03958,75.73711,120.42418,80.09721,50.1195,2640.19793,25.13791,50.29095,3106.36231,65.38551,220.79842,341.61013,94.83976,77.85281,22.2941,44.69909,40.8277,16.77364],[4.04972,27.05754,2713.64979,75.92666,120.40191,80.3257,50.08795,2643.50485,24.43191,49.98447,3112.83634,65.42336,221.73615,341.44583,94.52903,77.60072,22.40599,45.2276,41.40271,18.31603],[4.09972,27.20258,2713.90747,76.05774,120.431,80.23794,50.29797,2642.59543,21.9234,50.78464,3112.99634,65.46249,220.80213,341.05933,94.59311,77.49363,22.11561,45.1482,41.90046,19.993],[4.14972,27.23238,2710.78665,75.08948,120.37895,79.98871,49.88866,2639.48009,26.12182,49.45026,3108.53206,65.40919,220.26432,341.18778,94.57667,77.24698,22.10711,45.08013,40.3944,19.4181],[4.19972,26.34333,2708.27267,75.23498,120.41063,79.66604,50.2038,2637.14273,24.24566,50.29328,3104.2571,65.33302,220.12273,341.80752,94.74637,76.97333,22.4187,45.05506,41.58852,16.92971],[4.24972,27.02161,2708.71434,74.61281,120.37698,79.7388,51.77072,2637.60966,24.41303,51.36496,3106.12199,65.25577,222.25192,341.38442,94.69656,77.2386,22.31433,44.90562,40.95159,19.08924],[4.29972,26.93636,2710.66342,75.71185,120.39642,79.97095,48.15417,2639.94677,25.25877,48.65025,3108.08819,65.21513,221.85772,341.39093,94.50629,77.48519,22.58111,44.94393,40.67963,21.23277],[4.34972,26.86699,2711.82986,74.19752,120.40555,80.13674,49.76532,2640.28038,24.56836,49.88971,3111.3919,65.2683,220.50059,340.63064,94.63148,77.73244,22.19775,44.71901,41.07263,17.28108],[4.39972,27.03166,2712.39931,74.81661,120.42607,80.20116,50.92631,2641.65452,25.33961,49.16725,3109.95843,65.35464,219.60886,341.08331,94.3917,77.1158,22.42866,44.83885,41.54588,17.71029],[4.44972,26.48307,2709.78305,75.16148,120.39602,79.97934,50.9066,2638.51686,25.82268,50.07009,3109.15568,65.3472,219.65445,340.42802,94.6265,77.11688,22.05503,44.62186,41.70113,16.72207],[4.49972,26.99392,2710.92678,75.11346,120.43094,80.07529,50.19579,2639.11281,23.99275,48.84528,3109.88855,65.33579,219.5802,341.1118,94.48593,77.50422,22.18989,44.59497,41.19926,15.31862],[4.54972,26.69446,2710.94946,75.40869,120.40225,80.12269,52.34194,2639.80817,23.46259,50.09493,3107.87248,65.32605,223.22294,341.06844,94.64145,77.42509,22.33908,45.17292,41.0228,16.14721],[4.59972,26.75007,2710.81871,75.39745,120.39122,80.07342,49.80972,2639.7161,25.57104,49.25245,3107.50967,65.35528,222.7613,340.67252,94.71746,77.0526,22.25306,45.36662,40.30366,21.64048],[4.64972,26.97449,2708.79919,74.31301,120.4129,79.84908,50.63035,2636.70275,24.15694,51.29682,3107.99169,65.33088,224.20266,340.48387,94.64842,77.01317,21.71959,45.26252,41.22585,17.67979],[4.69972,27.1419,2709.88646,75.35775,120.41575,79.92282,49.66945,2638.29021,28.04991,49.39672,3108.71756,65.29076,223.9558,340.70798,94.50849,77.36015,21.87003,45.58928,41.24807,14.49408],[4.74972,26.90297,2708.61993,76.10986,120.36048,80.08316,49.36199,2637.10496,26.28493,51.67679,3107.49297,65.32676,224.005,340.00925,94.73123,77.16882,21.93067,45.77531,40.6275,19.76239],[4.79972,26.86768,2707.66375,75.85651,120.41056,79.96876,47.69739,2636.32761,24.06846,48.37254,3104.93287,65.35748,223.3273,340.70249,94.60273,77.34883,22.2737,45.53532,41.59299,18.3871],[4.84972,26.96356,2711.1673,75.02632,120.3837,80.31398,52.54258,2640.23829,24.88718,49.27214,3108.52162,65.36554,222.69068,340.04739,94.69687,77.347,22.42778,45.47345,40.61739,19.47509],[4.89972,26.91606,2706.89263,75.68077,120.43635,80.0174,51.7322,2635.84651,25.81,50.66591,3106.67761,65.42876,222.4363,339.6138,94.38992,76.93234,21.87072,45.51166,42.41236,15.09287],[4.94972,27.10551,2705.37769,75.60945,120.39113,80.02392,51.98359,2634.07341,24.88077,50.0213,3103.79368,65.39409,221.97294,339.53124,94.65649,77.04466,21.77645,45.42615,41.16808,20.35549],[4.99972,26.67796,2703.06813,76.08038,120.4278,80.0291,49.758,2631.05187,25.65991,50.46187,3103.01422,65.39428,221.9643,339.36328,94.63519,77.1649,21.50051,45.51261,41.54665,18.19753],[5.04972,26.90023,2702.4456,75.72842,120.39013,80.02123,48.70183,2631.13085,25.11283,48.37079,3102.64606,65.42471,221.92012,339.08045,94.653,77.16335,21.29333,45.53675,41.13094,19.80496],[5.09972,26.84026,2702.29529,75.37804,120.42649,80.01113,50.09236,2630.76482,25.70207,50.48724,3101.62116,65.37905,224.53214,338.80285,94.55681,77.15367,21.80509,45.57922,41.54298,18.08725],[5.14972,26.80758,2702.69219,75.2815,120.37151,80.13195,50.68633,2630.96624,26.56184,49.02292,3102.81984,65.41198,223.68328,339.19183,94.63646,77.40408,21.4709,45.64208,40.37023,19.75706],[5.19972,27.09983,2704.39546,75.33434,120.42849,80.29416,49.41318,2633.21075,24.46605,48.30869,3102.83334,65.45467,223.24372,339.13052,94.55673,77.32533,21.82405,45.60803,41.95889,15.76475],[5.24972,26.89655,2704.54402,75.38124,120.36587,80.32288,50.93135,2631.17771,25.88889,50.58137,3104.72168,65.52339,222.50524,338.79185,94.78152,77.27807,21.35513,45.88462,40.92378,16.73248],[5.29972,26.94936,2703.24915,75.21849,120.39362,80.15431,51.25534,2631.66968,26.23858,51.13722,3102.63999,65.53883,222.01648,338.66266,94.55973,77.08663,21.17943,45.73502,41.15201,17.13758],[5.34972,26.92903,2702.60845,75.8726,120.38805,79.94207,50.28149,2630.66127,25.05215,49.87397,3102.09338,65.47453,221.97654,339.3852,94.8825,76.52708,21.88494,45.68489,41.29284,17.47098],[5.39972,26.81065,2702.87076,75.32659,120.38077,79.8424,48.67114,2631.18365,24.43935,51.19262,3102.19176,65.38259,223.14398,339.85146,94.75727,77.14979,22.0344,45.4452,40.529,17.23599],[5.44972,26.70429,2705.1842,74.93506,120.39336,80.06961,50.78688,2633.36927,24.49226,50.66659,3103.33878,65.37656,222.70269,339.84269,94.83446,77.18885,21.83604,45.51089,41.06212,17.36405],[5.49972,26.95753,2707.44147,75.44834,120.37442,80.09025,50.77445,2635.38641,25.17662,48.21596,3104.38246,65.37649,222.92236,340.08084,94.84505,77.1066,21.86179,45.64686,40.46831,18.64869],[5.54972,26.86154,2707.5451,74.89852,120.40468,80.17703,49.97515,2635.67372,24.03736,49.3627,3106.92568,65.42199,224.79465,339.77309,94.70575,77.57006,21.92194,45.88972,40.8103,18.0367],[5.59972,26.66698,2707.29943,75.29898,120.41137,80.33564,49.90275,2635.48906,26.49228,51.38224,3107.53333,65.50291,226.86968,339.58775,94.48715,77.1856,21.85626,46.22818,41.5971,17.44337],[5.64972,26.471,2705.28409,74.59182,120.44482,80.14151,50.53804,2634.87447,25.52768,51.54558,3106.13868,65.5516,226.0844,339.46356,94.62539,77.10203,21.91024,46.52856,41.42847,16.36402],[5.69972,26.86806,2705.47861,75.33044,120.42753,80.23166,49.62111,2634.84886,23.23231,49.56535,3105.40314,65.54141,227.18283,339.47846,94.37673,77.51224,21.98716,46.7954,42.15318,19.31227],[5.74972,26.60526,2701.71743,74.53651,120.41912,80.01626,50.45016,2629.98422,25.58703,48.85733,3102.56736,65.62804,227.57022,339.38161,94.49993,76.70533,21.76679,47.05192,41.53982,19.32002],[5.79972,26.72892,2699.4235,75.2738,120.39962,79.87966,48.74634,2627.24102,23.91924,50.44989,3098.89423,65.575,229.64045,339.54454,94.49402,77.15769,21.46062,47.46706,41.35756,18.8643],[5.84972,26.87121,2701.32311,74.93232,120.40195,80.19642,49.61462,2629.73736,24.35142,52.46596,3098.19854,65.60433,233.28943,339.80434,94.57545,77.48302,21.85733,47.7668,40.78865,17.64464],[5.89972,26.85353,2701.56163,74.30817,120.38291,80.3375,49.15868,2628.58367,25.4516,50.16405,3100.56599,65.72956,233.172,339.75639,94.60414,77.26871,21.76578,48.1416,41.38738,17.29803],[5.94972,26.58828,2701.19991,75.18272,120.38039,80.27318,50.43562,2629.79946,23.19492,49.91992,3099.7583,65.80845,233.82561,339.49126,94.57304,77.23192,21.85295,48.4927,40.99146,17.1624],[5.99972,27.09024,2702.65181,74.79617,120.3955,80.20479,50.63677,2630.34551,25.99177,49.70025,3099.85676,65.85916,234.31507,340.09407,94.78099,77.37635,21.8381,48.63967,41.37924,17.32131],[6.04972,26.81384,2701.6437,75.01527,120.38222,80.22104,48.31053,2630.51984,23.94534,50.23392,3100.75298,65.88019,233.6357,340.20246,94.55937,77.39873,21.64329,48.40924,40.84949,18.74072],[6.09972,27.18079,2701.09014,75.05332,120.41022,80.07003,49.11381,2629.14838,24.01405,48.43992,3100.72843,65.88329,234.67587,340.22574,94.81252,77.06998,21.60431,48.71868,40.88645,17.36442],[6.14972,26.89478,2702.57563,74.6228,120.39499,80.11851,50.07324,2630.69291,24.93518,49.28042,3102.08892,65.86848,235.16679,339.96317,94.42746,77.05411,21.70763,48.56751,41.19921,17.47549],[6.19972,26.88753,2701.66795,74.60905,120.41202,80.05643,49.27811,2629.3058,26.32082,50.18433,3101.24272,65.86571,236.80834,339.44311,94.64375,77.19405,21.88018,48.69616,41.33995,18.34595],[6.24972,26.93349,2702.78568,75.31839,120.40899,80.23946,50.00693,2630.57432,25.32164,49.57739,3102.00583,65.894,237.94335,340.08758,94.4419,77.79576,21.77215,48.71441,42.0807,17.51795],[6.29972,27.14024,2702.71783,75.64339,120.36348,80.34307,50.13281,2631.6993,23.93086,50.06301,3102.54736,65.94251,235.69425,340.09954,94.48703,77.52886,21.70912,48.95006,40.73025,18.79419],[6.34972,26.57008,2704.16292,74.90864,120.41264,80.28526,49.24592,2632.96952,25.11349,50.2399,3102.27379,66.00513,235.0518,340.09567,94.63364,77.48959,22.14238,49.15536,41.5439,18.79569],[6.39972,26.99939,2703.98775,75.30154,120.38879,80.20471,50.59334,2632.91403,24.63928,49.89871,3102.6934,66.03499,236.24118,340.34501,94.45071,77.16945,21.85565,49.35657,41.23399,20.38522],[6.44972,26.56277,2701.17015,74.5579,120.38903,80.00312,49.35459,2629.80785,24.28971,49.30453,3100.30431,66.03246,237.33789,340.62794,94.73853,77.24115,21.83691,49.40064,41.17368,19.01947],[6.49972,26.84297,2701.66921,75.05002,120.39882,80.16156,51.16455,2630.57587,24.89544,49.4911,3099.20127,66.00686,239.55574,340.56086,94.39177,77.33188,22.23307,49.41765,41.04075,16.33527],[6.54972,27.08216,2702.3154,75.03101,120.38448,80.14241,48.37385,2630.16209,25.31564,49.46445,3100.07318,66.0035,237.66184,340.62999,94.75221,77.40002,21.71921,49.68629,41.04099,18.63099],[6.59972,26.95236,2704.08903,75.33941,120.39228,80.21664,50.94695,2633.12603,24.15482,49.80247,3100.37779,66.01843,239.04837,340.67401,94.49488,77.27888,22.33893,49.73909,41.22858,17.85819],[6.64972,26.86237,2705.97947,73.84257,120.41029,80.21528,51.31747,2634.59325,24.84858,49.04219,3103.52033,66.08546,240.68617,341.19412,94.75236,77.16183,21.95061,49.91404,40.94642,16.54708],[6.69972,26.81413,2706.91736,74.42865,120.36719,80.25296,49.37897,2636.6409,25.23446,49.3267,3104.99382,66.07858,240.1097,341.43233,94.48226,77.26729,22.44254,49.93321,40.81359,19.60073],[6.74972,26.97571,2707.25231,75.39527,120.39338,80.06914,49.82149,2635.46338,22.22429,49.173,3105.57481,66.06837,239.45637,341.4414,94.8418,77.14873,22.10402,50.0123,41.01235,18.81633],[6.79972,26.65243,2709.02609,74.73864,120.38766,80.07229,49.78919,2638.22469,23.39818,49.13414,3104.62311,66.06977,243.73591,342.09881,94.70505,77.47239,22.92331,50.57341,39.94365,19.17654],[6.84972,26.94881,2708.83195,75.91004,120.41859,79.79789,49.28399,2637.13681,25.77219,50.80096,3106.12298,66.07079,242.93724,342.13126,94.83507,77.14005,22.45236,50.86439,41.01132,19.04041],[6.89972,27.30057,2712.96209,74.74044,120.41884,79.97367,49.31713,2641.55597,25.15914,46.75555,3107.46522,66.04801,245.32526,342.90881,94.63411,77.60657,22.90981,51.19178,40.83186,17.24882],[6.94972,26.57892,2715.33676,74.19553,120.41672,80.04258,49.63525,2643.80807,24.24135,49.62363,3109.53548,66.1157,248.36612,343.25333,94.67523,77.56701,23.31344,51.61068,41.19472,15.23345],[6.99972,26.88077,2716.85869,75.14522,120.40361,80.06901,48.81494,2645.48301,26.17163,49.97958,3112.25389,66.19617,246.8096,343.06221,94.59016,77.63211,22.61194,51.55884,41.12987,18.53994],[7.04972,27.37974,2715.74136,74.6578,120.43597,80.02454,50.2352,2645.1695,23.80387,50.66847,3111.84925,66.22501,245.86839,343.53314,94.5402,77.38739,22.73963,51.86289,41.91482,17.24597],[7.09972,26.87435,2715.35318,74.91062,120.42663,80.13713,49.32144,2645.38164,24.52926,49.17854,3110.60269,66.26489,246.55852,343.72814,94.29478,77.6057,22.97358,51.9733,41.75292,19.2458],[7.14972,27.04482,2715.35099,75.04042,120.42718,80.02707,47.66995,2644.94515,24.44081,49.47324,3110.68134,66.30458,246.92479,343.19728,94.49464,77.19059,22.97937,52.21123,41.69859,16.54419],[7.19972,26.60774,2712.79792,75.71457,120.38629,79.74018,51.47041,2641.92872,24.26975,50.10524,3108.30519,66.29499,249.68278,343.639,94.38177,76.92132,22.87966,52.1119,40.8692,20.35393],[7.24972,26.82993,2709.53989,74.58004,120.41584,79.45729,50.60935,2638.57999,24.56443,50.99629,3106.73499,66.21688,251.89641,343.33783,94.6474,77.05801,22.55327,52.34691,41.3875,17.49375],[7.29972,26.74785,2713.41019,74.87103,120.40926,79.78896,48.82387,2642.88434,25.45427,50.70494,3107.9167,66.1879,247.96176,343.94673,94.39009,77.5882,22.85377,52.26666,41.66358,15.21084],[7.34972,26.94454,2715.89431,75.17591,120.39135,80.04956,50.04521,2644.89189,24.88209,50.96822,3110.33976,66.22037,248.2989,343.68444,94.59349,77.32633,22.91772,52.05728,41.40711,17.58634],[7.39972,26.69105,2715.98401,74.65777,120.38478,80.05437,49.97306,2645.07045,23.83343,49.41678,3109.64001,66.31525,248.88257,343.65204,94.63954,77.28597,22.80351,52.16559,40.77787,18.05242],[7.44972,27.04965,2715.60098,74.88906,120.40106,79.83684,50.34797,2644.95693,22.33202,50.09033,3110.10513,66.29702,247.5208,343.76603,94.66375,77.35327,22.95349,52.20436,41.15109,20.01938],[7.49972,26.73648,2716.15134,75.23782,120.38425,79.8191,49.22597,2645.81033,24.35472,49.97332,3108.7099,66.31498,250.51655,344.39926,94.6028,77.22651,23.31362,52.23502,40.49366,18.0546],[7.54972,26.80478,2716.36905,75.55926,120.41168,79.77182,50.19935,2645.27361,24.67379,49.87671,3110.48146,66.28728,252.01065,344.04425,94.64554,77.15735,23.00586,52.13887,41.51892,18.21733],[7.59972,26.94738,2715.78517,75.10435,120.38077,79.64211,50.202,2645.09037,23.89581,48.93593,3109.85154,66.24008,250.0236,344.58897,94.66258,77.27445,23.33666,52.1309,40.29763,19.26858],[7.64972,26.71807,2717.90787,74.92515,120.42565,79.76397,51.48661,2646.89821,23.88756,48.73856,3111.38814,66.23106,249.60492,344.34641,94.64167,77.28785,23.21182,52.04668,41.735,16.752],[7.69972,26.83248,2716.22727,75.20227,120.39872,79.78281,51.44096,2646.34155,24.77969,50.28427,3110.53535,66.22844,251.31441,344.32362,94.36922,77.3191,23.11557,52.0355,41.51722,18.00305],[7.74972,26.72086,2715.8332,74.80554,120.39154,79.88119,51.95358,2645.51831,24.89746,49.10499,3108.86453,66.26116,246.23186,343.99744,94.57998,77.44476,23.31254,52.00782,40.84093,19.54615],[7.79972,26.51088,2715.04543,75.18632,120.42159,79.99191,50.38227,2644.73603,24.57659,48.95366,3107.98937,66.29544,246.48352,343.46616,94.50682,77.22919,23.38293,51.39953,41.91058,17.28883],[7.84972,26.63791,2714.24515,75.17399,120.39615,79.88236,50.32651,2643.71927,24.41352,49.81859,3110.05005,66.30204,244.37888,343.17183,94.56,77.15416,23.08507,51.43191,40.39236,17.99071],[7.89972,26.81946,2714.38598,76.0401,120.41624,79.78481,49.16909,2643.99978,24.21292,49.22609,3109.23061,66.26798,246.15979,343.90558,94.53045,76.92425,23.29344,51.23579,41.59026,17.39327],[7.94972,26.9744,2712.78393,74.98207,120.38453,79.59782,48.88198,2642.94931,24.81671,48.18755,3107.18257,66.18668,246.26089,343.3685,94.62829,76.77855,23.07966,50.9759,40.50553,18.46727],[7.99972,27.19559,2712.12793,74.35579,120.43099,79.68773,49.46544,2641.87524,26.5614,50.6782,3107.32075,66.09647,242.84933,343.10404,94.45666,77.02138,23.15673,51.04183,41.73065,17.76627],[8.04972,27.15689,2711.54953,75.79941,120.57203,79.87518,50.94168,2640.03798,26.06005,50.54616,3107.06717,66.09185,244.19373,342.56797,94.70451,77.11524,22.70489,50.80211,47.44902,20.19421],[8.09972,26.8143,2707.93726,75.24715,120.44785,79.92949,50.77368,2637.58544,24.06963,50.20887,3105.40046,66.13054,243.49265,342.17224,94.2828,76.9765,22.54111,50.64069,43.71412,17.3852],[8.14972,26.90857,2707.93261,74.73012,120.47406,79.96351,47.53868,2637.03324,25.69578,50.41051,3105.16312,66.13593,242.85296,341.99154,94.65272,77.28724,22.29226,50.54025,45.53022,16.99256],[8.19972,26.84411,2708.4997,75.34779,120.42289,80.14644,47.56206,2637.96567,25.25839,51.10584,3106.378,66.20686,241.16405,341.2102,94.37829,77.68092,22.33676,50.4363,44.85426,16.35993],[8.24972,26.79464,2707.06667,74.91821,120.41243,80.16637,48.59923,2635.42602,25.45584,50.04229,3105.5618,66.24908,241.87611,340.37286,94.57991,77.11665,21.97939,50.52659,44.60637,18.23877],[8.29972,26.67155,2705.70661,74.72696,120.39135,80.16704,51.33664,2634.31861,24.65901,48.72619,3103.66914,66.24653,240.62657,340.80464,94.53583,77.26081,21.85546,49.94687,45.08699,19.9493],[8.34972,26.74652,2703.87512,75.35477,120.37206,79.97844,50.47063,2632.24894,25.34874,49.9385,3102.23583,66.19307,237.19387,340.21407,94.62798,76.96893,22.06283,49.7916,44.50224,18.94316],[8.39972,27.12742,2701.84231,74.89306,120.37497,79.81814,49.43258,2630.44367,26.42991,49.87493,3100.88896,66.10735,238.20523,340.60096,94.67671,76.99491,21.97478,49.57869,44.57167,17.51369],[8.44972,26.85616,2702.33493,74.77061,120.35527,79.9166,48.27373,2630.42544,26.02126,49.77661,3099.7012,66.04676,239.29756,340.27345,94.66418,77.17402,21.8564,49.413,44.89017,15.93271],[8.49972,27.1447,2704.31652,75.28709,120.39361,80.13766,49.9734,2633.17668,26.30321,49.52889,3100.28569,66.03288,237.07148,340.364,94.67493,77.47245,22.46099,49.4553,44.67837,19.49115],[8.54972,27.29278,2702.9425,75.04532,120.34824,80.24541,51.25142,2631.23197,26.14383,49.10158,3099.70129,66.0667,239.3118,340.19109,94.66308,77.13455,21.92878,49.49416,43.98571,18.67654],[8.59972,26.87744,2701.12084,75.31132,120.38417,80.11635,50.52874,2629.54651,24.1618,48.93295,3098.30816,66.10689,237.61453,340.13285,94.82278,76.98382,21.9176,49.44123,44.37092,19.50667],[8.64972,26.81601,2699.78182,75.63209,120.3381,79.90794,49.70847,2627.51297,24.8898,50.53739,3097.43053,66.04462,238.39524,340.32875,94.87566,76.84213,21.85371,49.54061,43.58544,18.87568],[8.69972,26.65612,2699.96245,75.28957,120.38707,79.95013,50.38151,2627.78964,24.58614,50.49215,3097.3211,66.01246,238.38298,339.88969,95.00556,77.37717,21.75576,49.68468,43.89841,20.54663],[8.74972,27.03526,2702.03056,74.67364,120.41591,80.07381,49.83886,2630.11151,24.33404,50.39774,3100.64926,66.01298,235.75099,339.88935,94.69983,77.12475,22.00984,49.39336,44.36412,15.53988],[8.79972,27.08993,2704.50298,76.02682,120.3909,80.27673,50.76536,2632.68473,23.89274,50.28977,3103.25657,66.02275,237.79421,339.84498,94.64723,77.42143,21.79276,49.19022,44.53017,19.12529],[8.84972,27.04052,2702.43883,74.54482,120.41328,80.17709,48.66903,2630.49057,25.90479,50.49877,3102.26501,66.03509,236.37187,339.37112,94.65977,77.14325,21.4854,49.28788,45.08545,17.07808],[8.89972,27.1437,2701.28605,75.33236,120.39766,80.22063,48.90408,2629.1481,25.13551,49.13852,3100.59845,66.05112,236.95042,339.28651,94.47424,77.37178,21.66754,49.15962,45.05655,18.92268],[8.94972,26.74191,2700.06395,74.3031,120.40185,80.29358,48.57963,2628.75624,24.83665,49.91058,3098.15531,66.03781,235.83009,339.78377,94.54256,77.47764,21.96452,49.01991,45.13085,18.15544],[8.99972,26.6888,2697.25032,75.11007,120.38226,80.30947,48.90504,2625.31641,23.85887,48.90371,3097.9237,66.09785,235.94406,339.00049,94.62453,77.08782,21.61784,48.86238,44.77115,18.46838],[9.04972,26.67212,2695.55339,75.22552,120.40649,80.24061,50.0125,2623.86021,24.99801,51.4986,3097.75507,66.09188,236.72011,338.21117,94.63795,77.02993,21.23273,49.21926,44.55544,20.90491],[9.09972,26.89875,2694.19108,75.95115,120.39377,80.0026,50.65859,2621.1865,25.96336,51.86099,3094.21818,66.04733,236.51496,338.51169,94.66843,76.79348,21.27439,49.37895,45.06424,17.94273],[9.14972,27.07365,2693.69315,75.21033,120.39287,80.09514,49.52573,2621.92791,24.81177,49.94379,3093.28319,65.98678,237.00733,338.37256,94.68162,77.34543,21.51639,49.42453,44.59565,18.15188],[9.19972,26.79126,2695.41217,74.59893,120.3938,80.2675,49.42934,2623.49547,27.22799,50.40112,3095.68869,66.01764,238.07908,338.65956,94.77461,77.20397,21.24917,49.34991,44.55966,16.50831],[9.24972,27.24577,2695.09251,74.73335,120.39864,80.30879,50.32843,2622.79848,25.19916,49.96964,3096.63663,66.07455,238.96456,338.10159,94.78889,77.16942,21.24294,49.56369,44.66117,18.20388],[9.29972,26.80382,2696.37824,75.26007,120.38551,80.37985,50.88015,2624.45655,24.96701,48.80091,3095.30129,66.10624,239.47399,338.29719,94.65826,77.47496,21.52897,49.84281,43.71107,16.74934],[9.34972,27.17284,2697.53178,75.4469,120.39023,80.49964,49.7794,2625.03121,22.95489,50.16229,3096.62576,66.19315,240.7511,338.71151,94.84063,77.33499,21.33838,50.03456,44.28629,14.22626],[9.39972,26.69659,2697.64719,75.10429,120.39955,80.42681,49.25243,2625.90968,25.53989,50.89038,3097.4254,66.24302,239.27986,338.33116,94.66129,77.10208,21.52121,50.56237,44.68517,21.60189],[9.44972,26.83393,2696.17237,74.66438,120.41631,80.15918,49.28717,2623.73932,26.14489,51.90712,3096.63796,66.2438,242.21335,338.56277,94.74584,76.77532,21.16867,50.71395,44.27771,18.8955],[9.49972,26.80305,2695.63691,74.30181,120.4058,80.09435,50.81554,2623.31222,25.58056,50.45734,3096.37189,66.20283,243.25388,338.6556,94.5781,77.28985,21.34799,50.99577,45.03723,17.77106],[9.54972,26.6888,2697.33728,75.0614,120.41944,80.42949,50.38947,2625.78219,24.8412,49.81564,3098.33311,66.2118,242.80294,338.27855,94.67543,77.71207,21.32176,50.43206,45.03068,16.68311],[9.59972,27.63332,2701.0389,74.5058,120.43045,80.81622,48.8305,2629.06447,22.18729,49.68881,3101.76835,66.35147,240.22253,338.83387,94.42106,77.76002,21.48541,50.61014,45.99467,19.56534],[9.64972,26.65195,2696.91653,75.33322,120.3855,80.49637,50.06255,2624.50815,22.54172,50.185,3098.25925,66.38947,242.24479,338.90258,94.58571,76.73046,21.09315,50.55281,44.15642,21.15534],[9.69972,27.25405,2692.79373,75.05056,120.3907,80.15244,49.19206,2621.00805,23.89342,50.3939,3094.05037,66.3282,238.66023,338.64935,94.73531,76.96382,21.0912,50.27451,44.86058,17.32462],[9.74972,26.85213,2691.67619,75.193,120.3768,80.03309,49.00022,2619.93234,23.84962,50.96777,3091.46524,66.2283,239.83702,339.24373,94.69941,76.88025,21.50913,50.14897,44.31356,17.93629],[9.79972,26.78252,2691.62446,74.48047,120.38337,80.09396,50.53932,2619.32782,23.05429,50.08783,3091.53524,66.16294,240.19614,338.80171,94.82868,77.32482,21.45186,50.4809,44.69289,18.31981],[9.84972,26.49161,2694.36739,74.76162,120.43441,80.20393,49.616,2622.63896,24.82535,49.56924,3094.62248,66.15695,242.73536,338.78676,94.62224,77.31792,21.22343,50.512,45.02617,17.83837],[9.89972,27.08896,2697.01703,75.30293,120.42225,80.45199,48.88937,2625.20839,25.47101,50.18642,3097.80991,66.23448,242.55762,339.13403,94.44277,77.3926,21.41657,50.81334,45.50674,18.60935],[9.94972,26.89637,2695.06146,74.77657,120.41991,80.31023,51.02441,2622.64141,24.80815,48.64046,3097.23366,66.2515,242.52069,338.46242,94.47578,77.40872,21.48854,50.75201,45.22978,17.09508],[9.99972,27.03967,2694.51009,75.13214,120.40158,80.31756,49.50106,2622.7091,25.87617,51.59136,3094.92295,66.28459,243.97449,339.39035,94.52946,77.11447,21.33932,51.02213,44.38149,17.86132],[10.04972,27.03645,2694.25661,74.62758,120.39449,80.282,51.03469,2622.19527,24.69169,50.32591,3093.73345,66.31272,244.01727,339.41934,94.62582,77.16173,21.38467,51.04886,45.34573,18.83692],[10.09972,26.78611,2693.32672,74.57695,120.38165,80.17008,51.4495,2621.2087,24.48316,50.56707,3093.8185,66.30251,245.68755,339.61932,94.73112,77.49284,21.49237,51.34567,44.31062,19.81166],[10.14972,26.99872,2693.34072,74.05961,120.40267,80.30869,48.61777,2621.26869,26.1096,49.70151,3094.94501,66.32979,245.29686,339.38897,94.6165,77.4582,21.34793,51.38585,45.03952,19.09031],[10.19972,26.38256,2694.13689,74.45652,120.4087,80.40564,50.01622,2624.63141,26.71035,52.12626,3093.17092,66.35688,245.60121,340.34124,94.52814,77.58575,21.85326,51.56807,45.27085,15.57014],[10.24972,27.03929,2697.19147,74.54901,120.40057,80.52734,50.07144,2625.59643,26.32252,50.34122,3096.13494,66.42738,244.39567,340.03216,94.62748,77.40822,21.48246,51.52547,45.05815,19.70716],[10.29972,26.96946,2697.53736,75.50884,120.39072,80.31619,49.59997,2626.5063,24.0004,51.02978,3096.20975,66.41833,243.86968,340.67656,94.5215,77.24833,21.95163,51.61277,45.259,16.4818],[10.34972,27.03128,2696.26625,73.89072,120.37928,80.27719,49.38788,2624.72726,26.99902,50.82605,3094.8286,66.4221,246.80185,340.76561,94.67031,77.14019,21.82596,51.86317,44.84485,18.83438],[10.39972,27.14781,2696.02286,74.87576,120.40644,80.34193,49.68947,2624.56958,25.72562,47.55729,3094.01786,66.4539,247.29949,340.8311,94.60957,77.44014,21.9644,52.11106,45.20323,16.50484],[10.44972,27.02162,2699.06584,75.2993,120.38008,80.50927,49.84629,2626.68997,24.50837,50.23221,3096.54212,66.47431,246.64383,340.6758,94.67939,77.7922,22.0179,52.10174,44.15726,21.36767],[10.49972,26.99203,2699.18311,75.24618,120.39188,80.37489,51.83857,2626.93225,23.4726,48.32012,3096.22699,66.50932,248.82736,341.36046,94.64975,77.57575,21.98719,52.15123,44.47873,17.37953],[10.54972,26.59182,2699.14922,75.29318,120.3846,80.22042,49.79686,2627.65136,26.24576,49.64326,3095.99518,66.50084,247.2861,341.84781,94.64869,76.82703,22.16684,52.34489,44.14576,18.09837],[10.59972,26.96077,2699.00466,73.91346,120.40853,79.97227,49.33044,2627.57075,25.89815,48.34074,3095.12469,66.45007,248.84591,342.15493,94.7372,77.164,22.15528,52.30817,44.71686,17.71414],[10.64972,27.27452,2701.27052,74.8373,120.39628,80.01161,51.25851,2629.25791,25.44244,50.83917,3096.72363,66.39856,249.40928,342.64984,94.73923,77.30745,22.37938,52.44566,44.27906,19.90862],[10.69972,26.77331,2702.54225,74.46655,120.40186,80.03026,49.87771,2630.80849,25.82265,50.8672,3099.94547,66.37249,248.63465,342.65401,94.60184,77.43082,22.31682,52.36184,44.8262,16.47914],[10.74972,27.08946,2705.60011,74.84328,120.42519,80.28176,51.00487,2635.85101,25.01034,49.94543,3102.38146,66.39774,250.1359,343.20969,94.49282,77.85154,22.67757,52.46395,45.93598,16.44043],[10.79972,26.98027,2706.50214,74.54155,120.4023,80.25225,50.44786,2635.25755,25.12559,50.34431,3102.81567,66.48678,249.40659,343.18796,94.42377,77.16686,22.58856,52.50538,45.14097,14.81743],[10.84972,27.06032,2704.86217,75.23096,120.41765,80.15222,50.62891,2634.62865,25.17122,50.30557,3101.17075,66.49773,248.7372,343.24347,94.34405,77.37816,22.6311,52.56781,45.36045,19.00302],[10.89972,26.99094,2703.10108,74.06317,120.39309,80.0448,48.98443,2632.72537,25.29466,50.7068,3098.53296,66.47668,249.25841,342.91916,94.38346,77.28288,22.42743,52.60582,44.89801,18.25214],[10.94972,27.47638,2701.19568,74.975,120.42206,79.92333,50.46769,2630.32707,25.85846,51.32937,3096.78121,66.45838,250.84392,343.61542,94.50789,77.08724,22.59449,52.74614,45.74736,15.85164],[10.99972,27.20357,2701.63004,74.28876,120.40995,80.08827,49.16083,2630.92089,25.86698,49.36124,3096.99964,66.44648,252.62733,343.18088,94.50509,77.63047,22.56406,52.69342,45.19901,18.18112],[11.04972,26.75351,2705.31876,75.8847,120.4008,80.38855,49.14613,2634.73032,25.13065,51.11772,3098.58576,66.49926,250.12559,343.23591,94.51923,77.51465,22.80267,52.931,45.25904,18.47408],[11.09972,26.95505,2705.0327,75.10872,120.37068,80.3408,49.63408,2634.71196,24.57696,48.24509,3099.68627,66.55346,250.50479,343.42221,94.53966,77.63256,22.85313,53.00465,44.78357,17.91596],[11.14972,26.8062,2707.1364,75.05291,120.40398,80.56414,49.55132,2635.89771,26.15473,48.3621,3102.13609,66.66385,251.73439,342.83166,94.49872,77.90353,22.26495,53.15366,45.79035,17.14749],[11.19972,26.83894,2702.841,73.92332,120.40025,80.26854,49.51606,2631.46134,23.46387,50.37467,3099.46294,66.70151,249.7026,342.80871,94.48489,77.02033,22.52575,53.00066,45.56619,19.89408],[11.24972,26.56073,2698.81632,74.75771,120.38395,79.84545,50.82034,2628.46646,25.53588,49.92106,3095.55239,66.60164,251.06548,342.85117,94.63544,76.91284,22.10305,53.03048,44.3625,20.56999],[11.29972,26.97067,2700.2906,73.84063,120.34935,79.75928,48.37117,2629.07052,25.40525,50.12856,3094.02028,66.47911,249.53631,343.0185,94.80816,77.05716,22.80303,52.68271,44.49529,19.24239],[11.34972,27.19342,2702.98877,74.81914,120.41216,79.92887,50.77651,2631.82506,25.65613,49.30397,3097.31696,66.40371,252.38403,343.12255,94.72291,77.61431,22.68917,52.86442,44.55394,19.56033],[11.39972,26.61351,2704.76379,74.26029,120.39392,80.13116,48.01301,2633.63901,24.73315,50.64862,3100.80901,66.43373,249.93966,342.23779,94.61645,77.47787,22.54589,52.83645,44.32623,20.01767],[11.44972,27.03132,2708.95423,74.52715,120.42406,80.31049,50.9058,2638.31868,26.06094,50.17106,3103.56884,66.46447,251.67078,342.81589,94.62637,77.81209,22.557,52.75361,44.87228,20.39268],[11.49972,26.72933,2711.13888,74.0749,120.40477,80.25651,49.14906,2640.10219,25.1778,50.28214,3105.44033,66.51817,249.01841,342.90066,94.60819,77.43286,22.79964,52.5785,45.38788,16.23893],[11.54972,26.99818,2712.15721,74.4616,120.40414,80.29065,49.74863,2641.60638,26.74466,50.37757,3107.31977,66.49478,250.18162,342.95506,94.52396,77.51122,22.74591,52.18218,44.07182,20.92378],[11.59972,27.24078,2712.99035,75.46555,120.39399,80.2032,50.06406,2642.77114,27.2044,48.73546,3107.91432,66.52974,247.15607,343.58714,94.6051,77.3784,22.71095,52.07726,44.88476,15.3474],[11.64972,26.80752,2710.46179,75.2241,120.39429,79.9082,50.43703,2639.65663,22.57179,49.28482,3106.7314,66.46104,245.86001,343.05638,94.60257,76.79329,22.43728,51.89449,44.3572,17.31939],[11.69972,26.64218,2709.32506,75.02447,120.41531,79.75949,48.79711,2638.89192,25.20275,48.56882,3104.53466,66.32913,247.4458,343.06076,94.53438,77.35073,22.88427,51.71792,45.22289,19.50342],[11.74972,26.98986,2712.23109,74.36366,120.39331,79.93402,49.15987,2640.74608,25.57171,50.91901,3107.63316,66.25834,248.10529,342.87444,94.4939,77.21762,22.55918,51.42895,44.64872,18.38292],[11.79972,26.9046,2711.28805,74.14357,120.41541,79.8744,50.32472,2639.94365,25.28809,52.94675,3108.49568,66.20263,243.81493,342.69913,94.5332,77.34915,22.36591,50.68278,44.6996,18.08608],[11.84972,26.68777,2713.98589,74.81472,120.42952,80.09205,49.08703,2643.69815,27.52844,49.08909,3110.12418,66.18186,241.89995,343.12316,94.49815,77.65902,23.03598,50.32845,45.08288,18.19873],[11.89972,26.77577,2716.26201,75.05318,120.39975,80.32648,50.45371,2645.7291,26.54525,50.91401,3114.11806,66.19751,241.21972,342.35525,94.43923,77.36572,22.39664,50.11076,45.27654,19.41974],[11.94972,27.18118,2716.39392,74.82681,120.39943,80.01239,49.29567,2644.6836,26.33265,51.13951,3112.7475,66.15115,237.60392,342.66505,94.56047,77.4284,22.338,49.55657,44.99379,16.04714],[11.99972,26.94769,2717.53224,74.17987,120.37639,79.97298,49.45304,2646.71715,23.79325,48.90201,3112.47606,66.06191,236.91786,343.28712,94.6018,77.63103,22.8886,49.18377,44.2628,19.51297],[12.04972,26.46242,2718.76402,74.43099,120.39686,79.79563,50.72669,2647.97776,23.73494,50.38126,3114.34122,65.98361,236.03497,343.26583,94.67202,77.3568,22.73111,48.9564,44.99873,18.90606],[12.09972,26.89493,2718.33782,74.52261,120.38645,79.69279,51.03807,2647.60913,25.41776,49.98157,3114.37639,65.84574,236.98888,343.54336,94.58075,77.32119,22.58772,48.63144,44.7001,19.77329],[12.14972,26.6687,2720.60131,75.18818,120.42935,79.66973,47.85285,2649.13317,25.02546,50.42171,3115.61611,65.74661,234.10404,343.42433,94.65836,77.19721,22.8452,48.34669,44.81668,19.99404],[12.19972,27.10443,2723.64369,74.56767,120.41285,79.83926,49.37901,2653.40518,24.48708,50.11782,3117.77985,65.73054,233.76537,344.0624,94.48112,77.70631,23.22349,48.10146,45.80594,15.73055],[12.24972,26.93332,2724.30465,75.41605,120.37829,79.94776,50.91616,2653.91288,23.90115,51.66105,3118.73189,65.74143,231.85052,344.2037,94.50454,77.27838,23.158,47.87832,45.12966,18.81213],[12.29972,26.76312,2722.40211,75.36811,120.39713,79.69148,49.90087,2651.37273,26.68949,48.5539,3117.4378,65.66676,232.4735,344.03374,94.67253,77.26526,22.86082,47.37744,45.34958,17.01081],[12.34972,26.49756,2725.15824,74.77069,120.4342,79.81754,48.59262,2654.65105,24.20549,48.51611,3120.38511,65.62194,230.32279,343.93646,94.31721,77.4206,23.07556,47.26896,45.0467,18.57344],[12.39972,26.7632,2723.88914,75.14526,120.4373,79.68118,49.20336,2653.62931,25.14724,50.36217,3119.67812,65.55484,229.31864,344.14113,94.42184,76.97076,23.2931,46.46287,45.52089,16.36491],[12.44972,27.24903,2722.63878,75.2007,120.4054,79.55369,50.41735,2650.65763,27.10034,50.69321,3118.11314,65.46126,230.21856,343.57691,94.34897,77.15087,22.60706,46.39038,44.87206,15.29265],[12.49972,26.69713,2722.5289,74.3593,120.3905,79.64494,47.8855,2652.33771,23.9579,49.59698,3117.74026,65.38301,226.839,343.69409,94.52452,77.48616,23.19087,46.08601,45.23694,18.0208],[12.54972,26.85945,2725.40744,76.06965,120.39917,79.88767,51.373,2655.31506,25.94652,49.10577,3120.2824,65.39515,224.53477,343.8176,94.38682,77.3688,23.02415,45.32969,45.76517,18.98812],[12.59972,27.07647,2725.34103,75.78858,120.40195,79.85147,50.93455,2654.51065,23.6691,49.31382,3120.92939,65.3528,222.55558,343.26481,94.41076,77.13686,22.76191,44.8563,45.76068,19.00303],[12.64972,26.94981,2722.80479,74.29361,120.37763,79.49872,51.62716,2650.86027,26.2117,49.19379,3119.18954,65.23645,220.75651,343.49243,94.55786,76.77153,22.69454,44.37908,44.36628,17.42229],[12.69972,27.10446,2725.73539,74.5565,120.37646,79.58849,49.92932,2654.77465,25.10546,50.40698,3117.88886,65.13979,219.97303,343.81203,94.68071,77.13753,23.20033,43.82706,44.90199,18.29719],[12.74972,27.13904,2726.25182,75.01951,120.3923,79.77151,50.48525,2655.93492,26.7201,50.17232,3119.13779,65.08066,217.98564,343.99288,94.6221,77.54745,23.66446,43.6673,45.02245,20.68736],[12.79972,27.19393,2724.11232,74.55628,120.39042,79.72527,49.40075,2654.12888,24.96195,49.97367,3119.26569,65.03452,213.89323,343.22235,94.58657,77.19774,23.25808,43.29921,45.0245,18.20605],[12.84972,26.69814,2722.09199,74.79877,120.39711,79.43043,51.23435,2650.64245,24.47776,50.96199,3118.08308,64.94768,213.79258,343.21329,94.65031,76.88725,22.87459,42.896,44.8532,15.50201],[12.89972,26.76268,2722.2989,75.22424,120.38096,79.49943,50.86351,2651.48381,24.82068,49.73648,3116.38586,64.84179,213.37616,343.21811,94.57538,77.19166,23.02284,42.2989,45.33975,16.41718],[12.94972,27.07261,2723.63857,75.49934,120.41021,79.65344,51.49006,2653.23478,25.44008,47.84155,3118.55836,64.78697,208.97847,343.03403,94.5141,76.75138,22.95528,42.22281,45.28469,18.1209],[12.99972,27.06366,2722.83842,75.34459,120.40475,79.77101,49.3298,2651.88353,25.5092,52.69781,3119.60708,64.76869,209.73455,342.3633,94.56108,77.43231,22.76855,41.71982,45.2045,18.03782],[13.04972,26.86667,2720.94032,75.41108,120.43208,79.7633,48.95044,2650.87357,24.68572,48.67106,3117.86343,64.77213,208.92145,342.41686,94.42305,76.89028,22.82749,41.85383,45.74708,18.35784],[13.09972,27.0291,2716.22607,74.95105,120.38197,79.47892,49.87644,2644.89164,26.0242,49.8971,3114.00353,64.72434,208.45965,341.56623,94.49403,76.84182,22.33022,41.88114,44.98525,17.05859],[13.14972,26.81646,2714.77093,75.97597,120.40107,79.5509,50.20391,2643.46993,25.37681,49.96225,3112.26533,64.68457,207.98795,341.08767,94.55466,76.89044,22.38093,41.6989,45.13881,16.8002],[13.19972,26.80483,2716.2047,74.89884,120.36619,79.72235,52.3472,2644.55091,27.04412,51.50596,3112.72161,64.68001,208.39148,341.30025,94.8065,77.25515,22.42198,41.67037,44.34847,17.71701],[13.24972,27.12665,2715.9493,75.43326,120.37699,79.907,49.27697,2644.59742,24.07525,50.3702,3112.07676,64.68426,207.83805,341.23062,94.67526,77.35257,22.60774,41.48253,44.74142,17.89673],[13.29972,26.9229,2716.86203,75.30381,120.37144,79.95229,51.99622,2645.51008,26.06394,50.11099,3112.71732,64.71373,206.80398,340.88019,94.90032,77.44798,22.55445,41.37106,43.71179,20.32357],[13.34972,26.85822,2719.23065,75.06657,120.41034,79.94983,49.78788,2647.10098,25.80893,50.87351,3116.52512,64.72218,205.89353,340.42833,94.87582,77.20524,22.34956,41.16949,44.80317,16.49599],[13.39972,26.53989,2718.47964,75.53955,120.39124,79.75316,49.59605,2647.14725,24.68778,49.00171,3117.17738,64.69902,203.08953,340.74386,94.85978,76.96346,22.18494,41.07466,44.38859,18.28561],[13.44972,26.78034,2720.41594,74.83924,120.41179,79.8101,48.86002,2649.67357,25.89389,50.06744,3117.46972,64.65829,204.33268,340.86189,94.71219,77.32434,22.45422,40.79807,44.56938,19.83616],[13.49972,27.23274,2719.70683,75.30433,120.4133,79.80649,50.82972,2648.56572,28.6099,50.51498,3118.31539,64.59215,204.54967,340.71008,94.56531,77.3656,22.09043,40.61357,45.43129,18.64625],[13.54972,26.91283,2720.86729,76.4095,120.41471,79.98049,49.03878,2649.87786,23.87231,51.53013,3119.30816,64.59159,203.53802,340.78731,94.58982,77.52013,22.57566,40.5559,44.22767,15.86471],[13.59972,26.81622,2718.36706,75.47894,120.43111,79.88424,46.64116,2646.75479,26.86191,49.25236,3117.29247,64.62173,202.85202,340.63756,94.58323,77.0518,22.22303,40.32982,45.68164,19.0015],[13.64972,26.83826,2715.31783,74.5021,120.38296,79.77968,49.34431,2643.69589,25.52231,50.40208,3115.04738,64.55614,202.22155,340.15151,94.70329,76.8305,22.08339,39.85946,43.58887,15.08811],[13.69972,26.91472,2713.6375,75.26604,120.42074,79.71431,48.69244,2642.44446,26.20748,50.86263,3111.49336,64.50623,201.36827,340.05591,94.66724,77.06156,22.09361,39.83862,45.58994,18.94485],[13.74972,26.80992,2710.82875,74.83312,120.39496,79.67898,48.83378,2639.68947,24.08364,51.60119,3110.65527,64.43844,200.13932,339.5785,94.67014,76.77294,22.00439,39.72033,43.91154,20.06453],[13.79972,26.86832,2711.06941,74.75636,120.41749,79.72848,47.84665,2639.61069,25.30703,49.76635,3110.71939,64.41602,201.16842,339.43232,94.70586,76.90279,21.90082,40.41536,44.6899,17.86549],[13.84972,26.83044,2710.36068,75.42465,120.40521,79.86148,49.04024,2638.96103,23.34515,48.8475,3109.13536,64.45185,202.82071,339.04206,94.59721,77.35886,21.9309,40.58142,44.26288,20.38639],[13.89972,27.28891,2712.01137,75.83389,120.40234,80.1859,50.849,2640.3186,24.14049,49.45894,3110.33567,64.55098,207.18522,339.06457,94.67168,77.31123,21.95799,41.02027,45.2643,17.52118],[13.94972,27.02413,2709.50274,74.75021,120.40888,80.12062,50.03062,2636.88973,24.80011,49.15788,3109.55143,64.64851,204.93182,338.99799,94.61504,77.15308,21.63736,41.37654,44.54304,17.1347],[13.99972,26.5838,2706.50868,76.06302,120.40848,79.96153,50.71284,2634.69682,23.32801,50.05903,3106.20688,64.70738,207.26064,338.56698,94.68907,76.78699,21.73243,41.29217,44.98944,21.61512],[14.04972,27.12505,2704.73055,74.85874,120.40646,79.87121,50.4654,2633.53377,25.89657,48.8579,3104.37739,64.70425,205.14461,338.55299,94.58454,76.98713,21.5075,41.692,44.72204,19.53168],[14.09972,26.91785,2704.77175,74.92536,120.39491,80.06175,50.96099,2632.74933,25.69018,49.63356,3105.81574,64.73343,207.60126,338.26112,94.59373,77.31944,21.35223,42.14968,44.74765,19.84994],[14.14972,26.7793,2704.4919,75.37229,120.38351,80.17104,47.85308,2632.8353,25.93232,49.97642,3103.52282,64.79651,209.51076,338.65886,94.77357,77.30055,21.86489,42.09964,43.91252,18.51338],[14.19972,26.60828,2703.48566,75.9836,120.39465,80.16775,48.79052,2630.69533,26.38508,49.95996,3102.94498,64.85965,210.03494,338.23944,94.7609,76.87945,21.55738,42.3915,44.30212,19.09663],[14.24972,27.31069,2701.43805,75.21347,120.3904,79.92875,49.78529,2628.99296,24.35518,48.12436,3102.3111,64.87736,210.89373,337.87977,94.82951,76.91695,21.49755,42.50203,44.60009,17.87382],[14.29972,27.06703,2703.87709,75.59656,120.39096,80.0227,50.36613,2632.46902,23.92977,49.9159,3102.11971,64.86853,212.20143,338.92943,94.78657,77.2814,21.81986,42.87124,44.89318,17.3183],[14.34972,26.9315,2703.76559,74.70035,120.40548,80.06064,50.20853,2631.04145,26.52163,49.81494,3103.16563,64.93373,214.09922,339.05973,94.77278,77.30491,21.70661,43.19188,44.7755,20.24299],[14.39972,26.87899,2703.426,75.4829,120.40587,80.14693,49.01522,2631.43702,23.72492,49.17913,3102.91686,64.97558,214.75343,338.75524,94.70795,77.16404,21.67029,43.42296,44.43014,17.16065],[14.44972,27.00399,2701.51725,76.29735,120.40965,79.9978,49.39874,2629.30599,24.91925,51.12802,3101.39797,65.05487,214.10116,339.15524,94.80748,76.89407,21.35769,43.80876,44.29012,18.84114],[14.49972,27.44158,2702.54467,74.59176,120.38357,80.02535,51.26967,2630.1796,25.39311,50.23201,3101.0236,65.04039,219.10826,338.9629,94.8369,77.09063,21.48478,43.98497,43.64583,21.071],[14.54972,27.01348,2702.45312,74.23452,120.4094,80.03683,51.06409,2630.40072,24.75341,50.38147,3100.93783,65.08612,220.13648,339.27559,94.80846,77.15827,21.51743,44.75334,44.71134,18.69654],[14.59972,26.83953,2701.68091,74.99687,120.40175,80.12042,49.06752,2630.20755,25.85676,50.64367,3101.42452,65.15825,222.18297,338.86945,94.68044,77.32514,21.84012,45.23731,44.5463,17.84744],[14.64972,27.00883,2702.60328,74.69178,120.40525,80.29801,50.25686,2630.597,25.35633,48.67295,3102.15323,65.2857,223.25124,339.16669,94.59806,77.5676,21.58461,45.70255,44.85259,16.3495],[14.69972,26.98686,2702.20009,75.8735,120.43105,80.48774,48.4126,2630.99697,24.31001,49.12616,3102.74918,65.44072,224.04107,339.20215,94.52505,77.57931,21.84725,46.07027,45.83478,18.33765],[14.74972,26.65061,2698.37365,75.45428,120.39188,80.25837,51.03428,2625.52014,24.71683,48.74224,3100.51262,65.55616,226.34375,338.67777,94.58739,77.26967,20.93414,46.50413,45.30135,16.1388],[14.79972,26.46473,2697.31427,74.88834,120.38818,80.14327,51.24396,2625.37022,25.87084,48.79934,3098.75494,65.5705,224.72782,338.64501,94.71231,77.07451,21.54705,46.48877,44.79641,18.90684],[14.84972,27.08377,2696.16538,75.2012,120.37594,80.02483,51.19438,2623.39051,24.96666,50.96505,3095.41152,65.57771,226.21252,338.99889,94.67083,77.13361,21.47222,46.93655,44.14961,17.69496],[14.89972,26.95719,2695.73311,74.73946,120.41316,80.07278,49.86745,2623.73318,23.98214,49.76108,3095.46118,65.56745,229.69909,339.37487,94.65602,77.17764,21.38799,47.17149,44.72108,20.70586],[14.94972,26.91127,2696.53647,74.22065,120.40758,80.16026,50.49135,2625.01979,24.07479,50.31883,3095.77743,65.59332,228.29218,339.57032,94.6081,77.33863,21.82301,47.29977,45.02991,15.79211],[14.99972,26.81638,2696.66795,74.93866,120.38593,80.30158,48.78948,2624.23242,24.15342,50.14375,3096.27874,65.6995,230.94442,339.36169,94.60683,77.29329,21.67238,47.68414,45.38973,18.03044],[15.04972,26.64441,2695.61356,74.92809,120.40808,80.41562,49.90022,2624.98074,27.35399,49.12734,3096.08532,65.79579,234.08764,339.46231,94.58052,77.65083,21.44976,48.28582,45.03523,19.36525],[15.09972,27.0433,2696.15301,74.57501,120.39986,80.38125,48.43055,2623.93898,25.24828,49.84728,3095.15441,65.87167,233.71004,339.74662,94.56439,77.21312,21.73117,48.69401,44.75099,19.18193],[15.14972,26.85797,2697.62519,75.31926,120.39272,80.40013,47.9433,2625.45908,24.75814,48.29546,3095.70196,65.92688,235.87438,339.69998,94.75271,77.33636,22.04684,49.00326,44.44034,18.88912],[15.19972,26.88703,2696.51863,75.48871,120.38958,80.11974,50.94086,2625.05159,24.98232,50.05661,3094.90695,65.97244,235.9478,340.22411,94.70906,76.90713,21.68497,49.49232,44.65736,16.5018],[15.24972,27.00823,2696.56728,74.99093,120.37178,80.01802,50.16664,2624.19888,26.58772,49.35362,3094.59291,65.95057,238.75064,340.64574,94.86412,77.27584,21.50434,49.85672,44.40902,15.79539],[15.29972,26.71607,2697.53301,74.52096,120.40969,80.15293,52.01111,2626.08119,25.36671,50.14553,3096.58454,65.97954,239.30629,340.6272,94.62564,77.26231,21.70631,49.84125,45.38032,19.2262],[15.34972,26.90157,2698.62592,74.58417,120.40236,80.08308,50.83785,2627.55354,25.4847,51.15505,3098.15034,65.99925,240.07077,340.59221,94.54844,77.49723,21.73425,50.04409,44.52405,19.40085],[15.39972,26.9999,2703.83308,74.48094,120.42505,80.44058,50.16434,2632.88876,23.74473,50.93277,3102.05512,66.09796,239.06716,340.98949,94.55271,78.12812,22.02628,50.55621,45.43579,17.35364],[15.44972,26.59421,2706.12064,74.68586,120.44811,80.72035,50.10286,2635.49695,24.89155,48.75531,3106.46206,66.24888,241.64695,340.94696,94.18967,77.96804,21.78562,50.8741,45.27995,16.90636],[15.49972,26.9189,2703.0496,75.21631,120.43763,80.34626,49.55745,2631.11354,23.29601,49.90493,3103.12468,66.32908,242.95091,341.13685,94.32851,77.08786,21.57568,51.2035,46.49361,18.20774],[15.54972,26.99897,2699.66083,75.31894,120.38564,80.06267,50.36735,2628.32116,26.40393,51.09892,3099.10593,66.31537,244.85587,341.36104,94.45297,77.21531,21.99453,50.93221,44.59784,18.21822],[15.59972,26.39703,2702.14486,74.63638,120.39968,80.19832,49.69472,2631.60463,24.95482,48.3829,3097.99046,66.29233,244.46356,342.41572,94.70383,77.52369,22.50857,51.34307,44.21365,18.06493],[15.64972,27.04774,2703.59207,74.72691,120.37227,80.2257,48.40846,2632.03395,24.32018,51.47633,3100.40225,66.32143,243.82285,342.56874,94.61379,77.32289,22.25529,51.28325,44.69424,17.81145],[15.69972,27.14137,2704.88806,74.47389,120.37212,80.08308,51.08122,2633.4728,22.86826,52.01898,3101.16662,66.31478,246.3556,342.81536,94.80117,77.02486,22.32777,51.5189,43.93736,19.04197],[15.74972,26.8613,2706.50846,75.42992,120.40725,79.99212,47.59999,2635.25194,26.36361,49.23499,3102.3927,66.2765,243.77091,343.79459,94.5958,77.17896,22.58482,51.76575,44.80123,16.34892],[15.79972,27.14609,2709.7797,74.14129,120.42055,80.06008,49.85989,2638.50589,24.983,49.36099,3104.2137,66.24184,246.7239,343.63439,94.49643,77.53093,22.81812,51.8515,45.06837,17.60868],[15.84972,26.81531,2710.11509,74.59723,120.39584,80.11695,50.65638,2639.26019,26.02793,49.52899,3104.88322,66.30748,246.19058,344.33069,94.49098,77.45333,22.78334,51.99692,45.27809,18.02705],[15.89972,26.52544,2709.75265,74.90288,120.41758,80.06016,48.41217,2640.16177,25.03585,51.00872,3103.59106,66.31363,248.39068,344.1815,94.47737,77.08908,22.93337,52.36114,45.10949,17.60223],[15.94972,27.03408,2709.10964,74.89281,120.42549,80.18552,51.16662,2638.79114,24.32664,49.9797,3104.96698,66.36579,250.77254,343.37,94.36946,77.51197,22.5607,52.5726,45.55463,18.16594],[15.99972,26.83043,2706.61745,75.33725,120.44236,80.15365,51.48118,2636.13704,24.84546,49.33783,3101.59322,66.41986,249.72226,343.65953,94.26112,77.22369,22.65017,52.81576,45.89528,17.52745],[16.04972,26.86295,2702.49831,74.75942,120.40685,79.94175,49.83172,2631.50088,25.39346,48.27026,3098.79739,66.42989,248.5761,343.56467,94.32862,77.13713,22.3382,52.06491,45.56805,15.78898],[16.09972,26.81276,2702.2503,76.30549,120.38535,79.96888,49.65967,2632.34292,24.51323,49.98026,3095.83051,66.40068,247.37858,344.24868,94.58967,77.01974,23.19358,52.23033,45.25863,17.76187],[16.14972,27.06079,2701.23004,74.81487,120.3948,79.96758,50.5562,2631.02472,23.21017,48.78856,3093.94305,66.37276,248.84376,344.07644,94.5757,77.40131,22.94933,51.73778,44.87837,15.4241],[16.19972,27.06135,2700.14631,75.10205,120.36586,79.87133,50.09792,2630.10948,25.76035,50.05404,3092.93215,66.34186,247.35443,343.88304,94.79054,76.84484,22.76033,51.8638,44.70617,17.3163],[16.24972,26.94438,2700.87734,74.42485,120.38612,79.7183,50.79968,2629.06151,27.3399,50.24441,3095.93595,66.26835,246.67599,343.54864,94.67576,77.19728,22.58349,51.64844,43.96886,17.53323],[16.29972,26.69302,2704.28383,75.58551,120.42995,80.04215,50.2536,2633.76102,24.21301,51.62068,3099.70547,66.25582,247.12342,343.42782,94.5846,77.49535,22.63662,51.7708,45.25373,20.35129],[16.34972,26.3733,2704.64107,74.79634,120.4082,80.08789,49.79523,2634.13269,24.80894,49.95856,3099.17902,66.29376,247.25441,343.58739,94.59294,77.54884,22.8724,51.42119,44.56919,16.48118],[16.39972,27.01373,2705.23111,74.5395,120.40721,80.27185,48.14861,2635.11421,25.99028,50.05135,3099.9903,66.35544,246.36963,343.35683,94.61677,77.75975,22.90807,51.59997,44.79019,18.19161],[16.44972,26.80271,2705.28539,75.49365,120.43222,80.33691,49.99814,2634.28606,24.60839,50.53801,3102.28797,66.39072,246.76742,342.97124,94.35486,77.35341,22.48777,51.48534,45.4539,19.41433],[16.49972,27.10179,2701.72007,74.55964,120.4192,80.06819,49.78657,2630.84397,25.00457,49.02115,3099.73522,66.39325,244.96537,342.57376,94.21723,77.40773,22.05893,51.1752,45.84088,17.50255],[16.54972,26.98069,2700.8542,75.25434,120.38866,80.15484,48.7893,2630.05414,24.72791,51.45473,3098.98295,66.36485,244.0691,342.43413,94.39262,77.19974,22.02349,50.94116,44.61976,19.76562],[16.59972,26.59689,2702.06103,74.94513,120.40302,80.0998,49.82756,2630.59609,24.96062,48.7051,3098.15943,66.31199,241.8465,342.62217,94.46758,77.17703,22.53508,50.90638,45.25765,19.39182],[16.64972,26.51836,2699.04184,74.82146,120.39123,80.0273,51.88824,2628.45311,23.53229,49.14049,3095.98936,66.27685,244.08751,342.43822,94.48727,77.15175,22.46149,50.70186,45.04833,16.71884],[16.69972,26.73909,2700.0854,75.46795,120.39369,80.18399,50.68404,2630.22654,24.88119,50.31977,3094.36829,66.25998,241.55781,342.52739,94.44444,77.53485,22.95598,50.68005,45.31461,16.02587],[16.74972,27.17794,2700.57778,75.32412,120.39579,80.35899,49.7461,2629.92406,24.92463,49.54275,3097.10897,66.29907,241.8828,342.32999,94.57555,77.52354,22.33498,50.46706,44.40878,18.81744],[16.79972,27.20768,2701.06641,75.15926,120.44604,80.46283,49.59885,2630.36834,23.95097,49.35567,3097.45496,66.34602,241.54898,342.0172,94.42776,77.78719,22.53964,50.38582,45.51476,19.49802],[16.84972,27.10295,2700.7644,74.7552,120.37671,80.38601,50.3933,2629.90357,24.36438,50.96738,3096.70153,66.36403,239.51626,341.99481,94.46877,77.33182,22.26459,50.34468,44.94877,18.3522],[16.89972,27.08899,2698.85521,75.37627,120.3628,80.21165,48.999,2628.45118,23.90594,50.42628,3096.39502,66.34252,241.77743,342.00165,94.63654,77.36364,22.17262,50.30326,44.39496,14.83572],[16.94972,26.80768,2700.72091,75.12649,120.39364,80.23315,49.80534,2629.01121,24.53335,50.08622,3096.5651,66.30426,238.4512,342.31135,94.62406,77.1294,22.6501,50.08725,45.1819,17.9325],[16.99972,27.21574,2698.43137,74.24695,120.38041,79.98788,49.82164,2627.13255,25.28249,49.79693,3095.32272,66.21393,239.56346,341.91792,94.65019,76.95918,22.31558,50.01926,44.13083,19.2524],[17.04972,27.36684,2697.92592,75.66456,120.37414,79.98564,48.70162,2626.92069,27.69252,49.84427,3092.75899,66.13235,242.18031,342.33811,94.75598,77.31866,22.41418,49.81536,44.97894,18.75047],[17.09972,27.05076,2698.90861,75.01356,120.3469,80.12318,50.25474,2627.12528,26.3736,49.64293,3094.25341,66.10914,237.97631,342.06782,94.77213,77.49145,22.22207,49.7119,43.47922,18.50998],[17.14972,27.09973,2702.83245,75.00649,120.41023,80.44106,50.96309,2632.84538,26.46904,50.6303,3097.3609,66.13601,237.52086,342.30846,94.60291,77.63677,22.69986,49.51888,45.66679,18.41327],[17.19972,26.57641,2702.87815,74.25908,120.41305,80.50498,49.31844,2631.79635,25.62481,48.77945,3099.44917,66.17961,235.65668,341.97376,94.49298,77.53487,22.35489,49.45436,44.94904,20.24801],[17.24972,26.44263,2698.56185,75.43683,120.40452,80.30681,50.47425,2628.00909,23.16976,50.10606,3095.76736,66.21636,235.72656,341.86435,94.51935,77.25031,22.34968,49.1952,45.50575,18.23088],[17.29972,27.07681,2695.50754,75.25554,120.40242,80.22737,49.71497,2624.15661,24.16216,50.06534,3093.25239,66.17081,238.87394,341.33987,94.63569,77.29946,22.04708,49.25308,44.83335,19.81959],[17.34972,27.12871,2691.81165,75.15473,120.40839,80.02174,52.66237,2620.09359,24.86133,49.95993,3089.33136,66.14672,237.10195,341.28118,94.52562,76.77464,21.62989,49.23185,44.824,17.12677],[17.39972,26.51607,2690.56854,74.88297,120.42419,80.14064,51.3728,2619.55624,25.21081,48.91591,3087.22562,66.06743,237.64496,340.9715,94.6016,77.59949,21.99834,49.22997,44.78149,18.03509],[17.44972,27.3057,2691.04929,75.14123,120.40804,80.35454,50.12572,2619.44044,24.01575,50.54879,3090.08343,66.10236,237.1731,340.25313,94.5591,77.5679,21.91694,48.96298,44.93175,17.88947],[17.49972,26.7509,2691.71504,75.48838,120.40715,80.54154,49.87565,2620.16004,24.16395,50.82544,3090.27549,66.14312,235.18992,340.48034,94.50769,77.87789,21.8766,49.25992,44.78137,17.61698],[17.54972,26.8006,2690.99066,75.01182,120.39742,80.55611,49.13679,2620.01668,25.63602,47.67566,3089.25242,66.23049,233.73638,339.69236,94.58457,77.32526,21.5487,49.09838,45.13667,17.27402],[17.59972,27.012,2690.39535,74.73465,120.38678,80.45156,49.73971,2618.12509,25.89364,49.8942,3088.68747,66.2382,234.22825,339.76786,94.70708,77.44363,21.58487,49.27821,44.4518,16.01784],[17.64972,26.93664,2689.68108,74.77905,120.40951,80.42562,50.11607,2617.6019,23.86218,48.671,3088.52102,66.23632,237.44903,339.43698,94.71492,77.17156,21.48249,49.10262,44.67623,16.95844],[17.69972,27.20344,2689.22227,75.47147,120.38073,80.40967,53.14667,2617.49962,24.15186,51.18053,3089.63467,66.1745,235.84041,339.33546,94.64529,77.63879,21.21942,49.11716,44.46488,18.58514],[17.74972,26.66888,2690.01986,74.24223,120.39763,80.58569,49.5,2618.61636,26.13888,50.28508,3089.06146,66.2065,234.07106,339.29867,94.78908,77.49234,21.48046,49.03899,44.79859,19.07503],[17.79972,27.08185,2689.44893,73.87333,120.38909,80.44311,49.89741,2617.3839,24.99057,50.59689,3089.22348,66.17924,233.48061,338.86252,94.71923,76.90811,21.38241,48.33093,44.82835,22.09874],[17.84972,26.80603,2689.78421,74.77786,120.4041,80.37353,50.4261,2618.36602,25.13122,49.50452,3089.66003,66.08376,230.81724,339.10652,94.62415,77.51876,21.44547,48.25985,44.45527,19.89764],[17.89972,26.84374,2690.30005,74.96652,120.42675,80.44275,49.77769,2618.72033,25.23739,50.44871,3089.67516,66.07858,231.24066,338.87649,94.5607,77.76051,21.53522,48.04644,44.5328,19.56765],[17.94972,26.75994,2692.52461,74.94101,120.41031,80.64776,48.9355,2620.86179,26.12322,50.9542,3092.1376,66.0487,229.33952,339.02429,94.62314,77.7798,21.47658,47.84808,44.4733,18.34957],[17.99972,26.71459,2695.58527,74.63911,120.41866,80.83871,49.48895,2624.63428,24.96052,51.43373,3095.16887,66.0866,231.42533,338.89052,94.49749,77.79267,21.50239,47.5262,44.96536,19.71774],[18.04972,26.83744,2694.45444,74.55399,120.39941,80.67165,49.31718,2623.01031,26.23777,50.22647,3095.72499,66.11253,229.02842,339.14111,94.63873,77.24555,21.07617,47.76201,44.8428,19.98172],[18.09972,27.33559,2693.73082,74.48975,120.40911,80.47558,48.88308,2621.53794,24.25846,50.18114,3093.60722,66.05824,228.01047,338.9913,94.62402,77.3256,21.09077,47.32237,45.07499,17.53509],[18.14972,27.06238,2692.95196,75.14244,120.36971,80.35624,51.38557,2620.5311,25.88311,49.18176,3093.81543,65.9716,229.93334,339.02663,94.7339,77.29273,21.13916,47.18778,44.33099,16.83902],[18.19972,26.99989,2696.15928,73.69854,120.39262,80.41264,49.3359,2623.76835,25.10595,50.07701,3096.30465,65.91399,230.39515,338.85683,94.73803,77.73397,21.35154,46.91478,44.56031,20.14341],[18.24972,27.19241,2698.99744,75.38824,120.40056,80.61198,50.59348,2627.80858,23.24098,50.07137,3097.66626,65.89246,226.48672,339.09119,94.70506,77.63272,21.76783,46.9772,44.10339,17.09723],[18.29972,26.73707,2701.34742,75.37012,120.41734,80.61375,49.14447,2629.2781,26.88302,49.91413,3099.90437,65.9112,229.03969,339.77863,94.66486,77.69933,21.95695,47.23434,45.1113,18.55189],[18.34972,27.05852,2700.33373,74.7308,120.41981,80.51015,48.79717,2628.99079,23.94208,51.14493,3100.48945,65.90858,225.33036,339.6761,94.59001,77.14762,21.79729,47.27996,44.84401,18.70253],[18.39972,27.23736,2696.11809,75.17229,120.39862,80.12275,48.66627,2624.06217,24.51212,49.13689,3098.60325,65.82819,227.42449,339.16739,94.61453,77.18547,21.05005,47.18972,44.53872,16.93451],[18.44972,27.24611,2697.14394,74.59256,120.40497,80.15138,47.31047,2625.7872,25.77608,50.64781,3098.85342,65.74135,229.5098,339.40795,94.57091,77.28814,21.2748,47.3249,44.82124,16.02928],[18.49972,26.74606,2699.36742,74.70169,120.37504,80.14558,51.13952,2626.62794,26.75677,49.52236,3100.66689,65.71135,230.68924,339.31874,94.60394,77.03074,21.24947,47.14974,44.38973,16.36156],[18.54972,26.8847,2702.94539,74.69978,120.4339,80.21059,49.02584,2630.73538,26.55492,50.44535,3102.07769,65.64135,227.06532,340.26224,94.57812,77.51648,21.67405,46.96695,45.23422,18.62356],[18.59972,27.10227,2705.58854,74.94791,120.41287,80.29046,50.05963,2633.84964,24.93759,48.73101,3104.11162,65.63718,228.40089,341.29029,94.41823,77.77021,21.97239,46.57703,44.71634,19.30216],[18.64972,26.77204,2707.49544,74.65023,120.38828,80.34864,48.77776,2636.23329,24.71216,49.34562,3104.48876,65.65778,226.01794,341.2333,94.52711,77.70838,22.23264,46.71746,45.43752,18.85769],[18.69972,26.99906,2708.74475,74.97224,120.42123,80.30736,51.12187,2638.30217,25.12309,51.10664,3105.04982,65.67857,227.1231,341.72079,94.47641,77.28208,22.32304,46.58051,45.04932,17.03776],[18.74972,26.67252,2710.07385,74.72149,120.39968,80.27095,50.81222,2638.06366,25.94128,48.76522,3108.60002,65.67149,226.71588,341.65203,94.49505,77.58046,22.05346,46.38932,45.31531,17.47087],[18.79972,26.57395,2711.7171,74.9037,120.40287,80.24925,50.85981,2640.70898,25.32101,51.38859,3109.60941,65.64779,227.26792,342.00198,94.54706,77.75441,22.22338,46.41392,44.84284,17.84861],[18.84972,27.06984,2712.90995,74.82534,120.37782,80.33009,50.69042,2642.10106,25.32962,51.98266,3111.29452,65.64146,224.07757,342.58196,94.41418,77.59506,22.43282,46.33679,45.27516,17.39345],[18.89972,26.83697,2714.14759,74.17151,120.38871,80.16895,51.98526,2643.3543,24.08033,49.04701,3110.04883,65.62924,226.83655,343.05965,94.54404,77.46888,22.79846,46.34516,44.56171,17.93733],[18.94972,27.05679,2710.79138,74.9611,120.40724,79.82698,48.85251,2640.03519,25.28039,50.07434,3108.14896,65.53567,225.07728,342.78864,94.39218,76.82988,22.50603,46.19368,45.63564,17.11821],[18.99972,26.80435,2710.61334,74.05442,120.3946,79.66932,49.4853,2639.85799,24.31991,49.92022,3106.44787,65.42638,226.92439,343.25802,94.44404,77.17914,22.67147,45.8316,44.99815,19.55373],[19.04972,26.84039,2712.04657,75.85297,120.40261,79.8145,49.25925,2640.59436,24.64347,50.52113,3107.61852,65.34777,223.74514,343.3177,94.48308,77.22477,22.90954,45.71784,45.21054,16.21135],[19.09972,26.8207,2712.79288,75.9791,120.40057,79.92539,50.45167,2642.23935,24.0336,49.50783,3108.94161,65.33801,223.61689,343.06658,94.39735,77.21651,22.74612,45.32491,45.62985,16.53622],[19.14972,26.79649,2713.31436,74.60652,120.39781,80.13866,49.40823,2642.77428,24.59162,50.06272,3108.71515,65.34962,222.10146,342.90511,94.43604,77.67255,22.68586,45.20093,45.20394,16.98856],[19.19972,26.91732,2711.07111,75.06235,120.42605,80.10857,49.39257,2639.85381,24.48433,50.07318,3107.38486,65.38728,221.73399,342.91103,94.39421,77.48562,22.61684,45.05107,45.59086,18.93635],[19.24972,26.62847,2709.9863,75.30224,120.38883,79.95759,50.72885,2638.6301,26.24323,49.79029,3105.23061,65.38259,218.45757,342.962,94.46864,76.91695,22.39688,44.8755,44.73724,20.40886],[19.29972,27.10533,2708.42499,75.93479,120.37055,79.77754,47.08181,2637.18408,25.73763,49.43163,3104.7939,65.3025,223.07361,342.96684,94.62311,77.16658,22.26886,44.9811,44.23822,18.16057],[19.34972,26.98414,2710.11485,75.02939,120.389,79.93463,48.64585,2639.81457,24.40357,49.89725,3105.26708,65.26106,221.57493,343.16082,94.59306,77.245,22.82623,45.0865,44.29174,19.96564],[19.39972,27.28649,2708.85265,75.37745,120.3886,79.76432,49.21266,2637.01673,25.60163,49.36606,3104.84146,65.24463,220.57718,342.68613,94.65652,77.18863,22.43374,45.04967,45.27236,16.65439],[19.44972,26.89689,2710.34055,75.22703,120.39584,79.90861,50.84027,2639.30407,24.45406,48.68464,3106.75193,65.22265,224.32025,342.28927,94.49882,77.43862,22.35391,45.20445,44.98961,17.92655],[19.49972,26.99911,2711.33747,75.15412,120.4071,80.01583,49.53447,2640.52891,23.14205,50.96617,3107.15992,65.2675,220.39067,342.36993,94.55816,77.55029,22.69608,45.13824,44.84981,17.10902],[19.54972,26.66808,2711.93143,74.58391,120.41095,80.10208,49.97102,2641.01283,25.69896,50.43588,3108.44938,65.33492,221.81947,342.34563,94.45024,77.27517,22.74082,45.10119,45.28967,18.8586],[19.59972,26.63532,2711.86096,75.1186,120.38447,80.08347,51.78277,2640.60707,27.30674,50.69473,3107.78335,65.34419,219.60986,342.21487,94.6085,77.17933,22.41265,45.22287,44.72776,17.08188],[19.64972,27.04436,2711.4876,74.9539,120.38482,80.10696,49.41147,2641.15092,23.88248,50.32927,3106.98649,65.35911,224.32528,342.58489,94.54408,77.37881,23.13978,45.22077,44.60903,17.59192],[19.69972,26.71248,2710.69856,75.74238,120.41067,79.99075,49.02534,2640.01745,28.21127,48.87111,3107.24392,65.3936,220.80294,342.36538,94.53293,76.99756,22.54668,45.22604,45.78032,22.92497],[19.74972,27.07463,2710.02525,75.47065,120.37209,79.88143,50.50082,2639.6697,23.78326,50.6503,3106.02248,65.33668,220.59103,342.0178,94.511,77.21904,22.46491,45.22857,44.32651,16.45198],[19.79972,27.189,2710.65394,75.38202,120.39107,80.04395,49.35004,2639.7671,23.81087,50.12655,3107.49708,65.33152,219.88434,341.90169,94.62549,77.0939,22.35767,44.82356,44.70315,16.55998],[19.84972,27.01847,2707.86647,74.71963,120.39492,79.84171,48.72488,2636.48992,26.79131,49.77387,3105.72274,65.28745,219.49764,341.59789,94.46783,77.36181,22.26037,44.73611,45.36219,20.02272],[19.89972,27.09448,2709.2576,75.67063,120.38758,80.05276,49.96605,2637.70617,26.40901,48.47931,3106.01,65.30371,221.69677,341.35919,94.59901,77.52819,22.31411,44.71598,45.01663,17.63149],[19.94972,26.96203,2711.22116,75.48195,120.40551,80.26676,47.82927,2640.62305,25.90594,49.19527,3108.09907,65.31963,216.97674,341.5729,94.46388,77.49334,22.4622,44.66106,45.51198,18.35596],[19.99972,26.93007,2713.10881,75.01521,120.38811,80.33663,49.21202,2641.77853,24.4998,49.95043,3109.91479,65.38893,217.51004,341.15807,94.71933,77.32504,22.32538,44.3966,43.99873,19.26744],[20.04972,26.96755,2711.38564,75.74998,120.40479,80.03724,49.80066,2639.99869,23.37582,50.22477,3109.31776,65.37321,219.25357,340.92651,94.66312,77.26944,22.27667,44.33459,44.77273,17.9642],[20.09972,26.81365,2710.15945,75.79092,120.40918,79.8879,48.36771,2638.87606,25.33445,50.62067,3108.43679,65.29594,217.66512,340.94279,94.70784,77.12658,22.34555,44.26419,44.6688,19.59567],[20.14972,26.52065,2709.82104,75.4379,120.42036,79.84039,49.52737,2638.18343,23.50438,48.83066,3106.56827,65.24252,216.73047,341.63217,94.62908,76.84684,22.22843,44.15321,45.10014,18.77152],[20.19972,27.33608,2705.89986,74.55478,120.35955,79.48902,51.4044,2633.98347,25.00348,49.00281,3103.93658,65.13708,217.94672,341.52493,94.63799,76.54185,22.12413,43.88465,44.87927,18.82348],[20.24972,26.92406,2708.10744,76.04583,120.40174,79.69375,49.52015,2636.73427,25.92139,49.83871,3101.11062,65.04792,219.3143,341.80502,94.73814,77.33941,22.72988,43.99434,44.43216,15.82596],[20.29972,26.79178,2710.46663,75.10874,120.37829,80.15472,50.27339,2639.41944,25.2153,51.24468,3106.4233,65.08449,214.65407,341.61107,94.72533,77.50081,22.59747,43.6772,44.57236,18.32524],[20.34972,26.53022,2711.36414,74.93782,120.40567,80.22872,49.04694,2640.03688,26.88484,49.48243,3107.66315,65.13672,216.37035,341.31402,94.58678,77.51309,22.49775,43.57607,45.06621,17.83638],[20.39972,26.78933,2711.43108,75.26237,120.38459,80.32097,50.71656,2639.36328,24.78124,49.06643,3107.17153,65.22863,213.84882,341.22636,94.66138,77.46274,22.40775,43.56184,44.22615,17.38164],[20.44972,27.08268,2708.53407,75.45231,120.38729,80.20734,50.05914,2637.27344,24.71074,49.62255,3105.89702,65.25444,212.47513,341.08046,94.78204,76.91357,22.20094,43.32578,44.65795,19.68175],[20.49972,26.8811,2706.02126,76.2688,120.36105,79.96695,49.54556,2634.74802,24.41445,49.1975,3104.23986,65.20219,215.86143,340.74371,94.84551,77.06126,21.96934,43.25325,44.05919,18.88072],[20.54972,26.97861,2704.48258,74.44969,120.38626,79.85737,49.48497,2632.23606,25.62028,50.60421,3103.8707,65.12186,215.62724,340.2933,94.80262,76.8382,21.79815,43.56008,44.30235,17.12114],[20.59972,27.05566,2706.20107,75.0311,120.39596,79.92808,50.4463,2633.89971,24.97952,49.66655,3102.42468,65.08948,215.4742,340.44792,94.71593,77.18142,22.17357,43.24779,44.60385,17.46653],[20.64972,26.97131,2705.32312,75.49906,120.38225,79.84735,49.65603,2633.39575,25.52616,49.63158,3103.28291,65.03611,216.71952,340.50361,94.81486,76.91353,22.14282,43.55865,44.1452,19.43321],[20.69972,27.10813,2705.76669,76.02997,120.38361,79.86244,49.90539,2633.48605,24.94697,52.00712,3101.1949,65.01988,214.98227,340.66743,94.83917,77.0405,22.29148,43.30228,43.80437,19.57009],[20.74972,26.57035,2708.791,74.6776,120.43154,80.16327,50.05684,2638.89948,23.40027,49.86699,3105.30175,65.03626,215.23967,340.40422,94.6554,77.56678,22.61099,43.46683,44.59152,18.24092],[20.79972,26.9288,2709.97405,74.19447,120.39111,80.26933,51.51191,2638.79034,25.60659,48.64254,3109.07549,65.12684,214.21053,340.18433,94.6175,77.75205,21.90346,43.8157,44.04992,18.44233],[20.84972,26.90586,2709.67234,74.89248,120.44702,80.19032,49.04431,2638.13902,22.45869,49.4285,3107.18081,65.1422,215.95687,340.3924,94.66609,77.20075,22.06658,43.52742,45.32826,20.3867],[20.89972,26.90704,2707.28767,75.03166,120.37796,80.03974,47.98994,2637.01273,24.85934,51.37895,3106.14192,65.16601,216.39024,340.68203,94.59618,77.18111,22.31202,43.49867,43.86988,14.83507],[20.94972,27.19281,2709.25846,74.84604,120.4151,80.13115,50.79065,2637.11831,23.78405,48.02262,3108.49575,65.14227,216.21826,340.45793,94.7501,77.40131,21.93161,43.71413,44.957,19.11225],[20.99972,26.81765,2709.82307,74.59939,120.40172,79.98114,51.11255,2637.74317,25.54345,50.91692,3106.78487,65.12815,215.05698,340.90133,94.66618,77.21691,22.02571,43.59813,44.81766,18.36439],[21.04972,26.79754,2709.91996,74.98868,120.40526,80.00768,50.00248,2637.98767,25.07696,49.65827,3108.81269,65.11868,215.76482,340.93133,94.59812,77.56838,21.81012,43.9414,44.61873,17.54654],[21.09972,27.00126,2710.83892,74.53388,120.4175,80.10599,49.20535,2639.21301,24.05595,49.97641,3106.67873,65.14351,216.78295,340.98224,94.5169,77.20997,22.39016,44.1431,45.6178,18.84525],[21.14972,26.79828,2706.28512,74.76244,120.38488,79.9773,50.42026,2635.66999,25.5847,50.07524,3104.13126,65.15797,216.61461,340.81598,94.57837,76.95394,22.22798,44.12855,44.33942,18.712],[21.19972,26.99342,2705.0558,74.21067,120.40757,79.96719,49.47706,2633.4761,25.31271,50.19488,3103.3671,65.14667,218.92573,340.48502,94.69967,77.31306,22.11304,44.41212,44.17621,18.97923],[21.24972,26.85082,2705.58314,75.08369,120.39824,80.07458,50.37758,2633.89442,26.09719,51.56234,3102.51584,65.15966,217.27852,340.90941,94.65902,77.17635,21.96463,44.47273,45.55252,18.70212],[21.29972,26.78696,2705.07526,74.42547,120.35483,79.97807,50.20707,2633.89122,24.87312,51.03627,3103.42998,65.19677,219.2269,340.21828,94.8495,76.98067,22.0369,44.87056,43.6362,17.53012],[21.34972,27.25831,2707.22581,74.82004,120.39425,80.03969,49.46502,2634.91662,25.66556,50.49165,3105.08212,65.20303,220.59927,340.19544,94.70967,77.30601,21.85576,45.3322,44.6853,19.7635],[21.39972,26.86718,2708.8388,76.46685,120.39261,80.07027,50.69418,2637.40741,24.80676,49.57227,3106.21063,65.27647,222.80673,340.85063,94.67011,77.52813,22.3058,45.50427,44.26693,18.71407],[21.44972,27.16989,2709.39759,75.02018,120.40308,80.1056,50.24328,2637.5285,25.58949,50.88542,3106.73668,65.34405,223.70737,340.86166,94.73213,77.19457,22.2813,46.00187,45.33667,18.62414],[21.49972,26.69556,2708.07705,74.79449,120.37831,79.96746,49.14039,2636.58814,24.21233,49.57393,3105.10136,65.37373,225.6281,341.05797,94.68494,77.03512,22.22532,46.33161,44.40733,17.95361],[21.54972,27.07525,2707.31773,75.55496,120.42411,79.82292,49.83191,2635.97811,24.7831,49.65749,3105.90888,65.38599,226.64072,341.25268,94.61924,77.0049,21.96977,46.10411,45.20635,18.37517],[21.59972,26.7803,2709.36365,74.79792,120.4192,80.01821,50.84328,2638.56875,25.8314,50.21069,3107.0711,65.38759,227.04427,341.10932,94.38953,77.6743,22.29976,46.13162,45.34109,15.75277],[21.64972,26.50397,2710.77558,75.01229,120.43892,80.27594,50.26848,2639.30923,25.39674,50.18636,3107.19278,65.47351,225.51666,341.22428,94.40227,77.37187,22.43741,46.46175,45.74346,20.83231],[21.69972,27.20983,2707.14858,75.76746,120.4125,80.08471,50.48903,2635.09355,25.19937,50.69506,3105.67928,65.53562,228.33848,341.56332,94.36437,77.31495,21.93378,46.75014,45.16401,18.35569],[21.74972,26.77043,2707.27682,74.6891,120.42243,80.03713,50.11498,2636.16318,25.65752,49.95199,3105.08797,65.55931,228.9434,341.62956,94.47831,77.41749,22.08505,46.80416,45.427,17.55683],[21.79972,27.13258,2706.98363,74.45675,120.41742,80.17409,50.35451,2635.75996,25.48388,48.60965,3105.74867,65.5967,228.29106,341.39551,94.36962,77.73051,22.02817,46.78714,45.09604,18.28656],[21.84972,26.68665,2705.82601,74.35045,120.38307,80.09874,51.2376,2634.51306,23.41673,50.37254,3103.87239,65.67149,228.2364,341.77294,94.45424,77.0054,22.10753,47.03559,44.98492,17.91824],[21.89972,26.99194,2705.59146,74.84629,120.38502,79.92126,49.77668,2635.08108,26.69704,51.86395,3101.48505,65.62191,227.39398,342.3188,94.61119,77.02141,22.33362,46.99055,45.23513,18.66764],[21.94972,26.89225,2706.47609,75.32617,120.3743,80.00129,51.48002,2636.30326,24.74405,51.25913,3102.79272,65.59671,228.14972,342.062,94.63249,77.29268,22.6058,46.98022,44.71895,17.26766],[21.99972,26.36915,2709.88469,75.18949,120.38593,80.11006,50.14307,2638.54719,24.25537,48.29251,3103.69007,65.61001,229.06217,342.58638,94.57066,77.51258,22.97176,47.17407,44.63031,16.43668],[22.04972,27.01138,2710.01038,74.71516,120.40717,80.11902,49.44955,2639.50195,26.31842,50.21865,3104.76109,65.65989,229.16838,342.82641,94.72577,77.05764,22.79031,47.45024,44.84872,19.14396],[22.09972,26.77105,2708.66624,74.33722,120.40337,79.91093,48.13849,2637.46545,22.33493,50.68697,3103.43389,65.63282,231.33314,342.94374,94.69258,77.35488,22.81956,47.57305,44.54825,17.14983],[22.14972,26.88298,2708.46489,74.85647,120.36363,79.92991,48.8461,2636.89311,24.20936,49.58545,3104.36133,65.65726,230.16837,342.71945,94.64351,77.11963,22.42216,47.63107,44.44884,19.13614],[22.19972,27.05635,2706.06965,75.26558,120.39506,79.71447,49.61258,2635.39063,24.65216,49.11675,3101.59336,65.62177,231.60127,342.8228,94.6296,76.99324,22.78071,47.64498,45.215,17.96697],[22.24972,26.83055,2706.75661,75.07234,120.38204,79.70495,50.13049,2634.71397,24.91934,51.25169,3102.25041,65.59062,232.25485,342.44911,94.60052,77.04719,22.26706,47.78414,44.38561,17.49924],[22.29972,26.98512,2708.81271,74.28227,120.41565,79.81002,50.0824,2637.87389,23.41853,50.854,3103.34829,65.59478,232.4666,342.78851,94.58726,77.49922,22.48588,47.98149,44.60738,14.83343],[22.34972,26.66809,2710.46465,74.59667,120.40626,80.04404,50.35102,2639.00562,25.15896,50.03117,3104.82761,65.64698,233.25085,342.79858,94.47136,77.49137,22.84699,47.7113,45.19054,16.28514],[22.39972,26.87469,2709.99891,75.29477,120.41853,80.24701,48.35052,2639.62489,26.66364,50.25485,3105.71985,65.72783,232.70287,342.6406,94.41048,77.41316,22.72711,47.84287,45.50352,19.3078],[22.44972,26.73474,2708.07206,75.63251,120.39793,80.13542,49.5083,2636.22726,25.07166,50.21649,3105.65313,65.82018,231.74653,342.31838,94.53752,77.39499,22.28974,47.90357,45.08264,19.88844],[22.49972,26.74347,2708.46186,73.62597,120.41176,80.08709,49.67859,2637.59075,24.52598,49.58639,3104.69973,65.84218,230.13792,342.65784,94.5659,77.17747,22.57331,48.15317,45.51213,19.35132],[22.54972,26.9965,2706.87754,75.11538,120.38811,79.84943,50.78437,2635.37523,24.89266,49.61851,3101.9486,65.78895,233.26768,342.72492,94.63898,77.15954,22.29057,47.88862,44.11303,18.81025],[22.59972,26.59466,2708.7364,74.67606,120.37276,79.94957,47.51137,2637.64412,24.13047,49.67851,3103.58043,65.73363,232.82522,343.10846,94.70241,77.54149,22.4073,48.02588,44.72402,17.02068],[22.64972,26.83753,2711.4073,75.16105,120.43238,80.22084,49.50154,2641.29731,25.18163,50.29554,3106.96495,65.76428,228.78761,342.66984,94.61372,77.56161,22.87482,47.84522,45.94124,19.33579],[22.69972,26.82656,2710.81237,74.64609,120.39189,80.12972,48.17167,2640.29057,24.40714,49.07946,3106.51953,65.82161,232.27133,342.6988,94.4789,77.30635,22.40875,47.86721,44.44397,18.17859],[22.74972,26.81197,2710.8787,74.38316,120.41554,80.06732,48.88402,2639.60228,26.70327,48.4173,3108.05406,65.79447,232.98564,342.69945,94.54656,77.2004,22.29321,47.73362,45.09764,16.69651],[22.79972,26.86243,2709.13725,74.34263,120.40006,79.79756,50.05137,2637.77755,27.65529,50.95331,3105.36705,65.76291,234.8195,342.93623,94.44197,76.94398,22.4507,48.04772,44.5584,17.93127],[22.84972,27.32388,2707.36218,74.8109,120.40235,79.74454,49.1602,2635.3106,24.74069,50.5155,3103.19257,65.67146,233.07859,342.76499,94.57993,77.06,22.48571,47.84855,45.27203,17.01979],[22.89972,27.18344,2707.66935,74.70291,120.41525,80.04024,50.81877,2637.02333,24.73261,48.62749,3102.90997,65.66678,231.89918,342.86518,94.5376,77.58118,22.69877,48.00526,45.66267,16.54646],[22.94972,26.99625,2705.99972,74.23714,120.40383,80.15997,50.29076,2634.73841,25.69016,51.24173,3102.98671,65.76299,232.38806,341.82993,94.44615,77.27658,22.29352,48.19169,45.27115,19.91157],[22.99972,26.97154,2705.11948,75.38992,120.41822,80.13515,49.57201,2634.15744,25.59936,52.14901,3102.37374,65.84407,233.62916,341.49708,94.60424,77.267,22.25101,48.04103,45.26912,19.1587],[23.04972,27.02054,2702.93062,75.45914,120.38053,80.04739,49.614,2632.32728,27.33108,50.1401,3100.55501,65.81973,233.79168,341.08109,94.64965,77.2702,21.95769,48.50504,44.86466,17.25565],[23.09972,26.96667,2705.36297,74.79095,120.3758,80.35372,51.07567,2634.68977,24.38518,50.39488,3101.18111,65.87777,233.59373,341.26963,94.60366,77.34866,22.29642,48.38896,45.238,20.21196],[23.14972,26.69794,2701.33199,74.95204,120.38033,80.02687,50.17052,2630.43012,24.05464,51.31203,3099.00292,65.90549,234.21931,340.99228,94.73158,76.91813,22.08199,48.2338,44.9358,21.07495],[23.19972,26.85817,2699.44468,75.03028,120.35979,79.73875,49.78123,2627.15064,26.76625,50.24055,3096.94607,65.81695,234.54976,340.70662,94.79401,76.68932,21.97626,48.48572,44.30566,16.06042],[23.24972,26.89943,2700.62645,74.80694,120.39635,79.82666,50.63506,2629.31994,25.7022,50.34027,3096.64686,65.74236,234.63544,340.75048,94.85523,77.15622,21.90803,48.35228,44.48401,18.38091],[23.29972,27.08951,2703.02233,75.05149,120.38218,80.13903,49.05069,2631.19778,24.29335,50.50854,3100.24954,65.76729,233.30653,340.42898,94.6994,77.64991,21.99602,48.53304,44.16793,18.89235],[23.34972,27.03758,2704.26917,75.11372,120.4037,80.3226,49.9556,2632.92557,23.97777,50.01429,3104.62744,65.84328,235.0322,340.51609,94.58279,77.73945,21.76887,48.48437,44.51016,19.2464],[23.39972,27.15767,2702.69233,75.89569,120.41374,80.25444,49.55342,2631.02964,24.07077,48.35352,3103.00667,65.91697,233.96241,339.75564,94.53531,77.35376,21.47712,48.26096,45.62513,16.62892],[23.44972,26.61934,2700.41395,74.2058,120.39287,80.19127,52.3859,2628.83825,26.31556,51.19683,3099.89374,65.908,235.72179,340.15729,94.56249,77.15982,21.53011,48.45992,44.75535,18.34463],[23.49972,26.99834,2698.58309,75.33459,120.41128,80.20194,49.65403,2627.2668,26.79391,49.58916,3098.11523,65.92574,231.46079,339.18704,94.53326,77.30282,21.5219,48.49167,44.72742,18.06835],[23.54972,27.09117,2700.28168,74.82675,120.38239,80.38432,49.1058,2628.71093,25.27073,48.87131,3099.14314,65.9502,235.15094,339.46179,94.62272,77.44725,21.48838,48.57967,44.92222,17.70631],[23.59972,26.92823,2700.03954,74.78361,120.3946,80.48519,48.34207,2627.64153,25.93768,50.05939,3099.82599,66.03357,233.70145,339.22376,94.58611,77.5441,21.62137,48.52577,44.58969,18.09393],[23.64972,27.11592,2701.47809,75.57299,120.42767,80.63626,49.60036,2630.87582,22.97684,51.91455,3102.32748,66.08501,235.55837,339.70082,94.6048,77.55229,21.70303,48.62555,44.76975,16.10268],[23.69972,26.99665,2698.83693,74.50966,120.37758,80.34466,51.67441,2626.66932,26.93094,48.76496,3099.11797,66.13068,234.67942,339.25872,94.49677,76.78294,21.39483,48.7817,44.43688,20.55292],[23.74972,26.95742,2695.71578,75.32713,120.39396,79.90298,49.66834,2623.77392,24.64965,49.609,3095.59861,66.02238,234.54506,339.57771,94.79725,76.52589,21.75871,48.82954,44.43531,17.72664],[23.79972,26.86634,2696.58084,75.11492,120.40716,79.88228,50.90637,2625.11091,26.89937,49.65251,3095.40388,65.91171,235.64388,339.33857,94.7313,77.22924,22.08647,48.50985,45.06736,16.53516],[23.84972,26.87917,2698.49972,74.95572,120.37312,80.11198,49.71678,2626.55803,24.23057,49.95412,3097.74144,65.88061,234.74514,339.49213,94.72144,77.25105,21.57646,48.74021,44.59795,19.94123],[23.89972,26.5153,2699.11055,75.0551,120.40607,80.2131,49.10883,2627.97463,25.16876,49.75121,3098.64014,65.885,234.85578,339.29051,94.79971,77.47969,21.79906,48.73639,44.49431,17.35322],[23.94972,26.87289,2700.61144,73.84332,120.41287,80.27573,51.4092,2628.17981,24.87248,49.3686,3100.2751,65.92375,235.25523,339.40176,94.62933,77.28418,21.65171,48.63758,44.98483,16.62737],[23.99972,27.11793,2702.87737,74.84422,120.42101,80.44488,49.74638,2631.38196,25.54581,49.50732,3101.97793,65.94301,235.34531,339.8463,94.60027,77.78488,21.73449,48.7581,45.85926,18.89238]]},channels:{"5":{index:1,unit:"kscmh"},"7":{index:2,unit:"kPa gauge"},"8":{index:3,unit:"%"},"9":{index:4,unit:"\xB0C"},"11":{index:5,unit:"\xB0C"},"12":{index:6,unit:"%"},"13":{index:7,unit:"kPa gauge"},"14":{index:8,unit:"m\xB3/h"},"15":{index:9,unit:"%"},"16":{index:10,unit:"kPa gauge"},"18":{index:11,unit:"\xB0C"},"19":{index:12,unit:"kg/hr"},"20":{index:13,unit:"kW"},"21":{index:14,unit:"\xB0C"},"22":{index:15,unit:"\xB0C"},"-5":{index:16,unit:"%"},"-9":{index:17,unit:"%"},"-10":{index:18,unit:"%"},"-11":{index:19,unit:"%"}},onset:8};var x7="https://github.com/yuvipaloozie/TEP-twin/blob/main/",ze=[{tag:"R-101",name:"Reactor",sheet:"002",x:-11.5,z:.4,y:6.4,fields:[[9,"Reactor temperature"],[7,"Reactor pressure"],[8,"Reactor level"]]},{tag:"E-101",name:"Condenser",sheet:"003",x:-5.5,z:-.3,y:3.5,fields:[[22,"Cooling-water outlet"],[-11,"Cooling-valve command"]]},{tag:"V-101",name:"Vapor / liquid separator",sheet:"003",x:.4,z:.4,y:5.7,fields:[[11,"Separator temperature"],[13,"Separator pressure"],[12,"Separator level"],[14,"Liquid underflow"]]},{tag:"C-101",name:"Recycle compressor",sheet:"004",x:2.6,z:-5.6,y:2.8,fields:[[5,"Recycle flow"],[20,"Compressor work"],[-5,"Recirculation valve command"]]},{tag:"T-101",name:"Stripper",sheet:"005",x:9.7,z:.8,y:8.4,fields:[[18,"Stripper temperature"],[16,"Stripper pressure"],[15,"Stripper level"]]},{tag:"E-102",name:"Reboiler",sheet:"005",x:11.2,z:5.9,y:3,fields:[[19,"Steam flow"],[-9,"Steam valve command"]]},{tag:"TCV-102",name:"Reactor cooling-water valve",sheet:"001",x:-8.2,z:5.65,y:2.8,fields:[[-10,"Valve command"],[21,"Cooling-water outlet"]]}],se=i=>document.getElementById(i),bn=se("canvas"),Vo=se("hover-faceplate"),Ho=se("time"),v0=se("run"),Hn="normal",Fs=0,Os=ze[0],Go=null,_2=[0,0],y7={site:{eye:[14,19,28],target:[0,1.1,0],zoom:.94},cooling:{eye:[.7,15,26],target:[-9,1.8,3],zoom:1.65},top:{eye:[0,29,.12],target:[0,1,0],zoom:.94}};function v7(i){return Number(i).toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:2})}function x2(i,t){let e=nn.runs[Hn][Fs];i.replaceChildren();for(let[n,s]of t.fields){let r=nn.channels[n],o=document.createElement("dt");o.textContent=s;let a=document.createElement("dd"),l=document.createElement("strong");l.textContent=v7(e[r.index]);let c=document.createElement("span");c.textContent=r.unit,a.append(l,c),i.append(o,a)}}function M7(i){let t=se("trend"),e=t.getContext("2d"),[n,s]=i.fields[0],r=nn.channels[n],o=nn.runs[Hn].map(E=>E[r.index]),a=Object.values(nn.runs).flatMap(E=>E.map(M=>M[r.index])),l=[Math.min(...a),Math.max(...a)],c=Math.max((l[1]-l[0])*.14,Math.abs((l[0]+l[1])/2)*.005,.03),h=l[0]-c,d=l[1]+c;se("trend-name").textContent=s+" \xB7 24 h",t.setAttribute("aria-label",s+" trend in "+r.unit+" over the recorded run");let f=t.width,p=t.height,_=2,x=f-4,m=p-18,u=E=>_+(x-_)*E/(o.length-1),R=E=>7+(m-7)*(d-E)/(d-h);e.clearRect(0,0,f,p),e.strokeStyle="#c6d0d7",e.lineWidth=1;for(let E of[7,(7+m)/2,m])e.beginPath(),e.moveTo(_,E),e.lineTo(x,E),e.stroke();if(Hn==="reactor-cooling-disturbance"){let E=nn.runs[Hn].findIndex(w=>w[0]>=nn.onset),M=u(E);e.strokeStyle="#a56938",e.setLineDash([4,3]),e.beginPath(),e.moveTo(M,7),e.lineTo(M,m),e.stroke(),e.setLineDash([])}e.strokeStyle="#2d6287",e.lineWidth=1.6,e.beginPath(),o.forEach((E,M)=>{let w=u(M),T=R(E);M===0?e.moveTo(w,T):e.lineTo(w,T)}),e.stroke(),e.fillStyle="#214d6b",e.beginPath(),e.arc(u(Fs),R(o[Fs]),3,0,Math.PI*2),e.fill(),e.font="11px Segoe UI",e.fillStyle="#536474",e.textAlign="left",e.fillText("0 h",_,p-2),e.textAlign="right",e.fillText("24 h",x,p-2)}function Xi(i){Os=i,se("detail-tag").textContent=i.tag,se("detail-name").textContent=i.name,se("detail-drawing").href=x7+"drawings/TEP-PID-"+i.sheet+".pdf";for(let t of ze){for(let e of[t.nav,t.marker])e?.setAttribute("aria-pressed",String(t===i));t.selection?.forEach(e=>{e.material.emissive.setHex(t===i?1460582:0),e.material.emissiveIntensity=t===i?.38:0})}y2()}function y2(){let i=nn.runs[Hn][Fs][0];se("clock").textContent="h "+i.toFixed(2),Ho.setAttribute("aria-valuetext",i.toFixed(2)+" hours");let t=Hn==="reactor-cooling-disturbance",e=t&&i>=nn.onset;se("event").textContent=e?"IDV(4) active":t?"IDV(4) scheduled at h 8":"Normal operation",se("event").classList.toggle("active",e),x2(se("detail-readings"),Os),M7(Os),Go&&x2(se("hover-readings"),Go)}function S7(){let i=bn.clientWidth,t=bn.clientHeight,e=Math.max(8,Math.min(_2[0]+14,i-Vo.offsetWidth-8)),n=Math.max(8,Math.min(_2[1]+13,t-Vo.offsetHeight-8));Vo.style.transform="translate("+e+"px,"+n+"px)"}function Ns(i,t){_2=t;let e=i!==Go;Go=i,Vo.hidden=!i,i&&(e&&(se("hover-tag").textContent=i.tag,se("hover-name").textContent=i.name,x2(se("hover-readings"),i)),S7())}function M0(i,t){let e=document.createElement("button");if(e.type="button",e.className=t?"tag":"equipment",t)e.textContent=i.tag,e.setAttribute("aria-label",i.tag+" "+i.name),e.addEventListener("pointerenter",n=>{let s=bn.getBoundingClientRect();Ns(i,[n.clientX-s.left,n.clientY-s.top])}),e.addEventListener("pointerleave",()=>Ns(null,[0,0]));else{let n=document.createElement("span");n.textContent=i.tag,e.append(n,i.name)}return e.addEventListener("click",()=>Xi(i)),e}for(let i of ze)i.nav=M0(i,!1),se("equipment").append(i.nav);Ho.max=nn.runs[Hn].length-1;Ho.addEventListener("input",()=>{Fs=Number(Ho.value),y2()});v0.addEventListener("change",()=>{Hn=v0.value,y2()});Xi(Os);try{let P=function(K,y,g,L,O=i){let V=E(y).sub(E(K)),B=E(K).lerp(E(y),.5),st=M(new ei(g,g,V.length(),12),L,B.toArray(),O);return st.quaternion.setFromUnitVectors(new D(0,1,0),V.normalize()),st},I=function(K,y,g=.095){for(let j=1;j<K.length;j++)if(K[j].filter((pt,Q)=>Math.abs(pt-K[j-1][Q])>1e-6).length!==1)throw new Error("Non-orthogonal pipe at "+K[j].join(", "));let L=new gs,O=K.map(E),V=O[0];for(let j=1;j<O.length-1;j++){let dt=O[j],pt=V.clone().sub(dt),Q=O[j+1].clone().sub(dt);if(Math.abs(pt.clone().normalize().dot(Q.clone().normalize()))>.99)continue;let rt=Math.min(g*2.35,pt.length()*.32,Q.length()*.32),Ct=dt.clone().add(pt.setLength(rt)),Mt=dt.clone().add(Q.setLength(rt));L.add(new ni(V,Ct)),L.add(new ii(Ct,dt,Mt)),V=Mt}L.add(new ni(V,O.at(-1)));let B=Math.min(200,Math.max(16,Math.ceil(L.getLength()*6))),st=M(new xs(L,B,g,12,!1),y,[0,0,0]);y===_&&R.push(st)},b=function(K,y,g,L,O,V,B){let st=M(new Ui(L,24,12,0,Math.PI*2,0,Math.PI/2),V,[K,y,g],B);st.scale.y=.46,O&&(st.rotation.x=Math.PI)},S=function(K,y,g,L,O,V){w(K,.23,y,[g+.4,.46,L+.4],h,V);for(let[B,st]of[[-.36,-.34],[-.36,.34],[.36,-.34],[.36,.34]])w(K+B*g,O/2+.1,y+st*L,[.14,O,.14],l,V)},A=function(K,y,g,L,O,V){w(K,O,y,[g,.12,L],l,V);let B=y+L/2;for(let st of[K-g/2,K,K+g/2])P([st,O,B],[st,O+.72,B],.035,d,V);P([K-g/2,O+.72,B],[K+g/2,O+.72,B],.035,d,V)},W=function(K,y,g,L){for(let O of[-.18,.18])P([K+O,.42,y],[K+O,g,y],.028,d,L);for(let O=.62;O<g;O+=.29)P([K-.18,O,y],[K+.18,O,y],.025,d,L)},H=function(K,y,g,L,O){let V=new We;i.add(V);let B=a.clone(),{x:st,z:j}=K;S(st,j,y*1.7,y*1.7,g-.25,V);let dt=T(st,(g+L)/2,j,y,L-g,B,V);b(st,L,j,y,!1,B,V),b(st,g,j,y,!0,B,V);for(let pt of[g+.06,L-.07])T(st,pt,j,y*1.024,.1,l,V);return A(st,j+.85,y*2.6,1.25,O,V),W(st-y*.84,j+1.49,O+.55,V),{group:V,body:dt}},G=function(K,y,g){let{x:L,z:O}=K,V=new We;i.add(V),S(L,O,y*.93,g*1.8,1.18,V);let B=a.clone(),st=1.22+g,j=T(L,st,O,g,y,B,V);j.rotation.z=Math.PI/2;for(let dt of[-1,1]){let pt=L+dt*y/2,Q=T(pt,st,O,g*1.075,.16,l,V);Q.rotation.z=Math.PI/2;for(let rt=0;rt<Math.PI*2;rt+=Math.PI/4)M(new Ui(.047,6,4),d,[pt+dt*.095,st+Math.cos(rt)*g*.86,O+Math.sin(rt)*g*.86],V)}return{group:V,body:j}},jt=function(K){let y=e.domElement.getBoundingClientRect(),g=K.clientX-y.left,L=K.clientY-y.top;return bt.setFromCamera(new _t(2*g/y.width-1,1-2*L/y.height),t),[bt.intersectObjects(u)[0]?.object.userData.item,[g,L]]},Lt=function(K){let{eye:y,target:g,zoom:L}=y7[K],O=K==="cooling";t.position.set(...y),t.zoom=L,t.updateProjectionMatrix(),n.target.set(...g),n.update();for(let V of R)V.material=O?m:_;se("cooling").setAttribute("aria-pressed",String(O)),O&&Xi(ze[6])},de=function(){let K=bn.clientWidth,y=bn.clientHeight,g=K/y<1.25?37.5/(K/y):23.6;t.left=-g*K/y/2,t.right=-t.left,t.bottom=-g/2,t.top=g/2,t.updateProjectionMatrix(),e.setSize(K,y,!1)},i=new ds;i.background=new zt(14147041);let t=new ri(-20,20,12,-12,.1,140),e=new Oo({antialias:!0,alpha:!1});e.setPixelRatio(Math.min(devicePixelRatio,1.7)),e.shadowMap.enabled=!0,e.shadowMap.type=Vr,e.outputColorSpace=Ee,e.toneMapping=Jr,e.toneMappingExposure=1.3,bn.append(e.domElement);let n=new ko(t,e.domElement);n.minZoom=.7,n.maxZoom=2.8,n.maxPolarAngle=Math.PI/2.12,n.enableDamping=!0,n.dampingFactor=.13;let s=new Ss(16251903,5858417,2.2);i.add(s);let r=new bs(16446698,2.5);r.position.set(-14,24,13),r.castShadow=!0,r.shadow.mapSize.set(2048,2048),Object.assign(r.shadow.camera,{left:-25,right:25,top:20,bottom:-20,near:.1,far:70}),r.shadow.normalBias=.045,i.add(r);let o=(K,y=.68,g=.16)=>new ys({color:K,roughness:y,metalness:g}),a=o(10989494,.42,.32),l=o(4346724,.64,.24),c=o(12174024,.93,.02),h=o(9740200,.93,.02),d=o(6715270,.79,.12),f=o(10255190),p=o(7892878),_=o(3769492),x=o(9988436),m=o(1207442,.42,.3),u=[],R=[],E=K=>new D(...K),M=(K,y,g,L=i)=>{let O=new Ce(K,y);return O.position.set(...g),O.castShadow=!0,O.receiveShadow=!0,L.add(O),O},w=(K,y,g,L,O,V=i)=>M(new Nn(...L),O,[K,y,g],V),T=(K,y,g,L,O,V,B=i)=>M(new ei(L,L,O,24),V,[K,y,g],B);w(0,-.96,0,[250,.14,250],o(14147041,.98,0)),w(0,-.36,0,[33.5,.66,17.2],c),w(0,-.025,0,[33.5,.055,17.2],c);let Z=new Ts(32.9,22,10069935,11187646);Z.position.y=.009,Z.position.z=-.05,Z.scale.z=.51,Z.material.transparent=!0,Z.material.opacity=.28,i.add(Z);let q=H(ze[0],1.28,1.47,5.82,4.45),it=G(ze[1],3.36,.79),X=H(ze[2],1.17,1.35,4.98,3.91),at=H(ze[4],.87,1.28,7.65,5.17);A(9.7,1.52,2.5,1.05,3.35,at.group);let ft=G(ze[5],2.87,.65),vt=new We;i.add(vt),w(2.6,.37,-5.6,[4.1,.64,2.2],h,vt);let Nt=T(2.45,1.33,-5.6,.71,1.54,l.clone(),vt);Nt.rotation.z=Math.PI/2;let te=T(3.59,1.33,-5.6,.53,1.26,a,vt);te.rotation.z=Math.PI/2;for(let K=3.15;K<4.16;K+=.17){let y=T(K,1.33,-5.6,.55,.05,d,vt);y.rotation.z=Math.PI/2}let Wt=new We;i.add(Wt);let Y=T(-8.2,1.02,5.65,.26,.7,_.clone(),Wt);Y.rotation.z=Math.PI/2,P([-8.2,1.06,5.65],[-8.2,1.65,5.65],.07,l,Wt),T(-8.2,1.68,5.65,.34,.27,d,Wt);let lt=[q,it,X,{group:vt,body:Nt},at,ft,{group:Wt,body:Y}];for(let K=0;K<ze.length;K++){let y=ze[K];y.selection=[lt[K].body],lt[K].group.traverse(g=>{g.isMesh&&(g.userData.item=y,u.push(g))}),y.marker=M0(y,!0),se("markers").append(y.marker)}let $={reactorFeed:[-12.78,2.3,.4],reactorEffluent:[-10.22,5.25,.4],condenserIn:[-7.26,2.01,-.3],condenserOut:[-3.74,2.01,-.3],separatorIn:[-.77,3.4,.4],separatorGas:[.4,5.52,.4],separatorLiquid:[.4,.81,.4],compressorIn:[1.68,1.33,-5.6],compressorOut:[2.45,2.04,-5.6],stripperLiquid:[8.83,3.6,.8],stripperMixed:[10.57,2.35,.8],stripperGas:[9.7,8.05,.8],stripperBottom:[9.7,.88,.8],stripperReboil:[10.57,3.1,.8],reboilerIn:[9.685,1.87,5.9],reboilerOut:[12.715,1.87,5.9],steamIn:[11.7,1.87,6.55],condensateOut:[10.9,1.22,5.9],reactorWaterIn:[-12.05,3,1.56],reactorWaterOut:[-10.9,2.4,1.53],condenserWaterIn:[-6.1,1.22,-.3],condenserWaterOut:[-4.8,1.22,-.3],coolingValveIn:[-8.55,1.02,5.65],coolingValveOut:[-7.85,1.02,5.65]},Tt=[-14.2,2.3,-1.5],At=[.4,1.33,-4.3],Dt=[.4,1.33,-2.85],re=[5.4,2.55,-5.6],Vt=[9.7,.65,3.4],C=[-12.05,.83,6.82],Zt=[-6.1,.83,6.82],Et=[-7.15,.58,7.49],Gt=[-4.8,.58,7.49];for(let K of[.84,1.25,1.66])I([[-16.55,K,-1.5],[-14.2,K,-1.5]],f);I([[-14.2,.84,-1.5],Tt,[-14.2,2.3,.4],$.reactorFeed],f),I([$.reactorEffluent,[-8.3,5.25,.4],[-8.3,2.01,.4],[-8.3,2.01,-.3],$.condenserIn],f,.123),I([$.condenserOut,[-2.35,2.01,-.3],[-2.35,3.4,-.3],[-2.35,3.4,.4],$.separatorIn],f,.123),I([$.separatorGas,[.4,5.7,.4],[.4,5.7,-2.85],Dt,At,[.4,1.33,-5.6],$.compressorIn],p),I([$.compressorOut,[2.45,2.55,-5.6],re,[5.4,2.55,-6.9],[-14.2,2.55,-6.9],[-14.2,2.55,-1.5],Tt],p),I([re,[5.4,2.55,-4.3],[.4,2.55,-4.3],At],p,.076),I([Dt,[-4.2,1.33,-2.85],[-4.2,1.33,-8.45]],p,.082),I([$.separatorLiquid,[.4,.64,.4],[.4,.64,2.6],[7.4,.64,2.6],[7.4,3.6,2.6],[7.4,3.6,.8],$.stripperLiquid],f,.117),I([$.stripperGas,[9.7,8.35,.8],[9.7,8.35,-3.25],[6.4,8.35,-3.25],[6.4,4.6,-3.25],[-14.2,4.6,-3.25],[-14.2,4.6,-1.5],Tt],p),I([[16.55,1.1,-1.55],[13.7,1.1,-1.55],[13.7,2.35,-1.55],[13.7,2.35,.8],$.stripperMixed],f),I([$.stripperBottom,[9.7,.65,.8],Vt,[16.55,.65,3.4]],f),I([Vt,[8.6,.65,3.4],[8.6,.65,5.9],[8.6,1.87,5.9],$.reboilerIn],f),I([$.reboilerOut,[13.5,1.87,5.9],[13.5,3.1,5.9],[13.5,3.1,.8],$.stripperReboil],f),I([[16.4,1.1,6.85],[11.7,1.1,6.85],[11.7,1.87,6.85],$.steamIn],x),I([$.condensateOut,[10.9,.68,5.9],[10.9,.68,7.6],[16.4,.68,7.6]],x,.078),I([[-16.55,.83,6.82],C,Zt],_,.115),I([C,[-12.05,.83,2.15],[-12.05,3,2.15],$.reactorWaterIn],_,.115),I([$.reactorWaterOut,[-10.9,2.4,2.8],[-10.9,1.02,2.8],[-10.9,1.02,5.65],$.coolingValveIn],_,.115),I([$.coolingValveOut,[-7.15,1.02,5.65],[-7.15,.58,5.65],Et],_,.115),I([Zt,[-6.1,.83,-.3],$.condenserWaterIn],_,.081),I([$.condenserWaterOut,[-4.8,.58,-.3],Gt],_,.081),I([Gt,Et,[-16.55,.58,7.49]],_,.115);for(let[K,y]of Object.entries({reactorFeed:"x",reactorEffluent:"x",condenserIn:"x",condenserOut:"x",separatorIn:"x",separatorGas:"y",separatorLiquid:"y",compressorIn:"x",compressorOut:"y",stripperLiquid:"x",stripperMixed:"x",stripperGas:"y",stripperBottom:"y",stripperReboil:"x",reboilerIn:"x",reboilerOut:"x",steamIn:"z",condensateOut:"y",reactorWaterIn:"z",reactorWaterOut:"z",condenserWaterIn:"y",condenserWaterOut:"y"})){let g=M(new ei(.2,.2,.14,16),l,$[K]);y==="x"&&(g.rotation.z=Math.PI/2),y==="z"&&(g.rotation.x=Math.PI/2)}for(let K of[-8.4,-2.4,4.3]){for(let y of[-3.65,-2.75])w(K,2.28,y,[.13,4.56,.13],d);w(K,4.46,-3.2,[.15,.14,1.35],l)}let bt=new Es,mt;e.domElement.addEventListener("pointerdown",K=>{mt=[K.clientX,K.clientY],Ns(null,[0,0])}),e.domElement.addEventListener("pointermove",K=>{if(K.buttons)return;let[y,g]=jt(K);Ns(y,g)}),e.domElement.addEventListener("pointerleave",()=>Ns(null,[0,0])),e.domElement.addEventListener("pointerup",K=>{if(mt&&Math.hypot(K.clientX-mt[0],K.clientY-mt[1])<5){let[y]=jt(K);y&&Xi(y)}}),se("cooling").addEventListener("click",()=>Lt(se("cooling").getAttribute("aria-pressed")==="true"?"site":"cooling")),se("top").addEventListener("click",()=>Lt("top")),se("reset").addEventListener("click",()=>{Lt("site"),Xi(ze[0])}),new ResizeObserver(de).observe(bn),de(),Lt("site"),Xi(Os),e.setAnimationLoop(()=>{n.update(),e.render(i,t);for(let K of ze){let y=new D(K.x,K.y,K.z).project(t);K.marker.hidden=y.x<-.96||y.x>.96||y.y<-.86||y.y>.84,K.marker.style.left=(y.x/2+.5)*bn.clientWidth+"px",K.marker.style.top=(.5-y.y/2)*bn.clientHeight+"px"}}),document.body.dataset.ready="true"}catch(i){se("fallback").hidden=!1,console.error(i)}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
