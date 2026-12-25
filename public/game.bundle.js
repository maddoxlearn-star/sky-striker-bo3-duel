var pa="172";var Wh=0,fc=1,Xh=2;var pc=1,Yh=2,ci=3,Ti=0,Mn=1,ut=2,Ci=0,ls=1,be=2,mc=3,gc=4,qh=5,Vi=100,Zh=101,$h=102,Kh=103,Jh=104,jh=200,Qh=201,eu=202,tu=203,Ho=204,Bo=205,nu=206,iu=207,su=208,ru=209,ou=210,au=211,lu=212,cu=213,hu=214,ma=0,ga=1,ya=2,cs=3,xa=4,_a=5,Ea=6,va=7,yc=0,uu=1,du=2,Ii=0,fu=1,pu=2,mu=3,Ma=4,gu=5,yu=6,xu=7;var xc=300,gs=301,ys=302,Sa=303,Ta=304,zr=306,No=1e3,Gi=1001,Fo=1002,Vn=1003,_u=1004;var Gr=1005;var ei=1006,wa=1007;var Zi=1008;var hi=1009,_c=1010,Ec=1011,$s=1012,ba=1013,$i=1014,ui=1015,Ks=1016,Ra=1017,Aa=1018,xs=1020,vc=35902,Mc=1021,Sc=1022,Yn=1023,Tc=1024,wc=1025,as=1026,hs=1027,bc=1028,Ca=1029,Rc=1030,Ia=1031;var Pa=1033,Vr=33776,Wr=33777,Xr=33778,Yr=33779,Da=35840,La=35841,Ha=35842,Ba=35843,Na=36196,Fa=37492,Ua=37496,Oa=37808,ka=37809,za=37810,Ga=37811,Va=37812,Wa=37813,Xa=37814,Ya=37815,qa=37816,Za=37817,$a=37818,Ka=37819,Ja=37820,ja=37821,qr=36492,Qa=36494,el=36495,Ac=36283,tl=36284,nl=36285,il=36286;var mr=2300,Uo=2301,Lo=2302,rc=2400,oc=2401,ac=2402;var Eu=3200,vu=3201;var Cc=0,Mu=1,Pi="",Fn="srgb",us="srgb-linear",gr="linear",It="srgb";var os=7680;var lc=519,Su=512,Tu=513,wu=514,Ic=515,bu=516,Ru=517,Au=518,Cu=519,cc=35044;var Pc="300 es",ai=2e3,yr=2001,wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dl=Math.PI/180,Oo=180/Math.PI;function Zr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function Od(i,e){return(i%e+e)%e}function Ll(i,e,t){return(1-t)*i+t*e}function ar(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Rn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},st=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],u=n[5],m=n[8],x=s[0],g=s[3],p=s[6],T=s[1],R=s[4],E=s[7],y=s[2],b=s[5],D=s[8];return r[0]=o*x+a*T+c*y,r[3]=o*g+a*R+c*b,r[6]=o*p+a*E+c*D,r[1]=l*x+h*T+f*y,r[4]=l*g+h*R+f*b,r[7]=l*p+h*E+f*D,r[2]=d*x+u*T+m*y,r[5]=d*g+u*R+m*b,r[8]=d*p+u*E+m*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,d=a*c-h*r,u=l*r-o*c,m=t*f+n*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=f*x,e[1]=(s*l-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=u*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Hl.makeScale(e,t)),this}rotate(e){return this.premultiply(Hl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Hl=new st;function Dc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Iu(){let i=xr("canvas");return i.style.display="block",i}var xh={};function _s(i){i in xh||(xh[i]=!0,console.warn(i))}function Pu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Du(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Lu(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var _h=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eh=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kd(){let i={enabled:!0,workingColorSpace:us,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===It&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===It&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pi?gr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[us]:{primaries:e,whitePoint:n,transfer:gr,toXYZ:_h,fromXYZ:Eh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:e,whitePoint:n,transfer:It,toXYZ:_h,fromXYZ:Eh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),i}var St=kd();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ds,ko=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ds===void 0&&(Ds=xr("canvas")),Ds.width=e.width,Ds.height=e.height;let n=Ds.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ds}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Si(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Si(t[n]/255)*255):t[n]=Si(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zd=0,_r=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Zr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Bl(s[o].image)):r.push(Bl(s[o]))}else r=Bl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Bl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gd=0,An=class i extends wi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gi,s=Gi,r=ei,o=Zi,a=Yn,c=hi,l=i.DEFAULT_ANISOTROPY,h=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Zr(),this.name="",this.source=new _r(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case No:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case Fo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case No:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case Fo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=xc;An.DEFAULT_ANISOTROPY=1;var Vt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(l+1)/2,E=(u+1)/2,y=(p+1)/2,b=(h+d)/4,D=(f+x)/4,P=(m+g)/4;return R>E&&R>y?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=b/n,r=D/n):E>y?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=b/s,r=P/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=D/r,s=P/r),this.set(n,s,r,t),this}let T=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(g-m)/T,this.y=(f-x)/T,this.z=(d-h)/T,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zo=class extends wi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new An(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new _r(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends zo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Er=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Go=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],u=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=u,e[t+2]=m,e[t+3]=x;return}if(f!==x||c!==d||l!==u||h!==m){let g=1-a,p=c*d+l*u+h*m+f*x,T=p>=0?1:-1,R=1-p*p;if(R>Number.EPSILON){let y=Math.sqrt(R),b=Math.atan2(y,p*T);g=Math.sin(g*b)/y,a=Math.sin(a*b)/y}let E=a*T;if(c=c*g+d*E,l=l*g+u*E,h=h*g+m*E,f=f*g+x*E,g===1-a){let y=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=y,l*=y,h*=y,f*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],d=r[o+1],u=r[o+2],m=r[o+3];return e[t]=a*m+h*f+c*u-l*d,e[t+1]=c*m+h*d+l*f-a*u,e[t+2]=l*m+h*u+a*d-c*f,e[t+3]=h*m-a*f-c*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),d=c(n/2),u=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f+d*u*m;break;case"YZX":this._x=d*h*f+l*u*m,this._y=l*u*f+d*h*m,this._z=l*h*m-d*u*f,this._w=l*h*f-d*u*m;break;case"XZY":this._x=d*h*f-l*u*m,this._y=l*u*f-d*h*m,this._z=l*h*m+d*u*f,this._w=l*h*f+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-l)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-t;return this._w=u*o+t*this._w,this._x=u*n+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nl.copy(this).projectOnVector(e),this.sub(Nl)}reflect(e){return this.sub(Nl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nl=new _,vh=new bi,Wi=class{constructor(e=new _(1/0,1/0,1/0),t=new _(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),uo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uo.copy(n.boundingBox)),uo.applyMatrix4(e.matrixWorld),this.union(uo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(lr),fo.subVectors(this.max,lr),Ls.subVectors(e.a,lr),Hs.subVectors(e.b,lr),Bs.subVectors(e.c,lr),Bi.subVectors(Hs,Ls),Ni.subVectors(Bs,Hs),ns.subVectors(Ls,Bs);let t=[0,-Bi.z,Bi.y,0,-Ni.z,Ni.y,0,-ns.z,ns.y,Bi.z,0,-Bi.x,Ni.z,0,-Ni.x,ns.z,0,-ns.x,-Bi.y,Bi.x,0,-Ni.y,Ni.x,0,-ns.y,ns.x,0];return!Fl(t,Ls,Hs,Bs,fo)||(t=[1,0,0,0,1,0,0,0,1],!Fl(t,Ls,Hs,Bs,fo))?!1:(po.crossVectors(Bi,Ni),t=[po.x,po.y,po.z],Fl(t,Ls,Hs,Bs,fo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},xi=[new _,new _,new _,new _,new _,new _,new _,new _],Jn=new _,uo=new Wi,Ls=new _,Hs=new _,Bs=new _,Bi=new _,Ni=new _,ns=new _,lr=new _,fo=new _,po=new _,is=new _;function Fl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){is.fromArray(i,r);let a=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),c=e.dot(is),l=t.dot(is),h=n.dot(is);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Vd=new Wi,cr=new _,Ul=new _,ds=class{constructor(e=new _,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Vd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cr.subVectors(e,this.center);let t=cr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(cr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ul.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cr.copy(e.center).add(Ul)),this.expandByPoint(cr.copy(e.center).sub(Ul))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},_i=new _,Ol=new _,mo=new _,Fi=new _,kl=new _,go=new _,zl=new _,vr=class{constructor(e=new _,t=new _(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ol.copy(e).add(t).multiplyScalar(.5),mo.copy(t).sub(e).normalize(),Fi.copy(this.origin).sub(Ol);let r=e.distanceTo(t)*.5,o=-this.direction.dot(mo),a=Fi.dot(this.direction),c=-Fi.dot(mo),l=Fi.lengthSq(),h=Math.abs(1-o*o),f,d,u,m;if(h>0)if(f=o*c-a,d=o*a-c,m=r*h,f>=0)if(d>=-m)if(d<=m){let x=1/h;f*=x,d*=x,u=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-m?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l):d<=m?(f=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ol).addScaledVector(mo,d),u}intersectSphere(e,t){_i.subVectors(e.center,this.origin);let n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,n,s,r){kl.subVectors(t,e),go.subVectors(n,e),zl.crossVectors(kl,go);let o=this.direction.dot(zl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fi.subVectors(this.origin,e);let c=a*this.direction.dot(go.crossVectors(Fi,go));if(c<0)return null;let l=a*this.direction.dot(kl.cross(Fi));if(l<0||c+l>o)return null;let h=-a*Fi.dot(zl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gt=class i{constructor(e,t,n,s,r,o,a,c,l,h,f,d,u,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,f,d,u,m,x,g)}set(e,t,n,s,r,o,a,c,l,h,f,d,u,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ns.setFromMatrixColumn(e,0).length(),r=1/Ns.setFromMatrixColumn(e,1).length(),o=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=o*h,u=o*f,m=a*h,x=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=u+m*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=m+u*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,u=c*f,m=l*h,x=l*f;t[0]=d+x*a,t[4]=m*a-u,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=u*a-m,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,u=c*f,m=l*h,x=l*f;t[0]=d-x*a,t[4]=-o*f,t[8]=m+u*a,t[1]=u+m*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,u=o*f,m=a*h,x=a*f;t[0]=c*h,t[4]=m*l-u,t[8]=d*l+x,t[1]=c*f,t[5]=x*l+d,t[9]=u*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,u=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-d*f,t[8]=m*f+u,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=u*f+m,t[10]=d-x*f}else if(e.order==="XZY"){let d=o*c,u=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=d*f+x,t[5]=o*h,t[9]=u*f-m,t[2]=m*f-u,t[6]=a*h,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wd,e,Xd)}lookAt(e,t,n){let s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Ui.crossVectors(n,Bn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Ui.crossVectors(n,Bn)),Ui.normalize(),yo.crossVectors(Bn,Ui),s[0]=Ui.x,s[4]=yo.x,s[8]=Bn.x,s[1]=Ui.y,s[5]=yo.y,s[9]=Bn.y,s[2]=Ui.z,s[6]=yo.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],u=n[13],m=n[2],x=n[6],g=n[10],p=n[14],T=n[3],R=n[7],E=n[11],y=n[15],b=s[0],D=s[4],P=s[8],M=s[12],v=s[1],B=s[5],K=s[9],q=s[13],A=s[2],F=s[6],O=s[10],Y=s[14],z=s[3],ne=s[7],le=s[11],ie=s[15];return r[0]=o*b+a*v+c*A+l*z,r[4]=o*D+a*B+c*F+l*ne,r[8]=o*P+a*K+c*O+l*le,r[12]=o*M+a*q+c*Y+l*ie,r[1]=h*b+f*v+d*A+u*z,r[5]=h*D+f*B+d*F+u*ne,r[9]=h*P+f*K+d*O+u*le,r[13]=h*M+f*q+d*Y+u*ie,r[2]=m*b+x*v+g*A+p*z,r[6]=m*D+x*B+g*F+p*ne,r[10]=m*P+x*K+g*O+p*le,r[14]=m*M+x*q+g*Y+p*ie,r[3]=T*b+R*v+E*A+y*z,r[7]=T*D+R*B+E*F+y*ne,r[11]=T*P+R*K+E*O+y*le,r[15]=T*M+R*q+E*Y+y*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],d=e[10],u=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*f-s*l*f-r*a*d+n*l*d+s*a*u-n*c*u)+x*(+t*c*u-t*l*d+r*o*d-s*o*u+s*l*h-r*c*h)+g*(+t*l*f-t*a*u-r*o*f+n*o*u+r*a*h-n*l*h)+p*(-s*a*h-t*c*f+t*a*d+s*o*f-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],d=e[10],u=e[11],m=e[12],x=e[13],g=e[14],p=e[15],T=f*g*l-x*d*l+x*c*u-a*g*u-f*c*p+a*d*p,R=m*d*l-h*g*l-m*c*u+o*g*u+h*c*p-o*d*p,E=h*x*l-m*f*l+m*a*u-o*x*u-h*a*p+o*f*p,y=m*f*c-h*x*c-m*a*d+o*x*d+h*a*g-o*f*g,b=t*T+n*R+s*E+r*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/b;return e[0]=T*D,e[1]=(x*d*r-f*g*r-x*s*u+n*g*u+f*s*p-n*d*p)*D,e[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*p+n*c*p)*D,e[3]=(f*c*r-a*d*r-f*s*l+n*d*l+a*s*u-n*c*u)*D,e[4]=R*D,e[5]=(h*g*r-m*d*r+m*s*u-t*g*u-h*s*p+t*d*p)*D,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*p-t*c*p)*D,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*u+t*c*u)*D,e[8]=E*D,e[9]=(m*f*r-h*x*r-m*n*u+t*x*u+h*n*p-t*f*p)*D,e[10]=(o*x*r-m*a*r+m*n*l-t*x*l-o*n*p+t*a*p)*D,e[11]=(h*a*r-o*f*r-h*n*l+t*f*l+o*n*u-t*a*u)*D,e[12]=y*D,e[13]=(h*x*s-m*f*s+m*n*d-t*x*d-h*n*g+t*f*g)*D,e[14]=(m*a*s-o*x*s-m*n*c+t*x*c+o*n*g-t*a*g)*D,e[15]=(o*f*s-h*a*s+h*n*c-t*f*c-o*n*d+t*a*d)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,f=a+a,d=r*l,u=r*h,m=r*f,x=o*h,g=o*f,p=a*f,T=c*l,R=c*h,E=c*f,y=n.x,b=n.y,D=n.z;return s[0]=(1-(x+p))*y,s[1]=(u+E)*y,s[2]=(m-R)*y,s[3]=0,s[4]=(u-E)*b,s[5]=(1-(d+p))*b,s[6]=(g+T)*b,s[7]=0,s[8]=(m+R)*D,s[9]=(g-T)*D,s[10]=(1-(d+x))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ns.set(s[0],s[1],s[2]).length(),o=Ns.set(s[4],s[5],s[6]).length(),a=Ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],jn.copy(this);let l=1/r,h=1/o,f=1/a;return jn.elements[0]*=l,jn.elements[1]*=l,jn.elements[2]*=l,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=f,jn.elements[9]*=f,jn.elements[10]*=f,t.setFromRotationMatrix(jn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ai){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),u,m;if(a===ai)u=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===yr)u=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ai){let c=this.elements,l=1/(t-e),h=1/(n-s),f=1/(o-r),d=(t+e)*l,u=(n+s)*h,m,x;if(a===ai)m=(o+r)*f,x=-2*f;else if(a===yr)m=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ns=new _,jn=new Gt,Wd=new _(0,0,0),Xd=new _(1,1,1),Ui=new _,yo=new _,Bn=new _,Mh=new Gt,Sh=new bi,ti=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sh.setFromEuler(this),this.setFromQuaternion(Sh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Yd=0,Th=new _,Fs=new bi,Ei=new Gt,xo=new _,hr=new _,qd=new _,Zd=new bi,wh=new _(1,0,0),bh=new _(0,1,0),Rh=new _(0,0,1),Ah={type:"added"},$d={type:"removed"},Us={type:"childadded",child:null},Gl={type:"childremoved",child:null},un=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new _,t=new ti,n=new bi,s=new _(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new st}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(wh,e)}rotateY(e){return this.rotateOnAxis(bh,e)}rotateZ(e){return this.rotateOnAxis(Rh,e)}translateOnAxis(e,t){return Th.copy(e).applyQuaternion(this.quaternion),this.position.add(Th.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wh,e)}translateY(e){return this.translateOnAxis(bh,e)}translateZ(e){return this.translateOnAxis(Rh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xo.copy(e):xo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(hr,xo,this.up):Ei.lookAt(xo,hr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(Ei),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ah),Us.child=e,this.dispatchEvent(Us),Us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($d),Gl.child=e,this.dispatchEvent(Gl),Gl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ah),Us.child=e,this.dispatchEvent(Us),Us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,e,qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,Zd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),u=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};un.DEFAULT_UP=new _(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=new _,vi=new _,Vl=new _,Mi=new _,Os=new _,ks=new _,Ch=new _,Wl=new _,Xl=new _,Yl=new _,ql=new Vt,Zl=new Vt,$l=new Vt,zi=class i{constructor(e=new _,t=new _,n=new _){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Qn.subVectors(e,t),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Qn.subVectors(s,t),vi.subVectors(n,t),Vl.subVectors(e,t);let o=Qn.dot(Qn),a=Qn.dot(vi),c=Qn.dot(Vl),l=vi.dot(vi),h=vi.dot(Vl),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-u-m,m,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mi.x),c.addScaledVector(o,Mi.y),c.addScaledVector(a,Mi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return ql.setScalar(0),Zl.setScalar(0),$l.setScalar(0),ql.fromBufferAttribute(e,t),Zl.fromBufferAttribute(e,n),$l.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ql,r.x),o.addScaledVector(Zl,r.y),o.addScaledVector($l,r.z),o}static isFrontFacing(e,t,n,s){return Qn.subVectors(n,t),vi.subVectors(e,t),Qn.cross(vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Qn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Os.subVectors(s,n),ks.subVectors(r,n),Wl.subVectors(e,n);let c=Os.dot(Wl),l=ks.dot(Wl);if(c<=0&&l<=0)return t.copy(n);Xl.subVectors(e,s);let h=Os.dot(Xl),f=ks.dot(Xl);if(h>=0&&f<=h)return t.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Os,o);Yl.subVectors(e,r);let u=Os.dot(Yl),m=ks.dot(Yl);if(m>=0&&u<=m)return t.copy(r);let x=u*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(ks,a);let g=h*m-u*f;if(g<=0&&f-h>=0&&u-m>=0)return Ch.subVectors(r,s),a=(f-h)/(f-h+(u-m)),t.copy(s).addScaledVector(Ch,a);let p=1/(g+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(Os,o).addScaledVector(ks,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},_o={h:0,s:0,l:0};function Kl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=St.workingColorSpace){if(e=Od(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Kl(o,r,e+1/3),this.g=Kl(o,r,e),this.b=Kl(o,r,e-1/3)}return St.toWorkingColorSpace(this,s),this}setStyle(e,t=Fn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Fn){let n=Hu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fn){return St.fromWorkingColorSpace(mn.copy(this),e),Math.round(ht(mn.r*255,0,255))*65536+Math.round(ht(mn.g*255,0,255))*256+Math.round(ht(mn.b*255,0,255))}getHexString(e=Fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.fromWorkingColorSpace(mn.copy(this),t);let n=mn.r,s=mn.g,r=mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=St.workingColorSpace){return St.fromWorkingColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Fn){St.fromWorkingColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,s=mn.b;return e!==Fn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Oi),this.setHSL(Oi.h+e,Oi.s+t,Oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Oi),e.getHSL(_o);let n=Ll(Oi.h,_o.h,t),s=Ll(Oi.s,_o.s,t),r=Ll(Oi.l,_o.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Je;Je.NAMES=Hu;var Kd=0,Ri=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Zr(),this.name="",this.type="Material",this.blending=ls,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ho,this.blendDst=Bo,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ls&&(n.blending=this.blending),this.side!==Ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ho&&(n.blendSrc=this.blendSrc),this.blendDst!==Bo&&(n.blendDst=this.blendDst),this.blendEquation!==Vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xe=class extends Ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var $t=new _,Eo=new Le,Un=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=cc,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Eo.fromBufferAttribute(this,t),Eo.applyMatrix3(e),this.setXY(t,Eo.x,Eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ar(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ar(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ar(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ar(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ar(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Rn(t,this.array),n=Rn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Rn(t,this.array),n=Rn(n,this.array),s=Rn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Rn(t,this.array),n=Rn(n,this.array),s=Rn(s,this.array),r=Rn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cc&&(e.usage=this.usage),e}};var Sr=class extends Un{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Tr=class extends Un{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Tt=class extends Un{constructor(e,t,n){super(new Float32Array(e),t,n)}},Jd=0,Gn=new Gt,Jl=new un,zs=new _,Nn=new Wi,ur=new Wi,on=new _,an=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dc(e)?Tr:Sr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return Jl.lookAt(e),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new _(-1/0,-1/0,-1/0),new _(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new _,1/0);return}if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ur.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Nn.min,ur.min),Nn.expandByPoint(on),on.addVectors(Nn.max,ur.max),Nn.expandByPoint(on)):(Nn.expandByPoint(ur.min),Nn.expandByPoint(ur.max))}Nn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)on.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(on));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)on.fromBufferAttribute(a,l),c&&(zs.fromBufferAttribute(e,l),on.add(zs)),s=Math.max(s,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Un(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new _,c[P]=new _;let l=new _,h=new _,f=new _,d=new Le,u=new Le,m=new Le,x=new _,g=new _;function p(P,M,v){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,M),f.fromBufferAttribute(n,v),d.fromBufferAttribute(r,P),u.fromBufferAttribute(r,M),m.fromBufferAttribute(r,v),h.sub(l),f.sub(l),u.sub(d),m.sub(d);let B=1/(u.x*m.y-m.x*u.y);isFinite(B)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(f,-u.y).multiplyScalar(B),g.copy(f).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(B),a[P].add(x),a[M].add(x),a[v].add(x),c[P].add(g),c[M].add(g),c[v].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let P=0,M=T.length;P<M;++P){let v=T[P],B=v.start,K=v.count;for(let q=B,A=B+K;q<A;q+=3)p(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let R=new _,E=new _,y=new _,b=new _;function D(P){y.fromBufferAttribute(s,P),b.copy(y);let M=a[P];R.copy(M),R.sub(y.multiplyScalar(y.dot(M))).normalize(),E.crossVectors(b,M);let B=E.dot(c[P])<0?-1:1;o.setXYZW(P,R.x,R.y,R.z,B)}for(let P=0,M=T.length;P<M;++P){let v=T[P],B=v.start,K=v.count;for(let q=B,A=B+K;q<A;q+=3)D(e.getX(q+0)),D(e.getX(q+1)),D(e.getX(q+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new _,r=new _,o=new _,a=new _,c=new _,l=new _,h=new _,f=new _;if(e)for(let d=0,u=e.count;d<u;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),u=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?u=c[x]*a.data.stride+a.offset:u=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[u++]}return new Un(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],u=e(d,n);c.push(u)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];h.push(u.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ih=new Gt,ss=new vr,vo=new ds,Ph=new _,Mo=new _,So=new _,To=new _,jl=new _,wo=new _,Dh=new _,bo=new _,L=class extends un{constructor(e=new an,t=new xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){wo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(jl.fromBufferAttribute(f,e),o?wo.addScaledVector(jl,h):wo.addScaledVector(jl.sub(t),h))}t.add(wo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(r),ss.copy(e.ray).recast(e.near),!(vo.containsPoint(ss.origin)===!1&&(ss.intersectSphere(vo,Ph)===null||ss.origin.distanceToSquared(Ph)>(e.far-e.near)**2))&&(Ih.copy(r).invert(),ss.copy(e.ray).applyMatrix4(Ih),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],T=Math.max(g.start,u.start),R=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let E=T,y=R;E<y;E+=3){let b=a.getX(E),D=a.getX(E+1),P=a.getX(E+2);s=Ro(this,p,e,n,l,h,f,b,D,P),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){let T=a.getX(g),R=a.getX(g+1),E=a.getX(g+2);s=Ro(this,o,e,n,l,h,f,T,R,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],T=Math.max(g.start,u.start),R=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let E=T,y=R;E<y;E+=3){let b=E,D=E+1,P=E+2;s=Ro(this,p,e,n,l,h,f,b,D,P),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){let T=g,R=g+1,E=g+2;s=Ro(this,o,e,n,l,h,f,T,R,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function jd(i,e,t,n,s,r,o,a){let c;if(e.side===Mn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Ti,a),c===null)return null;bo.copy(a),bo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(bo);return l<t.near||l>t.far?null:{distance:l,point:bo.clone(),object:i}}function Ro(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Mo),i.getVertexPosition(c,So),i.getVertexPosition(l,To);let h=jd(i,e,t,n,Mo,So,To,Dh);if(h){let f=new _;zi.getBarycoord(Dh,Mo,So,To,f),s&&(h.uv=zi.getInterpolatedAttribute(s,a,c,l,f,new Le)),r&&(h.uv1=zi.getInterpolatedAttribute(r,a,c,l,f,new Le)),o&&(h.normal=zi.getInterpolatedAttribute(o,a,c,l,f,new _),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new _,materialIndex:0};zi.getNormal(Mo,So,To,d.normal),h.face=d,h.barycoord=f}return h}var _e=class i extends an{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,u=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(f,2));function m(x,g,p,T,R,E,y,b,D,P,M){let v=E/D,B=y/P,K=E/2,q=y/2,A=b/2,F=D+1,O=P+1,Y=0,z=0,ne=new _;for(let le=0;le<O;le++){let ie=le*B-q;for(let he=0;he<F;he++){let ae=he*v-K;ne[x]=ae*T,ne[g]=ie*R,ne[p]=A,l.push(ne.x,ne.y,ne.z),ne[x]=0,ne[g]=0,ne[p]=b>0?1:-1,h.push(ne.x,ne.y,ne.z),f.push(he/D),f.push(1-le/P),Y+=1}}for(let le=0;le<P;le++)for(let ie=0;ie<D;ie++){let he=d+ie+F*le,ae=d+ie+F*(le+1),X=d+(ie+1)+F*(le+1),Z=d+(ie+1)+F*le;c.push(he,ae,Z),c.push(ae,X,Z),z+=6}a.addGroup(u,z,M),u+=z,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Es(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function yn(i){let e={};for(let t=0;t<i.length;t++){let n=Es(i[t]);for(let s in n)e[s]=n[s]}return e}function Qd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Lc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var Bu={clone:Es,merge:yn},ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ni=class extends Ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ef,this.fragmentShader=tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=Qd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},wr=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=ai}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new _,Lh=new Le,Hh=new Le,gn=class extends wr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Oo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Dl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Oo*2*Math.atan(Math.tan(Dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ki.x,ki.y).multiplyScalar(-e/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-e/ki.z)}getViewSize(e,t){return this.getViewBounds(e,Lh,Hh),t.subVectors(Hh,Lh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Dl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gs=-90,Vs=1,Vo=class extends un{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Gs,Vs,e,t);s.layers=this.layers,this.add(s);let r=new gn(Gs,Vs,e,t);r.layers=this.layers,this.add(r);let o=new gn(Gs,Vs,e,t);o.layers=this.layers,this.add(o);let a=new gn(Gs,Vs,e,t);a.layers=this.layers,this.add(a);let c=new gn(Gs,Vs,e,t);c.layers=this.layers,this.add(c);let l=new gn(Gs,Vs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},br=class extends An{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:gs,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wo=class extends li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new br(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ei}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _e(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:Ci});r.uniforms.tEquirect.value=t;let o=new L(s,r),a=t.minFilter;return t.minFilter===Zi&&(t.minFilter=ei),new Vo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Rr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Je(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ar=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ql=new _,nf=new _,sf=new st,oi=class{constructor(e=new _(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ql.subVectors(n,t).cross(nf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ql),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sf.getNormalMatrix(e),s=this.coplanarPoint(Ql).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},rs=new ds,Ao=new _,Xs=class{constructor(e=new oi,t=new oi,n=new oi,s=new oi,r=new oi,o=new oi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ai){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],d=s[7],u=s[8],m=s[9],x=s[10],g=s[11],p=s[12],T=s[13],R=s[14],E=s[15];if(n[0].setComponents(c-r,d-l,g-u,E-p).normalize(),n[1].setComponents(c+r,d+l,g+u,E+p).normalize(),n[2].setComponents(c+o,d+h,g+m,E+T).normalize(),n[3].setComponents(c-o,d-h,g-m,E-T).normalize(),n[4].setComponents(c-a,d-f,g-x,E-R).normalize(),t===ai)n[5].setComponents(c+a,d+f,g+x,E+R).normalize();else if(t===yr)n[5].setComponents(a,f,x,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){return rs.center.set(0,0,0),rs.radius=.7071067811865476,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ao.x=s.normal.x>0?e.max.x:e.min.x,Ao.y=s.normal.y>0?e.max.y:e.min.y,Ao.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ao)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fs=class extends Ri{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xo=new _,Yo=new _,Bh=new Gt,dr=new vr,Co=new ds,ec=new _,Nh=new _,qo=class extends un{constructor(e=new an,t=new fs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Xo.fromBufferAttribute(t,s-1),Yo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Xo.distanceTo(Yo);e.setAttribute("lineDistance",new Tt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(s),Co.radius+=r,e.ray.intersectsSphere(Co)===!1)return;Bh.copy(s).invert(),dr.copy(e.ray).applyMatrix4(Bh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=u,g=m-1;x<g;x+=l){let p=h.getX(x),T=h.getX(x+1),R=Io(this,e,dr,c,p,T);R&&t.push(R)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(u),p=Io(this,e,dr,c,x,g);p&&t.push(p)}}else{let u=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=u,g=m-1;x<g;x+=l){let p=Io(this,e,dr,c,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=Io(this,e,dr,c,m-1,u);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Io(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Xo.fromBufferAttribute(o,s),Yo.fromBufferAttribute(o,r),t.distanceSqToSegment(Xo,Yo,ec,Nh)>n)return;ec.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ec);if(!(c<e.near||c>e.far))return{distance:c,point:Nh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Fh=new _,Uh=new _,ps=class extends qo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Fh.fromBufferAttribute(t,s),Uh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Fh.distanceTo(Uh);e.setAttribute("lineDistance",new Tt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ge=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Cr=class extends An{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ir=class extends An{constructor(e,t,n,s,r,o,a,c,l,h=as){if(h!==as&&h!==hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===as&&(n=$i),n===void 0&&h===hs&&(n=xs),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Vn,this.minFilter=c!==void 0?c:Vn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Le:new _);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new _,s=[],r=[],o=[],a=new _,c=new Gt;for(let u=0;u<=e;u++){let m=u/e;s[u]=this.getTangentAt(m,new _)}r[0]=new _,o[0]=new _;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ht(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(ht(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(u=-u);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ys=class extends On{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Le){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zo=class extends Ys{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Hc(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Po=new _,tc=new Hc,nc=new Hc,ic=new Hc,$o=class extends On{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new _){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Po.subVectors(s[0],s[1]).add(s[0]),l=Po);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Po.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Po),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),tc.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,m,x,g),nc.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,m,x,g),ic.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(tc.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),nc.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),ic.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return n.set(tc.calc(c),nc.calc(c),ic.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new _().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Oh(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function rf(i,e){let t=1-i;return t*t*e}function of(i,e){return 2*(1-i)*i*e}function af(i,e){return i*i*e}function fr(i,e,t,n){return rf(i,e)+of(i,t)+af(i,n)}function lf(i,e){let t=1-i;return t*t*t*e}function cf(i,e){let t=1-i;return 3*t*t*i*e}function hf(i,e){return 3*(1-i)*i*i*e}function uf(i,e){return i*i*i*e}function pr(i,e,t,n,s){return lf(i,e)+cf(i,t)+hf(i,n)+uf(i,s)}var Pr=class extends On{constructor(e=new Le,t=new Le,n=new Le,s=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Le){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(pr(e,s.x,r.x,o.x,a.x),pr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ko=class extends On{constructor(e=new _,t=new _,n=new _,s=new _){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new _){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(pr(e,s.x,r.x,o.x,a.x),pr(e,s.y,r.y,o.y,a.y),pr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Dr=class extends On{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends On{constructor(e=new _,t=new _){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new _){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lr=class extends On{constructor(e=new Le,t=new Le,n=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Le){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(fr(e,s.x,r.x,o.x),fr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jo=class extends On{constructor(e=new _,t=new _,n=new _){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(fr(e,s.x,r.x,o.x),fr(e,s.y,r.y,o.y),fr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hr=class extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Oh(a,c.x,l.x,h.x,f.x),Oh(a,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Le().fromArray(s))}return this}},kh=Object.freeze({__proto__:null,ArcCurve:Zo,CatmullRomCurve3:$o,CubicBezierCurve:Pr,CubicBezierCurve3:Ko,EllipseCurve:Ys,LineCurve:Dr,LineCurve3:Jo,QuadraticBezierCurve:Lr,QuadraticBezierCurve3:jo,SplineCurve:Hr}),Qo=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new kh[s.type]().fromJSON(s))}return this}},ea=class extends Qo{constructor(e){super(),this.type="Path",this.currentPoint=new Le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Dr(this.currentPoint.clone(),new Le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Lr(this.currentPoint.clone(),new Le(e,t),new Le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Pr(this.currentPoint.clone(),new Le(e,t),new Le(n,s),new Le(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Hr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Ys(e,t,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ta=class i extends an{constructor(e=[new Le(0,-.5),new Le(.5,0),new Le(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ht(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,f=new _,d=new Le,u=new _,m=new _,x=new _,g=0,p=0;for(let T=0;T<=e.length-1;T++)switch(T){case 0:g=e[T+1].x-e[T].x,p=e[T+1].y-e[T].y,u.x=p*1,u.y=-g,u.z=p*0,x.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[T+1].x-e[T].x,p=e[T+1].y-e[T].y,u.x=p*1,u.y=-g,u.z=p*0,m.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),c.push(u.x,u.y,u.z),x.copy(m)}for(let T=0;T<=t;T++){let R=n+T*h*s,E=Math.sin(R),y=Math.cos(R);for(let b=0;b<=e.length-1;b++){f.x=e[b].x*E,f.y=e[b].y,f.z=e[b].x*y,o.push(f.x,f.y,f.z),d.x=T/t,d.y=b/(e.length-1),a.push(d.x,d.y);let D=c[3*b+0]*E,P=c[3*b+1],M=c[3*b+0]*y;l.push(D,P,M)}}for(let T=0;T<t;T++)for(let R=0;R<e.length-1;R++){let E=R+T*e.length,y=E,b=E+e.length,D=E+e.length+1,P=E+1;r.push(y,b,P),r.push(D,P,b)}this.setIndex(r),this.setAttribute("position",new Tt(o,3)),this.setAttribute("uv",new Tt(a,2)),this.setAttribute("normal",new Tt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Wn=class i extends ta{constructor(e=1,t=1,n=4,s=8){let r=new ea;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}};var Ze=class i extends an{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],m=0,x=[],g=n/2,p=0;T(),o===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new Tt(f,3)),this.setAttribute("normal",new Tt(d,3)),this.setAttribute("uv",new Tt(u,2));function T(){let E=new _,y=new _,b=0,D=(t-e)/n;for(let P=0;P<=r;P++){let M=[],v=P/r,B=v*(t-e)+e;for(let K=0;K<=s;K++){let q=K/s,A=q*c+a,F=Math.sin(A),O=Math.cos(A);y.x=B*F,y.y=-v*n+g,y.z=B*O,f.push(y.x,y.y,y.z),E.set(F,D,O).normalize(),d.push(E.x,E.y,E.z),u.push(q,1-v),M.push(m++)}x.push(M)}for(let P=0;P<s;P++)for(let M=0;M<r;M++){let v=x[M][P],B=x[M+1][P],K=x[M+1][P+1],q=x[M][P+1];(e>0||M!==0)&&(h.push(v,B,q),b+=3),(t>0||M!==r-1)&&(h.push(B,K,q),b+=3)}l.addGroup(p,b,0),p+=b}function R(E){let y=m,b=new Le,D=new _,P=0,M=E===!0?e:t,v=E===!0?1:-1;for(let K=1;K<=s;K++)f.push(0,g*v,0),d.push(0,v,0),u.push(.5,.5),m++;let B=m;for(let K=0;K<=s;K++){let A=K/s*c+a,F=Math.cos(A),O=Math.sin(A);D.x=M*O,D.y=g*v,D.z=M*F,f.push(D.x,D.y,D.z),d.push(0,v,0),b.x=F*.5+.5,b.y=O*.5*v+.5,u.push(b.x,b.y),m++}for(let K=0;K<s;K++){let q=y+K,A=B+K;E===!0?h.push(A,A+1,q):h.push(A+1,A,q),P+=3}l.addGroup(p,P,E===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bt=class i extends Ze{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qs=class i extends an{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Tt(r,3)),this.setAttribute("normal",new Tt(r.slice(),3)),this.setAttribute("uv",new Tt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(T){let R=new _,E=new _,y=new _;for(let b=0;b<t.length;b+=3)u(t[b+0],R),u(t[b+1],E),u(t[b+2],y),c(R,E,y,T)}function c(T,R,E,y){let b=y+1,D=[];for(let P=0;P<=b;P++){D[P]=[];let M=T.clone().lerp(E,P/b),v=R.clone().lerp(E,P/b),B=b-P;for(let K=0;K<=B;K++)K===0&&P===b?D[P][K]=M:D[P][K]=M.clone().lerp(v,K/B)}for(let P=0;P<b;P++)for(let M=0;M<2*(b-P)-1;M++){let v=Math.floor(M/2);M%2===0?(d(D[P][v+1]),d(D[P+1][v]),d(D[P][v])):(d(D[P][v+1]),d(D[P+1][v+1]),d(D[P+1][v]))}}function l(T){let R=new _;for(let E=0;E<r.length;E+=3)R.x=r[E+0],R.y=r[E+1],R.z=r[E+2],R.normalize().multiplyScalar(T),r[E+0]=R.x,r[E+1]=R.y,r[E+2]=R.z}function h(){let T=new _;for(let R=0;R<r.length;R+=3){T.x=r[R+0],T.y=r[R+1],T.z=r[R+2];let E=g(T)/2/Math.PI+.5,y=p(T)/Math.PI+.5;o.push(E,1-y)}m(),f()}function f(){for(let T=0;T<o.length;T+=6){let R=o[T+0],E=o[T+2],y=o[T+4],b=Math.max(R,E,y),D=Math.min(R,E,y);b>.9&&D<.1&&(R<.2&&(o[T+0]+=1),E<.2&&(o[T+2]+=1),y<.2&&(o[T+4]+=1))}}function d(T){r.push(T.x,T.y,T.z)}function u(T,R){let E=T*3;R.x=e[E+0],R.y=e[E+1],R.z=e[E+2]}function m(){let T=new _,R=new _,E=new _,y=new _,b=new Le,D=new Le,P=new Le;for(let M=0,v=0;M<r.length;M+=9,v+=6){T.set(r[M+0],r[M+1],r[M+2]),R.set(r[M+3],r[M+4],r[M+5]),E.set(r[M+6],r[M+7],r[M+8]),b.set(o[v+0],o[v+1]),D.set(o[v+2],o[v+3]),P.set(o[v+4],o[v+5]),y.copy(T).add(R).add(E).divideScalar(3);let B=g(y);x(b,v+0,T,B),x(D,v+2,R,B),x(P,v+4,E,B)}}function x(T,R,E,y){y<0&&T.x===1&&(o[R]=T.x-1),E.x===0&&E.z===0&&(o[R]=y/2/Math.PI+.5)}function g(T){return Math.atan2(T.z,-T.x)}function p(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Br=class i extends qs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ai=class i extends qs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ii=class i extends qs{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Xi=class i extends an{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=e/a,d=t/c,u=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let T=p*d-o;for(let R=0;R<l;R++){let E=R*f-r;m.push(E,-T,0),x.push(0,0,1),g.push(R/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let T=0;T<a;T++){let R=T+l*p,E=T+l*(p+1),y=T+1+l*(p+1),b=T+1+l*p;u.push(R,E,b),u.push(E,y,b)}this.setIndex(u),this.setAttribute("position",new Tt(m,3)),this.setAttribute("normal",new Tt(x,3)),this.setAttribute("uv",new Tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Cn=class i extends an{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],f=e,d=(t-e)/s,u=new _,m=new Le;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;u.x=f*Math.cos(p),u.y=f*Math.sin(p),c.push(u.x,u.y,u.z),l.push(0,0,1),m.x=(u.x/t+1)/2,m.y=(u.y/t+1)/2,h.push(m.x,m.y)}f+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let T=p+g,R=T,E=T+n+1,y=T+n+2,b=T+1;a.push(R,E,b),a.push(E,y,b)}}this.setIndex(a),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(l,3)),this.setAttribute("uv",new Tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var vn=class i extends an{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new _,d=new _,u=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let T=[],R=p/n,E=0;p===0&&o===0?E=.5/t:p===n&&c===Math.PI&&(E=-.5/t);for(let y=0;y<=t;y++){let b=y/t;f.x=-e*Math.cos(s+b*r)*Math.sin(o+R*a),f.y=e*Math.cos(o+R*a),f.z=e*Math.sin(s+b*r)*Math.sin(o+R*a),m.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(b+E,1-R),T.push(l++)}h.push(T)}for(let p=0;p<n;p++)for(let T=0;T<t;T++){let R=h[p][T+1],E=h[p][T],y=h[p+1][T],b=h[p+1][T+1];(p!==0||o>0)&&u.push(R,E,b),(p!==n-1||c<Math.PI)&&u.push(E,y,b)}this.setIndex(u),this.setAttribute("position",new Tt(m,3)),this.setAttribute("normal",new Tt(x,3)),this.setAttribute("uv",new Tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var gt=class i extends an{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new _,f=new _,d=new _;for(let u=0;u<=n;u++)for(let m=0;m<=s;m++){let x=m/s*r,g=u/n*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(x),f.y=(e+t*Math.cos(g))*Math.sin(x),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let m=1;m<=s;m++){let x=(s+1)*u+m-1,g=(s+1)*(u-1)+m-1,p=(s+1)*(u-1)+m,T=(s+1)*u+m;o.push(x,g,T),o.push(g,p,T)}this.setIndex(o),this.setAttribute("position",new Tt(a,3)),this.setAttribute("normal",new Tt(c,3)),this.setAttribute("uv",new Tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var yt=class extends Ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cc,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var na=class extends Ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Eu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ia=class extends Ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Do(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function df(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ms=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sa=class extends ms{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rc,endingEnd:rc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case oc:r=e,a=2*t-n;break;case ac:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case oc:o=e,c=2*n-t;break;case ac:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,T=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,R=(-1-u)*g+(1.5+u)*x+.5*m,E=u*g-u*x;for(let y=0;y!==a;++y)r[y]=p*o[h+y]+T*o[l+y]+R*o[c+y]+E*o[f+y];return r}},ra=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*h;return r}},oa=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Xn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Do(t,this.TimeBufferType),this.values=Do(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Do(e.times,Array),values:Do(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case mr:t=this.InterpolantFactoryMethodDiscrete;break;case Uo:t=this.InterpolantFactoryMethodLinear;break;case Lo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return Uo;case this.InterpolantFactoryMethodSmooth:return Lo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&df(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Lo,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,d=f-n,u=f+n;for(let m=0;m!==n;++m){let x=t[f+m];if(x!==t[d+m]||x!==t[u+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let u=0;u!==n;++u)t[d+u]=t[f+u]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=Uo;var Yi=class extends Xn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=mr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var aa=class extends Xn{};aa.prototype.ValueTypeName="color";var la=class extends Xn{};la.prototype.ValueTypeName="number";var ca=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)bi.slerpFlat(r,0,o,l-a,o,l,c);return r}},Nr=class extends Xn{InterpolantFactoryMethodLinear(e){return new ca(this.times,this.values,this.getValueSize(),e)}};Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Xn{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=mr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends Xn{};ha.prototype.ValueTypeName="vector";var ua=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],m=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null}}},Nu=new ua,da=class{constructor(e){this.manager=e!==void 0?e:Nu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};da.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fr=class extends un{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ur=class extends Fr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},sc=new Gt,zh=new _,Gh=new _,hc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xs,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;zh.setFromMatrixPosition(e.matrixWorld),t.position.copy(zh),Gh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gh),t.updateMatrixWorld(),sc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Or=class extends wr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uc=class extends hc{constructor(){super(new Or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zs=class extends Fr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new uc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var fa=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},kr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Vh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Vh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Vh(){return performance.now()}var Bc="\\[\\]\\.:\\/",ff=new RegExp("["+Bc+"]","g"),Nc="[^"+Bc+"]",pf="[^"+Bc.replace("\\.","")+"]",mf=/((?:WC+[\/:])*)/.source.replace("WC",Nc),gf=/(WCOD+)?/.source.replace("WCOD",pf),yf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nc),xf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nc),_f=new RegExp("^"+mf+gf+yf+xf+"$"),Ef=["material","materials","bones","map"],dc=class{constructor(e,t,n){let s=n||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ff,"")}static parseTrackName(e){let t=_f.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ef.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=dc;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var My=new Float32Array(1);function Fc(i,e,t,n){let s=vf(n);switch(t){case Mc:return i*e;case Tc:return i*e;case wc:return i*e*2;case bc:return i*e/s.components*s.byteLength;case Ca:return i*e/s.components*s.byteLength;case Rc:return i*e*2/s.components*s.byteLength;case Ia:return i*e*2/s.components*s.byteLength;case Sc:return i*e*3/s.components*s.byteLength;case Yn:return i*e*4/s.components*s.byteLength;case Pa:return i*e*4/s.components*s.byteLength;case Vr:case Wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xr:case Yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case La:case Ba:return Math.max(i,16)*Math.max(e,8)/4;case Da:case Ha:return Math.max(i,8)*Math.max(e,8)/2;case Na:case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ka:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case $a:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ja:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case qr:case Qa:case el:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ac:case tl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case nl:case il:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vf(i){switch(i){case hi:case _c:return{byteLength:1,components:1};case $s:case Ec:case Ks:return{byteLength:2,components:1};case Ra:case Aa:return{byteLength:2,components:4};case $i:case ba:case ui:return{byteLength:4,components:1};case vc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pa);function od(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Mf(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){let m=f[d],x=f[u];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){let x=f[u];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Sf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tf=`#ifdef USE_ALPHAHASH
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
#endif`,wf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Af=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cf=`#ifdef USE_AOMAP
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
#endif`,If=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pf=`#ifdef USE_BATCHING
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
#endif`,Df=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nf=`#ifdef USE_IRIDESCENCE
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
#endif`,Ff=`#ifdef USE_BUMPMAP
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
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yf=`#define PI 3.141592653589793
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
} // validated`,qf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zf=`vec3 transformedNormal = objectNormal;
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
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qf="gl_FragColor = linearToOutputTexel( gl_FragColor );",ep=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tp=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hp=`#ifdef USE_GRADIENTMAP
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
}`,up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pp=`uniform bool receiveShadow;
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
#endif`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#endif`,vp=`struct PhysicalMaterial {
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
}`,Mp=`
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ip=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dp=`#if defined( USE_POINTS_UV )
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
#endif`,Lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Np=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`#ifdef USE_MORPHTARGETS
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
#endif`,Op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xp=`#ifdef USE_NORMALMAP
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
#endif`,Yp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$p=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,am=`float getShadowMask() {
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
}`,lm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cm=`#ifdef USE_SKINNING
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
#endif`,hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,um=`#ifdef USE_SKINNING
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
#endif`,dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gm=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sm=`uniform sampler2D t2D;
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`#include <common>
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
}`,Cm=`#if DEPTH_PACKING == 3200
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
}`,Im=`#define DISTANCE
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
}`,Pm=`#define DISTANCE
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lm=`uniform sampler2D tEquirect;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,Nm=`#include <common>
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Um=`#define LAMBERT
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
}`,Om=`#define LAMBERT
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
}`,km=`#define MATCAP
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
}`,zm=`#define MATCAP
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
}`,Gm=`#define NORMAL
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
}`,Vm=`#define NORMAL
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
}`,Wm=`#define PHONG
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
}`,Xm=`#define PHONG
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
}`,Ym=`#define STANDARD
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
}`,qm=`#define STANDARD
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
}`,Zm=`#define TOON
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
}`,$m=`#define TOON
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
}`,Km=`uniform float size;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,Qm=`uniform vec3 color;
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
}`,e0=`uniform float rotation;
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
}`,t0=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Sf,alphahash_pars_fragment:Tf,alphamap_fragment:wf,alphamap_pars_fragment:bf,alphatest_fragment:Rf,alphatest_pars_fragment:Af,aomap_fragment:Cf,aomap_pars_fragment:If,batching_pars_vertex:Pf,batching_vertex:Df,begin_vertex:Lf,beginnormal_vertex:Hf,bsdfs:Bf,iridescence_fragment:Nf,bumpmap_pars_fragment:Ff,clipping_planes_fragment:Uf,clipping_planes_pars_fragment:Of,clipping_planes_pars_vertex:kf,clipping_planes_vertex:zf,color_fragment:Gf,color_pars_fragment:Vf,color_pars_vertex:Wf,color_vertex:Xf,common:Yf,cube_uv_reflection_fragment:qf,defaultnormal_vertex:Zf,displacementmap_pars_vertex:$f,displacementmap_vertex:Kf,emissivemap_fragment:Jf,emissivemap_pars_fragment:jf,colorspace_fragment:Qf,colorspace_pars_fragment:ep,envmap_fragment:tp,envmap_common_pars_fragment:np,envmap_pars_fragment:ip,envmap_pars_vertex:sp,envmap_physical_pars_fragment:mp,envmap_vertex:rp,fog_vertex:op,fog_pars_vertex:ap,fog_fragment:lp,fog_pars_fragment:cp,gradientmap_pars_fragment:hp,lightmap_pars_fragment:up,lights_lambert_fragment:dp,lights_lambert_pars_fragment:fp,lights_pars_begin:pp,lights_toon_fragment:gp,lights_toon_pars_fragment:yp,lights_phong_fragment:xp,lights_phong_pars_fragment:_p,lights_physical_fragment:Ep,lights_physical_pars_fragment:vp,lights_fragment_begin:Mp,lights_fragment_maps:Sp,lights_fragment_end:Tp,logdepthbuf_fragment:wp,logdepthbuf_pars_fragment:bp,logdepthbuf_pars_vertex:Rp,logdepthbuf_vertex:Ap,map_fragment:Cp,map_pars_fragment:Ip,map_particle_fragment:Pp,map_particle_pars_fragment:Dp,metalnessmap_fragment:Lp,metalnessmap_pars_fragment:Hp,morphinstance_vertex:Bp,morphcolor_vertex:Np,morphnormal_vertex:Fp,morphtarget_pars_vertex:Up,morphtarget_vertex:Op,normal_fragment_begin:kp,normal_fragment_maps:zp,normal_pars_fragment:Gp,normal_pars_vertex:Vp,normal_vertex:Wp,normalmap_pars_fragment:Xp,clearcoat_normal_fragment_begin:Yp,clearcoat_normal_fragment_maps:qp,clearcoat_pars_fragment:Zp,iridescence_pars_fragment:$p,opaque_fragment:Kp,packing:Jp,premultiplied_alpha_fragment:jp,project_vertex:Qp,dithering_fragment:em,dithering_pars_fragment:tm,roughnessmap_fragment:nm,roughnessmap_pars_fragment:im,shadowmap_pars_fragment:sm,shadowmap_pars_vertex:rm,shadowmap_vertex:om,shadowmask_pars_fragment:am,skinbase_vertex:lm,skinning_pars_vertex:cm,skinning_vertex:hm,skinnormal_vertex:um,specularmap_fragment:dm,specularmap_pars_fragment:fm,tonemapping_fragment:pm,tonemapping_pars_fragment:mm,transmission_fragment:gm,transmission_pars_fragment:ym,uv_pars_fragment:xm,uv_pars_vertex:_m,uv_vertex:Em,worldpos_vertex:vm,background_vert:Mm,background_frag:Sm,backgroundCube_vert:Tm,backgroundCube_frag:wm,cube_vert:bm,cube_frag:Rm,depth_vert:Am,depth_frag:Cm,distanceRGBA_vert:Im,distanceRGBA_frag:Pm,equirect_vert:Dm,equirect_frag:Lm,linedashed_vert:Hm,linedashed_frag:Bm,meshbasic_vert:Nm,meshbasic_frag:Fm,meshlambert_vert:Um,meshlambert_frag:Om,meshmatcap_vert:km,meshmatcap_frag:zm,meshnormal_vert:Gm,meshnormal_frag:Vm,meshphong_vert:Wm,meshphong_frag:Xm,meshphysical_vert:Ym,meshphysical_frag:qm,meshtoon_vert:Zm,meshtoon_frag:$m,points_vert:Km,points_frag:Jm,shadow_vert:jm,shadow_frag:Qm,sprite_vert:e0,sprite_frag:t0},Me={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},di={basic:{uniforms:yn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:yn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Je(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:yn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:yn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:yn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Je(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:yn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:yn([Me.points,Me.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:yn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:yn([Me.common,Me.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:yn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:yn([Me.sprite,Me.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:yn([Me.common,Me.displacementmap,{referencePosition:{value:new _},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:yn([Me.lights,Me.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};di.physical={uniforms:yn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var sl={r:0,b:0,g:0},vs=new ti,n0=new Gt;function i0(i,e,t,n,s,r,o){let a=new Je(0),c=r===!0?0:1,l,h,f=null,d=0,u=null;function m(R){let E=R.isScene===!0?R.background:null;return E&&E.isTexture&&(E=(R.backgroundBlurriness>0?t:e).get(E)),E}function x(R){let E=!1,y=m(R);y===null?p(a,c):y&&y.isColor&&(p(y,1),E=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(R,E){let y=m(E);y&&(y.isCubeTexture||y.mapping===zr)?(h===void 0&&(h=new L(new _e(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:Es(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,D,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),vs.copy(E.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(n0.makeRotationFromEuler(vs)),h.material.toneMapped=St.getTransfer(y.colorSpace)!==It,(f!==y||d!==y.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=y,d=y.version,u=i.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new L(new Xi(2,2),new ni({name:"BackgroundMaterial",uniforms:Es(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=St.getTransfer(y.colorSpace)!==It,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=y,d=y.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function p(R,E){R.getRGB(sl,Lc(i)),n.buffers.color.setClear(sl.r,sl.g,sl.b,E,o)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(R,E=1){a.set(R),c=E,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(R){c=R,p(a,c)},render:x,addToRenderList:g,dispose:T}}function s0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(v,B,K,q,A){let F=!1,O=f(q,K,B);r!==O&&(r=O,l(r.object)),F=u(v,q,K,A),F&&m(v,q,K,A),A!==null&&e.update(A,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,E(v,B,K,q),A!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(A).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function f(v,B,K){let q=K.wireframe===!0,A=n[v.id];A===void 0&&(A={},n[v.id]=A);let F=A[B.id];F===void 0&&(F={},A[B.id]=F);let O=F[q];return O===void 0&&(O=d(c()),F[q]=O),O}function d(v){let B=[],K=[],q=[];for(let A=0;A<t;A++)B[A]=0,K[A]=0,q[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:K,attributeDivisors:q,object:v,attributes:{},index:null}}function u(v,B,K,q){let A=r.attributes,F=B.attributes,O=0,Y=K.getAttributes();for(let z in Y)if(Y[z].location>=0){let le=A[z],ie=F[z];if(ie===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(ie=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(ie=v.instanceColor)),le===void 0||le.attribute!==ie||ie&&le.data!==ie.data)return!0;O++}return r.attributesNum!==O||r.index!==q}function m(v,B,K,q){let A={},F=B.attributes,O=0,Y=K.getAttributes();for(let z in Y)if(Y[z].location>=0){let le=F[z];le===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(le=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(le=v.instanceColor));let ie={};ie.attribute=le,le&&le.data&&(ie.data=le.data),A[z]=ie,O++}r.attributes=A,r.attributesNum=O,r.index=q}function x(){let v=r.newAttributes;for(let B=0,K=v.length;B<K;B++)v[B]=0}function g(v){p(v,0)}function p(v,B){let K=r.newAttributes,q=r.enabledAttributes,A=r.attributeDivisors;K[v]=1,q[v]===0&&(i.enableVertexAttribArray(v),q[v]=1),A[v]!==B&&(i.vertexAttribDivisor(v,B),A[v]=B)}function T(){let v=r.newAttributes,B=r.enabledAttributes;for(let K=0,q=B.length;K<q;K++)B[K]!==v[K]&&(i.disableVertexAttribArray(K),B[K]=0)}function R(v,B,K,q,A,F,O){O===!0?i.vertexAttribIPointer(v,B,K,A,F):i.vertexAttribPointer(v,B,K,q,A,F)}function E(v,B,K,q){x();let A=q.attributes,F=K.getAttributes(),O=B.defaultAttributeValues;for(let Y in F){let z=F[Y];if(z.location>=0){let ne=A[Y];if(ne===void 0&&(Y==="instanceMatrix"&&v.instanceMatrix&&(ne=v.instanceMatrix),Y==="instanceColor"&&v.instanceColor&&(ne=v.instanceColor)),ne!==void 0){let le=ne.normalized,ie=ne.itemSize,he=e.get(ne);if(he===void 0)continue;let ae=he.buffer,X=he.type,Z=he.bytesPerElement,ee=X===i.INT||X===i.UNSIGNED_INT||ne.gpuType===ba;if(ne.isInterleavedBufferAttribute){let ce=ne.data,Se=ce.stride,ve=ne.offset;if(ce.isInstancedInterleavedBuffer){for(let we=0;we<z.locationSize;we++)p(z.location+we,ce.meshPerAttribute);v.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let we=0;we<z.locationSize;we++)g(z.location+we);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let we=0;we<z.locationSize;we++)R(z.location+we,ie/z.locationSize,X,le,Se*Z,(ve+ie/z.locationSize*we)*Z,ee)}else{if(ne.isInstancedBufferAttribute){for(let ce=0;ce<z.locationSize;ce++)p(z.location+ce,ne.meshPerAttribute);v.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ce=0;ce<z.locationSize;ce++)g(z.location+ce);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let ce=0;ce<z.locationSize;ce++)R(z.location+ce,ie/z.locationSize,X,le,ie*Z,ie/z.locationSize*ce*Z,ee)}}else if(O!==void 0){let le=O[Y];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(z.location,le);break;case 3:i.vertexAttrib3fv(z.location,le);break;case 4:i.vertexAttrib4fv(z.location,le);break;default:i.vertexAttrib1fv(z.location,le)}}}}T()}function y(){P();for(let v in n){let B=n[v];for(let K in B){let q=B[K];for(let A in q)h(q[A].object),delete q[A];delete B[K]}delete n[v]}}function b(v){if(n[v.id]===void 0)return;let B=n[v.id];for(let K in B){let q=B[K];for(let A in q)h(q[A].object),delete q[A];delete B[K]}delete n[v.id]}function D(v){for(let B in n){let K=n[B];if(K[v.id]===void 0)continue;let q=K[v.id];for(let A in q)h(q[A].object),delete q[A];delete K[v.id]}}function P(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:M,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfProgram:D,initAttributes:x,enableAttribute:g,disableUnusedAttributes:T}}function r0(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function a(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let u=0;for(let m=0;m<f;m++)u+=h[m];t.update(u,n,1)}function c(l,h,f,d){if(f===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x]*d[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function o0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==Yn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let P=D===Ks&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==hi&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==ui&&!P)}function c(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=m>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:T,maxVaryings:R,maxFragmentUniforms:E,vertexTextures:y,maxSamples:b}}function a0(i){let e=this,t=null,n=0,s=!1,r=!1,o=new oi,a=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){let m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let T=r?0:n,R=T*4,E=p.clippingState||null;c.value=E,E=h(m,d,R,u);for(let y=0;y!==R;++y)E[y]=t[y];p.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,u,m){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=u+x*4,T=d.matrixWorldInverse;a.getNormalMatrix(T),(g===null||g.length<p)&&(g=new Float32Array(p));for(let R=0,E=u;R!==x;++R,E+=4)o.copy(f[R]).applyMatrix4(T,a),o.normal.toArray(g,E),g[E+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function l0(i){let e=new WeakMap;function t(o,a){return a===Sa?o.mapping=gs:a===Ta&&(o.mapping=ys),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Sa||a===Ta)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Wo(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var js=4,Fu=[.125,.215,.35,.446,.526,.582],Ts=20,Uc=new Or,Uu=new Je,Oc=null,kc=0,zc=0,Gc=!1,Ss=(1+Math.sqrt(5))/2,Js=1/Ss,Ou=[new _(-Ss,Js,0),new _(Ss,Js,0),new _(-Js,0,Ss),new _(Js,0,Ss),new _(0,Ss,-Js),new _(0,Ss,Js),new _(-1,1,-1),new _(1,1,-1),new _(-1,1,1),new _(1,1,1)],al=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Oc=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),zc=this._renderer.getActiveMipmapLevel(),Gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Oc,kc,zc),this._renderer.xr.enabled=Gc,e.scissorTest=!1,rl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gs||e.mapping===ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Oc=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),zc=this._renderer.getActiveMipmapLevel(),Gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ei,minFilter:ei,generateMipmaps:!1,type:Ks,format:Yn,colorSpace:us,depthBuffer:!1},s=ku(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ku(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=c0(r)),this._blurMaterial=h0(r,e,t)}return s}_compileMaterial(e){let t=new L(this._lodPlanes[0],e);this._renderer.compile(t,Uc)}_sceneToCubeUV(e,t,n,s){let a=new gn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Uu),h.toneMapping=Ii,h.autoClear=!1;let u=new xe({name:"PMREM.Background",side:Mn,depthWrite:!1,depthTest:!1}),m=new L(new _e,u),x=!1,g=e.background;g?g.isColor&&(u.color.copy(g),e.background=null,x=!0):(u.color.copy(Uu),x=!0);for(let p=0;p<6;p++){let T=p%3;T===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):T===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let R=this._cubeSize;rl(s,T*R,p>2?R:0,R,R),h.setRenderTarget(s),x&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===gs||e.mapping===ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new L(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;rl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Uc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ou[(s-r-1)%Ou.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new L(this._lodPlanes[s],l),d=l.uniforms,u=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Ts-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Ts;g>Ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ts}`);let p=[],T=0;for(let D=0;D<Ts;++D){let P=D/x,M=Math.exp(-P*P/2);p.push(M),D===0?T+=M:D<g&&(T+=2*M)}for(let D=0;D<p.length;D++)p[D]=p[D]/T;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:R}=this;d.dTheta.value=m,d.mipInt.value=R-n;let E=this._sizeLods[s],y=3*E*(s>R-js?s-R+js:0),b=4*(this._cubeSize-E);rl(t,y,b,3*E,2*E),c.setRenderTarget(t),c.render(f,Uc)}};function c0(i){let e=[],t=[],n=[],s=i,r=i-js+1+Fu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-js?c=Fu[o-i+js-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,m=6,x=3,g=2,p=1,T=new Float32Array(x*m*u),R=new Float32Array(g*m*u),E=new Float32Array(p*m*u);for(let b=0;b<u;b++){let D=b%3*2/3-1,P=b>2?0:-1,M=[D,P,0,D+2/3,P,0,D+2/3,P+1,0,D,P,0,D+2/3,P+1,0,D,P+1,0];T.set(M,x*m*b),R.set(d,g*m*b);let v=[b,b,b,b,b,b];E.set(v,p*m*b)}let y=new an;y.setAttribute("position",new Un(T,x)),y.setAttribute("uv",new Un(R,g)),y.setAttribute("faceIndex",new Un(E,p)),e.push(y),s>js&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ku(i,e,t){let n=new li(i,e,t);return n.texture.mapping=zr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function h0(i,e,t){let n=new Float32Array(Ts),s=new _(0,1,0);return new ni({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function zu(){return new ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Gu(){return new ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function jc(){return`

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
	`}function u0(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Sa||c===Ta,h=c===gs||c===ys;if(l||h){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new al(i)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return l&&u&&u.height>0||h&&u&&s(u)?(t===null&&(t=new al(i)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function d0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&_s("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function f0(i,e,t,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let u=r.get(d);u&&(e.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let u in d)e.update(d[u],i.ARRAY_BUFFER)}function l(f){let d=[],u=f.index,m=f.attributes.position,x=0;if(u!==null){let T=u.array;x=u.version;for(let R=0,E=T.length;R<E;R+=3){let y=T[R+0],b=T[R+1],D=T[R+2];d.push(y,b,b,D,D,y)}}else if(m!==void 0){let T=m.array;x=m.version;for(let R=0,E=T.length/3-1;R<E;R+=3){let y=R+0,b=R+1,D=R+2;d.push(y,b,b,D,D,y)}}else return;let g=new(Dc(d)?Tr:Sr)(d,1);g.version=x;let p=r.get(f);p&&e.remove(p),r.set(f,g)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function p0(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*o),t.update(u,n,1)}function l(d,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,d*o,m),t.update(u,n,m))}function h(d,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=u[p];t.update(g,n,1)}function f(d,u,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,u[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,r,d,0,x,0,m);let p=0;for(let T=0;T<m;T++)p+=u[T]*x[T];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function m0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function g0(i,e,t){let n=new WeakMap,s=new Vt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let M=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],R=0;u===!0&&(R=1),m===!0&&(R=2),x===!0&&(R=3);let E=a.attributes.position.count*R,y=1;E>e.maxTextureSize&&(y=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let b=new Float32Array(E*y*4*f),D=new Er(b,E,y,f);D.type=ui,D.needsUpdate=!0;let P=R*4;for(let v=0;v<f;v++){let B=g[v],K=p[v],q=T[v],A=E*y*4*v;for(let F=0;F<B.count;F++){let O=F*P;u===!0&&(s.fromBufferAttribute(B,F),b[A+O+0]=s.x,b[A+O+1]=s.y,b[A+O+2]=s.z,b[A+O+3]=0),m===!0&&(s.fromBufferAttribute(K,F),b[A+O+4]=s.x,b[A+O+5]=s.y,b[A+O+6]=s.z,b[A+O+7]=0),x===!0&&(s.fromBufferAttribute(q,F),b[A+O+8]=s.x,b[A+O+9]=s.y,b[A+O+10]=s.z,b[A+O+11]=q.itemSize===4?s.w:1)}}d={count:f,texture:D,size:new Le(E,y)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let u=0;for(let x=0;x<l.length;x++)u+=l[x];let m=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function y0(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var ad=new An,Vu=new Ir(1,1),ld=new Er,cd=new Go,hd=new br,Wu=[],Xu=[],Yu=new Float32Array(16),qu=new Float32Array(9),Zu=new Float32Array(4);function er(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Wu[s];if(r===void 0&&(r=new Float32Array(s),Wu[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function cl(i,e){let t=Xu[e];t===void 0&&(t=new Int32Array(e),Xu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function x0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2fv(this.addr,e),nn(t,e)}}function E0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;i.uniform3fv(this.addr,e),nn(t,e)}}function v0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4fv(this.addr,e),nn(t,e)}}function M0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Zu.set(n),i.uniformMatrix2fv(this.addr,!1,Zu),nn(t,n)}}function S0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;qu.set(n),i.uniformMatrix3fv(this.addr,!1,qu),nn(t,n)}}function T0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Yu.set(n),i.uniformMatrix4fv(this.addr,!1,Yu),nn(t,n)}}function w0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function b0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2iv(this.addr,e),nn(t,e)}}function R0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3iv(this.addr,e),nn(t,e)}}function A0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4iv(this.addr,e),nn(t,e)}}function C0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function I0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2uiv(this.addr,e),nn(t,e)}}function P0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3uiv(this.addr,e),nn(t,e)}}function D0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4uiv(this.addr,e),nn(t,e)}}function L0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Vu.compareFunction=Ic,r=Vu):r=ad,t.setTexture2D(e||r,s)}function H0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||cd,s)}function B0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||hd,s)}function N0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ld,s)}function F0(i){switch(i){case 5126:return x0;case 35664:return _0;case 35665:return E0;case 35666:return v0;case 35674:return M0;case 35675:return S0;case 35676:return T0;case 5124:case 35670:return w0;case 35667:case 35671:return b0;case 35668:case 35672:return R0;case 35669:case 35673:return A0;case 5125:return C0;case 36294:return I0;case 36295:return P0;case 36296:return D0;case 35678:case 36198:case 36298:case 36306:case 35682:return L0;case 35679:case 36299:case 36307:return H0;case 35680:case 36300:case 36308:case 36293:return B0;case 36289:case 36303:case 36311:case 36292:return N0}}function U0(i,e){i.uniform1fv(this.addr,e)}function O0(i,e){let t=er(e,this.size,2);i.uniform2fv(this.addr,t)}function k0(i,e){let t=er(e,this.size,3);i.uniform3fv(this.addr,t)}function z0(i,e){let t=er(e,this.size,4);i.uniform4fv(this.addr,t)}function G0(i,e){let t=er(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function V0(i,e){let t=er(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function W0(i,e){let t=er(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function X0(i,e){i.uniform1iv(this.addr,e)}function Y0(i,e){i.uniform2iv(this.addr,e)}function q0(i,e){i.uniform3iv(this.addr,e)}function Z0(i,e){i.uniform4iv(this.addr,e)}function $0(i,e){i.uniform1uiv(this.addr,e)}function K0(i,e){i.uniform2uiv(this.addr,e)}function J0(i,e){i.uniform3uiv(this.addr,e)}function j0(i,e){i.uniform4uiv(this.addr,e)}function Q0(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ad,r[o])}function eg(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||cd,r[o])}function tg(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||hd,r[o])}function ng(i,e,t){let n=this.cache,s=e.length,r=cl(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ld,r[o])}function ig(i){switch(i){case 5126:return U0;case 35664:return O0;case 35665:return k0;case 35666:return z0;case 35674:return G0;case 35675:return V0;case 35676:return W0;case 5124:case 35670:return X0;case 35667:case 35671:return Y0;case 35668:case 35672:return q0;case 35669:case 35673:return Z0;case 5125:return $0;case 36294:return K0;case 36295:return J0;case 36296:return j0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return ng}}var Wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=F0(t.type)}},Xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ig(t.type)}},Yc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Vc=/(\w+)(\])?(\[|\.)?/g;function $u(i,e){i.seq.push(e),i.map[e.id]=e}function sg(i,e,t){let n=i.name,s=n.length;for(Vc.lastIndex=0;;){let r=Vc.exec(n),o=Vc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){$u(t,l===void 0?new Wc(a,i,e):new Xc(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Yc(a),$u(t,f)),t=f}}}var Qs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);sg(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Ku(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var rg=37297,og=0;function ag(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ju=new st;function lg(i){St._getMatrix(Ju,St.workingColorSpace,i);let e=`mat3( ${Ju.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(i)){case gr:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ju(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+ag(i.getShaderSource(e),o)}else return s}function cg(i,e){let t=lg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function hg(i,e){let t;switch(e){case fu:t="Linear";break;case pu:t="Reinhard";break;case mu:t="Cineon";break;case Ma:t="ACESFilmic";break;case yu:t="AgX";break;case xu:t="Neutral";break;case gu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ol=new _;function ug(){St.getLuminanceCoefficients(ol);let i=ol.x.toFixed(4),e=ol.y.toFixed(4),t=ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function fg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function pg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function $r(i){return i!==""}function Qu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ed(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function qc(i){return i.replace(mg,yg)}var gg=new Map;function yg(i,e){let t=lt[e];if(t===void 0){let n=gg.get(e);if(n!==void 0)t=lt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return qc(t)}var xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function td(i){return i.replace(xg,_g)}function _g(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nd(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Eg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Yh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ci&&(e="SHADOWMAP_TYPE_VSM"),e}function vg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gs:case ys:e="ENVMAP_TYPE_CUBE";break;case zr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Mg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ys:e="ENVMAP_MODE_REFRACTION";break}return e}function Sg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case yc:e="ENVMAP_BLENDING_MULTIPLY";break;case uu:e="ENVMAP_BLENDING_MIX";break;case du:e="ENVMAP_BLENDING_ADD";break}return e}function Tg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function wg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Eg(t),l=vg(t),h=Mg(t),f=Sg(t),d=Tg(t),u=dg(t),m=fg(r),x=s.createProgram(),g,p,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter($r).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter($r).join(`
`),p.length>0&&(p+=`
`)):(g=[nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),p=[nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?lt.tonemapping_pars_fragment:"",t.toneMapping!==Ii?hg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,cg("linearToOutputTexel",t.outputColorSpace),ug(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($r).join(`
`)),o=qc(o),o=Qu(o,t),o=ed(o,t),a=qc(a),a=Qu(a,t),a=ed(a,t),o=td(o),a=td(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let R=T+g+o,E=T+p+a,y=Ku(s,s.VERTEX_SHADER,R),b=Ku(s,s.FRAGMENT_SHADER,E);s.attachShader(x,y),s.attachShader(x,b),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function D(B){if(i.debug.checkShaderErrors){let K=s.getProgramInfoLog(x).trim(),q=s.getShaderInfoLog(y).trim(),A=s.getShaderInfoLog(b).trim(),F=!0,O=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,y,b);else{let Y=ju(s,y,"vertex"),z=ju(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+K+`
`+Y+`
`+z)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(q===""||A==="")&&(O=!1);O&&(B.diagnostics={runnable:F,programLog:K,vertexShader:{log:q,prefix:g},fragmentShader:{log:A,prefix:p}})}s.deleteShader(y),s.deleteShader(b),P=new Qs(s,x),M=pg(s,x)}let P;this.getUniforms=function(){return P===void 0&&D(this),P};let M;this.getAttributes=function(){return M===void 0&&D(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,rg)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=og++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=b,this}var bg=0,Zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $c(e),t.set(e,n)),n}},$c=class{constructor(e){this.id=bg++,this.code=e,this.usedTimes=0}};function Rg(i,e,t,n,s,r,o){let a=new Mr,c=new Zc,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,v,B,K,q){let A=K.fog,F=q.geometry,O=M.isMeshStandardMaterial?K.environment:null,Y=(M.isMeshStandardMaterial?t:e).get(M.envMap||O),z=Y&&Y.mapping===zr?Y.image.height:null,ne=m[M.type];M.precision!==null&&(u=s.getMaxPrecision(M.precision),u!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",u,"instead."));let le=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ie=le!==void 0?le.length:0,he=0;F.morphAttributes.position!==void 0&&(he=1),F.morphAttributes.normal!==void 0&&(he=2),F.morphAttributes.color!==void 0&&(he=3);let ae,X,Z,ee;if(ne){let De=di[ne];ae=De.vertexShader,X=De.fragmentShader}else ae=M.vertexShader,X=M.fragmentShader,c.update(M),Z=c.getVertexShaderID(M),ee=c.getFragmentShaderID(M);let ce=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),ve=q.isInstancedMesh===!0,we=q.isBatchedMesh===!0,et=!!M.map,Ge=!!M.matcap,ze=!!Y,N=!!M.aoMap,Ut=!!M.lightMap,je=!!M.bumpMap,rt=!!M.normalMap,Fe=!!M.displacementMap,xt=!!M.emissiveMap,Ne=!!M.metalnessMap,C=!!M.roughnessMap,S=M.anisotropy>0,G=M.clearcoat>0,re=M.dispersion>0,fe=M.iridescence>0,se=M.sheen>0,Ue=M.transmission>0,Ee=S&&!!M.anisotropyMap,Re=G&&!!M.clearcoatMap,dt=G&&!!M.clearcoatNormalMap,ye=G&&!!M.clearcoatRoughnessMap,Ce=fe&&!!M.iridescenceMap,Xe=fe&&!!M.iridescenceThicknessMap,We=se&&!!M.sheenColorMap,Ae=se&&!!M.sheenRoughnessMap,ft=!!M.specularMap,tt=!!M.specularColorMap,pe=!!M.specularIntensityMap,I=Ue&&!!M.transmissionMap,te=Ue&&!!M.thicknessMap,V=!!M.gradientMap,$=!!M.alphaMap,ue=M.alphaTest>0,oe=!!M.alphaHash,Pe=!!M.extensions,Ve=Ii;M.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Ve=i.toneMapping);let ot={shaderID:ne,shaderType:M.type,shaderName:M.name,vertexShader:ae,fragmentShader:X,defines:M.defines,customVertexShaderID:Z,customFragmentShaderID:ee,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:u,batching:we,batchingColor:we&&q._colorsTexture!==null,instancing:ve,instancingColor:ve&&q.instanceColor!==null,instancingMorph:ve&&q.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:us,alphaToCoverage:!!M.alphaToCoverage,map:et,matcap:Ge,envMap:ze,envMapMode:ze&&Y.mapping,envMapCubeUVHeight:z,aoMap:N,lightMap:Ut,bumpMap:je,normalMap:rt,displacementMap:d&&Fe,emissiveMap:xt,normalMapObjectSpace:rt&&M.normalMapType===Mu,normalMapTangentSpace:rt&&M.normalMapType===Cc,metalnessMap:Ne,roughnessMap:C,anisotropy:S,anisotropyMap:Ee,clearcoat:G,clearcoatMap:Re,clearcoatNormalMap:dt,clearcoatRoughnessMap:ye,dispersion:re,iridescence:fe,iridescenceMap:Ce,iridescenceThicknessMap:Xe,sheen:se,sheenColorMap:We,sheenRoughnessMap:Ae,specularMap:ft,specularColorMap:tt,specularIntensityMap:pe,transmission:Ue,transmissionMap:I,thicknessMap:te,gradientMap:V,opaque:M.transparent===!1&&M.blending===ls&&M.alphaToCoverage===!1,alphaMap:$,alphaTest:ue,alphaHash:oe,combine:M.combine,mapUv:et&&x(M.map.channel),aoMapUv:N&&x(M.aoMap.channel),lightMapUv:Ut&&x(M.lightMap.channel),bumpMapUv:je&&x(M.bumpMap.channel),normalMapUv:rt&&x(M.normalMap.channel),displacementMapUv:Fe&&x(M.displacementMap.channel),emissiveMapUv:xt&&x(M.emissiveMap.channel),metalnessMapUv:Ne&&x(M.metalnessMap.channel),roughnessMapUv:C&&x(M.roughnessMap.channel),anisotropyMapUv:Ee&&x(M.anisotropyMap.channel),clearcoatMapUv:Re&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:dt&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Xe&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:We&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&x(M.sheenRoughnessMap.channel),specularMapUv:ft&&x(M.specularMap.channel),specularColorMapUv:tt&&x(M.specularColorMap.channel),specularIntensityMapUv:pe&&x(M.specularIntensityMap.channel),transmissionMapUv:I&&x(M.transmissionMap.channel),thicknessMapUv:te&&x(M.thicknessMap.channel),alphaMapUv:$&&x(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(rt||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!F.attributes.uv&&(et||$),fog:!!A,useFog:M.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Se,skinning:q.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:he,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ve,decodeVideoTexture:et&&M.map.isVideoTexture===!0&&St.getTransfer(M.map.colorSpace)===It,decodeVideoTextureEmissive:xt&&M.emissiveMap.isVideoTexture===!0&&St.getTransfer(M.emissiveMap.colorSpace)===It,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ut,flipSided:M.side===Mn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Pe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&M.extensions.multiDraw===!0||we)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ot.vertexUv1s=l.has(1),ot.vertexUv2s=l.has(2),ot.vertexUv3s=l.has(3),l.clear(),ot}function p(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let B in M.defines)v.push(B),v.push(M.defines[B]);return M.isRawShaderMaterial===!1&&(T(v,M),R(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function T(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function R(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function E(M){let v=m[M.type],B;if(v){let K=di[v];B=Bu.clone(K.uniforms)}else B=M.uniforms;return B}function y(M,v){let B;for(let K=0,q=h.length;K<q;K++){let A=h[K];if(A.cacheKey===v){B=A,++B.usedTimes;break}}return B===void 0&&(B=new wg(i,v,M,r),h.push(B)),B}function b(M){if(--M.usedTimes===0){let v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function D(M){c.remove(M)}function P(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:E,acquireProgram:y,releaseProgram:b,releaseShaderCache:D,programs:h,dispose:P}}function Ag(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Cg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function id(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function sd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,d,u,m,x,g){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:m,renderOrder:f.renderOrder,z:x,group:g},i[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=x,p.group=g),e++,p}function a(f,d,u,m,x,g){let p=o(f,d,u,m,x,g);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):t.push(p)}function c(f,d,u,m,x,g){let p=o(f,d,u,m,x,g);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):t.unshift(p)}function l(f,d){t.length>1&&t.sort(f||Cg),n.length>1&&n.sort(d||id),s.length>1&&s.sort(d||id)}function h(){for(let f=e,d=i.length;f<d;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Ig(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new sd,i.set(n,[o])):s>=r.length?(o=new sd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Pg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new _,color:new Je};break;case"SpotLight":t={position:new _,direction:new _,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new _,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new _,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new _,halfWidth:new _,halfHeight:new _};break}return i[e.id]=t,t}}}function Dg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Lg=0;function Hg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Bg(i){let e=new Pg,t=Dg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new _);let s=new _,r=new Gt,o=new Gt;function a(l){let h=0,f=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let u=0,m=0,x=0,g=0,p=0,T=0,R=0,E=0,y=0,b=0,D=0;l.sort(Hg);for(let M=0,v=l.length;M<v;M++){let B=l[M],K=B.color,q=B.intensity,A=B.distance,F=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)h+=K.r*q,f+=K.g*q,d+=K.b*q;else if(B.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(B.sh.coefficients[O],q);D++}else if(B.isDirectionalLight){let O=e.get(B);if(O.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let Y=B.shadow,z=t.get(B);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,n.directionalShadow[u]=z,n.directionalShadowMap[u]=F,n.directionalShadowMatrix[u]=B.shadow.matrix,T++}n.directional[u]=O,u++}else if(B.isSpotLight){let O=e.get(B);O.position.setFromMatrixPosition(B.matrixWorld),O.color.copy(K).multiplyScalar(q),O.distance=A,O.coneCos=Math.cos(B.angle),O.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),O.decay=B.decay,n.spot[x]=O;let Y=B.shadow;if(B.map&&(n.spotLightMap[y]=B.map,y++,Y.updateMatrices(B),B.castShadow&&b++),n.spotLightMatrix[x]=Y.matrix,B.castShadow){let z=t.get(B);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=F,E++}x++}else if(B.isRectAreaLight){let O=e.get(B);O.color.copy(K).multiplyScalar(q),O.halfWidth.set(B.width*.5,0,0),O.halfHeight.set(0,B.height*.5,0),n.rectArea[g]=O,g++}else if(B.isPointLight){let O=e.get(B);if(O.color.copy(B.color).multiplyScalar(B.intensity),O.distance=B.distance,O.decay=B.decay,B.castShadow){let Y=B.shadow,z=t.get(B);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,z.shadowCameraNear=Y.camera.near,z.shadowCameraFar=Y.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=B.shadow.matrix,R++}n.point[m]=O,m++}else if(B.isHemisphereLight){let O=e.get(B);O.skyColor.copy(B.color).multiplyScalar(q),O.groundColor.copy(B.groundColor).multiplyScalar(q),n.hemi[p]=O,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==u||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==T||P.numPointShadows!==R||P.numSpotShadows!==E||P.numSpotMaps!==y||P.numLightProbes!==D)&&(n.directional.length=u,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=R,n.pointShadowMap.length=R,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=R,n.spotLightMatrix.length=E+y-b,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=D,P.directionalLength=u,P.pointLength=m,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=T,P.numPointShadows=R,P.numSpotShadows=E,P.numSpotMaps=y,P.numLightProbes=D,n.version=Lg++)}function c(l,h){let f=0,d=0,u=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,T=l.length;p<T;p++){let R=l[p];if(R.isDirectionalLight){let E=n.directional[f];E.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),f++}else if(R.isSpotLight){let E=n.spot[u];E.position.setFromMatrixPosition(R.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),u++}else if(R.isRectAreaLight){let E=n.rectArea[m];E.position.setFromMatrixPosition(R.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(R.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(R.width*.5,0,0),E.halfHeight.set(0,R.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),m++}else if(R.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(R.matrixWorld),E.position.applyMatrix4(g),d++}else if(R.isHemisphereLight){let E=n.hemi[x];E.direction.setFromMatrixPosition(R.matrixWorld),E.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function rd(i){let e=new Bg(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ng(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new rd(i),e.set(s,[a])):r>=o.length?(a=new rd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Fg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ug=`uniform sampler2D shadow_pass;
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
}`;function Og(i,e,t){let n=new Xs,s=new Le,r=new Le,o=new Vt,a=new na({depthPacking:vu}),c=new ia,l={},h=t.maxTextureSize,f={[Ti]:Mn,[Mn]:Ti,[ut]:ut},d=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:Fg,fragmentShader:Ug}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new an;m.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new L(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pc;let p=this.type;this.render=function(b,D,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let M=i.getRenderTarget(),v=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),K=i.state;K.setBlending(Ci),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let q=p!==ci&&this.type===ci,A=p===ci&&this.type!==ci;for(let F=0,O=b.length;F<O;F++){let Y=b[F],z=Y.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let ne=z.getFrameExtents();if(s.multiply(ne),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,z.mapSize.y=r.y)),z.map===null||q===!0||A===!0){let ie=this.type!==ci?{minFilter:Vn,magFilter:Vn}:{};z.map!==null&&z.map.dispose(),z.map=new li(s.x,s.y,ie),z.map.texture.name=Y.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let le=z.getViewportCount();for(let ie=0;ie<le;ie++){let he=z.getViewport(ie);o.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),K.viewport(o),z.updateMatrices(Y,ie),n=z.getFrustum(),E(D,P,z.camera,Y,this.type)}z.isPointLightShadow!==!0&&this.type===ci&&T(z,P),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(M,v,B)};function T(b,D){let P=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new li(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(D,null,P,d,x,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(D,null,P,u,x,null)}function R(b,D,P,M){let v=null,B=P.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(B!==void 0)v=B;else if(v=P.isPointLight===!0?c:a,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let K=v.uuid,q=D.uuid,A=l[K];A===void 0&&(A={},l[K]=A);let F=A[q];F===void 0&&(F=v.clone(),A[q]=F,D.addEventListener("dispose",y)),v=F}if(v.visible=D.visible,v.wireframe=D.wireframe,M===ci?v.side=D.shadowSide!==null?D.shadowSide:D.side:v.side=D.shadowSide!==null?D.shadowSide:f[D.side],v.alphaMap=D.alphaMap,v.alphaTest=D.alphaTest,v.map=D.map,v.clipShadows=D.clipShadows,v.clippingPlanes=D.clippingPlanes,v.clipIntersection=D.clipIntersection,v.displacementMap=D.displacementMap,v.displacementScale=D.displacementScale,v.displacementBias=D.displacementBias,v.wireframeLinewidth=D.wireframeLinewidth,v.linewidth=D.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let K=i.properties.get(v);K.light=P}return v}function E(b,D,P,M,v){if(b.visible===!1)return;if(b.layers.test(D.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&v===ci)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld);let q=e.update(b),A=b.material;if(Array.isArray(A)){let F=q.groups;for(let O=0,Y=F.length;O<Y;O++){let z=F[O],ne=A[z.materialIndex];if(ne&&ne.visible){let le=R(b,ne,M,v);b.onBeforeShadow(i,b,D,P,q,le,z),i.renderBufferDirect(P,null,q,le,b,z),b.onAfterShadow(i,b,D,P,q,le,z)}}}else if(A.visible){let F=R(b,A,M,v);b.onBeforeShadow(i,b,D,P,q,F,null),i.renderBufferDirect(P,null,q,F,b,null),b.onAfterShadow(i,b,D,P,q,F,null)}}let K=b.children;for(let q=0,A=K.length;q<A;q++)E(K[q],D,P,M,v)}function y(b){b.target.removeEventListener("dispose",y);for(let P in l){let M=l[P],v=b.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var kg={[ma]:ga,[ya]:Ea,[xa]:va,[cs]:_a,[ga]:ma,[Ea]:ya,[va]:xa,[_a]:cs};function zg(i,e){function t(){let I=!1,te=new Vt,V=null,$=new Vt(0,0,0,0);return{setMask:function(ue){V!==ue&&!I&&(i.colorMask(ue,ue,ue,ue),V=ue)},setLocked:function(ue){I=ue},setClear:function(ue,oe,Pe,Ve,ot){ot===!0&&(ue*=Ve,oe*=Ve,Pe*=Ve),te.set(ue,oe,Pe,Ve),$.equals(te)===!1&&(i.clearColor(ue,oe,Pe,Ve),$.copy(te))},reset:function(){I=!1,V=null,$.set(-1,0,0,0)}}}function n(){let I=!1,te=!1,V=null,$=null,ue=null;return{setReversed:function(oe){if(te!==oe){let Pe=e.get("EXT_clip_control");te?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT);let Ve=ue;ue=null,this.setClear(Ve)}te=oe},getReversed:function(){return te},setTest:function(oe){oe?ce(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(oe){V!==oe&&!I&&(i.depthMask(oe),V=oe)},setFunc:function(oe){if(te&&(oe=kg[oe]),$!==oe){switch(oe){case ma:i.depthFunc(i.NEVER);break;case ga:i.depthFunc(i.ALWAYS);break;case ya:i.depthFunc(i.LESS);break;case cs:i.depthFunc(i.LEQUAL);break;case xa:i.depthFunc(i.EQUAL);break;case _a:i.depthFunc(i.GEQUAL);break;case Ea:i.depthFunc(i.GREATER);break;case va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$=oe}},setLocked:function(oe){I=oe},setClear:function(oe){ue!==oe&&(te&&(oe=1-oe),i.clearDepth(oe),ue=oe)},reset:function(){I=!1,V=null,$=null,ue=null,te=!1}}}function s(){let I=!1,te=null,V=null,$=null,ue=null,oe=null,Pe=null,Ve=null,ot=null;return{setTest:function(De){I||(De?ce(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(De){te!==De&&!I&&(i.stencilMask(De),te=De)},setFunc:function(De,it,at){(V!==De||$!==it||ue!==at)&&(i.stencilFunc(De,it,at),V=De,$=it,ue=at)},setOp:function(De,it,at){(oe!==De||Pe!==it||Ve!==at)&&(i.stencilOp(De,it,at),oe=De,Pe=it,Ve=at)},setLocked:function(De){I=De},setClear:function(De){ot!==De&&(i.clearStencil(De),ot=De)},reset:function(){I=!1,te=null,V=null,$=null,ue=null,oe=null,Pe=null,Ve=null,ot=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},d=new WeakMap,u=[],m=null,x=!1,g=null,p=null,T=null,R=null,E=null,y=null,b=null,D=new Je(0,0,0),P=0,M=!1,v=null,B=null,K=null,q=null,A=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Y=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=Y>=1):z.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=Y>=2);let ne=null,le={},ie=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),ae=new Vt().fromArray(ie),X=new Vt().fromArray(he);function Z(I,te,V,$){let ue=new Uint8Array(4),oe=i.createTexture();i.bindTexture(I,oe),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<V;Pe++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,$,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(te+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return oe}let ee={};ee[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),ee[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ee[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(i.DEPTH_TEST),o.setFunc(cs),je(!1),rt(fc),ce(i.CULL_FACE),N(Ci);function ce(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Se(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function ve(I,te){return f[I]!==te?(i.bindFramebuffer(I,te),f[I]=te,I===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=te),I===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=te),!0):!1}function we(I,te){let V=u,$=!1;if(I){V=d.get(te),V===void 0&&(V=[],d.set(te,V));let ue=I.textures;if(V.length!==ue.length||V[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Pe=ue.length;oe<Pe;oe++)V[oe]=i.COLOR_ATTACHMENT0+oe;V.length=ue.length,$=!0}}else V[0]!==i.BACK&&(V[0]=i.BACK,$=!0);$&&i.drawBuffers(V)}function et(I){return m!==I?(i.useProgram(I),m=I,!0):!1}let Ge={[Vi]:i.FUNC_ADD,[Zh]:i.FUNC_SUBTRACT,[$h]:i.FUNC_REVERSE_SUBTRACT};Ge[Kh]=i.MIN,Ge[Jh]=i.MAX;let ze={[jh]:i.ZERO,[Qh]:i.ONE,[eu]:i.SRC_COLOR,[Ho]:i.SRC_ALPHA,[ou]:i.SRC_ALPHA_SATURATE,[su]:i.DST_COLOR,[nu]:i.DST_ALPHA,[tu]:i.ONE_MINUS_SRC_COLOR,[Bo]:i.ONE_MINUS_SRC_ALPHA,[ru]:i.ONE_MINUS_DST_COLOR,[iu]:i.ONE_MINUS_DST_ALPHA,[au]:i.CONSTANT_COLOR,[lu]:i.ONE_MINUS_CONSTANT_COLOR,[cu]:i.CONSTANT_ALPHA,[hu]:i.ONE_MINUS_CONSTANT_ALPHA};function N(I,te,V,$,ue,oe,Pe,Ve,ot,De){if(I===Ci){x===!0&&(Se(i.BLEND),x=!1);return}if(x===!1&&(ce(i.BLEND),x=!0),I!==qh){if(I!==g||De!==M){if((p!==Vi||E!==Vi)&&(i.blendEquation(i.FUNC_ADD),p=Vi,E=Vi),De)switch(I){case ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case be:i.blendFunc(i.ONE,i.ONE);break;case mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case be:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}T=null,R=null,y=null,b=null,D.set(0,0,0),P=0,g=I,M=De}return}ue=ue||te,oe=oe||V,Pe=Pe||$,(te!==p||ue!==E)&&(i.blendEquationSeparate(Ge[te],Ge[ue]),p=te,E=ue),(V!==T||$!==R||oe!==y||Pe!==b)&&(i.blendFuncSeparate(ze[V],ze[$],ze[oe],ze[Pe]),T=V,R=$,y=oe,b=Pe),(Ve.equals(D)===!1||ot!==P)&&(i.blendColor(Ve.r,Ve.g,Ve.b,ot),D.copy(Ve),P=ot),g=I,M=!1}function Ut(I,te){I.side===ut?Se(i.CULL_FACE):ce(i.CULL_FACE);let V=I.side===Mn;te&&(V=!V),je(V),I.blending===ls&&I.transparent===!1?N(Ci):N(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let $=I.stencilWrite;a.setTest($),$&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),xt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function je(I){v!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),v=I)}function rt(I){I!==Wh?(ce(i.CULL_FACE),I!==B&&(I===fc?i.cullFace(i.BACK):I===Xh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),B=I}function Fe(I){I!==K&&(O&&i.lineWidth(I),K=I)}function xt(I,te,V){I?(ce(i.POLYGON_OFFSET_FILL),(q!==te||A!==V)&&(i.polygonOffset(te,V),q=te,A=V)):Se(i.POLYGON_OFFSET_FILL)}function Ne(I){I?ce(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function C(I){I===void 0&&(I=i.TEXTURE0+F-1),ne!==I&&(i.activeTexture(I),ne=I)}function S(I,te,V){V===void 0&&(ne===null?V=i.TEXTURE0+F-1:V=ne);let $=le[V];$===void 0&&($={type:void 0,texture:void 0},le[V]=$),($.type!==I||$.texture!==te)&&(ne!==V&&(i.activeTexture(V),ne=V),i.bindTexture(I,te||ee[I]),$.type=I,$.texture=te)}function G(){let I=le[ne];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function re(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function fe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function se(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ue(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ee(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Re(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function dt(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ye(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ce(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Xe(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function We(I){ae.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),ae.copy(I))}function Ae(I){X.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),X.copy(I))}function ft(I,te){let V=l.get(te);V===void 0&&(V=new WeakMap,l.set(te,V));let $=V.get(I);$===void 0&&($=i.getUniformBlockIndex(te,I.name),V.set(I,$))}function tt(I,te){let $=l.get(te).get(I);c.get(te)!==$&&(i.uniformBlockBinding(te,$,I.__bindingPointIndex),c.set(te,$))}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ne=null,le={},f={},d=new WeakMap,u=[],m=null,x=!1,g=null,p=null,T=null,R=null,E=null,y=null,b=null,D=new Je(0,0,0),P=0,M=!1,v=null,B=null,K=null,q=null,A=null,ae.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:Se,bindFramebuffer:ve,drawBuffers:we,useProgram:et,setBlending:N,setMaterial:Ut,setFlipSided:je,setCullFace:rt,setLineWidth:Fe,setPolygonOffset:xt,setScissorTest:Ne,activeTexture:C,bindTexture:S,unbindTexture:G,compressedTexImage2D:re,compressedTexImage3D:fe,texImage2D:Ce,texImage3D:Xe,updateUBOMapping:ft,uniformBlockBinding:tt,texStorage2D:dt,texStorage3D:ye,texSubImage2D:se,texSubImage3D:Ue,compressedTexSubImage2D:Ee,compressedTexSubImage3D:Re,scissor:We,viewport:Ae,reset:pe}}function Gg(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Le,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,S){return u?new OffscreenCanvas(C,S):xr("canvas")}function x(C,S,G){let re=1,fe=Ne(C);if((fe.width>G||fe.height>G)&&(re=G/Math.max(fe.width,fe.height)),re<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let se=Math.floor(re*fe.width),Ue=Math.floor(re*fe.height);f===void 0&&(f=m(se,Ue));let Ee=S?m(se,Ue):f;return Ee.width=se,Ee.height=Ue,Ee.getContext("2d").drawImage(C,0,0,se,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+se+"x"+Ue+")."),Ee}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(C,S,G,re,fe=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let se=S;if(S===i.RED&&(G===i.FLOAT&&(se=i.R32F),G===i.HALF_FLOAT&&(se=i.R16F),G===i.UNSIGNED_BYTE&&(se=i.R8)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(se=i.R8UI),G===i.UNSIGNED_SHORT&&(se=i.R16UI),G===i.UNSIGNED_INT&&(se=i.R32UI),G===i.BYTE&&(se=i.R8I),G===i.SHORT&&(se=i.R16I),G===i.INT&&(se=i.R32I)),S===i.RG&&(G===i.FLOAT&&(se=i.RG32F),G===i.HALF_FLOAT&&(se=i.RG16F),G===i.UNSIGNED_BYTE&&(se=i.RG8)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(se=i.RG8UI),G===i.UNSIGNED_SHORT&&(se=i.RG16UI),G===i.UNSIGNED_INT&&(se=i.RG32UI),G===i.BYTE&&(se=i.RG8I),G===i.SHORT&&(se=i.RG16I),G===i.INT&&(se=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(se=i.RGB8UI),G===i.UNSIGNED_SHORT&&(se=i.RGB16UI),G===i.UNSIGNED_INT&&(se=i.RGB32UI),G===i.BYTE&&(se=i.RGB8I),G===i.SHORT&&(se=i.RGB16I),G===i.INT&&(se=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),G===i.UNSIGNED_INT&&(se=i.RGBA32UI),G===i.BYTE&&(se=i.RGBA8I),G===i.SHORT&&(se=i.RGBA16I),G===i.INT&&(se=i.RGBA32I)),S===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),S===i.RGBA){let Ue=fe?gr:St.getTransfer(re);G===i.FLOAT&&(se=i.RGBA32F),G===i.HALF_FLOAT&&(se=i.RGBA16F),G===i.UNSIGNED_BYTE&&(se=Ue===It?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function E(C,S){let G;return C?S===null||S===$i||S===xs?G=i.DEPTH24_STENCIL8:S===ui?G=i.DEPTH32F_STENCIL8:S===$s&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===$i||S===xs?G=i.DEPTH_COMPONENT24:S===ui?G=i.DEPTH_COMPONENT32F:S===$s&&(G=i.DEPTH_COMPONENT16),G}function y(C,S){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Vn&&C.minFilter!==ei?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function b(C){let S=C.target;S.removeEventListener("dispose",b),P(S),S.isVideoTexture&&h.delete(S)}function D(C){let S=C.target;S.removeEventListener("dispose",D),v(S)}function P(C){let S=n.get(C);if(S.__webglInit===void 0)return;let G=C.source,re=d.get(G);if(re){let fe=re[S.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&M(C),Object.keys(re).length===0&&d.delete(G)}n.remove(C)}function M(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let G=C.source,re=d.get(G);delete re[S.__cacheKey],o.memory.textures--}function v(C){let S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(S.__webglFramebuffer[re]))for(let fe=0;fe<S.__webglFramebuffer[re].length;fe++)i.deleteFramebuffer(S.__webglFramebuffer[re][fe]);else i.deleteFramebuffer(S.__webglFramebuffer[re]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[re])}else{if(Array.isArray(S.__webglFramebuffer))for(let re=0;re<S.__webglFramebuffer.length;re++)i.deleteFramebuffer(S.__webglFramebuffer[re]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let re=0;re<S.__webglColorRenderbuffer.length;re++)S.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[re]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let G=C.textures;for(let re=0,fe=G.length;re<fe;re++){let se=n.get(G[re]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),o.memory.textures--),n.remove(G[re])}n.remove(C)}let B=0;function K(){B=0}function q(){let C=B;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),B+=1,C}function A(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function F(C,S){let G=n.get(C);if(C.isVideoTexture&&Fe(C),C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){let re=C.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(G,C,S);return}}t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function O(C,S){let G=n.get(C);if(C.version>0&&G.__version!==C.version){X(G,C,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function Y(C,S){let G=n.get(C);if(C.version>0&&G.__version!==C.version){X(G,C,S);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function z(C,S){let G=n.get(C);if(C.version>0&&G.__version!==C.version){Z(G,C,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}let ne={[No]:i.REPEAT,[Gi]:i.CLAMP_TO_EDGE,[Fo]:i.MIRRORED_REPEAT},le={[Vn]:i.NEAREST,[_u]:i.NEAREST_MIPMAP_NEAREST,[Gr]:i.NEAREST_MIPMAP_LINEAR,[ei]:i.LINEAR,[wa]:i.LINEAR_MIPMAP_NEAREST,[Zi]:i.LINEAR_MIPMAP_LINEAR},ie={[Su]:i.NEVER,[Cu]:i.ALWAYS,[Tu]:i.LESS,[Ic]:i.LEQUAL,[wu]:i.EQUAL,[Au]:i.GEQUAL,[bu]:i.GREATER,[Ru]:i.NOTEQUAL};function he(C,S){if(S.type===ui&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===ei||S.magFilter===wa||S.magFilter===Gr||S.magFilter===Zi||S.minFilter===ei||S.minFilter===wa||S.minFilter===Gr||S.minFilter===Zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ne[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ne[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ne[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,le[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,le[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ie[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Vn||S.minFilter!==Gr&&S.minFilter!==Zi||S.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ae(C,S){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",b));let re=S.source,fe=d.get(re);fe===void 0&&(fe={},d.set(re,fe));let se=A(S);if(se!==C.__cacheKey){fe[se]===void 0&&(fe[se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),fe[se].usedTimes++;let Ue=fe[C.__cacheKey];Ue!==void 0&&(fe[C.__cacheKey].usedTimes--,Ue.usedTimes===0&&M(S)),C.__cacheKey=se,C.__webglTexture=fe[se].texture}return G}function X(C,S,G){let re=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(re=i.TEXTURE_3D);let fe=ae(C,S),se=S.source;t.bindTexture(re,C.__webglTexture,i.TEXTURE0+G);let Ue=n.get(se);if(se.version!==Ue.__version||fe===!0){t.activeTexture(i.TEXTURE0+G);let Ee=St.getPrimaries(St.workingColorSpace),Re=S.colorSpace===Pi?null:St.getPrimaries(S.colorSpace),dt=S.colorSpace===Pi||Ee===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let ye=x(S.image,!1,s.maxTextureSize);ye=xt(S,ye);let Ce=r.convert(S.format,S.colorSpace),Xe=r.convert(S.type),We=R(S.internalFormat,Ce,Xe,S.colorSpace,S.isVideoTexture);he(re,S);let Ae,ft=S.mipmaps,tt=S.isVideoTexture!==!0,pe=Ue.__version===void 0||fe===!0,I=se.dataReady,te=y(S,ye);if(S.isDepthTexture)We=E(S.format===hs,S.type),pe&&(tt?t.texStorage2D(i.TEXTURE_2D,1,We,ye.width,ye.height):t.texImage2D(i.TEXTURE_2D,0,We,ye.width,ye.height,0,Ce,Xe,null));else if(S.isDataTexture)if(ft.length>0){tt&&pe&&t.texStorage2D(i.TEXTURE_2D,te,We,ft[0].width,ft[0].height);for(let V=0,$=ft.length;V<$;V++)Ae=ft[V],tt?I&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,Ae.width,Ae.height,Ce,Xe,Ae.data):t.texImage2D(i.TEXTURE_2D,V,We,Ae.width,Ae.height,0,Ce,Xe,Ae.data);S.generateMipmaps=!1}else tt?(pe&&t.texStorage2D(i.TEXTURE_2D,te,We,ye.width,ye.height),I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye.width,ye.height,Ce,Xe,ye.data)):t.texImage2D(i.TEXTURE_2D,0,We,ye.width,ye.height,0,Ce,Xe,ye.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){tt&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,te,We,ft[0].width,ft[0].height,ye.depth);for(let V=0,$=ft.length;V<$;V++)if(Ae=ft[V],S.format!==Yn)if(Ce!==null)if(tt){if(I)if(S.layerUpdates.size>0){let ue=Fc(Ae.width,Ae.height,S.format,S.type);for(let oe of S.layerUpdates){let Pe=Ae.data.subarray(oe*ue/Ae.data.BYTES_PER_ELEMENT,(oe+1)*ue/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,oe,Ae.width,Ae.height,1,Ce,Pe)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,Ae.width,Ae.height,ye.depth,Ce,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,V,We,Ae.width,Ae.height,ye.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?I&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,Ae.width,Ae.height,ye.depth,Ce,Xe,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,V,We,Ae.width,Ae.height,ye.depth,0,Ce,Xe,Ae.data)}else{tt&&pe&&t.texStorage2D(i.TEXTURE_2D,te,We,ft[0].width,ft[0].height);for(let V=0,$=ft.length;V<$;V++)Ae=ft[V],S.format!==Yn?Ce!==null?tt?I&&t.compressedTexSubImage2D(i.TEXTURE_2D,V,0,0,Ae.width,Ae.height,Ce,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,V,We,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?I&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,Ae.width,Ae.height,Ce,Xe,Ae.data):t.texImage2D(i.TEXTURE_2D,V,We,Ae.width,Ae.height,0,Ce,Xe,Ae.data)}else if(S.isDataArrayTexture)if(tt){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,te,We,ye.width,ye.height,ye.depth),I)if(S.layerUpdates.size>0){let V=Fc(ye.width,ye.height,S.format,S.type);for(let $ of S.layerUpdates){let ue=ye.data.subarray($*V/ye.data.BYTES_PER_ELEMENT,($+1)*V/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,ye.width,ye.height,1,Ce,Xe,ue)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Ce,Xe,ye.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,We,ye.width,ye.height,ye.depth,0,Ce,Xe,ye.data);else if(S.isData3DTexture)tt?(pe&&t.texStorage3D(i.TEXTURE_3D,te,We,ye.width,ye.height,ye.depth),I&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Ce,Xe,ye.data)):t.texImage3D(i.TEXTURE_3D,0,We,ye.width,ye.height,ye.depth,0,Ce,Xe,ye.data);else if(S.isFramebufferTexture){if(pe)if(tt)t.texStorage2D(i.TEXTURE_2D,te,We,ye.width,ye.height);else{let V=ye.width,$=ye.height;for(let ue=0;ue<te;ue++)t.texImage2D(i.TEXTURE_2D,ue,We,V,$,0,Ce,Xe,null),V>>=1,$>>=1}}else if(ft.length>0){if(tt&&pe){let V=Ne(ft[0]);t.texStorage2D(i.TEXTURE_2D,te,We,V.width,V.height)}for(let V=0,$=ft.length;V<$;V++)Ae=ft[V],tt?I&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,Ce,Xe,Ae):t.texImage2D(i.TEXTURE_2D,V,We,Ce,Xe,Ae);S.generateMipmaps=!1}else if(tt){if(pe){let V=Ne(ye);t.texStorage2D(i.TEXTURE_2D,te,We,V.width,V.height)}I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,Xe,ye)}else t.texImage2D(i.TEXTURE_2D,0,We,Ce,Xe,ye);g(S)&&p(re),Ue.__version=se.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Z(C,S,G){if(S.image.length!==6)return;let re=ae(C,S),fe=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);let se=n.get(fe);if(fe.version!==se.__version||re===!0){t.activeTexture(i.TEXTURE0+G);let Ue=St.getPrimaries(St.workingColorSpace),Ee=S.colorSpace===Pi?null:St.getPrimaries(S.colorSpace),Re=S.colorSpace===Pi||Ue===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let dt=S.isCompressedTexture||S.image[0].isCompressedTexture,ye=S.image[0]&&S.image[0].isDataTexture,Ce=[];for(let $=0;$<6;$++)!dt&&!ye?Ce[$]=x(S.image[$],!0,s.maxCubemapSize):Ce[$]=ye?S.image[$].image:S.image[$],Ce[$]=xt(S,Ce[$]);let Xe=Ce[0],We=r.convert(S.format,S.colorSpace),Ae=r.convert(S.type),ft=R(S.internalFormat,We,Ae,S.colorSpace),tt=S.isVideoTexture!==!0,pe=se.__version===void 0||re===!0,I=fe.dataReady,te=y(S,Xe);he(i.TEXTURE_CUBE_MAP,S);let V;if(dt){tt&&pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,te,ft,Xe.width,Xe.height);for(let $=0;$<6;$++){V=Ce[$].mipmaps;for(let ue=0;ue<V.length;ue++){let oe=V[ue];S.format!==Yn?We!==null?tt?I&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue,0,0,oe.width,oe.height,We,oe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue,ft,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue,0,0,oe.width,oe.height,We,Ae,oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue,ft,oe.width,oe.height,0,We,Ae,oe.data)}}}else{if(V=S.mipmaps,tt&&pe){V.length>0&&te++;let $=Ne(Ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,te,ft,$.width,$.height)}for(let $=0;$<6;$++)if(ye){tt?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ce[$].width,Ce[$].height,We,Ae,Ce[$].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,ft,Ce[$].width,Ce[$].height,0,We,Ae,Ce[$].data);for(let ue=0;ue<V.length;ue++){let Pe=V[ue].image[$].image;tt?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue+1,0,0,Pe.width,Pe.height,We,Ae,Pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue+1,ft,Pe.width,Pe.height,0,We,Ae,Pe.data)}}else{tt?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,We,Ae,Ce[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,ft,We,Ae,Ce[$]);for(let ue=0;ue<V.length;ue++){let oe=V[ue];tt?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue+1,0,0,We,Ae,oe.image[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue+1,ft,We,Ae,oe.image[$])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),se.__version=fe.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ee(C,S,G,re,fe,se){let Ue=r.convert(G.format,G.colorSpace),Ee=r.convert(G.type),Re=R(G.internalFormat,Ue,Ee,G.colorSpace),dt=n.get(S),ye=n.get(G);if(ye.__renderTarget=S,!dt.__hasExternalTextures){let Ce=Math.max(1,S.width>>se),Xe=Math.max(1,S.height>>se);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,se,Re,Ce,Xe,S.depth,0,Ue,Ee,null):t.texImage2D(fe,se,Re,Ce,Xe,0,Ue,Ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),rt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,fe,ye.__webglTexture,0,je(S)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,fe,ye.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(C,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let re=S.depthTexture,fe=re&&re.isDepthTexture?re.type:null,se=E(S.stencilBuffer,fe),Ue=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=je(S);rt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee,se,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,se,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,se,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,C)}else{let re=S.textures;for(let fe=0;fe<re.length;fe++){let se=re[fe],Ue=r.convert(se.format,se.colorSpace),Ee=r.convert(se.type),Re=R(se.internalFormat,Ue,Ee,se.colorSpace),dt=je(S);G&&rt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,Re,S.width,S.height):rt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,Re,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Re,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=n.get(S.depthTexture);re.__renderTarget=S,(!re.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),F(S.depthTexture,0);let fe=re.__webglTexture,se=je(S);if(S.depthTexture.format===as)rt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0);else if(S.depthTexture.format===hs)rt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function ve(C){let S=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let re=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),re){let fe=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,re.removeEventListener("dispose",fe)};re.addEventListener("dispose",fe),S.__depthDisposeCallback=fe}S.__boundDepthTexture=re}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Se(S.__webglFramebuffer,C)}else if(G){S.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[re]),S.__webglDepthbuffer[re]===void 0)S.__webglDepthbuffer[re]=i.createRenderbuffer(),ce(S.__webglDepthbuffer[re],C,!1);else{let fe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=S.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,se)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ce(S.__webglDepthbuffer,C,!1);else{let re=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(C,S,G){let re=n.get(C);S!==void 0&&ee(re.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ve(C)}function et(C){let S=C.texture,G=n.get(C),re=n.get(S);C.addEventListener("dispose",D);let fe=C.textures,se=C.isWebGLCubeRenderTarget===!0,Ue=fe.length>1;if(Ue||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=S.version,o.memory.textures++),se){G.__webglFramebuffer=[];for(let Ee=0;Ee<6;Ee++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[Ee]=[];for(let Re=0;Re<S.mipmaps.length;Re++)G.__webglFramebuffer[Ee][Re]=i.createFramebuffer()}else G.__webglFramebuffer[Ee]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let Ee=0;Ee<S.mipmaps.length;Ee++)G.__webglFramebuffer[Ee]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let Ee=0,Re=fe.length;Ee<Re;Ee++){let dt=n.get(fe[Ee]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&rt(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Ee=0;Ee<fe.length;Ee++){let Re=fe[Ee];G.__webglColorRenderbuffer[Ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Ee]);let dt=r.convert(Re.format,Re.colorSpace),ye=r.convert(Re.type),Ce=R(Re.internalFormat,dt,ye,Re.colorSpace,C.isXRRenderTarget===!0),Xe=je(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,Ce,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,G.__webglColorRenderbuffer[Ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),he(i.TEXTURE_CUBE_MAP,S);for(let Ee=0;Ee<6;Ee++)if(S.mipmaps&&S.mipmaps.length>0)for(let Re=0;Re<S.mipmaps.length;Re++)ee(G.__webglFramebuffer[Ee][Re],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Re);else ee(G.__webglFramebuffer[Ee],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0);g(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let Ee=0,Re=fe.length;Ee<Re;Ee++){let dt=fe[Ee],ye=n.get(dt);t.bindTexture(i.TEXTURE_2D,ye.__webglTexture),he(i.TEXTURE_2D,dt),ee(G.__webglFramebuffer,C,dt,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,0),g(dt)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let Ee=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ee=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ee,re.__webglTexture),he(Ee,S),S.mipmaps&&S.mipmaps.length>0)for(let Re=0;Re<S.mipmaps.length;Re++)ee(G.__webglFramebuffer[Re],C,S,i.COLOR_ATTACHMENT0,Ee,Re);else ee(G.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,Ee,0);g(S)&&p(Ee),t.unbindTexture()}C.depthBuffer&&ve(C)}function Ge(C){let S=C.textures;for(let G=0,re=S.length;G<re;G++){let fe=S[G];if(g(fe)){let se=T(C),Ue=n.get(fe).__webglTexture;t.bindTexture(se,Ue),p(se),t.unbindTexture()}}}let ze=[],N=[];function Ut(C){if(C.samples>0){if(rt(C)===!1){let S=C.textures,G=C.width,re=C.height,fe=i.COLOR_BUFFER_BIT,se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(C),Ee=S.length>1;if(Ee)for(let Re=0;Re<S.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Re=0;Re<S.length;Re++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),Ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Re]);let dt=n.get(S[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,dt,0)}i.blitFramebuffer(0,0,G,re,0,0,G,re,fe,i.NEAREST),c===!0&&(ze.length=0,N.length=0,ze.push(i.COLOR_ATTACHMENT0+Re),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ze.push(se),N.push(se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ee)for(let Re=0;Re<S.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Re]);let dt=n.get(S[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,dt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function je(C){return Math.min(s.maxSamples,C.samples)}function rt(C){let S=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Fe(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function xt(C,S){let G=C.colorSpace,re=C.format,fe=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==us&&G!==Pi&&(St.getTransfer(G)===It?(re!==Yn||fe!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function Ne(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=q,this.resetTextureUnits=K,this.setTexture2D=F,this.setTexture2DArray=O,this.setTexture3D=Y,this.setTextureCube=z,this.rebindTextures=we,this.setupRenderTarget=et,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=rt}function Vg(i,e){function t(n,s=Pi){let r,o=St.getTransfer(s);if(n===hi)return i.UNSIGNED_BYTE;if(n===Ra)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Aa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_c)return i.BYTE;if(n===Ec)return i.SHORT;if(n===$s)return i.UNSIGNED_SHORT;if(n===ba)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===ui)return i.FLOAT;if(n===Ks)return i.HALF_FLOAT;if(n===Mc)return i.ALPHA;if(n===Sc)return i.RGB;if(n===Yn)return i.RGBA;if(n===Tc)return i.LUMINANCE;if(n===wc)return i.LUMINANCE_ALPHA;if(n===as)return i.DEPTH_COMPONENT;if(n===hs)return i.DEPTH_STENCIL;if(n===bc)return i.RED;if(n===Ca)return i.RED_INTEGER;if(n===Rc)return i.RG;if(n===Ia)return i.RG_INTEGER;if(n===Pa)return i.RGBA_INTEGER;if(n===Vr||n===Wr||n===Xr||n===Yr)if(o===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Da||n===La||n===Ha||n===Ba)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Da)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===La)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Na||n===Fa||n===Ua)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Na||n===Fa)return o===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ua)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Oa||n===ka||n===za||n===Ga||n===Va||n===Wa||n===Xa||n===Ya||n===qa||n===Za||n===$a||n===Ka||n===Ja||n===ja)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oa)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ka)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===za)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ga)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Va)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wa)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xa)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ya)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qa)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Za)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$a)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ka)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ja)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ja)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qr||n===Qa||n===el)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===qr)return o===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ac||n===tl||n===nl||n===il)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===qr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Wg={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new _,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new _),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new _,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new _),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;l.inputState.pinching&&d>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ge;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Xg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yg=`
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

}`,Kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new An,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ni({vertexShader:Xg,fragmentShader:Yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new L(new Xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jc=class extends wi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,m=null,x=new Kc,g=t.getContextAttributes(),p=null,T=null,R=[],E=[],y=new Le,b=null,D=new gn;D.viewport=new Vt;let P=new gn;P.viewport=new Vt;let M=[D,P],v=new fa,B=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Z=R[X];return Z===void 0&&(Z=new Kr,R[X]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(X){let Z=R[X];return Z===void 0&&(Z=new Kr,R[X]=Z),Z.getGripSpace()},this.getHand=function(X){let Z=R[X];return Z===void 0&&(Z=new Kr,R[X]=Z),Z.getHandSpace()};function q(X){let Z=E.indexOf(X.inputSource);if(Z===-1)return;let ee=R[Z];ee!==void 0&&(ee.update(X.inputSource,X.frame,l||o),ee.dispatchEvent({type:X.type,data:X.inputSource}))}function A(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",F);for(let X=0;X<R.length;X++){let Z=E[X];Z!==null&&(E[X]=null,R[X].disconnect(Z))}B=null,K=null,x.reset(),e.setRenderTarget(p),u=null,d=null,f=null,s=null,T=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",A),s.addEventListener("inputsourceschange",F),g.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let ee=null,ce=null,Se=null;g.depth&&(Se=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=g.stencil?hs:as,ce=g.stencil?xs:$i);let ve={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};f=new XRWebGLBinding(s,t),d=f.createProjectionLayer(ve),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),T=new li(d.textureWidth,d.textureHeight,{format:Yn,type:hi,depthTexture:new Ir(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{let ee={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),T=new li(u.framebufferWidth,u.framebufferHeight,{format:Yn,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ae.setContext(s),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function F(X){for(let Z=0;Z<X.removed.length;Z++){let ee=X.removed[Z],ce=E.indexOf(ee);ce>=0&&(E[ce]=null,R[ce].disconnect(ee))}for(let Z=0;Z<X.added.length;Z++){let ee=X.added[Z],ce=E.indexOf(ee);if(ce===-1){for(let ve=0;ve<R.length;ve++)if(ve>=E.length){E.push(ee),ce=ve;break}else if(E[ve]===null){E[ve]=ee,ce=ve;break}if(ce===-1)break}let Se=R[ce];Se&&Se.connect(ee)}}let O=new _,Y=new _;function z(X,Z,ee){O.setFromMatrixPosition(Z.matrixWorld),Y.setFromMatrixPosition(ee.matrixWorld);let ce=O.distanceTo(Y),Se=Z.projectionMatrix.elements,ve=ee.projectionMatrix.elements,we=Se[14]/(Se[10]-1),et=Se[14]/(Se[10]+1),Ge=(Se[9]+1)/Se[5],ze=(Se[9]-1)/Se[5],N=(Se[8]-1)/Se[0],Ut=(ve[8]+1)/ve[0],je=we*N,rt=we*Ut,Fe=ce/(-N+Ut),xt=Fe*-N;if(Z.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(xt),X.translateZ(Fe),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Se[10]===-1)X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let Ne=we+Fe,C=et+Fe,S=je-xt,G=rt+(ce-xt),re=Ge*et/C*Ne,fe=ze*et/C*Ne;X.projectionMatrix.makePerspective(S,G,re,fe,Ne,C),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ne(X,Z){Z===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Z.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Z=X.near,ee=X.far;x.texture!==null&&(x.depthNear>0&&(Z=x.depthNear),x.depthFar>0&&(ee=x.depthFar)),v.near=P.near=D.near=Z,v.far=P.far=D.far=ee,(B!==v.near||K!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),B=v.near,K=v.far),D.layers.mask=X.layers.mask|2,P.layers.mask=X.layers.mask|4,v.layers.mask=D.layers.mask|P.layers.mask;let ce=X.parent,Se=v.cameras;ne(v,ce);for(let ve=0;ve<Se.length;ve++)ne(Se[ve],ce);Se.length===2?z(v,D,P):v.projectionMatrix.copy(D.projectionMatrix),le(X,v,ce)};function le(X,Z,ee){ee===null?X.matrix.copy(Z.matrixWorld):(X.matrix.copy(ee.matrixWorld),X.matrix.invert(),X.matrix.multiply(Z.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Oo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let ie=null;function he(X,Z){if(h=Z.getViewerPose(l||o),m=Z,h!==null){let ee=h.views;u!==null&&(e.setRenderTargetFramebuffer(T,u.framebuffer),e.setRenderTarget(T));let ce=!1;ee.length!==v.cameras.length&&(v.cameras.length=0,ce=!0);for(let ve=0;ve<ee.length;ve++){let we=ee[ve],et=null;if(u!==null)et=u.getViewport(we);else{let ze=f.getViewSubImage(d,we);et=ze.viewport,ve===0&&(e.setRenderTargetTextures(T,ze.colorTexture,d.ignoreDepthValues?void 0:ze.depthStencilTexture),e.setRenderTarget(T))}let Ge=M[ve];Ge===void 0&&(Ge=new gn,Ge.layers.enable(ve),Ge.viewport=new Vt,M[ve]=Ge),Ge.matrix.fromArray(we.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(we.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(et.x,et.y,et.width,et.height),ve===0&&(v.matrix.copy(Ge.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ce===!0&&v.cameras.push(Ge)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")){let ve=f.getDepthInformation(ee[0]);ve&&ve.isValid&&ve.texture&&x.init(e,ve,s.renderState)}}for(let ee=0;ee<R.length;ee++){let ce=E[ee],Se=R[ee];ce!==null&&Se!==void 0&&Se.update(ce,Z,l||o)}ie&&ie(X,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),m=null}let ae=new od;ae.setAnimationLoop(he),this.setAnimationLoop=function(X){ie=X},this.dispose=function(){}}},Ms=new ti,qg=new Gt;function Zg(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Lc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,T,R,E){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&u(g,p,E)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,T,R):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Mn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Mn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let T=e.get(p),R=T.envMap,E=T.envMapRotation;R&&(g.envMap.value=R,Ms.copy(E),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),g.envMapRotation.value.setFromMatrix4(qg.makeRotationFromEuler(Ms)),g.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,T,R){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*T,g.scale.value=R*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,T){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Mn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let T=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $g(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,R){let E=R.program;n.uniformBlockBinding(T,E)}function l(T,R){let E=s[T.id];E===void 0&&(m(T),E=h(T),s[T.id]=E,T.addEventListener("dispose",g));let y=R.program;n.updateUBOMapping(T,y);let b=e.render.frame;r[T.id]!==b&&(d(T),r[T.id]=b)}function h(T){let R=f();T.__bindingPointIndex=R;let E=i.createBuffer(),y=T.__size,b=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,E),E}function f(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let R=s[T.id],E=T.uniforms,y=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let b=0,D=E.length;b<D;b++){let P=Array.isArray(E[b])?E[b]:[E[b]];for(let M=0,v=P.length;M<v;M++){let B=P[M];if(u(B,b,M,y)===!0){let K=B.__offset,q=Array.isArray(B.value)?B.value:[B.value],A=0;for(let F=0;F<q.length;F++){let O=q[F],Y=x(O);typeof O=="number"||typeof O=="boolean"?(B.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,K+A,B.__data)):O.isMatrix3?(B.__data[0]=O.elements[0],B.__data[1]=O.elements[1],B.__data[2]=O.elements[2],B.__data[3]=0,B.__data[4]=O.elements[3],B.__data[5]=O.elements[4],B.__data[6]=O.elements[5],B.__data[7]=0,B.__data[8]=O.elements[6],B.__data[9]=O.elements[7],B.__data[10]=O.elements[8],B.__data[11]=0):(O.toArray(B.__data,A),A+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,K,B.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(T,R,E,y){let b=T.value,D=R+"_"+E;if(y[D]===void 0)return typeof b=="number"||typeof b=="boolean"?y[D]=b:y[D]=b.clone(),!0;{let P=y[D];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return y[D]=b,!0}else if(P.equals(b)===!1)return P.copy(b),!0}return!1}function m(T){let R=T.uniforms,E=0,y=16;for(let D=0,P=R.length;D<P;D++){let M=Array.isArray(R[D])?R[D]:[R[D]];for(let v=0,B=M.length;v<B;v++){let K=M[v],q=Array.isArray(K.value)?K.value:[K.value];for(let A=0,F=q.length;A<F;A++){let O=q[A],Y=x(O),z=E%y,ne=z%Y.boundary,le=z+ne;E+=ne,le!==0&&y-le<Y.storage&&(E+=y-le),K.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=E,E+=Y.storage}}}let b=E%y;return b>0&&(E+=y-b),T.__size=E,T.__cache={},this}function x(T){let R={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(R.boundary=4,R.storage=4):T.isVector2?(R.boundary=8,R.storage=8):T.isVector3||T.isColor?(R.boundary=16,R.storage=12):T.isVector4?(R.boundary=16,R.storage=16):T.isMatrix3?(R.boundary=48,R.storage=48):T.isMatrix4?(R.boundary=64,R.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),R}function g(T){let R=T.target;R.removeEventListener("dispose",g);let E=o.indexOf(R.__bindingPointIndex);o.splice(E,1),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function p(){for(let T in s)i.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ll=class{constructor(e={}){let{canvas:t=Iu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,T=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fn,this.toneMapping=Ii,this.toneMappingExposure=1;let E=this,y=!1,b=0,D=0,P=null,M=-1,v=null,B=new Vt,K=new Vt,q=null,A=new Je(0),F=0,O=t.width,Y=t.height,z=1,ne=null,le=null,ie=new Vt(0,0,O,Y),he=new Vt(0,0,O,Y),ae=!1,X=new Xs,Z=!1,ee=!1;this.transmissionResolutionScale=1;let ce=new Gt,Se=new Gt,ve=new _,we=new Vt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function ze(){return P===null?z:1}let N=n;function Ut(w,k){return t.getContext(w,k)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${pa}`),t.addEventListener("webglcontextlost",$,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",oe,!1),N===null){let k="webgl2";if(N=Ut(k,w),N===null)throw Ut(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let je,rt,Fe,xt,Ne,C,S,G,re,fe,se,Ue,Ee,Re,dt,ye,Ce,Xe,We,Ae,ft,tt,pe,I;function te(){je=new d0(N),je.init(),tt=new Vg(N,je),rt=new o0(N,je,e,tt),Fe=new zg(N,je),rt.reverseDepthBuffer&&d&&Fe.buffers.depth.setReversed(!0),xt=new m0(N),Ne=new Ag,C=new Gg(N,je,Fe,Ne,rt,tt,xt),S=new l0(E),G=new u0(E),re=new Mf(N),pe=new s0(N,re),fe=new f0(N,re,xt,pe),se=new y0(N,fe,re,xt),We=new g0(N,rt,C),ye=new a0(Ne),Ue=new Rg(E,S,G,je,rt,pe,ye),Ee=new Zg(E,Ne),Re=new Ig,dt=new Ng(je),Xe=new i0(E,S,G,Fe,se,u,c),Ce=new Og(E,se,rt),I=new $g(N,xt,rt,Fe),Ae=new r0(N,je,xt),ft=new p0(N,je,xt),xt.programs=Ue.programs,E.capabilities=rt,E.extensions=je,E.properties=Ne,E.renderLists=Re,E.shadowMap=Ce,E.state=Fe,E.info=xt}te();let V=new Jc(E,N);this.xr=V,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=je.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=je.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(w){w!==void 0&&(z=w,this.setSize(O,Y,!1))},this.getSize=function(w){return w.set(O,Y)},this.setSize=function(w,k,J=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=w,Y=k,t.width=Math.floor(w*z),t.height=Math.floor(k*z),J===!0&&(t.style.width=w+"px",t.style.height=k+"px"),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(O*z,Y*z).floor()},this.setDrawingBufferSize=function(w,k,J){O=w,Y=k,z=J,t.width=Math.floor(w*J),t.height=Math.floor(k*J),this.setViewport(0,0,w,k)},this.getCurrentViewport=function(w){return w.copy(B)},this.getViewport=function(w){return w.copy(ie)},this.setViewport=function(w,k,J,j){w.isVector4?ie.set(w.x,w.y,w.z,w.w):ie.set(w,k,J,j),Fe.viewport(B.copy(ie).multiplyScalar(z).round())},this.getScissor=function(w){return w.copy(he)},this.setScissor=function(w,k,J,j){w.isVector4?he.set(w.x,w.y,w.z,w.w):he.set(w,k,J,j),Fe.scissor(K.copy(he).multiplyScalar(z).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(w){Fe.setScissorTest(ae=w)},this.setOpaqueSort=function(w){ne=w},this.setTransparentSort=function(w){le=w},this.getClearColor=function(w){return w.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor.apply(Xe,arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha.apply(Xe,arguments)},this.clear=function(w=!0,k=!0,J=!0){let j=0;if(w){let W=!1;if(P!==null){let me=P.texture.format;W=me===Pa||me===Ia||me===Ca}if(W){let me=P.texture.type,Te=me===hi||me===$i||me===$s||me===xs||me===Ra||me===Aa,Ie=Xe.getClearColor(),Be=Xe.getClearAlpha(),Ke=Ie.r,Qe=Ie.g,Ye=Ie.b;Te?(m[0]=Ke,m[1]=Qe,m[2]=Ye,m[3]=Be,N.clearBufferuiv(N.COLOR,0,m)):(x[0]=Ke,x[1]=Qe,x[2]=Ye,x[3]=Be,N.clearBufferiv(N.COLOR,0,x))}else j|=N.COLOR_BUFFER_BIT}k&&(j|=N.DEPTH_BUFFER_BIT),J&&(j|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),Xe.dispose(),Re.dispose(),dt.dispose(),Ne.dispose(),S.dispose(),G.dispose(),se.dispose(),pe.dispose(),I.dispose(),Ue.dispose(),V.dispose(),V.removeEventListener("sessionstart",_t),V.removeEventListener("sessionend",Ot),Pt.stop()};function $(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let w=xt.autoReset,k=Ce.enabled,J=Ce.autoUpdate,j=Ce.needsUpdate,W=Ce.type;te(),xt.autoReset=w,Ce.enabled=k,Ce.autoUpdate=J,Ce.needsUpdate=j,Ce.type=W}function oe(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Pe(w){let k=w.target;k.removeEventListener("dispose",Pe),Ve(k)}function Ve(w){ot(w),Ne.remove(w)}function ot(w){let k=Ne.get(w).programs;k!==void 0&&(k.forEach(function(J){Ue.releaseProgram(J)}),w.isShaderMaterial&&Ue.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,J,j,W,me){k===null&&(k=et);let Te=W.isMesh&&W.matrixWorld.determinant()<0,Ie=wt(w,k,J,j,W);Fe.setMaterial(j,Te);let Be=J.index,Ke=1;if(j.wireframe===!0){if(Be=fe.getWireframeAttribute(J),Be===void 0)return;Ke=2}let Qe=J.drawRange,Ye=J.attributes.position,Mt=Qe.start*Ke,At=(Qe.start+Qe.count)*Ke;me!==null&&(Mt=Math.max(Mt,me.start*Ke),At=Math.min(At,(me.start+me.count)*Ke)),Be!==null?(Mt=Math.max(Mt,0),At=Math.min(At,Be.count)):Ye!=null&&(Mt=Math.max(Mt,0),At=Math.min(At,Ye.count));let Zt=At-Mt;if(Zt<0||Zt===1/0)return;pe.setup(W,j,Ie,J,Be);let Wt,bt=Ae;if(Be!==null&&(Wt=re.get(Be),bt=ft,bt.setIndex(Wt)),W.isMesh)j.wireframe===!0?(Fe.setLineWidth(j.wireframeLinewidth*ze()),bt.setMode(N.LINES)):bt.setMode(N.TRIANGLES);else if(W.isLine){let qe=j.linewidth;qe===void 0&&(qe=1),Fe.setLineWidth(qe*ze()),W.isLineSegments?bt.setMode(N.LINES):W.isLineLoop?bt.setMode(N.LINE_LOOP):bt.setMode(N.LINE_STRIP)}else W.isPoints?bt.setMode(N.POINTS):W.isSprite&&bt.setMode(N.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)bt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(je.get("WEBGL_multi_draw"))bt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let qe=W._multiDrawStarts,hn=W._multiDrawCounts,Ct=W._multiDrawCount,Kn=Be?re.get(Be).bytesPerElement:1,Ps=Ne.get(j).currentProgram.getUniforms();for(let Hn=0;Hn<Ct;Hn++)Ps.setValue(N,"_gl_DrawID",Hn),bt.render(qe[Hn]/Kn,hn[Hn])}else if(W.isInstancedMesh)bt.renderInstances(Mt,Zt,W.count);else if(J.isInstancedBufferGeometry){let qe=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,hn=Math.min(J.instanceCount,qe);bt.renderInstances(Mt,Zt,hn)}else bt.render(Mt,Zt)};function De(w,k,J){w.transparent===!0&&w.side===ut&&w.forceSinglePass===!1?(w.side=Mn,w.needsUpdate=!0,fn(w,k,J),w.side=Ti,w.needsUpdate=!0,fn(w,k,J),w.side=ut):fn(w,k,J)}this.compile=function(w,k,J=null){J===null&&(J=w),p=dt.get(J),p.init(k),R.push(p),J.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),w!==J&&w.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let j=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let me=W.material;if(me)if(Array.isArray(me))for(let Te=0;Te<me.length;Te++){let Ie=me[Te];De(Ie,J,W),j.add(Ie)}else De(me,J,W),j.add(me)}),R.pop(),p=null,j},this.compileAsync=function(w,k,J=null){let j=this.compile(w,k,J);return new Promise(W=>{function me(){if(j.forEach(function(Te){Ne.get(Te).currentProgram.isReady()&&j.delete(Te)}),j.size===0){W(w);return}setTimeout(me,10)}je.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let it=null;function at(w){it&&it(w)}function _t(){Pt.stop()}function Ot(){Pt.start()}let Pt=new od;Pt.setAnimationLoop(at),typeof self<"u"&&Pt.setContext(self),this.setAnimationLoop=function(w){it=w,V.setAnimationLoop(w),w===null?Pt.stop():Pt.start()},V.addEventListener("sessionstart",_t),V.addEventListener("sessionend",Ot),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(k),k=V.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,k,P),p=dt.get(w,R.length),p.init(k),R.push(p),Se.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),X.setFromProjectionMatrix(Se),ee=this.localClippingEnabled,Z=ye.init(this.clippingPlanes,ee),g=Re.get(w,T.length),g.init(),T.push(g),V.enabled===!0&&V.isPresenting===!0){let me=E.xr.getDepthSensingMesh();me!==null&&jt(me,k,-1/0,E.sortObjects)}jt(w,k,0,E.sortObjects),g.finish(),E.sortObjects===!0&&g.sort(ne,le),Ge=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,Ge&&Xe.addToRenderList(g,w),this.info.render.frame++,Z===!0&&ye.beginShadows();let J=p.state.shadowsArray;Ce.render(J,w,k),Z===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=g.opaque,W=g.transmissive;if(p.setupLights(),k.isArrayCamera){let me=k.cameras;if(W.length>0)for(let Te=0,Ie=me.length;Te<Ie;Te++){let Be=me[Te];ri(j,W,w,Be)}Ge&&Xe.render(w);for(let Te=0,Ie=me.length;Te<Ie;Te++){let Be=me[Te];Qt(g,w,Be,Be.viewport)}}else W.length>0&&ri(j,W,w,k),Ge&&Xe.render(w),Qt(g,w,k);P!==null&&D===0&&(C.updateMultisampleRenderTarget(P),C.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(E,w,k),pe.resetDefaultState(),M=-1,v=null,R.pop(),R.length>0?(p=R[R.length-1],Z===!0&&ye.setGlobalState(E.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?g=T[T.length-1]:g=null};function jt(w,k,J,j){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||X.intersectsSprite(w)){j&&we.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Se);let Te=se.update(w),Ie=w.material;Ie.visible&&g.push(w,Te,Ie,J,we.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||X.intersectsObject(w))){let Te=se.update(w),Ie=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),we.copy(w.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),we.copy(Te.boundingSphere.center)),we.applyMatrix4(w.matrixWorld).applyMatrix4(Se)),Array.isArray(Ie)){let Be=Te.groups;for(let Ke=0,Qe=Be.length;Ke<Qe;Ke++){let Ye=Be[Ke],Mt=Ie[Ye.materialIndex];Mt&&Mt.visible&&g.push(w,Te,Mt,J,we.z,Ye)}}else Ie.visible&&g.push(w,Te,Ie,J,we.z,null)}}let me=w.children;for(let Te=0,Ie=me.length;Te<Ie;Te++)jt(me[Te],k,J,j)}function Qt(w,k,J,j){let W=w.opaque,me=w.transmissive,Te=w.transparent;p.setupLightsView(J),Z===!0&&ye.setGlobalState(E.clippingPlanes,J),j&&Fe.viewport(B.copy(j)),W.length>0&&_n(W,k,J),me.length>0&&_n(me,k,J),Te.length>0&&_n(Te,k,J),Fe.buffers.depth.setTest(!0),Fe.buffers.depth.setMask(!0),Fe.buffers.color.setMask(!0),Fe.setPolygonOffset(!1)}function ri(w,k,J,j){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new li(1,1,{generateMipmaps:!0,type:je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float")?Ks:hi,minFilter:Zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:St.workingColorSpace}));let me=p.state.transmissionRenderTarget[j.id],Te=j.viewport||B;me.setSize(Te.z*E.transmissionResolutionScale,Te.w*E.transmissionResolutionScale);let Ie=E.getRenderTarget();E.setRenderTarget(me),E.getClearColor(A),F=E.getClearAlpha(),F<1&&E.setClearColor(16777215,.5),E.clear(),Ge&&Xe.render(J);let Be=E.toneMapping;E.toneMapping=Ii;let Ke=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),Z===!0&&ye.setGlobalState(E.clippingPlanes,j),_n(w,J,j),C.updateMultisampleRenderTarget(me),C.updateRenderTargetMipmap(me),je.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Ye=0,Mt=k.length;Ye<Mt;Ye++){let At=k[Ye],Zt=At.object,Wt=At.geometry,bt=At.material,qe=At.group;if(bt.side===ut&&Zt.layers.test(j.layers)){let hn=bt.side;bt.side=Mn,bt.needsUpdate=!0,$n(Zt,J,j,Wt,bt,qe),bt.side=hn,bt.needsUpdate=!0,Qe=!0}}Qe===!0&&(C.updateMultisampleRenderTarget(me),C.updateRenderTargetMipmap(me))}E.setRenderTarget(Ie),E.setClearColor(A,F),Ke!==void 0&&(j.viewport=Ke),E.toneMapping=Be}function _n(w,k,J){let j=k.isScene===!0?k.overrideMaterial:null;for(let W=0,me=w.length;W<me;W++){let Te=w[W],Ie=Te.object,Be=Te.geometry,Ke=j===null?Te.material:j,Qe=Te.group;Ie.layers.test(J.layers)&&$n(Ie,k,J,Be,Ke,Qe)}}function $n(w,k,J,j,W,me){w.onBeforeRender(E,k,J,j,W,me),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(E,k,J,j,w,me),W.transparent===!0&&W.side===ut&&W.forceSinglePass===!1?(W.side=Mn,W.needsUpdate=!0,E.renderBufferDirect(J,k,j,W,w,me),W.side=Ti,W.needsUpdate=!0,E.renderBufferDirect(J,k,j,W,w,me),W.side=ut):E.renderBufferDirect(J,k,j,W,w,me),w.onAfterRender(E,k,J,j,W,me)}function fn(w,k,J){k.isScene!==!0&&(k=et);let j=Ne.get(w),W=p.state.lights,me=p.state.shadowsArray,Te=W.state.version,Ie=Ue.getParameters(w,W.state,me,k,J),Be=Ue.getProgramCacheKey(Ie),Ke=j.programs;j.environment=w.isMeshStandardMaterial?k.environment:null,j.fog=k.fog,j.envMap=(w.isMeshStandardMaterial?G:S).get(w.envMap||j.environment),j.envMapRotation=j.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Ke===void 0&&(w.addEventListener("dispose",Pe),Ke=new Map,j.programs=Ke);let Qe=Ke.get(Be);if(Qe!==void 0){if(j.currentProgram===Qe&&j.lightsStateVersion===Te)return Et(w,Ie),Qe}else Ie.uniforms=Ue.getUniforms(w),w.onBeforeCompile(Ie,E),Qe=Ue.acquireProgram(Ie,Be),Ke.set(Be,Qe),j.uniforms=Ie.uniforms;let Ye=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ye.clippingPlanes=ye.uniform),Et(w,Ie),j.needsLights=Dt(w),j.lightsStateVersion=Te,j.needsLights&&(Ye.ambientLightColor.value=W.state.ambient,Ye.lightProbe.value=W.state.probe,Ye.directionalLights.value=W.state.directional,Ye.directionalLightShadows.value=W.state.directionalShadow,Ye.spotLights.value=W.state.spot,Ye.spotLightShadows.value=W.state.spotShadow,Ye.rectAreaLights.value=W.state.rectArea,Ye.ltc_1.value=W.state.rectAreaLTC1,Ye.ltc_2.value=W.state.rectAreaLTC2,Ye.pointLights.value=W.state.point,Ye.pointLightShadows.value=W.state.pointShadow,Ye.hemisphereLights.value=W.state.hemi,Ye.directionalShadowMap.value=W.state.directionalShadowMap,Ye.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ye.spotShadowMap.value=W.state.spotShadowMap,Ye.spotLightMatrix.value=W.state.spotLightMatrix,Ye.spotLightMap.value=W.state.spotLightMap,Ye.pointShadowMap.value=W.state.pointShadowMap,Ye.pointShadowMatrix.value=W.state.pointShadowMatrix),j.currentProgram=Qe,j.uniformsList=null,Qe}function wn(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=Qs.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function Et(w,k){let J=Ne.get(w);J.outputColorSpace=k.outputColorSpace,J.batching=k.batching,J.batchingColor=k.batchingColor,J.instancing=k.instancing,J.instancingColor=k.instancingColor,J.instancingMorph=k.instancingMorph,J.skinning=k.skinning,J.morphTargets=k.morphTargets,J.morphNormals=k.morphNormals,J.morphColors=k.morphColors,J.morphTargetsCount=k.morphTargetsCount,J.numClippingPlanes=k.numClippingPlanes,J.numIntersection=k.numClipIntersection,J.vertexAlphas=k.vertexAlphas,J.vertexTangents=k.vertexTangents,J.toneMapping=k.toneMapping}function wt(w,k,J,j,W){k.isScene!==!0&&(k=et),C.resetTextureUnits();let me=k.fog,Te=j.isMeshStandardMaterial?k.environment:null,Ie=P===null?E.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:us,Be=(j.isMeshStandardMaterial?G:S).get(j.envMap||Te),Ke=j.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Qe=!!J.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ye=!!J.morphAttributes.position,Mt=!!J.morphAttributes.normal,At=!!J.morphAttributes.color,Zt=Ii;j.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Zt=E.toneMapping);let Wt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,bt=Wt!==void 0?Wt.length:0,qe=Ne.get(j),hn=p.state.lights;if(Z===!0&&(ee===!0||w!==v)){let En=w===v&&j.id===M;ye.setState(j,w,En)}let Ct=!1;j.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==hn.state.version||qe.outputColorSpace!==Ie||W.isBatchedMesh&&qe.batching===!1||!W.isBatchedMesh&&qe.batching===!0||W.isBatchedMesh&&qe.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&qe.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&qe.instancing===!1||!W.isInstancedMesh&&qe.instancing===!0||W.isSkinnedMesh&&qe.skinning===!1||!W.isSkinnedMesh&&qe.skinning===!0||W.isInstancedMesh&&qe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&qe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&qe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&qe.instancingMorph===!1&&W.morphTexture!==null||qe.envMap!==Be||j.fog===!0&&qe.fog!==me||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==ye.numPlanes||qe.numIntersection!==ye.numIntersection)||qe.vertexAlphas!==Ke||qe.vertexTangents!==Qe||qe.morphTargets!==Ye||qe.morphNormals!==Mt||qe.morphColors!==At||qe.toneMapping!==Zt||qe.morphTargetsCount!==bt)&&(Ct=!0):(Ct=!0,qe.__version=j.version);let Kn=qe.currentProgram;Ct===!0&&(Kn=fn(j,k,W));let Ps=!1,Hn=!1,or=!1,zt=Kn.getUniforms(),kn=qe.uniforms;if(Fe.useProgram(Kn.program)&&(Ps=!0,Hn=!0,or=!0),j.id!==M&&(M=j.id,Hn=!0),Ps||v!==w){Fe.buffers.depth.getReversed()?(ce.copy(w.projectionMatrix),Du(ce),Lu(ce),zt.setValue(N,"projectionMatrix",ce)):zt.setValue(N,"projectionMatrix",w.projectionMatrix),zt.setValue(N,"viewMatrix",w.matrixWorldInverse);let bn=zt.map.cameraPosition;bn!==void 0&&bn.setValue(N,ve.setFromMatrixPosition(w.matrixWorld)),rt.logarithmicDepthBuffer&&zt.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&zt.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),v!==w&&(v=w,Hn=!0,or=!0)}if(W.isSkinnedMesh){zt.setOptional(N,W,"bindMatrix"),zt.setOptional(N,W,"bindMatrixInverse");let En=W.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),zt.setValue(N,"boneTexture",En.boneTexture,C))}W.isBatchedMesh&&(zt.setOptional(N,W,"batchingTexture"),zt.setValue(N,"batchingTexture",W._matricesTexture,C),zt.setOptional(N,W,"batchingIdTexture"),zt.setValue(N,"batchingIdTexture",W._indirectTexture,C),zt.setOptional(N,W,"batchingColorTexture"),W._colorsTexture!==null&&zt.setValue(N,"batchingColorTexture",W._colorsTexture,C));let zn=J.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&We.update(W,J,Kn),(Hn||qe.receiveShadow!==W.receiveShadow)&&(qe.receiveShadow=W.receiveShadow,zt.setValue(N,"receiveShadow",W.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(kn.envMap.value=Be,kn.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&k.environment!==null&&(kn.envMapIntensity.value=k.environmentIntensity),Hn&&(zt.setValue(N,"toneMappingExposure",E.toneMappingExposure),qe.needsLights&&kt(kn,or),me&&j.fog===!0&&Ee.refreshFogUniforms(kn,me),Ee.refreshMaterialUniforms(kn,j,z,Y,p.state.transmissionRenderTarget[w.id]),Qs.upload(N,wn(qe),kn,C)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Qs.upload(N,wn(qe),kn,C),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&zt.setValue(N,"center",W.center),zt.setValue(N,"modelViewMatrix",W.modelViewMatrix),zt.setValue(N,"normalMatrix",W.normalMatrix),zt.setValue(N,"modelMatrix",W.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let En=j.uniformsGroups;for(let bn=0,Pl=En.length;bn<Pl;bn++){let ts=En[bn];I.update(ts,Kn),I.bind(ts,Kn)}}return Kn}function kt(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function Dt(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,k,J){Ne.get(w.texture).__webglTexture=k,Ne.get(w.depthTexture).__webglTexture=J;let j=Ne.get(w);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=J===void 0,j.__autoAllocateDepthBuffer||je.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,k){let J=Ne.get(w);J.__webglFramebuffer=k,J.__useDefaultFramebuffer=k===void 0};let ct=N.createFramebuffer();this.setRenderTarget=function(w,k=0,J=0){P=w,b=k,D=J;let j=!0,W=null,me=!1,Te=!1;if(w){let Be=Ne.get(w);if(Be.__useDefaultFramebuffer!==void 0)Fe.bindFramebuffer(N.FRAMEBUFFER,null),j=!1;else if(Be.__webglFramebuffer===void 0)C.setupRenderTarget(w);else if(Be.__hasExternalTextures)C.rebindTextures(w,Ne.get(w.texture).__webglTexture,Ne.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ye=w.depthTexture;if(Be.__boundDepthTexture!==Ye){if(Ye!==null&&Ne.has(Ye)&&(w.width!==Ye.image.width||w.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(w)}}let Ke=w.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Te=!0);let Qe=Ne.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Qe[k])?W=Qe[k][J]:W=Qe[k],me=!0):w.samples>0&&C.useMultisampledRTT(w)===!1?W=Ne.get(w).__webglMultisampledFramebuffer:Array.isArray(Qe)?W=Qe[J]:W=Qe,B.copy(w.viewport),K.copy(w.scissor),q=w.scissorTest}else B.copy(ie).multiplyScalar(z).floor(),K.copy(he).multiplyScalar(z).floor(),q=ae;if(J!==0&&(W=ct),Fe.bindFramebuffer(N.FRAMEBUFFER,W)&&j&&Fe.drawBuffers(w,W),Fe.viewport(B),Fe.scissor(K),Fe.setScissorTest(q),me){let Be=Ne.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,Be.__webglTexture,J)}else if(Te){let Be=Ne.get(w.texture),Ke=k;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Be.__webglTexture,J,Ke)}else if(w!==null&&J!==0){let Be=Ne.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Be.__webglTexture,J)}M=-1},this.readRenderTargetPixels=function(w,k,J,j,W,me,Te){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Ne.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Te!==void 0&&(Ie=Ie[Te]),Ie){Fe.bindFramebuffer(N.FRAMEBUFFER,Ie);try{let Be=w.texture,Ke=Be.format,Qe=Be.type;if(!rt.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-j&&J>=0&&J<=w.height-W&&N.readPixels(k,J,j,W,tt.convert(Ke),tt.convert(Qe),me)}finally{let Be=P!==null?Ne.get(P).__webglFramebuffer:null;Fe.bindFramebuffer(N.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(w,k,J,j,W,me,Te){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Ne.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Te!==void 0&&(Ie=Ie[Te]),Ie){let Be=w.texture,Ke=Be.format,Qe=Be.type;if(!rt.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=w.width-j&&J>=0&&J<=w.height-W){Fe.bindFramebuffer(N.FRAMEBUFFER,Ie);let Ye=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ye),N.bufferData(N.PIXEL_PACK_BUFFER,me.byteLength,N.STREAM_READ),N.readPixels(k,J,j,W,tt.convert(Ke),tt.convert(Qe),0);let Mt=P!==null?Ne.get(P).__webglFramebuffer:null;Fe.bindFramebuffer(N.FRAMEBUFFER,Mt);let At=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Pu(N,At,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ye),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,me),N.deleteBuffer(Ye),N.deleteSync(At),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,k=null,J=0){w.isTexture!==!0&&(_s("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,w=arguments[1]);let j=Math.pow(2,-J),W=Math.floor(w.image.width*j),me=Math.floor(w.image.height*j),Te=k!==null?k.x:0,Ie=k!==null?k.y:0;C.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,J,0,0,Te,Ie,W,me),Fe.unbindTexture()};let Xt=N.createFramebuffer(),en=N.createFramebuffer();this.copyTextureToTexture=function(w,k,J=null,j=null,W=0,me=null){w.isTexture!==!0&&(_s("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,w=arguments[1],k=arguments[2],me=arguments[3]||0,J=null),me===null&&(W!==0?(_s("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=W,W=0):me=0);let Te,Ie,Be,Ke,Qe,Ye,Mt,At,Zt,Wt=w.isCompressedTexture?w.mipmaps[me]:w.image;if(J!==null)Te=J.max.x-J.min.x,Ie=J.max.y-J.min.y,Be=J.isBox3?J.max.z-J.min.z:1,Ke=J.min.x,Qe=J.min.y,Ye=J.isBox3?J.min.z:0;else{let zn=Math.pow(2,-W);Te=Math.floor(Wt.width*zn),Ie=Math.floor(Wt.height*zn),w.isDataArrayTexture?Be=Wt.depth:w.isData3DTexture?Be=Math.floor(Wt.depth*zn):Be=1,Ke=0,Qe=0,Ye=0}j!==null?(Mt=j.x,At=j.y,Zt=j.z):(Mt=0,At=0,Zt=0);let bt=tt.convert(k.format),qe=tt.convert(k.type),hn;k.isData3DTexture?(C.setTexture3D(k,0),hn=N.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(C.setTexture2DArray(k,0),hn=N.TEXTURE_2D_ARRAY):(C.setTexture2D(k,0),hn=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);let Ct=N.getParameter(N.UNPACK_ROW_LENGTH),Kn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Ps=N.getParameter(N.UNPACK_SKIP_PIXELS),Hn=N.getParameter(N.UNPACK_SKIP_ROWS),or=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Wt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Wt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ke),N.pixelStorei(N.UNPACK_SKIP_ROWS,Qe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ye);let zt=w.isDataArrayTexture||w.isData3DTexture,kn=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){let zn=Ne.get(w),En=Ne.get(k),bn=Ne.get(zn.__renderTarget),Pl=Ne.get(En.__renderTarget);Fe.bindFramebuffer(N.READ_FRAMEBUFFER,bn.__webglFramebuffer),Fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Pl.__webglFramebuffer);for(let ts=0;ts<Be;ts++)zt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ne.get(w).__webglTexture,W,Ye+ts),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ne.get(k).__webglTexture,me,Zt+ts)),N.blitFramebuffer(Ke,Qe,Te,Ie,Mt,At,Te,Ie,N.DEPTH_BUFFER_BIT,N.NEAREST);Fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||Ne.has(w)){let zn=Ne.get(w),En=Ne.get(k);Fe.bindFramebuffer(N.READ_FRAMEBUFFER,Xt),Fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,en);for(let bn=0;bn<Be;bn++)zt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,zn.__webglTexture,W,Ye+bn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,zn.__webglTexture,W),kn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,En.__webglTexture,me,Zt+bn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,En.__webglTexture,me),W!==0?N.blitFramebuffer(Ke,Qe,Te,Ie,Mt,At,Te,Ie,N.COLOR_BUFFER_BIT,N.NEAREST):kn?N.copyTexSubImage3D(hn,me,Mt,At,Zt+bn,Ke,Qe,Te,Ie):N.copyTexSubImage2D(hn,me,Mt,At,Ke,Qe,Te,Ie);Fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else kn?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(hn,me,Mt,At,Zt,Te,Ie,Be,bt,qe,Wt.data):k.isCompressedArrayTexture?N.compressedTexSubImage3D(hn,me,Mt,At,Zt,Te,Ie,Be,bt,Wt.data):N.texSubImage3D(hn,me,Mt,At,Zt,Te,Ie,Be,bt,qe,Wt):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,me,Mt,At,Te,Ie,bt,qe,Wt.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,me,Mt,At,Wt.width,Wt.height,bt,Wt.data):N.texSubImage2D(N.TEXTURE_2D,me,Mt,At,Te,Ie,bt,qe,Wt);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ct),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Kn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ps),N.pixelStorei(N.UNPACK_SKIP_ROWS,Hn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,or),me===0&&k.generateMipmaps&&N.generateMipmap(hn),Fe.unbindTexture()},this.copyTextureToTexture3D=function(w,k,J=null,j=null,W=0){return w.isTexture!==!0&&(_s("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,j=arguments[1]||null,w=arguments[2],k=arguments[3],W=arguments[4]||0),_s('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,k,J,j,W)},this.initRenderTarget=function(w){Ne.get(w).__webglFramebuffer===void 0&&C.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),Fe.unbindTexture()},this.resetState=function(){b=0,D=0,P=null,Fe.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};var Jr=["kagari","shizuku","hayate","kaina","zero"],ul={kagari:{id:"kagari",name:"KAGARI",fullName:"Sky Striker Ace - Kagari",attr:"FIRE",link:"LINK-1",role:"Fire Diver \xB7 2950 LP \xB7 1.0s Charge (-80% DMG)",passiveName:"Ignition Ramp",passiveDesc:"+3% ATK every 30s (Max +10%)",maxLp:2950,speedMult:1,primary:"#ff6218",secondary:"#ffbb24",glow:"#ff881a",accent:"#fff2cc",bladeColor:"#ff731c",bladeCore:"#fff6d6",jetFlameColor:"#ff7a18",jetCoreColor:"#ffd480",suitColor:"#1d1820",hairColor:"#f2d07a",basicName:"Blazing 3-Hit Katana Combo",skillName:"Afterburners! \xB7 1.0s Charge (-80% DMG) & 3D Flame Dive",basicDmg:[70,74,114],skillDmg:[690],comboDur:[.56,.59,.75],skillDur:1.68,basicRange:6.4,skillRange:16.8},shizuku:{id:"shizuku",name:"SHIZUKU",fullName:"Sky Striker Ace - Shizuku",attr:"WATER",link:"LINK-1",role:"Aegis Artillery \xB7 3100 LP \xB7 Fast Railgun & Crystal Shield",passiveName:"Aqua Barrier",passiveDesc:"-30% DMG on 1st hit (30s CD \xB7 Crystal Hex Shield)",maxLp:3100,speedMult:1,primary:"#2d7db8",secondary:"#e5b84b",glow:"#38e8ff",accent:"#e6fbff",bladeColor:"#38e8ff",bladeCore:"#eefcff",jetFlameColor:"#5cd6ff",jetCoreColor:"#dff7ff",suitColor:"#192231",hairColor:"#f4e0a4",basicName:"Railgun & Aegis Palm 3-Hit",skillName:"X-002 Aegis Fortress \xB7 3 Aimable 3D Hex Beams",basicDmg:[92,82,128],skillDmg:[215,240,345],railgunCharge:.4,railgunSpeed:[19.4,18.1],railgunBlast:[2.48,3.3],comboDur:[.85,.52,1.04],skillDur:3.4,basicRange:20.5,skillRange:20.5},hayate:{id:"hayate",name:"HAYATE",fullName:"Sky Striker Ace - Hayate",attr:"WIND",link:"LINK-1",role:"Wind Assassin \xB7 2900 LP \xB7 +15% Speed & Vector Blast",passiveName:"Tailwind Stride",passiveDesc:"+15% faster speed (Run, Fly, Dodge)",maxLp:2900,speedMult:1.15,primary:"#16d97a",secondary:"#a8ff3e",glow:"#2eff9b",accent:"#ecfff5",bladeColor:"#18e580",bladeCore:"#e8fff2",jetFlameColor:"#66ff99",jetCoreColor:"#dcffe8",suitColor:"#132222",hairColor:"#f2d07a",basicName:"Twin Gale Blade Flurry",skillName:"Vector Blast \xB7 3D Mega Cannon (3 Shots)",basicDmg:[70,74,115],skillDmg:[235,265,345],comboDur:[.46,.51,.64],skillDur:3.25,basicRange:6.5,skillRange:19,visualSkillRange:19},kaina:{id:"kaina",name:"KAINA",fullName:"Sky Striker Ace - Kaina",attr:"EARTH",link:"LINK-1",role:"Earth Tank \xB7 3450 LP \xB7 Wide Slam + 3.5s Chains",passiveName:"Aegis Repair",passiveDesc:"Heal 10% Max LP over 20s",maxLp:3450,speedMult:1,primary:"#f5a616",secondary:"#ffe055",glow:"#ffbb22",accent:"#fff9e0",bladeColor:"#ffbb22",bladeCore:"#fff9e0",jetFlameColor:"#ffec66",jetCoreColor:"#fffbd4",suitColor:"#1c1d24",hairColor:"#f4e4b8",basicName:"Quad Mecha-Arm 3-Hit Impact",skillName:"Seismic Bastion \xB7 Wide Quad-Arm 3.5s Lockdown",basicDmg:[80,88,130],skillDmg:[580],skillRadius:5.6,chainStunDur:3.5,comboDur:[.64,.67,.91],skillDur:2.65,basicRange:6.8,skillRange:13},zero:{id:"zero",name:"=ZERO",fullName:"Sky Striker Ace = Zero",attr:"LIGHT",link:"LINK-2",role:"Glass Carry \xB7 2600 LP \xB7 Invuln Raye & Roze Split",passiveName:"Zero Overdrive",passiveDesc:"+30% ATK when LP \u2264 25%",maxLp:2600,speedMult:1,primary:"#f3f6fb",secondary:"#1c212b",glow:"#ffffff",accent:"#ffffff",bladeColor:"#ff1a35",bladeCore:"#ff7082",jetFlameColor:"#eef5ff",jetCoreColor:"#ffffff",suitColor:"#11141b",hairColor:"#f4e6be",basicName:"Crimson Blade & Funnel Combo",skillName:"Zero Split \xB7 3D Hex Divide & Air Merge",basicDmg:[64,70,106],skillDmg:[215,215,370],comboDur:[.54,.59,.75],skillDur:3.55,basicRange:7.4,skillRange:16}};function vt(i){return ul[i]||ul.kagari}var Kg=new Set(["kagari","hayate","zero"]);function Qc(i){return Kg.has(i)}function jr(i,e="basic"){let t=vt(i),n=Math.PI/180;return e==="basic"&&Qc(t.id)?t.id==="hayate"?{multiZone:!0,shape:"sword_fan",range:t.basicRange,centerHalf:13*n,outerHalf:44*n,slabH:.44}:t.id==="zero"?{multiZone:!0,shape:"sword_fan",range:t.basicRange,centerHalf:12*n,outerHalf:40*n,slabH:.44}:{multiZone:!0,shape:"sword_fan",range:t.basicRange,centerHalf:12*n,outerHalf:42*n,slabH:.46}:{multiZone:!1,shape:"single_beam",range:e==="skill"?t.skillRange:t.basicRange,centerHalf:14*n,outerHalf:14*n,slabH:.4}}function ud(i="kagari"){let e=new ge,t={suit:new yt({color:"#171d28",roughness:.46,metalness:.32}),skin:new yt({color:"#ffdfca",roughness:.65,metalness:.04}),glove:new yt({color:"#1e2533",roughness:.5,metalness:.2}),hair:new yt({color:"#f2d07a",roughness:.5,metalness:.12}),primary:new yt({color:"#ff6218",emissive:"#ff6218",emissiveIntensity:.22,roughness:.28,metalness:.48}),secondary:new yt({color:"#ffbb24",emissive:"#ffbb24",emissiveIntensity:.3,roughness:.25,metalness:.55}),accentRed:new yt({color:"#ff1f3a",emissive:"#ff1f3a",emissiveIntensity:.45,roughness:.25,metalness:.4}),accentWhite:new yt({color:"#f5f8ff",emissive:"#ffffff",emissiveIntensity:.2,roughness:.22,metalness:.35}),glow:new xe({color:"#ff881a",transparent:!0,opacity:.94}),eyeL:new xe({color:"#eef5ff"}),eyeR:new xe({color:"#ff2244"}),bladeCore:new xe({color:"#fff2cc",transparent:!0,opacity:.96,blending:be,depthWrite:!1}),bladeAura:new xe({color:"#ff6218",transparent:!0,opacity:.68,blending:be,depthWrite:!1,side:ut}),zeroBladeSolid:new yt({color:"#e6122c",emissive:"#ff1e3c",emissiveIntensity:1.15,roughness:.18,metalness:.65})},n=new ge;n.position.set(0,1,0),e.add(n);let s=new L(new Ze(.18,.23,.24,10),t.suit);n.add(s);let r=new ge;r.position.set(0,-.08,0),n.add(r);for(let pe=0;pe<6;pe++){let I=pe/6*Math.PI*2,te=new ge;te.rotation.y=I;let V=new L(new _e(.22,.32,.045),pe%2===0?t.primary:t.suit);V.position.set(0,-.12,.24),V.rotation.x=-.22,te.add(V),r.add(te)}let o=new ge;o.position.set(0,.12,0),n.add(o);let a=new L(new Ze(.23,.17,.48,10),t.suit);a.position.set(0,.24,0),o.add(a);let c=new L(new _e(.44,.28,.3),t.primary);c.position.set(0,.32,0),o.add(c);let l=new L(new _e(.46,.06,.32),t.secondary);l.position.set(0,.2,0),o.add(l);let h=new L(new ii(.08,0),t.glow);h.position.set(0,.33,-.17),o.add(h);let f=new ge,d=new L(new _e(.34,.09,.32),t.suit);d.position.set(0,.45,-.01);let u=new L(new _e(.11,.19,.05),t.suit);u.position.set(-.1,.29,-.165);let m=new L(new _e(.11,.19,.05),t.suit);m.position.set(.1,.29,-.165);let x=new L(new _e(.06,.18,.055),t.accentRed);x.position.set(0,.27,-.17),f.add(d,u,m,x),f.visible=!1,o.add(f);let g=new ge;g.position.set(0,.56,0),o.add(g);let p=new L(new Ze(.072,.082,.12,8),t.skin);p.position.set(0,.03,0),g.add(p);let T=new L(new vn(.205,14,12),t.skin);T.position.set(0,.21,0),g.add(T);let R=new L(new vn(.222,14,10,0,Math.PI*2,0,Math.PI*.62),t.hair);R.position.set(0,.24,.02),g.add(R);let E=new L(new Bt(.18,.44,8),t.hair);E.position.set(0,.13,.18),E.rotation.x=.45,g.add(E),[-1,1].forEach(pe=>{let I=new L(new Bt(.055,.28,6),t.hair);I.position.set(pe*.17,.12,-.07),I.rotation.x=Math.PI,I.rotation.z=pe*.15,g.add(I)});let y=new L(new _e(.3,.075,.07),t.glow);y.position.set(0,.21,-.18),g.add(y);let b=new ge,D=new L(new _e(.085,.055,.04),t.eyeL);D.position.set(-.075,.205,-.19);let P=new L(new _e(.085,.055,.04),t.eyeR);P.position.set(.075,.205,-.19);let M=new L(new _e(.36,.045,.24),t.suit);M.position.set(0,.34,-.02),b.add(D,P,M),b.visible=!1,g.add(b);let v=new L(new _e(.055,.22,.14),t.secondary);v.position.set(-.225,.26,0),v.rotation.z=.3,g.add(v);let B=new L(new _e(.055,.22,.14),t.secondary);B.position.set(.225,.26,0),B.rotation.z=-.3,g.add(B);function K(pe){let I=new ge;I.position.set(pe*.34,.42,0),o.add(I);let te=new L(new _e(.18,.14,.2),t.primary);te.position.set(pe*.03,.02,0),te.rotation.z=-pe*.2,I.add(te);let V=new L(new Wn(.068,.22,4,8),t.suit);V.position.set(0,-.15,0),I.add(V);let $=new ge;$.position.set(0,-.3,0),I.add($);let ue=new L(new Wn(.064,.2,4,8),t.primary);ue.position.set(0,-.13,0),$.add(ue);let oe=new ge;oe.position.set(0,-.27,0),$.add(oe);let Pe=new L(new Ze(.052,.048,.05,8),t.secondary);Pe.position.set(0,.02,0);let Ve=new L(new _e(.088,.105,.065),t.glove);Ve.position.set(0,-.04,-.01);let ot=new L(new _e(.082,.07,.05),t.skin);ot.position.set(0,-.11,-.015);let De=new L(new _e(.035,.06,.045),t.skin);return De.position.set(-pe*.055,-.05,-.025),oe.add(Pe,Ve,ot,De),{shoulder:I,elbow:$,hand:oe,pauldron:te}}let q=K(-1),A=K(1);function F(pe){let I=new ge;I.position.set(pe*.15,-.05,0),n.add(I);let te=new L(new Wn(.09,.29,4,8),t.suit);te.position.set(0,-.21,0),I.add(te);let V=new ge;V.position.set(0,-.44,0),I.add(V);let $=new L(new Ze(.09,.105,.43,8),t.primary);$.position.set(0,-.22,0),V.add($);let ue=new L(new _e(.15,.11,.27),t.secondary);ue.position.set(0,-.45,-.05),V.add(ue);let oe=new L(new Bt(.07,.34,6),t.glow);return oe.rotation.x=Math.PI,oe.position.set(0,-.62,.04),oe.visible=!1,V.add(oe),{hip:I,knee:V,heelGlow:oe}}let O=F(-1),Y=F(1),z=new ge;z.visible=!1;let ne=new yt({color:"#131d2d",roughness:.25,metalness:.78}),le=new yt({color:"#2eb8ff",emissive:"#00aaff",emissiveIntensity:.95,transparent:!0,opacity:.84,roughness:.14,metalness:.25}),ie=new xe({color:"#b8f3ff",transparent:!0,opacity:.78,blending:be,depthWrite:!1}),he=new xe({color:"#20b4ff",transparent:!0,opacity:.88,blending:be,depthWrite:!1}),ae=new xe({color:"#55ecff",transparent:!0,opacity:.65,side:ut,blending:be,depthWrite:!1}),X=new yt({color:"#dce8f6",emissive:"#38c8ff",emissiveIntensity:.3,roughness:.25,metalness:.5}),Z=[],ee=[{a:.25,r:1.24,y:1.38,s:1.05,tilt:.22},{a:1.05,r:1.32,y:.78,s:.98,tilt:-.18},{a:1.85,r:1.22,y:1.62,s:.92,tilt:.28},{a:2.65,r:1.34,y:1.02,s:1.08,tilt:-.12},{a:3.45,r:1.2,y:.56,s:.9,tilt:-.32},{a:4.25,r:1.3,y:1.48,s:1.02,tilt:.18},{a:5.05,r:1.26,y:.86,s:.96,tilt:-.22},{a:5.82,r:1.18,y:1.78,s:.88,tilt:.36}],ce=new Ze(.28,.24,.055,6),Se=new Ze(.21,.18,.075,6),ve=new Ze(.11,.09,.085,6);ee.forEach((pe,I)=>{let te=new ge,V=new L(ce,ne);V.rotation.x=Math.PI/2;let $=new L(Se,le);$.rotation.x=Math.PI/2;let ue=new L(ve,ie);ue.rotation.x=Math.PI/2,te.add(V,$,ue),te.scale.set(pe.s,pe.s*1.18,1),te.position.set(Math.cos(pe.a)*pe.r,pe.y,Math.sin(pe.a)*pe.r),te.lookAt(0,pe.y,0),te.rotateX(pe.tilt),te.userData={baseY:pe.y,angle:pe.a,radius:pe.r,phase:I*.85},z.add(te),Z.push(te)});let we=new L(new gt(1.36,.032,6,6),he);we.rotation.x=Math.PI/2,we.position.y=1.08;let et=new L(new Cn(1.06,1.2,6),ae);et.rotation.x=-Math.PI/2,et.position.y=1.08;let Ge=new L(new gt(1.18,.03,6,6),ae);Ge.rotation.x=Math.PI/2,Ge.position.y=.14;for(let pe=0;pe<3;pe++){let I=new L(new gt(1.42,.06,6,12,Math.PI*.34),X);I.rotation.x=Math.PI/2+(pe===1?.32:-.25),I.rotation.z=pe/3*Math.PI*2,I.position.y=1.15,z.add(I)}z.add(we,et,Ge),e.add(z);let ze=new ge;ze.visible=!1;let N=new xe({color:"#ff881a",transparent:!0,opacity:.32,wireframe:!0,blending:be,depthWrite:!1}),Ut=new xe({color:"#ffdd44",transparent:!0,opacity:.9,blending:be,depthWrite:!1}),je=new L(new Ai(1.38,1),N);je.position.y=1.15;let rt=new L(new gt(1.32,.05,8,28),Ut);rt.rotation.x=Math.PI/2,rt.position.y=1.1;let Fe=new L(new gt(1.15,.04,8,28),Ut);Fe.rotation.x=Math.PI/2+.55,Fe.position.y=1.15,ze.add(je,rt,Fe),e.add(ze);let xt=new ge;xt.visible=!1;let Ne=new xe({color:"#ff1a35",transparent:!0,opacity:.24,wireframe:!0,blending:be,depthWrite:!1}),C=new xe({color:"#ff1a35",transparent:!0,opacity:.88,blending:be,depthWrite:!1}),S=new L(new Ai(1.32,1),Ne);S.position.y=1.12;let G=new L(new gt(1.22,.045,8,32),C);G.rotation.x=Math.PI/2,G.position.y=1.1,xt.add(S,G),e.add(xt);let re=new ge;re.visible=!1;let fe=new xe({color:"#ff2244",transparent:!0,opacity:.78,blending:be,depthWrite:!1}),se=new L(new gt(.95,.04,8,28),fe);se.rotation.x=Math.PI/2,se.position.y=.12;let Ue=new L(new gt(.75,.03,8,24),new xe({color:"#ffffff",transparent:!0,opacity:.85,blending:be,depthWrite:!1}));Ue.rotation.x=Math.PI/2,Ue.position.y=.26,re.add(se,Ue),e.add(re);let Ee=new ge;Ee.position.set(0,.36,.22),o.add(Ee);let Re=new ge;Re.visible=!1;let dt=new xe({color:"#ff7a18",transparent:!0,opacity:.86,blending:be,depthWrite:!1,side:ut}),ye=new xe({color:"#ffd480",transparent:!0,opacity:.98,blending:be,depthWrite:!1}),Ce=new xe({color:"#ff7a18",transparent:!0,opacity:.72,blending:be,depthWrite:!1}),Xe=[];[-.22,.22].forEach(pe=>{let I=new ge;I.position.set(pe,-.06,.14),I.rotation.x=.42;let te=new L(new Ze(.065,.085,.14,10),t.suit);te.position.y=.04;let V=new L(new gt(.088,.022,6,14),Ce);V.rotation.x=Math.PI/2,V.position.y=-.03;let $=new Bt(.145,1.05,12,1,!0);$.rotateX(Math.PI),$.translate(0,-.525,0);let ue=new L($,dt),oe=new Bt(.072,.68,10);oe.rotateX(Math.PI),oe.translate(0,-.34,0);let Pe=new L(oe,ye);I.add(te,V,ue,Pe),Re.add(I),Xe.push({pod:I,outerFlame:ue,coreFlame:Pe,ring:V})}),Ee.add(Re);let We={};function Ae(pe=1.5,I=t.suit,te=t.secondary,V=t.bladeCore,$=t.bladeAura){let ue=new ge;ue.position.set(0,-.06,-.04);let oe=new L(new Ze(.028,.028,.28,8),I);oe.rotation.x=Math.PI/2,oe.position.set(0,0,.02);let Pe=new L(new _e(.17,.045,.06),te);Pe.position.set(0,0,-.14);let Ve=new L(new _e(.048,.022,pe),V);Ve.position.set(0,0,-.16-pe/2);let ot=new L(new _e(.125,.014,pe+.08),$);return ot.position.set(0,0,-.16-pe/2),ue.add(oe,Pe,Ve,ot),ue}{let pe=new ge,I=new ge,te=new ge,V=new xe({color:"#ff7b14",transparent:!0,opacity:.78,blending:be,depthWrite:!1,side:ut});[-1,1].forEach(it=>{let at=it===-1?I:te;at.position.set(it*.14,.08,.06);for(let _t=0;_t<3;_t++){let Ot=new L(new _e(.13,1.2-_t*.16,.05),_t===0?t.primary:t.secondary);Ot.position.set(it*(.44+_t*.22),.26-_t*.16,.08+_t*.05),Ot.rotation.z=-it*(.85+_t*.22),at.add(Ot);let Pt=new L(new Bt(.12,.9-_t*.12,5),V);Pt.position.set(it*(.62+_t*.24),.42-_t*.18,.1+_t*.05),Pt.rotation.z=-it*(1.05+_t*.2),at.add(Pt)}pe.add(at)});let $=new ge;$.visible=!1;let ue=new xe({color:"#ffe640",transparent:!0,opacity:.94,blending:be,depthWrite:!1,side:ut}),oe=new xe({color:"#ff5500",transparent:!0,opacity:.72,blending:be,depthWrite:!1,side:ut});[-1,1].forEach(it=>{for(let at=0;at<4;at++){let _t=new ge,Ot=2.65-at*.22,Pt=new L(new Bt(.18,Ot,4),ue);Pt.position.y=Ot*.5;let jt=new L(new Bt(.32,Ot*1.15,4),oe);jt.position.y=Ot*.55,_t.add(jt,Pt),_t.position.set(it*.18,.12-at*.05,.16),_t.rotation.z=-it*(.45+at*.36),_t.rotation.x=.28+at*.08,$.add(_t)}}),pe.add($),Ee.add(pe);let Pe=Ae(1.52),Ve=new ge;Ve.visible=!1;let ot=new L(new Bt(.32,3.2,8),ue);ot.rotation.x=-Math.PI/2,ot.position.set(0,0,-1.75);let De=new L(new Bt(.62,3.8,10,1,!0),oe);De.rotation.x=-Math.PI/2,De.position.set(0,0,-1.6),Ve.add(De,ot),Pe.add(Ve),A.hand.add(Pe),We.kagari={back:pe,weapons:[Pe],wL:I,wR:te,afterburnersFan:$,lanceGlow:Ve,funnels:[]}}{let pe=new yt({color:"#dce6f2",roughness:.28,metalness:.45}),I=new yt({color:"#1b222e",roughness:.36,metalness:.6}),te=new xe({color:"#38e8ff",transparent:!0,opacity:.94,blending:be,depthWrite:!1,side:ut}),V=new ge;[-1,1].forEach(Et=>{let wt=new ge;wt.position.set(Et*.46,.24,-.02),wt.rotation.z=-Et*.2,wt.rotation.x=.14;let kt=new L(new _e(.16,.92,.28),t.primary);kt.position.y=.34;let Dt=new L(new _e(.18,.78,.12),I);Dt.position.set(0,.36,-.1);let ct=new L(new _e(.08,.22,.08),t.secondary);ct.position.set(Et*.06,.62,-.08),wt.add(kt,Dt,ct),V.add(wt)});let $=new ge,ue=new ge;[-1,1].forEach(Et=>{let wt=Et===-1?$:ue;wt.position.set(Et*.28,.02,.12);let kt=new L(new _e(.45,.14,.16),I);kt.position.set(Et*.24,.04,.08),wt.add(kt);let Dt=new ge;Dt.position.set(Et*.92,.22,.16),Dt.rotation.z=-Et*.26,Dt.rotation.y=-Et*.34;let ct=new L(new _e(.76,1.38,.14),pe),Xt=new L(new _e(.54,1.18,.18),t.primary),en=new L(new Ze(.22,.22,.21,6),te);en.rotation.x=Math.PI/2,en.position.set(0,.18,0);let w=new L(new _e(.78,.08,.16),t.secondary);w.position.set(0,-.45,0),Dt.add(ct,Xt,en,w),wt.add(Dt);let k=new ge;k.position.set(Et*.88,-.78,.24),k.rotation.z=-Et*.52,k.rotation.y=-Et*.22;let J=new L(new _e(.66,1.32,.12),pe),j=new L(new _e(.46,1.12,.15),t.primary),W=new L(new Ze(.24,.24,.18,6),te);W.rotation.x=Math.PI/2,W.position.set(0,.15,0),k.add(J,j,W),wt.add(k),V.add(wt)}),Ee.add(V);let oe=new ge;oe.position.set(.02,-.02,-.02);let Pe=new L(new _e(.32,.34,.36),I);Pe.position.set(0,.1,0);let Ve=new L(new _e(.12,.34,.38),t.primary);Ve.position.set(-.18,.12,-.02);let ot=new L(new _e(.12,.36,.4),pe);ot.position.set(.18,.12,-.02);let De=new L(new _e(.46,.06,.4),t.secondary);De.position.set(0,.26,0);let it=new L(new Ze(.11,.11,.06,6),te);it.position.set(0,.02,-.2),it.rotation.x=Math.PI/2,oe.add(Pe,Ve,ot,De,it);let at=new ge;at.position.set(0,-.06,-.22);let _t=new L(new _e(.32,.14,.34),I),Ot=new L(new Ze(.11,.11,.05,6),te);Ot.position.set(0,-.06,-.02),at.add(_t,Ot);for(let Et=0;Et<4;Et++){let wt=-.115+Et*.076,kt=Et===1||Et===2?.28:.23,Dt=new L(new _e(.058,.07,kt),I);Dt.position.set(wt,-.01,-.18-kt*.45),Dt.rotation.x=.08,at.add(Dt)}let Pt=new L(new _e(.075,.075,.2),I);Pt.position.set(-.2,-.02,-.06),Pt.rotation.y=.55,at.add(Pt),oe.add(at);let jt=[];for(let Et=0;Et<3;Et++){let wt=new L(new Ze(.11,.11,.03,6),te);wt.rotation.x=Math.PI/2;let kt=(Et-1)*.26,Dt=.22+(Et===1?.14:0),ct=-.14-(Et===1?.1:0);wt.position.set(kt,Dt,ct),wt.userData.base=new _(kt,Dt,ct),oe.add(wt),jt.push(wt)}A.hand.add(oe);let Qt=new ge;Qt.position.set(-.02,-.05,-.04);let ri=new L(new _e(.13,.16,.62),I);ri.position.set(0,0,-.24);let _n=new L(new Ze(.1,.1,.12,10),t.secondary);_n.rotation.x=Math.PI/2,_n.position.set(0,0,.02);let $n=new L(new _e(.08,.06,.54),t.primary);$n.position.set(0,.09,-.26);let fn=new L(new Bt(.075,.42,4),te);fn.rotation.x=-Math.PI/2,fn.position.set(0,.02,-.74),Qt.add(ri,_n,$n,fn),q.hand.add(Qt);let wn=[];[O,Y].forEach(Et=>{let wt=new ge;wt.position.set(0,.02,-.12);let kt=new L(new Bt(.11,.42,4),t.primary);kt.rotation.x=-Math.PI*.35,kt.position.set(0,.08,-.1);let Dt=new L(new Bt(.045,.12,4),t.secondary);Dt.rotation.x=-Math.PI*.35,Dt.position.set(0,.24,-.22),wt.add(kt,Dt),Et.knee.add(wt),wn.push(wt)}),We.shizuku={back:V,weapons:[oe,Qt,...wn],shieldWingL:$,shieldWingR:ue,hexBits:jt,funnels:[]}}{let pe=new ge,I=new ge,te=new ge;[-1,1].forEach(ct=>{let Xt=ct===-1?I:te;Xt.position.set(ct*.14,.08,.08);let en=new L(new Ze(.09,.13,.65,8),t.suit);en.rotation.x=.5,en.position.set(ct*.25,.08,.14);let w=new L(new _e(1.38,.24,.05),t.primary);w.position.set(ct*.78,.24,.14),w.rotation.z=ct*.28,w.rotation.y=-ct*.24;let k=new L(new _e(1.42,.08,.04),t.bladeCore);k.position.set(ct*.78,.36,.14),k.rotation.z=ct*.28,k.rotation.y=-ct*.24,Xt.add(en,w,k),pe.add(Xt)});let V=new ge;V.position.set(0,-.04,.26),V.visible=!1;let $=new yt({color:"#1b2229",roughness:.32,metalness:.72}),ue=new yt({color:"#f2c438",emissive:"#b8860b",emissiveIntensity:.4,roughness:.24,metalness:.65}),oe=new xe({color:"#a8ff2e",transparent:!0,opacity:.94,blending:be,depthWrite:!1}),Pe=new xe({color:"#ffea38",transparent:!0,opacity:.96,blending:be,depthWrite:!1}),Ve=new L(new gt(.92,.12,8,28),$),ot=new L(new gt(.45,.045,8,20),oe),De=new L(new _e(.9,.035,.035),oe),it=new L(new _e(.035,.9,.035),oe);V.add(Ve,ot,De,it);for(let ct=0;ct<6;ct++){let Xt=ct/6*Math.PI*2,en=new L(new _e(.18,.34,.06),ct%2===0?oe:ue);en.position.set(Math.cos(Xt)*1.12,Math.sin(Xt)*1.12,0),en.rotation.z=Xt-Math.PI/2,V.add(en)}pe.add(V),Ee.add(pe);let at=new ge;at.position.set(.32,.22,-.35),at.visible=!1;let _t=new L(new Ze(.24,.28,.95,14),$);_t.rotation.x=Math.PI/2,_t.position.set(0,0,.18);let Ot=new L(new Ze(.36,.32,1.35,16),oe);Ot.rotation.x=Math.PI/2,Ot.position.set(0,0,-.85);let Pt=new L(new _e(.32,.22,1.85),$);Pt.position.set(0,.34,-.78);let jt=new L(new _e(.34,.22,1.65),$);jt.position.set(0,-.34,-.72);let Qt=new L(new gt(.39,.055,8,20),ue);Qt.position.set(0,0,-.45);let ri=new L(new gt(.41,.06,8,20),ue);ri.position.set(0,0,-1.25);for(let ct=0;ct<4;ct++){let Xt=ct/4*Math.PI*2+Math.PI/4,en=new L(new Bt(.065,1.35,4),ue);en.position.set(Math.cos(Xt)*.72,Math.sin(Xt)*.72,-1.18),en.rotation.z=Xt-Math.PI/2,at.add(en)}let _n=new L(new Ze(.32,.36,.68,16),$);_n.rotation.x=Math.PI/2,_n.position.set(0,0,-1.82);let $n=new L(new gt(.32,.065,10,20),ue);$n.position.set(0,0,-2.16);let fn=new L(new vn(.28,12,10),Pe);fn.position.set(0,0,-2.14);let wn=[],Et=new xe({color:"#a855ff",transparent:!0,opacity:.72,side:ut,blending:be,depthWrite:!1}),wt=new xe({color:"#d4ff44",transparent:!0,opacity:.9,wireframe:!0,blending:be,depthWrite:!1});for(let ct=0;ct<3;ct++){let Xt=new ge,en=new L(new Xi(.46,.68),Et),w=new L(new Xi(.49,.71),wt);Xt.add(en,w);let k=ct/3*Math.PI*2;Xt.position.set(Math.cos(k)*.88,Math.sin(k)*.88,-.95-ct*.2),Xt.userData={angle:k,z:-.95-ct*.2},at.add(Xt),wn.push(Xt)}at.add(_t,Ot,Pt,jt,Qt,ri,_n,$n,fn),o.add(at);let kt=Ae(1.08);q.hand.add(kt);let Dt=Ae(1.08);A.hand.add(Dt),We.hayate={back:pe,weapons:[kt,Dt],wL:I,wR:te,x004Ring:V,vectorCannon:at,vectorCards:wn,muzzleCore:fn,funnels:[]}}{let V=function(Ve,ot="upper"){let De=ot==="upper",it=new ge;it.position.set(Ve*(De?.44:.48),De?.24:-.44,.06),pe.add(it);let at=new L(new Ze(.15,.15,.18,10),t.suit);at.rotation.z=Math.PI/2,it.add(at);let _t=De?.22:-.22,Ot=De?-Ve*.52:Ve*.56,Pt=new L(new _e(.18,.64,.2),t.suit);Pt.position.set(Ve*.26,_t,-.02),Pt.rotation.z=Ot,it.add(Pt);let jt=new L(new _e(.24,.54,.26),t.primary);jt.position.set(Ve*.29,_t*1.15,-.02),jt.rotation.z=Ot,it.add(jt);let Qt=new ge;Qt.position.set(Ve*(De?.54:.6),De?.44:-.42,-.04),it.add(Qt);let ri=new L(new vn(.15,10,8),t.glow);Qt.add(ri);let _n=new L(new _e(.32,.34,De?.78:.72),De?t.suit:t.primary);_n.position.set(0,-.04,-.42),Qt.add(_n);let $n=new L(new _e(.35,.18,De?.68:.62),De?t.primary:t.suit);$n.position.set(0,.08,-.42),Qt.add($n);let fn=new L(new Ze(.055,.055,.64,8),t.secondary);fn.rotation.x=Math.PI/2,fn.position.set(Ve*.14,.09,-.4),Qt.add(fn);let wn=new ge;wn.position.set(0,-.04,De?-.9:-.84),Qt.add(wn);let Et=new L(new _e(.38,.36,.36),De?t.suit:t.secondary),wt=new L(new Ze(.17,.17,.1,6),t.glow);wt.rotation.x=Math.PI/2,wt.position.set(0,0,-.19);for(let Dt=-1;Dt<=1;Dt++){let ct=new L(new _e(.095,.13,.24),De?t.secondary:t.suit);ct.position.set(Dt*.12,-.1,-.22),ct.rotation.x=.25,wn.add(ct)}let kt=new L(new _e(.11,.13,.22),t.primary);return kt.position.set(-Ve*.22,-.02,-.12),kt.rotation.y=Ve*.45,wn.add(Et,wt,kt),{basePivot:it,elbowPivot:Qt,fist:wn}},pe=new ge,I=new L(new _e(.56,.48,.28),t.primary);I.position.set(0,.04,.08),pe.add(I);let te=new L(new _e(.92,.2,.24),t.suit);te.position.set(0,-.44,.08),pe.add(te),[-1,1].forEach(Ve=>{let ot=new L(new _e(.18,.56,.16),t.secondary);ot.position.set(Ve*.36,.32,.12),ot.rotation.z=-Ve*.35,pe.add(ot)});let $=V(-1,"upper"),ue=V(1,"upper"),oe=V(-1,"lower"),Pe=V(1,"lower");Ee.add(pe),We.kaina={back:pe,weapons:[],mechArmL:$,mechArmR:ue,mechArmLowerL:oe,mechArmLowerR:Pe,funnels:[]}}{let pe=new ge,I=new L(new gt(.66,.03,8,28),t.glow);I.position.set(0,.32,.26),pe.add(I);let te=[];for(let Ve=0;Ve<6;Ve++){let ot=Ve<3?-1:1,De=Ve%3,it=new ge,at=new L(new _e(.12,1.18-De*.14,.06),De%2===0?t.primary:t.suit),_t=new L(new _e(.05,1.2-De*.14,.045),De%2===0?t.suit:t.accentWhite);_t.position.set(ot*.068,0,0),it.add(at,_t);let Ot=ot*(.62+De*.34),Pt=.65-De*.34,jt=.18+De*.06;it.position.set(Ot,Pt,jt),it.rotation.z=-ot*(.45+De*.22),it.userData.base=new _(Ot,Pt,jt),pe.add(it),te.push(it)}Ee.add(pe);let V=new ge;V.position.set(0,-.06,-.04);let $=new L(new Ze(.03,.03,.3,8),t.suit);$.rotation.x=Math.PI/2,$.position.set(0,0,.02);let ue=new L(new _e(.24,.06,.08),t.primary);ue.position.set(0,0,-.14);let oe=new L(new _e(.075,.024,1.58),t.zeroBladeSolid);oe.position.set(0,0,-.96);let Pe=new L(new _e(.15,.016,1.66),t.bladeAura);Pe.position.set(0,0,-.96),V.add($,ue,oe,Pe),A.hand.add(V),We.zero={back:pe,weapons:[V],funnels:te,halo:I}}let ft=i;function tt(pe){let I=vt(pe);ft=I.id;let te=I.id==="zero";t.primary.color.set(I.primary),t.primary.emissive.set(te?"#ffffff":I.primary),t.primary.emissiveIntensity=te?.08:.26,t.secondary.color.set(I.secondary),t.secondary.emissive.set(te?"#0a0c10":I.secondary),t.secondary.emissiveIntensity=te?.04:.3,t.glow.color.set(I.glow),t.bladeCore.color.set(I.bladeCore||I.accent),t.bladeAura.color.set(I.bladeColor||I.primary),t.suit.color.set(I.suitColor||"#171d28"),t.hair.color.set(I.hairColor||"#f2d07a"),dt.color.set(I.jetFlameColor||I.primary),ye.color.set(I.jetCoreColor||"#ffffff"),Ce.color.set(I.jetFlameColor||I.primary),y.visible=!te,b.visible=te,f.visible=te;for(let[V,$]of Object.entries(We)){let ue=V===I.id;$.back.visible=ue,$.weapons.forEach(oe=>{oe.visible=ue}),$.vectorCannon&&($.vectorCannon.visible=!1),$.x004Ring&&($.x004Ring.visible=!1),$.afterburnersFan&&($.afterburnersFan.visible=!1),$.lanceGlow&&($.lanceGlow.visible=!1)}ze.visible=!1}return tt(i),{root:e,hips:n,torso:o,head:g,skirtGroup:r,leftArm:q,rightArm:A,leftLeg:O,rightLeg:Y,backMount:Ee,jetFlames:Re,jetCones:Xe,jetOuterMat:dt,jetCoreMat:ye,formGear:We,mats:t,shizukuBlueCircle:z,shizukuShieldPlates:Z,kagariChargeShield:ze,invulnAura:xt,invulnShellMat:Ne,invulnRingMat:C,overdriveAura:re,setForm:tt,getAceId:()=>ft}}function eh(i="raye"){let e=i==="raye",t=new ge,n=new yt({color:e?"#1c2a42":"#111319",roughness:.45,metalness:.3}),s=new yt({color:e?"#f0f5ff":"#1b1f29",emissive:e?"#3366aa":"#2a0810",emissiveIntensity:.2,roughness:.3,metalness:.45}),r=new yt({color:"#ff1f3a",emissive:"#ff1f3a",emissiveIntensity:.4,roughness:.3}),o=new yt({color:"#ffdfca",roughness:.65}),a=new yt({color:e?"#f4d276":"#d2d7e2",roughness:.48}),c=new xe({color:e?"#88ddff":"#ff2244"}),l=new yt({color:e?"#e8f4ff":"#ff1938",emissive:e?"#44aaff":"#ff1133",emissiveIntensity:1.25,roughness:.2}),h=new xe({color:e?"#66ccff":"#ff2244",transparent:!0,opacity:.65,blending:be,depthWrite:!1}),f=new ge;f.position.set(0,1,0),t.add(f);let d=new L(new Ze(.17,.22,.22,10),n);f.add(d);let u=new L(new Bt(.32,.34,10,1,!0),s);u.position.set(0,-.18,0),f.add(u);let m=new ge;m.position.set(0,.12,0),f.add(m);let x=new L(new Ze(.22,.16,.46,10),n);x.position.set(0,.23,0),m.add(x);let g=new L(new _e(.42,.26,.28),s);g.position.set(0,.31,0),m.add(g);let p=new L(new _e(.12,.24,.06),r);p.position.set(0,.34,-.16),m.add(p);let T=new ge;T.position.set(0,.55,0),m.add(T);let R=new L(new vn(.2,12,10),o);R.position.set(0,.2,0),T.add(R);let E=new L(new vn(.215,12,10,0,Math.PI*2,0,Math.PI*.62),a);E.position.set(0,.23,.02),T.add(E);let y=new L(new Bt(.17,.42,8),a);y.position.set(0,.12,.17),y.rotation.x=.45,T.add(y);let b=new L(new _e(.24,.055,.04),c);b.position.set(0,.2,-.185),T.add(b);function D(le){let ie=new ge;ie.position.set(le*.31,.4,0),m.add(ie);let he=new L(new Wn(.06,.22,4,8),n);he.position.set(0,-.15,0),ie.add(he);let ae=new ge;ae.position.set(0,-.29,0),ie.add(ae);let X=new L(new Wn(.058,.2,4,8),s);X.position.set(0,-.12,0),ae.add(X);let Z=new ge;Z.position.set(0,-.25,0),ae.add(Z);let ee=new L(new _e(.08,.09,.06),o);return ee.position.set(0,-.04,0),Z.add(ee),{shoulder:ie,elbow:ae,hand:Z}}let P=D(-1),M=D(1),v=new ge;v.position.set(0,-.05,-.04);let B=new L(new Ze(.026,.026,.26,8),n);B.rotation.x=Math.PI/2;let K=new L(new _e(.2,.05,.07),r);K.position.set(0,0,-.14);let q=new L(new _e(.068,.022,1.48),l);q.position.set(0,0,-.9);let A=new L(new _e(.13,.015,1.54),h);A.position.set(0,0,-.9),v.add(B,K,q,A),M.hand.add(v);function F(le){let ie=new ge;ie.position.set(le*.14,-.05,0),f.add(ie);let he=new L(new Wn(.082,.28,4,8),n);he.position.set(0,-.2,0),ie.add(he);let ae=new ge;ae.position.set(0,-.43,0),ie.add(ae);let X=new L(new Ze(.08,.09,.42,8),s);X.position.set(0,-.21,0),ae.add(X);let Z=new L(new _e(.14,.1,.24),n);return Z.position.set(0,-.43,-.04),ae.add(Z),{hip:ie,knee:ae}}let O=F(-1),Y=F(1),z=new xe({color:"#ff1a35",transparent:!0,opacity:.85,blending:be,depthWrite:!1}),ne=new L(new gt(.88,.04,8,28),z);return ne.rotation.x=Math.PI/2,ne.position.y=1.05,t.add(ne),t.visible=!1,{root:t,hips:f,torso:m,head:T,leftArm:P,rightArm:M,leftLeg:O,rightLeg:Y,invulnRing:ne,invulnRingMat:z,who:i}}var dl=class{constructor(e){this.scene=e,this.items=[],this.shakeTime=0,this.shakeAmp=0,this.hitStopTimer=0}triggerShake(e=.22,t=.16){this.shakeAmp=Math.max(this.shakeAmp,e),this.shakeTime=Math.max(this.shakeTime,t)}triggerHitStop(e=.045){this.hitStopTimer=Math.max(this.hitStopTimer,e)}spawnSlashArc({pos:e,yaw:t=0,roll:n=0,pitch:s=0,radius:r=2.4,color:o="#ff6218",coreColor:a="#fff2d0",life:c=.24}){let l=new ge;l.position.copy(e),l.rotation.order="YXZ",l.rotation.set(s,t,n);let h=new Cn(r*.56,r,24,1,-Math.PI*.52,Math.PI*1.04),f=new xe({color:o,transparent:!0,opacity:.9,side:ut,blending:be,depthWrite:!1}),d=new L(h,f);d.rotation.x=-Math.PI/2;let u=new Cn(r*.78,r*.96,24,1,-Math.PI*.45,Math.PI*.9),m=new xe({color:a,transparent:!0,opacity:.96,side:ut,blending:be,depthWrite:!1}),x=new L(u,m);x.rotation.x=-Math.PI/2,x.position.y=.02,l.add(d,x),this.scene.add(l),this.items.push({obj:l,mats:[f,m],geos:[h,u],life:c,maxLife:c,update:(g,p)=>{l.scale.setScalar(.85+g*.55),l.rotateY(p*4.5),f.opacity=(1-g)*.9,m.opacity=(1-g)*.98}})}spawnSwordRibbon({pos:e,yaw:t=0,roll:n=0,pitch:s=0,radius:r=2.9,arcSpan:o=Math.PI*1.28,color:a="#ff6218",secondary:c="#ffbb24",coreColor:l="#ffffff",life:h=.36,spinDir:f=1}){let d=new ge;d.position.copy(e),d.rotation.order="YXZ",d.rotation.set(s,t,n);let u=-o*.5,m=new Cn(r*.36,r*1.12,32,1,u,o),x=new xe({color:a,transparent:!0,opacity:.78,side:ut,blending:be,depthWrite:!1}),g=new L(m,x);g.rotation.x=-Math.PI/2;let p=new Cn(r*.62,r*1.04,32,1,u+.08,o*.88),T=new xe({color:c,transparent:!0,opacity:.9,side:ut,blending:be,depthWrite:!1}),R=new L(p,T);R.rotation.x=-Math.PI/2,R.position.y=.025;let E=new Cn(r*.9,r*1.03,32,1,u+.14,o*.78),y=new xe({color:l,transparent:!0,opacity:.98,side:ut,blending:be,depthWrite:!1}),b=new L(E,y);b.rotation.x=-Math.PI/2,b.position.y=.045;let D=new Cn(r*.68,r*1.02,24,1,u+.1,o*.84),P=new xe({color:a,transparent:!0,opacity:.55,side:ut,blending:be,depthWrite:!1}),M=new L(D,P);M.rotation.x=-Math.PI/2+.28,M.position.y=.06,d.add(g,R,b,M),this.scene.add(d);let v=new ii(.085,0),B=new xe({color:c,transparent:!0,opacity:.95,blending:be,depthWrite:!1}),K=[];for(let q=0;q<9;q++){let A=u+q/8*o,F=new L(v,B),O=r*(.86+q%3*.09);F.position.set(Math.cos(A)*O,(Math.random()-.5)*.18,-Math.sin(A)*O),F.scale.set(1.6,.7,.7),d.add(F),K.push({mesh:F,ang:A,speed:1.4+Math.random()*1.6})}this.items.push({obj:d,mats:[x,T,y,P,B],geos:[m,p,E,D,v],life:h,maxLife:h,update:(q,A)=>{let F=.8+Math.sin(Math.min(1,q*1.4)*Math.PI*.5)*.45+q*.18;d.scale.setScalar(F),d.rotateY(A*6.2*f);let O=Math.pow(1-q,1.35);x.opacity=O*.78,T.opacity=O*.92,y.opacity=Math.max(0,1-q*1.15)*.98,P.opacity=O*.55,B.opacity=O*.95,K.forEach(Y=>{Y.mesh.position.x+=Math.cos(Y.ang)*Y.speed*A,Y.mesh.position.z-=Math.sin(Y.ang)*Y.speed*A})}})}spawnJetExhaustPuff({pos:e,vel:t,color:n="#ff7a18",coreColor:s="#ffffff",size:r=.17,life:o=.26}){let a=new ge;a.position.copy(e);let c=new vn(r,7,7),l=new xe({color:n,transparent:!0,opacity:.78,blending:be,depthWrite:!1}),h=new vn(r*.48,6,6),f=new xe({color:s,transparent:!0,opacity:.92,blending:be,depthWrite:!1});a.add(new L(c,l),new L(h,f)),this.scene.add(a);let d=t?t.clone():new _(0,-1.6,0);this.items.push({obj:a,mats:[l,f],geos:[c,h],life:o,maxLife:o,update:(u,m)=>{a.position.addScaledVector(d,m),a.scale.setScalar(1+u*.95),l.opacity=(1-u)*.78,f.opacity=(1-u)*.92}})}spawnRing({pos:e,color:t="#00e5ff",startR:n=.4,endR:s=4.2,life:r=.38,vertical:o=!1}){let a=new gt(1,.08,8,28),c=new xe({color:t,transparent:!0,opacity:.9,blending:be,depthWrite:!1}),l=new L(a,c);l.position.copy(e),o||(l.rotation.x=Math.PI/2),l.scale.setScalar(n),this.scene.add(l),this.items.push({obj:l,mats:[c],geos:[a],life:r,maxLife:r,update:h=>{let f=1-Math.pow(1-h,3);l.scale.setScalar(n+(s-n)*f),c.opacity=(1-h)*.88}})}spawnHexagonGround({pos:e,radius:t=2.45,startColor:n="#ff1a35",endColor:s="#ffffff",life:r=.58}){let o=new ge;o.position.set(e.x,e.y+.08,e.z);let a=new Je(n),c=new Je(s),l=new Cn(t*.86,t,6),h=new xe({color:n,transparent:!0,opacity:.95,side:ut,blending:be,depthWrite:!1}),f=new L(l,h);f.rotation.x=-Math.PI/2;let d=new Cn(t*.52,t*.62,6),u=new xe({color:"#ffffff",transparent:!0,opacity:.88,side:ut,blending:be,depthWrite:!1}),m=new L(d,u);m.rotation.x=-Math.PI/2,m.position.y=.02;let x=new gt(t*.94,.05,6,6),g=new xe({color:n,transparent:!0,opacity:.95,blending:be,depthWrite:!1}),p=new L(x,g);p.rotation.x=Math.PI/2,p.position.y=.03;let T=new _e(.06,.04,t*.88),R=new xe({color:n,transparent:!0,opacity:.78,blending:be,depthWrite:!1});for(let E=0;E<6;E++){let y=E/6*Math.PI*2,b=new L(T,R);b.rotation.y=y,b.position.set(Math.sin(y)*t*.44,.02,Math.cos(y)*t*.44),o.add(b)}o.add(f,m,p),this.scene.add(o),this.items.push({obj:o,mats:[h,u,g,R],geos:[l,d,x,T],life:r,maxLife:r,update:(E,y)=>{let b=E<.2?.35+E/.2*.65:1+E*.14;o.scale.setScalar(b),f.rotation.z+=y*2.2,p.rotation.z+=y*2.2,m.rotation.z-=y*3.4;let D=a.clone().lerp(c,E*.55);h.color.copy(D),g.color.copy(D),R.color.copy(D);let P=E>.82?(1-E)/.18:1;h.opacity=P*.95,u.opacity=P*.88,g.opacity=P*.95,R.opacity=P*.78}})}spawnBeam({start:e,end:t,radius:n=.16,color:s="#00e5ff",coreColor:r="#ffffff",life:o=.28}){let a=new _().subVectors(t,e),c=Math.max(.2,a.length()),l=new _().addVectors(e,t).multiplyScalar(.5),h=new ge;h.position.copy(l),h.quaternion.setFromUnitVectors(new _(0,1,0),a.clone().normalize());let f=new Ze(n,n*1.15,c,12,1,!0),d=new xe({color:s,transparent:!0,opacity:.78,side:ut,blending:be,depthWrite:!1}),u=new Ze(n*.42,n*.42,c,10),m=new xe({color:r,transparent:!0,opacity:.98,blending:be,depthWrite:!1});h.add(new L(f,d),new L(u,m)),this.scene.add(h),this.items.push({obj:h,mats:[d,m],geos:[f,u],life:o,maxLife:o,update:x=>{let g=x<.2?.4+x*3:1-(x-.2)/.8;h.scale.set(Math.max(.05,g),1,Math.max(.05,g)),d.opacity=Math.max(0,(1-x)*.82),m.opacity=Math.max(0,(1-x)*.98)}})}spawnEnergyPillar({pos:e,radius:t=1.6,height:n=8,color:s="#ff6218",coreColor:r="#ffdd66",life:o=.65}){let a=new ge;a.position.copy(e);let c=new Ze(t*.7,t*1.25,n,14,1,!0);c.translate(0,n/2,0);let l=new xe({color:s,transparent:!0,opacity:.75,side:ut,blending:be,depthWrite:!1}),h=new Ze(t*.35,t*.6,n*.92,10,1,!0);h.translate(0,n*.46,0);let f=new xe({color:r,transparent:!0,opacity:.9,side:ut,blending:be,depthWrite:!1});a.add(new L(c,l),new L(h,f)),this.scene.add(a),this.items.push({obj:a,mats:[l,f],geos:[c,h],life:o,maxLife:o,update:(d,u)=>{a.rotation.y+=u*7;let m=d<.25?d/.25:1,x=d>.65?1-(d-.65)/.35:1;a.scale.set(.6+m*.5,Math.max(.05,m*x),.6+m*.5),l.opacity=Math.max(0,(1-d)*.8),f.opacity=Math.max(0,(1-d)*.95)}})}spawnPillarCage({center:e,radius:t=2.6,count:n=6,color:s="#ffbb22",life:r=1.15}){for(let o=0;o<n;o++){let a=o/n*Math.PI*2,c=new _e(.5,4.2,.5);c.translate(0,2.1,0);let l=new yt({color:s,emissive:"#ff8800",emissiveIntensity:.9,transparent:!0,opacity:.92,roughness:.25}),h=new L(c,l);h.position.set(e.x+Math.cos(a)*t,e.y,e.z+Math.sin(a)*t),h.rotation.y=-a,h.rotation.z=-.18,this.scene.add(h),this.items.push({obj:h,mats:[l],geos:[c],life:r,maxLife:r,update:f=>{let d=f<.16?f/.16:1,u=f>.72?1-(f-.72)/.28:1;h.scale.set(1,Math.max(.05,d),1),l.opacity=Math.max(0,u*.92)}})}}spawnChainBind({targetObj:e,color:t="#ffbb22",life:n=1}){let s=new ge;s.position.set(0,0,0);let r=new gt(.11,.032,6,10),o=new yt({color:t,emissive:"#ff9900",emissiveIntensity:1.25,roughness:.25,metalness:.75,transparent:!0,opacity:.96}),a=new gt(.82,.04,8,24),c=new xe({color:"#ffe57a",transparent:!0,opacity:.85,blending:be,depthWrite:!1});[{y:.72,rx:.28,rz:.22,r:.66},{y:1.18,rx:-.32,rz:-.25,r:.72},{y:1.56,rx:.18,rz:-.18,r:.62}].forEach(d=>{let u=new ge;u.position.y=d.y,u.rotation.set(d.rx,0,d.rz);let m=14;for(let x=0;x<m;x++){let g=x/m*Math.PI*2,p=new L(r,o);p.position.set(Math.cos(g)*d.r,0,Math.sin(g)*d.r),p.rotation.y=-g,x%2===0&&(p.rotation.x=Math.PI/2),u.add(p)}s.add(u)});let h=new Ze(.03,.03,1.55,6);for(let d=0;d<4;d++){let u=d/4*Math.PI*2+Math.PI/4,m=new L(h,o);m.position.set(Math.cos(u)*.92,.62,Math.sin(u)*.92),m.rotation.z=Math.cos(u)*.45,m.rotation.x=-Math.sin(u)*.45,s.add(m)}let f=new L(a,c);f.rotation.x=Math.PI/2,f.position.y=.08,s.add(f),e.add(s),this.items.push({obj:s,parent:e,mats:[o,c],geos:[r,a,h],life:n,maxLife:n,update:(d,u)=>{let m=d<.12?1.35-d/.12*.35:1;if(s.scale.setScalar(m),f.rotation.z+=u*3.2,d>.85){let x=(1-d)/.15;o.opacity=x*.96,c.opacity=x*.85}}})}spawnChargeAura({targetObj:e,color:t="#ff6218",secondary:n="#ffbb24",life:s=2}){let r=new ge,o=new gt(1.35,.055,8,32),a=new xe({color:t,transparent:!0,opacity:.85,blending:be,depthWrite:!1}),c=new gt(.9,.04,8,24),l=new xe({color:n,transparent:!0,opacity:.9,blending:be,depthWrite:!1}),h=new Ze(1.15,.4,2.3,12,1,!0);h.translate(0,1.15,0);let f=new xe({color:t,transparent:!0,opacity:.32,side:ut,blending:be,depthWrite:!1}),d=new L(o,a);d.rotation.x=Math.PI/2,d.position.y=.12;let u=new L(c,l);u.rotation.x=Math.PI/2,u.position.y=.25;let m=new L(h,f);r.add(d,u,m),e.add(r),this.items.push({obj:r,parent:e,mats:[a,l,f],geos:[o,c,h],life:s,maxLife:s,update:(x,g)=>{d.rotation.z+=g*(2.5+x*6.5),u.rotation.z-=g*(4+x*8),m.rotation.y+=g*(3.5+x*7);let p=1+Math.sin(x*Math.PI*10)*.08+x*.25;d.scale.setScalar(p),u.scale.setScalar(1.25-x*.45),m.scale.set(.75+x*.45,.7+x*.6,.75+x*.45),f.opacity=.2+x*.35}})}spawnHealPulse({targetObj:e,color:t="#5cff9d",life:n=.75}){let s=new gt(.92,.04,8,28),r=new xe({color:t,transparent:!0,opacity:.85,blending:be,depthWrite:!1}),o=new L(s,r);o.rotation.x=Math.PI/2,o.position.y=.15,e.add(o),this.items.push({obj:o,parent:e,mats:[r],geos:[s],life:n,maxLife:n,update:a=>{o.position.y=.15+a*1.95,o.scale.setScalar(.85+Math.sin(a*Math.PI)*.25),r.opacity=(1-a)*.85}})}spawnDeathBurst({pos:e,aceId:t="kagari"}){let n=e.clone().add(new _(0,1.1,0)),s=e.clone().add(new _(0,.18,0));t==="kagari"?(this.spawnRing({pos:s,color:"#ff6218",startR:.4,endR:3.6,life:.75}),this.spawnSparks({pos:n,color:"#ff7b14",count:24,speed:6.5,life:.85}),this.spawnSparks({pos:n,color:"#ffbb24",count:14,speed:4.5,life:.95})):t==="shizuku"?(this.spawnRing({pos:n,color:"#38d9ff",startR:.6,endR:3.4,life:.65,vertical:!0}),this.spawnRing({pos:s,color:"#1e90ff",startR:.3,endR:3.8,life:.75}),this.spawnSparks({pos:n,color:"#88f0ff",count:28,speed:7.5,life:.75})):t==="hayate"?(this.spawnSmokePoof({pos:e,color:"#9effd2",count:14,life:.75}),this.spawnRing({pos:s,color:"#16d97a",startR:.3,endR:3.5,life:.6}),this.spawnSparks({pos:n,color:"#a8ff3e",count:18,speed:8,life:.65})):t==="kaina"?(this.spawnRing({pos:s,color:"#f5a616",startR:.5,endR:4.6,life:.65}),this.spawnSmokePoof({pos:e,color:"#e6cf9c",count:10,life:.6}),this.spawnSparks({pos:n,color:"#ffe055",count:20,speed:7,life:.7})):(this.spawnRing({pos:n,color:"#ffffff",startR:.3,endR:4.2,life:.8,vertical:!0}),this.spawnRing({pos:s,color:"#ff1a35",startR:.4,endR:4,life:.85}),this.spawnSparks({pos:n,color:"#ffffff",count:22,speed:6.5,life:.9}),this.spawnSparks({pos:n,color:"#ff1a35",count:16,speed:5.5,life:.85}))}spawnObstacleShatter({pos:e,color:t="#ffaa22",life:n=.65}){let s=e.clone().add(new _(0,1.5,0));this.spawnRing({pos:e.clone().add(new _(0,.2,0)),color:t,startR:.5,endR:4.5,life:.5}),this.spawnSparks({pos:s,color:t,count:20,speed:9.5,life:.55});let r=new ii(.32,0);for(let o=0;o<12;o++){let a=new yt({color:t,emissive:t,emissiveIntensity:.8,transparent:!0,opacity:.95,roughness:.25}),c=new L(r,a);c.position.copy(s);let l=o/12*Math.PI*2+Math.random()*.4,h=4+Math.random()*6,f=Math.cos(l)*h,d=3.5+Math.random()*5.5,u=Math.sin(l)*h;this.scene.add(c),this.items.push({obj:c,mats:[a],geos:[],life:n*(.75+Math.random()*.4),maxLife:n,update:(m,x)=>{d-=14*x,c.position.x+=f*x,c.position.y=Math.max(.1,c.position.y+d*x),c.position.z+=u*x,c.rotation.x+=x*7,c.rotation.y+=x*5,c.scale.setScalar(Math.max(.05,1-m)),a.opacity=1-m}})}}spawnSmokePoof({pos:e,color:t="#b4ffe0",count:n=10,life:s=.44}){let r=new Br(.32,0);for(let o=0;o<n;o++){let a=new xe({color:t,transparent:!0,opacity:.72,depthWrite:!1}),c=new L(r,a),l=o/n*Math.PI*2;c.position.set(e.x+Math.cos(l)*.35,e.y+.65+(Math.random()-.5)*.7,e.z+Math.sin(l)*.35);let h=Math.cos(l)*(2.4+Math.random()*1.8),f=.8+Math.random()*2.2,d=Math.sin(l)*(2.4+Math.random()*1.8);this.scene.add(c),this.items.push({obj:c,mats:[a],geos:[],life:s*(.8+Math.random()*.35),maxLife:s,update:(u,m)=>{c.position.x+=h*m,c.position.y+=f*m,c.position.z+=d*m,c.scale.setScalar(.6+u*1.5),a.opacity=(1-u)*.72}})}}spawnAfterimage({pos:e,yaw:t=0,color:n="#22e58a",life:s=.35}){let r=new ge;r.position.copy(e),r.rotation.y=t;let o=new xe({color:n,transparent:!0,opacity:.55,blending:be,depthWrite:!1}),a=new Wn(.32,.95,4,8),c=new Bt(.45,1.35,4),l=new L(a,o);l.position.y=1.05;let h=new L(c,o);h.position.set(-.55,1.25,.3),h.rotation.z=1.1;let f=new L(c,o);f.position.set(.55,1.25,.3),f.rotation.z=-1.1,r.add(l,h,f),this.scene.add(r),this.items.push({obj:r,mats:[o],geos:[a,c],life:s,maxLife:s,update:d=>{o.opacity=(1-d)*.55,r.scale.setScalar(1+d*.15)}})}spawnLinkTransform({pos:e,color:t="#ff6218",secondary:n="#ffbb24",life:s=.55}){this.spawnRing({pos:e.clone().add(new _(0,.15,0)),color:t,startR:.3,endR:2.8,life:.45}),this.spawnRing({pos:e.clone().add(new _(0,1.4,0)),color:n,startR:.2,endR:2.1,life:.4}),this.spawnEnergyPillar({pos:e,radius:1.15,height:4.5,color:t,coreColor:"#ffffff",life:s}),this.spawnSparks({pos:e.clone().add(new _(0,1.2,0)),color:n,count:16,speed:7,life:.42})}spawnSparks({pos:e,color:t="#ffbb24",count:n=12,speed:s=8.5,life:r=.32}){let o=new ii(.11,0);for(let a=0;a<n;a++){let c=new xe({color:t,transparent:!0,opacity:.95,blending:be,depthWrite:!1}),l=new L(o,c);l.position.copy(e);let h=(Math.random()-.5)*s*2,f=(Math.random()-.2)*s*1.6,d=(Math.random()-.5)*s*2;this.scene.add(l),this.items.push({obj:l,mats:[c],geos:[],life:r*(.7+Math.random()*.5),maxLife:r,update:(u,m)=>{l.position.x+=h*m,l.position.y+=f*m,l.position.z+=d*m,l.scale.setScalar(Math.max(.05,1-u)),c.opacity=1-u}})}}spawnBarrierDome({targetObj:e,color:t="#00e5ff",life:n=2.4}){let s=new Ai(1.55,1),r=new xe({color:t,wireframe:!0,transparent:!0,opacity:.72,blending:be,depthWrite:!1}),o=new L(s,r);o.position.set(0,1.15,0),e.add(o),this.items.push({obj:o,parent:e,mats:[r],geos:[s],life:n,maxLife:n,update:(a,c)=>{o.rotation.y+=c*2.2,o.rotation.x+=c*.9,r.opacity=a>.85?(1-a)/.15*.72:.72}})}spawnSmallExplosion({pos:e,color:t="#38e8ff",coreColor:n="#ffffff",radius:s=1.9,life:r=.42}){let o=new ge;o.position.copy(e);let a=new vn(.42,12,10),c=new xe({color:n,transparent:!0,opacity:.95,blending:be,depthWrite:!1}),l=new Ai(.58,1),h=new xe({color:t,transparent:!0,opacity:.72,wireframe:!0,blending:be,depthWrite:!1});o.add(new L(a,c),new L(l,h)),this.scene.add(o),this.spawnRing({pos:e.clone(),color:t,startR:.25,endR:s*1.45,life:r*.95}),this.spawnRing({pos:e.clone(),color:n,startR:.2,endR:s*1.15,life:r*.8,vertical:!0}),this.spawnSparks({pos:e.clone(),color:t,count:14,speed:7.5,life:r*.95}),this.items.push({obj:o,mats:[c,h],geos:[a,l],life:r,maxLife:r,update:(f,d)=>{let u=.65+(1-Math.pow(1-f,3))*s;o.scale.setScalar(u),o.rotation.y+=d*6,c.opacity=Math.max(0,(1-f)*.95),h.opacity=Math.max(0,(1-f)*.72)}})}spawnShizukuDeflect({pos:e,color:t="#2eb8ff",life:n=.56}){this.spawnRing({pos:e.clone(),color:t,startR:.9,endR:3.2,life:.44}),this.spawnRing({pos:e.clone(),color:"#b8f3ff",startR:.6,endR:2.5,life:.36,vertical:!0}),this.spawnSparks({pos:e.clone(),color:"#55ecff",count:18,speed:8.5,life:.45}),this.spawnSparks({pos:e.clone(),color:"#ff4466",count:8,speed:10.5,life:.32});let s=new Ze(.24,.2,.05,6);for(let r=0;r<6;r++){let o=new xe({color:r%2===0?"#38d9ff":"#b8f3ff",transparent:!0,opacity:.92,blending:be,depthWrite:!1}),a=new L(s,o),c=r/6*Math.PI*2;a.position.set(e.x+Math.cos(c)*.9,e.y+(Math.random()-.5)*.5,e.z+Math.sin(c)*.9),a.rotation.set(Math.PI/2,c,0);let l=Math.cos(c)*4.5,h=1.2+Math.random()*2.2,f=Math.sin(c)*4.5;this.scene.add(a),this.items.push({obj:a,mats:[o],geos:[],life:n,maxLife:n,update:(d,u)=>{a.position.x+=l*u,a.position.y+=h*u,a.position.z+=f*u,a.rotation.z+=u*5,a.scale.setScalar(Math.max(.05,1-d)),o.opacity=(1-d)*.92}})}}spawnRailgunCharge({targetObj:e,offset:t=new _(0,1.4,-.8),color:n="#38e8ff",life:s=.5}){let r=new ge;r.position.copy(t);let o=new vn(.22,10,8),a=new xe({color:"#e6fbff",transparent:!0,opacity:.92,blending:be,depthWrite:!1}),c=new gt(.58,.04,6,6),l=new xe({color:n,transparent:!0,opacity:.9,blending:be,depthWrite:!1}),h=new L(o,a),f=new L(c,l);r.add(h,f),e.add(r),this.items.push({obj:r,parent:e,mats:[a,l],geos:[o,c],life:s,maxLife:s,update:(d,u)=>{h.scale.setScalar(.35+d*1.15),f.scale.setScalar(1.45-d*.95),f.rotation.z+=u*10,a.opacity=.45+d*.55}})}spawnRailgunProjectile({start:e,velocity:t,radius:n=.24,color:s="#38e8ff",coreColor:r="#ffffff",maxLife:o=1.65,onStep:a=null}){let c=new ge;c.position.copy(e);let l=t.clone().normalize();c.quaternion.setFromUnitVectors(new _(0,1,0),l);let h=new Ze(n*.55,n*1.15,n*5.2,10),f=new xe({color:r,transparent:!0,opacity:.96,blending:be,depthWrite:!1}),d=new Ze(n*1.25,n*1.6,n*6.4,10,1,!0),u=new xe({color:s,transparent:!0,opacity:.72,side:ut,blending:be,depthWrite:!1}),m=new gt(n*1.55,.045,6,6),x=new xe({color:s,transparent:!0,opacity:.9,blending:be,depthWrite:!1}),g=new L(m,x);g.rotation.x=Math.PI/2,c.add(new L(h,f),new L(d,u),g),this.scene.add(c);let p=e.clone(),T={obj:c,mats:[f,u,x],geos:[h,d,m],life:o,maxLife:o,update:(R,E)=>{p.copy(c.position),c.position.addScaledVector(t,E),g.rotation.z+=E*12,a&&a(c.position,p,E)&&(T.life=0)}};this.items.push(T)}update(e){this.hitStopTimer>0&&(this.hitStopTimer=Math.max(0,this.hitStopTimer-e)),this.shakeTime>0&&(this.shakeTime=Math.max(0,this.shakeTime-e),this.shakeTime<=0&&(this.shakeAmp=0));for(let t=this.items.length-1;t>=0;t--){let n=this.items[t];if(n.life-=e,n.life<=0)n.parent?n.parent.remove(n.obj):this.scene.remove(n.obj),n.mats.forEach(s=>s.dispose()),n.geos.forEach(s=>s.dispose()),this.items.splice(t,1);else{let s=Math.min(1,1-n.life/n.maxLife);n.update(s,e)}}}getShakeOffset(e){if(this.shakeTime<=0)return e.set(0,0,0);let t=this.shakeAmp;return e.set((Math.random()-.5)*t,(Math.random()-.5)*t,(Math.random()-.5)*t)}};function Rt(i){return 1-Math.pow(1-Math.max(0,Math.min(1,i)),3)}function ln(i){return i=Math.max(0,Math.min(1,i)),i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2}function Oe(i,e,t){return i+(e-i)*Math.min(1,Math.max(0,t))}function ke(i,e,t,n){return i+(e-i)*(1-Math.exp(-t*Math.max(0,n)))}function th(i){let e=i;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}function Nt(i,e,t,n){let s=th(e-i);return i+s*(1-Math.exp(-t*Math.max(0,n)))}var Jg=new Je("#ff1a35"),jg=new Je("#ffffff");function Qg(){return{hipsY:1,hips:[0,0,0],torso:[-.04,0,0],head:[0,0,0],lShoulder:[.22,0,-.22],lElbowX:.45,rShoulder:[.28,0,.24],rElbowX:.55,lHipX:0,lKneeX:-.05,rHipX:0,rKneeX:-.05,mechL:[.1,.18,-.12,-.15,.12,0,-.92],mechR:[.1,-.18,.12,-.15,-.12,0,-.92],spinY:!1,spinZ:!1}}var Qr=class{constructor(e,t,n,s=null,r=null){this.rig=e,this.vfx=t,this.sfx=n,this.onHitTarget=s,this.onStatus=r,this.state="idle",this.time=0,this.runPhase=0,this.stateTime=0,this.stateDur=0,this.transitionTimer=0,this.transitionDur=.18,this.landingDip=0,this.wingPower=1,this.isDead=!1,this.comboStep=0,this.nextComboStep=0,this.queuedBasic=null,this.comboResetTimer=0,this.firedEvents=new Set,this.jetPuffTimer=0,this.homePos=e.root.position.clone(),this.homeYaw=e.root.rotation.y,this.targetPos=new _(0,0,-6.5),this.dodgeDir=1,this.dodgeVec=new _(1,0,0),this.dodgeStartPos=e.root.position.clone(),this.isFlyingMode=!1,this.maxFlyFuel=5,this.flyFuel=5,this.curAltitude=0,this.gradualDropActive=!1,this.arenaMode=!1,this.arenaRadius=35,this.flyAltitude=4.6,this.freeMoveYaw=null,this.aimDir=null,this.manualAim=!1,this.onSpawnProjectile=null,this.resolveBeamEnd=null,this.attackMult=1,this.pushDir=new _(0,0,-1),this.pushDist=0,this.kagariDiveStart=e.root.position.clone(),this.prevDodgeEase=0,this.holdingLiveSkillAim=!1,this.lockedSkillDir=null,this.lockedSkillTarget=null,this.clashBlocked=!1,this.rayeClone=null,this.rozeClone=null}setTargetPos(e){this.targetPos.copy(e)}setHomePos(e,t){let n=Math.hypot(e,t);if(n>this.arenaRadius){let s=this.arenaRadius/n;e*=s,t*=s}this.homePos.x=e,this.homePos.z=t}setFreeMoveYaw(e){this.freeMoveYaw=e}setAttackMultiplier(e){this.attackMult=Math.max(.1,e)}canMove(){return this.state==="idle"||this.state==="move"||this.state==="fly"}canStartFly(){return this.flyFuel>.15&&!this.isDead&&this.state!=="chained"}isWeaponSwinging(){if(this.clashBlocked||this.isDead||this.state!=="basic"&&this.state!=="dash_attack")return!1;let e=this.rig.getAceId();if(e==="shizuku"&&this.state==="basic"&&this.comboStep!==1||e==="shizuku"&&this.state==="dash_attack")return!1;let t=this.stateDur>.01?this.stateTime/this.stateDur:0;return t>=.34&&t<=.56}markClashed(){this.clashBlocked=!0,this.queuedBasic=null}canReaimSkill(){if(this.state!=="skill")return!1;let e=this.rig.getAceId();return e==="kagari"?this.stateTime<1:e==="shizuku"?this.stateTime<2.62:e==="hayate"?this.stateTime<2.69:e==="kaina"?this.stateTime<1.18:this.stateTime<1.15}updateLiveSkillAim(e,t=!0){if(!this.canReaimSkill()||!e)return;let n=e.clone();n.lengthSq()>1e-4&&(this.aimDir=n.normalize(),this.manualAim=!0,this.holdingLiveSkillAim=!!t)}setHoldingLiveSkillAim(e){this.holdingLiveSkillAim=!!e}isKagariCharging(){return this.state==="skill"&&this.rig.getAceId()==="kagari"&&this.stateTime<1}isInvulnerable(){return this.state==="skill"&&this.rig.getAceId()==="zero"}isDodgeInvuln(){return!1}_ensureSplitClones(){!this.rayeClone&&this.vfx?.scene&&(this.rayeClone=eh("raye"),this.rozeClone=eh("roze"),this.vfx.scene.add(this.rayeClone.root,this.rozeClone.root))}_hideSplitClones(){this.rayeClone&&(this.rayeClone.root.visible=!1),this.rozeClone&&(this.rozeClone.root.visible=!1),this.rig.root.visible=!0,this.rig.invulnAura&&(this.rig.invulnAura.visible=!1),this.rig.kagariChargeShield&&(this.rig.kagariChargeShield.visible=!1);let e=this.rig.formGear.hayate;e&&(e.vectorCannon&&(e.vectorCannon.visible=!1),e.x004Ring&&(e.x004Ring.visible=!1),this.rig.getAceId()==="hayate"&&e.weapons.forEach(n=>{n.visible=!0}));let t=this.rig.formGear.kagari;t&&(t.afterburnersFan&&(t.afterburnersFan.visible=!1),t.lanceGlow&&(t.lanceGlow.visible=!1))}_enterState(e,t=0,n=.16){let s=this.state;this.rig.hips.rotation.y=th(this.rig.hips.rotation.y),this.rig.hips.rotation.z=th(this.rig.hips.rotation.z),(s==="fly"||s==="dodge"||s==="dash_attack"||s==="dash_fly"||s==="basic"||s==="skill"||s==="transform")&&(e==="idle"||e==="move")&&(this.landingDip=1),e!=="death"&&(this.isDead=!1),this.state=e,this.stateTime=0,this.stateDur=t,this.transitionTimer=n,this.transitionDur=Math.max(.05,n),this.clashBlocked=!1,this.firedEvents.clear()}_fireOnce(e,t){this.firedEvents.has(e)||(this.firedEvents.add(e),t())}triggerRevive(){this._hideSplitClones();let e=vt(this.rig.getAceId());this.isDead=!1,this._enterState(this.isFlyingMode?"fly":"idle",0,.28),this.sfx.playTransform(),this.vfx.spawnLinkTransform({pos:this.rig.root.position.clone(),color:e.id==="zero"?"#ffffff":e.primary,secondary:e.id==="zero"?"#ff1a35":e.secondary})}triggerDeath(){this._hideSplitClones(),this.isFlyingMode=!1;let e=this.rig.getAceId(),t={kagari:2.1,shizuku:2.15,hayate:2,kaina:2.3,zero:2.45};this._enterState("death",t[e]||2.1,.14),this.isDead=!0,this.sfx.playImpact(!0),this.vfx.triggerShake(.28,.22),this.onStatus?.(`${vt(e).name} \xB7 DEFEATED`,"#ff4458")}resetComboCycle(){this.comboStep=0,this.nextComboStep=0,this.queuedBasic=null}triggerTransform(e){this._hideSplitClones(),this.resetComboCycle();let t=vt(e);this.rig.setForm(t.id),this._enterState("transform",.56,.16),this.sfx.playTransform(),this.vfx.spawnLinkTransform({pos:this.rig.root.position.clone(),color:t.id==="zero"?"#ff1a35":t.primary,secondary:t.id==="zero"?"#ffffff":t.secondary}),this.vfx.triggerShake(.14,.14)}_startBasicStep(e=null,t=!1){this._hideSplitClones();let n=vt(this.rig.getAceId());this.comboStep=this.nextComboStep,this.nextComboStep=(this.nextComboStep+1)%3,this.aimDir=e&&e.lengthSq()>1e-4?e.clone().normalize():null,this.manualAim=!!t;let s=n.comboDur[this.comboStep];this._enterState("basic",s,.12)}triggerBasicAttack(e=null,t=!1){if(!(this.state==="chained"||this.state==="death")){if(this.isDead&&(this.isDead=!1),this.state==="basic"){this.queuedBasic={aimDir:e&&e.lengthSq()>1e-4?e.clone().normalize():null,manualAim:!!t};return}this.state!=="idle"&&this.state!=="move"&&this.state!=="fly"||(this.queuedBasic=null,this._startBasicStep(e,t))}}triggerSkill(e=null,t=!1){if(this.state==="chained"||this.state==="death")return;this.isDead&&(this.isDead=!1),this.queuedBasic=null,this._hideSplitClones();let n=vt(this.rig.getAceId());this.aimDir=e&&e.lengthSq()>1e-4?e.clone().normalize():null,this.manualAim=!!t,this.holdingLiveSkillAim=!1,this.lockedSkillDir=null,this.lockedSkillTarget=null,this.kagariDiveStart.copy(this.rig.root.position),this._enterState("skill",n.skillDur,.14)}triggerDodge(e=null){if(this.state==="chained"||this.state==="death")return;this.isDead&&(this.isDead=!1),this.queuedBasic=null,this._hideSplitClones();let t=vt(this.rig.getAceId());if(this.dodgeDir=-this.dodgeDir,this.dodgeStartPos.copy(this.homePos),this.prevDodgeEase=0,e&&e.lengthSq()>.01)this.dodgeVec.copy(e).setY(0).normalize();else{let n=new _().subVectors(this.targetPos,this.homePos),s=Math.hypot(n.x,n.z)||1;this.dodgeVec.set(-n.z/s*this.dodgeDir,0,n.x/s*this.dodgeDir)}this._enterState("dodge",.44/(t.speedMult||1),.1),this.sfx.playDash()}triggerDashAttack(e=null,t=null,n=!1){if(this.state==="chained"||this.state==="death"||this.state==="skill")return!1;this.isDead&&(this.isDead=!1),this.queuedBasic=null,this._hideSplitClones();let s=vt(this.rig.getAceId());if(this.dodgeDir=-this.dodgeDir,this.dodgeStartPos.copy(this.homePos),this.prevDodgeEase=0,t&&t.lengthSq()>1e-4)this.aimDir=t.clone().normalize(),this.manualAim=!!n;else if(e&&e.lengthSq()>.01)this.aimDir=e.clone().normalize(),this.manualAim=!1;else{let o=new _().subVectors(this.targetPos,this.homePos);this.aimDir=o.lengthSq()>.001?o.normalize():new _(0,0,-1),this.manualAim=!1}let r=e&&e.lengthSq()>.01?e.clone():this.aimDir.clone();return r.setY(0),r.lengthSq()<.001&&r.set(0,0,-1),this.dodgeVec.copy(r.normalize()),this._enterState("dash_attack",.56/(s.speedMult||1),.08),this.sfx.playDash(),this.onStatus?.(`${s.name} \xB7 DASH SLASH!`,s.id==="zero"?"#ff2244":s.primary),!0}triggerDashFly(e=null){if(this.state==="chained"||this.state==="death"||this.state==="skill"||!this.isFlyingMode&&!this.canStartFly())return!1;this.isDead&&(this.isDead=!1),this.queuedBasic=null,this._hideSplitClones();let t=vt(this.rig.getAceId());if(this.isFlyingMode=!0,this.gradualDropActive=!1,this.dodgeDir=-this.dodgeDir,this.dodgeStartPos.copy(this.homePos),this.prevDodgeEase=0,e&&e.lengthSq()>.01)this.dodgeVec.copy(e).setY(0).normalize();else{let n=new _().subVectors(this.targetPos,this.homePos),s=Math.hypot(n.x,n.z)||1;this.dodgeVec.set(-n.z/s*this.dodgeDir,0,n.x/s*this.dodgeDir)}return this._enterState("dash_fly",.54/(t.speedMult||1),.09),this.sfx.playDash(),this.sfx.playTransform(),this.onStatus?.(`${t.name} \xB7 AERO BOOST!`,t.jetFlameColor||"#00e5ff"),!0}triggerHitReact(e=!1){this.state==="chained"||this.isInvulnerable()||this.state==="death"||(this.queuedBasic=null,this._hideSplitClones(),this._enterState("hit",e?.48:.28,.08))}triggerPushback(e,t=5.2){this.isInvulnerable()||this.state==="death"||(this.queuedBasic=null,this._hideSplitClones(),this.pushDir.copy(e).normalize(),this.pushDist=t,this._enterState("pushback",1.25,.09))}triggerChainRoot(e=2.5){this.isInvulnerable()||this.state==="death"||(this.queuedBasic=null,this._hideSplitClones(),this._enterState("chained",e,.12),this.vfx.spawnChainBind({targetObj:this.rig.root,color:"#ffbb22",life:e}))}setLocomotion(e){if(this.state!=="chained")return e==="fly"&&!this.canStartFly()?!1:(this._hideSplitClones(),this.isFlyingMode=e==="fly",this.isFlyingMode&&(this.gradualDropActive=!1),(this.state==="idle"||this.state==="move"||this.state==="fly"||this.state==="death")&&this._enterState(e,0,.22),!0)}_applySmoothedPose(e,t,n){let s=this.rig,r=n;if(this.transitionTimer>0){let l=1-this.transitionTimer/this.transitionDur;r=Oe(Math.min(11,n*.55),n,Rt(l))}let o=0,a=0;if(this.landingDip>0&&(this.state==="idle"||this.state==="move")){let l=Math.sin(this.landingDip*Math.PI);o=-l*.08,a=-l*.22}s.hips.position.y=ke(s.hips.position.y,e.hipsY+o,r,t),s.hips.rotation.x=Nt(s.hips.rotation.x,e.hips[0],r,t),s.hips.rotation.y=e.spinY?ke(s.hips.rotation.y,e.hips[1],r*1.2,t):Nt(s.hips.rotation.y,e.hips[1],r,t),s.hips.rotation.z=e.spinZ?ke(s.hips.rotation.z,e.hips[2],r*1.2,t):Nt(s.hips.rotation.z,e.hips[2],r,t),s.torso.rotation.x=Nt(s.torso.rotation.x,e.torso[0],r,t),s.torso.rotation.y=Nt(s.torso.rotation.y,e.torso[1],r,t),s.torso.rotation.z=Nt(s.torso.rotation.z,e.torso[2],r,t),s.head.rotation.x=Nt(s.head.rotation.x,e.head[0],r,t),s.head.rotation.y=Nt(s.head.rotation.y,e.head[1],r,t),s.head.rotation.z=Nt(s.head.rotation.z,e.head[2],r,t),s.leftArm.shoulder.rotation.x=Nt(s.leftArm.shoulder.rotation.x,e.lShoulder[0],r,t),s.leftArm.shoulder.rotation.y=Nt(s.leftArm.shoulder.rotation.y,e.lShoulder[1],r,t),s.leftArm.shoulder.rotation.z=Nt(s.leftArm.shoulder.rotation.z,e.lShoulder[2],r,t),s.leftArm.elbow.rotation.x=ke(s.leftArm.elbow.rotation.x,e.lElbowX,r,t),s.rightArm.shoulder.rotation.x=Nt(s.rightArm.shoulder.rotation.x,e.rShoulder[0],r,t),s.rightArm.shoulder.rotation.y=Nt(s.rightArm.shoulder.rotation.y,e.rShoulder[1],r,t),s.rightArm.shoulder.rotation.z=Nt(s.rightArm.shoulder.rotation.z,e.rShoulder[2],r,t),s.rightArm.elbow.rotation.x=ke(s.rightArm.elbow.rotation.x,e.rElbowX,r,t),s.leftLeg.hip.rotation.x=Nt(s.leftLeg.hip.rotation.x,e.lHipX-a*.4,r,t),s.leftLeg.knee.rotation.x=ke(s.leftLeg.knee.rotation.x,e.lKneeX+a,r,t),s.rightLeg.hip.rotation.x=Nt(s.rightLeg.hip.rotation.x,e.rHipX-a*.4,r,t),s.rightLeg.knee.rotation.x=ke(s.rightLeg.knee.rotation.x,e.rKneeX+a,r,t);let c=s.formGear.kaina;if(c?.mechArmL&&c?.mechArmR){let l=r*.9,h=(u,m)=>{u&&(u.basePivot.rotation.x=Nt(u.basePivot.rotation.x,m[0],l,t),u.basePivot.rotation.y=Nt(u.basePivot.rotation.y,m[1],l,t),u.basePivot.rotation.z=Nt(u.basePivot.rotation.z,m[2],l,t),u.elbowPivot.rotation.x=Nt(u.elbowPivot.rotation.x,m[3],l,t),u.elbowPivot.rotation.y=Nt(u.elbowPivot.rotation.y,m[4],l,t),u.elbowPivot.rotation.z=Nt(u.elbowPivot.rotation.z,m[5],l,t),u.fist.position.z=ke(u.fist.position.z,m[6],l,t))};h(c.mechArmL,e.mechL),h(c.mechArmR,e.mechR);let f=e.mechLowerL||[e.mechL[0]*.85-.08,e.mechL[1]*.9+.08,e.mechL[2]*.8-.06,e.mechL[3]*.85+.08,e.mechL[4]*.85,e.mechL[5],e.mechL[6]+.06],d=e.mechLowerR||[e.mechR[0]*.85-.08,e.mechR[1]*.9-.08,e.mechR[2]*.8+.06,e.mechR[3]*.85+.08,e.mechR[4]*.85,e.mechR[5],e.mechR[6]+.06];h(c.mechArmLowerL,f),h(c.mechArmLowerR,d)}}_animateFunnelsAndWings(e,t=0){let n=vt(this.rig.getAceId()),s=n.speedMult||1,r=this.rig.formGear[n.id];if(!r)return;let o=this.state==="death"?Math.max(.05,1-Rt(Math.min(1,this.stateTime/1.4))):1;this.wingPower=ke(this.wingPower,o,6,e);let a=n.id==="zero",c=a?.08:.26,l=a?.04:.3;if(this.rig.mats.primary.emissiveIntensity=c*this.wingPower,this.rig.mats.secondary.emissiveIntensity=l*this.wingPower,this.rig.mats.glow.opacity=.2+.74*this.wingPower,r.wL&&r.wR){let h=(1-this.wingPower)*.65,f=Math.sin(this.time*(this.isFlyingMode?7.5:3.2)*s)*(.1+t*.22)*this.wingPower;r.wL.rotation.y=ke(r.wL.rotation.y,(.15+t*.42+f)*this.wingPower,9,e),r.wR.rotation.y=ke(r.wR.rotation.y,-(.15+t*.42+f)*this.wingPower,9,e),r.wL.rotation.z=ke(r.wL.rotation.z,h,7,e),r.wR.rotation.z=ke(r.wR.rotation.z,-h,7,e)}if(r.shieldWingL&&r.shieldWingR){let h=this.state==="skill"||this.state==="basic"&&this.comboStep===2,f=(1-this.wingPower)*.75,d=Math.sin(this.time*2.8)*.06*this.wingPower,u=h?-.68:.12+t*.25+d;r.shieldWingL.rotation.y=ke(r.shieldWingL.rotation.y,u*this.wingPower,8,e),r.shieldWingR.rotation.y=ke(r.shieldWingR.rotation.y,-u*this.wingPower,8,e),r.shieldWingL.rotation.z=ke(r.shieldWingL.rotation.z,f,7,e),r.shieldWingR.rotation.z=ke(r.shieldWingR.rotation.z,-f,7,e)}if(r.hexBits&&r.hexBits.length>0&&r.hexBits.forEach((h,f)=>{let d=h.userData.base,u=this.time*3.4+f*2.1,m=1+t*.45;h.position.x=ke(h.position.x,d.x*m+Math.cos(u)*.05,10,e),h.position.y=ke(h.position.y,d.y+Math.sin(u)*.06,10,e),h.position.z=ke(h.position.z,d.z-t*.14,10,e),h.rotation.z+=e*2.6}),r.funnels&&r.funnels.length>0&&r.funnels.forEach((h,f)=>{let d=h.userData.base,u=Math.sin(this.time*3.5+f*1.1)*.08*this.wingPower,m=1+t*.55+(1-this.wingPower)*.4,x=-(1-this.wingPower)*.55;h.position.x=ke(h.position.x,d.x*m,8,e),h.position.y=ke(h.position.y,d.y+u+t*.2+x,8,e),h.position.z=ke(h.position.z,d.z-t*.22+(1-this.wingPower)*.2,8,e)}),r.halo&&(r.halo.rotation.z+=e*(1.2+t*4.5)*this.wingPower,r.halo.scale.setScalar(.85+.15*this.wingPower+t*.35)),this.rig.shizukuBlueCircle?.visible){this.rig.shizukuBlueCircle.rotation.y+=e*1.15;let h=1+Math.sin(this.time*3.8)*.035;this.rig.shizukuBlueCircle.scale.set(h,1,h),this.rig.shizukuShieldPlates&&this.rig.shizukuShieldPlates.forEach(f=>{let d=f.userData;f.position.y=d.baseY+Math.sin(this.time*3.2+d.phase)*.08})}if(this.rig.kagariChargeShield?.visible){this.rig.kagariChargeShield.rotation.y+=e*3.8;let h=1+Math.sin(this.time*10)*.05;this.rig.kagariChargeShield.scale.setScalar(h)}if(this.rig.overdriveAura?.visible){this.rig.overdriveAura.rotation.y-=e*3.8;let h=1+Math.sin(this.time*7.5)*.08;this.rig.overdriveAura.scale.set(h,1,h)}}_launchRailgunProjectile({start:e,dir:t,speed:n=19.4,baseLp:s=85,blastRadius:r=2.48,maxRange:o=20.5,heavy:a=!1,radius:c=.28,color:l="#38e8ff"}){let h=Math.round(s*this.attackMult),f=Math.round(h/10*10)/10,d=t.clone().normalize().multiplyScalar(n);if(this.onSpawnProjectile){this.onSpawnProjectile({start:e.clone(),velocity:d,speed:n,lpDamage:h,damagePct:f,baseDamagePct:s/10,blastRadius:r,maxRange:o,heavy:a,radius:c,color:l,aceId:this.rig.getAceId(),manualAim:this.manualAim});return}let u=!1;this.vfx.spawnRailgunProjectile({start:e,velocity:d,radius:c,color:l,coreColor:"#ffffff",maxLife:1.5,onStep:m=>{if(u)return!0;if(m.y<=.16)return u=!0,this.vfx.spawnSmallExplosion({pos:m.clone().setY(.18),color:l,radius:r}),this.sfx.playImpact(!1),!0;if(Math.hypot(m.x,m.z)>=this.arenaRadius||m.distanceTo(e)>=o)return u=!0,this.vfx.spawnSmallExplosion({pos:m.clone(),color:l,radius:r}),this.sfx.playImpact(!1),!0;let x=this.targetPos.clone().add(new _(0,1.2,0));return m.distanceTo(x)<=(a?1.65:1.35)?(u=!0,this.vfx.spawnSmallExplosion({pos:m.clone(),color:l,radius:r}),this._hitTarget(s,a,l,{pos:m.clone(),directLp:!0}),!0):!1}})}_hitTarget(e,t,n,s={}){if(this.clashBlocked&&this.state!=="skill")return;let r=s.directLp!==!1,o=Math.round(r?e*this.attackMult:e*this.attackMult*10),a=Math.round(o/10*10)/10,c=this.rig.root.position.clone().add(new _(0,1.25,0)),l=this.targetPos.clone().add(new _(0,1.25,0)),h=new _().subVectors(l,c),f=Math.hypot(h.x,h.z),d=this.aimDir?this.aimDir.clone().normalize():h.lengthSq()>1e-4?h.clone().normalize():new _(0,0,-1),u={lpDamage:o,damagePct:a,baseDamagePct:r?e/10:e,heavy:t,pos:l,originPos:c,aimDir:d,manualAim:this.manualAim,dist:f,isSkill:this.state==="skill",isDashAttack:this.state==="dash_attack",aceId:this.rig.getAceId(),...s};(!this.onHitTarget||this.onHitTarget(u)!==!1)&&(this.sfx.playImpact(t),this.vfx.triggerShake(t?.36:.16,t?.24:.11),this.vfx.triggerHitStop(t?.055:.028),this.vfx.spawnSparks({pos:l,color:n,count:t?24:12,speed:t?11.5:7.5}))}_poseCloneRunAndSlash(e,t,n=0,s=1/60){let o=this.time*16,a=Math.sin(o);if(t==="jump"){e.hips.position.y=ke(e.hips.position.y,1.04,18,s),e.hips.rotation.x=ke(e.hips.rotation.x,-.1,18,s),e.torso.rotation.x=ke(e.torso.rotation.x,-.08,18,s),e.torso.rotation.y=ke(e.torso.rotation.y,0,18,s),e.leftLeg.hip.rotation.x=ke(e.leftLeg.hip.rotation.x,.45,18,s),e.leftLeg.knee.rotation.x=ke(e.leftLeg.knee.rotation.x,-1.05,18,s),e.rightLeg.hip.rotation.x=ke(e.rightLeg.hip.rotation.x,-.25,18,s),e.rightLeg.knee.rotation.x=ke(e.rightLeg.knee.rotation.x,-.55,18,s),e.leftArm.shoulder.rotation.x=ke(e.leftArm.shoulder.rotation.x,1.3,18,s),e.leftArm.shoulder.rotation.z=ke(e.leftArm.shoulder.rotation.z,-.55,18,s),e.leftArm.elbow.rotation.x=ke(e.leftArm.elbow.rotation.x,.45,18,s),e.rightArm.shoulder.rotation.x=ke(e.rightArm.shoulder.rotation.x,1.9,18,s),e.rightArm.shoulder.rotation.z=ke(e.rightArm.shoulder.rotation.z,.35,18,s),e.rightArm.elbow.rotation.x=ke(e.rightArm.elbow.rotation.x,.3,18,s);return}e.hips.position.y=ke(e.hips.position.y,.98+Math.abs(Math.cos(o))*.08,18,s),e.hips.rotation.x=ke(e.hips.rotation.x,-.16,18,s),e.torso.rotation.x=ke(e.torso.rotation.x,-.14,18,s),e.torso.rotation.y=ke(e.torso.rotation.y,n,18,s),e.leftLeg.hip.rotation.x=ke(e.leftLeg.hip.rotation.x,a*.8,18,s),e.leftLeg.knee.rotation.x=ke(e.leftLeg.knee.rotation.x,-Math.max(0,-a)*1-.1,18,s),e.rightLeg.hip.rotation.x=ke(e.rightLeg.hip.rotation.x,-a*.8,18,s),e.rightLeg.knee.rotation.x=ke(e.rightLeg.knee.rotation.x,-Math.max(0,a)*1-.1,18,s),e.leftArm.shoulder.rotation.x=ke(e.leftArm.shoulder.rotation.x,.5,18,s),e.leftArm.shoulder.rotation.y=ke(e.leftArm.shoulder.rotation.y,.2,18,s),e.leftArm.shoulder.rotation.z=ke(e.leftArm.shoulder.rotation.z,-.35,18,s),e.leftArm.elbow.rotation.x=ke(e.leftArm.elbow.rotation.x,.85,18,s),t==="slash"?(e.rightArm.shoulder.rotation.x=ke(e.rightArm.shoulder.rotation.x,1.25,18,s),e.rightArm.shoulder.rotation.y=ke(e.rightArm.shoulder.rotation.y,n*.9,18,s),e.rightArm.shoulder.rotation.z=ke(e.rightArm.shoulder.rotation.z,.45,18,s),e.rightArm.elbow.rotation.x=ke(e.rightArm.elbow.rotation.x,.35,18,s)):(e.rightArm.shoulder.rotation.x=ke(e.rightArm.shoulder.rotation.x,.42,18,s),e.rightArm.shoulder.rotation.y=ke(e.rightArm.shoulder.rotation.y,-.15,18,s),e.rightArm.shoulder.rotation.z=ke(e.rightArm.shoulder.rotation.z,.32,18,s),e.rightArm.elbow.rotation.x=ke(e.rightArm.elbow.rotation.x,.72,18,s))}_computeDeathPose(e,t,n,s,r,o,a){let c=Math.min(1,s/r);if(n==="kagari"){if(s<.65){let l=Rt(s/.65);t.x-=o*l*.75,t.z-=a*l*.75,e.hipsY=Oe(1,.86,l),e.hips=[.28*l,-.2*l,.1*l],e.torso=[.24*l,-.25*l,0],e.head=[.2*l,.15*l,0],e.lShoulder=[.85,.55,.18],e.lElbowX=1.25,e.rShoulder=[.25,-.2,.65],e.rElbowX=.4,e.lHipX=.25*l,e.lKneeX=-.55*l,e.rHipX=-.2*l,e.rKneeX=-.35*l}else{this._fireOnce("death_fx",()=>{this.vfx.spawnDeathBurst({pos:this.rig.root.position.clone(),aceId:"kagari"})});let l=ln(Math.min(1,(s-.65)/1.1));t.x-=o*.75,t.z-=a*.75,e.hipsY=Oe(.86,.44,l),e.hips=[Oe(.28,-.35,l),-.18,Oe(.1,.08,l)],e.torso=[Oe(.24,-.52,l),-.1,0],e.head=[-.42*l,.12,-.15*l],e.rShoulder=[.95,-.15,.25],e.rElbowX=.25,e.lShoulder=[.75,.4,.1],e.lElbowX=1.05,e.lHipX=1.15*l,e.lKneeX=-1.65*l,e.rHipX=-.35*l,e.rKneeX=-1.75*l}return}if(n==="shizuku"){if(s<.7){let l=Rt(s/.7);t.y+=Math.sin(l*Math.PI*.75)*.65,t.x-=o*l*.6,t.z-=a*l*.6,e.hipsY=1,e.hips=[.35*l,.15*l,-.18*l],e.torso=[.3*l,0,-.12*l],e.head=[.28*l,0,.15*l],e.lShoulder=[.55,.1,-.85*l],e.lElbowX=.45,e.rShoulder=[.45,-.1,.85*l],e.rElbowX=.4,e.lHipX=-.15*l,e.lKneeX=-.65*l,e.rHipX=.2*l,e.rKneeX=-.45*l,s>.35&&this._fireOnce("death_fx",()=>{this.vfx.spawnDeathBurst({pos:this.rig.root.position.clone(),aceId:"shizuku"})})}else{let l=ln(Math.min(1,(s-.7)/1.15));t.x-=o*.6,t.z-=a*.6,e.hipsY=Oe(1,.32,l),e.hips=[Oe(.35,.65,l),.25,Oe(-.18,-1.12,l)],e.torso=[Oe(.3,-.22,l),.15,-.22*l],e.head=[-.25*l,-.15,.22*l],e.lShoulder=[.4,.2,-.35],e.lElbowX=.65,e.rShoulder=[.55,-.1,.45],e.rElbowX=.5,e.lHipX=.55*l,e.lKneeX=-1.25*l,e.rHipX=.3*l,e.rKneeX=-.95*l}return}if(n==="hayate"){if(s<.55){let l=Rt(s/.55);t.x-=o*l*1.15,t.z-=a*l*1.15,t.y+=Math.sin(l*Math.PI)*.55,e.hipsY=Oe(1,.78,l),e.hips=[.22*l,l*Math.PI*.65,-.15*l],e.torso=[-.15*l,0,0],e.lShoulder=[.4,0,-.95],e.rShoulder=[.4,0,.95],e.lKneeX=-.75*l,e.rKneeX=-.75*l}else{this._fireOnce("death_fx",()=>{this.vfx.spawnDeathBurst({pos:this.rig.root.position.clone(),aceId:"hayate"})});let l=ln(Math.min(1,(s-.55)/1.05));t.x-=o*1.15,t.z-=a*1.15,e.hipsY=Oe(.78,.38,l),e.hips=[-.45*l,Oe(Math.PI*.65,.35,l),.12*l],e.torso=[-.62*l,0,0],e.head=[-.4*l,0,-.15*l],e.lShoulder=[.5,.3,-.45],e.lElbowX=.55,e.rShoulder=[.5,-.3,.45],e.rElbowX=.55,e.lHipX=1.25*l,e.lKneeX=-1.8*l,e.rHipX=-.25*l,e.rKneeX=-1.65*l}return}if(n==="kaina"){if(s<.68){let l=Rt(s/.68);t.x-=o*l*.55,t.z-=a*l*.55,e.hipsY=Oe(1,.88,l),e.hips=[.24*l,0,0],e.torso=[.22*l,0,0],e.lShoulder=[.5,.15,-.55],e.lElbowX=.7,e.rShoulder=[.5,-.15,.55],e.rElbowX=.7,e.mechL=[.45*l,.25,-.35,-.3,0,0,-.85],e.mechR=[.45*l,-.25,.35,-.3,0,0,-.85]}else{let l=ln(Math.min(1,(s-.68)/1.15)),h=Rt(Math.min(1,(s-.68)/.45));s>.92&&this._fireOnce("death_fx",()=>{this.sfx.playImpact(!0),this.vfx.triggerShake(.32,.22),this.vfx.spawnDeathBurst({pos:this.rig.root.position.clone(),aceId:"kaina"})}),t.x-=o*.55,t.z-=a*.55,e.hipsY=Oe(.88,.46,l),e.hips=[Oe(.24,-.32,l),0,0],e.torso=[Oe(.22,-.58,l),0,0],e.head=[-.45*l,0,.12*l],e.lShoulder=[.95,.2,-.15],e.lElbowX=.35,e.rShoulder=[.95,-.2,.15],e.rElbowX=.35,e.lHipX=.85*l,e.lKneeX=-1.75*l,e.rHipX=.85*l,e.rKneeX=-1.75*l,e.mechL=[Oe(.45,-.95,h),.15,-.25,.45*h,0,0,-1.25],e.mechR=[Oe(.45,-.95,h),-.15,.25,.45*h,0,0,-1.25]}return}if(s<.78){let l=Rt(s/.78);t.y+=Math.sin(l*Math.PI*.85)*.62,t.x-=o*l*.5,t.z-=a*l*.5,e.hipsY=1.02,e.hips=[.3*l,0,0],e.torso=[.28*l,0,0],e.head=[.35*l,0,0],e.lShoulder=[.45,0,-1.05*l],e.lElbowX=.35,e.rShoulder=[.45,0,1.05*l],e.rElbowX=.35,e.lHipX=-.15*l,e.lKneeX=-.55*l,e.rHipX=.1*l,e.rKneeX=-.35*l,s>.42&&this._fireOnce("death_fx",()=>{this.vfx.spawnDeathBurst({pos:this.rig.root.position.clone(),aceId:"zero"})})}else{let l=ln(Math.min(1,(s-.78)/1.25));t.x-=o*(.5+.5*l),t.z-=a*(.5+.5*l),e.hipsY=Oe(1.02,.26,l),e.hips=[Oe(.3,1.38,l),.12*l,.14*l],e.torso=[Oe(.28,.12,l),0,0],e.head=[-.22*l,.2*l,.18*l],e.lShoulder=[.25,0,-.75],e.lElbowX=.35,e.rShoulder=[.22,-.1,.68],e.rElbowX=.3,e.lHipX=-.1*l,e.lKneeX=-.32*l,e.rHipX=.08*l,e.rKneeX=-.25*l}}update(e){this.time+=e,this.comboResetTimer>0&&(this.comboResetTimer=Math.max(0,this.comboResetTimer-e)),this.transitionTimer>0&&(this.transitionTimer=Math.max(0,this.transitionTimer-e)),this.landingDip>0&&(this.landingDip=Math.max(0,this.landingDip-e*6.5));let t=this.rig,n=vt(t.getAceId()),s=n.speedMult||1;this.isDead||(this.isFlyingMode?(this.flyFuel=Math.max(0,this.flyFuel-e),this.flyFuel<=0&&(this.isFlyingMode=!1,this.gradualDropActive=!0,this.state==="fly"&&this._enterState("idle",0,.24),this.onStatus?.("FLIGHT FUEL EMPTY \xB7 DESCENDING","#ffbb22"))):this.flyFuel=Math.min(this.maxFlyFuel,this.flyFuel+e));let r=this.isFlyingMode?this.flyAltitude:0,o=this.isFlyingMode?4.8:this.gradualDropActive?1.75:3.2;this.curAltitude=ke(this.curAltitude,r,o,e),this.curAltitude<.06&&!this.isFlyingMode&&(this.curAltitude=0,this.gradualDropActive=!1);let a=this.curAltitude,c=new _(this.homePos.x,this.homePos.y+a+1.25,this.homePos.z),l=new _(this.targetPos.x,this.targetPos.y+1.25,this.targetPos.z),h=new _().subVectors(l,c),f=Math.hypot(h.x,h.z)||1,d=(this.state==="basic"||this.state==="skill")&&this.aimDir!==null,u=d?this.aimDir.clone().normalize():h.lengthSq()>1e-4?h.clone().normalize():new _(0,0,-1),m=Math.hypot(u.x,u.z),x=m>.001?u.x/m:h.x/f,g=m>.001?u.z/m:h.z/f,p=Math.asin(Math.max(-.82,Math.min(.82,u.y))),T=-g,R=x,E=Math.atan2(-x,-g),y=Qg(),b=this.homePos.clone();b.y=this.homePos.y+a;let D=this.arenaMode&&(this.state==="move"||this.state==="fly")&&this.freeMoveYaw!==null?this.freeMoveYaw:E,P=this.isFlyingMode?.45:a>.25?.25:0,M=14,v=12;!(this.state==="skill"&&n.id==="zero")&&t.invulnAura&&(t.invulnAura.visible=!1),!this.isKagariCharging()&&t.kagariChargeShield&&(t.kagariChargeShield.visible=!1),!(this.state==="skill"&&n.id==="kagari")&&t.formGear.kagari&&(t.formGear.kagari.afterburnersFan&&(t.formGear.kagari.afterburnersFan.visible=!1),t.formGear.kagari.lanceGlow&&(t.formGear.kagari.lanceGlow.visible=!1)),!(this.state==="skill"&&n.id==="hayate")&&t.formGear.hayate&&(t.formGear.hayate.vectorCannon&&(t.formGear.hayate.vectorCannon.visible=!1),t.formGear.hayate.x004Ring&&(t.formGear.hayate.x004Ring.visible=!1),n.id==="hayate"&&t.formGear.hayate.weapons.forEach(A=>{A.visible=!0}));let B=this.state!=="death"&&(this.isFlyingMode||a>.35||this.state==="dodge"||this.state==="dash_attack"||this.state==="dash_fly"||this.state==="skill"&&!this.isKagariCharging());t.leftLeg.heelGlow.visible=B,t.rightLeg.heelGlow.visible=B;let K=this.state!=="death"&&t.root.visible&&(this.isFlyingMode||a>.35||this.state==="dash_attack"||this.state==="dash_fly");if(t.jetFlames&&(t.jetFlames.visible=K,K&&t.jetCones)){let A=this.state==="dash_fly"||this.state==="dash_attack"?1.45:this.isFlyingMode?1.05:Math.max(.32,Math.min(.85,a/Math.max(1,this.flyAltitude)));if(t.jetCones.forEach((F,O)=>{let Y=.84+Math.sin(this.time*42+O*2.3)*.22+Math.cos(this.time*68+O)*.1,z=A*Y*(this.state==="dodge"||this.state==="dash_fly"?1.45:this.state==="dash_attack"?1.32:1),ne=.88+Math.sin(this.time*34+O*1.7)*.16;F.outerFlame.scale.set(ne,z,ne),F.coreFlame.scale.set(ne*.92,z*.95,ne*.92),F.ring.scale.setScalar(.92+Math.sin(this.time*30+O)*.14)}),t.jetOuterMat&&(t.jetOuterMat.opacity=this.isFlyingMode?.9:.58),this.jetPuffTimer-=e,this.jetPuffTimer<=0){this.jetPuffTimer=this.isFlyingMode?.055:.11;let F=Math.sin(t.root.rotation.y),O=Math.cos(t.root.rotation.y),Y=Math.cos(t.root.rotation.y),z=-Math.sin(t.root.rotation.y);[-.22,.22].forEach(ne=>{let le=new _(t.root.position.x+F*.44+Y*ne,t.root.position.y+1.24,t.root.position.z+O*.44+z*ne),ie=new _(F*2.4+(Math.random()-.5)*.6,-2.6-Math.random()*1,O*2.4+(Math.random()-.5)*.6);this.vfx.spawnJetExhaustPuff({pos:le,vel:ie,color:n.jetFlameColor||n.primary,coreColor:n.jetCoreColor||"#ffffff",size:this.isFlyingMode?.16:.11,life:.24})})}}if(this.state==="idle"){M=11;let A=Math.sin(this.time*2.6);if(y.hipsY=1+A*.025,y.torso=[-.04,0,0],n.id==="kagari"||n.id==="zero")y.rShoulder=[.36,-.18,.3],y.rElbowX=.65,y.lShoulder=[.28,.22,-.26],y.lElbowX=.55;else if(n.id==="kaina"){y.lShoulder=[.62,.25,-.22],y.lElbowX=.95,y.rShoulder=[.62,-.25,.22],y.rElbowX=.95;let F=Math.sin(this.time*2.8)*.08;y.mechL=[.1+F,.18,-.12,-.15,.12,0,-.92],y.mechR=[.1-F,-.18,.12,-.15,-.12,0,-.92]}else n.id==="shizuku"?(y.torso=[-.06,-.14,0],y.rShoulder=[.82,-.25,.42],y.rElbowX=.62,y.lShoulder=[.68,.35,-.22],y.lElbowX=.78):n.id==="hayate"&&(y.torso=[-.14,0,0],y.lShoulder=[.45,.2,-.32],y.lElbowX=.72,y.rShoulder=[.45,-.2,.32],y.rElbowX=.72);a>.35&&(y.lHipX=-.18,y.lKneeX=-.52,y.rHipX=-.05,y.rKneeX=-.28)}else if(this.state==="move"){M=14,this.runPhase+=e*12.2*s;let A=Math.sin(this.runPhase),F=Math.sin(this.runPhase+Math.PI);y.hipsY=.96+Math.abs(Math.cos(this.runPhase))*.095,y.hips=[-.12,0,A*.045],y.torso=[-.1,-A*.14,0],y.head=[.14,0,0],y.lHipX=A*.78,y.lKneeX=-Math.max(0,-A)*1.05-.12,y.rHipX=F*.78,y.rKneeX=-Math.max(0,-F)*1.05-.12,n.id==="kaina"?(y.lShoulder=[F*.6+.35,.12,-.24],y.lElbowX=1.05,y.rShoulder=[A*.6+.35,-.12,.24],y.rElbowX=1.05,y.mechL=[.18+F*.18,.15,-.15,-.12,0,0,-.92],y.mechR=[.18+A*.18,-.15,.15,-.12,0,0,-.92]):n.id==="hayate"?(y.torso=[-.22,-A*.14,0],y.lShoulder=[.32+F*.25,.15,-.45],y.lElbowX=.65,y.rShoulder=[.32+A*.25,-.15,.45],y.rElbowX=.65):(y.lShoulder=[F*.62+.25,.12,-.24],y.lElbowX=.95,y.rShoulder=[.34+A*.22,-.16,.34],y.rElbowX=.72),P=.3*s}else if(this.state==="fly"){M=10,v=9;let A=Math.sin(this.time*3.4*s);b.y=this.homePos.y+a+A*.32,y.hipsY=1.02,y.hips=[-.14,0,Math.sin(this.time*1.7*s)*.1],y.torso=[-.1,0,0],y.head=[.16,0,0],y.lHipX=-.24,y.lKneeX=-.72,y.rHipX=-.05,y.rKneeX=-.35,y.lShoulder=[.35,.15,-.42],y.lElbowX=.55,y.rShoulder=[.42,-.15,.38],y.rElbowX=.6,n.id==="kaina"&&(y.mechL=[.25,.15,-.15,-.15,0,0,-.92],y.mechR=[.25,-.15,.15,-.15,0,0,-.92]),P=.75*s}else if(this.state==="dodge"){M=20,v=22,this.stateTime+=e;let A=Math.min(1,this.stateTime/this.stateDur),F=Math.sin(A*Math.PI);if(this.arenaMode){let O=Rt(A),Y=(O-this.prevDodgeEase)*(8.8*s);this.prevDodgeEase=O,this.setHomePos(this.homePos.x+this.dodgeVec.x*Y,this.homePos.z+this.dodgeVec.z*Y),b.x=this.homePos.x,b.z=this.homePos.z}else{let O=F*(4.4*s)*this.dodgeDir;b.x+=T*O,b.z+=R*O}b.y=this.homePos.y+a+F*.9,y.hips=[-.2,0,-this.dodgeDir*Rt(A)*Math.PI*2],y.spinZ=!0,y.rShoulder=[.45,0,.45],y.rElbowX=.65,y.lShoulder=[.45,0,-.45],y.lElbowX=.65,P=1,A>.12&&this._fireOnce("dg1",()=>this.vfx.spawnAfterimage({pos:t.root.position.clone(),yaw:t.root.rotation.y,color:n.id==="zero"?"#ff1a35":n.primary})),A>.36&&this._fireOnce("dg2",()=>this.vfx.spawnAfterimage({pos:t.root.position.clone(),yaw:t.root.rotation.y,color:n.id==="zero"?"#ffffff":n.secondary})),A>.62&&this._fireOnce("dg3",()=>this.vfx.spawnAfterimage({pos:t.root.position.clone(),yaw:t.root.rotation.y,color:n.id==="zero"?"#ff1a35":n.primary})),A>=1&&this._enterState(this.isFlyingMode?"fly":"idle",0,.16)}else if(this.state==="dash_attack"){M=24,v=24,this.stateTime+=e;let A=Math.min(1,this.stateTime/this.stateDur),F=Math.sin(A*Math.PI),O=Rt(A),Y=(n.id==="shizuku"?6.2:7.4)*s;if(this.arenaMode){let he=(O-this.prevDodgeEase)*Y;this.prevDodgeEase=O,this.setHomePos(this.homePos.x+this.dodgeVec.x*he,this.homePos.z+this.dodgeVec.z*he),b.x=this.homePos.x,b.z=this.homePos.z}else b.x+=x*F*4.5*s,b.z+=g*F*4.5*s;let z=Math.max(-.5,Math.min(2,u.y*2.4))*F;b.y=Math.max(0,this.homePos.y+a+F*.72+z),P=1.65;let ne=n.bladeColor||n.primary,le=n.id==="zero"?"#ffffff":n.id==="hayate"?"#a8ff3e":n.secondary,ie=p*.72;if(n.id==="kaina"){let he=Math.sin(Math.min(1,A*1.45)*Math.PI);y.hips=[-.42*(1-A*.35),0,0],y.torso=[-.32+p*.25,0,0],y.lShoulder=[1.55+p*.35,.12,-.18],y.lElbowX=.22,y.rShoulder=[1.55+p*.35,-.12,.18],y.rElbowX=.22,y.lHipX=-.35,y.lKneeX=-.82,y.rHipX=.28,y.rKneeX=-.22,y.mechL=[-.25,.12,-.08,-.05,0,0,-.92-he*1.45],y.mechR=[-.25,-.12,.08,-.05,0,0,-.92-he*1.45],A>.38&&this._fireOnce("da_hit",()=>{this.sfx.playImpact(!0);let ae=t.root.position.clone().add(new _(x*1.95,1.25+u.y*.9,g*1.95));this.vfx.spawnRing({pos:ae,color:n.primary,startR:.35,endR:4.4,life:.42,vertical:!0}),this.vfx.spawnRing({pos:ae.clone().setY(Math.max(.2,t.root.position.y+.2)),color:n.secondary,startR:.4,endR:4.8,life:.44}),this.vfx.spawnSparks({pos:ae,color:n.secondary,count:16,speed:9}),this._hitTarget(Math.round(n.basicDmg[1]*1.15),!0,n.secondary,{hitVolume:{type:"arc3d",center:ae,radius:4.2,halfHeight:2.35,aimDir:u.clone()}})})}else if(n.id==="shizuku")y.hips=[-.26,-.35,-this.dodgeDir*.32*F],y.torso=[-.14+p*.32,-.28,0],y.lShoulder=[1.48+p*.65,.18,-.18],y.lElbowX=.18,y.rShoulder=[1.35+p*.55,-.22,.25],y.rElbowX=.28,y.lHipX=-.28,y.lKneeX=-.68,y.rHipX=.18,y.rKneeX=-.35,A>.3&&this._fireOnce("da_hit",()=>{this.sfx.playBeam(!1);let he=t.root.position.clone().add(new _(x*1,1.42,g*1)),ae=d?u.clone():new _().subVectors(l,he).normalize();this.vfx.spawnRing({pos:he,color:"#38e8ff",startR:.2,endR:2.2,life:.28,vertical:!0}),this._launchRailgunProjectile({start:he,dir:ae,speed:(n.railgunSpeed?n.railgunSpeed[0]:19.4)*1.12,baseLp:Math.round(n.basicDmg[0]*1.05),blastRadius:n.railgunBlast?n.railgunBlast[0]:2.48,maxRange:n.basicRange,heavy:!1,radius:.32,color:"#38e8ff"})});else{let he=Rt(A);y.hips=[-.36*(1-A*.3),he*Math.PI*2,-this.dodgeDir*.26*F],y.spinY=!0,y.torso=[-.28+p*.28,Oe(-.9,1.15,he),0],y.rShoulder=[1.45+p*.45,Oe(-1.1,1.2,he),.52],y.rElbowX=.22,y.lShoulder=[1.25+p*.45,Oe(.9,-1,he),-.48],y.lElbowX=.28,y.lHipX=-.38,y.lKneeX=-.85,y.rHipX=.22,y.rKneeX=-.3,A>.22&&this._fireOnce("da_pre",()=>{let ae=t.root.position.clone().add(new _(x*1,1.28+u.y*.6,g*1));this.vfx.spawnSwordRibbon({pos:ae,yaw:E,pitch:ie,roll:.38,radius:3.1,arcSpan:Math.PI*1.35,color:ne,secondary:le,coreColor:"#ffffff",life:.34,spinDir:1})}),A>.38&&this._fireOnce("da_hit",()=>{this.sfx.playSlash(1.25,!0);let ae=t.root.position.clone().add(new _(x*1.65,1.32+u.y*.9,g*1.65));this.vfx.spawnSwordRibbon({pos:ae,yaw:E,pitch:ie,roll:-.42,radius:3.65,arcSpan:Math.PI*1.48,color:ne,secondary:le,coreColor:"#ffffff",life:.42,spinDir:-1}),this.vfx.spawnSwordRibbon({pos:ae,yaw:E,pitch:ie,roll:.42,radius:3.35,arcSpan:Math.PI*1.38,color:le,secondary:ne,coreColor:"#ffffff",life:.38,spinDir:1}),this.vfx.spawnSparks({pos:ae,color:le,count:16,speed:8.8}),this._hitTarget(Math.round(n.basicDmg[1]*1.15),!0,ne,{hitVolume:{type:"arc3d",center:ae,radius:4,halfHeight:2.35,aimDir:u.clone()}})})}A>.1&&this._fireOnce("da_ai1",()=>this.vfx.spawnAfterimage({pos:t.root.position.clone(),yaw:t.root.rotation.y,color:n.id==="zero"?"#ff1a35":n.primary})),A>.34&&this._fireOnce("da_ai2",()=>this.vfx.spawnAfterimage({pos:t.root.position.clone(),yaw:t.root.rotation.y,color:n.id==="zero"?"#ffffff":n.secondary})),A>.6&&this._fireOnce("da_ai3",()=>this.vfx.spawnAfterimage({pos:t.root.position.clone(),yaw:t.root.rotation.y,color:n.id==="zero"?"#ff1a35":n.primary})),A>=1&&this._enterState(this.isFlyingMode?"fly":"idle",0,.16)}else if(this.state==="dash_fly"){M=22,v=22,this.stateTime+=e;let A=Math.min(1,this.stateTime/this.stateDur),F=Math.sin(A*Math.PI),O=Rt(A);if(this.arenaMode){let Y=(O-this.prevDodgeEase)*(8.2*s);this.prevDodgeEase=O,this.setHomePos(this.homePos.x+this.dodgeVec.x*Y,this.homePos.z+this.dodgeVec.z*Y),b.x=this.homePos.x,b.z=this.homePos.z}else b.x+=T*F*4.2*s*this.dodgeDir,b.z+=R*F*4.2*s*this.dodgeDir;this.curAltitude=Math.max(this.curAltitude,Oe(this.curAltitude,this.flyAltitude,Rt(Math.min(1,A*1.4)))),b.y=this.homePos.y+this.curAltitude+F*1.45,y.hips=[-.46,0,-this.dodgeDir*O*Math.PI*2],y.spinZ=!0,y.torso=[-.28,0,0],y.head=[.24,0,0],y.lShoulder=[-.45,.25,-.95],y.lElbowX=.25,y.rShoulder=[-.45,-.25,.95],y.rElbowX=.25,y.lHipX=-.34,y.lKneeX=-.68,y.rHipX=-.14,y.rKneeX=-.38,n.id==="kaina"&&(y.mechL=[.42,.22,-.28,-.2,0,0,-.92],y.mechR=[.42,-.22,.28,-.2,0,0,-.92]),P=1.85,this._fireOnce("df_launch",()=>{let Y=t.root.position.clone().add(new _(0,.35,0));this.vfx.spawnRing({pos:Y,color:n.jetFlameColor||n.primary,startR:.4,endR:4.5,life:.45}),this.vfx.spawnRing({pos:Y.clone().add(new _(0,.6,0)),color:"#ffffff",startR:.25,endR:3.1,life:.36}),this.vfx.spawnSparks({pos:Y,color:n.jetFlameColor||n.secondary,count:18,speed:8.2})}),A>.14&&this._fireOnce("df_ai1",()=>this.vfx.spawnAfterimage({pos:t.root.position.clone(),yaw:t.root.rotation.y,color:n.jetFlameColor||n.primary})),A>.38&&this._fireOnce("df_ai2",()=>this.vfx.spawnAfterimage({pos:t.root.position.clone(),yaw:t.root.rotation.y,color:"#ffffff"})),A>.64&&this._fireOnce("df_ai3",()=>{this.vfx.spawnAfterimage({pos:t.root.position.clone(),yaw:t.root.rotation.y,color:n.jetFlameColor||n.secondary}),this.vfx.spawnRing({pos:t.root.position.clone().add(new _(0,.9,0)),color:n.jetFlameColor||n.primary,startR:.3,endR:2.8,life:.32,vertical:!0})}),A>=1&&this._enterState(this.isFlyingMode?"fly":"idle",0,.16)}else if(this.state==="transform"){M=15,this.stateTime+=e;let A=Math.min(1,this.stateTime/this.stateDur),F=A<.35?A/.35:1-(A-.35)/.65;b.y=this.homePos.y+a+Math.sin(A*Math.PI)*.85,y.hips=[.1*F,0,0],y.lShoulder=[.55,0,A<.35?.3:-1.05],y.lElbowX=.5,y.rShoulder=[.55,0,A<.35?-.3:1.05],y.rElbowX=.5,y.lHipX=-.2,y.lKneeX=-.5,y.rHipX=.15,y.rKneeX=-.2,P=1.25,A>=1&&this._enterState(this.isFlyingMode?"fly":"idle",0,.2)}else if(this.state==="hit"){M=22,this.stateTime+=e;let A=Math.min(1,this.stateTime/this.stateDur),F=Math.sin(A*Math.PI);b.x-=x*F*.55,b.z-=g*F*.55,b.y=this.homePos.y+a,y.hips=[.32*F,0,0],y.torso=[.25*F,0,0],y.lShoulder=[.35,0,-.8*F],y.rShoulder=[.35,0,.8*F],A>=1&&this._enterState(this.isFlyingMode?"fly":"idle",0,.18)}else if(this.state==="pushback"){M=15,v=15,this.stateTime+=e;let A=Math.min(1,this.stateTime/this.stateDur),F=0;if(this.arenaMode){let Y=Rt(Math.min(1,this.stateTime/.65));if(this.stateTime<=.65){let z=this.pushDist/.65*e*(1.5-Y);this.setHomePos(this.homePos.x+this.pushDir.x*z,this.homePos.z+this.pushDir.z*z),F=Math.sin(Y*Math.PI)*1.1,y.hips=[.5*(1-Y),0,0],y.torso=[.35*(1-Y),0,0],y.lShoulder=[.6,0,-1.05],y.rShoulder=[.6,0,1.05]}else y.hips=[.1,0,0],y.torso=[-.12,0,0];b.x=this.homePos.x,b.z=this.homePos.z,b.y=this.homePos.y+F+a*.85,this.stateTime>=.85&&this._enterState(this.isFlyingMode?"fly":"idle",0,.2)}else{let O;if(A<.45)O=Rt(A/.45)*this.pushDist,F=Math.sin(A/.45*Math.PI)*1.15,y.hips=[.52*(1-A),0,0],y.torso=[.38*(1-A),0,0],y.lShoulder=[.6,0,-1.05],y.rShoulder=[.6,0,1.05];else if(A<.72)O=this.pushDist,y.hips=[.14,0,0],y.torso=[-.15,0,0];else{let Y=ln((A-.72)/.28);O=this.pushDist*(1-Y),y.hips=[-.14*(1-Y),0,0]}b.x=this.homePos.x+this.pushDir.x*O,b.z=this.homePos.z+this.pushDir.z*O,b.y=this.homePos.y+F,A>=1&&this._enterState("idle",0,.2)}}else if(this.state==="chained"){M=18,this.stateTime+=e;let A=Math.min(1,this.stateTime/this.stateDur),F=Math.sin(this.time*26)*.06;y.hipsY=.94,y.hips=[-.08,F,F*.5],y.torso=[-.14,-F,0],y.lShoulder=[.25,.2,.14],y.lElbowX=.65,y.rShoulder=[.25,-.2,-.14],y.rElbowX=.65,y.lHipX=.12,y.lKneeX=-.24,y.rHipX=.12,y.rKneeX=-.24,A>=1&&this._enterState(this.isFlyingMode?"fly":"idle",0,.22)}else if(this.state==="death")M=9.5,v=8.5,this.stateTime+=e,this._computeDeathPose(y,b,n.id,this.stateTime,this.stateDur,x,g),P=0;else if(this.state==="basic"){M=19,v=15,this.stateTime+=e;let A=this.stateTime,F=Math.min(1,A/this.stateDur);P=.7;let O=this.arenaMode?Math.min(Math.max(0,f-2.15),2.8):Math.max(0,f-2.15),Y=this.homePos.clone().add(new _(x*O,0,g*O)),z=Math.sin(Math.min(1,F*1.15)*Math.PI);if(n.id==="shizuku"){let ne=n.railgunCharge||.4,le=n.railgunSpeed?n.railgunSpeed[0]:19.4,ie=n.railgunSpeed?n.railgunSpeed[1]:18.1,he=n.railgunBlast?n.railgunBlast[0]:2.48,ae=n.railgunBlast?n.railgunBlast[1]:3.3,X=this.comboStep===1?z*1.35:z*.5;if(b.x+=x*X,b.z+=g*X,b.y=this.homePos.y+a+(this.isFlyingMode?0:.35)+z*.28,this.comboStep===0){let Z=A<ne;y.torso=[-.08+p*.35,-.35,0],y.lShoulder=[1.48+p*.65,.22,-.18],y.lElbowX=Z?.32:.16,y.rShoulder=[.65,-.25,.45],y.rElbowX=.72,this._fireOnce("s0_chg",()=>{this.sfx.playTransform(),this.vfx.spawnRailgunCharge({targetObj:t.root,offset:new _(-.46,1.4,-.95),color:"#38e8ff",life:ne})}),A>=ne&&this._fireOnce("s0_fire",()=>{this.sfx.playBeam(!1);let ee=t.root.position.clone().add(new _(-T*.45+x*.95,1.4,-R*.45+g*.95)),ce=d?u.clone():new _().subVectors(l,ee).normalize();this.vfx.spawnRing({pos:ee,color:"#38e8ff",startR:.15,endR:1.5,life:.24,vertical:!0}),this._launchRailgunProjectile({start:ee,dir:ce,speed:le,baseLp:n.basicDmg[0],blastRadius:he,maxRange:n.basicRange,heavy:!1,radius:.28,color:"#38e8ff"})})}else if(this.comboStep===1){let Z=Rt(Math.min(1,F*1.45));y.torso=[-.16+p*.35,Oe(-.6,.48,Z),0],y.rShoulder=[Oe(.6,1.52,Z)+p*.65,Oe(-.35,.12,Z),.22],y.rElbowX=Oe(.95,.12,Z),y.lShoulder=[.45,.3,-.38],y.lElbowX=.8,F>.4&&this._fireOnce("s1",()=>{this.sfx.playBeam(!0);let ee=t.root.position.clone().add(new _(T*.45+x*1.15,1.4,R*.45+g*1.15)),ce=d?u.clone():new _().subVectors(l,ee).normalize(),Se=ee.clone().addScaledVector(ce,n.basicRange);Se.y=Math.max(.25,Se.y);let ve=this.resolveBeamEnd?this.resolveBeamEnd(ee,ce,n.basicRange,Se):Se;this.vfx.spawnRing({pos:ee,color:"#38e8ff",startR:.25,endR:2.4,life:.32,vertical:!0}),this.vfx.spawnBeam({start:ee,end:ve,radius:.32,color:"#38e8ff",coreColor:"#ffffff",life:.36}),this._hitTarget(n.basicDmg[1],!1,"#38e8ff",{originPos:ee.clone(),aimDir:ce,hitVolume:{type:"beam3d",start:ee.clone(),end:ve.clone(),radius:1.85}})})}else{let Z=A<ne;y.torso=[-.14+p*.35,0,0],y.lShoulder=[1.45+p*.65,.18,-.22],y.lElbowX=Z?.34:.15,y.rShoulder=[1.5+p*.65,-.18,.25],y.rElbowX=Z?.32:.14,this._fireOnce("s2_chg",()=>{this.sfx.playTransform(),this.vfx.spawnRailgunCharge({targetObj:t.root,offset:new _(.45,1.42,-1),color:"#38e8ff",life:ne}),this.vfx.spawnRailgunCharge({targetObj:t.root,offset:new _(-.45,1.4,-.95),color:"#e5b84b",life:ne})}),A>=ne&&this._fireOnce("s2_fire",()=>{this.sfx.playBeam(!0);let ee=t.root.position.clone().add(new _(x*1.05,1.44,g*1.05)),ce=d?u.clone():new _().subVectors(l,ee).normalize();this.vfx.spawnRing({pos:ee,color:"#38e8ff",startR:.3,endR:2.8,life:.36,vertical:!0}),[-1.15,1.15].forEach(Se=>{let ve=t.root.position.clone().add(new _(T*Se+x*.5,1.85,R*Se+g*.5));this.vfx.spawnBeam({start:ve,end:ee,radius:.1,color:"#2d7db8",coreColor:"#e6fbff",life:.22})}),this._launchRailgunProjectile({start:ee,dir:ce,speed:ie,baseLp:n.basicDmg[2],blastRadius:ae,maxRange:n.basicRange,heavy:!0,radius:.4,color:"#38e8ff"})})}}else if(n.id==="kaina"){let ne=Rt(Math.min(1,F*1.35)),le=this.arenaMode?Math.min(Math.max(0,f-2.6),2.8):Math.max(0,f-2.6),ie=this.homePos.clone().add(new _(x*le,0,g*le));b.lerpVectors(this.homePos,ie,F<.72?ne:1-ln((F-.72)/.28));let he=Math.max(-.5,Math.min(1.6,u.y*1.8))*Math.sin(F*Math.PI);if(b.y=Math.max(0,this.homePos.y+a+he+(this.comboStep===2?Math.sin(F*Math.PI)*1.5:0)),this.comboStep===0){let ae=Rt(F),X=Math.sin(Math.min(1,F*1.3)*Math.PI);y.torso=[-.18,Oe(-.55,.65,ae),0],y.rShoulder=[1.35,-.1,.22],y.rElbowX=.25,y.lShoulder=[.45,.2,-.25],y.lElbowX=.9,y.mechR=[-.15,-.25+X*.45,.08,-.05,-.12,0,-.92-X*1.25],y.mechL=[.2,.3,-.2,.15,.2,0,-.82],F>.44&&this._fireOnce("k0",()=>{this.sfx.playImpact(!1);let Z=t.root.position.clone().add(new _(x*1.85,1.25+u.y*.9,g*1.85));this.vfx.spawnRing({pos:Z,color:n.primary,startR:.35,endR:3.8,life:.36,vertical:!0}),this.vfx.spawnRing({pos:Z,color:n.secondary,startR:.25,endR:4.1,life:.38}),this.vfx.spawnSparks({pos:Z,color:n.secondary,count:12,speed:7.4}),this._hitTarget(n.basicDmg[0],!1,n.secondary,{hitVolume:{type:"arc3d",center:Z,radius:3.85,halfHeight:2.25,aimDir:u.clone()}})})}else if(this.comboStep===1){let ae=Rt(F),X=Math.sin(Math.min(1,F*1.3)*Math.PI);y.torso=[-.2,Oe(.65,-.65,ae),0],y.lShoulder=[1.4,.2,-.25],y.lElbowX=.25,y.rShoulder=[.45,-.2,.25],y.rElbowX=.9,y.mechL=[.1-X*.4,Oe(.55,-.65,ae),-.1,.15,Oe(.4,-.45,ae),0,-.92-X*1.15],y.mechR=[.2,-.28,.2,.1,-.18,0,-.82],F>.45&&this._fireOnce("k1",()=>{this.sfx.playImpact(!1);let Z=t.root.position.clone().add(new _(x*1.85,1.25+u.y*.9,g*1.85));this.vfx.spawnRing({pos:Z,color:n.secondary,startR:.35,endR:4.2,life:.38}),this.vfx.spawnRing({pos:Z,color:n.primary,startR:.3,endR:3.6,life:.34,vertical:!0}),this.vfx.spawnSparks({pos:Z,color:n.primary,count:14,speed:8}),this._hitTarget(n.basicDmg[1],!1,n.secondary,{hitVolume:{type:"arc3d",center:Z,radius:3.95,halfHeight:2.25,aimDir:u.clone()}})})}else{let ae=F<.5?Rt(F/.5):1,X=F<.5?0:Rt((F-.5)/.28);y.torso=[Oe(.05,-.45,X),0,0],y.lShoulder=[Oe(.8,2.3,ae)-X*1.45,.15,-.2],y.lElbowX=.4,y.rShoulder=[Oe(.8,2.3,ae)-X*1.45,-.15,.2],y.rElbowX=.4;let Z=Oe(.1,.95,ae)-X*1.75,ee=-.92-X*1;y.mechL=[Z,.1,-.1,-.25+X*.45,0,0,ee],y.mechR=[Z,-.1,.1,-.25+X*.45,0,0,ee],F>.62&&this._fireOnce("k2",()=>{this.sfx.playImpact(!0);let ce=t.root.position.clone().add(new _(x*1.9,.18+Math.max(0,u.y*1),g*1.9));this.vfx.spawnRing({pos:ce,color:n.primary,startR:.4,endR:5,life:.48}),this.vfx.spawnRing({pos:ce.clone().add(new _(0,.08,0)),color:n.secondary,startR:.2,endR:3.4,life:.38}),this._hitTarget(n.basicDmg[2],!0,n.secondary,{hitVolume:{type:"sphere3d",center:ce.clone().add(new _(0,1,0)),radius:4.3,maxHeightAboveCenter:2.4}})})}}else{let ne=Rt(Math.min(1,F*1.42));b.lerpVectors(this.homePos,Y,F<.74?ne:1-ln((F-.74)/.26));let le=Math.max(-.6,Math.min(1.8,u.y*2.2))*Math.sin(F*Math.PI);b.y=Math.max(0,this.homePos.y+a+le+(this.isFlyingMode?0:.25)+Math.sin(F*Math.PI)*(this.comboStep===2?1.3:.5));let ie=n.bladeColor||n.primary,he=n.id==="zero"?"#ffffff":n.id==="hayate"?"#a8ff3e":"#ffbb24",ae=n.id==="zero"?"#ff99aa":n.bladeCore||n.accent,X=p*.72;if(this.comboStep===0){let Z=ln(F);y.torso=[-.18+p*.28,Oe(-1.12,1.22,Z),0],y.rShoulder=[1.28+p*.45,Oe(-1.05,1.05,Z),.52],y.rElbowX=.24,n.id==="hayate"?(y.lShoulder=[1.18+p*.45,Oe(1,-1,Z),-.52],y.lElbowX=.24):(y.lShoulder=[.45,.3,-.35],y.lElbowX=.75),F>.24&&this._fireOnce("b0_pre",()=>{let ee=t.root.position.clone().add(new _(x*.9,1.2+u.y*.6,g*.9));this.vfx.spawnSwordRibbon({pos:ee,yaw:E,pitch:X,roll:.32,radius:2.55,arcSpan:Math.PI*1.1,color:ie,secondary:he,coreColor:ae,life:.3,spinDir:1})}),F>.42&&this._fireOnce("b0",()=>{this.sfx.playSlash(n.id==="hayate"?1.35:1.05);let ee=t.root.position.clone().add(new _(x*1.4,1.28+u.y*.9,g*1.4));this.vfx.spawnSwordRibbon({pos:ee,yaw:E,pitch:X,roll:.22,radius:3.1,arcSpan:Math.PI*1.32,color:ie,secondary:he,coreColor:"#ffffff",life:.38,spinDir:1}),this.vfx.spawnSparks({pos:ee,color:he,count:10,speed:6.5}),n.id==="hayate"&&this.vfx.spawnSwordRibbon({pos:ee,yaw:E,pitch:X,roll:-.48,radius:2.85,arcSpan:Math.PI*1.25,color:"#a8ff3e",secondary:"#18e580",coreColor:"#ffffff",life:.36,spinDir:-1}),this._hitTarget(n.basicDmg[0],!1,ie,{hitVolume:{type:"arc3d",center:ee,radius:3.55,halfHeight:2.25,aimDir:u.clone()}})})}else if(this.comboStep===1){let Z=ln(F);y.hips=[0,n.id==="hayate"?Z*Math.PI*2:Oe(-.25,.35,Z),0],y.spinY=n.id==="hayate",y.torso=[-.18+p*.28,Oe(1.15,-1.15,Z),0],y.rShoulder=[Oe(.4,2.28,Z)+p*.35,-.25,.38],y.rElbowX=.24,y.lShoulder=[1.15+p*.35,.35,-.45],y.lElbowX=.36,F>.26&&this._fireOnce("b1_pre",()=>{let ee=t.root.position.clone().add(new _(x*.95,1.32+u.y*.6,g*.95));this.vfx.spawnSwordRibbon({pos:ee,yaw:E,pitch:X,roll:-.68,radius:2.7,arcSpan:Math.PI*1.2,color:he,secondary:ie,coreColor:"#ffffff",life:.3,spinDir:-1})}),F>.44&&this._fireOnce("b1",()=>{this.sfx.playSlash(1.2);let ee=t.root.position.clone().add(new _(x*1.3,1.38+u.y*.9,g*1.3));this.vfx.spawnSwordRibbon({pos:ee,yaw:E,pitch:X,roll:-.92,radius:3.25,arcSpan:Math.PI*1.38,color:ie,secondary:he,coreColor:"#ffffff",life:.4,spinDir:-1}),this.vfx.spawnSwordRibbon({pos:ee,yaw:E,pitch:X,roll:.35,radius:2.65,arcSpan:Math.PI*1.12,color:he,secondary:ie,coreColor:ae,life:.34,spinDir:1}),this.vfx.spawnSparks({pos:ee,color:ie,count:12,speed:7.2}),n.id==="zero"&&(this.sfx.playBeam(!1),[-1,1].forEach(ce=>{let Se=t.root.position.clone().add(new _(T*ce*1.1,1.9,R*ce*1.1)),ve=Se.clone().addScaledVector(u,Math.min(n.basicRange,Math.max(4.5,f)));this.vfx.spawnBeam({start:Se,end:ve,radius:.11,color:ce===1?"#ff2244":"#ffffff"})})),this._hitTarget(n.basicDmg[1],!1,ie,{hitVolume:{type:"arc3d",center:ee,radius:3.65,halfHeight:2.3,aimDir:u.clone()}})})}else{let Z=Rt(F);y.hips=[0,Z*Math.PI*2,0],y.spinY=!0,y.torso=[-.22+p*.25,0,0],y.rShoulder=[Oe(2.48,.58,Z),0,.28],y.rElbowX=.22,y.lShoulder=[Oe(2.25,.58,Z),0,-.28],y.lElbowX=.32,F>.28&&this._fireOnce("b2_pre",()=>{let ee=t.root.position.clone().add(new _(0,1.35+u.y*.6,0));this.vfx.spawnSwordRibbon({pos:ee,yaw:E,pitch:X,roll:.12,radius:3.15,arcSpan:Math.PI*1.65,color:ie,secondary:he,coreColor:"#ffffff",life:.34,spinDir:1})}),F>.5&&this._fireOnce("b2",()=>{this.sfx.playSlash(.88,!0);let ee=t.root.position.clone().add(new _(x*1.65,1.32+u.y*1,g*1.65));this.vfx.spawnSwordRibbon({pos:ee,yaw:E,pitch:X,roll:.72,radius:3.65,arcSpan:Math.PI*1.45,color:ie,secondary:he,coreColor:"#ffffff",life:.44,spinDir:1}),this.vfx.spawnSwordRibbon({pos:ee,yaw:E,pitch:X,roll:-.72,radius:3.55,arcSpan:Math.PI*1.45,color:he,secondary:ie,coreColor:"#ffffff",life:.44,spinDir:-1}),this.vfx.spawnRing({pos:ee.clone().setY(Math.max(.22,t.root.position.y+.22)),color:he,startR:.4,endR:4.6,life:.42}),this.vfx.spawnSparks({pos:ee,color:ie,count:16,speed:8.5}),this._hitTarget(n.basicDmg[2],!0,ie,{hitVolume:{type:"arc3d",center:ee,radius:4,halfHeight:2.5,aimDir:u.clone()}})})}}if(F>=1)if(this.queuedBasic){let ne=this.queuedBasic;this.queuedBasic=null,this._startBasicStep(ne.aimDir,ne.manualAim)}else this._enterState(this.isFlyingMode?"fly":"idle",0,.18)}else if(this.state==="skill"){M=17,v=14,this.stateTime+=e;let A=this.stateTime,F=Math.min(1,A/this.stateDur);if(P=1.35,n.id==="kagari"){let Y=t.formGear.kagari;if(Y?.afterburnersFan&&(Y.afterburnersFan.visible=!0),Y?.lanceGlow&&(Y.lanceGlow.visible=!0),A<1){M=14,b.copy(this.homePos),b.y=this.homePos.y+a+Math.sin(A*6.5)*.08;let z=A/1,ne=Math.sin(A*36)*.02*z;t.kagariChargeShield&&(t.kagariChargeShield.visible=!0),Y?.afterburnersFan&&Y.afterburnersFan.scale.setScalar(.45+z*.78),Y?.lanceGlow&&Y.lanceGlow.scale.setScalar(.35+z*.65),y.hipsY=.95+ne,y.hips=[-.22-z*.18,0,0],y.torso=[-.18-z*.14,0,0],y.head=[.22+z*.15,0,0],y.rShoulder=[1.55+z*.55,-.16,.18],y.rElbowX=.45-z*.2,y.lShoulder=[1.45+z*.5,.22,-.18],y.lElbowX=.52-z*.22,y.lHipX=.24,y.lKneeX=-.42,y.rHipX=-.22,y.rKneeX=-.25,P=1+z*1.25;let le=Math.max(0,1-A).toFixed(1);this.onStatus?.(`AFTERBURNERS (-80% DMG) \xB7 ${le}s \xB7 HOLD SKILL TO AIM`,"#ff881a"),this._fireOnce("kg_aura",()=>{this.sfx.playTransform(),this.vfx.spawnChargeAura({targetObj:t.root,color:"#ff6218",secondary:"#ffe040",life:1})}),A>.25&&this._fireOnce("kg_r1",()=>this.vfx.spawnRing({pos:t.root.position.clone().add(new _(0,1.15,0)),color:"#ff881a",startR:3,endR:.35,life:.35})),A>.55&&this._fireOnce("kg_r2",()=>{this.sfx.playTransform(),this.vfx.spawnRing({pos:t.root.position.clone().add(new _(0,1.15,0)),color:"#ffe040",startR:3.6,endR:.25,life:.35})}),A>.82&&this._fireOnce("kg_r3",()=>{this.vfx.spawnRing({pos:t.root.position.clone().add(new _(0,1.2,0)),color:"#ffffff",startR:3.2,endR:.2,life:.28,vertical:!0})})}else{this.lockedSkillDir||(this.lockedSkillDir=u.clone().normalize(),this.kagariDiveStart.copy(t.root.position));let z=this.lockedSkillDir.x,ne=this.lockedSkillDir.y,le=this.lockedSkillDir.z,ie=Math.hypot(z,le)||1,he=z/ie,ae=le/ie,X=Math.atan2(-he,-ae);D=X,M=24,v=24,t.kagariChargeShield&&(t.kagariChargeShield.visible=!1),Y?.afterburnersFan&&Y.afterburnersFan.scale.setScalar(1.38),Y?.lanceGlow&&Y.lanceGlow.scale.setScalar(1.32);let Z=Math.max(.1,this.stateDur-1),ee=Math.min(1,(A-1)/Z),ce=this.arenaMode?Math.min(n.skillRange,Math.max(10,f+2)):Math.max(6.2,f+1.2),Se=Math.max(0,Math.min(6.2,this.kagariDiveStart.y+ne*ce)),ve=new _(this.kagariDiveStart.x+he*ce,Se,this.kagariDiveStart.z+ae*ce);if(this.arenaMode){let ze=Rt(Math.min(1,ee/.72)),N=Oe(this.kagariDiveStart.x,ve.x,ze),Ut=Oe(this.kagariDiveStart.z,ve.z,ze);this.setHomePos(N,Ut),b.x=this.homePos.x,b.z=this.homePos.z,b.y=Math.max(0,Oe(this.kagariDiveStart.y,ve.y,ze)+1.2*Math.sin(Math.min(1,ee/.85)*Math.PI))}else if(ee<.58){let ze=Rt(ee/.58);b.lerpVectors(this.kagariDiveStart,ve,ze),b.y=Math.max(0,b.y+1.15*Math.sin(ze*Math.PI*.85))}else{let ze=ln((ee-.58)/.42);b.lerpVectors(ve,this.kagariDiveStart,ze),b.y=Math.max(0,b.y+.8*(1-ze))}let we=ee<.75?1:1-(ee-.75)/.25;y.hipsY=1.05,y.hips=[-1.28*we,0,0],y.torso=[-.24*we,0,0],y.head=[.95*we,0,0],y.rShoulder=[Oe(.5,2.75,we),-.08,.1],y.rElbowX=Oe(.5,.08,we),y.lShoulder=[Oe(.45,2.7,we),.14,-.1],y.lElbowX=Oe(.5,.12,we),y.lHipX=-.18*we,y.lKneeX=-.12*we,y.rHipX=-.08*we,y.rKneeX=-.22*we,P=2.2*we;let et=this.kagariDiveStart.clone().add(new _(0,1.25,0)),Ge=ve.clone().add(new _(0,1.25,0));this._fireOnce("kg_launch",()=>{this.onStatus?.("AFTERBURNERS! \xB7 3D BLAZING PHOENIX DIVE!","#ff6218"),this.sfx.playBeam(!0),this.sfx.playDash(),this.vfx.spawnRing({pos:et,color:"#ffe040",startR:.4,endR:4.5,life:.45,vertical:!0}),this.vfx.spawnBeam({start:et,end:Ge,radius:.72,color:"#ff5500",coreColor:"#fff288",life:.56})}),ee>.16&&this._fireOnce("kg_trail1",()=>{this.vfx.spawnRing({pos:t.root.position.clone().add(new _(0,1,0)),color:"#ff771c",startR:.35,endR:3.4,life:.36,vertical:!0}),this.vfx.spawnAfterimage({pos:t.root.position.clone(),yaw:X,color:"#ff7b14",life:.35})}),ee>.34&&this._fireOnce("kg_blast",()=>{this.sfx.playSlash(.72,!0);let ze=this.arenaMode?ve.clone():this.targetPos.clone(),N=ze.clone().add(new _(0,1.25,0));this.vfx.spawnSlashArc({pos:N,yaw:X,roll:.45,radius:4.5,color:"#ff6218",coreColor:"#fff288",life:.44}),this.vfx.spawnSlashArc({pos:N,yaw:X,roll:-.45,radius:4.5,color:"#ffe040",coreColor:"#ffffff",life:.44}),this.vfx.spawnEnergyPillar({pos:ze,radius:2.5,height:10.5,color:"#ff5514",coreColor:"#ffe078",life:.72}),this.vfx.spawnRing({pos:ze.clone().add(new _(0,.25,0)),color:"#ff771c",startR:.5,endR:6.5,life:.58}),this._hitTarget(n.skillDmg[0],!0,"#ff6218",{originPos:et.clone(),aimDir:this.lockedSkillDir.clone(),pushbackDir:new _(he,0,ae).normalize(),pushbackDist:5.5,hitVolume:{type:"capsule3d",start:et.clone(),end:Ge.clone(),radius:2.55,endBlastPos:N.clone(),endBlastRadius:4.6}})})}}else if(n.id==="shizuku"){M=11;let O=F<.12?Rt(F/.12):F>.88?1-ln((F-.88)/.12):1;b.y=this.homePos.y+a+O*1.45+Math.sin(A*5.2)*.14,y.hips=[-.1,0,0],y.torso=[-.12+p*.35,.12,0],y.rShoulder=[1.55+p*.65,-.08,.18],y.rElbowX=.14,y.lShoulder=[1.4+p*.65,.28,-.16],y.lElbowX=.28,y.lHipX=-.18,y.lKneeX=-.58,y.rHipX=-.06,y.rKneeX=-.32;let Y=A<.96?1:A<1.79?2:3;this.onStatus?.(`AEGIS FORTRESS \xB7 SHOT ${Y}/3 \xB7 HOLD SKILL TO AIM 3D`,"#38e8ff"),this._fireOnce("ss_dome",()=>{this.sfx.playTransform(),this.vfx.spawnBarrierDome({targetObj:t.root,color:"#38e8ff",life:3.3}),this.vfx.spawnHexagonGround({pos:t.root.position.clone().setY(0),radius:2.6,startColor:"#2d7db8",endColor:"#38e8ff",life:3.2});let ne=t.root.position.clone().add(new _(x*1.4,1.45,g*1.4));this.vfx.spawnRing({pos:ne,color:"#38e8ff",startR:.3,endR:2.8,life:.65,vertical:!0})});let z=(ne,le,ie,he)=>{this._fireOnce(ne,()=>{this.sfx.playBeam(he);let ae=t.root.position.clone().add(new _(0,1.45,0)),X=d?u.clone():new _().subVectors(l,ae).normalize(),Z=ae.clone().addScaledVector(X,n.skillRange);Z.y=Math.max(.25,Z.y);let ee=this.resolveBeamEnd?this.resolveBeamEnd(ae,X,n.skillRange,Z):Z,ce=t.root.position.clone().add(new _(T*.45+x*1.2,1.45,R*.45+g*1.2));this.vfx.spawnRing({pos:ce,color:he?"#e5b84b":"#38e8ff",startR:.3,endR:he?3.2:2.1,life:.4,vertical:!0}),[[.45,1.45,le*1.5,"#38e8ff"],[-.45,1.4,le*.85,"#e5b84b"],[-1.35,1.9,le*1,"#2d7db8"],[1.35,1.9,le*1,"#2d7db8"]].forEach(([ve,we,et,Ge])=>{let ze=t.root.position.clone().add(new _(T*ve+x*.6,we,R*ve+g*.6));this.vfx.spawnBeam({start:ze,end:ee,radius:et,color:Ge,coreColor:"#ffffff",life:he?.68:.48})}),this.vfx.spawnRing({pos:ee.clone(),color:"#38e8ff",startR:.4,endR:he?5.2:3.8,life:.52}),he&&this.vfx.spawnEnergyPillar({pos:ee.clone().setY(Math.max(0,ee.y-1.2)),radius:2.2,height:9,color:"#2d7db8",coreColor:"#e6fbff",life:.8}),this._hitTarget(ie,he,"#38e8ff",{originPos:ae.clone(),aimDir:X,hitVolume:{type:"beam3d",start:ae.clone(),end:ee.clone(),radius:he?2.65:2.25,endBlastRadius:he?3.8:2.8}}),this.holdingLiveSkillAim||(this.aimDir=null,this.manualAim=!1)})};A>.96&&z("ss_w1",.16,n.skillDmg[0],!1),A>1.79&&z("ss_w2",.2,n.skillDmg[1],!1),A>2.62&&z("ss_w3",.28,n.skillDmg[2],!0)}else if(n.id==="hayate"){let O=t.formGear.hayate;if(O&&(O.weapons.forEach(ie=>{ie.visible=!1}),O.vectorCannon&&(O.vectorCannon.visible=!0),O.x004Ring&&(O.x004Ring.visible=!0,O.x004Ring.rotation.z+=e*(A<1.25?2.4:6.5)),O.vectorCards&&O.vectorCards.forEach((ie,he)=>{let ae=ie.userData.angle+this.time*(A<1.25?3.5:7),X=A<1.25?.95-A/1.25*.22:1.05;ie.position.set(Math.cos(ae)*X,Math.sin(ae)*X,ie.userData.z),ie.rotation.z=ae,ie.rotation.y=Math.sin(this.time*4+he)*.4}),O.muzzleCore)){let ie=A<1.25?.5+A/1.25*1.15:1.7+Math.sin(A*28)*.25;O.muzzleCore.scale.setScalar(ie)}let Y=1.25,z=F<.14?Rt(F/.14):F>.9?1-ln((F-.9)/.1):1;b.copy(this.homePos),b.y=this.homePos.y+a+z*1.25+Math.sin(A*5)*.1;let ne=n.skillRange||19,le=t.root.position.clone().add(new _(T*.34+x*2.15,1.48+u.y*.85,R*.34+g*2.15));if(A<Y){M=13;let ie=A/Y;if(O?.vectorCannon){let ae=Rt(Math.min(1,A/.28));O.vectorCannon.scale.setScalar(.2+ae*.8),O.vectorCannon.position.z=-.35}y.hips=[-.12,-.18,.08],y.torso=[-.1+p*.35,.15,-.05],y.head=[.1,-.08,0],y.rShoulder=[1.28+p*.65,-.25,.22],y.rElbowX=.55,y.lShoulder=[1.38+p*.65,.52,-.1],y.lElbowX=.45,y.lHipX=-.28,y.lKneeX=-.78,y.rHipX=.12,y.rKneeX=-.32,P=.85+ie*.9;let he=Math.max(0,Y-A).toFixed(2);this.onStatus?.(`VECTOR BLAST CHARGING \xB7 ${he}s \xB7 HOLD SKILL TO AIM 3D`,"#a8ff3e"),this._fireOnce("vb_chg",()=>{this.sfx.playTransform(),this.vfx.spawnChargeAura({targetObj:t.root,color:"#a8ff3e",secondary:"#ffea38",life:Y}),this.vfx.spawnRing({pos:le,color:"#a8ff3e",startR:2.2,endR:.25,life:.55,vertical:!0})}),A>.65&&this._fireOnce("vb_chg2",()=>{this.sfx.playTransform(),this.vfx.spawnRing({pos:le,color:"#ffea38",startR:2.8,endR:.2,life:.48,vertical:!0})})}else{M=20;let ie=Math.min(1,(A-Y)/(this.stateDur-Y)),he=A<1.97?A-1.25:A<2.69?A-1.97:A-2.69,ae=he<.28?Math.sin(he/.28*Math.PI)*.4:0;b.x-=x*ae*.7,b.z-=g*ae*.7,O?.vectorCannon&&(O.vectorCannon.scale.setScalar(1),O.vectorCannon.position.z=-.35+ae*.35),y.hips=[.16*ae,-.18,.08],y.torso=[.14*ae-.06+p*.35,.15,-.05],y.rShoulder=[1.34+p*.65,-.22,.2],y.rElbowX=.48,y.lShoulder=[1.44+p*.65,.48,-.1],y.lElbowX=.42,y.lHipX=-.32,y.lKneeX=-.82,y.rHipX=.18,y.rKneeX=-.38,P=1.95*(1-ie*.35);let X=A<1.97?2:3;A<2.69&&this.onStatus?.(`VECTOR BLAST \xB7 AIM 3D SHOT ${X}/3!`,"#ffea38");let Z=(ee,ce,Se,ve)=>{this._fireOnce(ee,()=>{let we=t.root.position.clone().add(new _(0,1.48,0)),et=d?u.clone():new _().subVectors(l,we).normalize(),Ge=we.clone().addScaledVector(et,ne);Ge.y=Math.max(.25,Ge.y);let ze=this.resolveBeamEnd?this.resolveBeamEnd(we,et,ne,Ge):Ge;this.onStatus?.("VECTOR BLAST \xB7 3D MEGA CANNON!","#ffea38"),this.sfx.playBeam(!0),this.vfx.spawnRing({pos:le,color:"#ffea38",startR:.3,endR:ve?4.4:3,life:.42,vertical:!0}),this.vfx.spawnRing({pos:le,color:"#a855ff",startR:.25,endR:ve?3.5:2.3,life:.36,vertical:!0}),this.vfx.spawnBeam({start:we,end:ze,radius:ce,color:"#ffdd22",coreColor:"#ffffff",life:ve?.65:.42}),this.vfx.spawnBeam({start:we,end:ze,radius:ce*1.48,color:"#88ff2e",coreColor:"#fffaaa",life:ve?.58:.36}),this.vfx.spawnRing({pos:ze.clone(),color:"#ffdd22",startR:.5,endR:ve?5.6:4,life:.52}),ve&&this.vfx.spawnEnergyPillar({pos:ze.clone().setY(Math.max(0,ze.y-1.2)),radius:2.5,height:10.5,color:"#ffbe0b",coreColor:"#d4ff66",life:.78}),this._hitTarget(Se,ve,"#ffdd22",{originPos:we.clone(),aimDir:et,hitVolume:{type:"beam3d",start:we.clone(),end:ze.clone(),radius:ce*1.65+1.55,endBlastRadius:ve?4.2:3}}),this.holdingLiveSkillAim||(this.aimDir=null,this.manualAim=!1)})};Z("vb_w1",.42,n.skillDmg[0],!1),A>=1.97&&Z("vb_w2",.52,n.skillDmg[1],!1),A>=2.69&&Z("vb_w3",.68,n.skillDmg[2],!0)}}else if(n.id==="kaina"){let z=n.chainStunDur||3.5,ne=n.skillRadius||5.6,le=this.lockedSkillDir||new _(x,0,g).normalize(),ie=this.arenaMode?d?Math.min(n.skillRange*.65,7.8):Math.min(Math.max(0,f-2),7.6):Math.max(0,f-2.4),he=this.lockedSkillTarget||new _(this.kagariDiveStart.x+le.x*ie,0,this.kagariDiveStart.z+le.z*ie);if(A<1.18){M=13;let ae=A/1.18;b.lerpVectors(this.kagariDiveStart,he,Rt(ae)),b.y=Math.max(0,Oe(this.kagariDiveStart.y,0,ae)+Math.sin(ae*Math.PI)*3.1),y.hips=[-.22,0,0],y.torso=[-.24,0,0],y.lShoulder=[2.35,.2,-.25],y.lElbowX=.45,y.rShoulder=[2.35,-.2,.25],y.rElbowX=.45,y.mechL=[1.05,.15,-.15,-.35,0,0,-.95],y.mechR=[1.05,-.15,.15,-.35,0,0,-.95],this.onStatus?.("KAINA SLAM \xB7 HOLD SKILL TO AIM DIRECTION!","#ffbb22"),this._fireOnce("kas_ch",()=>{this.sfx.playTransform(),this.vfx.spawnRing({pos:t.root.position.clone().add(new _(0,1.3,0)),color:n.secondary,startR:2.2,endR:.3})})}else if(A<2.15){this.lockedSkillDir||(this.lockedSkillDir=new _(x,0,g).normalize(),this.lockedSkillTarget=new _(this.kagariDiveStart.x+this.lockedSkillDir.x*ie,0,this.kagariDiveStart.z+this.lockedSkillDir.z*ie));let ae=this.lockedSkillDir,X=this.lockedSkillTarget;D=Math.atan2(-ae.x,-ae.z),M=20,b.copy(X),y.hipsY=.72,y.hips=[-.26,0,0],y.torso=[-.56,0,0],y.head=[.32,0,0],y.lHipX=.65,y.lKneeX=-1.15,y.rHipX=-.35,y.rKneeX=-.65,y.lShoulder=[1.05,.2,-.2],y.lElbowX=.35,y.rShoulder=[1.05,-.2,.2],y.rElbowX=.35,y.mechL=[-.85,.12,-.08,.35,0,0,-1.55],y.mechR=[-.85,-.12,.08,.35,0,0,-1.55],this._fireOnce("kas_slam",()=>{this.onStatus?.(`SEISMIC BASTION \xB7 CHAIN LOCKDOWN ${z.toFixed(1)}s!`,"#ffbb22"),this.sfx.playImpact(!0);let Z=X.clone().add(new _(ae.x*2.1,0,ae.z*2.1));this.vfx.spawnPillarCage({center:Z,radius:4.1,count:8,color:n.primary,life:1.85}),this.vfx.spawnRing({pos:Z.clone().add(new _(0,.2,0)),color:n.secondary,startR:.6,endR:7.4,life:.72}),this._hitTarget(n.skillDmg[0],!0,n.secondary,{originPos:this.kagariDiveStart.clone().add(new _(0,1.25,0)),aimDir:ae.clone(),chainRootDur:z,hitVolume:{type:"sphere3d",center:Z.clone().add(new _(0,1.2,0)),radius:ne,maxHeightAboveCenter:3.1}})})}else{M=11;let ae=this.lockedSkillTarget||he,X=(A-2.15)/(this.stateDur-2.15);b.lerpVectors(ae,this.kagariDiveStart,ln(X))}}else{this._ensureSplitClones();let O=this.rayeClone,Y=this.rozeClone,z=Jg.clone().lerp(jg,ln(F));t.invulnAura&&(t.invulnAura.visible=!0,t.invulnAura.rotation.y+=e*3.4,t.invulnShellMat.color.copy(z),t.invulnRingMat.color.copy(z)),O?.invulnRingMat&&Y?.invulnRingMat&&(O.invulnRingMat.color.copy(z),Y.invulnRingMat.color.copy(z),O.invulnRing.rotation.z+=e*4.5,Y.invulnRing.rotation.z-=e*4.5);let ne=.78,le=1.15,ie=1.88,he=2.5,ae=3.05,X=this.homePos.clone().add(new _(0,a+3.65,0));if(A<ne)M=13,b.copy(this.homePos),b.y=this.homePos.y+a,t.root.visible=!0,y.torso=[-.12,0,0],y.rShoulder=[2.15,-.2,.35],y.rElbowX=.25,y.lShoulder=[1.15,.2,-.6],y.lElbowX=.45,this.onStatus?.("HEXAGON DIVIDE \xB7 HOLD SKILL TO AIM 3D!","#ff1a35"),this._fireOnce("zs_hex_start",()=>{this.sfx.playTransform(),this.vfx.spawnHexagonGround({pos:this.homePos.clone().setY(a),radius:2.5,startColor:"#ff1a35",endColor:"#ffffff",life:ne+.08}),this.vfx.spawnRing({pos:t.root.position.clone().add(new _(0,1.25,0)),color:"#ff1a35",startR:.3,endR:3.2,life:.45})});else if(A<ae){if(t.root.visible=!1,A>=le&&!this.lockedSkillDir){this.lockedSkillDir=u.clone().normalize();let Ut=d?Math.min(n.skillRange*.85,Math.max(6.5,f)):Math.min(n.skillRange,f),je=new _(this.homePos.x,this.homePos.y+a,this.homePos.z);this.lockedSkillTarget=d?new _(je.x+this.lockedSkillDir.x*Ut,Math.max(0,Math.min(5.6,je.y+this.lockedSkillDir.y*Ut)),je.z+this.lockedSkillDir.z*Ut):this.targetPos.clone()}let Z=this.lockedSkillDir||u.clone().normalize(),ee=Math.hypot(Z.x,Z.z)||1,ce=Z.x/ee,Se=Z.z/ee,ve=-Se,we=ce,et=Math.atan2(-ce,-Se),Ge=this.lockedSkillTarget||this.targetPos.clone(),ze=new _(this.homePos.x,this.homePos.y+a,this.homePos.z);if(O&&Y){O.root.visible=!0,Y.root.visible=!0,this._fireOnce("zs_split_pop",()=>{this.onStatus?.("INVULNERABLE \xB7 RAYE & ROZE 3D ASSAULT!","#ff5a6e"),this.sfx.playDash(),this.vfx.spawnSparks({pos:ze.clone().add(new _(0,1.2,0)),color:"#ffffff",count:16,speed:9}),this.vfx.spawnSparks({pos:ze.clone().add(new _(0,1.2,0)),color:"#ff1a35",count:16,speed:9})});let Ut=ze.clone().add(new _(-ve*2.1,0,-we*2.1)),je=ze.clone().add(new _(ve*2.1,0,we*2.1)),rt=Ge.clone().add(new _(-ve*1.5-ce*1.2,.2,-we*1.5-Se*1.2)),Fe=Ge.clone().add(new _(ve*1.5-ce*1.2,.2,we*1.5-Se*1.2)),xt=Ge.clone().add(new _(ve*1.8+ce*1.1,.45,we*1.8+Se*1.1)),Ne=Ge.clone().add(new _(-ve*1.8+ce*1.1,.45,-we*1.8+Se*1.1));if(A<le){let G=Rt((A-ne)/(le-ne));O.root.position.lerpVectors(ze,Ut,G),Y.root.position.lerpVectors(ze,je,G),this._poseCloneRunAndSlash(O,"run",0,e),this._poseCloneRunAndSlash(Y,"run",0,e)}else if(A<ie){let G=Rt((A-le)/(ie-le));O.root.position.lerpVectors(Ut,rt,G),Y.root.position.lerpVectors(je,Fe,G),this._poseCloneRunAndSlash(O,"slash",Oe(-1.1,1.1,G),e),this._poseCloneRunAndSlash(Y,"slash",Oe(1.1,-1.1,G),e)}else if(A<he){let G=ln((A-ie)/(he-ie));O.root.position.lerpVectors(rt,xt,G),Y.root.position.lerpVectors(Fe,Ne,G),O.root.position.y+=Math.sin(G*Math.PI)*1.05,Y.root.position.y+=Math.sin(G*Math.PI)*1.05,this._poseCloneRunAndSlash(O,"slash",Oe(-1.2,1.3,G),e),this._poseCloneRunAndSlash(Y,"slash",Oe(1.2,-1.3,G),e)}else{this._fireOnce("zs_air_jump",()=>{this.onStatus?.("AIR-JUMP RECOMBINE \xB7 INVULNERABLE!","#ffd4da"),this.sfx.playDash(),this.vfx.spawnRing({pos:xt.clone(),color:"#ffffff",startR:.2,endR:1.8,life:.35}),this.vfx.spawnRing({pos:Ne.clone(),color:"#ff1a35",startR:.2,endR:1.8,life:.35})});let G=ln((A-he)/(ae-he));O.root.position.lerpVectors(xt,X,G),Y.root.position.lerpVectors(Ne,X,G);let re=Math.sin(G*Math.PI)*1.5;O.root.position.y+=re,Y.root.position.y+=re,this._poseCloneRunAndSlash(O,"jump",0,e),this._poseCloneRunAndSlash(Y,"jump",0,e)}let C=(G,re)=>{let fe=re.x-G.root.position.x,se=re.z-G.root.position.z;G.root.rotation.y=Nt(G.root.rotation.y,Math.atan2(-fe,-se),14,e)},S=A<he?Ge:X;C(O,S),C(Y,S)}let N=Ge.clone().add(new _(0,1.25,0));A>1.4&&this._fireOnce("zs_hit_raye",()=>{this.sfx.playSlash(1.3),this.vfx.spawnSwordRibbon({pos:N,yaw:et+.35,roll:.45,radius:3.4,color:"#ffffff",secondary:"#a8dcff",coreColor:"#ffffff",life:.34,spinDir:1}),this._hitTarget(n.skillDmg[0],!1,"#ffffff",{aimDir:Z.clone(),hitVolume:{type:"sphere3d",center:N.clone(),radius:4.1}})}),A>1.7&&this._fireOnce("zs_hit_roze",()=>{this.sfx.playSlash(1.15),this.vfx.spawnSwordRibbon({pos:N,yaw:et-.35,roll:-.45,radius:3.4,color:"#ff1a35",secondary:"#ffffff",coreColor:"#ffd4da",life:.34,spinDir:-1}),this._hitTarget(n.skillDmg[1],!1,"#ff1a35",{aimDir:Z.clone(),hitVolume:{type:"sphere3d",center:N.clone(),radius:4.1}})}),A>2.15&&this._fireOnce("zs_hit_dual",()=>{this.onStatus?.("RAYE & ROZE DUAL FINISHER!","#ff1a35"),this.sfx.playSlash(.78,!0),this.sfx.playBeam(!0),this.vfx.spawnSwordRibbon({pos:N,yaw:et,roll:.78,radius:4.4,color:"#ffffff",secondary:"#ff1a35",coreColor:"#ffffff",life:.46,spinDir:1}),this.vfx.spawnSwordRibbon({pos:N,yaw:et,roll:-.78,radius:4.4,color:"#ff1a35",secondary:"#ffffff",coreColor:"#ffffff",life:.46,spinDir:-1}),this.vfx.spawnEnergyPillar({pos:Ge.clone(),radius:2.2,height:10.5,color:"#ff1a35",coreColor:"#ffffff",life:.78}),this.vfx.spawnRing({pos:Ge.clone().add(new _(0,.25,0)),color:"#ffffff",startR:.4,endR:6.4,life:.62}),this._hitTarget(n.skillDmg[2],!0,"#ff1a35",{aimDir:Z.clone(),hitVolume:{type:"sphere3d",center:N.clone(),radius:5}})})}else{M=12,this._fireOnce("zs_recombine",()=>{O&&(O.root.visible=!1),Y&&(Y.root.visible=!1),t.root.visible=!0,t.root.position.copy(X),this.onStatus?.("AIR MERGE COMPLETE \xB7 =ZERO (WHITE SHIELD)","#ffffff"),this.sfx.playTransform(),this.vfx.spawnRing({pos:X.clone().add(new _(0,1.1,0)),color:"#ffffff",startR:.3,endR:4,life:.5,vertical:!0}),this.vfx.spawnRing({pos:X.clone().add(new _(0,1.1,0)),color:"#ff1a35",startR:.3,endR:3.2,life:.45}),this.vfx.spawnSparks({pos:X.clone().add(new _(0,1.1,0)),color:"#ffffff",count:22,speed:10,life:.45})}),t.root.visible=!0;let Z=ln((A-ae)/(this.stateDur-ae));b.lerpVectors(X,this.homePos,Z),y.hips=[-.12*(1-Z),0,0],y.rShoulder=[.5,-.2,.4],y.rElbowX=.55,y.lShoulder=[.4,.2,-.4],y.lElbowX=.55,y.lHipX=-.2*(1-Z),y.lKneeX=-.5*(1-Z),y.rHipX=.1*(1-Z),y.rKneeX=-.25*(1-Z)}}F>=1&&(this._hideSplitClones(),this._enterState(this.isFlyingMode?"fly":"idle",0,.22))}this._applySmoothedPose(y,e,M);let q=1-Math.exp(-v*e);t.root.position.lerp(b,q),t.root.rotation.y=Nt(t.root.rotation.y,D,12,e),this._animateFunnelsAndWings(e,P)}};var fl=class{constructor(){this.ctx=null,this.enabled=!0,this.noise=null}unlock(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e;let t=this.ctx.sampleRate*1.2,n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),s=n.getChannelData(0);for(let r=0;r<t;r++)s[r]=Math.random()*2-1;this.noise=n}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}playSlash(e=1,t=!1){if(!this.enabled||!this.ctx||!this.noise)return;let n=this.ctx.currentTime,s=this.ctx.createBufferSource();s.buffer=this.noise;let r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime((t?700:1650)*e,n),r.frequency.exponentialRampToValueAtTime((t?180:380)*e,n+(t?.24:.15)),r.Q.value=t?1:1.8;let o=this.ctx.createGain();o.gain.setValueAtTime(t?.34:.24,n),o.gain.exponentialRampToValueAtTime(.001,n+(t?.26:.17)),s.connect(r),r.connect(o),o.connect(this.ctx.destination),s.start(n),s.stop(n+.28);let a=this.ctx.createOscillator(),c=this.ctx.createGain();a.type=t?"sawtooth":"triangle",a.frequency.setValueAtTime((t?240:620)*e,n),a.frequency.exponentialRampToValueAtTime((t?65:190)*e,n+.16),c.gain.setValueAtTime(t?.22:.12,n),c.gain.exponentialRampToValueAtTime(.001,n+.18),a.connect(c),c.connect(this.ctx.destination),a.start(n),a.stop(n+.19)}playBeam(e=!1){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime,n=e?.72:.24,s=this.ctx.createOscillator(),r=this.ctx.createOscillator(),o=this.ctx.createGain();s.type="sawtooth",r.type="sine",s.frequency.setValueAtTime(e?420:920,t),s.frequency.exponentialRampToValueAtTime(e?110:340,t+n),r.frequency.setValueAtTime(e?840:1480,t),r.frequency.exponentialRampToValueAtTime(e?220:520,t+n),o.gain.setValueAtTime(e?.22:.14,t),o.gain.exponentialRampToValueAtTime(.001,t+n),s.connect(o),r.connect(o),o.connect(this.ctx.destination),s.start(t),r.start(t),s.stop(t+n+.02),r.stop(t+n+.02)}playImpact(e=!1){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(e?140:260,t),n.frequency.exponentialRampToValueAtTime(32,t+(e?.28:.12)),s.gain.setValueAtTime(e?.36:.22,t),s.gain.exponentialRampToValueAtTime(.001,t+(e?.3:.13)),n.connect(s),s.connect(this.ctx.destination),n.start(t),n.stop(t+.32)}playTransform(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime;[440,660,880,1320].forEach((t,n)=>{let s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(t,e+n*.045),r.gain.setValueAtTime(.11,e+n*.045),r.gain.exponentialRampToValueAtTime(.001,e+n*.045+.24),s.connect(r),r.connect(this.ctx.destination),s.start(e+n*.045),s.stop(e+n*.045+.26)})}playDash(){if(!this.enabled||!this.ctx||!this.noise)return;let e=this.ctx.currentTime,t=this.ctx.createBufferSource();t.buffer=this.noise;let n=this.ctx.createBiquadFilter();n.type="highpass",n.frequency.setValueAtTime(1100,e);let s=this.ctx.createGain();s.gain.setValueAtTime(.18,e),s.gain.exponentialRampToValueAtTime(.001,e+.16),t.connect(n),n.connect(s),s.connect(this.ctx.destination),t.start(e),t.stop(e+.18)}playCountdownTick(e=!1){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type=e?"sawtooth":"triangle",n.frequency.setValueAtTime(e?523.25:660,t),e&&(n.frequency.setValueAtTime(783.99,t+.07),n.frequency.setValueAtTime(1046.5,t+.14)),s.gain.setValueAtTime(e?.22:.12,t),s.gain.exponentialRampToValueAtTime(.001,t+(e?.42:.14)),n.connect(s),s.connect(this.ctx.destination),n.start(t),n.stop(t+(e?.45:.16))}playClash(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime;if([1380,2160,3290].forEach((t,n)=>{let s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type=n===0?"triangle":"sine",s.frequency.setValueAtTime(t,e),s.frequency.exponentialRampToValueAtTime(t*.84,e+.28),r.gain.setValueAtTime(n===0?.22:.13,e),r.gain.exponentialRampToValueAtTime(.001,e+.3),s.connect(r),r.connect(this.ctx.destination),s.start(e),s.stop(e+.32)}),this.noise){let t=this.ctx.createBufferSource();t.buffer=this.noise;let n=this.ctx.createBiquadFilter();n.type="bandpass",n.frequency.setValueAtTime(3100,e),n.Q.value=2.4;let s=this.ctx.createGain();s.gain.setValueAtTime(.28,e),s.gain.exponentialRampToValueAtTime(.001,e+.14),t.connect(n),n.connect(s),s.connect(this.ctx.destination),t.start(e),t.stop(e+.16)}}};function dd(i={}){let e=null,t=null,n=null,s=0,r=0,o=!1,a=[],c=25e3,l={status:"idle",role:null,code:"",token:"",lastLineup:["kagari","hayate","zero"],peerConnected:!1,peerReconnecting:!1,peerLineup:["shizuku","kaina","zero"],rttMs:0,isOnline(){return(this.role==="host"||this.role==="guest")&&(this.peerConnected||this.peerReconnecting)},isHost(){return this.role==="host"},isGuest(){return this.role==="guest"},_setStatus(h,f=""){this.status=h,i.onStatusChange?.(h,f,this)},_clearReconnect(){n&&(clearTimeout(n),n=null),s=0,r=0},_scheduleReconnect(){if(o||!this.code||!this.role||!this.token)return;if(s||(s=Date.now()),Date.now()-s>=c){this._clearReconnect(),this.role=null,this.code="",this.token="",this.peerConnected=!1,this.peerReconnecting=!1,this._setStatus("disconnected","Disconnected"),i.onDisconnected?.();return}let f=Math.min(2400,450+r*450);r++,this._setStatus("reconnecting",`Reconnecting to Room ${this.code}\u2026`),clearTimeout(n),n=setTimeout(()=>{o||!this.code||!this.token||this._openSocket(!0)},f)},_openSocket(h=!1){if(e&&(e.readyState===WebSocket.OPEN||e.readyState===WebSocket.CONNECTING))return;let d=`${window.location.protocol==="https:"?"wss:":"ws:"}//${window.location.host}/ws/duel`;h||this._setStatus("connecting","Connecting\u2026");let u=new WebSocket(d);e=u,u.addEventListener("open",()=>{if(e===u){for(h&&this.code&&this.role&&this.token&&u.send(JSON.stringify({type:"rejoin_room",code:this.code,role:this.role,token:this.token,lineup:this.lastLineup}));a.length>0&&u.readyState===WebSocket.OPEN;)u.send(JSON.stringify(a.shift()));clearInterval(t),t=setInterval(()=>{e===u&&u.readyState===WebSocket.OPEN&&u.send(JSON.stringify({type:"ping",t:Date.now()}))},8e3)}}),u.addEventListener("message",m=>{if(e!==u)return;let x;try{x=JSON.parse(m.data)}catch{return}if(!(!x||typeof x.type!="string")){if(x.type==="pong"){x.t&&(this.rttMs=Math.max(1,Date.now()-x.t));return}if(x.type==="room_created"){this._clearReconnect(),o=!1,this.role="host",this.code=x.code,this.token=x.token||"",this.peerConnected=!1,this.peerReconnecting=!1,this._setStatus("waiting",`Waiting for friend\u2026 (Room ${this.code})`),i.onRoomCreated?.(x);return}if(x.type==="room_joined"){this._clearReconnect(),o=!1,this.role="guest",this.code=x.code,this.token=x.token||"",this.peerConnected=!0,this.peerReconnecting=!1,Array.isArray(x.hostLineup)&&x.hostLineup.length===3&&(this.peerLineup=x.hostLineup),this._setStatus("connected",`Connected! Room ${this.code}`),i.onRoomJoined?.(x);return}if(x.type==="room_rejoined"){this._clearReconnect(),this.peerConnected=!!x.peerConnected,this.peerReconnecting=!1,Array.isArray(x.peerLineup)&&x.peerLineup.length===3&&(this.peerLineup=x.peerLineup),this.peerConnected?this._setStatus("connected",`Connected! Room ${this.code}`):this._setStatus("waiting",`Waiting for friend\u2026 (Room ${this.code})`),i.onReconnected?.(x);return}if(x.type==="rejoin_failed"){this._clearReconnect(),this.role=null,this.code="",this.token="",this.peerConnected=!1,this.peerReconnecting=!1,this._setStatus("disconnected",x.message||"Disconnected"),i.onDisconnected?.();return}if(x.type==="peer_joined"){this.peerConnected=!0,this.peerReconnecting=!1,Array.isArray(x.guestLineup)&&x.guestLineup.length===3&&(this.peerLineup=x.guestLineup),this._setStatus("connected",`Connected! Friend joined ${this.code}`),i.onPeerJoined?.(x);return}if(x.type==="peer_reconnecting"){this.peerReconnecting=!0,this._setStatus("reconnecting",`Friend reconnecting\u2026 (${this.code})`),i.onPeerReconnecting?.(x);return}if(x.type==="peer_reconnected"){this.peerConnected=!0,this.peerReconnecting=!1,this._setStatus("connected",`Connected! Room ${this.code}`),i.onPeerReconnected?.(x);return}if(x.type==="peer_lineup"){Array.isArray(x.lineup)&&x.lineup.length===3&&(this.peerLineup=x.lineup),i.onPeerLineup?.(this.peerLineup);return}if(x.type==="match_started"){i.onMatchStarted?.(x);return}if(x.type==="peer_left"){this.peerConnected=!1,this.peerReconnecting=!1,x.role==="host"?(this._clearReconnect(),this.role=null,this.code="",this.token="",this._setStatus("disconnected",x.message||"Host disconnected")):this._setStatus("waiting",x.message||"Friend disconnected \xB7 Waiting\u2026"),i.onPeerLeft?.(x);return}if(x.type==="left_room"){this._clearReconnect(),this.role=null,this.code="",this.token="",this.peerConnected=!1,this.peerReconnecting=!1,this._setStatus("idle","Solo vs. AI");return}if(x.type==="error"){i.onError?.(x.message||"Room error");return}x.type==="relay"&&i.onRelay?.(x.payload,x.from)}}),u.addEventListener("close",()=>{e===u&&(clearInterval(t),e=null,!o&&this.code&&this.role&&this.token?this._scheduleReconnect():this.code||this._setStatus("idle","Solo vs. AI"))}),u.addEventListener("error",()=>{this.code||i.onError?.("Could not reach server. Solo vs. AI is still ready!")})},_send(h){o=!1,this._openSocket(!1),e&&e.readyState===WebSocket.OPEN?e.send(JSON.stringify(h)):a.push(h)},createRoom(h){Array.isArray(h)&&h.length===3&&(this.lastLineup=[...h]),this._send({type:"create_room",lineup:this.lastLineup})},joinRoom(h,f){Array.isArray(f)&&f.length===3&&(this.lastLineup=[...f]);let d=String(h||"").trim().toUpperCase().replace(/[^A-Z0-9]/g,"");if(d.length<4||d.length>6){i.onError?.("Enter a valid 4\u20136 character Room Code.");return}this._send({type:"join_room",code:d,lineup:this.lastLineup})},updateLineup(h){Array.isArray(h)&&h.length===3&&(this.lastLineup=[...h]),this.code&&e&&e.readyState===WebSocket.OPEN&&e.send(JSON.stringify({type:"update_lineup",lineup:this.lastLineup}))},startMatch(h){Array.isArray(h)&&h.length===3&&(this.lastLineup=[...h]),this.role==="host"&&this._send({type:"start_match",lineup:this.lastLineup})},leaveRoom(){o=!0,this._clearReconnect(),a=[],e&&e.readyState===WebSocket.OPEN&&e.send(JSON.stringify({type:"leave_room"})),this.role=null,this.code="",this.token="",this.peerConnected=!1,this.peerReconnecting=!1,this._setStatus("idle","Solo vs. AI")},sendRelay(h){!this.peerConnected||!e||e.readyState!==WebSocket.OPEN||e.send(JSON.stringify({type:"relay",payload:h}))}};return typeof window<"u"&&(window.addEventListener("online",()=>{!o&&l.code&&l.token&&(!e||e.readyState!==WebSocket.OPEN)&&l._openSocket(!0)}),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&!o&&l.code&&l.token&&(!e||e.readyState!==WebSocket.OPEN?l._openSocket(!0):e.send(JSON.stringify({type:"ping",t:Date.now()})))})),l}window.__skyLoader?.setProgress(58,"Initializing 3D arena\u2026");(function(){["gesturestart","gesturechange","gestureend"].forEach(t=>{window.addEventListener(t,n=>n.preventDefault(),{passive:!1})});let e=0;document.addEventListener("touchend",t=>{if(t.target?.closest?.(".hero-guide-scroll, .mp-lobby-scroll, input, textarea, button, a"))return;let n=performance.now();n-e<=320&&t.preventDefault(),e=n},{passive:!1}),document.addEventListener("dblclick",t=>{t.target?.closest?.(".hero-guide-scroll, .mp-lobby-scroll, input, textarea")||t.preventDefault()},{passive:!1}),document.addEventListener("touchmove",t=>{t.touches&&t.touches.length>1?t.preventDefault():t.target?.closest?.(".hero-guide-scroll, .mp-lobby-scroll")||t.preventDefault()},{passive:!1}),window.visualViewport&&window.visualViewport.addEventListener("resize",()=>{(window.scrollX!==0||window.scrollY!==0)&&window.scrollTo(0,0)})})();var Ki=36,Sd=7.8*1.2,Td=4.6,fd=400,ao={easy:{label:"EASY",thinkInterval:.72,attackChance:.48,skillChance:.35,dodgeTelegraphChance:.18,flyChance:.16,aimJitter:.34,moveScale:.82},medium:{label:"MEDIUM",thinkInterval:.42,attackChance:.72,skillChance:.62,dodgeTelegraphChance:.48,flyChance:.32,aimJitter:.2,moveScale:.96},hard:{label:"HARD",thinkInterval:.22,attackChance:.88,skillChance:.85,dodgeTelegraphChance:.74,flyChance:.48,aimJitter:.08,moveScale:1.05}},Rs=document.getElementById("stage-canvas"),Is=new ll({canvas:Rs,antialias:!0,powerPreference:"high-performance"});Is.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Is.setSize(window.innerWidth,window.innerHeight);Is.toneMapping=Ma;Is.toneMappingExposure=1.22;var Zn=new Ar;Zn.background=new Je("#091324");Zn.fog=new Rr("#091324",.0058);var rn=new gn(58,window.innerWidth/window.innerHeight,.1,320);Zn.add(new Ur("#b2e2ff","#1b2b44",1.22));var wd=new Zs("#fff8ee",1.38);wd.position.set(22,38,24);Zn.add(wd);var bd=new Zs("#38d9ff",.88);bd.position.set(-22,18,-24);Zn.add(bd);var Dn=[],no=new ge;Zn.add(no);function ey(){let i=new ge,e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d");t.fillStyle="#0d1a2f",t.fillRect(0,0,512,512),t.strokeStyle="rgba(0, 229, 255, 0.24)",t.lineWidth=2.5,[52,108,168,224,248].forEach(l=>{t.beginPath(),t.arc(256,256,l,0,Math.PI*2),t.stroke()});for(let l=0;l<12;l++){let h=l/12*Math.PI*2;t.beginPath(),t.moveTo(256+Math.cos(h)*52,256+Math.sin(h)*52),t.lineTo(256+Math.cos(h)*248,256+Math.sin(h)*248),t.stroke()}let n=new Cr(e),s=new L(new Ze(Ki+1.4,Ki+3.2,1.5,56),new yt({map:n,roughness:.45,metalness:.45}));s.position.y=-.75,i.add(s);let r=new L(new gt(Ki+1.1,.22,10,64),new xe({color:"#00e5ff"}));r.rotation.x=Math.PI/2,r.position.y=.08,i.add(r);let o=[];for(let l=0;l<8;l++){let h=l/8*Math.PI*2+Math.PI/8,f=Math.cos(h)*(Ki+1.8),d=Math.sin(h)*(Ki+1.8),u=new ge;u.position.set(f,0,d),u.rotation.y=-h;let m=new yt({color:"#1b2d4a",roughness:.3,metalness:.65,transparent:!0,opacity:1});m.userData.baseOpacity=1;let x=new xe({color:"#00e5ff",transparent:!0,opacity:1});x.userData.baseOpacity=1;let g=new L(new _e(.95,5.4,.95),m);g.position.y=2.7;let p=new L(new _e(.24,4.8,1.02),x);p.position.y=2.75,u.add(g,p),i.add(u),o.push({x:f,z:d,radius:1.2,height:5.4,destroyed:!1,mats:[m,x],viewOpacity:1})}let a=new L(new gt(62,.32,8,72),new xe({color:"#1f5e88",transparent:!0,opacity:.42}));a.rotation.x=Math.PI*.46,a.position.set(0,18,0),i.add(a);let c=new L(new gt(82,.26,8,72),new xe({color:"#ffae2b",transparent:!0,opacity:.26}));return c.rotation.x=Math.PI*.56,c.rotation.y=.25,c.position.set(0,26,0),i.add(c),Zn.add(i),{skyRing:a,skyRing2:c,beaconOccluders:o}}function Tl(){for(;no.children.length>0;)no.children.pop().traverse(n=>{n.geometry&&n.geometry.dispose(),n.material&&n.material.dispose()});Dn.length=0,[{x:-13.5,z:-11.5},{x:13.5,z:-11.5},{x:-13.5,z:11.5},{x:13.5,z:11.5}].forEach(t=>{let n=new ge;n.position.set(t.x,0,t.z);let s=new yt({color:"#1b2b44",roughness:.35,metalness:.7,transparent:!0,opacity:1});s.userData.baseOpacity=1;let r=new xe({color:"#00e5ff",transparent:!0,opacity:1});r.userData.baseOpacity=1;let o=new xe({color:"#00e5ff",transparent:!0,opacity:1});o.userData.baseOpacity=1;let a=new L(new Ze(2.15,2.55,6,6),s);a.position.y=3;let c=new L(new Ze(2.35,2.35,.32,6),r);c.position.y=1.6;let l=new L(new Ze(2.22,2.22,.32,6),o);l.position.y=4.6,n.add(a,c,l),no.add(n),Dn.push({mesh:n,mats:[s,r,o],viewOpacity:1,x:t.x,z:t.z,radius:2.55,height:6,destructible:!1,hp:1/0,maxHp:1/0,destroyed:!1})}),[{x:0,z:-9.5},{x:0,z:9.5},{x:-9,z:0},{x:9,z:0},{x:-21,z:0},{x:21,z:0}].forEach(t=>{let n=new ge;n.position.set(t.x,0,t.z);let s=new yt({color:"#ff9624",emissive:"#ff5e14",emissiveIntensity:.45,roughness:.25,metalness:.35,transparent:!0,opacity:1});s.userData.baseOpacity=1;let r=new xe({color:"#ffd966",wireframe:!0,transparent:!0,opacity:.75});r.userData.baseOpacity=.75;let o=new xe({color:"#ffbb24",transparent:!0,opacity:1});o.userData.baseOpacity=1;let a=new L(new Ze(1.45,1.95,3.4,6),s);a.position.y=1.7;let c=new L(new ii(1.15,0),r);c.position.y=3.2;let l=new L(new gt(2,.08,6,6),o);l.rotation.x=Math.PI/2,l.position.y=.1,n.add(a,c,l),no.add(n),Dn.push({mesh:n,bodyMat:s,mats:[s,r,o],viewOpacity:1,x:t.x,z:t.z,radius:2.05,height:3.4,destructible:!0,hp:fd,maxHp:fd,destroyed:!1,shakeTimer:0})})}var oh=ey();Tl();function ty(i){let e=rn.position.x,t=rn.position.y,n=rn.position.z,s=U.rig.root.position,r=s.x,o=s.y+1.35,a=s.z,c=r-e,l=a-n,h=c*c+l*l,f=$e==="fight"||$e==="test",d=1-Math.exp(-12*Math.max(0,i)),u=[...Dn,...oh.beaconOccluders||[]];for(let m of u){if(m.destroyed||!m.mats)continue;let x=!1;if(f&&h>.25){let p=((m.x-e)*c+(m.z-n)*l)/h;if(p>.02&&p<.96){let T=e+c*p,R=n+l*p,E=Math.hypot(m.x-T,m.z-R),y=t+(o-t)*p;E<=m.radius+1.15&&y<=m.height+.9&&(x=!0)}}let g=x?.2:1;m.viewOpacity+=(g-m.viewOpacity)*d;for(let p of m.mats){let T=p.userData.baseOpacity??1;p.opacity=T*m.viewOpacity,p.depthWrite=m.viewOpacity>.65}}}var Lt=new dl(Zn),nt=new fl;function nh(i,e,t,n,s=8,r=!0){let o=[],a=[],c=(y,b,D,P,M,v,B,K,q)=>{o.push(y,b,D,P,M,v,B,K,q)},l=(y,b,D,P,M,v)=>{a.push(y,b,D,P,M,v)},h=[],f=Math.cos(i),d=Math.cos(e);for(let y=0;y<=s;y++){let b=y/s,D=i+(e-i)*b,P,M;if(r)P=Math.sin(D)*t,M=-Math.cos(D)*t;else{let v=Math.sin(i)*t,B=-f*t,K=Math.sin(e)*t,q=-d*t;P=v+(K-v)*b,M=B+(q-B)*b}h.push([P,M])}let u=n*.28,m=n;for(let y=0;y<s;y++){let[b,D]=h[y],[P,M]=h[y+1];c(0,u,0,b,m,D,P,m,M),c(0,-u,0,P,-m,M,b,-m,D),c(b,m,D,b,-m,D,P,m,M),c(P,m,M,b,-m,D,P,-m,M),l(b,m,D,P,m,M),l(b,-m,D,P,-m,M)}let[x,g]=h[0],[p,T]=h[s];c(0,u,0,0,-u,0,x,m,g),c(x,m,g,0,-u,0,x,-m,g),c(0,u,0,p,m,T,0,-u,0),c(p,m,T,p,-m,T,0,-u,0),l(0,u,0,x,m,g),l(0,-u,0,x,-m,g),l(x,-m,g,x,m,g),l(0,u,0,p,m,T),l(0,-u,0,p,-m,T),l(p,-m,T,p,m,T);let R=new an;R.setAttribute("position",new Tt(o,3)),R.computeVertexNormals();let E=new an;return E.setAttribute("position",new Tt(a,3)),{meshGeo:R,edgeGeo:E}}function ny(){let i=new ge;i.visible=!1;let e=new xe({color:"#fff6d8",transparent:!0,opacity:.9,side:ut,blending:be,depthWrite:!1}),t=new xe({color:"#ffaa33",transparent:!0,opacity:.3,side:ut,blending:be,depthWrite:!1}),n=new fs({color:"#fff4cc",transparent:!0,opacity:.92,blending:be,depthWrite:!1}),s=new xe({color:"#ff6622",transparent:!0,opacity:.14,side:ut,blending:be,depthWrite:!1}),r=new fs({color:"#ff9944",transparent:!0,opacity:.78,blending:be,depthWrite:!1}),o=new Ze(.08,.14,1,10,1,!0);o.rotateX(Math.PI/2);let a=new L(o,e);a.position.set(0,0,-.5);let c=new L(new Bt(.42,1.05,8),e);c.rotation.x=-Math.PI/2,c.position.set(0,0,-1.05);let l=new xe({color:"#00e5ff",transparent:!0,opacity:.22,side:ut,blending:be,depthWrite:!1}),h=new Bt(.24,1,14,1,!0);h.rotateX(Math.PI/2),h.translate(0,0,-.5);let f=new L(h,l),d=new ge;return i.add(a,c,f,d),Zn.add(i),{grp:i,strip:a,arrowHead:c,singleCone:f,singleConeMat:l,zoneGroup:d,lineMat:e,centerFillMat:t,centerEdgeMat:n,sideFillMat:s,sideEdgeMat:r,builtKey:"",rebuildZones(m,x){let g=`${m}:${x}`;if(this.builtKey===g)return;for(this.builtKey=g;this.zoneGroup.children.length;)this.zoneGroup.children.pop().geometry?.dispose?.();if(x==="dodge")return;let p=jr(m,x);if(!p.multiZone)return;let T=(p.slabH||.45)*.5,R=nh(-p.centerHalf,p.centerHalf,p.range,T,6,!0);this.zoneGroup.add(new L(R.meshGeo,this.centerFillMat)),this.zoneGroup.add(new ps(R.edgeGeo,this.centerEdgeMat));let E=nh(-p.outerHalf,-p.centerHalf,p.range,T*.84,7,!0);this.zoneGroup.add(new L(E.meshGeo,this.sideFillMat)),this.zoneGroup.add(new ps(E.edgeGeo,this.sideEdgeMat));let y=nh(p.centerHalf,p.outerHalf,p.range,T*.84,7,!0);this.zoneGroup.add(new L(y.meshGeo,this.sideFillMat)),this.zoneGroup.add(new ps(y.edgeGeo,this.sideEdgeMat))}}}var sn=ny(),gi=1;function Rd(i,e,t,n){let s=ud(e),o=vt(e).maxLp||3e3;return s.root.position.set(t,0,n),Zn.add(s.root),{side:i,rig:s,anim:null,hp:o,maxHp:o,skillHits:0,dodgeCd:0,clashImmuneTimer:0,kagariTime:0,shizukuShieldCd:0,kainaHealPulseCd:0,damageDealt:0}}var U=Rd("player","kagari",0,16),Q=Rd("rival","zero",0,-16);window.__skyLoader?.setProgress(76,"Preparing 5 Sky Striker Aces\u2026");var iy=document.getElementById("dmg-layer"),H={menuOverlay:document.getElementById("menu-overlay"),slotBtns:document.querySelectorAll(".slot-btn"),menuAceBtns:document.querySelectorAll(".menu-ace-btn"),menuDiffBtns:document.querySelectorAll(".diff-btn"),menuAceName:document.getElementById("menu-ace-name"),menuAceRole:document.getElementById("menu-ace-role"),menuAcePassive:document.getElementById("menu-ace-passive"),btnStartMatch:document.getElementById("btn-start-match"),btnHeroGuide:document.getElementById("btn-hero-guide"),heroGuideOverlay:document.getElementById("hero-guide-overlay"),btnCloseHeroGuide:document.getElementById("btn-close-hero-guide"),guideSelectBtns:document.querySelectorAll(".hg-select-btn"),introOverlay:document.getElementById("vs-intro"),introRoundTag:document.getElementById("intro-round-tag"),introPName:document.getElementById("intro-p-name"),introPSub:document.getElementById("intro-p-sub"),introRName:document.getElementById("intro-r-name"),introRSub:document.getElementById("intro-r-sub"),introCount:document.getElementById("intro-count"),introProgress:document.getElementById("intro-progress"),btnSkipIntro:document.getElementById("btn-skip-intro"),startBanner:document.getElementById("start-banner"),duelHud:document.getElementById("duel-hud"),pName:document.getElementById("p-name"),pHpFill:document.getElementById("p-hp-fill"),pHpText:document.getElementById("p-hp-text"),pPassive:document.getElementById("p-passive"),rName:document.getElementById("r-name"),rHpFill:document.getElementById("r-hp-fill"),rHpText:document.getElementById("r-hp-text"),rPassive:document.getElementById("r-passive"),rSkillCharge:document.getElementById("r-skill-charge"),roundBadge:document.getElementById("round-badge"),pPips:document.querySelectorAll(".p-pip"),rPips:document.querySelectorAll(".r-pip"),matchTimer:document.getElementById("match-timer"),moveBanner:document.getElementById("move-banner"),btnLockCam:document.getElementById("btn-lock-cam"),btnMenu:document.getElementById("btn-to-menu"),joyZone:document.getElementById("joy-zone"),joyStick:document.getElementById("joy-stick"),btnAttack:document.getElementById("btn-attack"),btnSkill:document.getElementById("btn-skill"),skillChargeLabel:document.getElementById("skill-charge-label"),skillChargeBar:document.getElementById("skill-charge-bar"),btnFly:document.getElementById("btn-fly"),flyFuelLabel:document.getElementById("fly-fuel-label"),flyFuelBar:document.getElementById("fly-fuel-bar"),btnDodge:document.getElementById("btn-dodge"),dodgeCdLabel:document.getElementById("dodge-cd-label"),dodgeCdBar:document.getElementById("dodge-cd-bar"),aimHint:document.getElementById("aim-hint"),btnTestingSection:document.getElementById("btn-testing-section"),testToolbar:document.getElementById("test-toolbar"),testAceBtns:document.querySelectorAll(".test-ace-btn"),testDistReadout:document.getElementById("test-dist-readout"),btnTestSkill:document.getElementById("btn-test-skill"),btnTestHit:document.getElementById("btn-test-hit"),btnTestAi:document.getElementById("btn-test-ai"),btnTestSwapRival:document.getElementById("btn-test-swap-rival"),btnTestReset:document.getElementById("btn-test-reset"),btnTestExit:document.getElementById("btn-test-exit"),resultOverlay:document.getElementById("result-overlay"),resultTitle:document.getElementById("result-title"),resultSub:document.getElementById("result-sub"),resultScore:document.getElementById("result-score"),resultDmg:document.getElementById("result-dmg"),resultTime:document.getElementById("result-time"),btnRematch:document.getElementById("btn-rematch"),btnChangeAce:document.getElementById("btn-change-ace"),btnOnlineLobby:document.getElementById("btn-online-lobby"),menuMpStatusDot:document.getElementById("menu-mp-status-dot"),menuMpStatusText:document.getElementById("menu-mp-status-text"),mpLobbyOverlay:document.getElementById("mp-lobby-overlay"),btnCloseMpLobby:document.getElementById("btn-close-mp-lobby"),mpStatusDot:document.getElementById("mp-status-dot"),mpStatusText:document.getElementById("mp-status-text"),mpYourLineup:document.getElementById("mp-your-lineup"),mpPeerLineup:document.getElementById("mp-peer-lineup"),btnMpCreate:document.getElementById("btn-mp-create"),mpRoomPanel:document.getElementById("mp-room-panel"),mpRoomCode:document.getElementById("mp-room-code"),mpRoleNote:document.getElementById("mp-role-note"),btnMpCopyInvite:document.getElementById("btn-mp-copy-invite"),btnMpLeave:document.getElementById("btn-mp-leave"),btnMpStartMatch:document.getElementById("btn-mp-start-match"),mpJoinSection:document.getElementById("mp-join-section"),inputMpCode:document.getElementById("input-mp-code"),btnMpJoin:document.getElementById("btn-mp-join"),mpLobbyError:document.getElementById("mp-lobby-error"),btnMpPlaySolo:document.getElementById("btn-mp-play-solo"),hudMpPill:document.getElementById("hud-mp-pill"),hudMpDot:document.getElementById("hud-mp-dot"),hudMpText:document.getElementById("hud-mp-text")},$e="menu",Jt=["kagari","hayate","zero"],ml=["shizuku","kaina","zero"],yi=0,ir="medium",As=0,cn=0,Tn=0,wl=0,Cs=0,Di=0,ah=6,gl=0,yl=0,El=0,Ji=null,io=!0,ji=!1,xl=3,so=0,ro=0,dn={active:!1,syncAccum:0},pd=.04,Ft={hasData:!1,x:0,y:0,z:-16,yaw:0,isFlying:!1,flyFuel:5,loco:"idle"},He=null;function Kt(){return!!(dn.active&&$e!=="test"&&He&&He.isOnline())}function Hi(){return!Kt()||He.isHost()}function pi(i,e={}){Kt()&&He.sendRelay({t:"act",a:i,...e})}function es(i,e={}){!Kt()||!He.isHost()||He.sendRelay({t:i,...e})}function Ln(){return $e==="fight"||$e==="test"}function mt(i,e="#00e5ff",t=1.45){H.moveBanner.textContent=i,H.moveBanner.style.color=e,H.moveBanner.classList.add("visible"),yl=t}function xn(i,e,t="#ffffff",n=!1){let s=i.clone().project(rn);if(s.z>1)return;let r=(s.x*.5+.5)*window.innerWidth,o=(-s.y*.5+.5)*window.innerHeight,a=document.createElement("div");a.className=`dmg-pop ${n?"dmg-heavy":""}`,a.textContent=e,a.style.color=t,a.style.left=`${r+(Math.random()-.5)*26}px`,a.style.top=`${o+(Math.random()-.5)*18}px`,iy.appendChild(a),setTimeout(()=>a.remove(),840)}function md(i){let e=i.rig.root.position.y,t=i.anim.homePos.x,n=i.anim.homePos.z,s=.65;for(let r of Dn){if(r.destroyed||e>r.height+.35)continue;let o=t-r.x,a=n-r.z,c=Math.hypot(o,a),l=r.radius*.92+s;if(c<l)if(c<.001)t+=l;else{let h=l-c;t+=o/c*h,n+=a/c*h}}i.anim.setHomePos(t,n)}function tr(i,e,t){let n=null,s=t,r=i.x,o=i.z,a=e.x,c=e.z;for(let l of Dn){if(l.destroyed||i.y>l.height+.45)continue;let h=l.x-r,f=l.z-o,d=h*a+f*c,u=l.radius*.76,x=h*h+f*f-d*d;if(x>u*u)continue;let g=Math.sqrt(Math.max(0,u*u-x)),p=d-g;if(d+g<=.45||p>=s||p<.15&&d<.25)continue;let R=Math.max(.25,p);R<s&&(s=R,n=l)}return n?{obs:n,dist:s}:null}function sy(i,e){let t=e.x-i.x,n=e.z-i.z,s=Math.hypot(t,n);if(s<2.6)return null;let r=new _(t/s,0,n/s);return tr(i,r,s-.65)}function Ad(i,e,t,n){let s=Math.hypot(e.x,e.z);if(s<.001)return n;let r=new _(e.x/s,0,e.z/s),o=tr(i,r,t*s);if(!o)return n;let a=o.dist/s,c=i.y+e.y*a;return c>o.obs.height+.35?n:new _(i.x+e.x*a,Math.max(.25,c),i.z+e.z*a)}function lh(i,e,t){let n=t.x-e.x,s=t.y-e.y,r=t.z-e.z,o=n*n+s*s+r*r;if(o<1e-4)return i.distanceTo(e);let a=Math.max(0,Math.min(1,((i.x-e.x)*n+(i.y-e.y)*s+(i.z-e.z)*r)/o)),c=e.x+n*a,l=e.y+s*a,h=e.z+r*a;return Math.hypot(i.x-c,i.y-l,i.z-h)}function bs(i,e,t=!1){if(!i||Kt()&&!Hi()&&!t)return;let n=new _(i.x,Math.min(i.height*.65,2),i.z);if(nt.playImpact(!1),Lt.spawnSparks({pos:n,color:i.destructible?"#ffaa22":"#00e5ff",count:14,speed:7.5}),!i.destructible){xn(n,"BLOCKED!","#00e5ff",!1),Kt()&&Hi()&&es("auth_obs",{idx:Dn.indexOf(i),dmg:Math.round(e),destroyed:!1,indestructible:!0});return}i.hp=Math.max(0,i.hp-e),i.shakeTimer=.22;let s=i.hp/i.maxHp;i.bodyMat&&(i.bodyMat.color.set(s<.45?"#ff3a1f":"#ff7b18"),i.bodyMat.emissiveIntensity=.45+(1-s)*.9),xn(n,`-${Math.round(e)} COVER`,"#ffbb24",!1),i.hp<=0&&(i.destroyed=!0,i.mesh.visible=!1,nt.playImpact(!0),Lt.triggerShake(.25,.18),Lt.spawnObstacleShatter({pos:new _(i.x,0,i.z),color:"#ffaa22"}),xn(n,"DESTROYED!","#ff6218",!0)),Kt()&&Hi()&&es("auth_obs",{idx:Dn.indexOf(i),hp:i.hp,dmg:Math.round(e),destroyed:i.destroyed})}function ry(i){return typeof i.lpDamage=="number"&&i.lpDamage>0?Math.round(i.lpDamage):i.isSkill?Math.round(i.damagePct/100*3e3):Math.round(i.damagePct*10)}function vl(i,e,{lpDamage:t,pos:n,heavy:s=!1,isSkill:r=!1,pushbackDir:o=null,pushbackDist:a=null,chainRootDur:c=null}){if(!Ln()||e.hp<=0||Kt()&&!Hi())return!1;if(e.anim.isInvulnerable()){let x=e.rig.root.position.clone().add(new _(0,1.5,0));return Lt.spawnRing({pos:x,color:"#ffffff",startR:.3,endR:2.2,life:.3,vertical:!0}),xn(x,"IMMUNE!","#ffffff",!0),!1}if(e.anim.isDodgeInvuln()){let x=e.rig.root.position.clone().add(new _(0,1.5,0));return xn(x,"DODGED!","#2eff9b",!1),!1}let l=t,h=e.rig.getAceId(),f=!1,d=!1;e.anim.isKagariCharging()&&(l=Math.max(1,Math.round(l*.2)),d=!0,Lt.spawnRing({pos:e.rig.root.position.clone().add(new _(0,1.25,0)),color:"#ffbb24",startR:.6,endR:2.4,life:.32,vertical:!0})),h==="shizuku"&&e.shizukuShieldCd<=0&&(l=Math.round(l*.7),e.shizukuShieldCd=30,e.rig.shizukuBlueCircle.visible=!1,f=!0,Lt.spawnShizukuDeflect({pos:e.rig.root.position.clone().add(new _(0,1.25,0))})),e.hp=Math.max(0,e.hp-l),i&&(i.damageDealt+=l,i.side==="player"&&(wl+=l),!r&&l>0&&i.skillHits<8&&(i.skillHits=Math.min(8,i.skillHits+1),i.side==="player"&&i.skillHits===8&&(mt("SKILL READY! (8/8 HITS \u2014 PRESS THEN HOLD TO AIM)","#00e5ff",1.8),nt.playCountdownTick(!0))));let u=d?"#ffaa22":f?"#38d9ff":e.side==="rival"?s?"#ffbe0b":"#ffffff":"#ff4d5e",m=d?`-${l} (-80%)`:f?`-${l} (-30%)`:s?`-${l}!`:`-${l}`;if(xn(n,m,u,s||f||d),e.hp<=0)if(e.anim.triggerDeath(),$e==="test")e.side==="player"?so=2.6:ro=2.6,mt(`${vt(h).name} KO \xB7 AUTO-REVIVING...`,"#ff4458",2);else{Ji=i?i.side:e.side==="player"?"rival":"player",Ji==="player"?cn++:Tn++,$e="roundend",El=2.65;let g=cn>=2||Tn>=2?cn>=2?"MATCH VICTORY!":"MATCH DEFEAT":Ji==="player"?`ROUND ${As+1} WON!`:`ROUND ${As+1} LOST`;mt(g,Ji==="player"?"#ffbe0b":"#ff3348",2.5)}else r&&!d&&(c?(e.anim.triggerChainRoot(c),xn(e.rig.root.position.clone().add(new _(0,2.2,0)),`CHAINED ${c.toFixed(1)}s!`,"#ffbb22",!0)):o?(e.anim.triggerPushback(o,a||6.8),xn(e.rig.root.position.clone().add(new _(0,2.2,0)),"PUSHBACK!","#ff6218",!0)):e.anim.triggerHitReact(!0));return e.hp>0&&h==="zero"&&e.hp<=e.maxHp*.25&&e.side==="player"&&mt("=ZERO OVERDRIVE \xB7 +30% ATK!","#ff2244",1.4),Kt()&&Hi()&&es("auth_dmg",{target:e.side==="player"?"host":"guest",finalDmg:l,newHp:e.hp,atkSkillHits:i?i.skillHits:0,pos:[n.x,n.y,n.z],heavy:s,isSkill:r,shieldTriggered:f,kagariChargeDR:d,pushbackDir:o?[o.x,o.y,o.z]:null,pushbackDist:a||null,chainRootDur:c||null,hostWins:cn,guestWins:Tn}),si(),!0}var pl=.65;function dh(i,e,t=!1){if(!i||!e||Kt()&&!Hi()&&!t||i.clashImmuneTimer>0&&e.clashImmuneTimer>0)return;i.clashImmuneTimer=.34,e.clashImmuneTimer=.34,i.anim?.markClashed?.(),e.anim?.markClashed?.();let n=i.rig.root.position,s=e.rig.root.position,r=new _((n.x+s.x)*.5,(n.y+s.y)*.5+1.38,(n.z+s.z)*.5),o=new _(n.x-s.x,0,n.z-s.z);o.lengthSq()<.001&&o.set(0,0,1),o.normalize(),i.anim.setHomePos(i.anim.homePos.x+o.x*.85,i.anim.homePos.z+o.z*.85),e.anim.setHomePos(e.anim.homePos.x-o.x*.85,e.anim.homePos.z-o.z*.85),nt.playClash(),Lt.spawnRing({pos:r,color:"#ffe875",startR:.25,endR:3.4,life:.36,vertical:!0}),Lt.spawnRing({pos:r,color:"#ffffff",startR:.15,endR:2.3,life:.28}),Lt.spawnSparks({pos:r,color:"#ffe875",count:26,speed:10.5}),Lt.triggerShake(.18,.14),Lt.triggerHitStop(.055),xn(r.clone().add(new _(0,.55,0)),"BLOCKED!","#ffe46b",!0),Kt()&&Hi()&&es("auth_clash",{})}function oy(){if(!Ln()||U.hp<=0||Q.hp<=0||U.clashImmuneTimer>0||Q.clashImmuneTimer>0||!U.anim.isWeaponSwinging()||!Q.anim.isWeaponSwinging())return;let i=U.rig.root.position,e=Q.rig.root.position,t=Math.abs(i.y-e.y),n=Math.hypot(i.x-e.x,i.z-e.z);t<=2.25&&n<=4.4&&dh(U,Q)}function gd(i,e,t,n,s){if(s||!Qc(n))return 1;let r=jr(n,"basic");if(!r.multiZone)return 1;let o=new _().subVectors(t,i),a=o.length();if(a<1.85)return 1;let c=e.clone().normalize(),l=Math.max(-1,Math.min(1,o.dot(c)/a));return Math.acos(l)<=r.centerHalf?1:.5}function Cd(i,e,t){if(!Ln()||e.hp<=0)return!1;let n=vt(t.aceId),s=t.isSkill?n.skillRange:n.basicRange,r=ry(t),o=t.originPos||i.rig.root.position.clone().add(new _(0,1.25,0)),a=e.rig.root.position,c=new _(a.x,a.y+1.25,a.z),l=new _().subVectors(c,o),h=l.length()||.001,f=Math.hypot(l.x,l.z),d=t.aimDir||new _(0,0,-1),u=(l.x*d.x+l.y*d.y+l.z*d.z)/h,m=t.hitVolume;if(!t.isSkill&&m&&(m.type==="arc3d"||m.type==="sphere3d"||t.aceId==="shizuku"&&m.type==="beam3d")){if(i.clashImmuneTimer>0||e.clashImmuneTimer>0)return!1;if(e.anim.isWeaponSwinging()&&h<=4.8&&Math.abs(c.y-o.y)<=2.25)return dh(i,e),!1}let x=(g=1)=>{let p=Math.max(1,Math.round(r*g));return vl(i,e,{lpDamage:p,pos:c.clone(),heavy:t.heavy&&g>=.95,isSkill:t.isSkill,pushbackDir:t.pushbackDir,pushbackDist:t.pushbackDist,chainRootDur:t.chainRootDur})};if(m&&m.type==="beam3d"){let g=lh(c,m.start,m.end),p=m.endBlastRadius?c.distanceTo(m.end):1/0;if(g<=m.radius||p<=(m.endBlastRadius||0))return x(1);let T=Math.hypot(d.x,d.z);if(T>.01){let R=tr(m.start,new _(d.x/T,0,d.z/T),s);if(R&&m.start.y+d.y*(R.dist/T)<=R.obs.height+.35)return bs(R.obs,r),!1}return u>=pl&&xn(a.clone().add(new _(0,1.85,0)),t.isSkill?"ESCAPED!":"MISS!",t.isSkill?"#2eff9b":"#8ea9c4",!1),!1}if(m&&m.type==="capsule3d"){let g=lh(c,m.start,m.end),p=m.endBlastPos?c.distanceTo(m.endBlastPos):1/0;if(g<=m.radius||p<=(m.endBlastRadius||0))return x(1);let T=Math.hypot(d.x,d.z);if(T>.01){let R=tr(m.start,new _(d.x/T,0,d.z/T),s);if(R)return bs(R.obs,r),!1}return u>=pl&&xn(a.clone().add(new _(0,1.85,0)),"ESCAPED!","#2eff9b",!1),!1}if(m&&m.type==="sphere3d"){let g=Math.hypot(c.x-m.center.x,c.z-m.center.z),p=c.y-m.center.y;if(m.maxHeightAboveCenter!==void 0?g<=m.radius&&p>=-2.2&&p<=m.maxHeightAboveCenter:c.distanceTo(m.center)<=m.radius)return x(1);let R=Math.hypot(d.x,d.z);if(R>.01){let E=tr(o,new _(d.x/R,0,d.z/R),s);if(E)return bs(E.obs,r),!1}return u>=pl&&xn(a.clone().add(new _(0,1.85,0)),t.isSkill?"ESCAPED!":"MISS!",t.isSkill?"#2eff9b":"#8ea9c4",!1),!1}if(m&&m.type==="arc3d"){let g=sy(o,a);if(g&&Math.max(o.y,c.y)<=g.obs.height+.45)return bs(g.obs,r),!1;let p=jr(t.aceId,"basic"),T=Math.abs(c.y-m.center.y),R=Math.hypot(c.x-m.center.x,c.z-m.center.z),E=Math.hypot(c.x-o.x,c.z-o.z),y=T<=(m.halfHeight||2.25),b=p.multiZone?h<=p.range+.72&&(u>=Math.cos(p.outerHalf+.08)||h<1.85):E<=m.radius*.88&&u>=.15,D=R<=m.radius||b;if(y&&D){let M=gd(o,d,c,t.aceId,!1);return x(M)}let P=Math.hypot(d.x,d.z);if(P>.01){let M=tr(o,new _(d.x/P,0,d.z/P),s);if(M)return bs(M.obs,r),!1}return u>=pl&&y&&xn(a.clone().add(new _(0,1.9,0)),"MISS!","#8ea9c4",!1),!1}return f<=s&&Math.abs(c.y-o.y)<=2.4&&u>=.65?x(gd(o,d,c,t.aceId,t.isSkill)):!1}function Id(i,e,t){let n=typeof t.lpDamage=="number"?t.lpDamage:Math.round(t.damagePct*10),s=t.blastRadius||(t.heavy?3.3:2.48),r=t.maxRange||20.5,o=!1,a=(c,l)=>{if(!Ln()||e.hp<=0)return;let h=e.rig.root.position.clone().add(new _(0,1.25,0));c.distanceTo(h)<=l+.75&&vl(i,e,{lpDamage:n,pos:h,heavy:t.heavy,isSkill:!1})&&(nt.playImpact(t.heavy),Lt.triggerShake(t.heavy?.26:.16,.15))};Lt.spawnRailgunProjectile({start:t.start,velocity:t.velocity,radius:t.radius,color:t.color,coreColor:"#ffffff",maxLife:2,onStep:(c,l)=>{if(o)return!0;let h=l||c;if(Ln()&&e.hp>0){let f=e.rig.root.position.clone().add(new _(0,1.25,0));if(lh(f,h,c)<=(t.heavy?1.65:1.38))return o=!0,Lt.spawnSmallExplosion({pos:c.clone(),color:t.color,radius:s}),vl(i,e,{lpDamage:n,pos:f,heavy:t.heavy,isSkill:!1})&&(nt.playImpact(t.heavy),Lt.triggerShake(t.heavy?.28:.16,.16)),!0}if(c.y<=.16){o=!0;let f=c.clone().setY(.2);return nt.playImpact(!1),Lt.spawnSmallExplosion({pos:f,color:t.color,radius:s}),a(f,s),!0}if(Math.hypot(c.x,c.z)>=Ki+.6||c.distanceTo(t.start)>=r)return o=!0,nt.playImpact(!1),Lt.spawnSmallExplosion({pos:c.clone(),color:t.color,radius:s}),a(c,s),!0;for(let f of Dn){if(f.destroyed||c.y>f.height+.35)continue;if(Math.hypot(c.x-f.x,c.z-f.z)<=f.radius*.8+t.radius)return o=!0,Lt.spawnSmallExplosion({pos:c.clone(),color:t.color,radius:s}),bs(f,n),a(c,s),!0}return!1}})}U.anim=new Qr(U.rig,Lt,nt,i=>Cd(U,Q,i),(i,e)=>{Ln()&&mt(i,e,.38)});U.anim.arenaMode=!0;U.anim.arenaRadius=Ki;U.anim.flyAltitude=Td;U.anim.onSpawnProjectile=i=>Id(U,Q,i);U.anim.resolveBeamEnd=Ad;Q.anim=new Qr(Q.rig,Lt,nt,i=>Cd(Q,U,i),(i,e)=>{Ln()&&(i.includes("VECTOR")||i.includes("CHARGING")||i.includes("CHARGE")||i.includes("HEXAGON"))&&mt(`RIVAL \xB7 ${i}`,e,.38)});Q.anim.arenaMode=!0;Q.anim.arenaRadius=Ki;Q.anim.flyAltitude=Td;Q.anim.onSpawnProjectile=i=>Id(Q,U,i);Q.anim.resolveBeamEnd=Ad;function ay(i){let e=i.rig.getAceId();return e==="kagari"?1+Math.min(10,i.kagariTime/30*3)/100:e==="zero"&&i.hp<=i.maxHp*.25?1.3:1}function yd(i,e){let t=i.rig.getAceId();i.shizukuShieldCd>0&&(i.shizukuShieldCd=Math.max(0,i.shizukuShieldCd-e)),i.dodgeCd>0&&(i.dodgeCd=Math.max(0,i.dodgeCd-e)),i.clashImmuneTimer>0&&(i.clashImmuneTimer=Math.max(0,i.clashImmuneTimer-e)),t==="kagari"&&i.hp>0&&(i.kagariTime=Math.min(100,i.kagariTime+e)),t==="kaina"&&i.hp>0&&i.hp<i.maxHp&&(i.hp=Math.min(i.maxHp,i.hp+i.maxHp*.1/20*e),i.kainaHealPulseCd-=e,i.kainaHealPulseCd<=0&&(i.kainaHealPulseCd=2.4,Lt.spawnHealPulse({targetObj:i.rig.root,color:"#5cff9d",life:.72}))),i.anim.setAttackMultiplier(ay(i)),i.rig.shizukuBlueCircle.visible=t==="shizuku"&&i.shizukuShieldCd<=0&&i.hp>0,i.rig.overdriveAura.visible=t==="zero"&&i.hp>0&&i.hp<=i.maxHp*.25&&!i.anim.isInvulnerable()}function xd(i){let e=i.rig.getAceId();return i.anim.state==="chained"?{text:"CHAINED!",color:"#ffbb22"}:i.anim.isInvulnerable()?{text:"INVULNERABLE",color:"#ffffff"}:i.anim.isKagariCharging()?{text:"CHARGE SHIELD (-80% DMG)",color:"#ffbb24"}:e==="kagari"?{text:`ATK +${Math.min(10,i.kagariTime/30*3).toFixed(1)}% / 10%`,color:"#ff881a"}:e==="shizuku"?i.shizukuShieldCd<=0?{text:"CRYSTAL SHIELD READY (-30%)",color:"#38d9ff"}:{text:`SHIELD CD ${i.shizukuShieldCd.toFixed(0)}s`,color:"#8ea9c4"}:e==="hayate"?{text:"SPEED +15%",color:"#2eff9b"}:e==="kaina"?{text:i.hp<i.maxHp?"HEALING +10%/20s":"HEAL READY (+10%/20s)",color:"#5cff9d"}:i.hp<=i.maxHp*.25?{text:"OVERDRIVE +30% ATK!",color:"#ff2244"}:{text:"+30% ATK AT \u226425% LP",color:"#b8c4d6"}}function si(){let i=vt(U.rig.getAceId()),e=vt(Q.rig.getAceId()),t=U.hp/U.maxHp*100,n=Q.hp/Q.maxHp*100;H.pName.textContent=i.name,H.pName.style.color=i.id==="zero"?"#f3f6fb":i.primary,H.pHpFill.style.width=`${Math.max(0,t)}%`,H.pHpFill.style.background=t<=25?"linear-gradient(90deg, #ff1a35, #ff5e6c)":"linear-gradient(90deg, #16d97a, #00e5ff)",H.pHpText.textContent=`${Math.ceil(Math.max(0,U.hp))} LP`;let s=xd(U);H.pPassive.textContent=s.text,H.pPassive.style.color=s.color,H.rName.textContent=`${Kt()?"FRIEND":"RIVAL"} \xB7 ${e.name}`,H.rName.style.color=e.id==="zero"?"#f3f6fb":e.primary,H.rHpFill.style.width=`${Math.max(0,n)}%`,H.rHpText.textContent=`${Math.ceil(Math.max(0,Q.hp))} LP`;let r=xd(Q);H.rPassive.textContent=r.text,H.rPassive.style.color=r.color,H.rSkillCharge&&(H.rSkillCharge.textContent=`SKILL ${Q.skillHits}/${8}`),H.roundBadge.textContent=$e==="test"?"TEST ARENA":`BO3 \xB7 R${As+1}`,H.pPips.forEach((d,u)=>d.classList.toggle("won",u<cn)),H.rPips.forEach((d,u)=>d.classList.toggle("won",u<Tn));let o=Math.floor(Cs/60),a=Math.floor(Cs%60);if(H.matchTimer.textContent=`${String(o).padStart(2,"0")}:${String(a).padStart(2,"0")}`,$e==="test"&&H.testDistReadout){let d=Math.hypot(Q.rig.root.position.x-U.rig.root.position.x,Q.rig.root.position.z-U.rig.root.position.z);H.testDistReadout.textContent=`DIST ${d.toFixed(1)}m`}let c=U.anim.canReaimSkill(),l=U.skillHits>=8||c;H.btnSkill.classList.toggle("skill-ready",l),H.btnSkill.classList.toggle("on-cd",!l),H.skillChargeLabel.textContent=c?"HOLD: AIM":U.skillHits>=8?"READY!":`${U.skillHits}/${8}`,H.skillChargeBar&&(H.skillChargeBar.style.width=c?"100%":`${U.skillHits/8*100}%`);let h=U.anim.flyFuel/U.anim.maxFlyFuel*100;H.btnFly.classList.toggle("active",U.anim.isFlyingMode),H.btnFly.classList.toggle("on-cd",!U.anim.isFlyingMode&&!U.anim.canStartFly()),H.flyFuelLabel&&(H.flyFuelLabel.textContent=`${U.anim.flyFuel.toFixed(1)}s`),H.flyFuelBar&&(H.flyFuelBar.style.width=`${Math.max(0,Math.min(100,h))}%`);let f=U.dodgeCd>.01;if(H.btnDodge.classList.toggle("on-cd",f),H.dodgeCdLabel&&(H.dodgeCdLabel.textContent=f?`${U.dodgeCd.toFixed(1)}s`:"DASH"),H.dodgeCdBar){let d=f?(gi-U.dodgeCd)/gi*100:100;H.dodgeCdBar.style.width=`${Math.max(0,Math.min(100,d))}%`}}var Sn={thinkTimer:.4,strafeDir:1,strafeTimer:1.5};function _d(i,e,t){let n=e.x-i.x,s=e.y-i.y,r=e.z-i.z,o=Math.hypot(n,r)||.01,a=Math.atan2(n,r),c=(Math.random()-.5)*2*t,l=Math.atan2(s,o),h=(Math.random()-.5)*t*.45,f=Math.max(-.8,Math.min(.8,l+h)),d=Math.cos(f);return new _(Math.sin(a+c)*d,Math.sin(f),Math.cos(a+c)*d).normalize()}function ly(i){if(!Ln()||Q.hp<=0)return;let e=ao[ir]||ao.medium,t=vt(Q.rig.getAceId()),n=new _().subVectors(U.anim.homePos,Q.anim.homePos),s=Math.hypot(n.x,n.z)||.01,r=n.x/s,o=n.z/s;if(Sn.strafeTimer-=i,Sn.strafeTimer<=0&&(Sn.strafeTimer=1.1+Math.random()*1.4,Sn.strafeDir=Math.random()<.5?-1:1),Q.anim.canMove()){let c=t.id==="shizuku"?11.5:4.2,l=0,h=0;s>c+1?(l=r+-o*Sn.strafeDir*.45,h=o+r*Sn.strafeDir*.45):s<c-1.5?(l=-r*.65+-o*Sn.strafeDir*.7,h=-o*.65+r*Sn.strafeDir*.7):(l=-o*Sn.strafeDir,h=r*Sn.strafeDir);for(let d of Dn){if(d.destroyed||Q.rig.root.position.y>d.height+.35)continue;let u=Q.anim.homePos.x-d.x,m=Q.anim.homePos.z-d.z,x=Math.hypot(u,m);if(x<d.radius+3&&x>.01){let g=(d.radius+3-x)/2.5;l+=u/x*g*1.8,h+=m/x*g*1.8}}let f=Math.hypot(l,h);if(f>.05){l/=f,h/=f;let d=Sd*(t.speedMult||1)*e.moveScale;Q.anim.setHomePos(Q.anim.homePos.x+l*d*i,Q.anim.homePos.z+h*d*i),Q.anim.setFreeMoveYaw(Math.atan2(-l,-h)),!Q.anim.isFlyingMode&&Q.anim.state!=="move"&&Q.anim.setLocomotion("move")}else!Q.anim.isFlyingMode&&Q.anim.state!=="idle"&&Q.anim.setLocomotion("idle")}if(Sn.thinkTimer-=i,Sn.thinkTimer>0||(Sn.thinkTimer=e.thinkInterval*(.85+Math.random()*.35),!Q.anim.canMove()))return;let a=U.anim.state==="skill"&&(U.rig.getAceId()==="hayate"||U.rig.getAceId()==="kagari");if(Q.dodgeCd<=0&&a&&s<13&&Math.random()<e.dodgeTelegraphChance){Q.dodgeCd=gi,Q.anim.triggerDodge(new _(-r,0,-o));return}if(Q.skillHits>=8&&s<=t.skillRange*.92&&Math.random()<e.skillChance){Q.skillHits=0;let c=_d(Q.rig.root.position,U.rig.root.position,e.aimJitter*.55);Q.anim.triggerSkill(c,!0);return}if(s<=t.basicRange+1&&Math.random()<e.attackChance){let c=_d(Q.rig.root.position,U.rig.root.position,e.aimJitter*.65);Q.anim.triggerBasicAttack(c,!1);return}if(Math.random()<e.flyChance*.35){let c=!Q.anim.isFlyingMode;(!c||Q.anim.flyFuel>1.5)&&Q.anim.setLocomotion(c?"fly":"idle")}else Q.dodgeCd<=0&&s<6&&Math.random()<.24&&(Q.dodgeCd=gi,Q.anim.triggerDodge(new _(-o*Sn.strafeDir,0,r*Sn.strafeDir)))}var Yt={joyX:0,joyY:0,keys:new Set},Ml=null,ch={x:0,y:0},eo=46;H.joyZone.addEventListener("pointerdown",i=>{i.stopPropagation(),nt.unlock(),Ml=i.pointerId;let e=H.joyZone.getBoundingClientRect();ch={x:e.left+e.width/2,y:e.top+e.height/2},H.joyZone.setPointerCapture?.(i.pointerId),Dd(i.clientX,i.clientY)});H.joyZone.addEventListener("pointermove",i=>{i.pointerId===Ml&&(i.stopPropagation(),Dd(i.clientX,i.clientY))});var Pd=i=>{i.pointerId===Ml&&(Ml=null,Yt.joyX=0,Yt.joyY=0,H.joyStick.style.transform="translate(0px, 0px)")};H.joyZone.addEventListener("pointerup",Pd);H.joyZone.addEventListener("pointercancel",Pd);function Dd(i,e){let t=i-ch.x,n=e-ch.y,s=Math.hypot(t,n);s>eo&&(t=t/s*eo,n=n/s*eo),H.joyStick.style.transform=`translate(${t}px, ${n}px)`,Yt.joyX=s>6?t/eo:0,Yt.joyY=s>6?n/eo:0}var pt={yaw:0,pitch:.38,dist:15.4,lookAt:new _(0,1.8,12),dragging:!1},lo=null,_l={x:0,y:0},mi=new Map,oo=0;Rs.addEventListener("pointerdown",i=>{if(nt.unlock(),mi.set(i.pointerId,{x:i.clientX,y:i.clientY}),mi.size===1)lo=i.pointerId,pt.dragging=!0,_l={x:i.clientX,y:i.clientY};else if(mi.size===2){lo=null,pt.dragging=!1;let e=[...mi.values()];oo=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y)}Rs.setPointerCapture?.(i.pointerId)});Rs.addEventListener("pointermove",i=>{if(mi.has(i.pointerId)&&(mi.set(i.pointerId,{x:i.clientX,y:i.clientY}),$e!=="intro")){if(mi.size===2){let e=[...mi.values()],t=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y);oo>0&&(pt.dist=Math.max(8,Math.min(28,pt.dist-(t-oo)*.035))),oo=t;return}if(i.pointerId===lo){let e=i.clientX-_l.x,t=i.clientY-_l.y;_l={x:i.clientX,y:i.clientY},pt.yaw-=e*.0068,pt.pitch=Math.max(.1,Math.min(1.12,pt.pitch+t*.0055))}}});var Ld=i=>{mi.delete(i.pointerId),i.pointerId===lo&&(lo=null,pt.dragging=!1),mi.size<2&&(oo=0)};Rs.addEventListener("pointerup",Ld);Rs.addEventListener("pointercancel",Ld);Rs.addEventListener("wheel",i=>{pt.dist=Math.max(8,Math.min(28,pt.dist+i.deltaY*.009))},{passive:!0});var ih=42,hh=22,Ed=170,de={pointerId:null,btn:null,originGhost:null,type:null,liveSkillReaim:!1,startX:0,startY:0,downAt:0,manualMode:!1,inCancelZone:!1,dir:new _(0,0,-1),holdTimer:null},cy=new _(0,0,-1);function hy(i,e,t=!0){let n=Math.sin(pt.yaw),s=Math.cos(pt.yaw),r=-n*-e+s*i,o=-s*-e+-n*i,a=Math.hypot(r,o),c=a<.001?-n:r/a,l=a<.001?-s:o/a;if(!t)return new _(c,0,l);let h=U.rig.root.position.y+1.25,f=Q.rig.root.position.y+1.25,d=Q.rig.root.position.x-U.rig.root.position.x,u=Q.rig.root.position.z-U.rig.root.position.z,m=Math.hypot(d,u),x=0;if(m>.2){let g=d/m*c+u/m*l;if(g>.72){let p=Math.min(1,(g-.72)/.2);x=Math.max(-.92,Math.min(.92,(f-h)/Math.max(2,m)))*p}}return new _(c,x,l).normalize()}function Sl(){let i=U.rig.root.position.clone().add(new _(0,1.25,0)),e=Q.rig.root.position.clone().add(new _(0,1.25,0)),t=new _().subVectors(e,i);return t.lengthSq()>.04?t.normalize():new _(-Math.sin(pt.yaw),0,-Math.cos(pt.yaw))}function Qi(){let i=U.rig.root.position.clone().add(new _(0,1.25,0)),e=Q.rig.root.position.clone().add(new _(0,1.25,0)),t=new _().subVectors(e,i),n=Math.hypot(t.x,t.z)||.01,s=Math.atan2(t.x,t.z),r=(Math.random()-.5)*.36,o=Math.max(-.78,Math.min(.78,Math.atan2(t.y,n))),a=Math.cos(o);return new _(Math.sin(s+r)*a,Math.sin(o),Math.cos(s+r)*a).normalize()}function uy(i){de.originGhost&&(de.originGhost.remove(),de.originGhost=null);let e=i.parentElement;if(!e)return;let t=document.createElement("div");t.className="btn-origin-ghost",t.style.width=`${i.offsetWidth}px`,t.style.height=`${i.offsetHeight}px`,t.style.left=`${i.offsetLeft}px`,t.style.top=`${i.offsetTop}px`,e.insertBefore(t,i),de.originGhost=t}function Hd(){if(H.aimHint){if(!de.manualMode){H.aimHint.classList.remove("visible","canceling");return}if(de.inCancelZone){H.aimHint.textContent="RELEASE AT ORIGIN TO CANCEL",H.aimHint.classList.add("visible","canceling");return}H.aimHint.classList.remove("canceling"),de.liveSkillReaim?H.aimHint.textContent="DRAG TO STEER SKILL \xB7 RETURN TO ORIGIN TO CANCEL":de.type==="skill"?H.aimHint.textContent="DRAG TO AIM SKILL \xB7 RETURN TO ORIGIN TO CANCEL":de.type==="basic"?H.aimHint.textContent="DRAG TO AIM ATTACK \xB7 RETURN TO ORIGIN TO CANCEL":de.type==="dodge"?H.aimHint.textContent="DRAG TO AIM DASH \xB7 RETURN TO ORIGIN TO CANCEL":H.aimHint.textContent="DRAG OUT TO FLY \xB7 RETURN TO ORIGIN TO CANCEL",H.aimHint.classList.add("visible")}}function sh(i=0){!de.pointerId||!de.btn||(de.manualMode=!0,de.inCancelZone=i<=hh,de.btn.classList.add("is-dragging"),de.btn.classList.toggle("is-canceling",de.inCancelZone),de.originGhost||uy(de.btn),de.originGhost?.classList.toggle("canceling",de.inCancelZone),de.liveSkillReaim&&!de.inCancelZone&&U.anim.updateLiveSkillAim(de.dir,!0),Hd())}function In(){de.holdTimer&&(clearTimeout(de.holdTimer),de.holdTimer=null),de.btn&&(de.btn.style.transform="",de.btn.classList.remove("is-dragging","is-canceling")),de.originGhost&&(de.originGhost.remove(),de.originGhost=null),de.liveSkillReaim&&U.anim.setHoldingLiveSkillAim(!1),de.pointerId=null,de.btn=null,de.type=null,de.liveSkillReaim=!1,de.manualMode=!1,de.inCancelZone=!1,sn.grp.visible=!1,H.aimHint?.classList.remove("visible","canceling")}var ws=new Set,fh=0;function nr(i=null,e=null,t=!1,n=!1){if(!n&&U.dodgeCd>0)return mt(`DASH COOLDOWN (${U.dodgeCd.toFixed(1)}s)`,"#8ea9c4",.65),!1;let s=i||Pn()||Sl(),r=e||Qi(),o=U.anim.triggerDashAttack(s,r,t);return o&&(n||(U.dodgeCd=gi),fh=performance.now(),mt("DASH + ATTACK \xB7 BLITZ STRIKE!","#ffaa22",.95),pi("dash_attack",{dd:[s.x,s.y,s.z],ad:[r.x,r.y,r.z],m:t})),o}function sr(i=null,e=!1){if(!e&&U.dodgeCd>0)return mt(`DASH COOLDOWN (${U.dodgeCd.toFixed(1)}s)`,"#8ea9c4",.65),!1;if(!U.anim.isFlyingMode&&!U.anim.canStartFly())return mt("FLIGHT FUEL EMPTY \xB7 RECHARGING","#ffbb22",.9),!1;let t=i||Pn()||Sl(),n=U.anim.triggerDashFly(t);return n&&(e||(U.dodgeCd=gi),fh=performance.now(),mt("DASH + FLY \xB7 AERO BOOST!","#38e8ff",.95),pi("dash_fly",{dd:[t.x,t.y,t.z]})),n}function Bd(){if(U.anim.state==="dodge"){sr(U.anim.dodgeVec.clone(),!0);return}let i=!U.anim.isFlyingMode;if(i&&!U.anim.canStartFly()){mt("FLIGHT FUEL EMPTY \xB7 RECHARGING","#ffbb22",.9);return}U.anim.setLocomotion(i?"fly":"idle"),pi("fly",{on:i}),mt(i?`FLIGHT ACTIVE (${U.anim.flyFuel.toFixed(1)}s FUEL)`:"DESCENDING","#00e5ff",.9)}function Nd(i=null){if(U.anim.state==="basic"){nr(i||Pn(),U.anim.aimDir?U.anim.aimDir.clone():Qi(),!1,!1);return}if(U.anim.isFlyingMode&&U.anim.state==="fly"){sr(i||Pn(),!1);return}if(U.dodgeCd>0){mt(`DASH COOLDOWN (${U.dodgeCd.toFixed(1)}s)`,"#8ea9c4",.65);return}if(U.anim.state==="chained"||U.anim.state==="skill"||U.anim.state==="dodge"||U.anim.state==="dash_attack"||U.anim.state==="dash_fly")return;let e=i||Pn();U.dodgeCd=gi,U.anim.triggerDodge(e),pi("dodge",{d:e?[e.x,e.y,e.z]:null})}function bl(i,e){i.addEventListener("pointerdown",n=>{if(n.stopPropagation(),nt.unlock(),!(!Ln()||U.hp<=0)){if(ws.add(e),e==="basic"&&ws.has("dodge")||e==="dodge"&&ws.has("basic")){let s=de.manualMode&&!de.inCancelZone?de.dir.clone():null,r=!!s;In(),nr(s||Pn(),s||Qi(),r,U.anim.state==="dodge");return}if(e==="fly"&&ws.has("dodge")||e==="dodge"&&ws.has("fly")){let s=de.manualMode&&!de.inCancelZone?de.dir.clone():null;In(),sr(s||Pn(),U.anim.state==="dodge");return}if(e==="basic"&&U.anim.state==="dodge"){In(),nr(U.anim.dodgeVec.clone(),Qi(),!1,!0);return}if(e==="fly"&&U.anim.state==="dodge"){In(),sr(U.anim.dodgeVec.clone(),!0);return}if(e==="skill"&&U.anim.canReaimSkill()){In(),de.pointerId=n.pointerId,de.btn=i,de.type="skill",de.liveSkillReaim=!0,de.startX=n.clientX,de.startY=n.clientY,de.downAt=performance.now(),de.dir.copy(U.anim.aimDir?U.anim.aimDir:Sl()),i.setPointerCapture?.(n.pointerId),sh(0);return}if(e==="skill"&&U.skillHits<8){mt(`NEED ${8-U.skillHits} MORE HITS FOR SKILL (${U.skillHits}/${8})`,"#8ea9c4",1);return}if(!(e==="skill"&&!U.anim.canMove())){if(e==="dodge"&&U.dodgeCd>0){mt(`DASH COOLDOWN (${U.dodgeCd.toFixed(1)}s)`,"#8ea9c4",.65);return}In(),de.pointerId=n.pointerId,de.btn=i,de.type=e,de.liveSkillReaim=!1,de.startX=n.clientX,de.startY=n.clientY,de.downAt=performance.now(),de.manualMode=!1,de.inCancelZone=!1,de.dir.copy(Sl()),i.setPointerCapture?.(n.pointerId),de.holdTimer=setTimeout(()=>{sh(0)},Ed)}}}),i.addEventListener("pointermove",n=>{if(n.pointerId!==de.pointerId||de.btn!==i)return;n.stopPropagation();let s=n.clientX-de.startX,r=n.clientY-de.startY,o=Math.hypot(s,r),a=de.liveSkillReaim?6:12;if(!de.manualMode&&o>=a&&sh(o),de.manualMode){let c=s,l=r;o>ih&&o>.001&&(c=s/o*ih,l=r/o*ih),i.style.transform=`translate(${c.toFixed(1)}px, ${l.toFixed(1)}px) scale(1.06)`,de.inCancelZone=o<=hh,i.classList.toggle("is-canceling",de.inCancelZone),de.originGhost?.classList.toggle("canceling",de.inCancelZone),!de.inCancelZone&&o>4?(de.dir.copy(hy(s,r,de.type!=="dodge")),de.liveSkillReaim&&(U.anim.updateLiveSkillAim(de.dir,!0),pi("skill_reaim",{d:[de.dir.x,de.dir.y,de.dir.z],h:!0}))):de.liveSkillReaim&&U.anim.setHoldingLiveSkillAim(!1),Hd()}});let t=n=>{if(ws.delete(e),n.pointerId!==de.pointerId||de.btn!==i)return;n.stopPropagation();let s=de.liveSkillReaim,r=de.manualMode||performance.now()-de.downAt>=Ed,o=n.clientX-de.startX,a=n.clientY-de.startY,c=Math.hypot(o,a),l=r&&(de.inCancelZone||c<=hh),h=de.type,f=de.dir.clone();if(s){l?U.anim.setHoldingLiveSkillAim(!1):(U.anim.updateLiveSkillAim(f,!1),pi("skill_reaim",{d:[f.x,f.y,f.z],h:!1})),In();return}if(In(),!(!Ln()||U.hp<=0)&&!(performance.now()-fh<180)){if(l){mt("ACTION CANCELED","#ff6b7a",.65);return}if(h==="basic"){let d=r?f:Qi();U.anim.state==="dodge"?nr(U.anim.dodgeVec.clone(),d,r,!0):(U.anim.triggerBasicAttack(d,r),pi("basic",{d:[d.x,d.y,d.z],m:r}))}else if(h==="skill"){if(U.skillHits<8||!U.anim.canMove())return;U.skillHits=0;let d=vt(U.rig.getAceId()),u=r?f:null;U.anim.triggerSkill(u,r),pi("skill",{d:u?[u.x,u.y,u.z]:null,m:r}),mt(d.skillName.toUpperCase(),d.id==="zero"?"#ff1a35":d.primary,1.7)}else h==="dodge"?Nd(r?f.clone().setY(0).normalize():Pn()):h==="fly"&&Bd()}};i.addEventListener("pointerup",t),i.addEventListener("pointercancel",()=>{ws.delete(e),In()})}bl(H.btnAttack,"basic");bl(H.btnSkill,"skill");bl(H.btnDodge,"dodge");bl(H.btnFly,"fly");function dy(){if(de.liveSkillReaim&&!U.anim.canReaimSkill()){In();return}if(!de.manualMode||de.inCancelZone||de.type==="fly"||!Ln()){sn.grp.visible=!1;return}let i=vt(U.rig.getAceId()),e=de.type==="dodge",t=de.type==="skill",n=e?null:jr(i.id,t?"skill":"basic"),s=e?8.8*(i.speedMult||1):n.range,r=!e&&!t&&!!n?.multiZone;if(sn.rebuildZones(i.id,de.type),sn.zoneGroup.visible=r,sn.singleCone.visible=!r,r){let c=i.id==="zero"?"#ff3b5c":i.primary,l=i.id==="zero"?"#ffffff":i.secondary||"#fff4cc";sn.lineMat.color.set("#fff9e6"),sn.centerFillMat.color.set(c),sn.centerEdgeMat.color.set("#fff6d6"),sn.sideFillMat.color.set(c),sn.sideEdgeMat.color.set(l)}else{let c=t?"#00e5ff":e?"#2eff9b":"#ff881a";sn.lineMat.color.set(c),sn.singleConeMat.color.set(c),sn.singleCone.scale.set(s*.24,s*.24,s)}let o=U.rig.root.position,a=de.dir.clone().normalize();sn.grp.visible=!0,sn.grp.position.set(o.x,o.y+(e?.25:1.25),o.z),sn.grp.quaternion.setFromUnitVectors(cy,a),sn.strip.scale.set(1,1,s),sn.strip.position.z=-s*.5,sn.arrowHead.position.z=-s-.32}function Pn(){let i=Yt.joyX,e=Yt.joyY;(Yt.keys.has("KeyA")||Yt.keys.has("ArrowLeft"))&&(i-=1),(Yt.keys.has("KeyD")||Yt.keys.has("ArrowRight"))&&(i+=1),(Yt.keys.has("KeyW")||Yt.keys.has("ArrowUp"))&&(e-=1),(Yt.keys.has("KeyS")||Yt.keys.has("ArrowDown"))&&(e+=1);let t=Math.hypot(i,e);if(t<.08)return null;t>1&&(i/=t,e/=t);let n=Math.sin(pt.yaw),s=Math.cos(pt.yaw),r=-n*-e+s*i,o=-s*-e+-n*i;return new _(r,0,o)}function fy(i){if(!Ln()||U.hp<=0)return;let e=Pn();if(!U.anim.canMove())return;let t=vt(U.rig.getAceId());if(e){let n=Sd*(t.speedMult||1);U.anim.setHomePos(U.anim.homePos.x+e.x*n*i,U.anim.homePos.z+e.z*n*i),U.anim.setFreeMoveYaw(Math.atan2(-e.x,-e.z)),!U.anim.isFlyingMode&&U.anim.state!=="move"&&U.anim.setLocomotion("move")}else U.anim.setFreeMoveYaw(null),!U.anim.isFlyingMode&&U.anim.state==="move"&&U.anim.setLocomotion("idle")}function py(){if(U.hp<=0||Q.hp<=0||Math.abs(U.rig.root.position.y-Q.rig.root.position.y)>2.2)return;let i=U.anim.homePos.x-Q.anim.homePos.x,e=U.anim.homePos.z-Q.anim.homePos.z,t=Math.hypot(i,e),n=1.65;if(t>.001&&t<n){let s=(n-t)*.5,r=i/t,o=e/t;U.anim.setHomePos(U.anim.homePos.x+r*s,U.anim.homePos.z+o*s),Q.anim.setHomePos(Q.anim.homePos.x-r*s,Q.anim.homePos.z-o*s)}}function Rl(){H.slotBtns.forEach((e,t)=>{let n=vt(Jt[t]);e.classList.toggle("active",t===yi),e.style.setProperty("--c",n.id==="zero"?"#f3f6fb":n.primary),e.querySelector(".slot-ace").textContent=n.name});let i=vt(Jt[yi]);H.menuAceName&&(H.menuAceName.textContent=`${i.name} \xB7 ${i.maxLp} LP`,H.menuAceName.style.color=i.id==="zero"?"#f3f6fb":i.primary),H.menuAceRole&&(H.menuAceRole.textContent=`${i.attr} \xB7 ${i.passiveDesc}`),H.menuAcePassive&&(H.menuAcePassive.textContent=i.skillName),H.menuAceBtns.forEach(e=>{e.classList.toggle("active",e.dataset.ace===i.id)})}function my(){return[...Jr].sort(()=>Math.random()-.5).slice(0,3)}function rr(i,e,t,n){let r=vt(e).maxLp||3e3;i.hp=r,i.maxHp=r,i.skillHits=0,i.dodgeCd=0,i.kagariTime=0,i.shizukuShieldCd=0,i.kainaHealPulseCd=0,i.damageDealt=0,i.anim.isFlyingMode=!1,i.anim.flyFuel=i.anim.maxFlyFuel,i.anim.curAltitude=0,i.anim.gradualDropActive=!1,i.anim.isDead=!1,i.anim.aimDir=null,i.anim.resetComboCycle(),i.anim.setHomePos(t,n),i.rig.root.position.set(t,0,n),i.anim.triggerTransform(e)}function ph(i){As=i,In(),Tl();let e=Jt[i],t=ml[i],n=Kt()&&He.isGuest(),s=n?-16:16,r=n?16:-16;rr(U,e,0,s),rr(Q,t,0,r),Ft.hasData=!1,Ft.x=0,Ft.y=0,Ft.z=r,Ft.yaw=n?0:Math.PI,Ft.isFlying=!1,Ft.loco="idle",Di=0,ah=6,$e="intro",pt.yaw=n?Math.PI:0,pt.pitch=.38,pt.dist=15.4;let o=vt(e),a=vt(t);H.introRoundTag&&(H.introRoundTag.textContent=`${Kt()?"ONLINE 1v1 \xB7 ":"BO3 \xB7 "}ROUND ${i+1} OF 3 (SCORE ${cn}\u2013${Tn})`),H.introPName.textContent=o.name,H.introPName.style.color=o.id==="zero"?"#f3f6fb":o.primary,H.introPSub.textContent=`${o.fullName} \xB7 ${o.maxLp} LP`,H.introRName.textContent=a.name,H.introRName.style.color=a.id==="zero"?"#f3f6fb":a.primary,H.introRSub.textContent=`${a.fullName} \xB7 ${a.maxLp} LP \xB7 ${Kt()?"ONLINE FRIEND":ao[ir].label}`,H.introCount.textContent="5",H.introProgress.style.width="100%",H.menuOverlay.classList.add("hidden"),H.mpLobbyOverlay?.classList.add("hidden"),H.resultOverlay.classList.add("hidden"),H.duelHud.classList.add("hidden"),H.testToolbar?.classList.add("hidden"),H.startBanner.classList.add("hidden"),H.introOverlay.classList.remove("hidden")}function Al(i=!1,e=null,t=null){dn.active=!!i,cn=0,Tn=0,wl=0,Cs=0,dn.active&&He?He.isHost()?(Array.isArray(e)&&e.length===3&&(Jt=[...e]),ml=Array.isArray(t)&&t.length===3?[...t]:[...He.peerLineup]):(Array.isArray(t)&&t.length===3&&(Jt=[...t]),ml=Array.isArray(e)&&e.length===3?[...e]:[...He.peerLineup]):ml=my(),Li(),ph(0)}function mh(i=!1){$e!=="fight"&&(Kt()&&He.isHost()&&!i&&es("auth_start_fight",{}),$e="fight",H.introOverlay.classList.add("hidden"),H.testToolbar?.classList.add("hidden"),H.duelHud.classList.remove("hidden"),H.startBanner.classList.remove("hidden"),H.startBanner.classList.remove("slam"),H.startBanner.offsetWidth,H.startBanner.classList.add("slam"),gl=1.15,nt.playCountdownTick(!0),Lt.triggerShake(.24,.2),Li(),si())}function gh(){let i=U.rig.getAceId();H.testAceBtns.forEach(e=>e.classList.toggle("active",e.dataset.ace===i)),H.btnTestAi&&(H.btnTestAi.classList.toggle("active",ji),H.btnTestAi.textContent=ji?"RIVAL: AI ON":"RIVAL: DUMMY")}function gy(){In(),dn.active=!1,Tl(),$e="test",ji=!1,so=0,ro=0,Cs=0;let i=Jt[yi]||"kagari";rr(U,i,0,12.5),U.skillHits=8,rr(Q,Jr[xl],0,-2),pt.yaw=0,pt.pitch=.38,pt.dist=15.4,H.menuOverlay.classList.add("hidden"),H.introOverlay.classList.add("hidden"),H.resultOverlay.classList.add("hidden"),H.startBanner.classList.add("hidden"),H.duelHud.classList.remove("hidden"),H.testToolbar?.classList.remove("hidden"),Li(),gh(),si(),mt("FREE-MOVE TESTING SECTION \xB7 MOVE, FLY, DASH & TEST SKILLS","#38e8ff",2.4)}function Cl(){In(),dn.active=!1,$e="menu",H.introOverlay.classList.add("hidden"),H.duelHud.classList.add("hidden"),H.testToolbar?.classList.add("hidden"),H.resultOverlay.classList.add("hidden"),H.startBanner.classList.add("hidden"),H.menuOverlay.classList.remove("hidden"),rr(U,Jt[yi],0,4.5),rr(Q,"zero",0,-6.5),Rl(),Li()}function Fd(){In(),$e="gameover",H.duelHud.classList.add("hidden"),H.testToolbar?.classList.add("hidden"),H.resultOverlay.classList.remove("hidden");let i=cn>=2,e=Kt();H.resultTitle.textContent=i?e?"ONLINE BO3 VICTORY!":"BO3 VICTORY!":e?"ONLINE BO3 DEFEAT":"BO3 DEFEAT",H.resultTitle.style.color=i?"#ffbe0b":"#ff3348",H.resultSub.textContent=e?i?`You defeated your friend in Room ${He.code}!`:`Your friend took the Best-of-3 Duel in Room ${He.code}`:i?`You won the Best-of-3 Duel (${ao[ir].label})`:`Rival AI took the Best-of-3 Duel (${ao[ir].label})`,H.resultScore.textContent=`${cn} \u2013 ${Tn}`,H.resultDmg.textContent=`${Math.round(wl)} LP`;let t=Math.floor(Cs/60),n=Math.floor(Cs%60);H.resultTime.textContent=`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}`,H.btnRematch&&(e&&He.isGuest()?(H.btnRematch.disabled=!0,H.btnRematch.textContent="WAITING FOR HOST\u2026"):(H.btnRematch.disabled=!1,H.btnRematch.textContent="REMATCH"))}H.slotBtns.forEach((i,e)=>{i.addEventListener("click",()=>{nt.unlock(),yi=e,U.anim.triggerTransform(Jt[yi]),Rl()})});H.menuAceBtns.forEach(i=>{i.addEventListener("click",()=>{nt.unlock();let e=i.dataset.ace;Jt[yi]=e,U.anim.triggerTransform(e),yi=(yi+1)%3,Rl(),He?.updateLineup(Jt),qn()})});H.menuDiffBtns.forEach(i=>{i.addEventListener("click",()=>{nt.unlock(),ir=i.dataset.diff,H.menuDiffBtns.forEach(e=>e.classList.toggle("active",e.dataset.diff===ir))})});H.btnStartMatch.addEventListener("click",()=>{if(nt.unlock(),He&&He.isOnline()){He.isHost()?He.startMatch(Jt):(yh(),mt("WAITING FOR HOST TO START!","#ffbe0b",1.4));return}Al(!1)});H.btnTestingSection?.addEventListener("click",()=>{nt.unlock(),gy()});H.testAceBtns.forEach(i=>{i.addEventListener("click",e=>{if(e.stopPropagation(),nt.unlock(),$e!=="test")return;let t=i.dataset.ace,n=vt(t);U.maxHp=n.maxLp||3e3,U.hp=U.maxHp,U.shizukuShieldCd=0,U.kagariTime=0,U.skillHits=8,U.anim.flyFuel=U.anim.maxFlyFuel,U.anim.triggerTransform(t),gh(),si(),mt(`TESTING \xB7 ${n.name} (${U.maxHp} LP)`,t==="zero"?"#ffffff":n.primary,1.3)})});H.btnTestSkill?.addEventListener("click",i=>{i.stopPropagation(),nt.unlock(),$e==="test"&&(U.skillHits=8,si(),mt("SKILL FILLED (8/8 READY!)","#00e5ff",1.1))});H.btnTestHit?.addEventListener("click",i=>{if(i.stopPropagation(),nt.unlock(),$e!=="test")return;let e=U.rig.root.position.clone().add(new _(0,1.4,0));vl(null,U,{lpDamage:750,pos:e,heavy:!1,isSkill:!1}),si()});H.btnTestAi?.addEventListener("click",i=>{i.stopPropagation(),nt.unlock(),$e==="test"&&(ji=!ji,!ji&&Q.anim.canMove()&&Q.anim.setLocomotion("idle"),gh(),mt(ji?"RIVAL AI ACTIVE":"RIVAL DUMMY (STATIONARY)","#ffbe0b",1.2))});H.btnTestSwapRival?.addEventListener("click",i=>{if(i.stopPropagation(),nt.unlock(),$e!=="test")return;xl=(xl+1)%Jr.length;let e=Jr[xl],t=vt(e);Q.maxHp=t.maxLp||3e3,Q.hp=Q.maxHp,Q.shizukuShieldCd=0,Q.anim.triggerTransform(e),si(),mt(`DUMMY \xB7 ${t.name} (${Q.maxHp} LP)`,"#ffbe0b",1.2)});H.btnTestReset?.addEventListener("click",i=>{i.stopPropagation(),nt.unlock(),$e==="test"&&(Tl(),U.hp=U.maxHp,U.shizukuShieldCd=0,U.dodgeCd=0,U.clashImmuneTimer=0,U.skillHits=8,U.anim.flyFuel=U.anim.maxFlyFuel,U.anim.isDead&&U.anim.triggerRevive(),Q.hp=Q.maxHp,Q.shizukuShieldCd=0,Q.dodgeCd=0,Q.clashImmuneTimer=0,Q.anim.flyFuel=Q.anim.maxFlyFuel,Q.anim.isDead&&Q.anim.triggerRevive(),si(),mt("ARENA, HP & OBSTACLES RESET","#2eff9b",1.2))});H.btnTestExit?.addEventListener("click",i=>{i.stopPropagation(),nt.unlock(),Cl()});H.btnSkipIntro.addEventListener("click",()=>{if(nt.unlock(),Kt()&&He.isGuest()){mt("WAITING FOR HOST\u2026","#ffbe0b",.9);return}mh()});H.btnRematch.addEventListener("click",()=>{if(nt.unlock(),dn.active&&He&&He.isOnline()){He.isHost()&&He.startMatch(Jt);return}Al(!1)});H.btnChangeAce.addEventListener("click",()=>{nt.unlock(),Cl()});H.btnMenu.addEventListener("click",()=>{nt.unlock(),Cl()});H.btnLockCam.addEventListener("click",()=>{io=!io,H.btnLockCam.classList.toggle("active",io),H.btnLockCam.textContent=io?"LOCK ON":"FREE CAM"});function yy(){H.heroGuideOverlay?.classList.remove("hidden")}function Il(){H.heroGuideOverlay?.classList.add("hidden")}H.btnHeroGuide?.addEventListener("click",i=>{i.stopPropagation(),nt.unlock(),yy()});H.btnCloseHeroGuide?.addEventListener("click",i=>{i.stopPropagation(),Il()});H.heroGuideOverlay?.addEventListener("click",i=>{i.target===H.heroGuideOverlay&&Il()});H.guideSelectBtns?.forEach(i=>{i.addEventListener("click",e=>{e.stopPropagation(),nt.unlock();let t=i.dataset.guideAce;t&&ul[t]&&(Jt[yi]=t,U.anim.triggerTransform(t),Rl(),He?.updateLineup(Jt),qn()),Il()})});function yh(){H.mpLobbyOverlay?.classList.remove("hidden"),qn()}function ho(){H.mpLobbyOverlay?.classList.add("hidden")}function fi(i){H.mpLobbyError&&(i?(H.mpLobbyError.textContent=i,H.mpLobbyError.classList.remove("hidden")):(H.mpLobbyError.textContent="",H.mpLobbyError.classList.add("hidden")))}function vd(i){return(i||[]).map(e=>vt(e).name).join(" \xB7 ")}function Li(i=null,e=""){let t=i||(He?He.status:"idle"),n=t==="connected"?"dot-ok":t==="waiting"||t==="connecting"||t==="reconnecting"?"dot-wait":t==="disconnected"?"dot-err":"dot-solo",s=e||(t==="connected"?`Connected! Room ${He?.code||""}`:t==="waiting"?`Waiting for friend\u2026 (${He?.code||""})`:t==="reconnecting"?`Reconnecting\u2026 (${He?.code||""})`:t==="connecting"?"Connecting\u2026":t==="disconnected"?"Disconnected":"Solo vs. AI");if(H.mpStatusDot&&(H.mpStatusDot.className=`mp-dot ${n}`),H.mpStatusText&&(H.mpStatusText.textContent=s),H.menuMpStatusDot&&(H.menuMpStatusDot.className=`mp-dot ${n}`),H.menuMpStatusText&&(H.menuMpStatusText.textContent=t==="connected"?`ONLINE \xB7 ${He.code}`:t==="waiting"?`WAIT \xB7 ${He.code}`:t==="reconnecting"?"RECONNECT\u2026":"ONLINE 1v1"),H.btnStartMatch&&(H.btnStartMatch.textContent=He&&He.isOnline()?He.isHost()?"PLAY 1v1":"WAITING":"PLAY"),H.hudMpPill){let r=($e==="fight"||$e==="intro"||$e==="roundend")&&dn.active;H.hudMpPill.classList.toggle("hidden",!r),H.hudMpDot&&(H.hudMpDot.className=`mp-dot ${n}`),H.hudMpText&&(H.hudMpText.textContent=t==="connected"?`1v1 \xB7 ${He?.code||""}`:t==="reconnecting"?"RECONNECTING\u2026":t==="disconnected"?"DISCONNECTED":"ONLINE")}}function qn(){if(!He)return;let i=!!He.code,e=He.isHost();H.mpYourLineup&&(H.mpYourLineup.textContent=vd(Jt)),H.mpPeerLineup&&(H.mpPeerLineup.textContent=He.peerConnected?vd(He.peerLineup):"Waiting for friend\u2026"),H.mpRoomPanel?.classList.toggle("hidden",!i),H.mpJoinSection?.classList.toggle("hidden",i),H.btnMpCreate?.classList.toggle("hidden",i),i&&(H.mpRoomCode&&(H.mpRoomCode.textContent=He.code),H.mpRoleNote&&(H.mpRoleNote.textContent=e?He.peerConnected?"Friend Connected! Both BO3 lineups synced \u2014 tap Start Online BO3!":"Share the Room Code or Invite Link with your friend\u2026":"Connected to Host! You can close this popup to edit your 3-Hero BO3 lineup while waiting."),H.btnMpStartMatch&&(H.btnMpStartMatch.classList.toggle("hidden",!e),H.btnMpStartMatch.disabled=!He.peerConnected,H.btnMpStartMatch.textContent=He.peerConnected?"START ONLINE BO3":"WAITING FOR FRIEND\u2026"))}function uh(){if(!Kt()||$e!=="fight")return;let i=U.anim.homePos,e=U.rig.root.rotation.y,t={t:"p_state",x:+i.x.toFixed(2),y:+U.rig.root.position.y.toFixed(2),z:+i.z.toFixed(2),w:+e.toFixed(3),fl:U.anim.isFlyingMode?1:0,ff:+U.anim.flyFuel.toFixed(2),st:U.anim.state,kt:+U.kagariTime.toFixed(1),sc:+U.shizukuShieldCd.toFixed(1)};if(He.isHost()){let n=0;Dn.forEach((s,r)=>{s.destroyed&&(n|=1<<r)}),t.hhp=Math.round(U.hp),t.ghp=Math.round(Q.hp),t.hsh=U.skillHits,t.gsh=Q.skillHits,t.hw=cn,t.gw=Tn,t.om=n}He.sendRelay(t)}function xy(i){if(!Ft.hasData||Q.hp<=0)return;let e=1-Math.exp(-18*Math.max(0,i)),t=Q.anim.homePos.x+(Ft.x-Q.anim.homePos.x)*e,n=Q.anim.homePos.z+(Ft.z-Q.anim.homePos.z)*e;Q.anim.setHomePos(t,n),Q.anim.isFlyingMode!==Ft.isFlying&&(Q.anim.isFlyingMode=Ft.isFlying),Q.anim.flyFuel=Ft.flyFuel,Q.anim.canMove()&&(Q.anim.curAltitude+=(Ft.y-Q.anim.curAltitude)*e,Ft.isFlying?Q.anim.state!=="fly"&&Q.anim.setLocomotion("fly"):Ft.loco==="move"?(Q.anim.state!=="move"&&Q.anim.setLocomotion("move"),Q.anim.setFreeMoveYaw(Ft.yaw)):((Q.anim.state==="move"||Q.anim.state==="fly")&&Q.anim.setLocomotion("idle"),Q.anim.setFreeMoveYaw(null)))}function _y(i){let e=i.target==="guest",t=e?U:Q,n=e?Q:U;if(!t)return;t.hp=Math.max(0,i.newHp),n&&(n.damageDealt+=i.finalDmg,n.side==="player"&&(wl+=i.finalDmg),n.skillHits=i.atkSkillHits,n.side==="player"&&!i.isSkill&&n.skillHits===8&&(mt("SKILL READY! (8/8 HITS \u2014 PRESS THEN HOLD TO AIM)","#00e5ff",1.8),nt.playCountdownTick(!0)));let s=new _(i.pos[0],i.pos[1],i.pos[2]);nt.playImpact(!!i.heavy),i.kagariChargeDR&&Lt.spawnRing({pos:t.rig.root.position.clone().add(new _(0,1.25,0)),color:"#ffbb24",startR:.6,endR:2.4,life:.32,vertical:!0}),i.shieldTriggered&&(t.shizukuShieldCd=30,t.rig.shizukuBlueCircle.visible=!1,Lt.spawnShizukuDeflect({pos:t.rig.root.position.clone().add(new _(0,1.25,0))}));let r=i.kagariChargeDR?"#ffaa22":i.shieldTriggered?"#38d9ff":t.side==="rival"?i.heavy?"#ffbe0b":"#ffffff":"#ff4d5e",o=i.kagariChargeDR?`-${i.finalDmg} (-80%)`:i.shieldTriggered?`-${i.finalDmg} (-30%)`:i.heavy?`-${i.finalDmg}!`:`-${i.finalDmg}`;if(xn(s,o,r,i.heavy||i.shieldTriggered||i.kagariChargeDR),t.hp<=0){t.anim.triggerDeath(),cn=i.guestWins,Tn=i.hostWins,Ji=e?"rival":"player",$e="roundend",El=2.65;let c=cn>=2||Tn>=2?cn>=2?"ONLINE MATCH VICTORY!":"ONLINE MATCH DEFEAT":Ji==="player"?`ROUND ${As+1} WON!`:`ROUND ${As+1} LOST`;mt(c,Ji==="player"?"#ffbe0b":"#ff3348",2.5)}else i.isSkill&&!i.kagariChargeDR&&(i.chainRootDur?(t.anim.triggerChainRoot(i.chainRootDur),xn(t.rig.root.position.clone().add(new _(0,2.2,0)),`CHAINED ${i.chainRootDur.toFixed(1)}s!`,"#ffbb22",!0)):i.pushbackDir?(t.anim.triggerPushback(new _(i.pushbackDir[0],i.pushbackDir[1],i.pushbackDir[2]),i.pushbackDist||6.8),xn(t.rig.root.position.clone().add(new _(0,2.2,0)),"PUSHBACK!","#ff6218",!0)):t.anim.triggerHitReact(!0));si()}function Ey(i){if(!(!i||typeof i.t!="string")){if(i.t==="p_state"){Ft.hasData=!0,Ft.x=i.x,Ft.y=i.y,Ft.z=i.z,Ft.yaw=i.w,Ft.isFlying=!!i.fl,Ft.flyFuel=i.ff??5,Ft.loco=i.st==="move"?"move":i.st==="fly"?"fly":"idle",typeof i.kt=="number"&&(Q.kagariTime=i.kt),typeof i.sc=="number"&&(Q.shizukuShieldCd=i.sc),He.isGuest()&&typeof i.ghp=="number"&&(U.hp=i.ghp,Q.hp=i.hhp,U.skillHits=i.gsh??U.skillHits,Q.skillHits=i.hsh??Q.skillHits,cn=i.gw??cn,Tn=i.hw??Tn,typeof i.om=="number"&&Dn.forEach((e,t)=>{!!(i.om&1<<t)&&!e.destroyed&&(e.destroyed=!0,e.hp=0,e.mesh.visible=!1)}));return}if(i.t==="act"){if($e!=="fight"||Q.hp<=0)return;if(i.a==="basic"){let e=i.d?new _(i.d[0],i.d[1],i.d[2]):null;Q.anim.triggerBasicAttack(e,!!i.m)}else if(i.a==="skill"){Q.skillHits=0;let e=i.d?new _(i.d[0],i.d[1],i.d[2]):null;Q.anim.triggerSkill(e,!!i.m);let t=vt(Q.rig.getAceId());mt(`FRIEND \xB7 ${t.skillName.toUpperCase()}`,t.id==="zero"?"#ff1a35":t.primary,1.4)}else if(i.a==="skill_reaim"&&i.d)Q.anim.updateLiveSkillAim(new _(i.d[0],i.d[1],i.d[2]),!!i.h);else if(i.a==="dodge"){let e=i.d?new _(i.d[0],i.d[1],i.d[2]):null;Q.dodgeCd=gi,Q.anim.triggerDodge(e)}else if(i.a==="dash_attack"){let e=i.dd?new _(i.dd[0],i.dd[1],i.dd[2]):null,t=i.ad?new _(i.ad[0],i.ad[1],i.ad[2]):null;Q.dodgeCd=gi,Q.anim.triggerDashAttack(e,t,!!i.m)}else if(i.a==="dash_fly"){let e=i.dd?new _(i.dd[0],i.dd[1],i.dd[2]):null;Q.dodgeCd=gi,Q.anim.triggerDashFly(e)}else i.a==="fly"&&Q.anim.setLocomotion(i.on?"fly":"idle");return}if(He.isGuest())if(i.t==="auth_dmg")_y(i);else if(i.t==="auth_obs"){let e=Dn[i.idx];e&&(typeof i.hp=="number"&&(e.hp=i.hp+i.dmg),bs(e,i.dmg,!0))}else i.t==="auth_clash"?dh(U,Q,!0):i.t==="auth_start_fight"?mh(!0):i.t==="auth_next_round"?ph(i.roundIdx):i.t==="auth_match_end"&&(cn=i.guestWins,Tn=i.hostWins,Fd())}}He=dd({onStatusChange(i,e){Li(i,e),qn()},onRoomCreated(){fi(""),qn()},onRoomJoined(){fi(""),qn()},onPeerJoined(){fi(""),nt.playCountdownTick(!0),qn()},onPeerReconnecting(){dn.active&&$e!=="menu"&&mt("FRIEND RECONNECTING\u2026","#ffbe0b",1.6),Li()},onPeerReconnected(){dn.active&&$e!=="menu"&&(mt("FRIEND RECONNECTED!","#2eff9b",1.3),He.isHost()&&$e==="fight"&&(es("auth_start_fight",{}),uh())),Li()},onReconnected(){dn.active&&$e!=="menu"&&(mt("RECONNECTED TO MATCH!","#2eff9b",1.3),He.isHost()&&$e==="fight"&&uh()),Li(),qn()},onPeerLineup(){qn()},onMatchStarted(i){nt.unlock(),ho(),Al(!0,i.hostLineup,i.guestLineup)},onPeerLeft(i){qn(),dn.active&&$e!=="menu"?(dn.active=!1,Li("disconnected",i.message||"Friend disconnected"),mt("FRIEND DISCONNECTED \xB7 AI TOOK OVER!","#ffbe0b",2.4),si()):i.role==="host"&&fi("Host closed the room.")},onDisconnected(){qn(),dn.active&&$e!=="menu"&&(dn.active=!1,mt("DISCONNECTED \xB7 RETURNING TO SOLO AI","#ff4460",2.2))},onError(i){fi(i)},onRelay(i){Ey(i)}});H.btnOnlineLobby?.addEventListener("click",i=>{i.stopPropagation(),nt.unlock(),fi(""),yh()});H.btnCloseMpLobby?.addEventListener("click",i=>{i.stopPropagation(),ho()});H.mpLobbyOverlay?.addEventListener("click",i=>{i.target===H.mpLobbyOverlay&&ho()});H.btnMpCreate?.addEventListener("click",()=>{nt.unlock(),fi(""),He.createRoom(Jt)});H.btnMpJoin?.addEventListener("click",()=>{nt.unlock(),fi(""),He.joinRoom(H.inputMpCode?.value||"",Jt)});H.inputMpCode?.addEventListener("keydown",i=>{i.key==="Enter"&&(nt.unlock(),fi(""),He.joinRoom(H.inputMpCode.value,Jt))});H.btnMpCopyInvite?.addEventListener("click",async()=>{if(!He.code)return;let i=`${window.location.origin}/?room=${He.code}`;try{await navigator.clipboard.writeText(i),H.btnMpCopyInvite.textContent="COPIED LINK!",setTimeout(()=>{H.btnMpCopyInvite.textContent="COPY INVITE LINK"},1800)}catch{window.prompt("Copy this invite link:",i)}});H.btnMpStartMatch?.addEventListener("click",()=>{nt.unlock(),He.startMatch(Jt)});H.btnMpLeave?.addEventListener("click",()=>{fi(""),He.leaveRoom(),qn()});H.btnMpPlaySolo?.addEventListener("click",()=>{nt.unlock(),He.code&&He.leaveRoom(),ho(),Al(!1)});var Md=new URLSearchParams(window.location.search).get("room");if(Md){let i=Md.trim().toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,6);H.inputMpCode&&(H.inputMpCode.value=i),i.length>=4&&(yh(),setTimeout(()=>He.joinRoom(i,Jt),350))}window.addEventListener("keydown",i=>{if(document.activeElement&&document.activeElement.tagName==="INPUT")return;if(i.code==="Escape"){if(H.heroGuideOverlay&&!H.heroGuideOverlay.classList.contains("hidden")){Il();return}if(H.mpLobbyOverlay&&!H.mpLobbyOverlay.classList.contains("hidden")){ho();return}}if(Yt.keys.add(i.code),!Ln()||U.hp<=0)return;let e=Yt.keys.has("ShiftLeft")||Yt.keys.has("KeyL"),t=Yt.keys.has("KeyJ")||Yt.keys.has("Space"),n=Yt.keys.has("KeyF");if(i.code==="KeyJ"||i.code==="Space")if(e||U.anim.state==="dodge")nr(U.anim.state==="dodge"?U.anim.dodgeVec.clone():Pn(),Qi(),!1,U.anim.state==="dodge");else{let s=Qi();U.anim.triggerBasicAttack(s,!1),pi("basic",{d:[s.x,s.y,s.z],m:!1})}if(i.code==="KeyK")if(U.skillHits>=8&&U.anim.canMove()){U.skillHits=0;let s=vt(U.rig.getAceId());U.anim.triggerSkill(null,!1),pi("skill",{d:null,m:!1}),mt(s.skillName.toUpperCase(),s.id==="zero"?"#ff1a35":s.primary,1.7)}else mt(`NEED ${8-U.skillHits} MORE HITS (${U.skillHits}/${8})`,"#8ea9c4",.9);i.code==="KeyF"&&(e||U.anim.state==="dodge"?sr(U.anim.state==="dodge"?U.anim.dodgeVec.clone():Pn(),U.anim.state==="dodge"):Bd()),(i.code==="KeyL"||i.code==="ShiftLeft")&&(t?nr(Pn(),Qi(),!1,!1):n?sr(Pn(),!1):Nd(Pn()))});window.addEventListener("keyup",i=>{Yt.keys.delete(i.code)});window.addEventListener("resize",()=>{rn.aspect=window.innerWidth/window.innerHeight,rn.updateProjectionMatrix(),Is.setSize(window.innerWidth,window.innerHeight)});Cl();window.__skyLoader?.setProgress(90,"Compiling 3D shaders\u2026");try{Is.compile(Zn,rn)}catch{}requestAnimationFrame(()=>{window.__skyLoader?.setProgress(97,"Finalizing arena\u2026"),requestAnimationFrame(()=>{window.__skyLoader?.complete()})});var vy=new kr,to=new _,rh=.65;function Ud(){requestAnimationFrame(Ud);let i=Math.min(.05,vy.getDelta());oh.skyRing.rotation.z+=i*.06,oh.skyRing2.rotation.z-=i*.04;for(let t of Dn)if(t.destructible&&!t.destroyed&&t.shakeTimer>0){t.shakeTimer=Math.max(0,t.shakeTimer-i);let n=t.shakeTimer*.6;t.mesh.position.set(t.x+(Math.random()-.5)*n,0,t.z+(Math.random()-.5)*n),t.shakeTimer===0&&t.mesh.position.set(t.x,0,t.z)}yl>0&&(yl-=i,yl<=0&&H.moveBanner.classList.remove("visible")),gl>0&&(gl-=i,gl<=0&&H.startBanner.classList.add("hidden")),U.anim.setTargetPos(Q.rig.root.position),Q.anim.setTargetPos(U.rig.root.position);let e=i*(Lt.hitStopTimer>0?.08:1);if($e==="fight"||$e==="test")Cs+=i,yd(U,i),yd(Q,i),fy(e),Kt()?(xy(i),dn.syncAccum+=i,dn.syncAccum>=pd&&(dn.syncAccum-=pd,uh())):($e==="fight"||ji)&&ly(e),$e==="test"&&(so>0&&(so-=i,so<=0&&(U.hp=U.maxHp,U.anim.triggerRevive())),ro>0&&(ro-=i,ro<=0&&(Q.hp=Q.maxHp,Q.anim.triggerRevive()))),py(),md(U),md(Q),dy();else if($e==="roundend"&&(El-=i,El<=0&&Hi()))if(cn>=2||Tn>=2)es("auth_match_end",{hostWins:cn,guestWins:Tn}),Fd();else{let t=As+1;es("auth_next_round",{roundIdx:t}),ph(t)}if(U.anim.update(e),Q.anim.update(e),oy(),Lt.update(i),Lt.getShakeOffset(to),($e==="fight"||$e==="test"||$e==="roundend")&&si(),$e==="menu")rh+=i*.22,rn.position.set(Math.sin(rh)*7.8,2.65,4.5+Math.cos(rh)*7.8),rn.lookAt(0,1.45,3.8);else if($e==="intro"){Di+=i;let t=Math.max(0,5-Di),n=Math.ceil(t);n<ah&&n>=1&&(ah=n,H.introCount.textContent=String(n),nt.playCountdownTick(!1)),H.introProgress.style.width=`${t/5*100}%`;let s=Kt()&&He.isGuest(),r=s?-16:16,o=-r;if(Di<2){let a=Di/2,c=(s?Math.PI:0)+.55-a*.7;rn.position.set(Math.sin(c)*4.6,2.2+a*.25,r+Math.cos(c)*4.6),rn.lookAt(0,1.4,r)}else if(Di<4){let a=(Di-2)/2,c=(s?0:Math.PI)-.55+a*.7;rn.position.set(Math.sin(c)*4.6,2.2+a*.25,o+Math.cos(c)*4.6),rn.lookAt(0,1.4,o)}else{let a=(Di-4)/1,c=s?-1:1;rn.position.set((18-a*4.5)*c,9.5-a*1.5,(22+a*2.5)*c),rn.lookAt(0,1.5,0)}rn.position.add(to),Di>=5&&Hi()&&mh()}else{let t=U.rig.root.position,n=Q.rig.root.position;if(Ln()&&io&&!pt.dragging&&!de.manualMode){let h=n.x-t.x,f=n.z-t.z,u=Math.atan2(-h,-f)-pt.yaw;for(;u>Math.PI;)u-=Math.PI*2;for(;u<-Math.PI;)u+=Math.PI*2;pt.yaw+=u*Math.min(1,i*2.4)}let s=$e==="roundend"||$e==="gameover"?Ji==="player"?n:t:new _().lerpVectors(t,n,.16),r=new _(s.x,s.y+1.65,s.z);pt.lookAt.lerp(r,Math.min(1,i*9));let o=$e==="roundend"||$e==="gameover"?7.8:pt.dist,a=pt.lookAt.x+Math.sin(pt.yaw)*Math.cos(pt.pitch)*o,c=Math.max(1.5,pt.lookAt.y+Math.sin(pt.pitch)*o),l=pt.lookAt.z+Math.cos(pt.yaw)*Math.cos(pt.pitch)*o;rn.position.set(a+to.x,c+to.y,l+to.z),rn.lookAt(pt.lookAt)}ty(i),Is.render(Zn,rn)}Ud();
/*! Bundled license information:

three/build/three.core.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
