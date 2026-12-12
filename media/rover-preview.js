var za=Object.create;var Pe=Object.defineProperty;var ja=Object.getOwnPropertyDescriptor;var Qa=Object.getOwnPropertyNames;var Za=Object.getPrototypeOf,Ja=Object.prototype.hasOwnProperty;var J_=(_,e,t)=>()=>{if(t)throw t[0];try{return _&&(e=_(_=0)),e}catch(i){throw t=[i],i}};var ae=(_,e)=>()=>{try{return e||_((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},_t=(_,e)=>{for(var t in e)Pe(_,t,{get:e[t],enumerable:!0})},_$=(_,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let a of Qa(e))!Ja.call(_,a)&&a!==t&&Pe(_,a,{get:()=>e[a],enumerable:!(i=ja(e,a))||i.enumerable});return _};var t$=(_,e,t)=>(t=_!=null?za(Za(_)):{},_$(e||!_||!_.__esModule?Pe(t,"default",{value:_,enumerable:!0}):t,_));var we=ae(jt=>{"use strict";Object.defineProperty(jt,"__esModule",{value:!0});jt.loop=jt.conditional=jt.parse=void 0;var e$=function _(e,t){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},a=arguments.length>3&&arguments[3]!==void 0?arguments[3]:i;if(Array.isArray(t))t.forEach(function($){return _(e,$,i,a)});else if(typeof t=="function")t(e,i,a,_);else{var r=Object.keys(t)[0];Array.isArray(t[r])?(a[r]={},_(e,t[r],i,a[r])):a[r]=t[r](e,i,a,_)}return i};jt.parse=e$;var i$=function(e,t){return function(i,a,r,$){t(i,a,r)&&$(i,e,a,r)}};jt.conditional=i$;var a$=function(e,t){return function(i,a,r,$){for(var s=[],n=i.pos;t(i,a,r);){var h={};if($(i,e,a,h),i.pos===n)break;n=i.pos,s.push(h)}return s}};jt.loop=a$});var Oe=ae($t=>{"use strict";Object.defineProperty($t,"__esModule",{value:!0});$t.readBits=$t.readArray=$t.readUnsigned=$t.readString=$t.peekBytes=$t.readBytes=$t.peekByte=$t.readByte=$t.buildStream=void 0;var $$=function(e){return{data:e,pos:0}};$t.buildStream=$$;var Je=function(){return function(e){return e.data[e.pos++]}};$t.readByte=Je;var r$=function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return function(t){return t.data[t.pos+e]}};$t.peekByte=r$;var ce=function(e){return function(t){return t.data.subarray(t.pos,t.pos+=e)}};$t.readBytes=ce;var s$=function(e){return function(t){return t.data.subarray(t.pos,t.pos+e)}};$t.peekBytes=s$;var n$=function(e){return function(t){return Array.from(ce(e)(t)).map(function(i){return String.fromCharCode(i)}).join("")}};$t.readString=n$;var o$=function(e){return function(t){var i=ce(2)(t);return e?(i[1]<<8)+i[0]:(i[0]<<8)+i[1]}};$t.readUnsigned=o$;var h$=function(e,t){return function(i,a,r){for(var $=typeof t=="function"?t(i,a,r):t,s=ce(e),n=new Array($),h=0;h<$;h++)n[h]=s(i);return n}};$t.readArray=h$;var l$=function(e,t,i){for(var a=0,r=0;r<i;r++)a+=e[t+r]&&Math.pow(2,i-r-1);return a},T$=function(e){return function(t){for(var i=Je()(t),a=new Array(8),r=0;r<8;r++)a[7-r]=!!(i&1<<r);return Object.keys(e).reduce(function($,s){var n=e[s];return n.length?$[s]=l$(a,n.index,n.length):$[s]=a[n.index],$},{})}};$t.readBits=T$});var _i=ae(de=>{"use strict";Object.defineProperty(de,"__esModule",{value:!0});de.default=void 0;var Qt=we(),L_=Oe(),Ie={blocks:function(e){for(var t=0,i=[],a=e.data.length,r=0,$=(0,L_.readByte)()(e);$!==t&&$;$=(0,L_.readByte)()(e)){if(e.pos+$>=a){var s=a-e.pos;i.push((0,L_.readBytes)(s)(e)),r+=s;break}i.push((0,L_.readBytes)($)(e)),r+=$}for(var n=new Uint8Array(r),h=0,T=0;T<i.length;T++)n.set(i[T],h),h+=i[T].length;return n}},L$=(0,Qt.conditional)({gce:[{codes:(0,L_.readBytes)(2)},{byteSize:(0,L_.readByte)()},{extras:(0,L_.readBits)({future:{index:0,length:3},disposal:{index:3,length:3},userInput:{index:6},transparentColorGiven:{index:7}})},{delay:(0,L_.readUnsigned)(!0)},{transparentColorIndex:(0,L_.readByte)()},{terminator:(0,L_.readByte)()}]},function(_){var e=(0,L_.peekBytes)(2)(_);return e[0]===33&&e[1]===249}),E$=(0,Qt.conditional)({image:[{code:(0,L_.readByte)()},{descriptor:[{left:(0,L_.readUnsigned)(!0)},{top:(0,L_.readUnsigned)(!0)},{width:(0,L_.readUnsigned)(!0)},{height:(0,L_.readUnsigned)(!0)},{lct:(0,L_.readBits)({exists:{index:0},interlaced:{index:1},sort:{index:2},future:{index:3,length:2},size:{index:5,length:3}})}]},(0,Qt.conditional)({lct:(0,L_.readArray)(3,function(_,e,t){return Math.pow(2,t.descriptor.lct.size+1)})},function(_,e,t){return t.descriptor.lct.exists}),{data:[{minCodeSize:(0,L_.readByte)()},Ie]}]},function(_){return(0,L_.peekByte)()(_)===44}),A$=(0,Qt.conditional)({text:[{codes:(0,L_.readBytes)(2)},{blockSize:(0,L_.readByte)()},{preData:function(e,t,i){return(0,L_.readBytes)(i.text.blockSize)(e)}},Ie]},function(_){var e=(0,L_.peekBytes)(2)(_);return e[0]===33&&e[1]===1}),c$=(0,Qt.conditional)({application:[{codes:(0,L_.readBytes)(2)},{blockSize:(0,L_.readByte)()},{id:function(e,t,i){return(0,L_.readString)(i.blockSize)(e)}},Ie]},function(_){var e=(0,L_.peekBytes)(2)(_);return e[0]===33&&e[1]===255}),I$=(0,Qt.conditional)({comment:[{codes:(0,L_.readBytes)(2)},Ie]},function(_){var e=(0,L_.peekBytes)(2)(_);return e[0]===33&&e[1]===254}),d$=[{header:[{signature:(0,L_.readString)(3)},{version:(0,L_.readString)(3)}]},{lsd:[{width:(0,L_.readUnsigned)(!0)},{height:(0,L_.readUnsigned)(!0)},{gct:(0,L_.readBits)({exists:{index:0},resolution:{index:1,length:3},sort:{index:4},size:{index:5,length:3}})},{backgroundColorIndex:(0,L_.readByte)()},{pixelAspectRatio:(0,L_.readByte)()}]},(0,Qt.conditional)({gct:(0,L_.readArray)(3,function(_,e){return Math.pow(2,e.lsd.gct.size+1)})},function(_,e){return e.lsd.gct.exists}),{frames:(0,Qt.loop)([L$,c$,I$,E$,A$],function(_){var e=(0,L_.peekByte)()(_);return e===33||e===44})}],u$=d$;de.default=u$});var ti=ae(ue=>{"use strict";Object.defineProperty(ue,"__esModule",{value:!0});ue.deinterlace=void 0;var f$=function(e,t){for(var i=new Array(e.length),a=e.length/t,r=function(I,o){var l=e.slice(o*t,(o+1)*t);i.splice.apply(i,[I*t,t].concat(l))},$=[0,4,2,1],s=[8,8,4,2],n=0,h=0;h<4;h++)for(var T=$[h];T<a;T+=s[h])r(T,n),n++;return i};ue.deinterlace=f$});var ei=ae(fe=>{"use strict";Object.defineProperty(fe,"__esModule",{value:!0});fe.lzw=void 0;var m$=function(e,t,i){var a=4096,r=-1,$=i,s,n,h,T,A,I,o,w,l,E,N,f,C,O,G,y,d=new Array(i),m=new Array(a),u=new Array(a),M=new Array(a+1);for(f=e,n=1<<f,A=n+1,s=n+2,o=r,T=f+1,h=(1<<T)-1,l=0;l<n;l++)m[l]=0,u[l]=l;var N,w,P,C,O,y,G;for(N=w=P=C=O=y=G=0,E=0;E<$;){if(O===0){if(w<T){N+=t[G]<<w,w+=8,G++;continue}if(l=N&h,N>>=T,w-=T,l>s||l==A)break;if(l==n){T=f+1,h=(1<<T)-1,s=n+2,o=r;continue}if(o==r){M[O++]=u[l],o=l,C=l;continue}for(I=l,l==s&&(M[O++]=C,l=o);l>n;)M[O++]=u[l],l=m[l];C=u[l]&255,M[O++]=C,s<a&&(m[s]=o,u[s]=C,s++,(s&h)===0&&s<a&&(T++,h+=s)),o=I}O--,d[y++]=M[O],E++}for(E=y;E<$;E++)d[E]=0;return d};fe.lzw=m$});var ai=ae(Zt=>{"use strict";Object.defineProperty(Zt,"__esModule",{value:!0});Zt.decompressFrames=Zt.decompressFrame=Zt.parseGIF=void 0;var M$=N$(_i()),R$=we(),p$=Oe(),g$=ti(),x$=ei();function N$(_){return _&&_.__esModule?_:{default:_}}var C$=function(e){var t=new Uint8Array(e);return(0,R$.parse)((0,p$.buildStream)(t),M$.default)};Zt.parseGIF=C$;var S$=function(e){for(var t=e.pixels.length,i=new Uint8ClampedArray(t*4),a=0;a<t;a++){var r=a*4,$=e.pixels[a],s=e.colorTable[$]||[0,0,0];i[r]=s[0],i[r+1]=s[1],i[r+2]=s[2],i[r+3]=$!==e.transparentIndex?255:0}return i},ii=function(e,t,i){if(!e.image){console.warn("gif frame does not have associated image.");return}var a=e.image,r=a.descriptor.width*a.descriptor.height,$=(0,x$.lzw)(a.data.minCodeSize,a.data.blocks,r);a.descriptor.lct.interlaced&&($=(0,g$.deinterlace)($,a.descriptor.width));var s={pixels:$,dims:{top:e.image.descriptor.top,left:e.image.descriptor.left,width:e.image.descriptor.width,height:e.image.descriptor.height}};return a.descriptor.lct&&a.descriptor.lct.exists?s.colorTable=a.lct:s.colorTable=t,e.gce&&(s.delay=(e.gce.delay||10)*10,s.disposalType=e.gce.extras.disposal,e.gce.extras.transparentColorGiven&&(s.transparentIndex=e.gce.transparentColorIndex)),i&&(s.patch=S$(s)),s};Zt.decompressFrame=ii;var b$=function(e,t){return e.frames.filter(function(i){return i.image}).map(function(i){return ii(i,e.gct,t)})};Zt.decompressFrames=b$});var $i={};_t($i,{default:()=>v$});var v$,ri=J_(()=>{v$=`"use strict";(()=>{function Le(n,t,e,r,i,a){r=Math.max(0,Math.min(t-1,r)),i=Math.max(0,Math.min(e-1,i));let o=Math.floor(r),l=Math.floor(i),s=r-o,h=i-l,f=(l*t+o)*4;if(s===0&&h===0){for(let S=0;S<4;S++)a[S]=n[f+S];return}let u=(l*t+Math.min(t-1,o+1))*4,m=(Math.min(e-1,l+1)*t+o)*4,d=(Math.min(e-1,l+1)*t+Math.min(t-1,o+1))*4,c=(1-s)*(1-h)*n[f+3],b=s*(1-h)*n[u+3],g=(1-s)*h*n[m+3],v=s*h*n[d+3],x=c+b+g+v;for(let S=0;S<3;S++)a[S]=x?(n[f+S]*c+n[u+S]*b+n[m+S]*g+n[d+S]*v)/x:0;a[3]=x}function _r(n,t,e,r,i,a){if(r>=0&&r<=t-1&&i>=0&&i<=e-1)return Le(n,t,e,r,i,a);if(a[0]=a[1]=a[2]=a[3]=0,r<=-1||r>=t||i<=-1||i>=e)return;let o=Math.floor(r),l=Math.floor(i),s=r-o,h=i-l;for(let f=0;f<=1;f++)for(let u=0;u<=1;u++){let m=o+u,d=l+f;if(m<0||m>=t||d<0||d>=e)continue;let c=(d*t+m)*4,b=(u?s:1-s)*(f?h:1-h)*n[c+3];a[0]+=n[c]*b,a[1]+=n[c+1]*b,a[2]+=n[c+2]*b,a[3]+=b}a[3]&&(a[0]/=a[3],a[1]/=a[3],a[2]/=a[3])}var qi=\`#version 300 es
layout(location=1) in vec4 shape;
layout(location=2) in float angle;
layout(location=3) in vec4 color;
layout(location=4) in float path;
uniform vec2 size;
// Rim vertices per quadrant in this draw: a fan of 4 * slots triangles per ellipse, of which only the
// quadrant's own segment count are not empty.
uniform int slots;
out vec4 ink;
const float W = 0.70710678118;
vec2 turn(vec2 v, vec2 axis) { return vec2(v.x * axis.x - v.y * axis.y, v.x * axis.y + v.y * axis.x); }
// Skia's Wang's formula for a conic at a quarter-pixel tolerance, rounded up to a power of two: how many line segments
// the GPU canvas tessellates the curve into.
float segments(vec2 p0, vec2 p1, vec2 p2) {
  vec2 center = (min(min(p0, p1), p2) + max(max(p0, p1), p2)) * 0.5;
  p0 -= center; p1 -= center; p2 -= center;
  float maxLength = sqrt(max(max(dot(p0, p0), dot(p1, p1)), dot(p2, p2)));
  vec2 dp = -2.0 * W * p1 + p0 + p2;
  float dw = abs(-2.0 * W + 2.0);
  float numer = length(dp) * 4.0 + max(0.0, maxLength * 4.0 - 1.0) * dw;
  float n = sqrt(max(numer / (4.0 * min(W, 1.0)), 0.0));
  return exp2(ceil(log2(max(1.0, ceil(n)))));
}
void main() {
  int triangle = gl_VertexID / 3, corner = gl_VertexID % 3;
  vec2 radii = shape.zw;
  vec2 axis = vec2(cos(angle), sin(angle));
  vec2 unit = vec2(0.0);
  if (corner != 0) {
    int k = triangle + corner - 1, quadrant = k / slots;
    // The quadrant's own conic, in the frame's pixels, decides its segment count.
    vec2 a0 = vec2(1.0, 0.0), a1 = vec2(1.0, 1.0), a2 = vec2(0.0, 1.0);
    if (quadrant == 1) { a0 = vec2(0.0, 1.0); a1 = vec2(-1.0, 1.0); a2 = vec2(-1.0, 0.0); }
    else if (quadrant == 2) { a0 = vec2(-1.0, 0.0); a1 = vec2(-1.0, -1.0); a2 = vec2(0.0, -1.0); }
    else if (quadrant == 3) { a0 = vec2(0.0, -1.0); a1 = vec2(1.0, -1.0); a2 = vec2(1.0, 0.0); }
    float n = min(float(slots), segments(turn(a0 * radii, axis), turn(a1 * radii, axis), turn(a2 * radii, axis)));
    float t = quadrant > 3 ? 0.0 : floor(float(k - quadrant * slots) * n / float(slots)) / n;
    float a = (1.0 - t) * (1.0 - t), b = 2.0 * W * t * (1.0 - t), c = t * t;
    unit = quadrant > 3 ? vec2(1.0, 0.0) : (a0 * a + a1 * b + a2 * c) / (a + b + c);
  }
  vec2 p = shape.xy + turn(unit * radii, axis);
  ink = vec4(color.rgb * color.a, color.a);
  // Drawn upside down and flipped back when resolved: the canvas's multisample pattern is the GPU's, top-left origin.
  // Each fill is one path: a later path is nearer, and a path's own shapes overlap on equal depth, so a sample covered
  // twice by one path is blended once, as a single filled path is.
  gl_Position = vec4(p / size * 2.0 - 1.0, 1.0 - path * exp2(-23.0), 1.0);
}\`,Bi=\`#version 300 es
precision highp float;
in vec4 ink;
out vec4 outColor;
void main() { outColor = ink; }\`,Xi=\`#version 300 es
layout(location=1) in vec4 shape;
layout(location=3) in vec4 color;
layout(location=4) in float path;
uniform vec2 size;
out vec4 ink;
flat out vec3 disc;
void main() {
  int corner = gl_VertexID;
  vec2 c = vec2(corner == 1 || corner == 2 || corner == 4 ? 1.0 : 0.0, corner == 2 || corner == 4 || corner == 5 ? 1.0 : 0.0);
  float reach = shape.z + 1.0;
  vec2 p = mix(floor(shape.xy - reach), ceil(shape.xy + reach), c);
  ink = vec4(color.rgb * color.a, color.a);
  disc = shape.xyz;
  gl_Position = vec4(p / size * 2.0 - 1.0, 1.0 - path * exp2(-23.0), 1.0);
}\`,Yi=\`#version 300 es
precision highp float;
in vec4 ink;
flat in vec3 disc;
out vec4 outColor;
void main() {
  float r = disc.z, d = distance(gl_FragCoord.xy, disc.xy);
  float coverage = clamp(d < r ? 0.5 - (d * d - r * r) / (2.0 * max(d, 1e-6)) : r + 0.5 - d, 0.0, 1.0);
  if (coverage <= 0.0) discard;
  outColor = ink * coverage;
}\`;var $e="dot-fill";function Jr(){if(typeof OffscreenCanvas!="function")return null;let n=new OffscreenCanvas(300,150),t=n.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1});if(!t)return null;let e=(D,z)=>{let O=t.createShader(D);if(t.shaderSource(O,z),t.compileShader(O),!t.getShaderParameter(O,t.COMPILE_STATUS))throw new Error(t.getShaderInfoLog(O)||"Dot shader failed");return O},r=(D,z)=>{let O=t.createProgram();return t.attachShader(O,e(t.VERTEX_SHADER,D)),t.attachShader(O,e(t.FRAGMENT_SHADER,z)),t.linkProgram(O),t.getProgramParameter(O,t.LINK_STATUS)?O:null},i,a;try{i=r(qi,Bi),a=r(Xi,Yi)}catch{return null}if(!i||!a)return null;let o=t.getUniformLocation(i,"size"),l=t.getUniformLocation(i,"slots"),s=t.getUniformLocation(a,"size"),h=!1,f=!1,u=new Float64Array(6*4096),m=new Float64Array(9*1024),d=[],c=0,b=0,g=0,v=0,x=null,S=t.createVertexArray();t.bindVertexArray(S);let A=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,A);let k=40;t.enableVertexAttribArray(1),t.vertexAttribPointer(1,4,t.FLOAT,!1,k,0),t.vertexAttribDivisor(1,1),t.enableVertexAttribArray(2),t.vertexAttribPointer(2,1,t.FLOAT,!1,k,16),t.vertexAttribDivisor(2,1),t.enableVertexAttribArray(3),t.vertexAttribPointer(3,4,t.FLOAT,!1,k,20),t.vertexAttribDivisor(3,1),t.enableVertexAttribArray(4),t.vertexAttribPointer(4,1,t.FLOAT,!1,k,36),t.vertexAttribDivisor(4,1),t.bindVertexArray(null);let U=Math.min(4,t.getParameter(t.MAX_SAMPLES)),Y=t.createFramebuffer(),I=t.createRenderbuffer(),P=t.createRenderbuffer(),M=0,X=0,H=t.createFramebuffer(),K=t.createRenderbuffer(),y=new Float32Array(10*4096),R=0,q=1,G=1,C=0,E=new Float64Array(40),w=0,F=1,B=0,Z=0,et=0,N=1,tt="#000000",dt=new Map,lt=new OffscreenCanvas(1,1).getContext("2d"),St=D=>Math.max(0,Math.min(255,Number(D)))/255,Et=D=>{let z=dt.get(D);if(z)return z;let O=/^rgb\\(([-+.\\deE]+),([-+.\\deE]+),([-+.\\deE]+)\\)$/.exec(D),rt=O?null:/^#([\\da-f]{2})([\\da-f]{2})([\\da-f]{2})$/i.exec(D);if(O&&O.slice(1).every(J=>Number.isFinite(Number(J))))z=[St(O[1]),St(O[2]),St(O[3]),1];else if(rt)z=[parseInt(rt[1],16)/255,parseInt(rt[2],16)/255,parseInt(rt[3],16)/255,1];else{if(lt.fillStyle="#010203",lt.fillStyle=D,lt.fillStyle==="#010203"&&!/^(#010203|rgb\\(1,2,3\\))$/i.test(D.replace(/\\s/g,"")))return null;lt.clearRect(0,0,1,1),lt.fillRect(0,0,1,1);let[J,pt,Mt,Lt]=lt.getImageData(0,0,1,1).data;z=[J/255,pt/255,Mt/255,Lt/255]}return dt.size>=4096&&dt.clear(),dt.set(D,z),z},Dt=(D,z,O,rt,J)=>{if(w*5+5>E.length){let Mt=new Float64Array(E.length*2);Mt.set(E),E=Mt}let pt=w++*5;E[pt]=D,E[pt+1]=z,E[pt+2]=O,E[pt+3]=rt,E[pt+4]=J},Tt=!0,yt=0,re=(D,z,O,rt,J,pt)=>{if((R+1)*6>u.length){let Lt=new Float64Array(u.length*2);Lt.set(u),u=Lt}let Mt=R++*6;u[Mt]=D,u[Mt+1]=z,u[Mt+2]=O,u[Mt+3]=rt,u[Mt+4]=J,u[Mt+5]=pt},ct=(D,z,O,rt,J,pt,Mt,Lt,Xt,ut)=>{if((R+1)*10>y.length){let Gt=new Float32Array(y.length*2);Gt.set(y),y=Gt}let gt=R++*10;O>yt&&(yt=O),rt>yt&&(yt=rt),y[gt]=D,y[gt+1]=z,y[gt+2]=O,y[gt+3]=rt,y[gt+4]=J,y[gt+5]=pt,y[gt+6]=Mt,y[gt+7]=Lt,y[gt+8]=Xt,y[gt+9]=ut},$t=(D,z,O,rt,J,pt,Mt,Lt,Xt)=>{if((D+1)*9>m.length){let gt=new Float64Array(m.length*2);gt.set(m),m=gt}let ut=D*9;m[ut]=z,m[ut+1]=O,m[ut+2]=rt,m[ut+3]=J,m[ut+4]=F,m[ut+5]=Mt,m[ut+6]=Lt,m[ut+7]=Xt,!pt&&d[d.length-1]!==tt&&d.push(tt),m[ut+8]=pt?-1:d.length-1},pe={get globalAlpha(){return F},set globalAlpha(D){D>=0&&D<=1&&(F=D)},get fillStyle(){return tt},set fillStyle(D){if(typeof D!="string"||D===tt)return;tt=D;let z=Et(D);z&&([B,Z,et,N]=z)},strokeStyle:"#000000",globalCompositeOperation:"source-over",font:"",textBaseline:"alphabetic",textAlign:"start",beginPath(){w=0},moveTo(){},closePath(){},arc(D,z,O){Dt(D,z,O,O,0)},ellipse(D,z,O,rt,J){Dt(D,z,O,rt,J)},fill(){let D=F*N;if(D<=0)return;let z=++C,O=!1;for(let rt=0;rt<w;rt++){let J=rt*5;E[J+2]>0&&E[J+3]>0&&(Tt?re(E[J],E[J+1],E[J+2],E[J+3],E[J+4],z):ct(E[J],E[J+1],E[J+2],E[J+3],E[J+4],B,Z,et,D,z),O=!0)}O&&(w===1&&E[2]===E[3]&&E[4]===0&&E[2]>=1?h=!0:f=!0,Tt&&$t(z,D,B,Z,et,tt===$e,b,g,v))},fillColor(D,z,O){tt=$e,b=D,g=z,v=O,B=Math.max(0,Math.min(255,D))/255,Z=Math.max(0,Math.min(255,z))/255,et=Math.max(0,Math.min(255,O))/255,N=1},fillEllipse(D,z,O,rt,J,pt,Mt,Lt){if(F<=0)return;let Xt=++C;if(!(O>0&&rt>0))return;f=!0;let ut=Math.max(0,Math.min(255,pt))/255,gt=Math.max(0,Math.min(255,Mt))/255,Gt=Math.max(0,Math.min(255,Lt))/255;if(!Tt)return ct(D,z,O,rt,J,ut,gt,Gt,F,Xt);re(D,z,O,rt,J,Xt),$t(Xt,F,ut,gt,Gt,!0,pt,Mt,Lt)}},kt=()=>{x||(x=new OffscreenCanvas(q,G).getContext("2d"));let D=x;if(!D)return null;D.canvas.width!==q||D.canvas.height!==G?(D.canvas.width=q,D.canvas.height=G):D.clearRect(0,0,q,G);for(let z=0;z<R;){let O=u[z*6+5],rt=O*9;D.globalAlpha=m[rt+4],D.fillStyle=m[rt+8]<0?\`rgb(\${m[rt+5]},\${m[rt+6]},\${m[rt+7]})\`:d[m[rt+8]],D.beginPath();let J=z+1<R&&u[(z+1)*6+5]===O;for(;z<R&&u[z*6+5]===O;z++){let pt=z*6,Mt=u[pt],Lt=u[pt+1],Xt=u[pt+2],ut=u[pt+3],gt=u[pt+4];J&&D.moveTo(Mt+Xt,Lt),Xt===ut&&gt===0?D.arc(Mt,Lt,Xt,0,Math.PI*2):D.ellipse(Mt,Lt,Xt,ut,gt,0,Math.PI*2)}D.fill()}return D.globalAlpha=1,D.canvas};return{ctx:pe,begin(D,z,O=!0){return t.isContextLost()?!1:c>0?(c--,!1):(Tt=O,yt=0,q=D,G=z,R=0,d=[],h=f=!1,w=0,C=0,F=1,tt="#000000",B=Z=et=0,N=1,!0)},finish(){if(h&&f&&Tt)return c=30,kt();if(t.isContextLost())return null;if(n.width!==q&&(n.width=q),n.height!==G&&(n.height=G),(M!==q||X!==G)&&(M=q,X=G,t.bindRenderbuffer(t.RENDERBUFFER,I),t.renderbufferStorageMultisample(t.RENDERBUFFER,U,t.RGBA8,q,G),t.bindRenderbuffer(t.RENDERBUFFER,P),t.renderbufferStorageMultisample(t.RENDERBUFFER,U,t.DEPTH_COMPONENT24,q,G),t.bindFramebuffer(t.FRAMEBUFFER,Y),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,I),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,P),t.bindRenderbuffer(t.RENDERBUFFER,K),t.renderbufferStorage(t.RENDERBUFFER,t.RGBA8,q,G),t.bindFramebuffer(t.FRAMEBUFFER,H),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,K)),t.bindFramebuffer(t.FRAMEBUFFER,Y),t.viewport(0,0,q,G),t.clearColor(0,0,0,0),t.clearDepth(1),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),R){if(R*10>y.length&&(y=new Float32Array(Math.max(y.length*2,R*10))),Tt)for(let D=0;D<R;D++){let z=D*6,O=u[z+5],rt=O*9,J=D*10,pt=u[z+2],Mt=u[z+3];pt>yt&&(yt=pt),Mt>yt&&(yt=Mt),y[J]=u[z],y[J+1]=u[z+1],y[J+2]=pt,y[J+3]=Mt,y[J+4]=u[z+4],y[J+5]=m[rt+1],y[J+6]=m[rt+2],y[J+7]=m[rt+3],y[J+8]=m[rt],y[J+9]=O}if(t.enable(t.DEPTH_TEST),t.depthFunc(t.LESS),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE_MINUS_SRC_ALPHA),t.bindVertexArray(S),t.bindBuffer(t.ARRAY_BUFFER,A),t.bufferData(t.ARRAY_BUFFER,y.subarray(0,R*10),t.STREAM_DRAW),h&&!f)t.useProgram(a),t.uniform2f(s,q,G),t.drawArraysInstanced(t.TRIANGLES,0,6,R);else{let D=Math.sqrt(Math.max(0,2*yt-.207)),z=Math.min(64,2**Math.ceil(Math.log2(Math.max(1,Math.ceil(D)))));t.useProgram(i),t.uniform2f(o,q,G),t.uniform1i(l,z),t.drawArraysInstanced(t.TRIANGLES,0,z*4*3,R)}t.bindVertexArray(null)}return t.bindFramebuffer(t.READ_FRAMEBUFFER,Y),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,H),t.blitFramebuffer(0,0,q,G,0,0,q,G,t.COLOR_BUFFER_BIT,t.NEAREST),t.bindFramebuffer(t.READ_FRAMEBUFFER,H),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.blitFramebuffer(0,0,q,G,0,G,q,0,t.COLOR_BUFFER_BIT,t.NEAREST),t.bindFramebuffer(t.FRAMEBUFFER,null),n},destroy(){x&&(x.canvas.width=x.canvas.height=1),t.deleteProgram(i),t.deleteProgram(a),t.deleteRenderbuffer(I),t.deleteRenderbuffer(P),t.deleteRenderbuffer(K),t.deleteFramebuffer(Y),t.deleteFramebuffer(H),t.getExtension("WEBGL_lose_context")?.loseContext(),n.width=n.height=1}}}var Wi=["rgb","red","green","blue"],Rr=n=>Math.max(0,Math.min(1,n));function Zr(n){let t=new Map([[0,0],[1,1]]);if(Array.isArray(n))for(let e of n.slice(0,64)){if(!Array.isArray(e)||e.length<2||typeof e[0]!="number"||!Number.isFinite(e[0])||typeof e[1]!="number"||!Number.isFinite(e[1]))continue;let r=Math.round(Rr(e[0])*255)/255;!t.has(r)&&t.size>=16||t.set(r,Rr(e[1]))}return[...t].sort((e,r)=>e[0]-r[0])}function Qr(n){let t=n&&typeof n=="object"?n:{};return Object.fromEntries(Wi.map(e=>[e,Zr(t[e])]))}function Tr(n){let t=Zr(n),e=t.length,r=t.slice(1).map((s,h)=>s[0]-t[h][0]),i=t.slice(1).map((s,h)=>(s[1]-t[h][1])/r[h]),a=new Float64Array(e);a[0]=i[0],a[e-1]=i[e-2];for(let s=1;s<e-1;s++){let h=i[s-1],f=i[s];if(h*f<=0)continue;let u=2*r[s]+r[s-1],m=r[s]+2*r[s-1];a[s]=(u+m)/(u/h+m/f)}let o=new Uint8Array(256),l=0;for(let s=0;s<256;s++){let h=s/255;for(;l<e-2&&h>t[l+1][0];)l++;let f=r[l],u=(h-t[l][0])/f,m=u*u,d=m*u,c=(2*d-3*m+1)*t[l][1]+(d-2*m+u)*f*a[l]+(-2*d+3*m)*t[l+1][1]+(d-m)*f*a[l+1];o[s]=Math.round(Rr(c)*255)}return o}function Cr(n){let t=ji(n),e=n.curves;if(!t&&(!e||Object.values(e).every(o=>o.every(([l,s])=>l===s))))return null;let r=Tr(e?.rgb),i=[e?.red,e?.green,e?.blue].map(Tr),a=new Uint8Array(768);for(let o=0;o<256;o++)for(let l=0;l<3;l++)a[l*256+o]=i[l][r[t?t[o]:o]];return a}function $r(n,t){for(let e=0;e<n.length;e+=4)n[e+3]&&(n[e]=t[n[e]],n[e+1]=t[256+n[e+1]],n[e+2]=t[512+n[e+2]])}function ji(n){let t=n.blackPoint??0,e=n.whitePoint??1,r=n.gamma??1,i=n.shadows??0,a=n.highlights??0;if(t===0&&e===1&&r===1&&i===0&&a===0)return null;let o=[0,.25+i*.2,.5,.75+a*.2,1],l=o.slice(1).map((f,u)=>(f-o[u])*4),s=[l[0],...l.slice(1).map((f,u)=>2*f*l[u]/(f+l[u])),l[3]],h=new Uint8Array(256);for(let f=0;f<256;f++){let u=Math.pow(Math.max(0,Math.min(1,(f/255-t)/(e-t))),1/r),m=Math.min(3,Math.floor(u*4)),d=u*4-m,c=d*d,b=c*d,g=(2*b-3*c+1)*o[m]+(b-2*c+d)*s[m]/4+(-2*b+3*c)*o[m+1]+(b-c)*s[m+1]/4;h[f]=Math.round(Math.max(0,Math.min(1,g))*255)}return h}var tr=class{constructor(t=0){this.amount=0;this.weights=new Float32Array(256);this.source=new Uint8ClampedArray(0);this.configure(t)}configure(t=0){let e=Math.max(0,Math.min(1,Number.isFinite(t)?t:0));if(e===this.amount)return;if(this.amount=e,e===0){this.source=new Uint8ClampedArray(0);return}let r=8+e*24;for(let i=0;i<256;i++)this.weights[i]=Math.exp(-i*i/(2*r*r))}apply(t,e,r){if(!this.amount)return;if(!Number.isInteger(e)||!Number.isInteger(r)||e<1||r<1||e*r*4!==t.length)throw new Error("Denoise dimensions do not match the source.");this.source.length!==t.length&&(this.source=new Uint8ClampedArray(t.length));let i=this.source;i.set(t);for(let a=0;a<r;a++)for(let o=0;o<e;o++){let l=(a*e+o)*4;if(!i[l+3])continue;let s=i[l],h=i[l+1],f=i[l+2],u=0,m=0,d=0,c=0;for(let b=-1;b<=1;b++){let g=a+b;if(!(g<0||g>=r))for(let v=-1;v<=1;v++){let x=o+v;if(x<0||x>=e)continue;let S=(g*e+x)*4;if(!i[S+3])continue;let A=Math.max(Math.abs(i[S]-s),Math.abs(i[S+1]-h),Math.abs(i[S+2]-f)),k=this.weights[A]*(v===0?1:.6)*(b===0?1:.6)*i[S+3];u+=i[S]*k,m+=i[S+1]*k,d+=i[S+2]*k,c+=k}}t[l]=s+(u/c-s)*this.amount,t[l+1]=h+(m/c-h)*this.amount,t[l+2]=f+(d/c-f)*this.amount}}};var Ki=[{value:"twirl",label:"Twirl",description:"Rotate the center into a smooth spiral; the outer boundary stays fixed.",direction:!1,frequency:!1},{value:"pinch",label:"Pinch",description:"Contract the center, or expand it with negative strength.",direction:!1,frequency:!1},{value:"sphere",label:"Spherize",description:"Magnify a rounded lens through the source; negative strength recedes.",direction:!1,frequency:!1},{value:"ripple",label:"Ripple",description:"Bend the image through concentric, soft-edged waves.",direction:!1,frequency:!0},{value:"zigzag",label:"Zigzag",description:"Alternate the twist in sharp, concentric bands.",direction:!1,frequency:!0},{value:"shear",label:"Shear",description:"Slant a region along an adjustable direction.",direction:!0,frequency:!1},{value:"smudge",label:"Smudge",description:"Draw a soft region of the source along one direction.",direction:!0,frequency:!1},{value:"polar",label:"Polar",description:"Unwrap a region into polar coordinates; negative strength wraps it.",direction:!0,frequency:!1},{value:"fragment",label:"Fragment",description:"Offset small source tiles into a stable fractured texture.",direction:!0,frequency:!0}],Vi=8,Ue=(n,t,e,r)=>typeof n=="number"&&Number.isFinite(n)?Math.max(e,Math.min(r,n)):t;function Pr(n){if(!Array.isArray(n))return[];let t=[];for(let e of n.slice(0,64))if(!(!e||typeof e!="object"||!Ki.some(r=>r.value===e.type))&&(t.push({type:e.type,enabled:e.enabled!==!1,amount:Ue(e.amount,.35,-1,1),x:Ue(e.x,.5,0,1),y:Ue(e.y,.5,0,1),radius:Ue(e.radius,.55,.05,2),angle:Ue(e.angle,0,-180,180),frequency:Ue(e.frequency,5,1,24)}),t.length===Vi))break;return t}var Ir=Math.PI*2,ti=(n,t)=>{let e=Math.imul(n,374761393)^Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},er=class{constructor(t=[],e="clamp"){this.warps=[];this.signature="";this.geometry="";this.coordinates=new Float32Array(0);this.output=new Uint8ClampedArray(0);this.sampled=[0,0,0,0];this.edge="clamp";this.configure(t,e)}configure(t=[],e="clamp"){let r=Pr(t).filter(a=>a.enabled&&a.amount!==0),i=JSON.stringify(r);this.edge=e==="transparent"?"transparent":"clamp",i!==this.signature&&(this.signature=i,this.geometry="",this.warps=r.map(a=>({...a,cos:Math.cos(a.angle*Math.PI/180),sin:Math.sin(a.angle*Math.PI/180)})),r.length||this.clear())}get active(){return this.warps.length>0}apply(t,e,r,i=e/r){if(!this.active)return t;if(!Number.isInteger(e)||!Number.isInteger(r)||e<1||r<1||e*r*4!==t.length||!Number.isFinite(i)||i<=0)throw new Error("Warp dimensions do not match the source.");let a=\`\${e}:\${r}:\${i}\`;if(a!==this.geometry){this.coordinates.length!==e*r*2&&(this.coordinates=new Float32Array(e*r*2));let s=Math.max(1,i),h=Math.max(1,1/i);for(let f=0;f<r;f++)for(let u=0;u<e;u++){let m=(u+.5)/e,d=(f+.5)/r;for(let b=this.warps.length-1;b>=0;b--){let g=this.warps[b],v=(m-g.x)*s/g.radius,x=(d-g.y)*h/g.radius,S=v*v+x*x;if(S>=1)continue;let A=Math.sqrt(S),k=(1-S)*(1-S),U=g.amount,Y=v,I=x;if(g.type==="twirl"||g.type==="zigzag"){let P=g.type==="twirl"?-U*Ir*k:U*.65*(2/Math.PI*Math.asin(Math.sin(A*Ir*g.frequency)))*k,M=Math.cos(P),X=Math.sin(P);Y=v*M-x*X,I=v*X+x*M}else if(g.type==="pinch"){let P=Math.exp(U*2*k);Y=v*P,I=x*P}else if(g.type==="sphere"&&A>0){let P=Math.asin(A)*2/Math.PI,M=1+U*k*(P/A-1);Y=v*M,I=x*M}else if(g.type==="ripple"&&A>0){let P=1+U*.12*Math.sin(A*Ir*g.frequency)*k/A;Y=v*P,I=x*P}else if(g.type==="shear"){let P=-v*g.sin+x*g.cos;Y-=U*P*.9*k*g.cos,I-=U*P*.9*k*g.sin}else if(g.type==="smudge")Y-=U*.65*k*g.cos,I-=U*.65*k*g.sin;else if(g.type==="polar"){let P=v*g.cos+x*g.sin,M=-v*g.sin+x*g.cos,X=Math.atan2(M,P),H=U>0?X/Math.PI:Math.cos(P*Math.PI)*(M+1)/2,K=U>0?A*2-1:Math.sin(P*Math.PI)*(M+1)/2,y=H*g.cos-K*g.sin,R=H*g.sin+K*g.cos;Y+=(y-v)*Math.abs(U)*k,I+=(R-x)*Math.abs(U)*k}else if(g.type==="fragment"){let P=Math.floor((v*g.cos+x*g.sin)*g.frequency),M=Math.floor((-v*g.sin+x*g.cos)*g.frequency),X=(ti(P,M)-.5)*U*.5*k,H=(ti(M+71,P-31)-.5)*U*.5*k;Y+=X*g.cos-H*g.sin,I+=X*g.sin+H*g.cos}m=g.x+Y*g.radius/s,d=g.y+I*g.radius/h}let c=(f*e+u)*2;this.coordinates[c]=m*e-.5,this.coordinates[c+1]=d*r-.5}this.geometry=a}this.output.length!==t.length&&(this.output=new Uint8ClampedArray(t.length));let o=t===this.output?t.slice():t,l=this.edge==="transparent"?_r:Le;for(let s=0,h=0;s<t.length;s+=4,h+=2){l(o,e,r,this.coordinates[h],this.coordinates[h+1],this.sampled);for(let f=0;f<4;f++)this.output[s+f]=this.sampled[f]}return this.output}clear(){this.coordinates=new Float32Array(0),this.output=new Uint8ClampedArray(0),this.geometry=""}};var Dr=["stipple","engraving","crosshatch","woodblock","risograph","pointillism"];function We(n){return Dr.includes(n)}var rr={density:1,weight:1,angle:-35,roughness:.35,invert:!1,secondaryInk:"#ec6752",registration:.2,seed:7};function ir(n){let t=n&&typeof n=="object"&&!Array.isArray(n)?n:{},e=(r,i,a)=>{let o=t[r];return typeof o=="number"&&Number.isFinite(o)?Math.max(i,Math.min(a,o)):rr[r]};return{density:e("density",0,2),weight:e("weight",.25,2),angle:e("angle",-180,180),roughness:e("roughness",0,1),invert:t.invert===!0,secondaryInk:typeof t.secondaryInk=="string"&&/^#[\\da-f]{6}$/i.test(t.secondaryInk)?t.secondaryInk:rr.secondaryInk,registration:e("registration",0,1),seed:Math.round(e("seed",0,65535))}}var He=Math.PI*2,ei=n=>Math.max(0,Math.min(1,n)),ar=.1,ri=n=>Math.max(-ar,Math.min(1+ar,n)),_i=Float32Array.from({length:2048},(n,t)=>Math.sin(t/2048*He)),ii=n=>_i[Math.floor(n*(2048/He))&2047];function nr(n,t,e){let r=Math.imul(n,374761393)^Math.imul(t,668265263)^Math.imul(e,1442695041);return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967296}function Lr(n){let t=ir(n),{density:e,weight:r,angle:i,roughness:a,invert:o,secondaryInk:l,registration:s,seed:h}=t,f=i*Math.PI/180,m=[f,f+Math.PI/2,f+Math.PI/4].map(b=>[Math.cos(b),Math.sin(b)]),d=new Float32Array(6);function c(b,g,v,x,S,A,k,U,Y=!1){if(k<=0)return;let[I,P]=m[U],M=-P,X=I,H=M*(g+.5)+X*(v+.5),K=(Math.abs(M)+Math.abs(X))*.5,y=Y?1:.5,R=Math.ceil((H-K)/y),q=Math.floor((H+K)/y),G=Math.min(y*.94,y*.72*k*r);b.lineWidth=A*G,b.beginPath();for(let C=R;C<=q;C++){let E=C*y-H,w=.5+M*E,F=.5+X*E,B=-2,Z=2;if(Math.abs(I)>1e-8){let et=-w/I,N=(1-w)/I;B=Math.max(B,Math.min(et,N)),Z=Math.min(Z,Math.max(et,N))}else if(w<0||w>1)continue;if(Math.abs(P)>1e-8){let et=-F/P,N=(1-F)/P;B=Math.max(B,Math.min(et,N)),Z=Math.min(Z,Math.max(et,N))}else if(F<0||F>1)continue;if(!(Z<=B))if(Y&&(B-=ar,Z+=ar),!Y)b.moveTo(x+(w+I*B)*A,S+(F+P*B)*A),b.lineTo(x+(w+I*Z)*A,S+(F+P*Z)*A);else{for(let et=0;et<6;et++){let N=B+(Z-B)*et/5,tt=I*(g+w+I*N)+P*(v+F+P*N);d[et]=ii(tt*5.3+C*1.9+h)*.5+ii(tt*13.1+C)*.25}for(let et=0;et<2;et++)for(let N=0;N<6;N++){let tt=B+(Z-B)*(et?5-N:N)/5,dt=d[et?5-N:N],lt=G*.5*(1+a*dt*.5)*(et?-1:1),St=x+ri(w+I*tt+M*lt)*A,Et=S+ri(F+P*tt+X*lt)*A;!et&&!N?b.moveTo(St,Et):b.lineTo(St,Et)}b.closePath()}}Y?b.fill():b.stroke()}return{settings:t,paint(b,g,v,x,S,A,k,U,Y,I,P,M,X){let H=ei((o?1-U:U)*e);if(H<=0||b.globalAlpha<=0)return;b.fillStyle=Y,b.strokeStyle=Y;let K=nr(v,x,h);if(g==="engraving"||g==="crosshatch"||g==="woodblock"){let y=H*(1-a*K*.3);g==="woodblock"?c(b,v,x,S,A,k,Math.ceil(y*5)/5,0,!0):(c(b,v,x,S,A,k,y,0),g==="crosshatch"&&(c(b,v,x,S,A,k,Math.max(0,y*1.5-.3),1),c(b,v,x,S,A,k,Math.max(0,y*2-1.2),2)))}else if(g==="risograph"){let y=X==="source"?ei(.5+(I-M)/510):.5,R=s*.38*k,q=k*Math.min(.48,.44*Math.sqrt(H)*r);b.beginPath(),b.arc(S+k*.5,A+k*.5,q*Math.sqrt(.35+(1-y)*.65),0,He),b.fill(),b.globalCompositeOperation="multiply",b.fillStyle=l;let G=1-a*nr(v,x,h+13)*.3;b.beginPath(),b.arc(S+k*.5+R*m[0][0],A+k*.5+R*m[0][1],q*Math.sqrt(.3+y*.7)*G,0,He),b.fill(),b.globalCompositeOperation="source-over"}else{let y=b.fillEllipse;g==="stipple"&&b.beginPath();for(let R=0;R<4;R++){let q=nr(v*2+R%2,x*2+(R>>1),h),G=nr(v,x,h+R*11+1),C=S+((R%2+.5)/2+(q-.5)*a*.28)*k,E=A+(((R>>1)+.5)/2+(G-.5)*a*.28)*k,w=Math.min(C-S,S+k-C,E-A,A+k-E,k*Math.min(.245,.21*r*Math.sqrt(H)*(1-a*q*.35)));if(g==="stipple")b.moveTo(C+w,E),b.arc(C,E,w,0,He);else{let F=(q-.5)*a*64;if(y&&X!=="accent"){let B=Math.round(I+F);y(C,E,w,w*.64,q*Math.PI,B,X==="source"?Math.round(P-F*.4):B,X==="source"?Math.round(M-F):B);continue}X==="source"?b.fillStyle=\`rgb(\${Math.round(I+F)},\${Math.round(P-F*.4)},\${Math.round(M-F)})\`:X==="gray"?b.fillStyle=\`rgb(\${Math.round(I+F)},\${Math.round(I+F)},\${Math.round(I+F)})\`:b.fillStyle=Y,b.beginPath(),b.ellipse(C,E,w,w*.64,q*Math.PI,0,He),b.fill()}}g==="stipple"&&b.fill()}}}}var Ji=new Set(["none","floyd-steinberg","atkinson","stucki","sierra","sierra-lite","burkes","jarvis"]);function ni(n){return n.style==="dither"&&(n.dither.motion==="shimmer"||n.dither.motion==="drift"&&n.dither.amount>0&&!Ji.has(n.dither.algorithm))}function ai(n){return n.motion.type!=="none"&&(n.motion.amount??1)>0}var Zi=/^[\\u1100-\\u115f\\u2e80-\\ua4cf\\uac00-\\ud7a3\\uf900-\\ufaff\\ufe30-\\ufe4f\\uff00-\\uff60\\uffe0-\\uffe6]|^[\\u{20000}-\\u{3fffd}]/u,oi=n=>Zi.test(n),si='"Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", YuGothic, "Noto Sans JP", "Noto Sans CJK JP", Meiryo, sans-serif';var li={caustics:"sheen",grain:"shimmer",trace:"relight",tidal:"current",weave:"current",breeze:"current",reform:"develop",print:"develop",unfold:"develop"},Ur=[{value:"none",mode:"none",group:"Still",label:"Off",description:"Keep the image still. Hover stays available."},{value:"relight",mode:"relight",group:"Light",label:"Relight",description:"A key light circles the subject and models its own relief, like moving a lamp around a sculpture."},{value:"sheen",mode:"sheen",group:"Light",label:"Specular sweep",description:"One slow pass of light glances across the highlights and follows their form, then rests."},{value:"glow",mode:"glow",group:"Light",label:"Highlight bloom",description:"The brightest areas breathe a soft halo into their surroundings. Shadows stay deep."},{value:"shimmer",mode:"shimmer",group:"Light",label:"Glints",description:"Sparse glints on bright fine detail, like light on water, metal or an eye. Everything else holds still."},{value:"parallax",mode:"parallax",group:"Depth",label:"Parallax",description:"A slow camera drift: the subject moves against its background, read from the photo\\u2019s own depth cues."},{value:"push",mode:"push",group:"Depth",label:"Slow push",description:"A gentle push toward the subject and back, with nearer areas moving slightly more."},{value:"focus",mode:"focus",group:"Depth",label:"Focus pull",description:"Focus racks from the subject to the background and back; the characters soften out of focus."},{value:"mist",mode:"mist",group:"Atmosphere",label:"Mist",description:"Soft mist drifts through the distance and plain areas, leaving the subject clear."},{value:"current",mode:"current",group:"Atmosphere",label:"Drift",description:"Water swells and glints, falls stream down, sky and clouds drift slowly, like a cinemagraph. Subjects and buildings hold still."},{value:"develop",mode:"develop",group:"Reveal",label:"Develop",description:"The image holds, fades, then develops back in from its highlights to its shadows, like a print in the tray."}];function ci(n){let t=n&&Object.prototype.hasOwnProperty.call(li,n)?li[n]:n;return Ur.find(e=>e.value===t||e.mode===t)?.mode??"none"}var je=n=>Math.max(0,Math.min(1,n)),Yt=(n,t,e)=>{let r=je((e-n)/(t-n));return r*r*(3-2*r)},or=(n,t)=>{let e=52.9829189*((n*.06711056+t*.00583715)%1);return e-Math.floor(e)};function Hr(n,t,e,r,i,a=.5,o,l=0){if(i[0]=i[1]=i[2]=0,i[3]=1,n==="none")return i;a=je(a);let s=o?o[l]:a,h=o?o[l+1]:.5+.5*je(1-Math.hypot(t-.5,e-.55)*2),f=o?o[l+2]:Yt(.55,1,a)**2,u=o?o[l+3]:.5,m=o?o[l+4]:0,d=o?o[l+5]:0,c=r*Math.PI/6,b=(r%12+12)%12,g=Yt(0,.12,Math.min(t,1-t,e,1-e));if(n==="relight"){let v=c+.6,x=Math.cos(v),S=Math.sin(v),A=Math.max(-1,Math.min(1,m*x+d*S))+(x*(t-.5)+S*(e-.5))*.35;i[2]=A*.2*(.3+.7*Yt(.04,.3,s)*(1-.6*Yt(.82,1,a)))}else if(n==="sheen"){let v=-.35+1.9*Yt(0,8,b),x=(t*.75+e*.45)/1.2+(m*.75+d*.45)*.05,S=Math.exp(-(((x-v)/.12)**2));i[2]=S*Yt(.3,.8,s)*(1-.5*Yt(.9,1,a))*.45}else if(n==="glow"){let v=.5-.5*Math.cos(c),x=1-.8*v;i[2]=.2*Yt(x-.3,x+.02,f)*Math.sqrt(f)*(1-.65*a)+.05*v*Yt(.6,.95,a)}else if(n==="shimmer"){let v=or(Math.floor(t*160),Math.floor(e*100))*Math.PI*2,x=Math.pow(.5+.5*Math.cos(c*2+v),28);i[2]=x*Yt(.5,.88,a)*(.35+.65*Yt(.1,.55,u))*.42}else if(n==="parallax"){let v=h-.45;i[0]=v*16*Math.sin(c)*g,i[1]=v*7*Math.sin(c*2)*g}else if(n==="push"){let v=.045*(.5-.5*Math.cos(c))*(.7+.6*h)*960,x=o?o[l+6]:.5,S=o?o[l+7]:.5;i[0]=(t-x)*v,i[1]=(e-S)*v}else if(n==="focus"){let v=Math.sin(c),x=v*v*Yt(.35,.85,v>=0?1-h:h);i[2]=(s-a)*x*.75}else if(n==="mist"){let v=Math.pow(1-h,1.5)*(1-.6*u),x=Math.sin(t*4.1-c+Math.sin(e*3.3+c)*.9)*.5+Math.sin(t*7.3+e*2.1-c*2+Math.sin(t*2.7-e*5.1+c)*1.1)*.3+Math.sin(e*5.7-t*1.9+c)*.2;i[2]=Yt(-.3,.9,x)*v*.16*(1-.55*a)}else if(n==="current"){let v=o?.[l+8]??0,x=o?.[l+9]??0,S=o?.[l+10]??0,A=Yt(0,.06,Math.min(t,1-t,e,1-e)),k=o?0:(1-.4*u)*(1-.8*h)*g,U=H=>e*14-H+Math.sin(t*3+H)*1.5,Y=H=>e*16+t*2-H,I=H=>e*29-t*3-H*2,P=H=>t*1.7+e*2.3-H,M=H=>e*26+Math.sin(t*40)*1.5-H*2;i[0]=(Math.sin(U(c))-Math.sin(U(0))+(Math.sin(t*5-e*3+c)-Math.sin(t*5-e*3))*.43)*7*k+((Math.sin(Y(c))-Math.sin(Y(0)))*3.5+(Math.sin(I(c))-Math.sin(I(0)))*1.5)*v*A+(Math.sin(P(c))-Math.sin(P(0)))*5*x*A,i[1]=(Math.sin(t*11+c)-Math.sin(t*11))*2*k+(Math.cos(Y(c))-Math.cos(Y(0)))*.8*v*A+(Math.sin(M(c))-Math.sin(M(0)))*12*S*A;let X=Math.pow(.5+.5*Math.cos(c*2+t*9-e*4+or(Math.floor(t*160),Math.floor(e*100))*6.2831853),24)-Math.pow(.5+.5*Math.cos(t*9-e*4+or(Math.floor(t*160),Math.floor(e*100))*6.2831853),24);i[2]=(Math.cos(U(c))-Math.cos(U(0)))*.03*k+(X*Yt(.5,.85,a)*.3+(Math.cos(Y(c))-Math.cos(Y(0)))*.025)*v*A+(Math.cos(M(c))-Math.cos(M(0)))*.08*S*A}else if(n==="develop"){let v=Yt(7,8.5,b),x=je((b-8.5)/3.5),S=b<8.5?1-v:Yt(0,1,(x*1.45-(1-a)+(or(Math.floor(t*160),Math.floor(e*100))-.5)*.06)/.3);i[2]=-(1-S)*.3,i[3]=1-(1-S)*.9}return i}var ui=n=>n==="relight"||n==="sheen"||n==="glow"||n==="shimmer"||n==="mist";function hi(n){let t=Math.floor(n),e=Math.max(0,Math.min(1,(n-t-.2)/.6));return t+e*e*(3-2*e)}function Or(n,t,e,r,i,a){return a[0]=hi(Math.max(0,Math.min(r-1,t-n[0]/960*r))),a[1]=hi(Math.max(0,Math.min(i-1,e-n[1]/960*i))),a}function Nr(n,t){let e=Math.max(0,Math.min(2,Number.isFinite(t)?t:1));return n[0]*=e,n[1]*=e,n[2]*=e,n[3]=je(1+(n[3]-1)*e),n}var Gr=n=>n==="subject"||n==="outside"?n:"all";function Pt(n,t,e,r,i){if(!(i<1))for(let a=0;a<2;a++){for(let o=0;o<r;o++){let l=0,s=o*e;for(let h=-i;h<=i;h++)l+=n[s+Math.max(0,Math.min(e-1,h))];for(let h=0;h<e;h++)t[s+h]=l/(i*2+1),l+=n[s+Math.min(e-1,h+i+1)]-n[s+Math.max(0,h-i)]}for(let o=0;o<e;o++){let l=0;for(let s=-i;s<=i;s++)l+=t[Math.max(0,Math.min(r-1,s))*e+o];for(let s=0;s<r;s++)n[s*e+o]=l/(i*2+1),l+=t[Math.min(r-1,s+i+1)*e+o]-t[Math.max(0,s-i)*e+o]}}}var zr=new Float32Array(0);function sr(n,t,e,r,i){let a=t*e,o=i&&i.width===t&&i.height===e?i:{width:t,height:e,subject:new Float32Array(a),depth:new Float32Array(a),key:"none"},{subject:l,depth:s}=o,h=0;for(let c=0;c<a;c++)n[c*4+3]<250&&h++;let f=c=>(n[c*4]*.2126+n[c*4+1]*.7152+n[c*4+2]*.0722)/255,u="none",m=0;if(h>a*.01)u="alpha";else if(r)u="mask";else{let c=0,b=0,g=0,v=Math.max(1,Math.round(Math.min(t,e)*.03));for(let S=0;S<e;S++)for(let A=0;A<t;A++){if(A>=v&&S>=v&&A<t-v&&S<e-v)continue;let k=f(S*t+A);c+=k,b+=k*k,g++}m=c/Math.max(1,g),Math.sqrt(Math.max(0,b/Math.max(1,g)-m*m))<.07&&(u="ground")}for(let c=0;c<a;c++){let b=n[c*4+3]/255,g=f(c),v=1;if(u==="alpha")v=b;else if(u==="ground"){let x=Math.max(0,Math.min(1,(Math.abs(g-m)-.035)/.12));v=x*x*(3-2*x)}l[c]=v*(r?Math.max(0,Math.min(1,r[c])):1),s[c]=g*b}o.key=u,zr.length<a&&(zr=new Float32Array(a));let d=zr;return Pt(l,d,t,e,Math.max(1,Math.round(Math.min(t,e)*.02))),Pt(s,d,t,e,Math.max(1,Math.round(Math.min(t,e)*.035))),o}function mi(n,t,e="ground"){return e==="none"?1:n==="subject"?t:n==="outside"?1-t:1}function fi(n,t,e,r){let i=n[t],a=n.width,o=n.height,l=Math.max(0,Math.min(a-1.001,e*(a-1))),s=Math.max(0,Math.min(o-1.001,r*(o-1))),h=Math.floor(l),f=Math.floor(s),u=l-h,m=s-f,d=f*a+h,c=Math.min(o-1,f+1)*a+h,b=h+1<a?1:0;return(i[d]*(1-u)+i[d+b]*u)*(1-m)+(i[c]*(1-u)+i[c+b]*u)*m}var Fe=11,Qt=n=>Math.max(0,Math.min(1,n)),j=(n,t,e)=>{let r=Qt((e-n)/(t-n));return r*r*(3-2*r)};function ae(n,t,e=256){let r=0;for(let l=0;l<n.length;l++)n[l]>r&&(r=n[l]);if(r<=0)return 0;let i=new Uint32Array(e);for(let l=0;l<n.length;l++)i[Math.min(e-1,Math.floor(Math.max(0,n[l])/r*e))]++;let a=0,o=n.length*t;for(let l=0;l<e;l++)if(a+=i[l],a>=o)return(l+1)/e*r;return r}var Qi=12e3,Xr=class{constructor(t){this.n=t;this.arrays=[];this.next=0}take(t){this.next===this.arrays.length&&this.arrays.push(new Float32Array(this.n));let e=this.arrays[this.next++];return t?e.set(t):e.fill(0),e}reset(){this.next=0}},lr=null;function $i(n,t,e,r,i,a,o,l,s){let h=i*a,f=s.take(),u=y=>(we(y,f,i,a,o),y),m=(y,R)=>{let q=s.take();for(let G=0;G<h;G++)q[G]=y[G]*R[G];return u(q)},d=u(s.take(t)),c=u(s.take(e)),b=u(s.take(r)),g=u(s.take(n)),v=m(t,t),x=m(t,e),S=m(t,r),A=m(e,e),k=m(e,r),U=m(r,r),Y=m(t,n),I=m(e,n),P=m(r,n),M=s.take(),X=s.take(),H=s.take(),K=s.take();for(let y=0;y<h;y++){let R=Y[y]-d[y]*g[y],q=I[y]-c[y]*g[y],G=P[y]-b[y]*g[y],C=v[y]-d[y]*d[y]+l,E=x[y]-d[y]*c[y],w=S[y]-d[y]*b[y],F=A[y]-c[y]*c[y]+l,B=k[y]-c[y]*b[y],Z=U[y]-b[y]*b[y]+l,et=F*Z-B*B,N=w*B-E*Z,tt=E*B-w*F,dt=C*Z-w*w,lt=E*w-C*B,St=C*F-E*E,Et=C*et+E*N+w*tt,Dt=Math.abs(Et)>1e-12?1/Et:0;M[y]=(et*R+N*q+tt*G)*Dt,X[y]=(N*R+dt*q+lt*G)*Dt,H[y]=(tt*R+lt*q+St*G)*Dt,K[y]=g[y]-M[y]*d[y]-X[y]*c[y]-H[y]*b[y]}u(M),u(X),u(H),u(K);for(let y=0;y<h;y++)n[y]=M[y]*t[y]+X[y]*e[y]+H[y]*r[y]+K[y]}function we(n,t,e,r,i){let a=i*2+1;for(let o=0;o<r;o++){let l=o*e,s=0;for(let h=-i;h<=i;h++)s+=n[l+Math.max(0,Math.min(e-1,h))];for(let h=0;h<e;h++)t[l+h]=s/a,s+=n[l+Math.min(e-1,h+i+1)]-n[l+Math.max(0,h-i)]}for(let o=0;o<e;o++){let l=0;for(let s=-i;s<=i;s++)l+=t[Math.max(0,Math.min(r-1,s))*e+o];for(let s=0;s<r;s++)n[s*e+o]=l/a,l+=t[Math.min(r-1,s+i+1)*e+o]-t[Math.max(0,s-i)*e+o]}}function qr(n,t,e,r,i,a,o){let l=e*r,s=o.take(),h=o.take(t),f=o.take(n),u=o.take(),m=o.take();for(let d=0;d<l;d++)u[d]=t[d]*t[d],m[d]=t[d]*n[d];we(h,s,e,r,i),we(f,s,e,r,i),we(u,s,e,r,i),we(m,s,e,r,i);for(let d=0;d<l;d++){let c=(m[d]-h[d]*f[d])/(u[d]-h[d]*h[d]+a);u[d]=c,m[d]=f[d]-c*h[d]}we(u,s,e,r,i),we(m,s,e,r,i);for(let d=0;d<l;d++)n[d]=u[d]*t[d]+m[d]}function Br(n,t,e,r,i,a=2){for(let o=0;o<a;o++){for(let l=0;l<r;l++)for(let s=0;s<e;s++){let h=l*e+s,f=n[h];s>0&&(f=Math.max(f,Math.min(t[h],n[h-1]*i))),l>0&&(f=Math.max(f,Math.min(t[h],n[h-e]*i),s>0?Math.min(t[h],n[h-e-1]*i):0,s<e-1?Math.min(t[h],n[h-e+1]*i):0)),n[h]=f}for(let l=r-1;l>=0;l--)for(let s=e-1;s>=0;s--){let h=l*e+s,f=n[h];s<e-1&&(f=Math.max(f,Math.min(t[h],n[h+1]*i))),l<r-1&&(f=Math.max(f,Math.min(t[h],n[h+e]*i),s>0?Math.min(t[h],n[h+e-1]*i):0,s<e-1?Math.min(t[h],n[h+e+1]*i):0)),n[h]=f}}}function hr(n,t,e,r,i){for(let a=0;a<r;a++)for(let o=0;o<e;o++){let l=1;for(let s=Math.max(0,o-i);s<=Math.min(e-1,o+i);s++)l=Math.min(l,n[a*e+s]);t[a*e+o]=l}for(let a=0;a<r;a++)for(let o=0;o<e;o++){let l=1;for(let s=Math.max(0,a-i);s<=Math.min(r-1,a+i);s++)l=Math.min(l,t[s*e+o]);n[a*e+o]=l}}function tn(n,t,e,r,i){let a=e*r,o=Math.min(e,r),l=i.take(),s=i.take(),h=i.take(),f=i.take(),u=i.take();for(let p=0;p<a;p++){let W=n[p*4+3]/255;u[p]=W,l[p]=t[p*4]/255*W,s[p]=t[p*4+1]/255*W,h[p]=t[p*4+2]/255*W,f[p]=(n[p*4]*.299+n[p*4+1]*.587+n[p*4+2]*.114)/255*W}let m=i.take(),d=(p,W)=>{let T=i.take(p);return Pt(T,m,e,r,W),T},c=Math.max(2,Math.round(o*.04)),b=Math.max(c+2,Math.round(o*.12)),g=Math.max(2,Math.round(o*.05)),v=d(f,1),x=d(f,c),S=d(f,b),A=i.take(),k=i.take(),U=i.take(),Y=i.take(),I=i.take();for(let p=0;p<r;p++)for(let W=0;W<e;W++){let T=p*e+W;A[T]=Math.abs(f[T]-v[T]),k[T]=Math.abs(v[T]-x[T]),U[T]=Math.abs(x[T]-S[T]),Y[T]=Math.abs(f[p*e+Math.min(e-1,W+1)]-f[p*e+Math.max(0,W-1)]),I[T]=Math.abs(f[Math.min(r-1,p+1)*e+W]-f[Math.max(0,p-1)*e+W])}Pt(A,m,e,r,g),Pt(k,m,e,r,g),Pt(U,m,e,r,g),Pt(Y,m,e,r,2),Pt(I,m,e,r,2);let P=Math.max(.01,ae(A,.9)+ae(k,.9)),M=d(l,1),X=d(s,1),H=d(h,1),K=i.take(),y=i.take(),R=i.take(),q=0;for(let p=0;p<a;p++){let W=M[p],T=X[p],Q=H[p],V=Math.max(W,T,Q),At=Math.min(W,T,Q),Rt=V-At;R[p]=V,y[p]=V>.001?Rt/V:0,q+=Rt;let Ht=0;Rt>1e-4&&(Ht=V===W?((T-Q)/Rt+6)%6:V===T?(Q-W)/Rt+2:(W-T)/Rt+4),K[p]=Ht*60}let G=j(.02,.07,q/a),C=Math.max(2,Math.round(r*.06)),E=new Float32Array(r);for(let p=0;p<r;p++){let W=0;for(let T=0;T<e;T++)W+=A[p*e+T]+k[p*e+T];E[p]=W/e}let w=.5,F=0;for(let p=Math.max(C,Math.round(r*.12));p<=Math.min(r-C,Math.round(r*.88));p++){let W=0,T=0,Q=0,V=0;for(let nt=0;nt<e;nt++){let xt=0,bt=0,_t=0,zt=0,wt=0,jt=0;for(let mt=1;mt<=C;mt++){let ot=(p-mt)*e+nt,Ut=(p+mt-1)*e+nt;xt+=M[ot],bt+=X[ot],_t+=H[ot],zt+=M[Ut],wt+=X[Ut],jt+=H[Ut]}let Ft=(Math.abs(xt-zt)+Math.abs(bt-wt)+Math.abs(_t-jt))/C;W+=Ft,T+=Ft>.12?1:0}let At=Math.max(2,Math.round(r*.15)),Rt=Math.max(0,p-At),Ht=Math.min(r,p+At);for(let nt=Rt;nt<p;nt++)Q+=E[nt];for(let nt=p;nt<Ht;nt++)V+=E[nt];Q/=p-Rt,V/=Ht-p;let _=j(-.05,.3,(V-Q)/(V+Q+1e-4)),$=j(.08,.35,W/e)*(T/e)*_;$>F&&(F=$,w=p/r)}let B=j(.15,.45,F),Z=i.take(),et=i.take(),N=i.take();for(let p=0;p<a;p++)Z[p]=Math.min(l[p],s[p],h[p]);hr(Z,m,e,r,1),Pt(Z,m,e,r,c);for(let p=0;p<a;p++)et[p]=k[p]+U[p];let tt=0,dt=0,lt=0;for(let p=0;p<a;p++)tt+=M[p],dt+=X[p],lt+=H[p];tt/=a,dt/=a,lt/=a;let St=d(M,c),Et=d(X,c),Dt=d(H,c),Tt=d(M,b),yt=d(X,b),re=d(H,b);for(let p=0;p<a;p++){let W=Math.hypot(St[p]-tt,Et[p]-dt,Dt[p]-lt),T=Math.hypot(St[p]-Tt[p],Et[p]-yt[p],Dt[p]-re[p]);N[p]=(W+T*1.5)*(.4+.6*y[p]*G+.4*(1-G))}let ct=i.take(),$t=i.take(),pe=i.take(),kt=i.take(),D=i.take(),z=i.take(),O=i.take(),rt=i.take(),J=i.take(),pt=i.take();for(let p=0;p<r;p++)for(let W=0;W<e;W++)pt[p*e+W]=Math.abs(f[Math.min(r-1,p+1)*e+W]-f[Math.max(0,p-1)*e+W]);Pt(pt,m,e,r,1);for(let p=0;p<r;p++)for(let W=0;W<e;W++){let T=p*e+W,Q=(p+.5)/r,V=K[T],At=y[T]*G,Rt=R[T],Ht=A[T]+k[T],_=j(175,200,V)*(1-j(250,275,V))*j(.08,.25,At),$=(1-j(45,65,V)+j(290,330,V))*j(.2,.45,At)*j(.3,.55,Rt),nt=(1-j(.15,.35,At))*j(.45,.7,Rt)*B,xt=(1-j(.08,.2,Rt))*B,bt=B>.3?1-j(w,w+.1,Q):1-j(.4,.8,Q),_t=1-j(.02,.06,Ht),zt=1-j(.03,.09,Ht);$t[T]=Math.max(_*_t,xt*.7*(1-j(.008,.025,Ht)),$*zt*.9)*bt,pe[T]=Math.max($t[T],nt*_t*bt),ct[T]=p===0?$t[T]:0,kt[T]=j(150,172,V)*(1-j(232,250,V))*j(.25,.45,At),O[T]=j(1.3,2.2,(Y[T]+.004)/(I[T]+.004))*j(.35,.55,v[T])*(1-j(.1,.18,y[T]*G))*j(.025,.07,Ht)*j(.025,.045,pt[T]);let wt=1-j(.18,.4,At),jt=j(.55,.8,Rt)*j(.05,.12,Ht);D[T]=Math.max(kt[T],wt*.85,jt*.8)}Br(ct,$t,e,r,.995,1),Br(ct,pe,e,r,.8,1);let Mt=0;for(let p=0;p<a;p++)Mt+=ct[p];let Lt=Mt>a*.04&&B>.3;if(Lt)for(let p=0;p<r;p++)for(let W=0;W<e;W++)kt[p*e+W]*=j(w,w+.05,(p+.5)/r);if(Lt){let p=i.take(),W=i.take(),T=i.take();for(let _=0;_<a;_++)p[_]=St[_]*.299+Et[_]*.587+Dt[_]*.114;for(let _=0;_<r;_++)for(let $=0;$<e;$++)W[_*e+$]=v[Math.min(r-1,_+1)*e+$]-v[Math.max(0,_-1)*e+$];let Q=new Uint8Array(a);for(let _=1;_<r-1;_++)for(let $=0;$<e;$++){let nt=Math.abs(W[_*e+$]),xt=nt>.03;for(let bt=-3;bt<=3&&xt;bt++)bt&&_+bt>=0&&_+bt<r&&Math.abs(W[(_+bt)*e+$])>nt&&(xt=!1);Q[_*e+$]=xt?1:0}let V=(_,$,nt,xt=!0)=>{let bt=St[$]+Et[$]+Dt[$]+.05,_t=St[nt]+Et[nt]+Dt[nt]+.05,zt=Math.abs(St[$]/bt-St[nt]/_t)+Math.abs(Et[$]/bt-Et[nt]/_t)+Math.abs(Dt[$]/bt-Dt[nt]/_t),wt=Math.min(Math.abs(K[$]-K[nt]),360-Math.abs(K[$]-K[nt])),jt=Math.max(1-j(.1,.25,zt),(1-j(15,35,wt))*j(.15,.3,Math.min(y[$],y[nt]))),Ft=Math.max(j(2,3,(I[$]+.004)/(Y[$]+.004))*j(.015,.04,A[$]+k[$])*j(.4,.55,A[$]/(A[$]+k[$]+1e-4)),1-j(.12,.25,p[$]));return jt*(xt?Ft:1)*(1-j(p[nt]*.82+.02,p[nt]*1.02+.05,p[$]))},At=0,Rt=0;for(let _=Math.max(3,Math.round(r*Math.max(.25,w)));_<Math.round(r*.88);_++){let $=0;for(let xt=0;xt<e;xt++)(Q[(_-1)*e+xt]||Q[_*e+xt]||Q[(_+1)*e+xt])&&$++;if($<e*.5)continue;let nt=0;for(let xt=_+1;xt<Math.min(r,2*_);xt++)for(let bt=0;bt<e;bt++)nt+=V(_,xt*e+bt,(2*_-xt)*e+bt);nt>Rt&&(Rt=nt,At=_)}let Ht=j(.05,.1,Rt/a);if(Ht>0)for(let _=At+1;_<Math.min(r,2*At);_++)for(let $=0;$<e;$++){let nt=_*e+$;rt[nt]=V(At,nt,(2*At-_)*e+$)*Ht,J[nt]=V(At,nt,(2*At-_)*e+$,!1)*Ht,T[nt]=rt[nt]}Pt(T,m,e,r,1);for(let _=0;_<a;_++)rt[_]=Math.max(rt[_],T[_]),kt[_]=Math.max(kt[_],rt[_])}let Xt=d(kt,b);for(let p=0;p<a;p++)kt[p]*=j(.15,.35,Xt[p]);let ut=d(kt,c);for(let p=0;p<a;p++){kt[p]*=1-$t[p]*.8;let W=Math.min(Math.abs(K[p]-200),360-Math.abs(K[p]-200));z[p]=j(.28,.45,y[p]*G)*j(55,80,W)*(1-j(.3,.6,J[p]))}let gt=d(z,c);for(let p=0;p<a;p++)z[p]=Math.max(z[p]*(1-(1-j(.15,.3,gt[p]))*j(.55,.7,R[p])*j(.5,.65,y[p])),1-u[p]),D[p]=Math.min(Math.max(D[p],J[p]*.9),Math.max(kt[p],j(.25,.6,ut[p])))*(1-ct[p])*(1-z[p]);Br(kt,D,e,r,.97);let Gt=i.take(O),ie=Math.max(2,Math.round(r*.12));for(let p=0;p<e;p++){let W=0;for(let T=-ie;T<=ie;T++)W+=O[Math.max(0,Math.min(r-1,T))*e+p];for(let T=0;T<r;T++)Gt[T*e+p]=W/(ie*2+1),W+=O[Math.min(r-1,T+ie+1)*e+p]-O[Math.max(0,T-ie)*e+p]}Pt(Gt,m,e,r,1);for(let p=0;p<a;p++)O[p]=j(.2,.45,Gt[p])*j(.2,.5,O[p]+Gt[p]*.5)*(1-ct[p]);qr(ct,f,e,r,Math.max(2,Math.round(o*.04)),.002,i),qr(kt,f,e,r,Math.max(2,Math.round(o*.04)),.002,i),qr(O,f,e,r,Math.max(2,Math.round(o*.03)),.002,i),Pt(z,m,e,r,1);for(let p=0;p<a;p++)ct[p]=j(.3,.7,ct[p])*u[p],O[p]=j(.3,.7,O[p])*u[p]*(1-ct[p]),kt[p]=j(.3,.7,kt[p])*(1-ct[p])*(1-O[p])*(1-j(.15,.4,z[p]));hr(ct,m,e,r,2),hr(kt,m,e,r,2),hr(O,m,e,r,1),Pt(ct,m,e,r,1),Pt(kt,m,e,r,1),Pt(O,m,e,r,1);let Ne=1/Math.max(.02,ae(N,.97)),wr=1/Math.max(.01,ae(et,.9)),Ze=ae(Z,.97),ze=ae(Z,.1),ht=j(.06,.25,Ze-ze),it=i.take();for(let p=0;p<r;p++)for(let W=0;W<e;W++){let T=p*e+W,Q=(W+.5)/e,V=(p+.5)/r,At=Math.max(ct[T],kt[T]),Rt=A[T]+k[T]+U[T],Ht=Qt(((A[T]+k[T]*.6)/(Rt+.004)-.25)/.55)*.6+Qt((A[T]+k[T])/P)*.4,_=j(.04,.35,Rt/P)*(1-At),$=Qt((Z[T]-ze)/Math.max(.05,Ze-ze))*.55+(1-Qt(et[T]*wr))*.25+Qt((H[T]-M[T])*2+.3)*.2*G,nt=ht*j(.12,.35,x[T])*(.4+.6*B),xt=V<w?.45:.45+.55*j(0,1,(V-w)/Math.max(.15,1-w)),bt=B*xt+(1-B)*(.5+(V-.5)*.4),_t=A[T]/(A[T]+k[T]+1e-4),zt=j(.2,.7,(A[T]+k[T])/P)*(.35+.65*B)*(1-At),wt=1-Qt(Math.hypot((Q-.5)*1.2,V-.52)*1.5),jt=Qt(N[T]*Ne)*(.55+.45*wt),Ft=.3*_,mt=.25*nt,ot=.12+.45*B,Ut=.12*zt,ne=.35*(1-.4*B)*(1-At);it[T]=(Ft*Ht+mt*(1-$)+ot*bt+Ut*Qt(1.6-_t*1.6)+ne*jt+.08*.5)/(Ft+mt+ot+Ut+ne+.08)*(1-.85*ct[T])*(1-.45*kt[T]*(1-B))}let ce=sr(n,e,r);if(ce.key!=="none")for(let p=0;p<a;p++)it[p]=ce.subject[p]*.7+it[p]*.3;return Pt(it,m,e,r,Math.max(1,Math.round(o*.03))),$i(it,M,X,H,e,r,Math.max(2,Math.round(o*.07)),.004,i),{depth:it,water:kt,sky:ct,falls:O}}function cr(n,t,e,r,i,a,o){if(t===a&&e===o)return n[i*a+r];let l=Math.max(0,Math.min(t-1,(r+.5)*t/a-.5)),s=Math.max(0,Math.min(e-1,(i+.5)*e/o-.5)),h=Math.min(t-2,Math.floor(l)),f=Math.min(e-2,Math.floor(s)),u=l-h,m=s-f;if(h<0||f<0)return n[Math.round(s)*t+Math.round(l)];let d=f*t+h,c=d+t;return(n[d]*(1-u)+n[d+1]*u)*(1-m)+(n[c]*(1-u)+n[c+1]*u)*m}function di(n,t,e,r,i=n){let a=t*e,o=r?.length===a*Fe?r:new Float32Array(a*Fe);if(!a)return o;let l=Math.min(t,e),s=new Float32Array(a),h=new Float32Array(a),f=new Float32Array(a),u=new Float32Array(a),m=new Float32Array(a),d=new Float32Array(a);for(let C=0;C<a;C++){let E=n[C*4+3]/255;s[C]=(n[C*4]*.299+n[C*4+1]*.587+n[C*4+2]*.114)/255*E}h.set(s),Pt(h,d,t,e,Math.max(1,Math.round(l*.012))),f.set(s),Pt(f,d,t,e,Math.max(1,Math.round(l*.03)));for(let C=0;C<a;C++){u[C]=Math.abs(s[C]-h[C]);let E=Math.max(0,s[C]-.55)/.45;m[C]=E*E}Pt(u,d,t,e,Math.max(1,Math.round(l*.02)));let c=1/Math.max(.02,ae(u,.95));Pt(m,d,t,e,Math.max(1,Math.round(l*.05)));let b=1/Math.max(.03,ae(m,.98)),g=Math.max(1,Math.ceil(Math.sqrt(a/Qi))),v=Math.max(1,Math.floor(t/g)),x=Math.max(1,Math.floor(e/g)),S=v*x,A=n,k=i;if(g>1){let C=new Uint8ClampedArray(S*4),E=i===n?C:new Uint8ClampedArray(S*4);for(let w=0;w<x;w++)for(let F=0;F<v;F++){let B=[0,0,0,0,0,0,0];for(let N=w*g;N<(w+1)*g;N++)for(let tt=F*g;tt<(F+1)*g;tt++){let dt=(N*t+tt)*4;for(let lt=0;lt<4;lt++)B[lt]+=n[dt+lt];if(E!==C)for(let lt=0;lt<3;lt++)B[4+lt]+=i[dt+lt]}let Z=(w*v+F)*4,et=g*g;for(let N=0;N<4;N++)C[Z+N]=B[N]/et;if(E!==C){for(let N=0;N<3;N++)E[Z+N]=B[4+N]/et;E[Z+3]=C[Z+3]}}A=C,k=E}lr?.n!==S&&(lr=new Xr(S)),lr.reset();let{depth:U,water:Y,sky:I,falls:P}=tn(A,k,v,x,lr),M=ae(U,.03),X=ae(U,.97),H=Math.max(.05,X-M),K=0,y=0,R=0,q=new Float32Array(a);for(let C=0;C<e;C++)for(let E=0;E<t;E++){let w=C*t+E,F=w*Fe,B=Qt((cr(U,v,x,E,C,t,e)-M)/H);o[F+1]=B,o[F+8]=Qt(cr(Y,v,x,E,C,t,e)),o[F+9]=Qt(cr(I,v,x,E,C,t,e)),o[F+10]=Qt(cr(P,v,x,E,C,t,e));let Z=B*B*B*(.25+s[w]);K+=(E+.5)/t*Z,y+=(C+.5)/e*Z,R+=Z,q[w]=Math.hypot(f[C*t+Math.min(t-1,E+1)]-f[C*t+Math.max(0,E-1)],f[Math.min(e-1,C+1)*t+E]-f[Math.max(0,C-1)*t+E])}K=R>0?Math.max(.3,Math.min(.7,K/R)):.5,y=R>0?Math.max(.3,Math.min(.7,y/R)):.5;let G=1/Math.max(.004,ae(q,.97));for(let C=0;C<e;C++)for(let E=0;E<t;E++){let w=C*t+E,F=w*Fe,B=(f[C*t+Math.min(t-1,E+1)]-f[C*t+Math.max(0,E-1)])*G,Z=(f[Math.min(e-1,C+1)*t+E]-f[Math.max(0,C-1)*t+E])*G;o[F]=f[w],o[F+2]=Math.min(1,m[w]*b),o[F+3]=Math.min(1,u[w]*c),o[F+4]=Math.max(-1,Math.min(1,-B)),o[F+5]=Math.max(-1,Math.min(1,-Z)),o[F+6]=K,o[F+7]=y}return o}var en=[{value:"none",label:"Off",group:"Still",description:"Keep the artwork still under the pointer."},{value:"trail",label:"Trail",group:"Change characters",description:"A fluid wake changes character density and settles behind your cursor."},{value:"dissolve",label:"Dissolve",group:"Change characters",description:"Erase a soft path through the characters; the image gradually reforms."},{value:"contour",label:"Contour",group:"Change characters",description:"Fine tonal rings trace your path without moving the grid."},{value:"etch",label:"Emboss",group:"Change characters",description:"Press a light-and-shadow impression into the characters; the grid stays fixed."},{value:"ripple",label:"Ripple rings",group:"Change characters",description:"Expanding light-and-shadow rings follow your stroke. Faster movement excites stronger rings; the grid stays still."},{value:"bleed",label:"Ink bleed",group:"Change characters",description:"Ink wells up where the cursor rests, spreads along the paper grain, then dries back."},{value:"water",label:"Water",group:"Move the image",description:"Soft ripples refract the image and settle after your stroke."},{value:"silk",label:"Silk",group:"Move the image",description:"Directional folds follow the movement of your hand."},{value:"vortex",label:"Vortex",group:"Move the image",description:"A swirling wake curls through the image."},{value:"magnetic",label:"Magnetic Pull",group:"Move the image",description:"The image gathers toward your stroke, then relaxes."},{value:"scatter",label:"Scatter",group:"Move the image",description:"Characters scatter in soft drifts from your stroke, then spring back into place."},{value:"elastic",label:"Elastic",group:"Move the image",description:"Push the image with your stroke; it recoils past its rest once, then settles."},{value:"lens",label:"Lens wake",group:"Move the image",description:"A soft magnifying wake brings details closer, then relaxes back into focus."},{value:"smudge",label:"Smudge",group:"Move the image",description:"Drag the image in the direction of your stroke; a smooth, lingering pull settles without a bounce."},{value:"loupe",label:"Loupe",group:"Follow the cursor",description:"A glass loupe glides after the cursor and magnifies what it covers, easing through a soft rim."},{value:"reveal",label:"Reveal",group:"Follow the cursor",description:"A soft spotlight shows the original photograph through the characters."},{value:"repel",label:"Repel",group:"Follow the cursor",description:"Characters part around the cursor and spring back with one soft rebound when it leaves."},{value:"tilt",label:"Tilt",group:"Follow the cursor",description:"The image leans toward the cursor; bright areas sit nearer and move more, like a parallax card."},{value:"haze",label:"Heat haze",group:"Follow the cursor",description:"A rising shimmer bends the characters above the cursor, livelier while you move."}],pi={rake:"silk"},Ee={radius:{label:"Hover size",min:.1,max:1,step:.05,default:.2},strength:{label:"Hover strength",min:0,max:1,step:.05,default:.55},decay:{label:"Linger",min:0,max:1,step:.05,default:.5}},gi={effect:"trail",strength:.55,radius:.2,decay:.5,scope:"all",edgeSafe:!1};function ur(n){if(typeof n=="string")return n in pi?pi[n]:en.some(t=>t.value===n)?n:void 0}var rn=["ascii","blocks","braille","dots","lines","cross","diagonal","diamond","mixed","pixel","mosaic","lego","voxel","disco","dither","hex","led","cmyk",...Dr],nn=["none","bayer2","bayer4","bayer8","bayer16","floyd-steinberg","atkinson","stucki","sierra","sierra-lite","burkes","jarvis","halftone","lines","noise","vertical-lines","diagonal-lines","radial","blue-noise"],an=["source-over","multiply","screen","overlay","soft-light","hard-light","color-dodge","color-burn","hue","saturation","color","luminosity"],mr={original:[],gray4:["#000000","#555555","#aaaaaa","#ffffff"],gray8:["#000000","#242424","#494949","#6d6d6d","#929292","#b6b6b6","#dbdbdb","#ffffff"],rgb8:["#000000","#ff0000","#00ff00","#0000ff","#ffff00","#ff00ff","#00ffff","#ffffff"],cyberpunk:["#08081a","#3c1670","#ed299a","#29dfef","#fff7bf"],pastel:["#393448","#a5b4d4","#9ed9c6","#e7aac1","#f5e8be"],mono:["#080808","#f2f2e8"],asciify:["#080808","#625b38","#a19558","#e8b900"],gameboy:["#0f380f","#306230","#8bac0f","#9bbc0f"],cga:["#000000","#55ffff","#ff55ff","#ffffff"],pico8:["#000000","#1d2b53","#7e2553","#008751","#ab5236","#5f574f","#c2c3c7","#fff1e8","#ff004d","#ffa300","#ffec27","#00e436","#29adff","#83769c","#ff77a8","#ffccaa"],c64:["#000000","#ffffff","#880000","#aaffee","#cc44cc","#00cc55","#0000aa","#eeee77","#dd8855","#664400","#ff7777","#333333","#777777","#aaff66","#0088ff","#bbbbbb"],amber:["#100b00","#5f3b00","#c98014","#ffd17c"],ice:["#081b29","#25586e","#69a6b3","#d9ece7"],risograph:["#f4ebd0","#f2594b","#2853a5","#29232e"],sepia:["#201b17","#6b5039","#b49868","#f6e6c5"],nord:["#2e3440","#4c566a","#88c0d0","#eceff4"],dusk:["#211b35","#654271","#c3788c","#f5c9a3"],forest:["#101f1b","#355747","#87a16f","#e4e3ba"],ocean:["#071b33","#17577f","#3fa7a4","#d9efde"],newsprint:["#191919","#666666","#aaaaaa","#eee9df"],custom:["#0b0b0a","#e6e3da"]},on={version:1,aspectRatio:"original",style:"ascii",cellSize:6,charset:" .:-=+*#%@",colorMode:"accent",ink:"#e6e3da",print:{...rr},crop:{x:.5,y:.5,zoom:1,rotation:0},warps:[],warpEdge:"clamp",backdrop:{mode:"solid",color:"#080808",color2:"#1d1d1b",blur:12,opacity:1},color:{brightness:0,contrast:1,saturation:1,grayscale:0,tint:"#e6e3da",amount:0,blend:"source-over",blackPoint:0,whitePoint:1,gamma:1,shadows:0,highlights:0,curves:{rgb:[[0,0],[1,1]],red:[[0,0],[1,1]],green:[[0,0],[1,1]],blue:[[0,0],[1,1]]},denoise:0,levels:"auto"},dither:{algorithm:"none",palette:"mono",colors:["#080808","#e6e3da"],amount:1,scale:2,threshold:.5,motion:"none",speed:1,direction:45,colorSpace:"rgb"},mask:{enabled:!1,invert:!1,shapes:[]},lights:[],effects:{bloom:0,characterBloom:0,grain:0,dust:0,scanlines:0,crt:0,prism:0,rgbSplit:0,sharpen:0,vignette:0,glitch:0,pixelate:0,blur:0,blurType:"gaussian",angle:0,focus:.5,halftone:0},motion:{type:"none",speed:1,amount:1},hover:{effect:"trail",strength:.55,radius:.2,edgeSafe:!1}},oe=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:{},at=(n,t,e,r)=>typeof n=="number"&&Number.isFinite(n)?Math.min(r,Math.max(e,n)):t,Oe=(n,t)=>typeof n=="string"&&/^#[\\da-f]{6}$/i.test(n)?n:t,ee=(n,t,e)=>t.includes(n)?n:e;function fr(n={}){let t=oe(n),e=on;if(t.version!==void 0&&t.version!==1)throw new Error("Unsupported studio settings version. Update asciify-engine.");let r=oe(t.crop),i=oe(t.backdrop),a=oe(t.color),o=oe(t.dither),l=oe(t.mask),s=oe(t.effects),h=oe(t.motion),f=oe(t.hover),u={...e.effects};for(let d of["bloom","characterBloom","grain","dust","scanlines","crt","prism","rgbSplit","sharpen","vignette","glitch","pixelate","halftone"])u[d]=at(s[d],0,0,1);u.blur=at(s.blur,0,0,24),u.blurType=ee(s.blurType,["gaussian","directional","radial","progressive"],e.effects.blurType),u.angle=at(s.angle,0,-180,180),u.focus=at(s.focus,.5,0,1);let m=2048;return{version:1,aspectRatio:ee(t.aspectRatio,["original","16:9","9:16","1:1","4:3","3:4","21:9"],"original"),style:ee(t.style,rn,e.style),cellSize:at(t.cellSize,e.cellSize,We(String(t.style))||["pixel","mosaic","lego","voxel","disco","dots","hex","led","cmyk"].includes(String(t.style))?1:3,60),charset:typeof t.charset=="string"&&t.charset.length?Array.from(t.charset).slice(0,128).join(""):e.charset,colorMode:ee(t.colorMode,["accent","source","gray"],e.colorMode),ink:Oe(t.ink,e.ink),print:ir(t.print),warps:Pr(t.warps),warpEdge:ee(t.warpEdge,["clamp","transparent"],"clamp"),crop:{x:at(r.x,.5,0,1),y:at(r.y,.5,0,1),zoom:at(r.zoom,1,1,5),rotation:Math.round(at(r.rotation,0,-360,360)/90)*90},backdrop:{mode:ee(i.mode,["solid","transparent","source","blurred","gradient"],e.backdrop.mode),color:Oe(i.color,e.backdrop.color),color2:Oe(i.color2,e.backdrop.color2),blur:at(i.blur,12,0,32),opacity:at(i.opacity,1,0,1)},color:{brightness:at(a.brightness,0,-1,1),contrast:at(a.contrast,1,0,3),saturation:at(a.saturation,1,0,3),grayscale:at(a.grayscale,0,0,1),tint:Oe(a.tint,e.color.tint),amount:at(a.amount,0,0,1),blend:ee(a.blend,an,e.color.blend),blackPoint:at(a.blackPoint,0,0,.99),whitePoint:Math.max(at(a.blackPoint,0,0,.99)+1/255,at(a.whitePoint,1,1/255,1)),gamma:at(a.gamma,1,.25,4),shadows:at(a.shadows,0,-1,1),highlights:at(a.highlights,0,-1,1),curves:Qr(a.curves),denoise:at(a.denoise,0,0,1),levels:a.levels==="none"?"none":"auto"},dither:{algorithm:ee(o.algorithm,nn,"none"),palette:typeof o.palette=="string"&&Object.prototype.hasOwnProperty.call(mr,o.palette)?o.palette:"mono",colors:Array.isArray(o.colors)&&o.colors.length>=2?o.colors.slice(0,32).map(d=>Oe(d,"#000000")):[...e.dither.colors],amount:at(o.amount,1,0,2),scale:Math.round(at(o.scale,2,1,12)),threshold:at(o.threshold,.5,0,1),motion:ee(o.motion,["none","drift","shimmer"],"none"),speed:at(o.speed,1,.1,3),direction:at(o.direction,45,-180,180),colorSpace:ee(o.colorSpace,["rgb","luminance"],"rgb")},mask:{enabled:l.enabled===!0,invert:l.invert===!0,shapes:Array.isArray(l.shapes)?l.shapes.slice(0,64).map(d=>{let c=oe(d),b=ee(c.kind,["rectangle","ellipse","brush"],"rectangle"),g=b==="brush"&&Array.isArray(c.points)?c.points.slice(0,m).map(v=>Array.isArray(v)?[Math.round(at(v[0],0,0,1)*1e4)/1e4,Math.round(at(v[1],0,0,1)*1e4)/1e4]:[0,0]):[];return m-=g.length,{kind:b,x:at(c.x,0,0,1),y:at(c.y,0,0,1),width:at(c.width,.5,0,1),height:at(c.height,.5,0,1),size:at(c.size,.05,.005,.5),points:g}}):[]},lights:Array.isArray(t.lights)?t.lights.slice(0,4).map(d=>{let c=oe(d);return{x:at(c.x,.5,0,1),y:at(c.y,.5,0,1),radius:at(c.radius,.3,.02,1),intensity:at(c.intensity,.5,0,1),color:Oe(c.color,"#ffffff")}}):[],effects:u,motion:{type:ee(typeof h.type=="string"?ci(h.type):h.type,Ur.map(d=>d.mode),"none"),speed:at(h.speed,1,.1,3),amount:at(h.amount,1,0,2)},hover:{effect:ur(f.effect)??gi.effect,strength:at(f.strength,Ee.strength.default,Ee.strength.min,Ee.strength.max),radius:at(f.radius,Ee.radius.default,Ee.radius.min,Ee.radius.max),edgeSafe:f.edgeSafe===!0,...Gr(f.scope)!=="all"&&{scope:Gr(f.scope)},...at(f.decay,.5,0,1)!==.5&&{decay:at(f.decay,.5,0,1)}}}}function bi(n,t,e,r,i){let a=Math.abs(i.rotation/90)%2===1,o=a?t:n,l=a?n:t,s=Math.max(e/o,r/l)*i.zoom;return{width:o*s,height:l*s,x:(e-o*s)*i.x,y:(r-l*s)*i.y,scale:s,rotated:a}}function Mi(n,t,e,r=12e3,i=1){let a=Math.max(2,Number.isFinite(n)?n:960),o=Math.max(2,Number.isFinite(t)?t:540),l=Math.max(1,Math.floor(Number.isFinite(r)?r:12e3)),s=Math.max(.01,Number.isFinite(i)?i:1),h=We(e.style)||["dither","pixel","mosaic","lego","voxel","disco","dots","hex","led","cmyk"].includes(e.style)?1:1.65,f=Math.max(1,Math.ceil(Math.sqrt(a*o/(l*h))/s));for(;Math.ceil(a/(f*s))*Math.ceil(o/(f*s*h))>l;)f++;let u=e.style==="dither"?e.dither.scale:e.cellSize,m=Math.max(f,u)*s;return{cell:m,rowHeight:m*h,columns:Math.ceil(a/m),rows:Math.ceil(o/(m*h)),minimum:f,limited:u<f}}var yi="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",vi="bMQYjHDKpjf6EUzN7AC93uOzgXvsNVfHx1l2cu1LpMPvBbbZ10jmCzthLIYkurDmc8GPNX7LCRq/H385DsSvLrkoUnx2Z+Nz5juXJuhKNfT/4jtn78fEmVBCZV8roMCjsH5FUEvRMz5WTMorXOhyw3p4GxnM5TBATt+PDWXajMwr5VUoIuyfd/pLSo8tytjQWAna1yhVUwyQNcWKnlz2aR5JFhhm/2pgEGZO3sAQ0PeODCk7GdxSQU16JowUVw2bfgKAmX+QYdIRkF9yPsIxcdUF/vY5Qxtvh6puMj63SCHKefl9+LYJPb6ZFfgNIWQe+xtjbDJ0ou/ibPhLwYIPfOtDPK1qKiT2znkHQ8pKXz/qquSbb9LZ+oqCdMjOE0OmXRzcBtcW0qrmdeAq1gsK6aCey7ejIX7VadGCyKeEtJ1eLyrGCYu+KZiW1faaq03HMEB2Sw5uF4RAl6Ec41QZ+DBXnBYGdzv5IK9rcKvaIijAOH6R00iPXDF5Rv08tp9gHEqxiLQOF2SlxjMYZbl+RQjhL/szmlz6Nq4SUfluATaV8JRVg23fnsVpsrBaUUmqfSzFklwgf02Su/LcqeX6k+U8wy8eDuonh9OUEx6dVixzFFZGuwCIshlb5KMHaAnD6+M84Vuz9Ann5DgvvOEq2NYE8STkB6WTgdrfI9/wO4o7WbxnIca3EN/mNkx+8+cDE/7sXYMraJAtV/8Wdg0AGr2zJng/R546W+tcffmNMs4Bdwn9KNTf7tbtwsAjhYSyxmazT9fbK8aHDTU6+nKUdlojG3wbiu+AEjZavviMcO4EEdk/7KTHvxdBkjSMJLvCPXrvHIpE+TsViCPqDDjXORobbVuIMdz5BH84RY1WB+p8QS9whP2XN/HoV+/QrpEojjI1pbBJkP2oO+lkrVQkyM5vOKaj3VQEnf1TR9DSy/Kat8N5e71bLtp1Go6OY6jp4cUm18jRRxKXzb58Yjs7/ZTK5MF8mbczqkJYbIvLiVYbwQEJWOxaeIqXj+Qpd72tWm+XvX1NWwspe664GhXKjPAygHpoJ8tidWLv87qlVbgB9ZZZrZA3XXzUg31pqTAifmKzcACi4sciG0mowRKsfTANySXy8CTljZ3zVsGR+9Kb5bkLJNnkBv4qzWKRuPN6ngeYGQRl9MD7KFzMa24ouqSi++0DVNGV60YQkvIN3boARdGp3Cir9IQaDbV0Muwc/Nmuz8tKVxqMgMTGEu3qW8rCiROitOFAL9yLftsFPCdYTSsvam8ZRhXBFjZp6pCVQ45kL8acmpwkVHpINaEMnGLGYsDYllxGhTA7yXPUaIB8xUmIUiI7upaboB7odVTCGzXlPMFd8RNWyv9qbOlNQX9BJtbL3Wls90Q+Cg6/mwxkA62pM0y+f9tH9lokdLyztXiHrh0RhUOldX/rh8xHdN7Dt2eX4QOsrnUK4ieJtz+rMccU6ApaNFfaxhIej/2Js56jfAxIi8ZQBZrWMN1nt3FundztB3WHb5rXixXEIn4WhEXToeEAlYJAOci5UGImY3AmT6E67wHu03A9Rq3rVYFOkORWIMbS8gLUo1FplIT5gJziC4YI/6Fo3oO0q4COanLSpVTqJToJ5pSPh3C0d4V36lR4gGvhHn14NIwEbdRprOHQ+5Qhby2vwiC11A/jldxe3yedXGuAm2ZfsqIZqGOJya9pptzIDygIXI7kJ/24E4swQ6kev8TOi3Y1+JR7hMzfD1+z12dqGWvfX9+4xONEjnsSK27bnETy/7GMlW6gNU0neyt47HYaTBrIgFM46UPYpCLOktP15oKn8kcp1xX0gKApZTS5k81XuNRnx6ZXib8VK917drA1snzpGtmZ44W0kaP+sXWIlG1DKEo2Hc37ZsDNyqPzdiAnqEeeypCHZnkbVAKvAomtHg8GZ2GFWEcbG/+vwTCqfGUgjxC+mT7cLxm9wNJa+tOBb0BRqoNwnmU7bBqIJG5UWDL4cRutOPIQv1bYADM39bQNcEj2TWq+et8/WlkE4gZY0vPOVvtR9mFTxBo30Shl4AQCoCu91vjcr8TEaU3iqQzxOXwpScHW0WUR4vfWrDFDjo5/ev/VGGybCZ67P5nLhD9KpRBi7reh2YnW6Vx5gUEIuL65BE0NO6Iho+EitfJOi+75KfnTdASZ5hPFccWcLfxteQDqMR7EBoyniJJcYAGS94ZvsChbcBs9DdQlaL2iUZwuISTQ1of/u4jgYwzDEDSa1MZkj0UVFYRzKlXjpH4pWuL5gmY2ub25gA+mOyUlvQC8gx3jGureg9ET/KtbCrkM99TcwFXbfxN89CRbvdnSf3KO42B1/zNekY7xvGHAovMWl1Ypp6L7R3Gg+bLovZeAJCQPxXpv+aicuvcyHjRTzSmW/XGnlXUpLqaNyVmS5qYvRuy1M2X/0wKBl4Rk3ZY/IbqYlxHT2PoxFlkN51AV1wRGo0VhxxZWpsJ7WXhG+Fbl4CEl8Dct4rr3ezUCqm4FmH6zDiLQYfzJCF8qkgtBCcbprLRy5rE+zvqcBdeWHPq2/RbsuYm+8vV5v4b3pnOWzsdCQy+/bjTguscQWQNvc4kszaIridF03TeFyIPIAdzOQztUisBxWslJ1jAPaFGTVTgysl2fgDOTqHTi0jMtVg3eJPfDvJXvhe8FTJ3EOAj9LBF6iUDoPWfQBO7WGNg17+AOwxLwrkCX7fKmydrH+ZD8ZC5dQRvyS2C75wk5r1W4flKrwoPny6IlOQ7QiGyF/3N4cHS3GU4aZ/JRfU7PiyxEO972AUpBP6JelmbUu505W266xgUY4Iy5jvMx0yTTteXJ56hX0mYVmL3Fg7HBSeuKLmqVco9WlptuVBLl19HZpA9GY0nF+8bzvKncQ1K1pWCK5sxCoojJ/JvHEhZEo8DtaOkQ1Pcr5Hw0Ef+NVDC2epp/ONcVrBHdXtsma9neJmk1EsS7I0e+PlFCU9nr2dfr8Lj5FQMwZxIT/WcsiN6tSYCm3BGITRgqC3V23Kdau8XsipKIWyArPcnA2wLRRL+GsjUdM/HLWprQfuKysyQr47lTBh+pLVmg59Rr/4Dv3ldcuHm78Yqixc/nbHv3N9XqBsTI36r20+gjqJB7Phs4ark0eHsxMO1Rrt8TFBkxID1mQQ86sYzlc6UchftY0Ld2JvyEn//sjLNt4PYFm8yJJqYz0JhNV9wOCJd9K4xwVMN0ZL2sCGWoLijDBF5PH9la0Cuee5WfD3RZx/YH1UGewvNSzZWM7GkTJhZPw/Sh92bunRFPfsLW8HHe5iB0VmlKEv6neoDJzGS6Bp0chzFq9uSptLFS3vPGi71VlwrTg59LH1h1Q7df6DtWRRe8qK7JcFO3It88nJ6GI+jw8xnpVQ+kH+n2D+a4P2pcf1LuqfBry2T03AYiqDwSPBauqt4eOYYnRfu7aDle9fcxO2rua6kXMedbpUZl9jFnXfQmA8zkMqrAwH1iGvoNZcxpMKT8EPoYxJiDNPcfvMS1Lzb/AMhiRF3dfkyP/aALz16eVVhvNKtklRQtDngZmK/BH2gPxor+igG+5lLYsLHtUq6bAK1Sv/80SDHprsN+wZ7Rb4ma/MYUEgkCUzKw97DE1sje/TZB3LAJUQpqDM4hgOyo57pZvEXoMas0Tdl8YBG9uZ4TY7/fGA5AbqzuU0MM1FSVCM89Ko0toFWgguwM26oVgcKWWiC/hczmbb3Of8Jwt9T3eq3DOn8UcazziZWksddTHVQqrjeN+C0OYrseHiWZPNFGck9dCoiSIE2DeaPQlCD9dtJsijqwKx6uABuRdjpdZ4mAU/c7AxPu7eDRMDYmQ/7dmvsT5RLkmQUbE2pf4YDjwlIopStyAvPrvVICOa5mlvzPWPJUlAQKK3jF/8m3t63JKqmF0lWh7SM9pF+MzAS9r401WUw8SHnXZDj78PFz4xN7v6+qqL1/asmEeUz0ugEEd3OMYSwmAs+6i/YLQTkJafSkhHXQ6TmieT9JoSaMB5MS7jwXFV4OyHdJRtGEawjiUHwtPwqZb+vzFUZjKQhd8fPSCpfI+WFbyUP8KTWFzEjKHySQhIE3uDTD/EFwj32jTn+SG6fFq3NxxR7mK502oL95EB2GLLUS1EDrSU2Ws6ekotZegrT7nbA/6vwINQ8yDUfvH031ByjsRH39xFBQoDZ84dl7NNcgq533iEtqb1DOrw5eY+NhzYIdq1QFXVKGoUxvjI4bTVagGHeSsEBV4zN2lMcnrRHFZ6uhglJ2VS4wP3Cn9cuCJpZMp2gY1YXWrl6LaPm6VO8ufZq9VfdQL0wfH5ssVz0oIHUABc/xQv3XerKCnV8NihZq43gftg7vaZBnRXKhux6cnC2yRPWLfzIVy0QHw1/gkyNC7qxTj1Gfvqk3Mlcq5azqUjEeKJnyRczCOGu2JQ0GMXEZkK6o07T1hQ9ODlju6HfXpkXgm0MfyCV8v0FtUsoQAcM70IFMf5rz11k9dIClW7JJjav+a5qb68X2F/esRmqrX+AbcN/DUP2/sJSJDejEO8tG+7cCBKiFF969dZlqUM/ttSP4FyqhbTQuukZHObxDLK0iGXjb7nBMdh2rQV9iwVbRmGVWL36kX5Gl+HqROkzT/hE73kREASjVop2xDH5gJM1Zo6KthhY9H/n7w477dk2QV1lBuf9SXhQ2sWAhw2cTIkXwii71AI3SKHm4+OEtc07FuiZrS+rElHLMtNfJIs3+RO/kvFnZPPylSgvWgkZSosMLimVyvY9sKLVXtsa/mMTsuFQs0UBY9zfnWRLHFRoRNoHl1QLspYgg2aZtOu1Imc4UvtMbn6emwqSrgCr5VkPxfoDz09Oh/PaCCukZXeqvDLi6H8dvEXiwaEH754BjTUuEEH0hfjOfbrzhifMT8nfcFx7IlybouUPE0zkmZFvn4tfKTpa85SFcKg9xqNDxfVTAEyZwz/VJG84LBq1dmCH6pJ9EhuGkuoTYyc7YNi1Bc1xuWr5G1Jp+83NAnK2cc99DmzZUHDsZ4GEkQoxdCt2UZ0Nmx9TmIv6XDIsa+ER1BgjfyODclit5STjUWV7MNDsP+fhJPj8OkVa7tlL+Zg3GwCMkWCn3c34DGOomVKHN7zP0rSLaTuAafC0XUhjCPTJg48Mn8llLUJpy+UYoknJ1qBhoDpq6eBmeU2giJicY6ytMPd/IWj0VdUweHzoTbgyxJ3oiCbrMLX6IRMik//S0BIbw5cyuJ6i9QceVvjiInvCDbK+glOuOXmG2vkDZyYrUSWdxxZCwhqJBebsuUXvu/lWa0F9HMQ3gxYPt2MpwGDYCnwIIg4MoCd6WQG1rBwjzXC2LcPvpXZD6oqx7F1fLrqlhRSC5YxqS+jAZ40KeYg0ehgwnI6P/7lpXb6/HW1gLBepQYTPR7Z0ZNYAz29PgdRHkRejlXkGybCCPkUVUzoLgd02EqP8mVrnNhSZNu3O16rG7Ss98h504d5J9XF6qz3Kj+Ks+2CM6w5bcSSrc9oNdULE5dSzehxLTRolUHY0d93KD20sGVCa1mk6KiBE8oZ5tsRAHwKoH6sra/ANTiQ8cwAACR+bEtdJx3wGB/uU3gexinPNuIFUO8sucPVkDELU+h2cJFiUTl3Hs1hewECuQ6hpP4NZJER2msg6BOFuVT+mffwD2ywGYt+SLZdxlMGhOYq2BQIgbTZIGdPujDhapTxlc45FgyNfeTLsQltJkqaBUdm3MsomUAlbk3RplalvNOooX8jgW35YKozPAjSXplgK7SKtIkdWeA+d+Yci4FLZz79MvlPfN+YJdp78QTvzgJjdD+hK+0bYW32QwoO5nIzsOMPjNPD9XBDdpOL0TZm5CRwFEZKz4Q5i2MFHC1G7hA2yeI2QfuTEa6Mv9I4zQAwfh/0HfOt8Ew7ohKp4JPyxMp5S84uX8PL1lEOdulfCs7CpzEpuanOBNjqyhG1gTXr/yc/06ppYe15vwVu7/HJttkS/FgpIw5zq8+dYMRsegj6Xu5ybXkfMCU1cL9PRD3NaYwGnh1tgETFG5zrrd6CAYd8JFvrCan8iOW/s8OwvUWvRIkWNsb76EKYUkr72AOOwJC6VoHXhsKdk2D5n1f+LjWGyROdviV4e1CQxNnqJ+toM+pmCNz9+1njCkg6mjr6NJUyCybmLCmD+laigQlZWt/U1Kaor074K6yr/oHScj4Xgwy39QVnv2fd9tbQBmiKStmm8Ktr3/SF+2Z5w9RN7BpOCScGoPFk0QN3bf5QEV/LTr28haXARJtV4MLNWdF+8bh74nyZWqt/CLSALnHHolNBg+FJQWVReuBWSBo40sLEBkaBHvrJDwQjniM14+pi0MJWaxPeEYfPriNM3cGJcm1uKK9ThZSO8IkcuySmhjx8c5Fas3J5e0GLaSxb2KdFvTI8Q3pxGc55h+27vA8oyWTauJkr30wdmr49ahieUtsf76nzSq3QinzKHMumYhFXdO6mjYyToEVGy8BPjyUuulitYOPm38qOJfXiDGqjLeW6oKOD82ysmB7iPkowSzBun+YZj89FcvOro9X4eCQJaTCf7XKccMGjOCt1Jb7aFrk6NjwWe4LbZR61TekI+yRBsDMiAGYR9aIa52doqs+INlFKzwt0AFaWyA3IfM9N0rHU6iiaR6Z1ARvgilIB/Yfq5Oz+L2AXwDUvIUzjD/kB3mexp9Urym91YXgn2OQbvodKW91kEQ/dqdAEdy2HKVhFxqU43PuGOEbFmRRaJKZI2+n5S/khe3MymYF3VLOvl5a0vbDgqz1aVIL13tX1tmO5GmT4sigR3ajt/9NLrYVaJzvlOxmPA0ivqWD4V6noAg9YIAjWQDmOVtxKOIpTXnCU73nue/GwjrwaDP0xtThCBzds62JV+3u0R27gjTxVBGTX4KeZJX+wg0p3ddDalnx0Z3ms+BPZXcEmt7fi5Xn00pEr/GYD4ZRgLh70xQfp0YS4tA3naey9Ijhn6JGZzdljZ9IySGrN4kTo/1X7M58MxWPHrxW5EF1cZisIKSc2/ptQMhXdmJP9EKyjTN9RMmhp6fCvbiH40/m/SXZuA5RUgtatrrI3d11Hs2bxHqNbY8lSLFf4CB8htaR8bvsbTj4fOqud96ChdEI/gVo/EWk4VcGi2lcXogPpgsDB5ZWYpeHmhryB6StEa+5LIgsB0kVeJl2RqUwhec7OLDyg9nu1Lp5NSnjdwwESVlkR34pD/SEn6QprUWNGkuFH+cK/gaDfcS1ziqXPyyO7vB4HR/1OavvIi0MA5Ew+JEm50HNnkkSd2hBlUIHxkANroGZyAue2uSRjiTMpVFCTqydGGqV7myy4CA8dN1nt+RQMB9UNvSb2PoyGZh5Ydn2IXNmnxs7uphL6HGoc6YjkYyGseLrPKM6PTbBfkqWJ7USEbnv7E18iaQrgeK9hxyW3hW7yQil//CYYD08pkpxfQn3xiY81FIenXLqAbaIOgS0KsNg8IY2gizDQr/IqoIA4unPaHhX3SNgzwzUaMUB/8Bn4Np9vDVmdei/ctPFmfRroAA4meRuBOpJInUQdDA2ZGatx3pE9MIxPoaak22IpYuodMZayr9K023Qg4/uMWnLdbN8ANynQVZ8ae9Oj0aTziA50dHrF0gAW+ibh2es1Sf0EioVqtFMVxrPfaX2qMJ+VYlKPj4Vd0BhR5IvPcwoyMgU5beqFgo5xHwSRtCf7/5DXvcQL53ghwLFvi1BS7ToWFWyDYPtwG4zRSuvD/bbGMBzVDF8zkwOgsAF7lzeDJyZ7Ew4lcI2TXSHRhko5UBlrzXRCqnGK+sDkWxKuTh/Of2xAIf0fWNO/eMzyCEOekGUD13lEAfUenxaGyiSIeP2kQAiXAe5BceLPh0CWkzGbsUnHR0JrWSel5fXMQBzL/eq7w6P7lFAkqq8XzHCxvmHbhA6wwjNgm1bAxLjBryB43YlQQ09/BTu6l09kWzpN6NclJHXUqg7NOVJD/+lDHaveVP+erKRilV9eqpZo4RVj6xfYZAwB3hEznYwPIJh4BLVEfyJS9+SjjGKkQ9Xx6FOZbJCCXHfB2nRK7pHO0uPJY4FNcZofhw2uFsbWLAx3FetZz7+uHrx4c+2VWBs/NZb8mhJ4aK1CEbWW2FILPiuWLJFZ+0h/rbNHTP9Uaq3UmxOS5+p0zBYtuuch21kieGsk1+pG9VI5sMBBlod6UxnI8wscykJZYNNOTwst4yhtSxNRhB",Ke=new Uint16Array(4096);for(let n=0;n<Ke.length;n++)Ke[n]=yi.indexOf(vi[n*2])<<6|yi.indexOf(vi[n*2+1]);var Wr=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function sn(n,t,e){let r=0;for(let i=1;i<e;i*=2){let a=(Math.floor(n/i)%2+2)%2,o=(Math.floor(t/i)%2+2)%2;r=r*4+[[0,2],[3,1]][o][a]}return(r+.5)/(e*e)-.5}var ln=new Map([2,4,8,16].map(n=>[n,Float64Array.from({length:n*n},(t,e)=>sn(e%n,Math.floor(e/n),n))])),hn={"floyd-steinberg":[[1,0,7/16],[-1,1,3/16],[0,1,5/16],[1,1,1/16]],atkinson:[[1,0,.125],[2,0,.125],[-1,1,.125],[0,1,.125],[1,1,.125],[0,2,.125]],stucki:[[1,0,8/42],[2,0,4/42],[-2,1,2/42],[-1,1,4/42],[0,1,8/42],[1,1,4/42],[2,1,2/42],[-2,2,1/42],[-1,2,2/42],[0,2,4/42],[1,2,2/42],[2,2,1/42]],sierra:[[1,0,5/32],[2,0,3/32],[-2,1,2/32],[-1,1,4/32],[0,1,5/32],[1,1,4/32],[2,1,2/32],[-1,2,2/32],[0,2,3/32],[1,2,2/32]],"sierra-lite":[[1,0,.5],[-1,1,.25],[0,1,.25]],burkes:[[1,0,8/32],[2,0,4/32],[-2,1,2/32],[-1,1,4/32],[0,1,8/32],[1,1,4/32],[2,1,2/32]],jarvis:[[1,0,7/48],[2,0,5/48],[-2,1,3/48],[-1,1,5/48],[0,1,7/48],[1,1,5/48],[2,1,3/48],[-2,2,1/48],[-1,2,3/48],[0,2,5/48],[1,2,3/48],[2,2,1/48]]},jr=n=>[parseInt(n.slice(1,3),16),parseInt(n.slice(3,5),16),parseInt(n.slice(5,7),16)];function xi(n,t,e,r,i=0){let{algorithm:a,amount:o,threshold:l}=r,s=a==="blue-noise",h=a.startsWith("bayer")?Number(a.slice(5)):0,f=ln.get(h),u=h-1,m=r.colorSpace==="luminance",c=(r.palette==="custom"?r.colors:mr[r.palette]??mr.mono).map(jr),b=hn[a],g=b?new Float32Array(t*3*3):null,v=r.motion==="drift"?i*r.speed*3:0,x=(r.direction??45)*Math.PI/180,S=Math.round(Math.cos(x)*v),A=Math.round(Math.sin(x)*v),k=(I,P)=>(I%P+P)%P,U=c.map(I=>I[0]*.299+I[1]*.587+I[2]*.114),Y=r.motion==="shimmer"?Math.sin(i*r.speed*2)*.15:0;for(let I=0;I<e;I++)for(let P=0;P<t;P++){let M=(I*t+P)*4,X=(I%3*t+P)*3;if(n[M+3]===0){g&&(g[X]=g[X+1]=g[X+2]=0);continue}let H=0,K=s?(Ke[(I-A&63)*64+(P-S&63)]+.5)/Ke.length:0;f?H=f[(I-A&u)*h+(P-S&u)]:a==="noise"?H=Wr(P-S,I-A)-.5:a==="lines"?H=k(I-A,4)/3-.5:a==="vertical-lines"?H=k(P-S,4)/3-.5:a==="diagonal-lines"?H=k(P-S+I-A,4)/3-.5:a==="radial"?H=k(Math.hypot(P-t/2,I-e/2)-v,6)/6-.5:a==="halftone"&&(H=Math.hypot(k(P-S,6)-2.5,k(I-A,6)-2.5)/3.54-.5);let y=(H*o+Y+(.5-l))*128,R=n[M]+y+(g?.[X]??0),q=n[M+1]+y+(g?.[X+1]??0),G=n[M+2]+y+(g?.[X+2]??0),C=0,E=0,w=0;if(c.length){let F=1/0,B=1/0,Z=0,et=0,N=R*.299+q*.587+G*.114;for(let tt=0;tt<c.length;tt++){let dt=c[tt],lt=m?(N-U[tt])**2:(R-dt[0])**2*.299+(q-dt[1])**2*.587+(G-dt[2])**2*.114;lt<F?(s&&(B=F,et=Z,Z=tt),F=lt,[C,E,w]=dt):s&&lt<B&&(B=lt,et=tt)}if(s&&o>0&&Number.isFinite(B)){let tt=c[et],dt=tt[0]-C,lt=tt[1]-E,St=tt[2]-w,Et=U[et]-U[Z],Dt=m?Et*Et:dt*dt*.299+lt*lt*.587+St*St*.114,Tt=m?(N-U[Z])*Et:(R-C)*dt*.299+(q-E)*lt*.587+(G-w)*St*.114,yt=Dt?Math.max(0,Math.min(1,Tt/Dt*o)):0;K<yt&&([C,E,w]=tt)}}else if(s){let F=Math.max(0,Math.min(1,.5+(K-.5)*o));C=Math.floor(R/51+1-F)*51,E=Math.floor(q/51+1-F)*51,w=Math.floor(G/51+1-F)*51}else C=Math.round(R/51)*51,E=Math.round(q/51)*51,w=Math.round(G/51)*51;if(n[M]=C,n[M+1]=E,n[M+2]=w,g&&b){g[X]=g[X+1]=g[X+2]=0;for(let[F,B,Z]of b){let et=P+F;if(et<0||et>=t||I+B>=e)continue;let N=((I+B)%3*t+et)*3;g[N]+=(R-C)*Z*o,g[N+1]+=(q-E)*Z*o,g[N+2]+=(G-w)*Z*o}}}}function Si(n=()=>document.createElement("canvas")){let t=n(),e=t.getContext("webgl",{alpha:!0,premultipliedAlpha:!1,antialias:!1,preserveDrawingBuffer:!0});if(!e)return null;let r=[],i=(m,d)=>{let c=e.createShader(m);if(r.push(c),e.shaderSource(c,d),e.compileShader(c),!e.getShaderParameter(c,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(c)||"Finish shader failed");return c},a=e.createProgram();if(e.attachShader(a,i(e.VERTEX_SHADER,"attribute vec2 p;varying vec2 uv;void main(){uv=(p+1.)*.5;gl_Position=vec4(p,0.,1.);}")),e.attachShader(a,i(e.FRAGMENT_SHADER,\`precision mediump float;varying vec2 uv;uniform sampler2D src;uniform vec2 size;uniform float t,bloom,grain,dust,scanlines,crt,prism,vignette,glitch,pixelate,blur,blurMode,angle,focus,halftone,rgbSplit,sharpen;
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 vec4 sampleAt(vec2 p){if(min(min(p.x,p.y),min(1.-p.x,1.-p.y))<0.)return vec4(0.);return texture2D(src,vec2(p.x,1.-p.y));}
 void main(){vec2 q=uv,c=q-.5;q=c*(1.+dot(c,c)*crt*.25)+.5;
 if(glitch>0.)q.x+=(hash(vec2(floor(q.y*35.),floor(t*5.)))-.5)*.07*glitch*step(.82,hash(vec2(floor(q.y*35.),floor(t*5.)+3.)));
 if(pixelate>0.){vec2 grid=size/(1.+pixelate*20.);q=(floor(q*grid)+.5)/grid;}
 vec4 base=sampleAt(q);float edge=smoothstep(.12,.65,length(c));
 vec2 shift=vec2((prism*3.*edge+rgbSplit*8.)/size.x,prism*edge/size.y);
 if(prism>0.||rgbSplit>0.)base.rgb=vec3(sampleAt(q+shift).r,base.g,sampleAt(q-shift).b);
 vec2 dir=vec2(cos(angle),sin(angle))/size;float amount=blur;
 if(blurMode>1.5&&blurMode<2.5){dir=normalize(c+vec2(.0001))/size;amount*=length(c)*2.;}
 if(blurMode>2.5)amount*=smoothstep(.05,.5,abs(q.y-focus));
 vec4 blurred=base;
 if(amount>0.){blurred=base*.2;for(int i=1;i<=4;i++){float f=float(i)*amount*.35;vec2 off=dir*f;if(blurMode<.5)off=vec2(cos(float(i)*1.57),sin(float(i)*1.57))*amount/size;blurred+=sampleAt(q+off)*.1+sampleAt(q-off)*.1;}}
 vec3 light=vec3(0.);
 // Bloom: a wide golden-angle disc of soft-kneed highlights, screened on, so light spills like halation instead of ghosting glyphs.
 if(bloom>0.){float total=0.;for(int i=0;i<16;i++){float f=float(i);vec2 o=vec2(cos(f*2.39996),sin(f*2.39996))*(2.+f*1.6)/size;vec3 s=sampleAt(q+o).rgb;float w=1./(1.+f*.18);light+=s*smoothstep(.35,.9,max(s.r,max(s.g,s.b)))*w;total+=w;}light*=bloom*3.2/total;}
 vec3 col=1.-(1.-blurred.rgb)*(1.-min(light,vec3(1.)));
 if(sharpen>0.){vec2 px=1./size;vec3 near=sampleAt(q+vec2(px.x,0.)).rgb+sampleAt(q-vec2(px.x,0.)).rgb+sampleAt(q+vec2(0.,px.y)).rgb+sampleAt(q-vec2(0.,px.y)).rgb;col+=(base.rgb*4.-near)*sharpen*.5;}
col*=1.-scanlines*.4*(.5+.5*cos(q.y*size.y*3.14159));
 col*=1.-vignette*smoothstep(.15,.72,length(c));
 // Film grain: soft triangular noise, strongest in the midtones, quiet in deep shadow and paper-white highlights.
 float luma=dot(col,vec3(.299,.587,.114));vec2 g=floor(q*size/1.25)+floor(t*24.)*vec2(7.,13.);
 col+=(hash(g)+hash(g+31.7)-1.)*grain*.17*(.2+3.2*luma*(1.-luma));
 if(dust>0.)col+=step(1.-dust*.002,hash(floor(q*size*.25)+floor(t*2.)))*.4;
 if(halftone>0.)col*=mix(1.,smoothstep(.1,.65,length(fract(q*size/6.)-.5)),halftone);
 gl_FragColor=vec4(clamp(col,0.,1.),blurred.a);}\`)),e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))throw new Error("Finish link failed");e.useProgram(a);let o=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,o),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);let l=e.getAttribLocation(a,"p");e.enableVertexAttribArray(l),e.vertexAttribPointer(l,2,e.FLOAT,!1,0,0);let s=e.createTexture();e.bindTexture(e.TEXTURE_2D,s),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let h=["t","bloom","grain","dust","scanlines","crt","prism","rgbSplit","sharpen","vignette","glitch","pixelate","blur","blurMode","angle","focus","halftone"],f=Object.fromEntries(h.map(m=>[m,e.getUniformLocation(a,m)])),u=e.getUniformLocation(a,"size");return{canvas:t,render(m,d,c,b=1){(t.width!==m.width||t.height!==m.height)&&(t.width=m.width,t.height=m.height,e.viewport(0,0,t.width,t.height)),e.useProgram(a),e.bindTexture(e.TEXTURE_2D,s),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,m),e.uniform2f(u,t.width/b,t.height/b);for(let g of h)e.uniform1f(f[g],g==="t"?c:g==="blurMode"?["gaussian","directional","radial","progressive"].indexOf(d.blurType):g==="angle"?d.angle*Math.PI/180:d[g]??0);return e.drawArrays(e.TRIANGLE_STRIP,0,4),t},destroy(){e.deleteTexture(s),e.deleteBuffer(o),e.deleteProgram(a),r.forEach(m=>e.deleteShader(m)),t.width=t.height=1,e.getExtension("WEBGL_lose_context")?.loseContext()}}}function se(n,t,e){let r=Math.min(n*Math.max(1,e),(1-n)*Math.max(1,e),t*Math.max(1,1/e),(1-t)*Math.max(1,1/e)),i=Math.max(0,Math.min(1,(r-.035)/.105));return i*i*i*(i*(i*6-15)+10)}var dr=class{constructor(t,e){this.edgeSafe=!1;this.rings=new Float64Array(40);this.slot=0;this.clock=0;this.lastRing=-1;this.previous=null;this.alive=!1;this.width=t,this.height=e,this.pixels=new Uint8Array(t*e*4),this.values=new Float32Array(t*e),this.clear()}get active(){return this.alive}clear(){this.rings.fill(0),this.values.fill(0),this.pixels.fill(0);for(let t=0;t<this.pixels.length;t+=4)this.pixels[t]=128;this.previous=null,this.alive=!1,this.slot=0,this.lastRing=-1,this.clock=0}leave(){this.previous=null}move(t,e,r,i){if(!Number.isFinite(t+e+r))return;t=Math.max(0,Math.min(1,t)),e=Math.max(0,Math.min(1,e));let a=Number.isFinite(i)?i/1e3:this.clock,o=this.previous;if(this.previous={x:t,y:e,time:a},!o)return;let l=this.width/this.height,s=Math.hypot((t-o.x)*Math.max(1,l),(e-o.y)*Math.max(1,1/l));if(s<1e-4||this.clock-this.lastRing<1/24)return;let h=s/Math.max(1/240,Math.min(.1,a-o.time||1/60)),f=this.slot*5;this.slot=(this.slot+1)%8,this.rings[f]=t,this.rings[f+1]=e,this.rings[f+2]=0,this.rings[f+3]=Math.min(.9,.26+h*.2),this.rings[f+4]=.035+Math.max(.1,Math.min(1,r))*.13,this.alive=!0,this.lastRing=this.clock}step(t){if(!Number.isFinite(t)||t<=0)return;let e=Math.min(.05,t);if(this.clock+=e,!this.alive)return;this.values.fill(0),this.alive=!1;let r=this.width/this.height,i=Math.max(1,r),a=Math.max(1,1/r);for(let o=0;o<this.rings.length;o+=5){if(!this.rings[o+3])continue;let l=this.rings[o+2]+=e;if(l>2.8){this.rings[o+3]=0;continue}this.alive=!0;let s=this.rings[o+4],h=l*.17,f=this.rings[o+3]*(1-Math.exp(-l*20))*Math.exp(-l*2.5),u=h+s*1.8,m=this.rings[o],d=this.rings[o+1],c=Math.max(0,Math.floor((m-u/i)*(this.width-1))),b=Math.min(this.width-1,Math.ceil((m+u/i)*(this.width-1))),g=Math.max(0,Math.floor((d-u/a)*(this.height-1))),v=Math.min(this.height-1,Math.ceil((d+u/a)*(this.height-1)));for(let x=g;x<=v;x++)for(let S=c;S<=b;S++){let k=(Math.hypot((S/(this.width-1)-m)*i,(x/(this.height-1)-d)*a)-h)/s;Math.abs(k)>1.8||(this.values[x*this.width+S]+=f*Math.cos(k*Math.PI*2)*Math.exp(-k*k*2.5))}}for(let o=0;o<this.height;o++)for(let l=0;l<this.width;l++){let s=o*this.width+l,h=this.values[s]=Math.max(-1,Math.min(1,this.values[s]))*(this.edgeSafe?se(l/(this.width-1),o/(this.height-1),r):1),f=Math.round(h*32767+32768);this.pixels[s*4]=f>>>8,this.pixels[s*4+1]=f&255}}sample(t,e,r){let i=Math.max(0,Math.min(this.width-1.001,t*(this.width-1))),a=Math.max(0,Math.min(this.height-1.001,e*(this.height-1))),o=Math.floor(i),l=Math.floor(a),s=i-o,h=a-l,f=l*this.width+o,u=f+this.width;r[0]=r[1]=0,r[2]=((this.values[f]*(1-s)+this.values[f+1]*s)*(1-h)+(this.values[u]*(1-s)+this.values[u+1]*s)*h)*3}};var Re=n=>["dissolve","silk","vortex","magnetic","scatter","etch","elastic","lens","smudge"].includes(n),ki=n=>n==="elastic"||n==="scatter",Ai={elastic:[150,4.2],scatter:[90,3.6]},pr=class{constructor(t,e){this.edgeSafe=!1;this.previous=null;this.peak=0;this.scatterDirections=null;this.springX=null;this.springY=null;this.mode="dissolve";this.width=t,this.height=e;let r=t*e;this.pixels=new Uint8Array(r*4),this.ink=new Float32Array(r),this.targetX=new Float32Array(r),this.targetY=new Float32Array(r),this.offsetX=new Float32Array(r),this.offsetY=new Float32Array(r),this.edge=new Float32Array(r);for(let i=0;i<e;i++)for(let a=0;a<t;a++)this.edge[i*t+a]=se(a/(t-1),i/(e-1),t/e);this.clear()}get active(){return this.peak>2e-4}setMode(t){if(ki(t)&&!this.springX&&(this.springX=new Float32Array(this.ink.length),this.springY=new Float32Array(this.ink.length)),t==="scatter"&&!this.scatterDirections){let e=this.scatterDirections=new Float64Array(this.width*this.height*2),r=(i,a)=>{let o=Math.sin(i*127.1+a*311.7)*43758.5453;return o-Math.floor(o)};for(let i=0;i<this.height;i++)for(let a=0;a<this.width;a++){let o=a*.09,l=i*.09,s=Math.floor(o),h=Math.floor(l),f=o-s,u=l-h,m=f*f*(3-2*f),d=u*u*(3-2*u),b=((r(s,h)*(1-m)+r(s+1,h)*m)*(1-d)+(r(s,h+1)*(1-m)+r(s+1,h+1)*m)*d)*Math.PI*4,g=(i*this.width+a)*2;e[g]=Math.cos(b)*.7,e[g+1]=Math.sin(b)*.7}}t!==this.mode&&(this.mode=t,this.clear())}clear(){for(let t of[this.ink,this.targetX,this.targetY,this.offsetX,this.offsetY,this.pixels])t.fill(0);if(this.previous=null,this.peak=0,this.springX?.fill(0),this.springY?.fill(0),this.mode!=="dissolve")for(let t=0;t<this.pixels.length;t+=4)this.pixels[t]=this.pixels[t+2]=128}leave(){this.previous=null}move(t,e,r){if(!Number.isFinite(t+e+r))return;t=Math.max(0,Math.min(1,t)),e=Math.max(0,Math.min(1,e));let i=this.previous;this.previous={x:t,y:e};let a=this.width,o=this.height,l=Math.max(1,a/o),s=Math.max(1,o/a),h=i?(t-i.x)*l:0,f=i?(e-i.y)*s:0,u=Math.hypot(h,f);if(!i&&this.mode!=="dissolve"&&this.mode!=="etch"&&this.mode!=="lens"||i&&u<1e-4)return;let m=.035+Math.max(.1,Math.min(1,r))*.11,d=Math.min(128,Math.max(1,Math.ceil(u/(m*.45)))),c=u?h/u:1,b=u?f/u:0,g=!i&&this.mode==="lens"?.32:Math.min(1,u/(m*d)*2.2);for(let v=0;v<d;v++){let x=(v+.5)/d,S=i?i.x+(t-i.x)*x:t,A=i?i.y+(e-i.y)*x:e,k=Math.max(0,Math.floor((S-m*2.5/l)*(a-1))),U=Math.min(a-1,Math.ceil((S+m*2.5/l)*(a-1))),Y=Math.max(0,Math.floor((A-m*2.5/s)*(o-1))),I=Math.min(o-1,Math.ceil((A+m*2.5/s)*(o-1)));for(let P=Y;P<=I;P++)for(let M=k;M<=U;M++){let X=(M/(a-1)-S)*l/m,H=(P/(o-1)-A)*s/m,K=Math.exp(-(X*X+H*H)*1.5),y=P*a+M;if(this.mode==="dissolve"||this.mode==="etch")this.ink[y]=Math.max(this.ink[y],K);else if(this.mode==="elastic")this.springX[y]=Math.max(-24,Math.min(24,this.springX[y]+c*K*g*12)),this.springY[y]=Math.max(-24,Math.min(24,this.springY[y]+b*K*g*12));else if(this.mode==="scatter"){let R=this.scatterDirections;this.springX[y]=Math.max(-24,Math.min(24,this.springX[y]+(X*.6+R[y*2])*K*g*7)),this.springY[y]=Math.max(-24,Math.min(24,this.springY[y]+(H*.6+R[y*2+1])*K*g*7))}else if(this.mode==="lens")this.targetX[y]=Math.max(-.65,Math.min(.65,this.targetX[y]+X*K*g*1.6)),this.targetY[y]=Math.max(-.65,Math.min(.65,this.targetY[y]+H*K*g*1.6));else if(this.mode==="smudge")this.targetX[y]=Math.max(-1,Math.min(1,this.targetX[y]+c*K*g*1.3)),this.targetY[y]=Math.max(-1,Math.min(1,this.targetY[y]+b*K*g*1.3));else{let R=(-X*b+H*c)*K*2.8,q=this.mode==="magnetic"?-X*K*2.5:this.mode==="silk"?c*R:-H*K*2.5,G=this.mode==="magnetic"?-H*K*2.5:this.mode==="silk"?b*R:X*K*2.5;this.targetX[y]=Math.max(-1,Math.min(1,this.targetX[y]+q*g)),this.targetY[y]=Math.max(-1,Math.min(1,this.targetY[y]+G*g))}}}this.peak=1}step(t){if(!this.active||!Number.isFinite(t))return;let e=Math.max(0,Math.min(.05,t)),r=this.mode==="dissolve"?2.15:this.mode==="smudge"?2.4:3.2,i=this.mode==="lens"?16:22,a=Math.exp(-r*e),o=1-Math.exp(-i*e),l=0,[s,h]=this.mode==="scatter"?Ai.scatter:Ai.elastic,f=Math.sqrt(s-h*h),u=Math.exp(-h*e),m=Math.cos(f*e),d=Math.sin(f*e)/f;for(let c=0;c<this.ink.length;c++)if(this.mode==="etch")this.ink[c]*=a,l=Math.max(l,this.ink[c]);else if(this.mode==="dissolve"){this.ink[c]*=a,l=Math.max(l,this.ink[c]);let b=Math.round(this.ink[c]*65535);this.pixels[c*4]=b>>>8,this.pixels[c*4+1]=b&255}else{if(ki(this.mode)){let v=this.offsetX[c],x=this.offsetY[c],S=this.springX[c],A=this.springY[c];this.offsetX[c]=Math.max(-1,Math.min(1,u*(v*m+(S+h*v)*d))),this.offsetY[c]=Math.max(-1,Math.min(1,u*(x*m+(A+h*x)*d))),this.springX[c]=u*(S*m-(h*S+s*v)*d),this.springY[c]=u*(A*m-(h*A+s*x)*d),l=Math.max(l,Math.abs(this.springX[c])*.05,Math.abs(this.springY[c])*.05)}else if(this.mode==="lens"||this.mode==="smudge"){let v=1-o,x=i/(i-r)*(a-v);this.offsetX[c]=this.offsetX[c]*v+this.targetX[c]*x,this.offsetY[c]=this.offsetY[c]*v+this.targetY[c]*x,this.targetX[c]*=a,this.targetY[c]*=a}else this.targetX[c]*=a,this.targetY[c]*=a,this.offsetX[c]+=(this.targetX[c]-this.offsetX[c])*o,this.offsetY[c]+=(this.targetY[c]-this.offsetY[c])*o;l=Math.max(l,Math.abs(this.offsetX[c]),Math.abs(this.offsetY[c]),Math.abs(this.targetX[c]),Math.abs(this.targetY[c]));let b=Math.round(this.offsetX[c]*(this.edgeSafe?this.edge[c]:1)*32767+32768),g=Math.round(this.offsetY[c]*(this.edgeSafe?this.edge[c]:1)*32767+32768);this.pixels[c*4]=b>>>8,this.pixels[c*4+1]=b&255,this.pixels[c*4+2]=g>>>8,this.pixels[c*4+3]=g&255}if(this.mode==="etch")for(let c=0;c<this.height;c++)for(let b=0;b<this.width;b++){let g=c*this.width+b,v=(this.ink[c*this.width+Math.max(0,b-1)]-this.ink[c*this.width+Math.min(this.width-1,b+1)]+this.ink[Math.max(0,c-1)*this.width+b]-this.ink[Math.min(this.height-1,c+1)*this.width+b])*3;this.offsetX[g]=Math.max(-1,Math.min(1,v))*(this.edgeSafe?this.edge[g]:1);let x=Math.round(this.offsetX[g]*32767+32768);this.pixels[g*4]=x>>>8,this.pixels[g*4+1]=x&255}this.peak=l,this.active||this.clear()}sample(t,e,r){let i=Math.max(0,Math.min(this.width-1.001,t*(this.width-1))),a=Math.max(0,Math.min(this.height-1.001,e*(this.height-1))),o=Math.floor(i),l=Math.floor(a),s=i-o,h=a-l,f=l*this.width+o,u=f+this.width,m=d=>(d[f]*(1-s)+d[f+1]*s)*(1-h)+(d[u]*(1-s)+d[u+1]*s)*h;if(this.mode==="etch"){r[0]=r[1]=0,r[2]=m(this.offsetX)*3;return}r[0]=m(this.offsetX)*(this.edgeSafe?se(t,e,this.width/this.height):1)*.08,r[1]=m(this.offsetY)*(this.edgeSafe?se(t,e,this.width/this.height):1)*.08,r[2]=this.mode==="dissolve"?-m(this.ink)*6:0}};var gr=class{constructor(t,e){this.rings=[];this.previous=null;this.elapsed=1;this.echoPeak=0;this.width=t,this.height=e,this.pixels=new Uint8Array(t*e*4),this.echo=new Float32Array(t*e)}get active(){return this.rings.length>0||this.echoPeak>2e-4}clear(){this.rings=[],this.previous=null,this.elapsed=1,this.pixels.fill(0),this.echo.fill(0),this.echoPeak=0}leave(){this.previous=null}move(t,e,r){let i=Math.max(1,this.width/this.height),a=Math.max(1,this.height/this.width);this.previous&&(Math.hypot((t-this.previous.x)*i,(e-this.previous.y)*a)<.065||this.elapsed<.3)||this.rings.length!==4&&(this.previous={x:t,y:e},this.elapsed=0,this.rings.push({x:t,y:e,age:0,radius:r}))}ringSample(t,e){let r=Math.max(1,this.width/this.height),i=Math.max(1,this.height/this.width),a=0;for(let o of this.rings){let l=.015+o.age*(.15+o.radius*.22),s=.009+o.radius*.014,h=(Math.hypot((t-o.x)*r,(e-o.y)*i)-l)/s,f=Math.sin(Math.min(1,o.age/.07)*Math.PI/2)*Math.max(0,1-o.age/1.35)**2;a=Math.max(a,Math.exp(-h*h)*f)}return a}sample(t,e){let r=Math.max(0,Math.min(this.width-1,Math.round(t*(this.width-1)))),i=Math.max(0,Math.min(this.height-1,Math.round(e*(this.height-1))));return Math.max(this.ringSample(t,e),this.echo[i*this.width+r])}step(t){if(!Number.isFinite(t))return;let e=Math.max(0,Math.min(.05,t));this.elapsed+=e;for(let a of this.rings)a.age+=e;if(this.rings=this.rings.filter(a=>a.age<1.35),!this.active){this.pixels.fill(0);return}let r=Math.exp(-5.5*e),i=0;for(let a=0;a<this.height;a++)for(let o=0;o<this.width;o++){let l=a*this.width+o;this.echo[l]=Math.max(this.ringSample(o/(this.width-1),a/(this.height-1)),this.echo[l]*r),i=Math.max(i,this.echo[l]);let s=Math.round(this.echo[l]*65535),h=l*4;this.pixels[h]=s>>>8,this.pixels[h+1]=s&255}this.echoPeak=i,this.active||(this.echo.fill(0),this.pixels.fill(0))}};var br=class{constructor(t,e,r){this.previous=null;this.peak=0;this.width=t,this.height=e,this.span=r??Math.min(t,e);let i=t*e;this.pixels=new Uint8Array(i*4),this.signal=new Float32Array(i),this.offsetX=new Float32Array(i),this.offsetY=new Float32Array(i),this.driftX=new Float32Array(i),this.driftY=new Float32Array(i),this.u=new Float32Array(i),this.v=new Float32Array(i),this.ink=new Float32Array(i),this.a=new Float32Array(i),this.b=new Float32Array(i),this.c=new Float32Array(i),this.pressure=new Float32Array(i),this.pressureNext=new Float32Array(i),this.divergence=new Float32Array(i),this.curl=new Float32Array(i)}get active(){return this.peak>2e-4}clear(){for(let t of[this.u,this.v,this.ink,this.a,this.b,this.c,this.pressure,this.pressureNext,this.divergence,this.curl,this.signal,this.pixels,this.offsetX,this.offsetY,this.driftX,this.driftY])t.fill(0);this.previous=null,this.peak=0}leave(){this.previous=null}move(t,e,r,i=performance.now()){if(!Number.isFinite(t+e+r+i))return;t=Math.max(0,Math.min(1,t)),e=Math.max(0,Math.min(1,e)),r=Math.max(.1,Math.min(1,r));let a=this.previous;if(this.previous={x:t,y:e,time:i},!a)return;let o=(t-a.x)*(this.width-1),l=(e-a.y)*(this.height-1),s=Math.hypot(o,l);if(s<.001)return;let h=this.span,f=i>a.time?Math.max(1/240,(i-a.time)/1e3):1/60,u=Math.min(12,s/h/f),m=1-Math.exp(-u/2.2),d=h*(.022+r*.075)*(.65+m*.95),c=Math.min(128,Math.max(1,Math.ceil(s/(d*.4)))),b=s/d*(.32+m*.22)/c,g=o/s,v=l/s,x=-v,S=g,A=s*(2+m*18)/c;for(let k=0;k<c;k++){let U=(k+.5)/c,Y=(a.x+(t-a.x)*U)*(this.width-1),I=(a.y+(e-a.y)*U)*(this.height-1),P=Math.max(1,Math.floor(Y-d*3)),M=Math.min(this.width-2,Math.ceil(Y+d*3)),X=Math.max(1,Math.floor(I-d*3)),H=Math.min(this.height-2,Math.ceil(I+d*3));for(let K=X;K<=H;K++)for(let y=P;y<=M;y++){let R=((y-Y)*g+(K-I)*v)/d,q=((y-Y)*x+(K-I)*S)/d,G=Math.exp(-R*R*.65-q*q*1.7),C=K*this.width+y;this.ink[C]=1-(1-this.ink[C])*Math.exp(-G*b);let E=1-q*q*.55,w=R*q*.7;this.u[C]=Math.max(-80,Math.min(80,this.u[C]+(g*E+x*w)*G*A)),this.v[C]=Math.max(-80,Math.min(80,this.v[C]+(v*E+S*w)*G*A))}}this.peak=1}read(t,e,r){e=Math.max(.5,Math.min(this.width-1.5,e)),r=Math.max(.5,Math.min(this.height-1.5,r));let i=e|0,a=r|0,o=e-i,l=r-a,s=a*this.width+i;return(t[s]*(1-o)+t[s+1]*o)*(1-l)+(t[s+this.width]*(1-o)+t[s+this.width+1]*o)*l}sample(t,e){return this.read(this.signal,t*(this.width-1),e*(this.height-1))}displacement(t,e,r){r[0]=this.read(this.offsetX,t*(this.width-1),e*(this.height-1)),r[1]=this.read(this.offsetY,t*(this.width-1),e*(this.height-1))}step(t){if(!this.active||!Number.isFinite(t))return;let e=Math.max(0,Math.min(.05,t)),r=this.width,i=this.height;for(;e>1e-7;){let a=Math.min(.016666666666666666,e);e-=a;let o=Math.exp(-1.9*a),l=Math.exp(-3.2*a);for(let h=1;h<i-1;h++)for(let f=1;f<r-1;f++){let u=h*r+f,m=Math.max(.5,Math.min(r-1.5,f-this.u[u]*a)),d=Math.max(.5,Math.min(i-1.5,h-this.v[u]*a)),c=m|0,b=d|0,g=m-c,v=d-b,x=b*r+c,S=(1-g)*(1-v),A=g*(1-v),k=(1-g)*v,U=g*v;this.a[u]=(this.u[x]*S+this.u[x+1]*A+this.u[x+r]*k+this.u[x+r+1]*U)*o,this.b[u]=(this.v[x]*S+this.v[x+1]*A+this.v[x+r]*k+this.v[x+r+1]*U)*o,this.c[u]=(this.ink[x]*S+this.ink[x+1]*A+this.ink[x+r]*k+this.ink[x+r+1]*U)*l}[this.u,this.a]=[this.a,this.u],[this.v,this.b]=[this.b,this.v],[this.ink,this.c]=[this.c,this.ink];for(let h=1;h<i-1;h++)for(let f=1;f<r-1;f++){let u=h*r+f;this.curl[u]=(this.v[u+1]-this.v[u-1]-this.u[u+r]+this.u[u-r])*.5}for(let h=1;h<i-1;h++)for(let f=1;f<r-1;f++){let u=h*r+f,m=Math.abs(this.curl[u+1])-Math.abs(this.curl[u-1]),d=Math.abs(this.curl[u+r])-Math.abs(this.curl[u-r]),c=Math.hypot(m,d)+1e-4,b=this.curl[u]*a*10,g=Math.hypot(this.u[u],this.v[u]);this.u[u]+=d/c*b,this.v[u]-=m/c*b;let v=Math.min(1,g/(Math.hypot(this.u[u],this.v[u])+1e-6));this.u[u]*=v,this.v[u]*=v,this.divergence[u]=-.5*(this.u[u+1]-this.u[u-1]+this.v[u+r]-this.v[u-r])}this.pressure.fill(0);for(let h=0;h<4;h++){for(let f=1;f<i-1;f++)for(let u=1;u<r-1;u++){let m=f*r+u;this.pressureNext[m]=(this.divergence[m]+this.pressure[m-1]+this.pressure[m+1]+this.pressure[m-r]+this.pressure[m+r])*.25}[this.pressure,this.pressureNext]=[this.pressureNext,this.pressure]}let s=0;for(let h=1;h<i-1;h++)for(let f=1;f<r-1;f++){let u=h*r+f;this.u[u]=Math.max(-80,Math.min(80,this.u[u]-(this.pressure[u+1]-this.pressure[u-1])*.5)),this.v[u]=Math.max(-80,Math.min(80,this.v[u]-(this.pressure[u+r]-this.pressure[u-r])*.5)),this.driftX[u]+=(this.u[u]*3.6-58*this.offsetX[u]-12*this.driftX[u])*a,this.driftY[u]+=(this.v[u]*3.6-58*this.offsetY[u]-12*this.driftY[u])*a,this.offsetX[u]=Math.max(-2,Math.min(2,this.offsetX[u]+this.driftX[u]*a)),this.offsetY[u]=Math.max(-2,Math.min(2,this.offsetY[u]+this.driftY[u]*a)),this.signal[u]=1-Math.exp(-Math.hypot(this.u[u],this.v[u])*.06-this.ink[u]*.16),s=Math.max(s,this.signal[u])}this.peak=s}if(!this.active){this.clear();return}for(let a=0;a<this.ink.length;a++){let o=Math.round(Math.min(1,this.signal[a])*65535);this.pixels[a*4]=o>>>8,this.pixels[a*4+1]=o&255,this.pixels[a*4+2]=Math.round(128+this.offsetX[a]*63.5),this.pixels[a*4+3]=Math.round(128+this.offsetY[a]*63.5)}}};function wi(n,t){let e=Math.max(0,Math.min(1,t/.38)),r=e*e*(3-2*e);return n+(1-2*n)*r}var cn=["loupe","repel","tilt","reveal","haze","bleed"],he=n=>cn.includes(n),Te=class{constructor(){this.value=0;this.velocity=0}step(t,e,r,i){let a=2*Math.sqrt(r)*i;for(let o=e;o>1e-6;o-=1/480){let l=Math.min(.0020833333333333333,o);this.velocity+=((t-this.value)*r-this.velocity*a)*l,this.value+=this.velocity*l}}resting(t){return Math.abs(this.value-t)<.0015&&Math.abs(this.velocity)<.01}set(t){this.value=t,this.velocity=0}},Fi=n=>n*n*(3-2*n),Ve=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function Mr(n,t){let e=Math.floor(n),r=Math.floor(t),i=Fi(n-e),a=Fi(t-r),o=Ve(e,r),l=Ve(e+1,r),s=Ve(e,r+1),h=Ve(e+1,r+1);return(o+(l-o)*i)*(1-a)+(s+(h-s)*i)*a}var yr=class{constructor(t,e){this.edgeSafe=!1;this.settle=1;this.focus=[.5,.5,0,.2];this.guide=null;this.mode="loupe";this.radius=.35;this.x=new Te;this.y=new Te;this.tx=new Te;this.ty=new Te;this.presence=new Te;this.target=null;this.speed=0;this.clock=0;this.inkPeak=0;this.ink=null;this.next=null;this.fiber=null;this.sampled=[0,0,0];this.width=t,this.height=e,this.pixels=new Uint8Array(t*e*4),this.sx=Math.max(1,t/e),this.sy=Math.max(1,e/t),this.clear()}setMode(t){if(t!==this.mode&&(this.mode=t,this.clear(),t==="bleed"&&!this.ink)){let e=this.width*this.height;this.ink=new Float32Array(e),this.next=new Float32Array(e),this.fiber=new Float32Array(e);for(let r=0;r<this.height;r++)for(let i=0;i<this.width;i++)this.fiber[r*this.width+i]=.35+.5*Mr(i*.09,r*.045)+.15*Ve(i,r)}}setRadius(t){this.radius=Math.max(.1,Math.min(1,t))}get reach(){return(.05+this.radius*.25)*(this.mode==="loupe"?1-this.speed*.14:1)}get engaged(){return this.presence.value>.002||this.inkPeak>.002||Math.abs(this.tx.value)+Math.abs(this.ty.value)>4e-4}get active(){let t=this.target?1:0;return!this.presence.resting(t)||!!this.target&&(!this.x.resting(this.target.x)||!this.y.resting(this.target.y))||!this.tx.resting(this.tiltGoal(0))||!this.ty.resting(this.tiltGoal(1))||this.speed>.01||this.mode==="haze"&&this.presence.value>.002||this.inkPeak>.002}tiltGoal(t){return this.target&&this.mode==="tilt"?((t?this.target.y:this.target.x)-.5)*2:0}clear(){for(let t of[this.x,this.y,this.tx,this.ty,this.presence])t.set(0);this.x.set(.5),this.y.set(.5),this.target=null,this.speed=0,this.inkPeak=0,this.ink?.fill(0),this.next?.fill(0),this.encode()}move(t,e,r){if(!Number.isFinite(t+e))return;t=Math.max(0,Math.min(1,t)),e=Math.max(0,Math.min(1,e));let i=Number.isFinite(r)?r/1e3:this.clock,a=this.target;if(!a&&this.presence.value<.05&&(this.x.set(t),this.y.set(e)),a){let o=Math.hypot((t-a.x)*this.sx,(e-a.y)*this.sy),l=o/Math.max(1/240,Math.min(.1,i-a.time||1/60));this.speed=Math.max(this.speed,Math.min(1,l/1.6)),this.mode==="bleed"&&this.deposit(a.x,a.y,t,e,Math.min(1,o*9))}else this.mode==="bleed"&&this.deposit(t,e,t,e,.5);this.target={x:t,y:e,time:i}}leave(){this.target=null}deposit(t,e,r,i,a){let o=this.ink,l=this.width,s=this.height,h=this.reach*.55,f=Math.hypot((r-t)*this.sx,(i-e)*this.sy),u=Math.min(48,Math.max(1,Math.ceil(f/(h*.5))));for(let m=0;m<u;m++){let d=(m+.5)/u,c=t+(r-t)*d,b=e+(i-e)*d,g=Math.max(0,Math.floor((c-h*2/this.sx)*(l-1))),v=Math.min(l-1,Math.ceil((c+h*2/this.sx)*(l-1))),x=Math.max(0,Math.floor((b-h*2/this.sy)*(s-1))),S=Math.min(s-1,Math.ceil((b+h*2/this.sy)*(s-1)));for(let A=x;A<=S;A++)for(let k=g;k<=v;k++){let U=(k/(l-1)-c)*this.sx/h,Y=(A/(s-1)-b)*this.sy/h,I=A*l+k;o[I]=Math.min(1.4,o[I]+Math.exp(-(U*U+Y*Y)*1.8)*a/u*1.6)}}this.inkPeak=Math.max(this.inkPeak,.01)}step(t){if(!Number.isFinite(t)||t<=0)return;let e=Math.min(.05,t),r=e*this.settle;this.clock+=e;let i=this.target,a=this.mode;if(i?this.presence.step(1,e,190,1):this.presence.step(0,r,a==="repel"?120:70,a==="repel"?.42:1),i){let o=a==="tilt"?60:a==="haze"?90:240,l=a==="loupe"||a==="repel"?.72:.9;this.x.step(i.x,e,o,l),this.y.step(i.y,e,o,l)}this.tx.step(this.tiltGoal(0),i?e:r,45,.78),this.ty.step(this.tiltGoal(1),i?e:r,45,.78),this.speed*=Math.exp(-e*7),a==="bleed"&&this.spread(e,r,!!i),!this.engaged&&!this.active&&(this.presence.set(0),this.tx.set(0),this.ty.set(0)),this.focus[0]=this.x.value,this.focus[1]=this.y.value,this.focus[2]=Math.max(0,Math.min(1,this.presence.value)),this.focus[3]=this.reach,this.encode()}spread(t,e,r){let i=this.ink,a=this.next,o=this.fiber,l=this.width,s=this.height;r&&this.target&&this.deposit(this.x.value,this.y.value,this.x.value,this.y.value,t*.9);let h=Math.max(1,Math.ceil(t/(1/240))),f=t/h,u=26*(.4+this.radius),m=(r?.02:.1)*e/t,d=Math.exp(-(r?.15:.9)*e/h),c=0;for(let b=0;b<h;b++){c=0;for(let g=1;g<s-1;g++)for(let v=1;v<l-1;v++){let x=g*l+v,S=i[x],A=o[x],k=Math.min(A,o[x-1])*(i[x-1]-S)+Math.min(A,o[x+1])*(i[x+1]-S)+Math.min(A,o[x-l])*(i[x-l]-S)+Math.min(A,o[x+l])*(i[x+l]-S),U=Math.max(0,(S+k*Math.min(.24,u*f))*d-m*f);a[x]=U,U>c&&(c=U)}i.set(a)}this.inkPeak=c}sample(t,e,r){r[0]=r[1]=r[2]=0;let i=this.presence.value,a=this.mode;if(a==="bleed"){if(this.inkPeak<=.002)return;let d=this.width,c=this.height,b=this.ink,g=Math.max(0,Math.min(d-1.001,t*(d-1))),v=Math.max(0,Math.min(c-1.001,e*(c-1))),x=Math.floor(g),S=Math.floor(v),A=g-x,k=v-S,U=S*d+x,Y=U+d,I=(b[U]*(1-A)+b[U+1]*A)*(1-k)+(b[Y]*(1-A)+b[Y+1]*A)*k;r[2]=1-Math.exp(-I*2.4);return}if(a==="tilt"){let c=.2+.8*(this.guide?fi(this.guide,"depth",t,e):.6),b=this.edgeSafe?se(t,e,this.sx/this.sy):1;r[0]=this.tx.value*.024*c*b/this.sx,r[1]=this.ty.value*.024*c*b/this.sy;return}if(i<=.001)return;let o=this.reach,l=(t-this.x.value)*this.sx,s=(e-this.y.value)*this.sy,h=(l*l+s*s)/(o*o);if(a==="reveal"){r[2]=Math.exp(-h*2.4)*i;return}if(h>9)return;let f=this.edgeSafe?se(t,e,this.sx/this.sy):1,u=0,m=0;if(a==="loupe"){let d=Math.exp(-h*h)*i*.5;u=l*d,m=s*d;let c=Math.sqrt(h)-1;r[2]=Math.exp(-c*c/.018)*i*.55}else if(a==="repel"){let d=Math.sqrt(h),c=o*.5*Math.exp(-h/1.7)*i,b=Math.max(1e-6,Math.sqrt(l*l+s*s));u=l/b*Math.min(c,b+o*.5*i),m=s/b*Math.min(c,b+o*.5*i);let g=Math.max(0,Math.min(1,(d-.3)/.32));r[2]=-(1-g*g*(3-2*g))*i}else if(a==="haze"){let d=s/o+.45,c=Math.exp(-(l*l/(o*o))-d*d/2.6)*i*(.35+.65*Math.min(1,this.speed*1.4+.25));if(c<.002)return;let b=this.clock,g=t*this.sx*9,v=e*this.sy*9+b*2.3,x=Mr(g,v)-.5,S=Mr(g+17.3,v*1.3+b*.7)-.5;u=x*.06*c,m=S*.026*c,r[2]=(Mr(g*1.7+5,v*1.7)-.5)*.35*c}r[0]=u*f/this.sx,r[1]=m*f/this.sy}encode(){let t=this.width,e=this.height,r=this.pixels,i=this.sampled,a=this.engaged;for(let o=0;o<e;o++)for(let l=0;l<t;l++){let s=(o*t+l)*4;if(a?this.sample(l/(t-1),o/(e-1),i):i[0]=i[1]=i[2]=0,this.mode==="bleed"){let h=Math.round(Math.max(-1,Math.min(1,i[2]))*32767+32768);r[s]=h>>>8,r[s+1]=h&255,r[s+2]=128,r[s+3]=0}else{this.mode==="repel"&&(i[0]*=.3,i[1]*=.3);let h=Math.round(Math.max(-1,Math.min(1,i[0]/.16))*32767+32768),f=Math.round(Math.max(-1,Math.min(1,i[1]/.16))*32767+32768);r[s]=h>>>8,r[s+1]=h&255,r[s+2]=f>>>8,r[s+3]=f&255}}}};var un=.2,mn=.6,fn=3,dn=7,Ei=(n,t)=>n==="water"?30*t/.55:n==="silk"?28*t:n==="vortex"?38*t:["magnetic","scatter","elastic","lens","smudge"].includes(n)?32*t:["loupe","repel","tilt","haze"].includes(n)?.16*t/.55:0,pn=(n=.5)=>Math.pow(2,(.5-(Number.isFinite(n)?Math.max(0,Math.min(1,n)):.5))*2.4);function Kr(n,t,e,r=!1){if(!e)return t;let i=a=>Math.max(0,Math.min(1,a));switch(n){case"trail":case"contour":return wi(t,e);case"etch":case"ripple":return i(t+e*.35);case"dissolve":{let a=Math.max(0,1+e);return r?1-(1-t)*a:t*a}case"bleed":return i(t+e*(r?-.6:.6));case"loupe":return i(t+e*.3);case"haze":return i(t+e*.5);default:return t}}var Ri=n=>["trail","contour","etch","ripple","bleed","haze"].includes(n),_e=class{constructor(t=1){this.ripple=null;this.cursor=null;this.settle=1;this.mode="water";this.amount=.55;this.radius=.2;this.lensX=.5;this.lensY=.5;this.lensStrength=0;this.previous=null;this.energy=0;this.pending=!1;this.remainder=0;this.quiet=0;this.guide=null;t=Math.max(.25,Math.min(4,t)),this.columns=Math.round(t>=1?128:128*t),this.rows=Math.round(t>=1?128/t:128),this.xScale=Math.max(1,t),this.yScale=Math.max(1,1/t),this.heights=new Float32Array(this.columns*this.rows),this.velocity=new Float32Array(this.heights.length),this.next=new Float32Array(this.heights.length),this.normals=new Float32Array(this.heights.length*2),this.edgeMask=new Float32Array(this.heights.length);for(let e=0;e<this.rows;e++)for(let r=0;r<this.columns;r++)this.edgeMask[e*this.columns+r]=se(r/(this.columns-1),e/(this.rows-1),t);this.refraction={width:this.columns,height:this.rows,pixels:new Uint8Array(this.heights.length*4),strength:30,mode:"water",focus:[.5,.5,0,.2]},this.waterPixels=this.refraction.pixels,this.trail=new br(this.columns,this.rows),this.contour=new gr(this.columns,this.rows),this.afterimage=new pr(this.columns,this.rows),this.clear()}get invertsDensity(){return this.mode==="trail"}get densityTrail(){return["trail","contour","dissolve","etch","ripple","bleed"].includes(this.mode)}get hasRefraction(){return this.active||this.lensStrength>15e-5}get effect(){return this.mode}get engaged(){return he(this.mode)?this.cursor.engaged:this.active}get spotlight(){return this.mode==="reveal"&&this.cursor?this.cursor.focus:null}get signature(){return he(this.mode)&&this.cursor.engaged?this.cursor.focus.map(t=>t.toFixed(4)).join(","):""}setGuide(t){this.cursor&&(this.cursor.guide=t),this.guide=t}get active(){return he(this.mode)?this.cursor.active:this.mode==="ripple"?this.ripple?.active??!1:Re(this.mode)?this.afterimage.active:this.mode==="contour"?this.contour.active:this.mode==="trail"?this.trail.active:this.pending||this.energy>15e-5}setMode(t){let e=t==="light"||t==="scan"?t:ur(t)??"none";e!==this.mode&&(this.clear(),this.mode=e,this.refraction.mode=e,Re(e)&&this.afterimage.setMode(e),e==="ripple"&&!this.ripple&&(this.ripple=new dr(this.columns,this.rows)),he(e)&&(this.cursor??(this.cursor=new yr(this.columns,this.rows)),this.cursor.guide=this.guide,this.cursor.setMode(e)),this.refraction.pixels=he(e)?this.cursor.pixels:e==="ripple"?this.ripple.pixels:e==="trail"?this.trail.pixels:e==="contour"?this.contour.pixels:Re(e)?this.afterimage.pixels:this.waterPixels,this.refraction.strength=Ei(e,this.amount),this.refraction.relative=he(e))}configure(t,e=.55,r=.2,i=!1,a=.5){this.setMode(t),this.settle=pn(a),this.refraction.edgeSafe=i,this.afterimage.edgeSafe=i,this.ripple&&(this.ripple.edgeSafe=i),this.amount=Number.isFinite(e)?Math.max(0,Math.min(1,e)):.55,this.radius=Number.isFinite(r)?Math.max(.1,Math.min(1,r)):.2,this.cursor&&(this.cursor.edgeSafe=i,this.cursor.settle=this.settle,this.cursor.setRadius(this.radius)),this.refraction.strength=Ei(this.mode,this.amount),this.refraction.focus[2]=this.densityTrail?this.amount:this.lensStrength*this.amount,this.refraction.focus[3]=this.radius,(this.mode==="reveal"||this.mode==="repel")&&this.syncSpot()}syncSpot(){let t=this.cursor.focus;this.refraction.focus=[t[0],t[1],t[2]*(this.mode==="repel"?Math.min(1,this.amount/.55):this.amount),t[3]]}move(t,e,r){if(this.mode==="none"||this.amount===0||!Number.isFinite(t+e))return;if(t=Math.max(0,Math.min(1,t)),e=Math.max(0,Math.min(1,e)),he(this.mode)){this.cursor.move(t,e,r);return}if(this.mode==="ripple"){this.ripple.move(t,e,this.radius,r);return}if(Re(this.mode)){this.afterimage.move(t,e,this.radius);return}if(this.mode==="contour"){this.contour.move(t,e,this.radius);return}if(this.mode==="trail"){this.trail.move(t,e,this.radius,r);return}if(this.mode!=="water"){!this.previous&&this.lensStrength<.001&&(this.lensX=t,this.lensY=e),this.previous={x:t,y:e},this.pending=!0;return}if(!this.previous){this.previous={x:t,y:e};return}let i=this.previous;this.previous={x:t,y:e};let a=(t-i.x)*this.xScale,o=(e-i.y)*this.yScale,l=Math.hypot(a,o);if(l<1e-5)return;let s=.035+this.radius*.1,h=s*3,f=Math.min(192,Math.max(1,Math.ceil(l/(s*.5)))),u=Math.min(l,1)*95/f;for(let m=0;m<f;m++){let d=(m+.5)/f,c=i.x+(t-i.x)*d,b=i.y+(e-i.y)*d,g=Math.max(1,Math.floor((c-h/this.xScale)*(this.columns-1))),v=Math.min(this.columns-2,Math.ceil((c+h/this.xScale)*(this.columns-1))),x=Math.max(1,Math.floor((b-h/this.yScale)*(this.rows-1))),S=Math.min(this.rows-2,Math.ceil((b+h/this.yScale)*(this.rows-1)));for(let A=x;A<=S;A++)for(let k=g;k<=v;k++){let U=(k/(this.columns-1)-c)*this.xScale,Y=(A/(this.rows-1)-b)*this.yScale,I=Math.exp(-(U*U+Y*Y)/(s*s))*u,P=A*this.columns+k;this.velocity[P]=Math.max(-12,this.velocity[P]-I)}}this.pending=!0,this.quiet=0}leave(){this.cursor?.leave(),this.ripple?.leave(),this.afterimage.leave(),this.contour.leave(),this.trail.leave(),this.previous=null,this.mode!=="water"&&this.lensStrength&&(this.pending=!0)}clear(){this.trail.clear(),this.contour.clear(),this.afterimage.clear(),this.ripple?.clear(),this.cursor?.clear(),this.heights.fill(0),this.velocity.fill(0),this.next.fill(0),this.normals.fill(0),this.refraction.focus[2]=0,this.previous=null,this.lensStrength=0,this.energy=0,this.pending=!1,this.remainder=0,this.quiet=0;for(let t=0;t<this.waterPixels.length;t+=4)this.waterPixels[t]=this.waterPixels[t+2]=128,this.waterPixels[t+1]=this.waterPixels[t+3]=0}step(t){if(!this.active||!Number.isFinite(t))return;if(he(this.mode)){this.cursor.step(t),(this.mode==="reveal"||this.mode==="repel")&&this.syncSpot();return}if(t*=this.settle,this.mode==="ripple"){this.ripple.step(t);return}if(Re(this.mode)){this.afterimage.step(t);return}if(this.mode==="contour"){this.contour.step(t);return}if(this.mode==="trail"){this.trail.step(t);return}if(this.mode!=="water"){this.stepLight(Math.max(0,Math.min(.05,t)));return}this.remainder+=Math.max(0,Math.min(.05,t));let e=1/120,r=Math.min(this.columns,this.rows)*.3;for(;this.remainder+1e-8>=e;){this.remainder-=e,this.quiet+=e;let a=Math.max(0,Math.min(1,(this.quiet-un)/mn)),o=a*a*(3-2*a),l=Math.exp(-(3.8+o*fn)*e),s=Math.exp(-o*dn*e),h=0;for(let f=1;f<this.rows-1;f++)for(let u=1;u<this.columns-1;u++){let m=f*this.columns+u,d=this.heights[m],c=this.heights[m-1]+this.heights[m+1]+this.heights[m-this.columns]+this.heights[m+this.columns]-4*d,b=Math.min(u,f,this.columns-1-u,this.rows-1-f),g=b<5?.88+b*.024:1,v=(this.velocity[m]+(c*r*r-d*8)*e)*l*g;this.velocity[m]=v,this.next[m]=(d+v*e)*g*s,h=Math.max(h,Math.abs(this.next[m]),Math.abs(v)*.1)}this.heights.set(this.next),this.energy=h,this.pending=!1}if(!this.active){this.clear();return}let i=Math.min(this.columns,this.rows)*.18;for(let a=0;a<this.rows;a++)for(let o=0;o<this.columns;o++){let l=a*this.columns+o,s=(this.heights[a*this.columns+Math.max(0,o-1)]-this.heights[a*this.columns+Math.min(this.columns-1,o+1)])*i,h=(this.heights[Math.max(0,a-1)*this.columns+o]-this.heights[Math.min(this.rows-1,a+1)*this.columns+o])*i,f=Math.tanh(s)*(this.refraction.edgeSafe?this.edgeMask[l]:1),u=Math.tanh(h)*(this.refraction.edgeSafe?this.edgeMask[l]:1);this.normals[l*2]=f,this.normals[l*2+1]=u;let m=Math.round(f*32767+32768),d=Math.round(u*32767+32768);this.refraction.pixels[l*4]=m>>>8,this.refraction.pixels[l*4+1]=m&255,this.refraction.pixels[l*4+2]=d>>>8,this.refraction.pixels[l*4+3]=d&255}}stepLight(t){let e=this.previous,r=1-Math.exp(-30*t),i=1-Math.exp(-12*t);if(e&&(this.lensX+=(e.x-this.lensX)*r,this.lensY+=(e.y-this.lensY)*r),this.lensStrength+=((e?1:0)-this.lensStrength)*i,this.energy=Math.max(e?Math.abs(e.x-this.lensX)+Math.abs(e.y-this.lensY):0,Math.abs((e?1:0)-this.lensStrength)),this.pending=!1,!e&&!this.active){this.clear();return}this.refraction.focus=[this.lensX,this.lensY,this.lensStrength*this.amount,this.radius]}sample(t,e,r){if(he(this.mode)){this.cursor.sample(t,e,r),r[0]*=this.amount/.55,r[1]*=this.amount/.55,r[2]*=this.mode==="reveal"||this.mode==="repel"?Math.min(1,this.amount/.55):this.amount*3;return}if(this.mode==="ripple"){this.ripple.sample(t,e,r),r[2]*=this.amount;return}if(Re(this.mode)){this.afterimage.sample(t,e,r),r[0]*=this.amount,r[1]*=this.amount,r[2]*=this.amount;return}if(this.mode==="contour"){r[0]=r[1]=0,r[2]=this.contour.sample(t,e)*this.amount*3;return}if(this.mode==="trail"){r[0]=r[1]=0,r[2]=this.trail.sample(t,e)*this.amount*3;return}let i=Math.max(0,Math.min(this.columns-1.001,t*(this.columns-1))),a=Math.max(0,Math.min(this.rows-1.001,e*(this.rows-1))),o=Math.floor(i),l=Math.floor(a),s=i-o,h=a-l,f=(l*this.columns+o)*2,u=f+this.columns*2;for(let m=0;m<2;m++)r[m]=((this.normals[f+m]*(1-s)+this.normals[f+2+m]*s)*(1-h)+(this.normals[u+m]*(1-s)+this.normals[u+2+m]*s)*h)*.08;r[0]*=this.amount/.55,r[1]*=this.amount/.55,r[2]=this.mode==="light"||this.mode==="scan"?gn(t,e,this.refraction,this.xScale/this.yScale):0}};function gn(n,t,e,r){let[i,a,o,l]=e.focus,s=(n-i)*Math.max(1,r)/l,h=(t-a)*Math.max(1,1/r)/l;return e.mode==="light"?Math.exp(-3*(s*s+h*h))*o:e.mode==="scan"?(Math.exp(-s*s*110)*1.3-Math.exp(-s*s*12)*.3)*Math.exp(-h*h*1.8)*o:0}function Ii(n){return"videoWidth"in n?[n.videoWidth,n.videoHeight]:"naturalWidth"in n?[n.naturalWidth,n.naturalHeight]:[n.width,n.height]}var Kt=(n,t,e)=>{(n.width!==t||n.height!==e)&&(n.width=t,n.height=e)},Ti={blocks:" \\u2591\\u2592\\u2593\\u2588",braille:" \\u2801\\u2803\\u2807\\u2847\\u28C7\\u28E7\\u28F7\\u28FF",lines:" -\\u2550\\u256A\\u256C",cross:" \\xB7+xX#",diagonal:" /\\u2571\\u2573",diamond:" \\xB7\\u25C7\\u25C8\\u25C6",mixed:" .:+/\\u25C7#@"},bn=new Set(["pointillism","stipple","led","dots"]),Mn=.01,yn=.99,vr=.32,vn=.07,xn=.6,xr=.9;function Sn(n){let t=new Uint32Array(256),e=0;for(let o=0;o<n.length;o+=4)n[o+3]<8||(t[Math.min(255,n[o]*.299+n[o+1]*.587+n[o+2]*.114|0)]++,e++);if(!e)return[0,1];let r=o=>{let l=0,s=o*e;for(let h=0;h<256;h++)if((l+=t[h])>=s)return h/255;return 1},i=r(Mn),a=r(yn);return a-i<vr&&(i=Math.max(0,Math.min(1-vr,(i+a)/2-vr/2)),a=i+vr),[i,a]}function kn(n,t,e){let r=Math.max(.001,e-t),i=0,a=0;for(let l=0;l<n.length;l+=4){if(n[l+3]<8)continue;let s=((n[l]*.299+n[l+1]*.587+n[l+2]*.114)/255-t)/r;s<=.06||(i+=Math.min(1,s),a++)}if(!a)return xr;let o=Math.min(.99,Math.max(.01,i/a));return Math.min(xr,Math.max(xn,Math.log(.5)/Math.log(o)))}function An(n,t=xr){let e=Math.min(...n),r=Math.max(...n);if(!(r-e>1e-4))return null;let i=n.map(o=>(o-e)/(r-e)),a=new Uint8Array(256);for(let o=0;o<256;o++){if(o/255<vn){a[o]=i.indexOf(0);continue}let l=Math.pow(o/255,t),s=0;for(let h=1;h<i.length;h++)Math.abs(i[h]-l)<Math.abs(i[s]-l)&&(s=h);a[o]=s}return a}function Ci(n,t,e,r){n.clearRect(0,0,t,e),n.fillStyle="#fff",n.strokeStyle="#fff",n.lineCap="round",n.lineJoin="round";for(let i of r){if(n.beginPath(),i.kind==="ellipse")n.ellipse((i.x+i.width/2)*t,(i.y+i.height/2)*e,i.width*t/2,i.height*e/2,0,0,Math.PI*2);else if(i.kind==="rectangle")n.rect(i.x*t,i.y*e,i.width*t,i.height*e);else{if(n.lineWidth=(i.size??.05)*t,i.points?.length===1){n.arc(i.points[0][0]*t,i.points[0][1]*e,n.lineWidth/2,0,Math.PI*2),n.fill();continue}i.points?.forEach(([a,o],l)=>l?n.lineTo(a*t,o*e):n.moveTo(a*t,o*e)),n.stroke();continue}n.fill()}}var Pi=new WeakMap;function Di(n,t,e,r,i,a){Pi.get(n)?.(t,e,r,i,a,!1)}var wn=n=>Math.max(64,Math.min(4096,Number.isFinite(n)?n:960));function Fn(n,t,e){let r=Math.min(1,n/Math.max(t,e));return[Math.max(2,Math.round(t*r)),Math.max(2,Math.round(e*r))]}function En(n,t,e,r,i){let[a,o]=Ii(t);n.clearRect(0,0,e,r),n.save();let l=bi(a,o,e,r,i);n.translate(l.x+l.width/2,l.y+l.height/2),n.rotate(i.rotation*Math.PI/180),n.drawImage(t,-a*l.scale/2,-o*l.scale/2,a*l.scale,o*l.scale),n.restore()}function Li(n,t,e,r){let i=r.surface,a=n.getContext("2d");if(!a)throw new Error("Canvas is already owned by another renderer.");let o=i(),l=i(!0),s=i(),h=i(),f=i(),u=i(),m=i(),d=i(),c=i(),b=i(),g=0,v=0,x=1,S=xr,A=null,k=null,U=null,Y="",I,P,M=fr(t),X=0,H="",K="",y="",R=new Uint8ClampedArray(0),q=new Uint8ClampedArray(0),G=new Uint8ClampedArray(0),C=null,E="",w=0,F=0,B=0,Z=null,et="",N=new _e,tt=null,dt=new Float32Array(0),lt=i(!0),St=i(),Et=i(),Dt=0,Tt=[0,0,0],yt=[0,0,0,1],re=[0,0],ct=[0,0,0,0],$t=Cr(M.color),pe=Lr(M.print),kt=new tr(M.color.denoise),D=new er(M.warps,M.warpEdge),z=wn(e.maxDimension),O=Math.max(256,Math.min(1048576,Number.isFinite(e.maxCells)?e.maxCells:12e3)),rt=O,J=Math.max(.1,Math.min(8,e.pixelRatio??1)),pt=(ut,gt,Gt)=>{N.configure(M.hover.effect,M.hover.strength,M.hover.radius,M.hover.edgeSafe,M.hover.decay),N.move(ut,gt,Gt)};function Mt(ut,gt=0,Gt=960,ie=540,Ne=gt*M.motion.speed){Lt(ut,gt,Gt,ie,Ne,!0)}function Lt(ut,gt,Gt,ie,Ne,wr){if(Number.isFinite(gt)||(gt=0),!Number.isFinite(Gt)||!Number.isFinite(ie)||Gt<1||ie<1)throw new Error("Render dimensions must be positive finite numbers.");let[Ze,ze]=Ii(ut);if(!Ze||!ze)return;let[ht,it]=Fn(z,Gt,ie);Kt(n,ht,it),Kt(o.canvas,ht,it),Kt(s.canvas,ht,it),Kt(h.canvas,ht,it),Kt(f.canvas,ht,it),Dt!==ht/it&&(Dt=ht/it,N=new _e(Dt),N.setGuide(tt)),N.configure(M.hover.effect,M.hover.strength,M.hover.radius,M.hover.edgeSafe,M.hover.decay),N.step(Math.max(0,Math.min(.05,gt-B))),B=gt;let ce=r.media(ut),p=[X,ht,it,ce.time].join(":"),W=M.style==="dither",T=Mi(ht,it,M,rt,J),Q=T.cell,V=T.rowHeight,At=T.columns,Rt=T.rows;if(H!==p||Z!==ce.key||w!==At||F!==Rt){Z=ce.key,H=p,E="",K="",y="",w=At,F=Rt,r.scene?r.scene(o.ctx,ht,it):En(o.ctx,ut,ht,it,M.crop),Kt(l.canvas,w,F),l.ctx.clearRect(0,0,w,F),l.ctx.drawImage(o.canvas,0,0,w,F),R=l.ctx.getImageData(0,0,w,F).data,kt.apply(R,w,F),q.length!==R.length&&(q=new Uint8ClampedArray(R.length)),q.set(R);let zt=M.color;for(let Ft=0;Ft<R.length;Ft+=4){let mt=R[Ft]*.299+R[Ft+1]*.587+R[Ft+2]*.114;for(let ot=0;ot<3;ot++){let Ut=mt+(R[Ft+ot]-mt)*zt.saturation;R[Ft+ot]=((Ut*(1-zt.grayscale)+mt*zt.grayscale)/255-.5)*zt.contrast*255+127.5+zt.brightness*255}}if($t&&$r(R,$t),R=D.apply(R,w,F,ht/it),M.color.levels!=="none"){let[Ft,mt]=Sn(R),ot=kn(R,Ft,mt),Ut=A===ce.key&&ce.video?.15:1;A=ce.key,v+=(Ft-v)*Ut,x+=(mt-x)*Ut,S+=(ot-S)*Ut}let wt=M.hover,jt=wt.scope??"all";if(wt.effect!=="none"&&(jt!=="all"||wt.effect==="tilt")){let Ft=null;if(M.mask.enabled&&M.mask.shapes.length){Kt(lt.canvas,w,F),lt.ctx.clearRect(0,0,w,F),Ci(lt.ctx,w,F,M.mask.shapes);let mt=lt.ctx.getImageData(0,0,w,F).data;Ft=new Float32Array(w*F);for(let ot=0;ot<Ft.length;ot++)Ft[ot]=M.mask.invert?1-mt[ot*4+3]/255:mt[ot*4+3]/255}tt=sr(R,w,F,Ft,tt),dt.length!==w*F&&(dt=new Float32Array(w*F));for(let mt=0;mt<dt.length;mt++)dt[mt]=mi(jt,tt.subject[mt],tt.key);if(wt.effect==="reveal"){Kt(St.canvas,w,F);let mt=new ImageData(w,F);for(let ot=0;ot<dt.length;ot++)mt.data[ot*4+3]=dt[ot]*255;St.ctx.putImageData(mt,0,0)}}else tt=null;N.setGuide(tt)}if(!wr){y=K="";return}let Ht=ai(M),_=ni(M),$=!N.active&&!Ht&&!_,nt=[p,w,F,Q,V,J,N.signature].join(":"),xt=N.engaged,bt=N.effect;if(!$||y!==nt){s.ctx.clearRect(0,0,ht,it),s.ctx.globalAlpha=1,s.ctx.globalCompositeOperation="source-over";let zt=Ne,wt=Ht?M.motion.type:"none",jt=M.motion.amount??1,Ft=ui(wt);wt!=="none"&&E!==H&&(C=di(q,w,F,C),E=H);let mt=null;if(W){let ft=$;if(!ft||K!==p){G.length!==R.length&&(G=new Uint8ClampedArray(R.length));let qt=G;if(qt.set(R),xt||wt!=="none")for(let L=0;L<F;L++)for(let Bt=0;Bt<w;Bt++){let ue=Bt/w,Ce=L/F,me=Bt,fe=L,ge=0,Wt=0,Jt=1;if(xt){N.sample(ue,Ce,Tt);let Zt=tt?dt[L*w+Bt]:1;me-=Tt[0]*Zt*w,fe-=Tt[1]*Zt*F,bt==="reveal"?Jt=1-.72*Math.min(1,Tt[2]*Zt):bt==="repel"?Jt=1+Math.max(-1,Tt[2])*Zt:ge=Tt[2]/3*Zt}let Ie=(L*w+Bt)*4;Hr(wt,ue,Ce,zt,yt,(R[Ie]*.299+R[Ie+1]*.587+R[Ie+2]*.114)/255,C??void 0,(L*w+Bt)*Fe),Nr(yt,jt),(yt[0]||yt[1])&&(Or(yt,me,fe,w,F,re),me=re[0],fe=re[1]),Wt=yt[2],Jt*=yt[3];let be=(L*w+Bt)*4;Le(R,w,F,me,fe,ct);for(let Zt=0;Zt<3;Zt++){let vt=ct[Zt]/255,Ot=Kr(bt,vt,ge)+Wt;qt[be+Zt]=Ot*255}qt[be+3]=ct[3]*Jt}xi(qt,w,F,M.dither,gt),l.ctx.putImageData(new ImageData(qt,w,F),0,0),K=ft?p:""}s.ctx.imageSmoothingEnabled=!1,s.ctx.drawImage(l.canvas,0,0,ht,it)}else{let ft=bn.has(M.style);ft&&r.marks&&P===void 0&&(P=r.marks()),mt=ft&&P?.begin(ht,it,M.style==="led"||M.style==="dots")?P:null;let qt=Array.from(Ti[M.style]??M.charset),L=mt?.ctx??s.ctx,Bt=jr(M.ink),ue=bt==="ripple"||bt==="etch",Ce=ue&&Bt[0]*.299+Bt[1]*.587+Bt[2]*.114<90?[214,214,214]:Bt,me=M.style==="ascii"||!!Ti[M.style],fe=We(M.style)?M.style:null,ge=Math.max(3,Math.round(V*.92)),Wt=Math.ceil(Q+4),Jt=Math.ceil(V+4),Ie=[qt.join(""),ge,Wt,Jt,M.ink,M.colorMode].join(":");if(me&&Ie!==et){et=Ie,Kt(m.canvas,Wt*qt.length,Jt),m.ctx.clearRect(0,0,m.canvas.width,Jt),m.ctx.font=\`\${ge}px monospace\`,m.ctx.textBaseline="middle",m.ctx.textAlign="center",m.ctx.fillStyle=M.colorMode==="accent"?M.ink:"#ffffff";let vt=\`\${Math.max(3,Math.min(ge,Math.floor(Q*.98)))}px \${si}\`;qt.forEach((Ot,Me)=>{if(!oi(Ot)){m.ctx.fillText(Ot,Me*Wt+Wt/2,Jt/2);return}m.ctx.font=vt,m.ctx.fillText(Ot,Me*Wt+Wt/2,Jt/2),m.ctx.font=\`\${ge}px monospace\`}),k=null,Y="";try{let Ot=m.ctx.getImageData(0,0,m.canvas.width,m.canvas.height).data;k=qt.map((Me,xe)=>{let de=0;for(let Se=0;Se<m.canvas.height;Se++)for(let te=xe*Wt;te<(xe+1)*Wt&&te<m.canvas.width;te++)de+=Ot[(Se*m.canvas.width+te)*4+3];return de})}catch{k=null}}let be=me&&M.color.levels!=="none";if(be&&k){let vt=et+":"+S.toFixed(2);vt!==Y&&(Y=vt,U=An(k,S))}let Zt=Math.max(.001,x-v);if(M.style==="lego"&&g!==Q){g=Q,Kt(b.canvas,Math.ceil(Q),Math.ceil(V));let vt=b.ctx;vt.clearRect(0,0,b.canvas.width,b.canvas.height),vt.fillStyle="rgba(255,255,255,.2)",vt.strokeStyle="rgba(0,0,0,.25)",vt.lineWidth=Math.max(.5,J*.6),vt.beginPath(),vt.arc(Q/2,V/2,Q*.28,0,Math.PI*2),vt.fill(),vt.stroke()}L.font=\`\${ge}px monospace\`,L.textBaseline="middle",L.textAlign="center";for(let vt=0;vt<F;vt++)for(let Ot=0;Ot<w;Ot++){let Me=Ot,xe=vt,de=0,Se=0;if(xt){N.sample(Ot/w,vt/F,Tt);let st=tt?dt[vt*w+Ot]:1;Me=Math.max(0,Math.min(w-1,Ot-Tt[0]*st*w)),xe=Math.max(0,Math.min(F-1,vt-Tt[1]*st*F)),bt==="reveal"?Se=Math.min(1,Tt[2]*st)*.72:bt==="repel"?Se=-Math.max(-1,Tt[2])*st:de=Tt[2]/3*st}if(wt!=="none"){let st=(vt*w+Ot)*4;Hr(wt,Ot/w,vt/F,zt,yt,(R[st]*.299+R[st+1]*.587+R[st+2]*.114)/255,C??void 0,(vt*w+Ot)*Fe),Nr(yt,jt),(yt[0]||yt[1])&&(Or(yt,Me,xe,w,F,re),Me=re[0],xe=re[1])}Le(R,w,F,Me,xe,ct);let te=0;if(ue&&de>.012&&(ct[3]?ct[3]>250&&ct[0]*.299+ct[1]*.587+ct[2]*.114<30:M.hover.scope==="outside")){let st=Math.min(1,(de-.012)/.12);te=st*st*(3-2*st)}if(!ct[3]){if(!((te||de>.03)&&M.hover.scope==="outside"&&Ri(bt)))continue;ct[0]=Ce[0],ct[1]=Ce[1],ct[2]=Ce[2],ct[3]=te?255:Math.min(255,de*640)}let Ge=ct[0],qe=ct[1],Be=ct[2],Fr=(Ge*.299+qe*.587+Be*.114)/255,It=be?Math.max(0,Math.min(1,(Fr-v)/Zt)):Fr;It=Kr(bt,It,de,!!fe&&pe.settings.invert);let Nt=Ot*Q,Ct=vt*V,ke=1,Pe=It;if(wt!=="none"){let st=yt[2]/(be?Math.max(.5,Zt):1);It=Math.max(0,Math.min(1,It+st)),Pe=Math.max(0,Math.min(1,Pe+st*(Ft?.45:1)))}else Pe=It;te&&(It=Pe=Math.max(It,.1+te*.45)),ke=(wt!=="none"?yt[3]:1)*ct[3]/255*(1-Se)*(te?.3+te*.45:1),!me&&!fe&&M.colorMode==="accent"&&M.style!=="cmyk"?ke*=It:be&&M.colorMode==="accent"&&(ke*=.32+.68*Math.pow(It,S)),L.globalAlpha=ke;let le=(It-Fr)*255,Xe;if(mt&&M.colorMode!=="accent"&&M.style==="pointillism")Xe=M.ink;else if(mt&&M.colorMode!=="accent"){if(M.colorMode==="source")mt.ctx.fillColor(Ge+le,qe+le,Be+le);else{let st=Math.round(It*255);mt.ctx.fillColor(st,st,st)}Xe=$e}else Xe=M.colorMode==="source"?\`rgb(\${Ge+le},\${qe+le},\${Be+le})\`:M.colorMode==="gray"?\`rgb(\${Math.round(It*255)},\${Math.round(It*255)},\${Math.round(It*255)})\`:M.ink;if(L.fillStyle=Xe,fe)pe.paint(L,fe,Ot,vt,Nt,Ct,Q,It,Xe,M.colorMode==="gray"?It*255:Ge+le,M.colorMode==="gray"?It*255:qe+le,M.colorMode==="gray"?It*255:Be+le,M.colorMode);else if(me){let st=be&&U?U[Math.round(Pe*255)]:Math.max(0,Math.min(qt.length-1,Math.round(Pe*(qt.length-1))));if(M.colorMode==="accent"?k?.[st]===0:qt[st]===" ")continue;M.colorMode==="accent"?L.drawImage(m.canvas,st*Wt,0,Wt,Jt,Math.round(Nt+(Q-Wt)/2),Math.round(Ct+(V-Jt)/2),Wt,Jt):L.fillText(qt[st],Nt+Q/2,Ct+V/2)}else if(M.style==="dots")L.beginPath(),L.arc(Nt+Q/2,Ct+V/2,Q*.48*Math.sqrt(It),0,Math.PI*2),L.fill();else if(M.style==="led")L.beginPath(),L.arc(Nt+Q/2,Ct+V/2,Q*.39,0,Math.PI*2),L.fill(),L.globalAlpha=ke*.35,L.fillStyle="#ffffff",L.beginPath(),L.arc(Nt+Q*.43,Ct+V*.4,Q*.11,0,Math.PI*2),L.fill();else if(M.style==="hex"){let st=Nt+Q/2,ye=Ct+V/2;L.beginPath();for(let Ae=0;Ae<6;Ae++){let Ye=Math.PI/3*Ae,ve=st+Math.cos(Ye)*Q*.49,De=ye+Math.sin(Ye)*V*.49;Ae===0?L.moveTo(ve,De):L.lineTo(ve,De)}L.closePath(),L.fill()}else if(M.style==="cmyk"){L.fillStyle="#ffffff",L.fillRect(Nt,Ct,Q,V);let st=(Er,Qe)=>Math.max(0,Math.min(255,M.colorMode==="source"?Er+le:M.colorMode==="gray"?It*255:Qe*It)),ye=st(Ge,Bt[0]),Ae=st(qe,Bt[1]),Ye=st(Be,Bt[2]),ve=1-Math.max(ye,Ae,Ye)/255,De=Math.max(.001,1-ve),Ni=[["#00ffff",(1-ye/255-ve)/De,.36,.36],["#ff00ff",(1-Ae/255-ve)/De,.64,.36],["#ffff00",(1-Ye/255-ve)/De,.5,.66],["#000000",ve,.5,.5]];L.globalCompositeOperation="multiply";for(let[Er,Qe,zi,Gi]of Ni)Qe>0&&(L.fillStyle=Er,L.beginPath(),L.arc(Nt+Q*zi,Ct+V*Gi,Q*.48*Math.sqrt(Math.max(0,Qe)),0,Math.PI*2),L.fill());L.globalCompositeOperation="source-over"}else if(M.style==="voxel"){let st=Nt+Q/2,ye=Ct+V/2;L.beginPath(),L.moveTo(st,Ct),L.lineTo(Nt+Q,Ct+V*.25),L.lineTo(st,ye),L.lineTo(Nt,Ct+V*.25),L.closePath(),L.fill(),L.globalAlpha=ke*.72,L.beginPath(),L.moveTo(Nt,Ct+V*.25),L.lineTo(st,ye),L.lineTo(st,Ct+V),L.lineTo(Nt,Ct+V*.75),L.closePath(),L.fill(),L.globalAlpha=ke*.42,L.beginPath(),L.moveTo(st,ye),L.lineTo(Nt+Q,Ct+V*.25),L.lineTo(Nt+Q,Ct+V*.75),L.lineTo(st,Ct+V),L.closePath(),L.fill()}else{let st=M.style==="pixel"?0:Math.max(.5,Q*.06);L.fillRect(Nt,Ct,Q-st,V-st),M.style==="lego"&&L.drawImage(b.canvas,Nt,Ct),M.style==="disco"&&(L.fillStyle=\`rgba(255,255,255,\${.1+Wr(Ot,vt)*.25})\`,L.fillRect(Nt,Ct,Q-st,V*.35),L.fillStyle="rgba(0,0,0,.25)",L.fillRect(Nt,Ct+V*.65,Q-st,V*.35-st))}}}if(s.ctx.globalAlpha=1,mt){let ft=mt.finish();ft&&s.ctx.drawImage(ft,0,0)}(M.color.amount||M.lights.length)&&(Kt(d.canvas,ht,it),d.ctx.clearRect(0,0,ht,it),d.ctx.drawImage(s.canvas,0,0)),M.color.amount&&(s.ctx.save(),s.ctx.globalCompositeOperation=M.color.blend,s.ctx.globalAlpha=M.color.amount,s.ctx.fillStyle=M.color.tint,s.ctx.fillRect(0,0,ht,it),s.ctx.restore());for(let ft of M.lights){let qt=ft.radius*Math.max(ht,it),L=s.ctx.createRadialGradient(ft.x*ht,ft.y*it,0,ft.x*ht,ft.y*it,qt);L.addColorStop(0,ft.color),L.addColorStop(1,"transparent"),s.ctx.save(),s.ctx.globalCompositeOperation="screen",s.ctx.globalAlpha=ft.intensity,s.ctx.fillStyle=L,s.ctx.fillRect(0,0,ht,it),s.ctx.restore()}(M.color.amount||M.lights.length)&&(s.ctx.globalCompositeOperation="destination-in",s.ctx.drawImage(d.canvas,0,0),s.ctx.globalCompositeOperation="source-over"),M.mask.enabled&&M.mask.shapes.length&&(Ci(f.ctx,ht,it,M.mask.shapes),s.ctx.globalCompositeOperation=M.mask.invert?"destination-out":"destination-in",s.ctx.drawImage(f.canvas,0,0),s.ctx.globalCompositeOperation="source-over");let ot=h.ctx;ot.clearRect(0,0,ht,it),ot.globalAlpha=M.backdrop.opacity;let Ut=M.backdrop;if(Ut.mode==="solid"&&(ot.fillStyle=Ut.color,ot.fillRect(0,0,ht,it)),Ut.mode==="gradient"){let ft=ot.createLinearGradient(0,0,ht,it);ft.addColorStop(0,Ut.color),ft.addColorStop(1,Ut.color2),ot.fillStyle=ft,ot.fillRect(0,0,ht,it)}if(Ut.mode==="source"&&ot.drawImage(o.canvas,0,0),Ut.mode==="blurred"){let ft=Math.max(1,Ut.blur);Kt(u.canvas,Math.max(2,Math.round(ht/ft)),Math.max(2,Math.round(it/ft))),u.ctx.drawImage(o.canvas,0,0,u.canvas.width,u.canvas.height),ot.imageSmoothingEnabled=!0,ot.drawImage(u.canvas,0,0,ht,it)}ot.globalAlpha=1,M.effects.characterBloom>0&&(Kt(c.canvas,Math.max(2,Math.round(ht/3)),Math.max(2,Math.round(it/3))),c.ctx.clearRect(0,0,c.canvas.width,c.canvas.height),c.ctx.drawImage(s.canvas,0,0,c.canvas.width,c.canvas.height),ot.save(),ot.globalAlpha=M.effects.characterBloom*.8,ot.globalCompositeOperation="screen",ot.filter=\`blur(\${1+M.effects.characterBloom*4}px)\`,ot.drawImage(c.canvas,0,0,ht,it),ot.restore());let ne=N.spotlight;if(ne&&ne[2]>.002){Kt(Et.canvas,ht,it);let ft=Et.ctx,qt=ne[3]*Math.min(ht,it)*1.6;ft.globalCompositeOperation="source-over",ft.clearRect(0,0,ht,it),ft.drawImage(o.canvas,0,0),ft.globalCompositeOperation="destination-in";let L=ft.createRadialGradient(ne[0]*ht,ne[1]*it,0,ne[0]*ht,ne[1]*it,qt),Bt=Math.min(1,ne[2]*M.hover.strength/.55);for(let ue of[0,.2,.4,.6,.8,1])L.addColorStop(ue,\`rgba(0,0,0,\${Bt*Math.exp(-2.4*(ue*1.6)**2)*(1-ue)})\`);ft.fillStyle=L,ft.fillRect(0,0,ht,it),tt&&(M.hover.scope??"all")!=="all"&&(ft.imageSmoothingEnabled=!0,ft.drawImage(St.canvas,0,0,ht,it)),ft.globalCompositeOperation="source-over",ot.drawImage(Et.canvas,0,0)}ot.drawImage(s.canvas,0,0),y=$?nt:""}let _t=Object.entries(M.effects).some(([zt,wt])=>!["angle","focus","blurType","characterBloom"].includes(zt)&&typeof wt=="number"&&wt>0);a.clearRect(0,0,ht,it),_t?(I===void 0&&(I=Si(r.finishCanvas)),I?a.drawImage(I.render(h.canvas,M.effects,gt,J),0,0):a.drawImage(h.canvas,0,0),r.finished(I?"gpu":"unavailable")):(a.drawImage(h.canvas,0,0),r.finished("none"))}let Xt={canvas:n,render:Mt,setPixelRatio(ut){J=Math.max(.1,Math.min(8,Number.isFinite(ut)?ut:1))},get pixelRatio(){return J},setBudget(ut){rt=Math.max(256,Math.min(O,Number.isFinite(ut)?Math.round(ut):O))},get maxCells(){return rt},configure(ut){M=fr(ut),$t=Cr(M.color),pe=Lr(M.print),kt.configure(M.color.denoise),D.configure(M.warps,M.warpEdge),X++},pointer:pt,leave(){N.leave()},get active(){return N.active},get settings(){return fr(M)},get capabilities(){return{gpuFinish:I!==null}},invalidate(){H=""},destroy(){I?.destroy(),P?.destroy(),P=void 0,D.clear(),kt.configure(0);for(let ut of[o,l,s,h,f,u,m,d,c,b,lt,St,Et])ut.canvas.width=ut.canvas.height=1;Z=null,R=new Uint8ClampedArray(0),G=new Uint8ClampedArray(0),C=null,E=""}};return Pi.set(Xt,Lt),Xt}var Ui=self,Vr=()=>new OffscreenCanvas(300,150),Rn=()=>{let n=Vr(),t=n.getContext("2d");if(!t)throw new Error("Canvas 2D is unavailable.");return{canvas:n,ctx:t}},Vt=null,Sr=null,Ar=null,Je=null,Hi={video:!1,time:0,key:0},Oi="none",kr=(n,t=[])=>Ui.postMessage(n,t),Tn={surface:Rn,media:()=>Hi,scene(n,t,e){n.clearRect(0,0,t,e),Ar&&n.drawImage(Ar,0,0)},finishCanvas:()=>Vr(),marks:Jr,finished(n){Oi=n}};Ui.onmessage=n=>{let t=n.data;try{switch(t.type){case"init":Sr=Vr(),Vt=Li(Sr,t.settings,t.limits,Tn),t.pixelRatio!==void 0&&Vt.setPixelRatio(t.pixelRatio),t.budget!==void 0&&Vt.setBudget(t.budget);break;case"source":Ar?.close(),Ar=t.scene,Je={width:t.width,height:t.height},Hi={video:t.video,time:t.time,key:t.key};break;case"pointer":Vt?.pointer(t.x,t.y,t.time);break;case"leave":Vt?.leave();break;case"configure":Vt?.configure(t.settings);break;case"budget":Vt?.setBudget(t.cells);break;case"ratio":Vt?.setPixelRatio(t.ratio);break;case"invalidate":Vt?.invalidate();break;case"advance":Vt&&Je&&Di(Vt,Je,t.time,t.width,t.height,t.motionTime);break;case"render":{if(!Vt||!Sr||!Je){kr({type:"skip",seq:t.seq});break}let e=performance.now();Vt.render(Je,t.time,t.width,t.height,t.motionTime);let r=performance.now()-e,i=Sr.transferToImageBitmap();kr({type:"frame",seq:t.seq,bitmap:i,cost:r,active:Vt.active,finish:Oi},[i]);break}}}catch(e){kr({type:"error",seq:t.type==="render"||t.type==="advance"?t.seq:-1,message:e instanceof Error?e.message:String(e)})}};kr({type:"ready"});})();
`});var si={};_t(si,{default:()=>y$});var y$,ni=J_(()=>{y$=`flf2a$ 6 5 16 15 15 0 24463 239
Standard by Glenn Chappell & Ian Chai 3/93 -- based on Frank's .sig
Includes ISO Latin-1
figlet release 2.1 -- 12 Aug 1994
Modified for figlet 2.2 by John Cowan <cowan@ccil.org>
  to add Latin-{2,3,4,5} support (Unicode U+0100-017F).
Permission is hereby given to modify this font, as long as the
modifier's name is placed on a comment line.

Modified by Paul Burton <solution@earthlink.net> 12/96 to include new parameter
supported by FIGlet and FIGWin.  May also be slightly modified for better use
of new full-width/kern/smush alternatives, but default output is NOT changed.

Font modified May 20, 2012 by patorjk to add the 0xCA0 character

Updated 2026.11.19 by Kkkermit. Added characters: \u2018 \u2019 \u201C \u201D \u2013 \u2014 \u2026 \u2022 \u20AC
 $@
 $@
 $@
 $@
 $@
 $@@
  _ @
 | |@
 | |@
 |_|@
 (_)@
    @@
  _ _ @
 ( | )@
  V V @
   $  @
   $  @
      @@
    _  _   @
  _| || |_ @
 |_  ..  _|@
 |_      _|@
   |_||_|  @
           @@
   _  @
  | | @
 / __)@
 \\__ \\@
 (   /@
  |_| @@
  _  __@
 (_)/ /@
   / / @
  / /_ @
 /_/(_)@
       @@
   ___   @
  ( _ )  @
  / _ \\/\\@
 | (_>  <@
  \\___/\\/@
         @@
  _ @
 ( )@
 |/ @
  $ @
  $ @
    @@
   __@
  / /@
 | | @
 | | @
 | | @
  \\_\\@@
 __  @
 \\ \\ @
  | |@
  | |@
  | |@
 /_/ @@
       @
 __/\\__@
 \\    /@
 /_  _\\@
   \\/  @
       @@
        @
    _   @
  _| |_ @
 |_   _|@
   |_|  @
        @@
    @
    @
    @
  _ @
 ( )@
 |/ @@
        @
        @
  _____ @
 |_____|@
    $   @
        @@
    @
    @
    @
  _ @
 (_)@
    @@
     __@
    / /@
   / / @
  / /  @
 /_/   @
       @@
   ___  @
  / _ \\ @
 | | | |@
 | |_| |@
  \\___/ @
        @@
  _ @
 / |@
 | |@
 | |@
 |_|@
    @@
  ____  @
 |___ \\ @
   __) |@
  / __/ @
 |_____|@
        @@
  _____ @
 |___ / @
   |_ \\ @
  ___) |@
 |____/ @
        @@
  _  _   @
 | || |  @
 | || |_ @
 |__   _|@
    |_|  @
         @@
  ____  @
 | ___| @
 |___ \\ @
  ___) |@
 |____/ @
        @@
   __   @
  / /_  @
 | '_ \\ @
 | (_) |@
  \\___/ @
        @@
  _____ @
 |___  |@
    / / @
   / /  @
  /_/   @
        @@
   ___  @
  ( _ ) @
  / _ \\ @
 | (_) |@
  \\___/ @
        @@
   ___  @
  / _ \\ @
 | (_) |@
  \\__, |@
    /_/ @
        @@
    @
  _ @
 (_)@
  _ @
 (_)@
    @@
    @
  _ @
 (_)@
  _ @
 ( )@
 |/ @@
   __@
  / /@
 / / @
 \\ \\ @
  \\_\\@
     @@
        @
  _____ @
 |_____|@
 |_____|@
    $   @
        @@
 __  @
 \\ \\ @
  \\ \\@
  / /@
 /_/ @
     @@
  ___ @
 |__ \\@
   / /@
  |_| @
  (_) @
      @@
    ____  @
   / __ \\ @
  / / _\` |@
 | | (_| |@
  \\ \\__,_|@
   \\____/ @@
     _    @
    / \\   @
   / _ \\  @
  / ___ \\ @
 /_/   \\_\\@
          @@
  ____  @
 | __ ) @
 |  _ \\ @
 | |_) |@
 |____/ @
        @@
   ____ @
  / ___|@
 | |    @
 | |___ @
  \\____|@
        @@
  ____  @
 |  _ \\ @
 | | | |@
 | |_| |@
 |____/ @
        @@
  _____ @
 | ____|@
 |  _|  @
 | |___ @
 |_____|@
        @@
  _____ @
 |  ___|@
 | |_   @
 |  _|  @
 |_|    @
        @@
   ____ @
  / ___|@
 | |  _ @
 | |_| |@
  \\____|@
        @@
  _   _ @
 | | | |@
 | |_| |@
 |  _  |@
 |_| |_|@
        @@
  ___ @
 |_ _|@
  | | @
  | | @
 |___|@
      @@
      _ @
     | |@
  _  | |@
 | |_| |@
  \\___/ @
        @@
  _  __@
 | |/ /@
 | ' / @
 | . \\ @
 |_|\\_\\@
       @@
  _     @
 | |    @
 | |    @
 | |___ @
 |_____|@
        @@
  __  __ @
 |  \\/  |@
 | |\\/| |@
 | |  | |@
 |_|  |_|@
         @@
  _   _ @
 | \\ | |@
 |  \\| |@
 | |\\  |@
 |_| \\_|@
        @@
   ___  @
  / _ \\ @
 | | | |@
 | |_| |@
  \\___/ @
        @@
  ____  @
 |  _ \\ @
 | |_) |@
 |  __/ @
 |_|    @
        @@
   ___  @
  / _ \\ @
 | | | |@
 | |_| |@
  \\__\\_\\@
        @@
  ____  @
 |  _ \\ @
 | |_) |@
 |  _ < @
 |_| \\_\\@
        @@
  ____  @
 / ___| @
 \\___ \\ @
  ___) |@
 |____/ @
        @@
  _____ @
 |_   _|@
   | |  @
   | |  @
   |_|  @
        @@
  _   _ @
 | | | |@
 | | | |@
 | |_| |@
  \\___/ @
        @@
 __     __@
 \\ \\   / /@
  \\ \\ / / @
   \\ V /  @
    \\_/   @
          @@
 __        __@
 \\ \\      / /@
  \\ \\ /\\ / / @
   \\ V  V /  @
    \\_/\\_/   @
             @@
 __  __@
 \\ \\/ /@
  \\  / @
  /  \\ @
 /_/\\_\\@
       @@
 __   __@
 \\ \\ / /@
  \\ V / @
   | |  @
   |_|  @
        @@
  _____@
 |__  /@
   / / @
  / /_ @
 /____|@
       @@
  __ @
 | _|@
 | | @
 | | @
 | | @
 |__|@@
 __    @
 \\ \\   @
  \\ \\  @
   \\ \\ @
    \\_\\@
       @@
  __ @
 |_ |@
  | |@
  | |@
  | |@
 |__|@@
  /\\ @
 |/\\|@
   $ @
   $ @
   $ @
     @@
        @
        @
        @
        @
  _____ @
 |_____|@@
  _ @
 ( )@
  \\|@
  $ @
  $ @
    @@
        @
   __ _ @
  / _\` |@
 | (_| |@
  \\__,_|@
        @@
  _     @
 | |__  @
 | '_ \\ @
 | |_) |@
 |_.__/ @
        @@
       @
   ___ @
  / __|@
 | (__ @
  \\___|@
       @@
      _ @
   __| |@
  / _\` |@
 | (_| |@
  \\__,_|@
        @@
       @
   ___ @
  / _ \\@
 |  __/@
  \\___|@
       @@
   __ @
  / _|@
 | |_ @
 |  _|@
 |_|  @
      @@
        @
   __ _ @
  / _\` |@
 | (_| |@
  \\__, |@
  |___/ @@
  _     @
 | |__  @
 | '_ \\ @
 | | | |@
 |_| |_|@
        @@
  _ @
 (_)@
 | |@
 | |@
 |_|@
    @@
    _ @
   (_)@
   | |@
   | |@
  _/ |@
 |__/ @@
  _    @
 | | __@
 | |/ /@
 |   < @
 |_|\\_\\@
       @@
  _ @
 | |@
 | |@
 | |@
 |_|@
    @@
            @
  _ __ ___  @
 | '_ \` _ \\ @
 | | | | | |@
 |_| |_| |_|@
            @@
        @
  _ __  @
 | '_ \\ @
 | | | |@
 |_| |_|@
        @@
        @
   ___  @
  / _ \\ @
 | (_) |@
  \\___/ @
        @@
        @
  _ __  @
 | '_ \\ @
 | |_) |@
 | .__/ @
 |_|    @@
        @
   __ _ @
  / _\` |@
 | (_| |@
  \\__, |@
     |_|@@
       @
  _ __ @
 | '__|@
 | |   @
 |_|   @
       @@
      @
  ___ @
 / __|@
 \\__ \\@
 |___/@
      @@
  _   @
 | |_ @
 | __|@
 | |_ @
  \\__|@
      @@
        @
  _   _ @
 | | | |@
 | |_| |@
  \\__,_|@
        @@
        @
 __   __@
 \\ \\ / /@
  \\ V / @
   \\_/  @
        @@
           @
 __      __@
 \\ \\ /\\ / /@
  \\ V  V / @
   \\_/\\_/  @
           @@
       @
 __  __@
 \\ \\/ /@
  >  < @
 /_/\\_\\@
       @@
        @
  _   _ @
 | | | |@
 | |_| |@
  \\__, |@
  |___/ @@
      @
  ____@
 |_  /@
  / / @
 /___|@
      @@
    __@
   / /@
  | | @
 < <  @
  | | @
   \\_\\@@
  _ @
 | |@
 | |@
 | |@
 | |@
 |_|@@
 __   @
 \\ \\  @
  | | @
   > >@
  | | @
 /_/  @@
  /\\/|@
 |/\\/ @
   $  @
   $  @
   $  @
      @@
  _   _ @
 (_)_(_)@
   /_\\  @
  / _ \\ @
 /_/ \\_\\@
        @@
  _   _ @
 (_)_(_)@
  / _ \\ @
 | |_| |@
  \\___/ @
        @@
  _   _ @
 (_) (_)@
 | | | |@
 | |_| |@
  \\___/ @
        @@
  _   _ @
 (_)_(_)@
  / _\` |@
 | (_| |@
  \\__,_|@
        @@
  _   _ @
 (_)_(_)@
  / _ \\ @
 | (_) |@
  \\___/ @
        @@
  _   _ @
 (_) (_)@
 | | | |@
 | |_| |@
  \\__,_|@
        @@
   ___ @
  / _ \\@
 | |/ /@
 | |\\ \\@
 | ||_/@
 |_|   @@
160  NO-BREAK SPACE
 $@
 $@
 $@
 $@
 $@
 $@@
161  INVERTED EXCLAMATION MARK
  _ @
 (_)@
 | |@
 | |@
 |_|@
    @@
162  CENT SIGN
    _  @
   | | @
  / __)@
 | (__ @
  \\   )@
   |_| @@
163  POUND SIGN
    ___  @
   / ,_\\ @
 _| |_   @
  | |___ @
 (_,____|@
         @@
164  CURRENCY SIGN
 /\\___/\\@
 \\  _  /@
 | (_) |@
 / ___ \\@
 \\/   \\/@
        @@
165  YEN SIGN
  __ __ @
  \\ V / @
 |__ __|@
 |__ __|@
   |_|  @
        @@
166  BROKEN BAR
  _ @
 | |@
 |_|@
  _ @
 | |@
 |_|@@
167  SECTION SIGN
    __ @
  _/ _)@
 / \\ \\ @
 \\ \\\\ \\@
  \\ \\_/@
 (__/  @@
168  DIAERESIS
  _   _ @
 (_) (_)@
  $   $ @
  $   $ @
  $   $ @
        @@
169  COPYRIGHT SIGN
    _____   @
   / ___ \\  @
  / / __| \\ @
 | | (__   |@
  \\ \\___| / @
   \\_____/  @@
170  FEMININE ORDINAL INDICATOR
  __ _ @
 / _\` |@
 \\__,_|@
 |____|@
    $  @
       @@
171  LEFT-POINTING DOUBLE ANGLE QUOTATION MARK
   ____@
  / / /@
 / / / @
 \\ \\ \\ @
  \\_\\_\\@
       @@
172  NOT SIGN
        @
  _____ @
 |___  |@
     |_|@
    $   @
        @@
173  SOFT HYPHEN
       @
       @
  ____ @
 |____|@
    $  @
       @@
174  REGISTERED SIGN
    _____   @
   / ___ \\  @
  / | _ \\ \\ @
 |  |   /  |@
  \\ |_|_\\ / @
   \\_____/  @@
175  MACRON
  _____ @
 |_____|@
    $   @
    $   @
    $   @
        @@
176  DEGREE SIGN
   __  @
  /  \\ @
 | () |@
  \\__/ @
    $  @
       @@
177  PLUS-MINUS SIGN
    _   @
  _| |_ @
 |_   _|@
  _|_|_ @
 |_____|@
        @@
178  SUPERSCRIPT TWO
  ___ @
 |_  )@
  / / @
 /___|@
   $  @
      @@
179  SUPERSCRIPT THREE
  ____@
 |__ /@
  |_ \\@
 |___/@
   $  @
      @@
180  ACUTE ACCENT
  __@
 /_/@
  $ @
  $ @
  $ @
    @@
181  MICRO SIGN
        @
  _   _ @
 | | | |@
 | |_| |@
 | ._,_|@
 |_|    @@
182  PILCROW SIGN
   _____ @
  /     |@
 | (| | |@
  \\__ | |@
    |_|_|@
         @@
183  MIDDLE DOT
    @
  _ @
 (_)@
  $ @
  $ @
    @@
184  CEDILLA
    @
    @
    @
    @
  _ @
 )_)@@
185  SUPERSCRIPT ONE
  _ @
 / |@
 | |@
 |_|@
  $ @
    @@
186  MASCULINE ORDINAL INDICATOR
  ___ @
 / _ \\@
 \\___/@
 |___|@
   $  @
      @@
187  RIGHT-POINTING DOUBLE ANGLE QUOTATION MARK
 ____  @
 \\ \\ \\ @
  \\ \\ \\@
  / / /@
 /_/_/ @
       @@
188  VULGAR FRACTION ONE QUARTER
  _   __    @
 / | / / _  @
 | |/ / | | @
 |_/ /|_  _|@
  /_/   |_| @
            @@
189  VULGAR FRACTION ONE HALF
  _   __   @
 / | / /__ @
 | |/ /_  )@
 |_/ / / / @
  /_/ /___|@
           @@
190  VULGAR FRACTION THREE QUARTERS
  ____  __    @
 |__ / / / _  @
  |_ \\/ / | | @
 |___/ /|_  _|@
    /_/   |_| @
              @@
191  INVERTED QUESTION MARK
   _  @
  (_) @
  | | @
 / /_ @
 \\___|@
      @@
192  LATIN CAPITAL LETTER A WITH GRAVE
   __   @
   \\_\\  @
   /_\\  @
  / _ \\ @
 /_/ \\_\\@
        @@
193  LATIN CAPITAL LETTER A WITH ACUTE
    __  @
   /_/  @
   /_\\  @
  / _ \\ @
 /_/ \\_\\@
        @@
194  LATIN CAPITAL LETTER A WITH CIRCUMFLEX
   //\\  @
  |/_\\| @
   /_\\  @
  / _ \\ @
 /_/ \\_\\@
        @@
195  LATIN CAPITAL LETTER A WITH TILDE
   /\\/| @
  |/\\/  @
   /_\\  @
  / _ \\ @
 /_/ \\_\\@
        @@
196  LATIN CAPITAL LETTER A WITH DIAERESIS
  _   _ @
 (_)_(_)@
   /_\\  @
  / _ \\ @
 /_/ \\_\\@
        @@
197  LATIN CAPITAL LETTER A WITH RING ABOVE
    _   @
   (o)  @
   /_\\  @
  / _ \\ @
 /_/ \\_\\@
        @@
198  LATIN CAPITAL LETTER AE
     ______ @
    /  ____|@
   / _  _|  @
  / __ |___ @
 /_/ |_____|@
            @@
199  LATIN CAPITAL LETTER C WITH CEDILLA
   ____ @
  / ___|@
 | |    @
 | |___ @
  \\____|@
    )_) @@
200  LATIN CAPITAL LETTER E WITH GRAVE
   __   @
  _\\_\\_ @
 | ____|@
 |  _|_ @
 |_____|@
        @@
201  LATIN CAPITAL LETTER E WITH ACUTE
    __  @
  _/_/_ @
 | ____|@
 |  _|_ @
 |_____|@
        @@
202  LATIN CAPITAL LETTER E WITH CIRCUMFLEX
   //\\  @
  |/_\\| @
 | ____|@
 |  _|_ @
 |_____|@
        @@
203  LATIN CAPITAL LETTER E WITH DIAERESIS
  _   _ @
 (_)_(_)@
 | ____|@
 |  _|_ @
 |_____|@
        @@
204  LATIN CAPITAL LETTER I WITH GRAVE
  __  @
  \\_\\ @
 |_ _|@
  | | @
 |___|@
      @@
205  LATIN CAPITAL LETTER I WITH ACUTE
   __ @
  /_/ @
 |_ _|@
  | | @
 |___|@
      @@
206  LATIN CAPITAL LETTER I WITH CIRCUMFLEX
  //\\ @
 |/_\\|@
 |_ _|@
  | | @
 |___|@
      @@
207  LATIN CAPITAL LETTER I WITH DIAERESIS
  _   _ @
 (_)_(_)@
  |_ _| @
   | |  @
  |___| @
        @@
208  LATIN CAPITAL LETTER ETH
    ____  @
   |  _ \\ @
  _| |_| |@
 |__ __| |@
   |____/ @
          @@
209  LATIN CAPITAL LETTER N WITH TILDE
   /\\/|@
  |/\\/ @
 | \\| |@
 | .\` |@
 |_|\\_|@
       @@
210  LATIN CAPITAL LETTER O WITH GRAVE
   __   @
   \\_\\  @
  / _ \\ @
 | |_| |@
  \\___/ @
        @@
211  LATIN CAPITAL LETTER O WITH ACUTE
    __  @
   /_/  @
  / _ \\ @
 | |_| |@
  \\___/ @
        @@
212  LATIN CAPITAL LETTER O WITH CIRCUMFLEX
   //\\  @
  |/_\\| @
  / _ \\ @
 | |_| |@
  \\___/ @
        @@
213  LATIN CAPITAL LETTER O WITH TILDE
   /\\/| @
  |/\\/  @
  / _ \\ @
 | |_| |@
  \\___/ @
        @@
214  LATIN CAPITAL LETTER O WITH DIAERESIS
  _   _ @
 (_)_(_)@
  / _ \\ @
 | |_| |@
  \\___/ @
        @@
215  MULTIPLICATION SIGN
     @
     @
 /\\/\\@
 >  <@
 \\/\\/@
     @@
216  LATIN CAPITAL LETTER O WITH STROKE
   ____ @
  / _// @
 | |// |@
 | //| |@
  //__/ @
        @@
217  LATIN CAPITAL LETTER U WITH GRAVE
   __   @
  _\\_\\_ @
 | | | |@
 | |_| |@
  \\___/ @
        @@
218  LATIN CAPITAL LETTER U WITH ACUTE
    __  @
  _/_/_ @
 | | | |@
 | |_| |@
  \\___/ @
        @@
219  LATIN CAPITAL LETTER U WITH CIRCUMFLEX
   //\\  @
  |/ \\| @
 | | | |@
 | |_| |@
  \\___/ @
        @@
220  LATIN CAPITAL LETTER U WITH DIAERESIS
  _   _ @
 (_) (_)@
 | | | |@
 | |_| |@
  \\___/ @
        @@
221  LATIN CAPITAL LETTER Y WITH ACUTE
    __  @
 __/_/__@
 \\ \\ / /@
  \\ V / @
   |_|  @
        @@
222  LATIN CAPITAL LETTER THORN
  _     @
 | |___ @
 |  __ \\@
 |  ___/@
 |_|    @
        @@
223  LATIN SMALL LETTER SHARP S
   ___ @
  / _ \\@
 | |/ /@
 | |\\ \\@
 | ||_/@
 |_|   @@
224  LATIN SMALL LETTER A WITH GRAVE
   __   @
   \\_\\_ @
  / _\` |@
 | (_| |@
  \\__,_|@
        @@
225  LATIN SMALL LETTER A WITH ACUTE
    __  @
   /_/_ @
  / _\` |@
 | (_| |@
  \\__,_|@
        @@
226  LATIN SMALL LETTER A WITH CIRCUMFLEX
   //\\  @
  |/_\\| @
  / _\` |@
 | (_| |@
  \\__,_|@
        @@
227  LATIN SMALL LETTER A WITH TILDE
   /\\/| @
  |/\\/_ @
  / _\` |@
 | (_| |@
  \\__,_|@
        @@
228  LATIN SMALL LETTER A WITH DIAERESIS
  _   _ @
 (_)_(_)@
  / _\` |@
 | (_| |@
  \\__,_|@
        @@
229  LATIN SMALL LETTER A WITH RING ABOVE
    __  @
   (()) @
  / _ '|@
 | (_| |@
  \\__,_|@
        @@
230  LATIN SMALL LETTER AE
           @
   __ ____ @
  / _\`  _ \\@
 | (_|  __/@
  \\__,____|@
           @@
231  LATIN SMALL LETTER C WITH CEDILLA
       @
   ___ @
  / __|@
 | (__ @
  \\___|@
   )_) @@
232  LATIN SMALL LETTER E WITH GRAVE
   __  @
   \\_\\ @
  / _ \\@
 |  __/@
  \\___|@
       @@
233  LATIN SMALL LETTER E WITH ACUTE
    __ @
   /_/ @
  / _ \\@
 |  __/@
  \\___|@
       @@
234  LATIN SMALL LETTER E WITH CIRCUMFLEX
   //\\ @
  |/_\\|@
  / _ \\@
 |  __/@
  \\___|@
       @@
235  LATIN SMALL LETTER E WITH DIAERESIS
  _   _ @
 (_)_(_)@
  / _ \\ @
 |  __/ @
  \\___| @
        @@
236  LATIN SMALL LETTER I WITH GRAVE
 __ @
 \\_\\@
 | |@
 | |@
 |_|@
    @@
237  LATIN SMALL LETTER I WITH ACUTE
  __@
 /_/@
 | |@
 | |@
 |_|@
    @@
238  LATIN SMALL LETTER I WITH CIRCUMFLEX
  //\\ @
 |/_\\|@
  | | @
  | | @
  |_| @
      @@
239  LATIN SMALL LETTER I WITH DIAERESIS
  _   _ @
 (_)_(_)@
   | |  @
   | |  @
   |_|  @
        @@
240  LATIN SMALL LETTER ETH
   /\\/\\ @
   >  < @
  _\\/\\ |@
 / __\` |@
 \\____/ @
        @@
241  LATIN SMALL LETTER N WITH TILDE
   /\\/| @
  |/\\/  @
 | '_ \\ @
 | | | |@
 |_| |_|@
        @@
242  LATIN SMALL LETTER O WITH GRAVE
   __   @
   \\_\\  @
  / _ \\ @
 | (_) |@
  \\___/ @
        @@
243  LATIN SMALL LETTER O WITH ACUTE
    __  @
   /_/  @
  / _ \\ @
 | (_) |@
  \\___/ @
        @@
244  LATIN SMALL LETTER O WITH CIRCUMFLEX
   //\\  @
  |/_\\| @
  / _ \\ @
 | (_) |@
  \\___/ @
        @@
245  LATIN SMALL LETTER O WITH TILDE
   /\\/| @
  |/\\/  @
  / _ \\ @
 | (_) |@
  \\___/ @
        @@
246  LATIN SMALL LETTER O WITH DIAERESIS
  _   _ @
 (_)_(_)@
  / _ \\ @
 | (_) |@
  \\___/ @
        @@
247  DIVISION SIGN
        @
    _   @
  _(_)_ @
 |_____|@
   (_)  @
        @@
248  LATIN SMALL LETTER O WITH STROKE
         @
   ____  @
  / _//\\ @
 | (//) |@
  \\//__/ @
         @@
249  LATIN SMALL LETTER U WITH GRAVE
   __   @
  _\\_\\_ @
 | | | |@
 | |_| |@
  \\__,_|@
        @@
250  LATIN SMALL LETTER U WITH ACUTE
    __  @
  _/_/_ @
 | | | |@
 | |_| |@
  \\__,_|@
        @@
251  LATIN SMALL LETTER U WITH CIRCUMFLEX
   //\\  @
  |/ \\| @
 | | | |@
 | |_| |@
  \\__,_|@
        @@
252  LATIN SMALL LETTER U WITH DIAERESIS
  _   _ @
 (_) (_)@
 | | | |@
 | |_| |@
  \\__,_|@
        @@
253  LATIN SMALL LETTER Y WITH ACUTE
    __  @
  _/_/_ @
 | | | |@
 | |_| |@
  \\__, |@
  |___/ @@
254  LATIN SMALL LETTER THORN
  _     @
 | |__  @
 | '_ \\ @
 | |_) |@
 | .__/ @
 |_|    @@
255  LATIN SMALL LETTER Y WITH DIAERESIS
  _   _ @
 (_) (_)@
 | | | |@
 | |_| |@
  \\__, |@
  |___/ @@
0x0100  LATIN CAPITAL LETTER A WITH MACRON
   ____ @
  /___/ @
   /_\\  @
  / _ \\ @
 /_/ \\_\\@
        @@
0x0101  LATIN SMALL LETTER A WITH MACRON
    ___ @
   /_ _/@
  / _\` |@
 | (_| |@
  \\__,_|@
        @@
0x0102  LATIN CAPITAL LETTER A WITH BREVE
  _   _ @
  \\\\_// @
   /_\\  @
  / _ \\ @
 /_/ \\_\\@
        @@
0x0103  LATIN SMALL LETTER A WITH BREVE
   \\_/  @
   ___  @
  / _\` |@
 | (_| |@
  \\__,_|@
        @@
0x0104  LATIN CAPITAL LETTER A WITH OGONEK
        @
    _   @
   /_\\  @
  / _ \\ @
 /_/ \\_\\@
     (_(@@
0x0105  LATIN SMALL LETTER A WITH OGONEK
        @
   __ _ @
  / _\` |@
 | (_| |@
  \\__,_|@
     (_(@@
0x0106  LATIN CAPITAL LETTER C WITH ACUTE
     __ @
   _/_/ @
  / ___|@
 | |___ @
  \\____|@
        @@
0x0107  LATIN SMALL LETTER C WITH ACUTE
    __ @
   /__/@
  / __|@
 | (__ @
  \\___|@
       @@
0x0108  LATIN CAPITAL LETTER C WITH CIRCUMFLEX
     /\\ @
   _//\\\\@
  / ___|@
 | |___ @
  \\____|@
        @@
0x0109  LATIN SMALL LETTER C WITH CIRCUMFLEX
    /\\ @
   /_\\ @
  / __|@
 | (__ @
  \\___|@
       @@
0x010A  LATIN CAPITAL LETTER C WITH DOT ABOVE
    []  @
   ____ @
  / ___|@
 | |___ @
  \\____|@
        @@
0x010B  LATIN SMALL LETTER C WITH DOT ABOVE
   []  @
   ___ @
  / __|@
 | (__ @
  \\___|@
       @@
0x010C  LATIN CAPITAL LETTER C WITH CARON
   \\\\// @
   _\\/_ @
  / ___|@
 | |___ @
  \\____|@
        @@
0x010D  LATIN SMALL LETTER C WITH CARON
   \\\\//@
   _\\/ @
  / __|@
 | (__ @
  \\___|@
       @@
0x010E  LATIN CAPITAL LETTER D WITH CARON
   \\\\// @
  __\\/  @
 |  _ \\ @
 | |_| |@
 |____/ @
        @@
0x010F  LATIN SMALL LETTER D WITH CARON
  \\/  _ @
   __| |@
  / _\` |@
 | (_| |@
  \\__,_|@
        @@
0x0110  LATIN CAPITAL LETTER D WITH STROKE
   ____   @
  |_ __ \\ @
 /| |/ | |@
 /|_|/_| |@
  |_____/ @
          @@
0x0111  LATIN SMALL LETTER D WITH STROKE
    ---|@
   __| |@
  / _\` |@
 | (_| |@
  \\__,_|@
        @@
0x0112  LATIN CAPITAL LETTER E WITH MACRON
   ____ @
  /___/ @
 | ____|@
 |  _|_ @
 |_____|@
        @@
0x0113  LATIN SMALL LETTER E WITH MACRON
    ____@
   /_ _/@
  / _ \\ @
 |  __/ @
  \\___| @
        @@
0x0114  LATIN CAPITAL LETTER E WITH BREVE
  _   _ @
  \\\\_// @
 | ____|@
 |  _|_ @
 |_____|@
        @@
0x0115  LATIN SMALL LETTER E WITH BREVE
  \\\\  //@
    --  @
  / _ \\ @
 |  __/ @
  \\___| @
        @@
0x0116  LATIN CAPITAL LETTER E WITH DOT ABOVE
    []  @
  _____ @
 | ____|@
 |  _|_ @
 |_____|@
        @@
0x0117  LATIN SMALL LETTER E WITH DOT ABOVE
    [] @
    __ @
  / _ \\@
 |  __/@
  \\___|@
       @@
0x0118  LATIN CAPITAL LETTER E WITH OGONEK
        @
  _____ @
 | ____|@
 |  _|_ @
 |_____|@
    (__(@@
0x0119  LATIN SMALL LETTER E WITH OGONEK
       @
   ___ @
  / _ \\@
 |  __/@
  \\___|@
    (_(@@
0x011A  LATIN CAPITAL LETTER E WITH CARON
   \\\\// @
  __\\/_ @
 | ____|@
 |  _|_ @
 |_____|@
        @@
0x011B  LATIN SMALL LETTER E WITH CARON
   \\\\//@
    \\/ @
  / _ \\@
 |  __/@
  \\___|@
       @@
0x011C  LATIN CAPITAL LETTER G WITH CIRCUMFLEX
   _/\\_ @
  / ___|@
 | |  _ @
 | |_| |@
  \\____|@
        @@
0x011D  LATIN SMALL LETTER G WITH CIRCUMFLEX
     /\\ @
   _/_ \\@
  / _\` |@
 | (_| |@
  \\__, |@
  |___/ @@
0x011E  LATIN CAPITAL LETTER G WITH BREVE
   _\\/_ @
  / ___|@
 | |  _ @
 | |_| |@
  \\____|@
        @@
0x011F  LATIN SMALL LETTER G WITH BREVE
  \\___/ @
   __ _ @
  / _\` |@
 | (_| |@
  \\__, |@
  |___/ @@
0x0120  LATIN CAPITAL LETTER G WITH DOT ABOVE
   _[]_ @
  / ___|@
 | |  _ @
 | |_| |@
  \\____|@
        @@
0x0121  LATIN SMALL LETTER G WITH DOT ABOVE
   []   @
   __ _ @
  / _\` |@
 | (_| |@
  \\__, |@
  |___/ @@
0x0122  LATIN CAPITAL LETTER G WITH CEDILLA
   ____ @
  / ___|@
 | |  _ @
 | |_| |@
  \\____|@
   )__) @@
0x0123  LATIN SMALL LETTER G WITH CEDILLA
        @
   __ _ @
  / _\` |@
 | (_| |@
  \\__, |@
  |_))))@@
0x0124  LATIN CAPITAL LETTER H WITH CIRCUMFLEX
  _/ \\_ @
 | / \\ |@
 | |_| |@
 |  _  |@
 |_| |_|@
        @@
0x0125  LATIN SMALL LETTER H WITH CIRCUMFLEX
  _  /\\ @
 | |//\\ @
 | '_ \\ @
 | | | |@
 |_| |_|@
        @@
0x0126  LATIN CAPITAL LETTER H WITH STROKE
  _   _ @
 | |=| |@
 | |_| |@
 |  _  |@
 |_| |_|@
        @@
0x0127  LATIN SMALL LETTER H WITH STROKE
  _     @
 |=|__  @
 | '_ \\ @
 | | | |@
 |_| |_|@
        @@
0x0128  LATIN CAPITAL LETTER I WITH TILDE
  /\\//@
 |_ _|@
  | | @
  | | @
 |___|@
      @@
0x0129  LATIN SMALL LETTER I WITH TILDE
    @
 /\\/@
 | |@
 | |@
 |_|@
    @@
0x012A  LATIN CAPITAL LETTER I WITH MACRON
 /___/@
 |_ _|@
  | | @
  | | @
 |___|@
      @@
0x012B  LATIN SMALL LETTER I WITH MACRON
  ____@
 /___/@
  | | @
  | | @
  |_| @
      @@
0x012C  LATIN CAPITAL LETTER I WITH BREVE
  \\__/@
 |_ _|@
  | | @
  | | @
 |___|@
      @@
0x012D  LATIN SMALL LETTER I WITH BREVE
    @
 \\_/@
 | |@
 | |@
 |_|@
    @@
0x012E  LATIN CAPITAL LETTER I WITH OGONEK
  ___ @
 |_ _|@
  | | @
  | | @
 |___|@
  (__(@@
0x012F  LATIN SMALL LETTER I WITH OGONEK
  _  @
 (_) @
 | | @
 | | @
 |_|_@
  (_(@@
0x0130  LATIN CAPITAL LETTER I WITH DOT ABOVE
  _[] @
 |_ _|@
  | | @
  | | @
 |___|@
      @@
0x0131  LATIN SMALL LETTER DOTLESS I
    @
  _ @
 | |@
 | |@
 |_|@
    @@
0x0132  LATIN CAPITAL LIGATURE IJ
  ___  _ @
 |_ _|| |@
  | | | |@
  | |_| |@
 |__|__/ @
         @@
0x0133  LATIN SMALL LIGATURE IJ
  _   _ @
 (_) (_)@
 | | | |@
 | | | |@
 |_|_/ |@
   |__/ @@
0x0134  LATIN CAPITAL LETTER J WITH CIRCUMFLEX
      /\\ @
     /_\\|@
  _  | | @
 | |_| | @
  \\___/  @
         @@
0x0135  LATIN SMALL LETTER J WITH CIRCUMFLEX
    /\\@
   /_\\@
   | |@
   | |@
  _/ |@
 |__/ @@
0x0136  LATIN CAPITAL LETTER K WITH CEDILLA
  _  _  @
 | |/ / @
 | ' /  @
 | . \\  @
 |_|\\_\\ @
    )__)@@
0x0137  LATIN SMALL LETTER K WITH CEDILLA
  _    @
 | | __@
 | |/ /@
 |   < @
 |_|\\_\\@
    )_)@@
0x0138  LATIN SMALL LETTER KRA
       @
  _ __ @
 | |/ \\@
 |   < @
 |_|\\_\\@
       @@
0x0139  LATIN CAPITAL LETTER L WITH ACUTE
  _   //@
 | | // @
 | |    @
 | |___ @
 |_____|@
        @@
0x013A  LATIN SMALL LETTER L WITH ACUTE
  //@
 | |@
 | |@
 | |@
 |_|@
    @@
0x013B  LATIN CAPITAL LETTER L WITH CEDILLA
  _     @
 | |    @
 | |    @
 | |___ @
 |_____|@
    )__)@@
0x013C  LATIN SMALL LETTER L WITH CEDILLA
  _   @
 | |  @
 | |  @
 | |  @
 |_|  @
   )_)@@
0x013D  LATIN CAPITAL LETTER L WITH CARON
  _ \\\\//@
 | | \\/ @
 | |    @
 | |___ @
 |_____|@
        @@
0x013E  LATIN SMALL LETTER L WITH CARON
  _ \\\\//@
 | | \\/ @
 | |    @
 | |    @
 |_|    @
        @@
0x013F  LATIN CAPITAL LETTER L WITH MIDDLE DOT
  _     @
 | |    @
 | | [] @
 | |___ @
 |_____|@
        @@
0x0140  LATIN SMALL LETTER L WITH MIDDLE DOT
  _    @
 | |   @
 | | []@
 | |   @
 |_|   @
       @@
0x0141  LATIN CAPITAL LETTER L WITH STROKE
  __    @
 | //   @
 |//|   @
 // |__ @
 |_____|@
        @@
0x0142  LATIN SMALL LETTER L WITH STROKE
  _ @
 | |@
 |//@
 //|@
 |_|@
    @@
0x0143  LATIN CAPITAL LETTER N WITH ACUTE
  _/ /_ @
 | \\ | |@
 |  \\| |@
 | |\\  |@
 |_| \\_|@
        @@
0x0144  LATIN SMALL LETTER N WITH ACUTE
     _  @
  _ /_/ @
 | '_ \\ @
 | | | |@
 |_| |_|@
        @@
0x0145  LATIN CAPITAL LETTER N WITH CEDILLA
  _   _ @
 | \\ | |@
 |  \\| |@
 | |\\  |@
 |_| \\_|@
 )_)    @@
0x0146  LATIN SMALL LETTER N WITH CEDILLA
        @
  _ __  @
 | '_ \\ @
 | | | |@
 |_| |_|@
 )_)    @@
0x0147  LATIN CAPITAL LETTER N WITH CARON
  _\\/ _ @
 | \\ | |@
 |  \\| |@
 | |\\  |@
 |_| \\_|@
        @@
0x0148  LATIN SMALL LETTER N WITH CARON
  \\\\//  @
  _\\/_  @
 | '_ \\ @
 | | | |@
 |_| |_|@
        @@
0x0149  LATIN SMALL LETTER N PRECEDED BY APOSTROPHE
          @
  _  __   @
 ( )| '_\\ @
 |/| | | |@
   |_| |_|@
          @@
0x014A  LATIN CAPITAL LETTER ENG
  _   _ @
 | \\ | |@
 |  \\| |@
 | |\\  |@
 |_| \\ |@
     )_)@@
0x014B  LATIN SMALL LETTER ENG
  _ __  @
 | '_ \\ @
 | | | |@
 |_| | |@
     | |@
    |__ @@
0x014C  LATIN CAPITAL LETTER O WITH MACRON
   ____ @
  /_ _/ @
  / _ \\ @
 | (_) |@
  \\___/ @
        @@
0x014D  LATIN SMALL LETTER O WITH MACRON
   ____ @
  /_ _/ @
  / _ \\ @
 | (_) |@
  \\___/ @
        @@
0x014E  LATIN CAPITAL LETTER O WITH BREVE
  \\   / @
   _-_  @
  / _ \\ @
 | |_| |@
  \\___/ @
        @@
0x014F  LATIN SMALL LETTER O WITH BREVE
  \\   / @
   _-_  @
  / _ \\ @
 | |_| |@
  \\___/ @
        @@
0x0150  LATIN CAPITAL LETTER O WITH DOUBLE ACUTE
    ___ @
   /_/_/@
  / _ \\ @
 | |_| |@
  \\___/ @
        @@
0x0151  LATIN SMALL LETTER O WITH DOUBLE ACUTE
    ___ @
   /_/_/@
  / _ \\ @
 | |_| |@
  \\___/ @
        @@
0x0152  LATIN CAPITAL LIGATURE OE
   ___  ___ @
  / _ \\| __|@
 | | | |  | @
 | |_| | |__@
  \\___/|____@
            @@
0x0153  LATIN SMALL LIGATURE OE
             @
   ___   ___ @
  / _ \\ / _ \\@
 | (_) |  __/@
  \\___/ \\___|@
             @@
0x0154  LATIN CAPITAL LETTER R WITH ACUTE
  _/_/  @
 |  _ \\ @
 | |_) |@
 |  _ < @
 |_| \\_\\@
        @@
0x0155  LATIN SMALL LETTER R WITH ACUTE
     __@
  _ /_/@
 | '__|@
 | |   @
 |_|   @
       @@
0x0156  LATIN CAPITAL LETTER R WITH CEDILLA
  ____  @
 |  _ \\ @
 | |_) |@
 |  _ < @
 |_| \\_\\@
 )_)    @@
0x0157  LATIN SMALL LETTER R WITH CEDILLA
       @
  _ __ @
 | '__|@
 | |   @
 |_|   @
   )_) @@
0x0158  LATIN CAPITAL LETTER R WITH CARON
  _\\_/  @
 |  _ \\ @
 | |_) |@
 |  _ < @
 |_| \\_\\@
        @@
0x0159  LATIN SMALL LETTER R WITH CARON
  \\\\// @
  _\\/_ @
 | '__|@
 | |   @
 |_|   @
       @@
0x015A  LATIN CAPITAL LETTER S WITH ACUTE
  _/_/  @
 / ___| @
 \\___ \\ @
  ___) |@
 |____/ @
        @@
0x015B  LATIN SMALL LETTER S WITH ACUTE
    __@
  _/_/@
 / __|@
 \\__ \\@
 |___/@
      @@
0x015C  LATIN CAPITAL LETTER S WITH CIRCUMFLEX
  _/\\_  @
 / ___| @
 \\___ \\ @
  ___) |@
 |____/ @
        @@
0x015D  LATIN SMALL LETTER S WITH CIRCUMFLEX
      @
  /_\\_@
 / __|@
 \\__ \\@
 |___/@
      @@
0x015E  LATIN CAPITAL LETTER S WITH CEDILLA
  ____  @
 / ___| @
 \\___ \\ @
  ___) |@
 |____/ @
    )__)@@
0x015F  LATIN SMALL LETTER S WITH CEDILLA
      @
  ___ @
 / __|@
 \\__ \\@
 |___/@
   )_)@@
0x0160  LATIN CAPITAL LETTER S WITH CARON
  _\\_/  @
 / ___| @
 \\___ \\ @
  ___) |@
 |____/ @
        @@
0x0161  LATIN SMALL LETTER S WITH CARON
  \\\\//@
  _\\/ @
 / __|@
 \\__ \\@
 |___/@
      @@
0x0162  LATIN CAPITAL LETTER T WITH CEDILLA
  _____ @
 |_   _|@
   | |  @
   | |  @
   |_|  @
    )__)@@
0x0163  LATIN SMALL LETTER T WITH CEDILLA
  _   @
 | |_ @
 | __|@
 | |_ @
  \\__|@
   )_)@@
0x0164  LATIN CAPITAL LETTER T WITH CARON
  _____ @
 |_   _|@
   | |  @
   | |  @
   |_|  @
        @@
0x0165  LATIN SMALL LETTER T WITH CARON
  \\/  @
 | |_ @
 | __|@
 | |_ @
  \\__|@
      @@
0x0166  LATIN CAPITAL LETTER T WITH STROKE
  _____ @
 |_   _|@
   | |  @
  -|-|- @
   |_|  @
        @@
0x0167  LATIN SMALL LETTER T WITH STROKE
  _   @
 | |_ @
 | __|@
 |-|_ @
  \\__|@
      @@
0x0168  LATIN CAPITAL LETTER U WITH TILDE
        @
  _/\\/_ @
 | | | |@
 | |_| |@
  \\___/ @
        @@
0x0169  LATIN SMALL LETTER U WITH TILDE
        @
  _/\\/_ @
 | | | |@
 | |_| |@
  \\__,_|@
        @@
0x016A  LATIN CAPITAL LETTER U WITH MACRON
   ____ @
  /__ _/@
 | | | |@
 | |_| |@
  \\___/ @
        @@
0x016B  LATIN SMALL LETTER U WITH MACRON
   ____ @
  / _  /@
 | | | |@
 | |_| |@
  \\__,_|@
        @@
0x016C  LATIN CAPITAL LETTER U WITH BREVE
        @
   \\_/_ @
 | | | |@
 | |_| |@
  \\____|@
        @@
0x016D  LATIN SMALL LETTER U WITH BREVE
        @
   \\_/_ @
 | | | |@
 | |_| |@
  \\__,_|@
        @@
0x016E  LATIN CAPITAL LETTER U WITH RING ABOVE
    O   @
  __  _ @
 | | | |@
 | |_| |@
  \\___/ @
        @@
0x016F  LATIN SMALL LETTER U WITH RING ABOVE
    O   @
  __ __ @
 | | | |@
 | |_| |@
  \\__,_|@
        @@
0x0170  LATIN CAPITAL LETTER U WITH DOUBLE ACUTE
   -- --@
  /_//_/@
 | | | |@
 | |_| |@
  \\___/ @
        @@
0x0171  LATIN SMALL LETTER U WITH DOUBLE ACUTE
    ____@
  _/_/_/@
 | | | |@
 | |_| |@
  \\__,_|@
        @@
0x0172  LATIN CAPITAL LETTER U WITH OGONEK
  _   _ @
 | | | |@
 | | | |@
 | |_| |@
  \\___/ @
    (__(@@
0x0173  LATIN SMALL LETTER U WITH OGONEK
        @
  _   _ @
 | | | |@
 | |_| |@
  \\__,_|@
     (_(@@
0x0174  LATIN CAPITAL LETTER W WITH CIRCUMFLEX
 __    /\\  __@
 \\ \\  //\\\\/ /@
  \\ \\ /\\ / / @
   \\ V  V /  @
    \\_/\\_/   @
             @@
0x0175  LATIN SMALL LETTER W WITH CIRCUMFLEX
      /\\   @
 __  //\\\\__@
 \\ \\ /\\ / /@
  \\ V  V / @
   \\_/\\_/  @
           @@
0x0176  LATIN CAPITAL LETTER Y WITH CIRCUMFLEX
    /\\  @
 __//\\\\ @
 \\ \\ / /@
  \\ V / @
   |_|  @
        @@
0x0177  LATIN SMALL LETTER Y WITH CIRCUMFLEX
    /\\  @
   //\\\\ @
 | | | |@
 | |_| |@
  \\__, |@
  |___/ @@
0x0178  LATIN CAPITAL LETTER Y WITH DIAERESIS
  []  []@
 __    _@
 \\ \\ / /@
  \\ V / @
   |_|  @
        @@
0x0179  LATIN CAPITAL LETTER Z WITH ACUTE
  __/_/@
 |__  /@
   / / @
  / /_ @
 /____|@
       @@
0x017A  LATIN SMALL LETTER Z WITH ACUTE
    _ @
  _/_/@
 |_  /@
  / / @
 /___|@
      @@
0x017B  LATIN CAPITAL LETTER Z WITH DOT ABOVE
  __[]_@
 |__  /@
   / / @
  / /_ @
 /____|@
       @@
0x017C  LATIN SMALL LETTER Z WITH DOT ABOVE
   [] @
  ____@
 |_  /@
  / / @
 /___|@
      @@
0x017D  LATIN CAPITAL LETTER Z WITH CARON
  _\\_/_@
 |__  /@
   / / @
  / /_ @
 /____|@
       @@
0x017E  LATIN SMALL LETTER Z WITH CARON
  \\\\//@
  _\\/_@
 |_  /@
  / / @
 /___|@
      @@
0x017F  LATIN SMALL LETTER LONG S
     __ @
    / _|@
 |-| |  @
 |-| |  @
   |_|  @
        @@
0x02C7  CARON
 \\\\//@
  \\/ @
    $@
    $@
    $@
    $@@
0x02D8  BREVE
 \\\\_//@
  \\_/ @
     $@
     $@
     $@
     $@@
0x02D9  DOT ABOVE
 []@
  $@
  $@
  $@
  $@
  $@@
0x02DB  OGONEK
    $@
    $@
    $@
    $@
    $@
 )_) @@
0x02DD  DOUBLE ACUTE ACCENT
  _ _ @
 /_/_/@
     $@
     $@
     $@
     $@@
0xCA0  KANNADA LETTER TTHA
   _____)@
  /_ ___/@
  / _ \\  @
 | (_) | @
 $\\___/$ @
         @@
0x2013  EN DASH
          @
          @
  _______ @
 |_______|@
     $    @
          @@
0x2014  EM DASH
              @
              @
  ___________ @
 |___________|@
       $      @
              @@
0x2018  LEFT SINGLE QUOTATION MARK
    @
  /|@
 (_)@
  $ @
  $ @
    @@
0x2019  RIGHT SINGLE QUOTATION MARK
  _ @
 ( )@
 |/ @
  $ @
  $ @
    @@
0x201C  LEFT DOUBLE QUOTATION MARK
      @
  /|/|@
 (_|_)@
   $  @
   $  @
      @@
0x201D  RIGHT DOUBLE QUOTATION MARK
  _ _ @
 ( | )@
 |/|/ @
   $  @
   $  @
      @@
0x2022  BULLET
     @
  __ @
 /  \\@
 \\__/@
  $  @
     @@
0x2026  HORIZONTAL ELLIPSIS
        @
        @
        @
  _ _ _ @
 (_|_|_)@
        @@
0x20AC  EURO SIGN
     ____ @
 ___/ ___|@
 __| |    @
   | |___ @
    \\____|@
          @@
         `});var oi={};_t(oi,{default:()=>P$});var P$,hi=J_(()=>{P$=`flf2a$ 6 5 16 15 11 0 18319
Slant by Glenn Chappell 3/93 -- based on Standard
Includes ISO Latin-1
figlet release 2.1 -- 12 Aug 1994
Permission is hereby given to modify this font, as long as the
modifier's name is placed on a comment line.

Modified by Paul Burton <solution@earthlink.net> 12/96 to include new parameter
supported by FIGlet and FIGWin.  May also be slightly modified for better use
of new full-width/kern/smush alternatives, but default output is NOT changed.

Updated 2026.11.19 by Kkkermit. Added characters: \u2018 \u2019 \u201C \u201D \u2013 \u2014 \u2026 \u2022 \u20AC
     $$@
    $$ @
   $$  @
  $$   @
 $$    @
$$     @@
    __@
   / /@
  / / @
 /_/  @
(_)   @
      @@
 _ _ @
( | )@
|/|/ @
 $   @
$    @
     @@
     __ __ @
  __/ // /_@
 /_  _  __/@
/_  _  __/ @
 /_//_/    @
           @@
     __@
   _/ /@
  / __/@
 (_  ) @
/  _/  @
/_/    @@
   _   __@
  (_)_/_/@
   _/_/  @
 _/_/_   @
/_/ (_)  @
         @@
   ___   @
  ( _ )  @
 / __ \\/|@
/ /_/  < @
\\____/\\/ @
         @@
  _ @
 ( )@
 |/ @
 $  @
$   @
    @@
     __@
   _/_/@
  / /  @
 / /   @
/ /    @
|_|    @@
     _ @
    | |@
    / /@
   / / @
 _/_/  @
/_/    @@
       @
  __/|_@
 |    /@
/_ __| @
 |/    @
       @@
       @
    __ @
 __/ /_@
/_  __/@
 /_/   @
       @@
   @
   @
   @
 _ @
( )@
|/ @@
       @
       @
 ______@
/_____/@
  $    @
       @@
   @
   @
   @
 _ @
(_)@
   @@
       __@
     _/_/@
   _/_/  @
 _/_/    @
/_/      @
         @@
   ____ @
  / __ \\@
 / / / /@
/ /_/ / @
\\____/  @
        @@
   ___@
  <  /@
  / / @
 / /  @
/_/   @
      @@
   ___ @
  |__ \\@
  __/ /@
 / __/ @
/____/ @
       @@
   _____@
  |__  /@
   /_ < @
 ___/ / @
/____/  @
        @@
   __ __@
  / // /@
 / // /_@
/__  __/@
  /_/   @
        @@
    ______@
   / ____/@
  /___ \\  @
 ____/ /  @
/_____/   @
          @@
   _____@
  / ___/@
 / __ \\ @
/ /_/ / @
\\____/  @
        @@
 _____@
/__  /@
  / / @
 / /  @
/_/   @
      @@
   ____ @
  ( __ )@
 / __  |@
/ /_/ / @
\\____/  @
        @@
   ____ @
  / __ \\@
 / /_/ /@
 \\__, / @
/____/  @
        @@
     @
   _ @
  (_)@
 _   @
(_)  @
     @@
     @
   _ @
  (_)@
 _   @
( )  @
|/   @@
  __@
 / /@
/ / @
\\ \\ @
 \\_\\@
    @@
       @
  _____@
 /____/@
/____/ @
  $    @
       @@
__  @
\\ \\ @
 \\ \\@
 / /@
/_/ @
    @@
  ___ @
 /__ \\@
  / _/@
 /_/  @
(_)   @
      @@
   ______ @
  / ____ \\@
 / / __ \`/@
/ / /_/ / @
\\ \\__,_/  @
 \\____/   @@
    ___ @
   /   |@
  / /| |@
 / ___ |@
/_/  |_|@
        @@
    ____ @
   / __ )@
  / __  |@
 / /_/ / @
/_____/  @
         @@
   ______@
  / ____/@
 / /     @
/ /___   @
\\____/   @
         @@
    ____ @
   / __ \\@
  / / / /@
 / /_/ / @
/_____/  @
         @@
    ______@
   / ____/@
  / __/   @
 / /___   @
/_____/   @
          @@
    ______@
   / ____/@
  / /_    @
 / __/    @
/_/       @
          @@
   ______@
  / ____/@
 / / __  @
/ /_/ /  @
\\____/   @
         @@
    __  __@
   / / / /@
  / /_/ / @
 / __  /  @
/_/ /_/   @
          @@
    ____@
   /  _/@
   / /  @
 _/ /   @
/___/   @
        @@
       __@
      / /@
 __  / / @
/ /_/ /  @
\\____/   @
         @@
    __ __@
   / //_/@
  / ,<   @
 / /| |  @
/_/ |_|  @
         @@
    __ @
   / / @
  / /  @
 / /___@
/_____/@
       @@
    __  ___@
   /  |/  /@
  / /|_/ / @
 / /  / /  @
/_/  /_/   @
           @@
    _   __@
   / | / /@
  /  |/ / @
 / /|  /  @
/_/ |_/   @
          @@
   ____ @
  / __ \\@
 / / / /@
/ /_/ / @
\\____/  @
        @@
    ____ @
   / __ \\@
  / /_/ /@
 / ____/ @
/_/      @
         @@
   ____ @
  / __ \\@
 / / / /@
/ /_/ / @
\\___\\_\\ @
        @@
    ____ @
   / __ \\@
  / /_/ /@
 / _, _/ @
/_/ |_|  @
         @@
   _____@
  / ___/@
  \\__ \\ @
 ___/ / @
/____/  @
        @@
  ______@
 /_  __/@
  / /   @
 / /    @
/_/     @
        @@
   __  __@
  / / / /@
 / / / / @
/ /_/ /  @
\\____/   @
         @@
 _    __@
| |  / /@
| | / / @
| |/ /  @
|___/   @
        @@
 _       __@
| |     / /@
| | /| / / @
| |/ |/ /  @
|__/|__/   @
           @@
   _  __@
  | |/ /@
  |   / @
 /   |  @
/_/|_|  @
        @@
__  __@
\\ \\/ /@
 \\  / @
 / /  @
/_/   @
      @@
 _____@
/__  /@
  / / @
 / /__@
/____/@
      @@
     ___@
    / _/@
   / /  @
  / /   @
 / /    @
/__/    @@
__    @
\\ \\   @
 \\ \\  @
  \\ \\ @
   \\_\\@
      @@
     ___@
    /  /@
    / / @
   / /  @
 _/ /   @
/__/    @@
  //|@
 |/||@
  $  @
 $   @
$    @
     @@
       @
       @
       @
       @
 ______@
/_____/@@
  _ @
 ( )@
  V @
 $  @
$   @
    @@
        @
  ____ _@
 / __ \`/@
/ /_/ / @
\\__,_/  @
        @@
    __  @
   / /_ @
  / __ \\@
 / /_/ /@
/_.___/ @
        @@
       @
  _____@
 / ___/@
/ /__  @
\\___/  @
       @@
       __@
  ____/ /@
 / __  / @
/ /_/ /  @
\\__,_/   @
         @@
      @
  ___ @
 / _ \\@
/  __/@
\\___/ @
      @@
    ____@
   / __/@
  / /_  @
 / __/  @
/_/     @
        @@
         @
   ____ _@
  / __ \`/@
 / /_/ / @
 \\__, /  @
/____/   @@
    __  @
   / /_ @
  / __ \\@
 / / / /@
/_/ /_/ @
        @@
    _ @
   (_)@
  / / @
 / /  @
/_/   @
      @@
       _ @
      (_)@
     / / @
    / /  @
 __/ /   @
/___/    @@
    __  @
   / /__@
  / //_/@
 / ,<   @
/_/|_|  @
        @@
    __@
   / /@
  / / @
 / /  @
/_/   @
      @@
            @
   ____ ___ @
  / __ \`__ \\@
 / / / / / /@
/_/ /_/ /_/ @
            @@
        @
   ____ @
  / __ \\@
 / / / /@
/_/ /_/ @
        @@
       @
  ____ @
 / __ \\@
/ /_/ /@
\\____/ @
       @@
         @
    ____ @
   / __ \\@
  / /_/ /@
 / .___/ @
/_/      @@
        @
  ____ _@
 / __ \`/@
/ /_/ / @
\\__, /  @
  /_/   @@
        @
   _____@
  / ___/@
 / /    @
/_/     @
        @@
        @
   _____@
  / ___/@
 (__  ) @
/____/  @
        @@
   __ @
  / /_@
 / __/@
/ /_  @
\\__/  @
      @@
        @
  __  __@
 / / / /@
/ /_/ / @
\\__,_/  @
        @@
       @
 _   __@
| | / /@
| |/ / @
|___/  @
       @@
          @
 _      __@
| | /| / /@
| |/ |/ / @
|__/|__/  @
          @@
        @
   _  __@
  | |/_/@
 _>  <  @
/_/|_|  @
        @@
         @
   __  __@
  / / / /@
 / /_/ / @
 \\__, /  @
/____/   @@
     @
 ____@
/_  /@
 / /_@
/___/@
     @@
     __@
   _/_/@
 _/_/  @
< <    @
/ /    @
\\_\\    @@
     __@
    / /@
   / / @
  / /  @
 / /   @
/_/    @@
     _ @
    | |@
    / /@
   _>_>@
 _/_/  @
/_/    @@
  /\\//@
 //\\/ @
  $   @
 $    @
$     @
      @@
    _  _ @
   (_)(_)@
  / _ |  @
 / __ |  @
/_/ |_|  @
         @@
   _   _ @
  (_)_(_)@
 / __ \\  @
/ /_/ /  @
\\____/   @
         @@
   _   _ @
  (_) (_)@
 / / / / @
/ /_/ /  @
\\____/   @
         @@
   _   _ @
  (_)_(_)@
 / __ \`/ @
/ /_/ /  @
\\__,_/   @
         @@
   _   _ @
  (_)_(_)@
 / __ \\  @
/ /_/ /  @
\\____/   @
         @@
   _   _ @
  (_) (_)@
 / / / / @
/ /_/ /  @
\\__,_/   @
         @@
     ____ @
    / __ \\@
   / / / /@
  / /_| | @
 / //__/  @
/_/       @@
160  NO-BREAK SPACE
     $$@
    $$ @
   $$  @
  $$   @
 $$    @
$$     @@
161  INVERTED EXCLAMATION MARK
    _ @
   (_)@
  / / @
 / /  @
/_/   @
      @@
162  CENT SIGN
     __@
  __/ /@
 / ___/@
/ /__  @
\\  _/  @
/_/    @@
163  POUND SIGN
     ____ @
    / ,__\\@
 __/ /_   @
 _/ /___  @
(_,____/  @
          @@
164  CURRENCY SIGN
    /|___/|@
   | __  / @
  / /_/ /  @
 /___  |   @
|/   |/    @
           @@
165  YEN SIGN
    ____@
  _| / /@
 /_  __/@
/_  __/ @
 /_/    @
        @@
166  BROKEN BAR
     __@
    / /@
   /_/ @
  __   @
 / /   @
/_/    @@
167  SECTION SIGN
     __ @
   _/ _)@
  / | | @
 | || | @
 | |_/  @
(__/    @@
168  DIAERESIS
  _   _ @
 (_) (_)@
  $   $ @
 $   $  @
$   $   @
        @@
169  COPYRIGHT SIGN
    ______  @
   / _____\\ @
  / / ___/ |@
 / / /__  / @
|  \\___/ /  @
 \\______/   @@
170  FEMININE ORDINAL INDICATOR
   ___ _@
  / _ \`/@
 _\\_,_/ @
/____/  @
 $      @
        @@
171  LEFT-POINTING DOUBLE ANGLE QUOTATION MARK
  ____@
 / / /@
/ / / @
\\ \\ \\ @
 \\_\\_\\@
      @@
172  NOT SIGN
       @
 ______@
/___  /@
   /_/ @
 $     @
       @@
173  SOFT HYPHEN
      @
      @
 _____@
/____/@
  $   @
      @@
174  REGISTERED SIGN
    ______  @
   / ___  \\ @
  / / _ \\  |@
 / / , _/ / @
| /_/|_| /  @
 \\______/   @@
175  MACRON
 ______@
/_____/@
  $    @
 $     @
$      @
       @@
176  DEGREE SIGN
  ___ @
 / _ \\@
/ // /@
\\___/ @
 $    @
      @@
177  PLUS-MINUS SIGN
      __ @
   __/ /_@
  /_  __/@
 __/_/_  @
/_____/  @
         @@
178  SUPERSCRIPT TWO
   ___ @
  |_  |@
 / __/ @
/____/ @
 $     @
       @@
179  SUPERSCRIPT THREE
   ____@
  |_  /@
 _/_ < @
/____/ @
 $     @
       @@
180  ACUTE ACCENT
  __@
 /_/@
  $ @
 $  @
$   @
    @@
181  MICRO SIGN
          @
    __  __@
   / / / /@
  / /_/ / @
 / ._,_/  @
/_/       @@
182  PILCROW SIGN
  _______@
 / _    /@
/ (/ / / @
\\_  / /  @
 /_/_/   @
         @@
183  MIDDLE DOT
   @
 _ @
(_)@
 $ @
$  @
   @@
184  CEDILLA
   @
   @
   @
   @
 _ @
/_)@@
185  SUPERSCRIPT ONE
  ___@
 <  /@
 / / @
/_/  @
$    @
     @@
186  MASCULINE ORDINAL INDICATOR
   ___ @
  / _ \\@
 _\\___/@
/____/ @
 $     @
       @@
187  RIGHT-POINTING DOUBLE ANGLE QUOTATION MARK
____  @
\\ \\ \\ @
 \\ \\ \\@
 / / /@
/_/_/ @
      @@
188  VULGAR FRACTION ONE QUARTER
  ___   __ @
 <  / _/_/ @
 / /_/_/___@
/_//_// / /@
 /_/ /_  _/@
      /_/  @@
189  VULGAR FRACTION ONE HALF
  ___   __   @
 <  / _/_/__ @
 / /_/_/|_  |@
/_//_/ / __/ @
 /_/  /____/ @
             @@
190  VULGAR FRACTION THREE QUARTERS
   ____    __ @
  |_  /  _/_/ @
 _/_ < _/_/___@
/____//_// / /@
    /_/ /_  _/@
         /_/  @@
191  INVERTED QUESTION MARK
    _ @
   (_)@
 _/ / @
/ _/_ @
\\___/ @
      @@
192  LATIN CAPITAL LETTER A WITH GRAVE
    __ @
   _\\_\\@
  / _ |@
 / __ |@
/_/ |_|@
       @@
193  LATIN CAPITAL LETTER A WITH ACUTE
     __@
   _/_/@
  / _ |@
 / __ |@
/_/ |_|@
       @@
194  LATIN CAPITAL LETTER A WITH CIRCUMFLEX
     //|@
   _|/||@
  / _ | @
 / __ | @
/_/ |_| @
        @@
195  LATIN CAPITAL LETTER A WITH TILDE
     /\\//@
   _//\\/ @
  / _ |  @
 / __ |  @
/_/ |_|  @
         @@
196  LATIN CAPITAL LETTER A WITH DIAERESIS
    _  _ @
   (_)(_)@
  / _ |  @
 / __ |  @
/_/ |_|  @
         @@
197  LATIN CAPITAL LETTER A WITH RING ABOVE
    (())@
   /   |@
  / /| |@
 / ___ |@
/_/  |_|@
        @@
198  LATIN CAPITAL LETTER AE
    __________@
   /     ____/@
  / /|  __/   @
 / __  /___   @
/_/ /_____/   @
              @@
199  LATIN CAPITAL LETTER C WITH CEDILLA
   ______@
  / ____/@
 / /     @
/ /___   @
\\____/   @
 /_)     @@
200  LATIN CAPITAL LETTER E WITH GRAVE
    __ @
   _\\_\\@
  / __/@
 / _/  @
/___/  @
       @@
201  LATIN CAPITAL LETTER E WITH ACUTE
     __@
   _/_/@
  / __/@
 / _/  @
/___/  @
       @@
202  LATIN CAPITAL LETTER E WITH CIRCUMFLEX
     //|@
   _|/||@
  / __/ @
 / _/   @
/___/   @
        @@
203  LATIN CAPITAL LETTER E WITH DIAERESIS
    _  _ @
   (_)(_)@
  / __/  @
 / _/    @
/___/    @
         @@
204  LATIN CAPITAL LETTER I WITH GRAVE
    __ @
   _\\_\\@
  /  _/@
 _/ /  @
/___/  @
       @@
205  LATIN CAPITAL LETTER I WITH ACUTE
     __@
   _/_/@
  /  _/@
 _/ /  @
/___/  @
       @@
206  LATIN CAPITAL LETTER I WITH CIRCUMFLEX
     //|@
   _|/||@
  /  _/ @
 _/ /   @
/___/   @
        @@
207  LATIN CAPITAL LETTER I WITH DIAERESIS
    _  _ @
   (_)(_)@
  /  _/  @
 _/ /    @
/___/    @
         @@
208  LATIN CAPITAL LETTER ETH
     ____ @
    / __ \\@
 __/ /_/ /@
/_  __/ / @
 /_____/  @
          @@
209  LATIN CAPITAL LETTER N WITH TILDE
     /\\//@
   _//\\/ @
  / |/ / @
 /    /  @
/_/|_/   @
         @@
210  LATIN CAPITAL LETTER O WITH GRAVE
    __ @
  __\\_\\@
 / __ \\@
/ /_/ /@
\\____/ @
       @@
211  LATIN CAPITAL LETTER O WITH ACUTE
     __@
  __/_/@
 / __ \\@
/ /_/ /@
\\____/ @
       @@
212  LATIN CAPITAL LETTER O WITH CIRCUMFLEX
    //|@
  _|/||@
 / __ \\@
/ /_/ /@
\\____/ @
       @@
213  LATIN CAPITAL LETTER O WITH TILDE
    /\\//@
  _//\\/ @
 / __ \\ @
/ /_/ / @
\\____/  @
        @@
214  LATIN CAPITAL LETTER O WITH DIAERESIS
   _   _ @
  (_)_(_)@
 / __ \\  @
/ /_/ /  @
\\____/   @
         @@
215  MULTIPLICATION SIGN
     @
     @
 /|/|@
 > < @
|/|/ @
     @@
216  LATIN CAPITAL LETTER O WITH STROKE
   _____ @
  / _// \\@
 / //// /@
/ //// / @
\\_//__/  @
         @@
217  LATIN CAPITAL LETTER U WITH GRAVE
    __  @
  __\\_\\_@
 / / / /@
/ /_/ / @
\\____/  @
        @@
218  LATIN CAPITAL LETTER U WITH ACUTE
     __ @
  __/_/_@
 / / / /@
/ /_/ / @
\\____/  @
        @@
219  LATIN CAPITAL LETTER U WITH CIRCUMFLEX
    //| @
  _|/||_@
 / / / /@
/ /_/ / @
\\____/  @
        @@
220  LATIN CAPITAL LETTER U WITH DIAERESIS
   _   _ @
  (_) (_)@
 / / / / @
/ /_/ /  @
\\____/   @
         @@
221  LATIN CAPITAL LETTER Y WITH ACUTE
   __ @
__/_/_@
\\ \\/ /@
 \\  / @
 /_/  @
      @@
222  LATIN CAPITAL LETTER THORN
    __  @
   / /_ @
  / __ \\@
 / ____/@
/_/     @
        @@
223  LATIN SMALL LETTER SHARP S
     ____ @
    / __ \\@
   / / / /@
  / /_| | @
 / //__/  @
/_/       @@
224  LATIN SMALL LETTER A WITH GRAVE
    __  @
  __\\_\\_@
 / __ \`/@
/ /_/ / @
\\__,_/  @
        @@
225  LATIN SMALL LETTER A WITH ACUTE
     __ @
  __/_/_@
 / __ \`/@
/ /_/ / @
\\__,_/  @
        @@
226  LATIN SMALL LETTER A WITH CIRCUMFLEX
    //| @
  _|/||_@
 / __ \`/@
/ /_/ / @
\\__,_/  @
        @@
227  LATIN SMALL LETTER A WITH TILDE
    /\\//@
  _//\\/_@
 / __ \`/@
/ /_/ / @
\\__,_/  @
        @@
228  LATIN SMALL LETTER A WITH DIAERESIS
   _   _ @
  (_)_(_)@
 / __ \`/ @
/ /_/ /  @
\\__,_/   @
         @@
229  LATIN SMALL LETTER A WITH RING ABOVE
     __ @
  __(())@
 / __ \`/@
/ /_/ / @
\\__,_/  @
        @@
230  LATIN SMALL LETTER AE
           @
  ____ ___ @
 / __ \` _ \\@
/ /_/   __/@
\\__,_____/ @
           @@
231  LATIN SMALL LETTER C WITH CEDILLA
       @
  _____@
 / ___/@
/ /__  @
\\___/  @
/_)    @@
232  LATIN SMALL LETTER E WITH GRAVE
   __ @
  _\\_\\@
 / _ \\@
/  __/@
\\___/ @
      @@
233  LATIN SMALL LETTER E WITH ACUTE
    __@
  _/_/@
 / _ \\@
/  __/@
\\___/ @
      @@
234  LATIN SMALL LETTER E WITH CIRCUMFLEX
    //|@
  _|/||@
 / _ \\ @
/  __/ @
\\___/  @
       @@
235  LATIN SMALL LETTER E WITH DIAERESIS
   _  _ @
  (_)(_)@
 / _ \\  @
/  __/  @
\\___/   @
        @@
236  LATIN SMALL LETTER I WITH GRAVE
   __ @
   \\_\\@
  / / @
 / /  @
/_/   @
      @@
237  LATIN SMALL LETTER I WITH ACUTE
    __@
   /_/@
  / / @
 / /  @
/_/   @
      @@
238  LATIN SMALL LETTER I WITH CIRCUMFLEX
    //|@
   |/||@
  / /  @
 / /   @
/_/    @
       @@
239  LATIN SMALL LETTER I WITH DIAERESIS
  _   _ @
 (_)_(_)@
  / /   @
 / /    @
/_/     @
        @@
240  LATIN SMALL LETTER ETH
     || @
    =||=@
 ___ || @
/ __\` | @
\\____/  @
        @@
241  LATIN SMALL LETTER N WITH TILDE
     /\\//@
   _//\\/ @
  / __ \\ @
 / / / / @
/_/ /_/  @
         @@
242  LATIN SMALL LETTER O WITH GRAVE
    __ @
  __\\_\\@
 / __ \\@
/ /_/ /@
\\____/ @
       @@
243  LATIN SMALL LETTER O WITH ACUTE
     __@
  __/_/@
 / __ \\@
/ /_/ /@
\\____/ @
       @@
244  LATIN SMALL LETTER O WITH CIRCUMFLEX
    //|@
  _|/||@
 / __ \\@
/ /_/ /@
\\____/ @
       @@
245  LATIN SMALL LETTER O WITH TILDE
    /\\//@
  _//\\/ @
 / __ \\ @
/ /_/ / @
\\____/  @
        @@
246  LATIN SMALL LETTER O WITH DIAERESIS
   _   _ @
  (_)_(_)@
 / __ \\  @
/ /_/ /  @
\\____/   @
         @@
247  DIVISION SIGN
       @
    _  @
 __(_)_@
/_____/@
 (_)   @
       @@
248  LATIN SMALL LETTER O WITH STROKE
        @
  _____ @
 / _// \\@
/ //// /@
\\_//__/ @
        @@
249  LATIN SMALL LETTER U WITH GRAVE
    __  @
  __\\_\\_@
 / / / /@
/ /_/ / @
\\__,_/  @
        @@
250  LATIN SMALL LETTER U WITH ACUTE
     __ @
  __/_/_@
 / / / /@
/ /_/ / @
\\__,_/  @
        @@
251  LATIN SMALL LETTER U WITH CIRCUMFLEX
    //| @
  _|/||_@
 / / / /@
/ /_/ / @
\\__,_/  @
        @@
252  LATIN SMALL LETTER U WITH DIAERESIS
   _   _ @
  (_) (_)@
 / / / / @
/ /_/ /  @
\\__,_/   @
         @@
253  LATIN SMALL LETTER Y WITH ACUTE
      __ @
   __/_/_@
  / / / /@
 / /_/ / @
 \\__, /  @
/____/   @@
254  LATIN SMALL LETTER THORN
     __  @
    / /_ @
   / __ \\@
  / /_/ /@
 / .___/ @
/_/      @@
255  LATIN SMALL LETTER Y WITH DIAERESIS
    _   _ @
   (_) (_)@
  / / / / @
 / /_/ /  @
 \\__, /   @
/____/    @@
0x2013  EN DASH
         @
         @
 ________@
/_______/@
  $      @
         @@
0x2014  EM DASH
             @
             @
 ____________@
/___________/@
  $          @
             @@
0x2018  LEFT SINGLE QUOTATION MARK
    @
  /|@
 (_)@
 $  @
$   @
    @@
0x2019  RIGHT SINGLE QUOTATION MARK
  _ @
 ( )@
 |/ @
 $  @
$   @
    @@
0x201C  LEFT DOUBLE QUOTATION MARK
     @
 /|/|@
(_|_)@
 $   @
$    @
     @@
0x201D  RIGHT DOUBLE QUOTATION MARK
 _ _ @
( | )@
|/|/ @
 $   @
$    @
     @@
0x2022  BULLET
     @
  __ @
 /  \\@
/__/ @
$    @
     @@
0x2026  HORIZONTAL ELLIPSIS
       @
       @
       @
 _ _ _ @
(_|_|_)@
       @@
0x20AC  EURO SIGN
     ______@
 ___/ ____/@
___/ /     @
  / /___   @
  \\____/   @
           @@
`});var li={};_t(li,{default:()=>w$});var w$,Ti=J_(()=>{w$=`flf2a$ 5 4 13 15 11 0 22415
Small by Glenn Chappell 4/93 -- based on Standard
Includes ISO Latin-1
figlet release 2.1 -- 12 Aug 1994
Permission is hereby given to modify this font, as long as the
modifier's name is placed on a comment line.

Modified by Paul Burton <solution@earthlink.net> 12/96 to include new parameter
supported by FIGlet and FIGWin.  May also be slightly modified for better use
of new full-width/kern/smush alternatives, but default output is NOT changed.

Updated 2026.11.19 by Kkkermit. Added characters: \u2018 \u2019 \u201C \u201D \u2013 \u2014 \u2026 \u2022 \u20AC
 $@
 $@
 $@
 $@
 $@@
  _ @
 | |@
 |_|@
 (_)@
    @@
  _ _ @
 ( | )@
  V V @
   $  @
      @@
    _ _   @
  _| | |_ @
 |_  .  _|@
 |_     _|@
   |_|_|  @@
     @
  ||_@
 (_-<@
 / _/@
  || @@
  _  __ @
 (_)/ / @
   / /_ @
  /_/(_)@
        @@
  __     @
 / _|___ @
 > _|_ _|@
 \\_____| @
         @@
  _ @
 ( )@
 |/ @
  $ @
    @@
   __@
  / /@
 | | @
 | | @
  \\_\\@@
 __  @
 \\ \\ @
  | |@
  | |@
 /_/ @@
     @
 _/\\_@
 >  <@
  \\/ @
     @@
    _   @
  _| |_ @
 |_   _|@
   |_|  @
        @@
    @
    @
  _ @
 ( )@
 |/ @@
      @
  ___ @
 |___|@
   $  @
      @@
    @
    @
  _ @
 (_)@
    @@
    __@
   / /@
  / / @
 /_/  @
      @@
   __  @
  /  \\ @
 | () |@
  \\__/ @
       @@
  _ @
 / |@
 | |@
 |_|@
    @@
  ___ @
 |_  )@
  / / @
 /___|@
      @@
  ____@
 |__ /@
  |_ \\@
 |___/@
      @@
  _ _  @
 | | | @
 |_  _|@
   |_| @
       @@
  ___ @
 | __|@
 |__ \\@
 |___/@
      @@
   __ @
  / / @
 / _ \\@
 \\___/@
      @@
  ____ @
 |__  |@
   / / @
  /_/  @
       @@
  ___ @
 ( _ )@
 / _ \\@
 \\___/@
      @@
  ___ @
 / _ \\@
 \\_, /@
  /_/ @
      @@
  _ @
 (_)@
  _ @
 (_)@
    @@
  _ @
 (_)@
  _ @
 ( )@
 |/ @@
   __@
  / /@
 < < @
  \\_\\@
     @@
      @
  ___ @
 |___|@
 |___|@
      @@
 __  @
 \\ \\ @
  > >@
 /_/ @
     @@
  ___ @
 |__ \\@
   /_/@
  (_) @
      @@
   ____  @
  / __ \\ @
 / / _\` |@
 \\ \\__,_|@
  \\____/ @@
    _   @
   /_\\  @
  / _ \\ @
 /_/ \\_\\@
        @@
  ___ @
 | _ )@
 | _ \\@
 |___/@
      @@
   ___ @
  / __|@
 | (__ @
  \\___|@
       @@
  ___  @
 |   \\ @
 | |) |@
 |___/ @
       @@
  ___ @
 | __|@
 | _| @
 |___|@
      @@
  ___ @
 | __|@
 | _| @
 |_|  @
      @@
   ___ @
  / __|@
 | (_ |@
  \\___|@
       @@
  _  _ @
 | || |@
 | __ |@
 |_||_|@
       @@
  ___ @
 |_ _|@
  | | @
 |___|@
      @@
     _ @
  _ | |@
 | || |@
  \\__/ @
       @@
  _  __@
 | |/ /@
 | ' < @
 |_|\\_\\@
       @@
  _    @
 | |   @
 | |__ @
 |____|@
       @@
  __  __ @
 |  \\/  |@
 | |\\/| |@
 |_|  |_|@
         @@
  _  _ @
 | \\| |@
 | .\` |@
 |_|\\_|@
       @@
   ___  @
  / _ \\ @
 | (_) |@
  \\___/ @
        @@
  ___ @
 | _ \\@
 |  _/@
 |_|  @
      @@
   ___  @
  / _ \\ @
 | (_) |@
  \\__\\_\\@
        @@
  ___ @
 | _ \\@
 |   /@
 |_|_\\@
      @@
  ___ @
 / __|@
 \\__ \\@
 |___/@
      @@
  _____ @
 |_   _|@
   | |  @
   |_|  @
        @@
  _   _ @
 | | | |@
 | |_| |@
  \\___/ @
        @@
 __   __@
 \\ \\ / /@
  \\ V / @
   \\_/  @
        @@
 __      __@
 \\ \\    / /@
  \\ \\/\\/ / @
   \\_/\\_/  @
           @@
 __  __@
 \\ \\/ /@
  >  < @
 /_/\\_\\@
       @@
 __   __@
 \\ \\ / /@
  \\ V / @
   |_|  @
        @@
  ____@
 |_  /@
  / / @
 /___|@
      @@
  __ @
 | _|@
 | | @
 | | @
 |__|@@
 __   @
 \\ \\  @
  \\ \\ @
   \\_\\@
      @@
  __ @
 |_ |@
  | |@
  | |@
 |__|@@
  /\\ @
 |/\\|@
   $ @
   $ @
     @@
      @
      @
      @
  ___ @
 |___|@@
  _ @
 ( )@
  \\|@
  $ @
    @@
       @
  __ _ @
 / _\` |@
 \\__,_|@
       @@
  _    @
 | |__ @
 | '_ \\@
 |_.__/@
       @@
     @
  __ @
 / _|@
 \\__|@
     @@
     _ @
  __| |@
 / _\` |@
 \\__,_|@
       @@
      @
  ___ @
 / -_)@
 \\___|@
      @@
   __ @
  / _|@
 |  _|@
 |_|  @
      @@
       @
  __ _ @
 / _\` |@
 \\__, |@
 |___/ @@
  _    @
 | |_  @
 | ' \\ @
 |_||_|@
       @@
  _ @
 (_)@
 | |@
 |_|@
    @@
    _ @
   (_)@
   | |@
  _/ |@
 |__/ @@
  _   @
 | |__@
 | / /@
 |_\\_\\@
      @@
  _ @
 | |@
 | |@
 |_|@
    @@
        @
  _ __  @
 | '  \\ @
 |_|_|_|@
        @@
       @
  _ _  @
 | ' \\ @
 |_||_|@
       @@
      @
  ___ @
 / _ \\@
 \\___/@
      @@
       @
  _ __ @
 | '_ \\@
 | .__/@
 |_|   @@
       @
  __ _ @
 / _\` |@
 \\__, |@
    |_|@@
      @
  _ _ @
 | '_|@
 |_|  @
      @@
     @
  ___@
 (_-<@
 /__/@
     @@
  _   @
 | |_ @
 |  _|@
  \\__|@
      @@
       @
  _  _ @
 | || |@
  \\_,_|@
       @@
      @
 __ __@
 \\ V /@
  \\_/ @
      @@
         @
 __ __ __@
 \\ V  V /@
  \\_/\\_/ @
         @@
      @
 __ __@
 \\ \\ /@
 /_\\_\\@
      @@
       @
  _  _ @
 | || |@
  \\_, |@
  |__/ @@
     @
  ___@
 |_ /@
 /__|@
     @@
    __@
   / /@
 _| | @
  | | @
   \\_\\@@
  _ @
 | |@
 | |@
 | |@
 |_|@@
 __   @
 \\ \\  @
  | |_@
  | | @
 /_/  @@
  /\\/|@
 |/\\/ @
   $  @
   $  @
      @@
  _  _ @
 (_)(_)@
  /--\\ @
 /_/\\_\\@
       @@
  _  _ @
 (_)(_)@
 / __ \\@
 \\____/@
       @@
  _   _ @
 (_) (_)@
 | |_| |@
  \\___/ @
        @@
  _  _ @
 (_)(_)@
 / _\` |@
 \\__,_|@
       @@
  _   _ @
 (_)_(_)@
  / _ \\ @
  \\___/ @
        @@
  _  _ @
 (_)(_)@
 | || |@
  \\_,_|@
       @@
   ___ @
  / _ \\@
 | |< <@
 | ||_/@
 |_|   @@
160  NO-BREAK SPACE
 $@
 $@
 $@
 $@
 $@@
161  INVERTED EXCLAMATION MARK
  _ @
 (_)@
 | |@
 |_|@
    @@
162  CENT SIGN
     @
  || @
 / _)@
 \\ _)@
  || @@
163  POUND SIGN
    __  @
  _/ _\\ @
 |_ _|_ @
 (_,___|@
        @@
164  CURRENCY SIGN
 /\\_/\\@
 \\ . /@
 / _ \\@
 \\/ \\/@
      @@
165  YEN SIGN
  __ __ @
  \\ V / @
 |__ __|@
 |__ __|@
   |_|  @@
166  BROKEN BAR
  _ @
 | |@
 |_|@
 | |@
 |_|@@
167  SECTION SIGN
    __ @
   / _)@
  /\\ \\ @
  \\ \\/ @
 (__/  @@
168  DIAERESIS
  _  _ @
 (_)(_)@
  $  $ @
  $  $ @
       @@
169  COPYRIGHT SIGN
   ____  @
  / __ \\ @
 / / _| \\@
 \\ \\__| /@
  \\____/ @@
170  FEMININE ORDINAL INDICATOR
  __ _ @
 / _\` |@
 \\__,_|@
 |____|@
       @@
171  LEFT-POINTING DOUBLE ANGLE QUOTATION MARK
   ____@
  / / /@
 < < < @
  \\_\\_\\@
       @@
172  NOT SIGN
  ____ @
 |__  |@
    |_|@
   $   @
       @@
173  SOFT HYPHEN
     @
  __ @
 |__|@
   $ @
     @@
174  REGISTERED SIGN
   ____  @
  / __ \\ @
 / | -) \\@
 \\ ||\\\\ /@
  \\____/ @@
175  MACRON
  ___ @
 |___|@
   $  @
   $  @
      @@
176  DEGREE SIGN
  _ @
 /.\\@
 \\_/@
  $ @
    @@
177  PLUS-MINUS SIGN
    _   @
  _| |_ @
 |_   _|@
  _|_|_ @
 |_____|@@
178  SUPERSCRIPT TWO
  __ @
 |_ )@
 /__|@
   $ @
     @@
179  SUPERSCRIPT THREE
  ___@
 |_ /@
 |__)@
   $ @
     @@
180  ACUTE ACCENT
  __@
 /_/@
  $ @
  $ @
    @@
181  MICRO SIGN
       @
  _  _ @
 | || |@
 | .,_|@
 |_|   @@
182  PILCROW SIGN
  ____ @
 /    |@
 \\_ | |@
  |_|_|@
       @@
183  MIDDLE DOT
    @
  _ @
 (_)@
  $ @
    @@
184  CEDILLA
    @
    @
    @
  _ @
 )_)@@
185  SUPERSCRIPT ONE
  _ @
 / |@
 |_|@
  $ @
    @@
186  MASCULINE ORDINAL INDICATOR
  ___ @
 / _ \\@
 \\___/@
 |___|@
      @@
187  RIGHT-POINTING DOUBLE ANGLE QUOTATION MARK
 ____  @
 \\ \\ \\ @
  > > >@
 /_/_/ @
       @@
188  VULGAR FRACTION ONE QUARTER
  _  __   @
 / |/ /__ @
 |_/ /_' |@
  /_/  |_|@
          @@
189  VULGAR FRACTION ONE HALF
  _  __  @
 / |/ /_ @
 |_/ /_ )@
  /_//__|@
         @@
190  VULGAR FRACTION THREE QUARTERS
  ___ __   @
 |_ // /__ @
 |__) /_' |@
   /_/  |_|@
           @@
191  INVERTED QUESTION MARK
   _  @
  (_) @
 / /_ @
 \\___|@
      @@
192  LATIN CAPITAL LETTER A WITH GRAVE
  __   @
  \\_\\  @
  /--\\ @
 /_/\\_\\@
       @@
193  LATIN CAPITAL LETTER A WITH ACUTE
    __ @
   /_/ @
  /--\\ @
 /_/\\_\\@
       @@
194  LATIN CAPITAL LETTER A WITH CIRCUMFLEX
   /\\  @
  |/\\| @
  /--\\ @
 /_/\\_\\@
       @@
195  LATIN CAPITAL LETTER A WITH TILDE
   /\\/|@
  |/\\/ @
  /--\\ @
 /_/\\_\\@
       @@
196  LATIN CAPITAL LETTER A WITH DIAERESIS
  _  _ @
 (_)(_)@
  /--\\ @
 /_/\\_\\@
       @@
197  LATIN CAPITAL LETTER A WITH RING ABOVE
   __  @
  (()) @
  /--\\ @
 /_/\\_\\@
       @@
198  LATIN CAPITAL LETTER AE
    ____ @
   /, __|@
  / _ _| @
 /_/|___|@
         @@
199  LATIN CAPITAL LETTER C WITH CEDILLA
   ___ @
  / __|@
 | (__ @
  \\___|@
   )_) @@
200  LATIN CAPITAL LETTER E WITH GRAVE
  __ @
  \\_\\@
 | -<@
 |__<@
     @@
201  LATIN CAPITAL LETTER E WITH ACUTE
   __@
  /_/@
 | -<@
 |__<@
     @@
202  LATIN CAPITAL LETTER E WITH CIRCUMFLEX
  /\\ @
 |/\\|@
 | -<@
 |__<@
     @@
203  LATIN CAPITAL LETTER E WITH DIAERESIS
  _  _ @
 (_)(_)@
  | -< @
  |__< @
       @@
204  LATIN CAPITAL LETTER I WITH GRAVE
  __  @
  \\_\\ @
 |_ _|@
 |___|@
      @@
205  LATIN CAPITAL LETTER I WITH ACUTE
   __ @
  /_/ @
 |_ _|@
 |___|@
      @@
206  LATIN CAPITAL LETTER I WITH CIRCUMFLEX
  //\\ @
 |/_\\|@
 |_ _|@
 |___|@
      @@
207  LATIN CAPITAL LETTER I WITH DIAERESIS
  _   _ @
 (_)_(_)@
  |_ _| @
  |___| @
        @@
208  LATIN CAPITAL LETTER ETH
   ____  @
  | __ \\ @
 |_ _|) |@
  |____/ @
         @@
209  LATIN CAPITAL LETTER N WITH TILDE
   /\\/|@
  |/\\/ @
 | \\| |@
 |_|\\_|@
       @@
210  LATIN CAPITAL LETTER O WITH GRAVE
  __   @
  \\_\\_ @
 / __ \\@
 \\____/@
       @@
211  LATIN CAPITAL LETTER O WITH ACUTE
    __ @
  _/_/ @
 / __ \\@
 \\____/@
       @@
212  LATIN CAPITAL LETTER O WITH CIRCUMFLEX
   /\\  @
  |/\\| @
 / __ \\@
 \\____/@
       @@
213  LATIN CAPITAL LETTER O WITH TILDE
   /\\/|@
  |/\\/ @
 / __ \\@
 \\____/@
       @@
214  LATIN CAPITAL LETTER O WITH DIAERESIS
  _  _ @
 (_)(_)@
 / __ \\@
 \\____/@
       @@
215  MULTIPLICATION SIGN
     @
 /\\/\\@
 >  <@
 \\/\\/@
     @@
216  LATIN CAPITAL LETTER O WITH STROKE
   ____  @
  / _//\\ @
 | (//) |@
  \\//__/ @
         @@
217  LATIN CAPITAL LETTER U WITH GRAVE
   __   @
  _\\_\\_ @
 | |_| |@
  \\___/ @
        @@
218  LATIN CAPITAL LETTER U WITH ACUTE
    __  @
  _/_/_ @
 | |_| |@
  \\___/ @
        @@
219  LATIN CAPITAL LETTER U WITH CIRCUMFLEX
   //\\  @
  |/ \\| @
 | |_| |@
  \\___/ @
        @@
220  LATIN CAPITAL LETTER U WITH DIAERESIS
  _   _ @
 (_) (_)@
 | |_| |@
  \\___/ @
        @@
221  LATIN CAPITAL LETTER Y WITH ACUTE
   __ @
 _/_/_@
 \\ V /@
  |_| @
      @@
222  LATIN CAPITAL LETTER THORN
  _   @
 | |_ @
 | -_)@
 |_|  @
      @@
223  LATIN SMALL LETTER SHARP S
   ___ @
  / _ \\@
 | |< <@
 | ||_/@
 |_|   @@
224  LATIN SMALL LETTER A WITH GRAVE
  __   @
  \\_\\_ @
 / _\` |@
 \\__,_|@
       @@
225  LATIN SMALL LETTER A WITH ACUTE
    __ @
  _/_/ @
 / _\` |@
 \\__,_|@
       @@
226  LATIN SMALL LETTER A WITH CIRCUMFLEX
   /\\  @
  |/\\| @
 / _\` |@
 \\__,_|@
       @@
227  LATIN SMALL LETTER A WITH TILDE
   /\\/|@
  |/\\/ @
 / _\` |@
 \\__,_|@
       @@
228  LATIN SMALL LETTER A WITH DIAERESIS
  _  _ @
 (_)(_)@
 / _\` |@
 \\__,_|@
       @@
229  LATIN SMALL LETTER A WITH RING ABOVE
   __  @
  (()) @
 / _\` |@
 \\__,_|@
       @@
230  LATIN SMALL LETTER AE
         @
  __ ___ @
 / _\` -_)@
 \\__,___|@
         @@
231  LATIN SMALL LETTER C WITH CEDILLA
     @
  __ @
 / _|@
 \\__|@
  )_)@@
232  LATIN SMALL LETTER E WITH GRAVE
  __  @
  \\_\\ @
 / -_)@
 \\___|@
      @@
233  LATIN SMALL LETTER E WITH ACUTE
   __ @
  /_/ @
 / -_)@
 \\___|@
      @@
234  LATIN SMALL LETTER E WITH CIRCUMFLEX
  //\\ @
 |/_\\|@
 / -_)@
 \\___|@
      @@
235  LATIN SMALL LETTER E WITH DIAERESIS
  _   _ @
 (_)_(_)@
  / -_) @
  \\___| @
        @@
236  LATIN SMALL LETTER I WITH GRAVE
 __ @
 \\_\\@
 | |@
 |_|@
    @@
237  LATIN SMALL LETTER I WITH ACUTE
  __@
 /_/@
 | |@
 |_|@
    @@
238  LATIN SMALL LETTER I WITH CIRCUMFLEX
  //\\ @
 |/_\\|@
  | | @
  |_| @
      @@
239  LATIN SMALL LETTER I WITH DIAERESIS
  _   _ @
 (_)_(_)@
   | |  @
   |_|  @
        @@
240  LATIN SMALL LETTER ETH
  \\\\/\\ @
  \\/\\\\ @
 / _\` |@
 \\___/ @
       @@
241  LATIN SMALL LETTER N WITH TILDE
  /\\/| @
 |/\\/  @
 | ' \\ @
 |_||_|@
       @@
242  LATIN SMALL LETTER O WITH GRAVE
  __  @
  \\_\\ @
 / _ \\@
 \\___/@
      @@
243  LATIN SMALL LETTER O WITH ACUTE
   __ @
  /_/ @
 / _ \\@
 \\___/@
      @@
244  LATIN SMALL LETTER O WITH CIRCUMFLEX
  //\\ @
 |/_\\|@
 / _ \\@
 \\___/@
      @@
245  LATIN SMALL LETTER O WITH TILDE
  /\\/|@
 |/\\/ @
 / _ \\@
 \\___/@
      @@
246  LATIN SMALL LETTER O WITH DIAERESIS
  _   _ @
 (_)_(_)@
  / _ \\ @
  \\___/ @
        @@
247  DIVISION SIGN
   _  @
  (_) @
 |___|@
  (_) @
      @@
248  LATIN SMALL LETTER O WITH STROKE
      @
  ___ @
 / //\\@
 \\//_/@
      @@
249  LATIN SMALL LETTER U WITH GRAVE
  __   @
  \\_\\_ @
 | || |@
  \\_,_|@
       @@
250  LATIN SMALL LETTER U WITH ACUTE
    __ @
  _/_/ @
 | || |@
  \\_,_|@
       @@
251  LATIN SMALL LETTER U WITH CIRCUMFLEX
   /\\  @
  |/\\| @
 | || |@
  \\_,_|@
       @@
252  LATIN SMALL LETTER U WITH DIAERESIS
  _  _ @
 (_)(_)@
 | || |@
  \\_,_|@
       @@
253  LATIN SMALL LETTER Y WITH ACUTE
    __ @
  _/_/ @
 | || |@
  \\_, |@
  |__/ @@
254  LATIN SMALL LETTER THORN
  _    @
 | |__ @
 | '_ \\@
 | .__/@
 |_|   @@
255  LATIN SMALL LETTER Y WITH DIAERESIS
  _  _ @
 (_)(_)@
 | || |@
  \\_, |@
  |__/ @@
0x2013  EN DASH
        @
  _____ @
 |_____|@
    $   @
        @@
0x2014  EM DASH
           @
  ________ @
 |________|@
      $    @
           @@
0x2018  LEFT SINGLE QUOTATION MARK
    @
  /|@
 (_)@
  $ @
    @@
0x2019  RIGHT SINGLE QUOTATION MARK
  _ @
 ( )@
 |/ @
  $ @
    @@
0x201C  LEFT DOUBLE QUOTATION MARK
      @
  /|/|@
 (_|_)@
   $  @
      @@
0x201D  RIGHT DOUBLE QUOTATION MARK
  _ _ @
 ( | )@
 |/|/ @
   $  @
      @@
0x2022  BULLET
     @
  __ @
 (__)@
  $  @
     @@
0x2026  HORIZONTAL ELLIPSIS
        @
        @
  _ _ _ @
 (_|_|_)@
        @@
0x20AC  EURO SIGN
     ___ @
 ___/ __|@
 __| (__ @
    \\___|@
         @@
`});var Li={};_t(Li,{default:()=>O$});var O$,Ei=J_(()=>{O$=`flf2a$ 8 6 59 15 12 0 24463
Big by Glenn Chappell 4/93 -- based on Standard
Includes ISO Latin-1
Greek characters by Bruce Jakeway <pbjakeway@neumann.uwaterloo.ca>
figlet release 2.2 -- November 1996
Permission is hereby given to modify this font, as long as the
modifier's name is placed on a comment line.

Modified by Paul Burton <solution@earthlink.net> 12/96 to include new parameter
supported by FIGlet and FIGWin.  May also be slightly modified for better use
of new full-width/kern/smush alternatives, but default output is NOT changed.

Updated 2026.11.19 by Kkkermit. Added characters: \u2018 \u2019 \u201C \u201D \u2013 \u2014 \u2026 \u2022 \u20AC
 $@
 $@
 $@
 $@
 $@
 $@
 $@
 $@@
  _ @
 | |@
 | |@
 | |@
 |_|@
 (_)@
    @
    @@
  _ _ @
 ( | )@
  V V @
   $  @
   $  @
   $  @
      @
      @@
    _  _   @
  _| || |_ @
 |_  __  _|@
  _| || |_ @
 |_  __  _|@
   |_||_|  @
           @
           @@
   _  @
  | | @
 / __)@
 \\__ \\@
 (   /@
  |_| @
      @
      @@
  _   __@
 (_) / /@
    / / @
   / /  @
  / / _ @
 /_/ (_)@
        @
        @@
         @
   ___   @
  ( _ )  @
  / _ \\/\\@
 | (_>  <@
  \\___/\\/@
         @
         @@
  _ @
 ( )@
 |/ @
  $ @
  $ @
  $ @
    @
    @@
   __@
  / /@
 | | @
 | | @
 | | @
 | | @
  \\_\\@
     @@
 __  @
 \\ \\ @
  | |@
  | |@
  | |@
  | |@
 /_/ @
     @@
     _    @
  /\\| |/\\ @
  \\ \` ' / @
 |_     _|@
  / , . \\ @
  \\/|_|\\/ @
          @
          @@
        @
    _   @
  _| |_ @
 |_   _|@
   |_|  @
    $   @
        @
        @@
    @
    @
    @
    @
  _ @
 ( )@
 |/ @
    @@
         @
         @
  ______ @
 |______|@
     $   @
     $   @
         @
         @@
    @
    @
    @
    @
  _ @
 (_)@
    @
    @@
      __@
     / /@
    / / @
   / /  @
  / /   @
 /_/    @
        @
        @@
   ___  @
  / _ \\ @
 | | | |@
 | | | |@
 | |_| |@
  \\___/ @
        @
        @@
  __ @
 /_ |@
  | |@
  | |@
  | |@
  |_|@
     @
     @@
  ___  @
 |__ \\ @
   $) |@
   / / @
  / /_ @
 |____|@
       @
       @@
  ____  @
 |___ \\ @
   __) |@
  |__ < @
  ___) |@
 |____/ @
        @
        @@
  _  _   @
 | || |  @
 | || |_ @
 |__   _|@
    | |  @
    |_|  @
         @
         @@
  _____ @
 | ____|@
 | |__  @
 |___ \\ @
  ___) |@
 |____/ @
        @
        @@
    __  @
   / /  @
  / /_  @
 | '_ \\ @
 | (_) |@
  \\___/ @
        @
        @@
  ______ @
 |____  |@
    $/ / @
    / /  @
   / /   @
  /_/    @
         @
         @@
   ___  @
  / _ \\ @
 | (_) |@
  > _ < @
 | (_) |@
  \\___/ @
        @
        @@
   ___  @
  / _ \\ @
 | (_) |@
  \\__, |@
    / / @
   /_/  @
        @
        @@
    @
  _ @
 (_)@
  $ @
  _ @
 (_)@
    @
    @@
    @
  _ @
 (_)@
  $ @
  _ @
 ( )@
 |/ @
    @@
    __@
   / /@
  / / @
 < <  @
  \\ \\ @
   \\_\\@
      @
      @@
         @
  ______ @
 |______|@
  ______ @
 |______|@
         @
         @
         @@
 __   @
 \\ \\  @
  \\ \\ @
   > >@
  / / @
 /_/  @
      @
      @@
  ___  @
 |__ \\ @
    ) |@
   / / @
  |_|  @
  (_)  @
       @
       @@
          @
    ____  @
   / __ \\ @
  / / _\` |@
 | | (_| |@
  \\ \\__,_|@
   \\____/ @
          @@
           @
     /\\    @
    /  \\   @
   / /\\ \\  @
  / ____ \\ @
 /_/    \\_\\@
           @
           @@
  ____  @
 |  _ \\ @
 | |_) |@
 |  _ < @
 | |_) |@
 |____/ @
        @
        @@
   _____ @
  / ____|@
 | | $   @
 | | $   @
 | |____ @
  \\_____|@
         @
         @@
  _____  @
 |  __ \\ @
 | |  | |@
 | |  | |@
 | |__| |@
 |_____/ @
         @
         @@
  ______ @
 |  ____|@
 | |__   @
 |  __|  @
 | |____ @
 |______|@
         @
         @@
  ______ @
 |  ____|@
 | |__   @
 |  __|  @
 | |     @
 |_|     @
         @
         @@
   _____ @
  / ____|@
 | |  __ @
 | | |_ |@
 | |__| |@
  \\_____|@
         @
         @@
  _    _ @
 | |  | |@
 | |__| |@
 |  __  |@
 | |  | |@
 |_|  |_|@
         @
         @@
  _____ @
 |_   _|@
   | |  @
   | |  @
  _| |_ @
 |_____|@
        @
        @@
       _ @
      | |@
      | |@
  _   | |@
 | |__| |@
  \\____/ @
         @
         @@
  _  __@
 | |/ /@
 | ' / @
 |  <  @
 | . \\ @
 |_|\\_\\@
       @
       @@
  _      @
 | |     @
 | |     @
 | |     @
 | |____ @
 |______|@
         @
         @@
  __  __ @
 |  \\/  |@
 | \\  / |@
 | |\\/| |@
 | |  | |@
 |_|  |_|@
         @
         @@
  _   _ @
 | \\ | |@
 |  \\| |@
 | . \` |@
 | |\\  |@
 |_| \\_|@
        @
        @@
   ____  @
  / __ \\ @
 | |  | |@
 | |  | |@
 | |__| |@
  \\____/ @
         @
         @@
  _____  @
 |  __ \\ @
 | |__) |@
 |  ___/ @
 | |     @
 |_|     @
         @
         @@
   ____  @
  / __ \\ @
 | |  | |@
 | |  | |@
 | |__| |@
  \\___\\_\\@
         @
         @@
  _____  @
 |  __ \\ @
 | |__) |@
 |  _  / @
 | | \\ \\ @
 |_|  \\_\\@
         @
         @@
   _____ @
  / ____|@
 | (___  @
  \\___ \\ @
  ____) |@
 |_____/ @
         @
         @@
  _______ @
 |__   __|@
    | |   @
    | |   @
    | |   @
    |_|   @
          @
          @@
  _    _ @
 | |  | |@
 | |  | |@
 | |  | |@
 | |__| |@
  \\____/ @
         @
         @@
 __      __@
 \\ \\    / /@
  \\ \\  / / @
   \\ \\/ /  @
    \\  /   @
     \\/    @
           @
           @@
 __          __@
 \\ \\        / /@
  \\ \\  /\\  / / @
   \\ \\/  \\/ /  @
    \\  /\\  /   @
     \\/  \\/    @
               @
               @@
 __   __@
 \\ \\ / /@
  \\ V / @
   > <  @
  / . \\ @
 /_/ \\_\\@
        @
        @@
 __     __@
 \\ \\   / /@
  \\ \\_/ / @
   \\   /  @
    | |   @
    |_|   @
          @
          @@
  ______@
 |___  /@
   $/ / @
   / /  @
  / /__ @
 /_____|@
        @
        @@
  ___ @
 |  _|@
 | |  @
 | |  @
 | |  @
 | |_ @
 |___|@
      @@
 __     @
 \\ \\    @
  \\ \\   @
   \\ \\  @
    \\ \\ @
     \\_\\@
        @
        @@
  ___ @
 |_  |@
   | |@
   | |@
   | |@
  _| |@
 |___|@
      @@
  /\\ @
 |/\\|@
   $ @
   $ @
   $ @
   $ @
     @
     @@
         @
         @
         @
         @
         @
     $   @
  ______ @
 |______|@@
  _ @
 ( )@
  \\|@
  $ @
  $ @
  $ @
    @
    @@
        @
        @
   __ _ @
  / _\` |@
 | (_| |@
  \\__,_|@
        @
        @@
  _     @
 | |    @
 | |__  @
 | '_ \\ @
 | |_) |@
 |_.__/ @
        @
        @@
       @
       @
   ___ @
  / __|@
 | (__ @
  \\___|@
       @
       @@
      _ @
     | |@
   __| |@
  / _\` |@
 | (_| |@
  \\__,_|@
        @
        @@
       @
       @
   ___ @
  / _ \\@
 |  __/@
  \\___|@
       @
       @@
   __ @
  / _|@
 | |_ @
 |  _|@
 | |  @
 |_|  @
      @
      @@
        @
        @
   __ _ @
  / _\` |@
 | (_| |@
  \\__, |@
   __/ |@
  |___/ @@
  _     @
 | |    @
 | |__  @
 | '_ \\ @
 | | | |@
 |_| |_|@
        @
        @@
  _ @
 (_)@
  _ @
 | |@
 | |@
 |_|@
    @
    @@
    _ @
   (_)@
    _ @
   | |@
   | |@
   | |@
  _/ |@
 |__/ @@
  _    @
 | |   @
 | | __@
 | |/ /@
 |   < @
 |_|\\_\\@
       @
       @@
  _ @
 | |@
 | |@
 | |@
 | |@
 |_|@
    @
    @@
            @
            @
  _ __ ___  @
 | '_ \` _ \\ @
 | | | | | |@
 |_| |_| |_|@
            @
            @@
        @
        @
  _ __  @
 | '_ \\ @
 | | | |@
 |_| |_|@
        @
        @@
        @
        @
   ___  @
  / _ \\ @
 | (_) |@
  \\___/ @
        @
        @@
        @
        @
  _ __  @
 | '_ \\ @
 | |_) |@
 | .__/ @
 | |    @
 |_|    @@
        @
        @
   __ _ @
  / _\` |@
 | (_| |@
  \\__, |@
     | |@
     |_|@@
       @
       @
  _ __ @
 | '__|@
 | |   @
 |_|   @
       @
       @@
      @
      @
  ___ @
 / __|@
 \\__ \\@
 |___/@
      @
      @@
  _   @
 | |  @
 | |_ @
 | __|@
 | |_ @
  \\__|@
      @
      @@
        @
        @
  _   _ @
 | | | |@
 | |_| |@
  \\__,_|@
        @
        @@
        @
        @
 __   __@
 \\ \\ / /@
  \\ V / @
   \\_/  @
        @
        @@
           @
           @
 __      __@
 \\ \\ /\\ / /@
  \\ V  V / @
   \\_/\\_/  @
           @
           @@
       @
       @
 __  __@
 \\ \\/ /@
  >  < @
 /_/\\_\\@
       @
       @@
        @
        @
  _   _ @
 | | | |@
 | |_| |@
  \\__, |@
   __/ |@
  |___/ @@
      @
      @
  ____@
 |_  /@
  / / @
 /___|@
      @
      @@
    __@
   / /@
  | | @
 / /  @
 \\ \\  @
  | | @
   \\_\\@
      @@
  _ @
 | |@
 | |@
 | |@
 | |@
 | |@
 | |@
 |_|@@
 __   @
 \\ \\  @
  | | @
   \\ \\@
   / /@
  | | @
 /_/  @
      @@
  /\\/|@
 |/\\/ @
   $  @
   $  @
   $  @
   $  @
      @
      @@
   _   _  @
  (_)_(_) @
    / \\   @
   / _ \\  @
  / ___ \\ @
 /_/   \\_\\@
          @
          @@
  _   _ @
 (_)_(_)@
  / _ \\ @
 | | | |@
 | |_| |@
  \\___/ @
        @
        @@
  _   _ @
 (_) (_)@
 | | | |@
 | | | |@
 | |_| |@
  \\___/ @
        @
        @@
  _   _ @
 (_) (_)@
   __ _ @
  / _\` |@
 | (_| |@
  \\__,_|@
        @
        @@
  _   _ @
 (_) (_)@
   ___  @
  / _ \\ @
 | (_) |@
  \\___/ @
        @
        @@
  _   _ @
 (_) (_)@
  _   _ @
 | | | |@
 | |_| |@
  \\__,_|@
        @
        @@
   ___  @
  / _ \\ @
 | | ) |@
 | |< < @
 | | ) |@
 | ||_/ @
 |_|    @
        @@
160  NO-BREAK SPACE
 $@
 $@
 $@
 $@
 $@
 $@
 $@
 $@@
161  INVERTED EXCLAMATION MARK
  _ @
 (_)@
 | |@
 | |@
 | |@
 |_|@
    @
    @@
162  CENT SIGN
       @
    _  @
   | | @
  / __)@
 | (__ @
  \\   )@
   |_| @
       @@
163  POUND SIGN
     ___   @
    / ,_\\  @
  _| |_    @
 |__ __|   @
   | |____ @
  (_,_____|@
           @
           @@
164  CURRENCY SIGN
        @
 /\\___/\\@
 \\  _  /@
 | (_) |@
 / ___ \\@
 \\/   \\/@
        @
        @@
165  YEN SIGN
  __   __ @
  \\ \\ / / @
  _\\ V /_ @
 |___ ___|@
 |___ ___|@
    |_|   @
          @
          @@
166  BROKEN BAR
  _ @
 | |@
 | |@
 |_|@
  _ @
 | |@
 | |@
 |_|@@
167  SECTION SIGN
    __ @
  _/ _)@
 / \\ \\ @
 \\ \\\\ \\@
  \\ \\_/@
 (__/  @
       @
       @@
168  DIAERESIS
  _   _ @
 (_) (_)@
  $   $ @
  $   $ @
  $   $ @
  $   $ @
        @
        @@
169  COPYRIGHT SIGN
    ________   @
   /  ____  \\  @
  /  / ___|  \\ @
 |  | |       |@
 |  | |___    |@
  \\  \\____|  / @
   \\________/  @
               @@
170  FEMININE ORDINAL INDICATOR
   __ _ @
  / _\` |@
 | (_| |@
  \\__,_|@
 |_____|@
    $   @
        @
        @@
171  LEFT-POINTING DOUBLE ANGLE QUOTATION MARK
    ____@
   / / /@
  / / / @
 < < <  @
  \\ \\ \\ @
   \\_\\_\\@
        @
        @@
172  NOT SIGN
         @
         @
  ______ @
 |____  |@
      |_|@
     $   @
         @
         @@
173  SOFT HYPHEN
        @
        @
  _____ @
 |_____|@
    $   @
    $   @
        @
        @@
174  REGISTERED SIGN
    ________   @
   /  ____  \\  @
  /  |  _ \\  \\ @
 |   | |_) |  |@
 |   |  _ <   |@
  \\  |_| \\_\\ / @
   \\________/  @
               @@
175  MACRON
  ______ @
 |______|@
     $   @
     $   @
     $   @
     $   @
         @
         @@
176  DEGREE SIGN
   __  @
  /  \\ @
 | () |@
  \\__/ @
    $  @
    $  @
       @
       @@
177  PLUS-MINUS SIGN
    _   @
  _| |_ @
 |_   _|@
   |_|  @
  _____ @
 |_____|@
        @
        @@
178  SUPERSCRIPT TWO
  ___ @
 |_  )@
  / / @
 /___|@
   $  @
   $  @
      @
      @@
179  SUPERSCRIPT THREE
  ____@
 |__ /@
  |_ \\@
 |___/@
   $  @
   $  @
      @
      @@
180  ACUTE ACCENT
  __@
 /_/@
  $ @
  $ @
  $ @
  $ @
    @
    @@
181  MICRO SIGN
        @
        @
  _   _ @
 | | | |@
 | |_| |@
 | ._,_|@
 | |    @
 |_|    @@
182  PILCROW SIGN
   ______ @
  /      |@
 | (| || |@
  \\__ || |@
    | || |@
    |_||_|@
          @
          @@
183  MIDDLE DOT
    @
    @
  _ @
 (_)@
  $ @
  $ @
    @
    @@
184  CEDILLA
    @
    @
    @
    @
    @
  _ @
 )_)@
    @@
185  SUPERSCRIPT ONE
  _ @
 / |@
 | |@
 |_|@
  $ @
  $ @
    @
    @@
186  MASCULINE ORDINAL INDICATOR
   ___  @
  / _ \\ @
 | (_) |@
  \\___/ @
 |_____|@
    $   @
        @
        @@
187  RIGHT-POINTING DOUBLE ANGLE QUOTATION MARK
 ____   @
 \\ \\ \\  @
  \\ \\ \\ @
   > > >@
  / / / @
 /_/_/  @
        @
        @@
188  VULGAR FRACTION ONE QUARTER
  _   __   @
 / | / /   @
 | |/ / _  @
 |_/ / | | @
  / /|_  _|@
 /_/   |_| @
           @
           @@
189  VULGAR FRACTION ONE HALF
  _   __  @
 / | / /  @
 | |/ /__ @
 |_/ /_  )@
  / / / / @
 /_/ /___|@
          @
          @@
190  VULGAR FRACTION THREE QUARTERS
  ____  __   @
 |__ / / /   @
  |_ \\/ / _  @
 |___/ / | | @
    / /|_  _|@
   /_/   |_| @
             @
             @@
191  INVERTED QUESTION MARK
    _  @
   (_) @
   | | @
  / /  @
 | (__ @
  \\___|@
       @
       @@
192  LATIN CAPITAL LETTER A WITH GRAVE
    __    @
    \\_\\   @
    / \\   @
   / _ \\  @
  / ___ \\ @
 /_/   \\_\\@
          @
          @@
193  LATIN CAPITAL LETTER A WITH ACUTE
     __   @
    /_/   @
    / \\   @
   / _ \\  @
  / ___ \\ @
 /_/   \\_\\@
          @
          @@
194  LATIN CAPITAL LETTER A WITH CIRCUMFLEX
    //\\   @
   |/_\\|  @
    / \\   @
   / _ \\  @
  / ___ \\ @
 /_/   \\_\\@
          @
          @@
195  LATIN CAPITAL LETTER A WITH TILDE
    /\\/|  @
   |/\\/   @
    / \\   @
   / _ \\  @
  / ___ \\ @
 /_/   \\_\\@
          @
          @@
196  LATIN CAPITAL LETTER A WITH DIAERESIS
   _   _  @
  (_)_(_) @
    / \\   @
   / _ \\  @
  / ___ \\ @
 /_/   \\_\\@
          @
          @@
197  LATIN CAPITAL LETTER A WITH RING ABOVE
     _    @
    (o)   @
    / \\   @
   / _ \\  @
  / ___ \\ @
 /_/   \\_\\@
          @
          @@
198  LATIN CAPITAL LETTER AE
      _______ @
     /   ____|@
    /   |__   @
   / /|  __|  @
  / ___ |____ @
 /_/  |______|@
              @
              @@
199  LATIN CAPITAL LETTER C WITH CEDILLA
   _____ @
  / ____|@
 | | $   @
 | | $   @
 | |____ @
  \\_____|@
    )_)  @
         @@
200  LATIN CAPITAL LETTER E WITH GRAVE
   __   @
  _\\_\\_ @
 | ____|@
 |  _|  @
 | |___ @
 |_____|@
        @
        @@
201  LATIN CAPITAL LETTER E WITH ACUTE
    __  @
  _/_/_ @
 | ____|@
 |  _|  @
 | |___ @
 |_____|@
        @
        @@
202  LATIN CAPITAL LETTER E WITH CIRCUMFLEX
   //\\  @
  |/ \\| @
 | ____|@
 |  _|  @
 | |___ @
 |_____|@
        @
        @@
203  LATIN CAPITAL LETTER E WITH DIAERESIS
  _   _ @
 (_) (_)@
 | ____|@
 |  _|  @
 | |___ @
 |_____|@
        @
        @@
204  LATIN CAPITAL LETTER I WITH GRAVE
  __  @
  \\_\\ @
 |_ _|@
  | | @
  | | @
 |___|@
      @
      @@
205  LATIN CAPITAL LETTER I WITH ACUTE
   __ @
  /_/ @
 |_ _|@
  | | @
  | | @
 |___|@
      @
      @@
206  LATIN CAPITAL LETTER I WITH CIRCUMFLEX
  //\\ @
 |/_\\|@
 |_ _|@
  | | @
  | | @
 |___|@
      @
      @@
207  LATIN CAPITAL LETTER I WITH DIAERESIS
  _   _ @
 (_)_(_)@
  |_ _| @
   | |  @
   | |  @
  |___| @
        @
        @@
208  LATIN CAPITAL LETTER ETH
    _____  @
   |  __ \\ @
  _| |_ | |@
 |__ __|| |@
   | |__| |@
   |_____/ @
           @
           @@
209  LATIN CAPITAL LETTER N WITH TILDE
   /\\/| @
  |/\\/_ @
 | \\ | |@
 |  \\| |@
 | |\\  |@
 |_| \\_|@
        @
        @@
210  LATIN CAPITAL LETTER O WITH GRAVE
   __   @
   \\_\\  @
  / _ \\ @
 | | | |@
 | |_| |@
  \\___/ @
        @
        @@
211  LATIN CAPITAL LETTER O WITH ACUTE
    __  @
   /_/  @
  / _ \\ @
 | | | |@
 | |_| |@
  \\___/ @
        @
        @@
212  LATIN CAPITAL LETTER O WITH CIRCUMFLEX
   //\\  @
  |/_\\| @
  / _ \\ @
 | | | |@
 | |_| |@
  \\___/ @
        @
        @@
213  LATIN CAPITAL LETTER O WITH TILDE
   /\\/| @
  |/\\/  @
  / _ \\ @
 | | | |@
 | |_| |@
  \\___/ @
        @
        @@
214  LATIN CAPITAL LETTER O WITH DIAERESIS
  _   _ @
 (_)_(_)@
  / _ \\ @
 | | | |@
 | |_| |@
  \\___/ @
        @
        @@
215  MULTIPLICATION SIGN
     @
     @
 /\\/\\@
 >  <@
 \\/\\/@
   $ @
     @
     @@
216  LATIN CAPITAL LETTER O WITH STROKE
   _____ @
  / __// @
 | | // |@
 | |//| |@
 | //_| |@
  //___/ @
         @
         @@
217  LATIN CAPITAL LETTER U WITH GRAVE
   __   @
  _\\_\\_ @
 | | | |@
 | | | |@
 | |_| |@
  \\___/ @
        @
        @@
218  LATIN CAPITAL LETTER U WITH ACUTE
    __  @
  _/_/_ @
 | | | |@
 | | | |@
 | |_| |@
  \\___/ @
        @
        @@
219  LATIN CAPITAL LETTER U WITH CIRCUMFLEX
   //\\  @
  |/ \\| @
 | | | |@
 | | | |@
 | |_| |@
  \\___/ @
        @
        @@
220  LATIN CAPITAL LETTER U WITH DIAERESIS
  _   _ @
 (_) (_)@
 | | | |@
 | | | |@
 | |_| |@
  \\___/ @
        @
        @@
221  LATIN CAPITAL LETTER Y WITH ACUTE
    __  @
 __/_/__@
 \\ \\ / /@
  \\ V / @
   | |  @
   |_|  @
        @
        @@
222  LATIN CAPITAL LETTER THORN
  _      @
 | |___  @
 |  __ \\ @
 | |__) |@
 |  ___/ @
 |_|     @
         @
         @@
223  LATIN SMALL LETTER SHARP S
   ___  @
  / _ \\ @
 | | ) |@
 | |< < @
 | | ) |@
 | ||_/ @
 |_|    @
        @@
224  LATIN SMALL LETTER A WITH GRAVE
   __   @
   \\_\\  @
   __ _ @
  / _\` |@
 | (_| |@
  \\__,_|@
        @
        @@
225  LATIN SMALL LETTER A WITH ACUTE
    __  @
   /_/  @
   __ _ @
  / _\` |@
 | (_| |@
  \\__,_|@
        @
        @@
226  LATIN SMALL LETTER A WITH CIRCUMFLEX
   //\\  @
  |/ \\| @
   __ _ @
  / _\` |@
 | (_| |@
  \\__,_|@
        @
        @@
227  LATIN SMALL LETTER A WITH TILDE
   /\\/| @
  |/\\/  @
   __ _ @
  / _\` |@
 | (_| |@
  \\__,_|@
        @
        @@
228  LATIN SMALL LETTER A WITH DIAERESIS
  _   _ @
 (_) (_)@
   __ _ @
  / _\` |@
 | (_| |@
  \\__,_|@
        @
        @@
229  LATIN SMALL LETTER A WITH RING ABOVE
    __  @
   (()) @
   __ _ @
  / _\` |@
 | (_| |@
  \\__,_|@
        @
        @@
230  LATIN SMALL LETTER AE
           @
           @
   __ ____ @
  / _\`  _ \\@
 | (_|  __/@
  \\__,____|@
           @
           @@
231  LATIN SMALL LETTER C WITH CEDILLA
       @
       @
   ___ @
  / __|@
 | (__ @
  \\___|@
   )_) @
       @@
232  LATIN SMALL LETTER E WITH GRAVE
   __  @
   \\_\\ @
   ___ @
  / _ \\@
 |  __/@
  \\___|@
       @
       @@
233  LATIN SMALL LETTER E WITH ACUTE
    __ @
   /_/ @
   ___ @
  / _ \\@
 |  __/@
  \\___|@
       @
       @@
234  LATIN SMALL LETTER E WITH CIRCUMFLEX
   //\\ @
  |/ \\|@
   ___ @
  / _ \\@
 |  __/@
  \\___|@
       @
       @@
235  LATIN SMALL LETTER E WITH DIAERESIS
  _   _ @
 (_) (_)@
   ___  @
  / _ \\ @
 |  __/ @
  \\___| @
        @
        @@
236  LATIN SMALL LETTER I WITH GRAVE
 __ @
 \\_\\@
  _ @
 | |@
 | |@
 |_|@
    @
    @@
237  LATIN SMALL LETTER I WITH ACUTE
  __@
 /_/@
  _ @
 | |@
 | |@
 |_|@
    @
    @@
238  LATIN SMALL LETTER I WITH CIRCUMFLEX
  //\\ @
 |/ \\|@
   _  @
  | | @
  | | @
  |_| @
      @
      @@
239  LATIN SMALL LETTER I WITH DIAERESIS
  _   _ @
 (_) (_)@
    _   @
   | |  @
   | |  @
   |_|  @
        @
        @@
240  LATIN SMALL LETTER ETH
  /\\/\\  @
  >  <  @
  \\/\\ \\ @
  / _\` |@
 | (_) |@
  \\___/ @
        @
        @@
241  LATIN SMALL LETTER N WITH TILDE
   /\\/| @
  |/\\/  @
  _ __  @
 | '_ \\ @
 | | | |@
 |_| |_|@
        @
        @@
242  LATIN SMALL LETTER O WITH GRAVE
   __   @
   \\_\\  @
   ___  @
  / _ \\ @
 | (_) |@
  \\___/ @
        @
        @@
243  LATIN SMALL LETTER O WITH ACUTE
    __  @
   /_/  @
   ___  @
  / _ \\ @
 | (_) |@
  \\___/ @
        @
        @@
244  LATIN SMALL LETTER O WITH CIRCUMFLEX
   //\\  @
  |/ \\| @
   ___  @
  / _ \\ @
 | (_) |@
  \\___/ @
        @
        @@
245  LATIN SMALL LETTER O WITH TILDE
   /\\/| @
  |/\\/  @
   ___  @
  / _ \\ @
 | (_) |@
  \\___/ @
        @
        @@
246  LATIN SMALL LETTER O WITH DIAERESIS
  _   _ @
 (_) (_)@
   ___  @
  / _ \\ @
 | (_) |@
  \\___/ @
        @
        @@
247  DIVISION SIGN
     _    @
    (_)   @
  _______ @
 |_______|@
     _    @
    (_)   @
          @
          @@
248  LATIN SMALL LETTER O WITH STROKE
         @
         @
   ____  @
  / _//\\ @
 | (//) |@
  \\//__/ @
         @
         @@
249  LATIN SMALL LETTER U WITH GRAVE
   __   @
   \\_\\  @
  _   _ @
 | | | |@
 | |_| |@
  \\__,_|@
        @
        @@
250  LATIN SMALL LETTER U WITH ACUTE
    __  @
   /_/  @
  _   _ @
 | | | |@
 | |_| |@
  \\__,_|@
        @
        @@
251  LATIN SMALL LETTER U WITH CIRCUMFLEX
   //\\  @
  |/ \\| @
  _   _ @
 | | | |@
 | |_| |@
  \\__,_|@
        @
        @@
252  LATIN SMALL LETTER U WITH DIAERESIS
  _   _ @
 (_) (_)@
  _   _ @
 | | | |@
 | |_| |@
  \\__,_|@
        @
        @@
253  LATIN SMALL LETTER Y WITH ACUTE
    __  @
   /_/  @
  _   _ @
 | | | |@
 | |_| |@
  \\__, |@
   __/ |@
  |___/ @@
254  LATIN SMALL LETTER THORN
  _     @
 | |    @
 | |__  @
 | '_ \\ @
 | |_) |@
 | .__/ @
 | |    @
 |_|    @@
255  LATIN SMALL LETTER Y WITH DIAERESIS
  _   _ @
 (_) (_)@
  _   _ @
 | | | |@
 | |_| |@
  \\__, |@
   __/ |@
  |___/ @@
0x02BC  MODIFIER LETTER APOSTROPHE
   @
   @
 ))@
   @
   @
   @
   @
   @@
0x02BD  MODIFIER LETTER REVERSED COMMA
   @
   @
 ((@
   @
   @
   @
   @
   @@
0x037A  GREEK YPOGEGRAMMENI
   @
   @
   @
   @
   @
   @
   @
 ||@@
0x0387  GREEK ANO TELEIA
    @
  $ @
  _ @
 (_)@
    @
  $ @
    @
    @@
0x0391  GREEK CAPITAL LETTER ALPHA
   ___  @
  / _ \\ @
 | |_| |@
 |  _  |@
 | | | |@
 |_| |_|@
        @
        @@
0x0392  GREEK CAPITAL LETTER BETA
  ____  @
 |  _ \\ @
 | |_) )@
 |  _ ( @
 | |_) )@
 |____/ @
        @
        @@
0x0393  GREEK CAPITAL LETTER GAMMA
  _____ @
 |  ___)@
 | |$   @
 | |$   @
 | |    @
 |_|    @
        @
        @@
0x0394  GREEK CAPITAL LETTER DELTA
           @
     /\\    @
    /  \\   @
   / /\\ \\  @
  / /__\\ \\ @
 /________\\@
           @
           @@
0x0395  GREEK CAPITAL LETTER EPSILON
  _____ @
 |  ___)@
 | |_   @
 |  _)  @
 | |___ @
 |_____)@
        @
        @@
0x0396  GREEK CAPITAL LETTER ZETA
  ______@
 (___  /@
    / / @
   / /  @
  / /__ @
 /_____)@
        @
        @@
0x0397  GREEK CAPITAL LETTER ETA
  _   _ @
 | | | |@
 | |_| |@
 |  _  |@
 | | | |@
 |_| |_|@
        @
        @@
0x0398  GREEK CAPITAL LETTER THETA
   ____  @
  / __ \\ @
 | |__| |@
 |  __  |@
 | |__| |@
  \\____/ @
         @
         @@
0x0399  GREEK CAPITAL LETTER IOTA
  ___ @
 (   )@
  | | @
  | | @
  | | @
 (___)@
      @
      @@
0x039A  GREEK CAPITAL LETTER KAPPA
  _   __@
 | | / /@
 | |/ / @
 |   <  @
 | |\\ \\ @
 |_| \\_\\@
        @
        @@
0x039B  GREEK CAPITAL LETTER LAMDA
           @
     /\\    @
    /  \\   @
   / /\\ \\  @
  / /  \\ \\ @
 /_/    \\_\\@
           @
           @@
0x039C  GREEK CAPITAL LETTER MU
  __   __ @
 |  \\ /  |@
 |   v   |@
 | |\\_/| |@
 | |   | |@
 |_|   |_|@
          @
          @@
0x039D  GREEK CAPITAL LETTER NU
  _   _ @
 | \\ | |@
 |  \\| |@
 |     |@
 | |\\  |@
 |_| \\_|@
        @
        @@
0x039E  GREEK CAPITAL LETTER XI
  _____ @
 (_____)@
   ___  @
  (___) @
  _____ @
 (_____)@
        @
        @@
0x039F  GREEK CAPITAL LETTER OMICRON
   ___  @
  / _ \\ @
 | | | |@
 | | | |@
 | |_| |@
  \\___/ @
        @
        @@
0x03A0  GREEK CAPITAL LETTER PI
  _______ @
 (   _   )@
  | | | | @
  | | | | @
  | | | | @
  |_| |_| @
          @
          @@
0x03A1  GREEK CAPITAL LETTER RHO
  ____  @
 |  _ \\ @
 | |_) )@
 |  __/ @
 | |    @
 |_|    @
        @
        @@
0x03A3  GREEK CAPITAL LETTER SIGMA
 ______ @
 \\  ___)@
  \\ \\   @
   > >  @
  / /__ @
 /_____)@
        @
        @@
0x03A4  GREEK CAPITAL LETTER TAU
  _____ @
 (_   _)@
   | |  @
   | |  @
   | |  @
   |_|  @
        @
        @@
0x03A5  GREEK CAPITAL LETTER UPSILON
  __   __ @
 (_ \\ / _)@
   \\ v /  @
    | |   @
    | |   @
    |_|   @
          @
          @@
0x03A6  GREEK CAPITAL LETTER PHI
     _    @
   _| |_  @
  /     \\ @
 ( (| |) )@
  \\_   _/ @
    |_|   @
          @
          @@
0x03A7  GREEK CAPITAL LETTER CHI
 __   __@
 \\ \\ / /@
  \\ v / @
   > <  @
  / ^ \\ @
 /_/ \\_\\@
        @
        @@
0x03A8  GREEK CAPITAL LETTER PSI
  _  _  _ @
 | || || |@
 | \\| |/ |@
  \\_   _/ @
    | |   @
    |_|   @
          @
          @@
0x03A9  GREEK CAPITAL LETTER OMEGA
    ____   @
   / __ \\  @
  | |  | | @
  | |  | | @
  _\\ \\/ /_ @
 (___||___)@
           @
           @@
0x03B1  GREEK SMALL LETTER ALPHA
         @
         @
   __  __@
  /  \\/ /@
 ( ()  < @
  \\__/\\_\\@
         @
         @@
0x03B2  GREEK SMALL LETTER BETA
   ___  @
  / _ \\ @
 | |_) )@
 |  _ < @
 | |_) )@
 |  __/ @
 | |    @
 |_|    @@
0x03B3  GREEK SMALL LETTER GAMMA
        @
        @
  _   _ @
 ( \\ / )@
  \\ v / @
   | |  @
   | |  @
   |_|  @@
0x03B4  GREEK SMALL LETTER DELTA
    __  @
   / _) @
   \\ \\  @
  / _ \\ @
 ( (_) )@
  \\___/ @
        @
        @@
0x03B5  GREEK SMALL LETTER EPSILON
      @
      @
  ___ @
 / __)@
 > _) @
 \\___)@
      @
      @@
0x03B6  GREEK SMALL LETTER ZETA
 _____  @
 \\__  ) @
   / /  @
  / /   @
 | |__  @
  \\__ \\ @
     ) )@
    (_/ @@
0x03B7  GREEK SMALL LETTER ETA
        @
        @
  _ __  @
 | '_ \\ @
 | | | |@
 |_| | |@
     | |@
     |_|@@
0x03B8  GREEK SMALL LETTER THETA
   ___  @
  / _ \\ @
 | |_| |@
 |  _  |@
 | |_| |@
  \\___/ @
        @
        @@
0x03B9  GREEK SMALL LETTER IOTA
     @
     @
  _  @
 | | @
 | | @
  \\_)@
     @
     @@
0x03BA  GREEK SMALL LETTER KAPPA
       @
       @
  _  __@
 | |/ /@
 |   < @
 |_|\\_\\@
       @
       @@
0x03BB  GREEK SMALL LETTER LAMDA
 __     @
 \\ \\    @
  \\ \\   @
   > \\  @
  / ^ \\ @
 /_/ \\_\\@
        @
        @@
0x03BC  GREEK SMALL LETTER MU
        @
        @
  _   _ @
 | | | |@
 | |_| |@
 | ._,_|@
 | |    @
 |_|    @@
0x03BD  GREEK SMALL LETTER NU
       @
       @
  _  __@
 | |/ /@
 | / / @
 |__/  @
       @
       @@
0x03BE  GREEK SMALL LETTER XI
 \\=\\__  @
  > __) @
 ( (_   @
  > _)  @
 ( (__  @
  \\__ \\ @
     ) )@
    (_/ @@
0x03BF  GREEK SMALL LETTER OMICRON
        @
        @
   ___  @
  / _ \\ @
 ( (_) )@
  \\___/ @
        @
        @@
0x03C0  GREEK SMALL LETTER PI
         @
         @
  ______ @
 (  __  )@
  | || | @
  |_||_| @
         @
         @@
0x03C1  GREEK SMALL LETTER RHO
        @
        @
   ___  @
  / _ \\ @
 | |_) )@
 |  __/ @
 | |    @
 |_|    @@
0x03C2  GREEK SMALL LETTER FINAL SIGMA
        @
        @
   ____ @
  / ___)@
 ( (__  @
  \\__ \\ @
    _) )@
   (__/ @@
0x03C3  GREEK SMALL LETTER SIGMA
        @
        @
   ____ @
  /  ._)@
 ( () ) @
  \\__/  @
        @
        @@
0x03C4  GREEK SMALL LETTER TAU
      @
      @
  ___ @
 (   )@
  | | @
   \\_)@
      @
      @@
0x03C5  GREEK SMALL LETTER UPSILON
        @
        @
  _   _ @
 | | | |@
 | |_| |@
  \\___/ @
        @
        @@
0x03C6  GREEK SMALL LETTER PHI
     _    @
    | |   @
   _| |_  @
  /     \\ @
 ( (| |) )@
  \\_   _/ @
    | |   @
    |_|   @@
0x03C7  GREEK SMALL LETTER CHI
        @
        @
 __   __@
 \\ \\ / /@
  \\ v / @
   > <  @
  / ^ \\ @
 /_/ \\_\\@@
0x03C8  GREEK SMALL LETTER PSI
          @
          @
  _  _  _ @
 | || || |@
 | \\| |/ |@
  \\_   _/ @
    | |   @
    |_|   @@
0x03C9  GREEK SMALL LETTER OMEGA
            @
            @
   __   __  @
  / / _ \\ \\ @
 | |_/ \\_| |@
  \\___^___/ @
            @
            @@
0x03D1  GREEK THETA SYMBOL
     ___    @
    / _ \\   @
   ( (_| |_ @
  _ \\ _   _)@
 | |___| |  @
  \\_____/   @
            @
            @@
0x03D5  GREEK PHI SYMBOL
          @
          @
  _   __  @
 | | /  \\ @
 | || || )@
  \\_   _/ @
    | |   @
    |_|   @@
0x03D6  GREEK PI SYMBOL
            @
            @
  _________ @
 (  _____  )@
 | |_/ \\_| |@
  \\___^___/ @
            @
            @@
0x2013  EN DASH
           @
           @
  ________ @
 |________|@
      $    @
      $    @
           @
           @@
0x2014  EM DASH
                 @
                 @
  ______________ @
 |______________|@
         $       @
         $       @
                 @
                 @@
0x2018  LEFT SINGLE QUOTATION MARK
    @
  /|@
 (_)@
  $ @
  $ @
  $ @
    @
    @@
0x2019  RIGHT SINGLE QUOTATION MARK
  _ @
 ( )@
 |/ @
  $ @
  $ @
  $ @
    @
    @@
0x201C  LEFT DOUBLE QUOTATION MARK
      @
  /|/|@
 (_|_)@
   $  @
   $  @
   $  @
      @
      @@
0x201D  RIGHT DOUBLE QUOTATION MARK
  _ _ @
 ( | )@
 |/|/ @
   $  @
   $  @
   $  @
      @
      @@
0x2022  BULLET
     @
     @
  __ @
 /  \\@
 \\__/@
  $  @
     @
     @@
0x2026  HORIZONTAL ELLIPSIS
        @
        @
        @
        @
  _ _ _ @
 (_|_|_)@
        @
        @@
0x20AC  EURO SIGN
     _____ @
    / ____|@
 __| | $   @
 __| | $   @
   | |____ @
    \\_____|@
           @
           @@
-0x0005  
alpha = a, beta = b, gamma = g, delta = d, epsilon = e   @
zeta = z, eta = h, theta = q, iota = i, lamda = l, mu = m@
nu = n, xi = x, omicron = o, pi = p, rho = r, sigma = s  @
phi = f, chi = c, psi = y, omega = w, final sigma = V    @
     pi symbol = v, theta symbol = J, phi symbol = j     @
     middle dot = :, ypogegrammeni = _                   @
     rough breathing = (, smooth breathing = )           @
     acute accent = ', grave accent = \`, dialytika = ^   @@
`});var Ai={};_t(Ai,{default:()=>H$});var H$,ci=J_(()=>{H$=`flf2a$ 8 7 54 0 12 0 64 185
banner.flf version 2 by Ryan Youck (youck@cs.uregina.ca)
(From a unix program called banner)
I am not responsible for use of this font  
Thanks to Glenn Chappell for his help
Katakana characters by Vinney Thai <ssfiit@eris.cs.umb.edu>
Cyrillic characters from "koi8x8" BDF font.
Date: August 11, 1994

Merged by John Cowan <cowan@ccil.org>
Modified by Paul Burton <solution@earthlink.net> 12/96 to include new parameter
supported by FIGlet and FIGWin.  May also be slightly modified for better use
of new full-width/kern/smush alternatives, but default output is NOT changed.
 $ $@
 $ $@
 $ $@
 $ $@
 $ $@
 $ $@
 $ $@
 $ $@@
 ###$@
 ###$@
 ###$@
  # $@
    $@
 ###$@
 ###$@
    $@@
 ### ###$@
 ### ###$@
  #   # $@
 $      $@
 $      $@
        $@
        $@
        $@@
   # #  $@
   # #  $@
 #######$@
   # #  $@
 #######$@
   # #  $@
   # #  $@
        $@@
  ##### $@
 #  #  #$@
 #  #   $@
  ##### $@
    #  #$@
 #  #  #$@
  ##### $@
        $@@
 ###   #$@
 # #  # $@
 ### #  $@
    #   $@
   # ###$@
  #  # #$@
 #   ###$@
        $@@
   ##   $@
  #  #  $@
   ##   $@
  ###   $@
 #   # #$@
 #    # $@
  ###  #$@
        $@@
 ###$@
 ###$@
  # $@
 #  $@
    $@
    $@
    $@
    $@@
   ##$@
  #  $@
 #   $@
 #   $@
 #   $@
  #  $@
   ##$@
     $@@
 ##  $@
   # $@
    #$@
    #$@
    #$@
   # $@
 ##  $@
     $@@
        $@
  #   # $@
   # #  $@
 #######$@
   # #  $@
  #   # $@
        $@
        $@@
      $@
   #  $@
   #  $@
 #####$@
   #  $@
   #  $@
      $@
      $@@
    $@
    $@
    $@
    $@
 ###$@
 ###$@
  # $@
 #  $@@
      $@
      $@
      $@
 #####$@
      $@
      $@
      $@
      $@@
    $@
    $@
    $@
    $@
 ###$@
 ###$@
 ###$@
    $@@
       #$@
      # $@
     #  $@
    #   $@
   #    $@
  #     $@
 #      $@
        $@@
   ###  $@
  #   # $@
 #     #$@
 #     #$@
 #     #$@
  #   # $@
   ###  $@
        $@@
   #  $@
  ##  $@
 # #  $@
   #  $@
   #  $@
   #  $@
 #####$@
      $@@
  ##### $@
 #     #$@
       #$@
  ##### $@
 #      $@
 #      $@
 #######$@
        $@@
  ##### $@
 #     #$@
       #$@
  ##### $@
       #$@
 #     #$@
  ##### $@
        $@@
 #      $@
 #    # $@
 #    # $@
 #    # $@
 #######$@
      # $@
      # $@
        $@@
 #######$@
 #      $@
 #      $@
 ###### $@
       #$@
 #     #$@
  ##### $@
        $@@
  ##### $@
 #     #$@
 #      $@
 ###### $@
 #     #$@
 #     #$@
  ##### $@
        $@@
 #######$@
 #    # $@
     #  $@
    #   $@
   #    $@
   #    $@
   #    $@
        $@@
  ##### $@
 #     #$@
 #     #$@
  ##### $@
 #     #$@
 #     #$@
  ##### $@
        $@@
  ##### $@
 #     #$@
 #     #$@
  ######$@
       #$@
 #     #$@
  ##### $@
        $@@
  # $@
 ###$@
  # $@
    $@
  # $@
 ###$@
  # $@
    $@@
    $@
 ###$@
 ###$@
    $@
 ###$@
 ###$@
  # $@
 #  $@@
    #$@
   # $@
  #  $@
 #   $@
  #  $@
   # $@
    #$@
     $@@
      $@
      $@
 #####$@
      $@
 #####$@
      $@
      $@
      $@@
 #   $@
  #  $@
   # $@
    #$@
   # $@
  #  $@
 #   $@
     $@@
  ##### $@
 #     #$@
       #$@
    ### $@
    #   $@
        $@
    #   $@
        $@@
  ##### $@
 #     #$@
 # ### #$@
 # ### #$@
 # #### $@
 #      $@
  ##### $@
        $@@
    #   $@
   # #  $@
  #   # $@
 #     #$@
 #######$@
 #     #$@
 #     #$@
        $@@
 ###### $@
 #     #$@
 #     #$@
 ###### $@
 #     #$@
 #     #$@
 ###### $@
        $@@
  ##### $@
 #     #$@
 #      $@
 #      $@
 #      $@
 #     #$@
  ##### $@
        $@@
 ###### $@
 #     #$@
 #     #$@
 #     #$@
 #     #$@
 #     #$@
 ###### $@
        $@@
 #######$@
 #      $@
 #      $@
 #####  $@
 #      $@
 #      $@
 #######$@
        $@@
 #######$@
 #      $@
 #      $@
 #####  $@
 #      $@
 #      $@
 #      $@
        $@@
  ##### $@
 #     #$@
 #      $@
 #  ####$@
 #     #$@
 #     #$@
  ##### $@
        $@@
 #     #$@
 #     #$@
 #     #$@
 #######$@
 #     #$@
 #     #$@
 #     #$@
        $@@
 ###$@
  # $@
  # $@
  # $@
  # $@
  # $@
 ###$@
    $@@
       #$@
       #$@
       #$@
       #$@
 #     #$@
 #     #$@
  ##### $@
        $@@
 #    #$@
 #   # $@
 #  #  $@
 ###   $@
 #  #  $@
 #   # $@
 #    #$@
       $@@
 #      $@
 #      $@
 #      $@
 #      $@
 #      $@
 #      $@
 #######$@
        $@@
 #     #$@
 ##   ##$@
 # # # #$@
 #  #  #$@
 #     #$@
 #     #$@
 #     #$@
        $@@
 #     #$@
 ##    #$@
 # #   #$@
 #  #  #$@
 #   # #$@
 #    ##$@
 #     #$@
        $@@
 #######$@
 #     #$@
 #     #$@
 #     #$@
 #     #$@
 #     #$@
 #######$@
        $@@
 ###### $@
 #     #$@
 #     #$@
 ###### $@
 #      $@
 #      $@
 #      $@
        $@@
  ##### $@
 #     #$@
 #     #$@
 #     #$@
 #   # #$@
 #    # $@
  #### #$@
        $@@
 ###### $@
 #     #$@
 #     #$@
 ###### $@
 #   #  $@
 #    # $@
 #     #$@
        $@@
  ##### $@
 #     #$@
 #      $@
  ##### $@
       #$@
 #     #$@
  ##### $@
        $@@
 #######$@
    #   $@
    #   $@
    #   $@
    #   $@
    #   $@
    #   $@
        $@@
 #     #$@
 #     #$@
 #     #$@
 #     #$@
 #     #$@
 #     #$@
  ##### $@
        $@@
 #     #$@
 #     #$@
 #     #$@
 #     #$@
  #   # $@
   # #  $@
    #   $@
        $@@
 #     #$@
 #  #  #$@
 #  #  #$@
 #  #  #$@
 #  #  #$@
 #  #  #$@
  ## ## $@
        $@@
 #     #$@
  #   # $@
   # #  $@
    #   $@
   # #  $@
  #   # $@
 #     #$@
        $@@
 #     #$@
  #   # $@
   # #  $@
    #   $@
    #   $@
    #   $@
    #   $@
        $@@
 #######$@
      # $@
     #  $@
    #   $@
   #    $@
  #     $@
 #######$@
        $@@
 #####$@
 #    $@
 #    $@
 #    $@
 #    $@
 #    $@
 #####$@
      $@@
 #      $@
  #     $@
   #    $@
    #   $@
     #  $@
      # $@
       #$@
        $@@
 #####$@
     #$@
     #$@
     #$@
     #$@
     #$@
 #####$@
      $@@
   #  $@
  # # $@
 #   #$@
      $@
      $@
      $@
      $@
      $@@
        $@
        $@
        $@
        $@
        $@
        $@
        $@
 #######$@@
 ###$@
 ###$@
  # $@
   #$@
    $@
    $@
    $@
    $@@
       $@
   ##  $@
  #  # $@
 #    #$@
 ######$@
 #    #$@
 #    #$@
       $@@
       $@
 ##### $@
 #    #$@
 ##### $@
 #    #$@
 #    #$@
 ##### $@
       $@@
       $@
  #### $@
 #    #$@
 #     $@
 #     $@
 #    #$@
  #### $@
       $@@
       $@
 ##### $@
 #    #$@
 #    #$@
 #    #$@
 #    #$@
 ##### $@
       $@@
       $@
 ######$@
 #     $@
 ##### $@
 #     $@
 #     $@
 ######$@
       $@@
       $@
 ######$@
 #     $@
 ##### $@
 #     $@
 #     $@
 #     $@
       $@@
       $@
  #### $@
 #    #$@
 #     $@
 #  ###$@
 #    #$@
  #### $@
       $@@
       $@
 #    #$@
 #    #$@
 ######$@
 #    #$@
 #    #$@
 #    #$@
       $@@
  $@
 #$@
 #$@
 #$@
 #$@
 #$@
 #$@
  $@@
       $@
      #$@
      #$@
      #$@
      #$@
 #    #$@
  #### $@
       $@@
       $@
 #    #$@
 #   # $@
 ####  $@
 #  #  $@
 #   # $@
 #    #$@
       $@@
       $@
 #     $@
 #     $@
 #     $@
 #     $@
 #     $@
 ######$@
       $@@
       $@
 #    #$@
 ##  ##$@
 # ## #$@
 #    #$@
 #    #$@
 #    #$@
       $@@
       $@
 #    #$@
 ##   #$@
 # #  #$@
 #  # #$@
 #   ##$@
 #    #$@
       $@@
       $@
  #### $@
 #    #$@
 #    #$@
 #    #$@
 #    #$@
  #### $@
       $@@
       $@
 ##### $@
 #    #$@
 #    #$@
 ##### $@
 #     $@
 #     $@
       $@@
       $@
  #### $@
 #    #$@
 #    #$@
 #  # #$@
 #   # $@
  ### #$@
       $@@
       $@
 ##### $@
 #    #$@
 #    #$@
 ##### $@
 #   # $@
 #    #$@
       $@@
       $@
  #### $@
 #     $@
  #### $@
      #$@
 #    #$@
  #### $@
       $@@
      $@
 #####$@
   #  $@
   #  $@
   #  $@
   #  $@
   #  $@
      $@@
       $@
 #    #$@
 #    #$@
 #    #$@
 #    #$@
 #    #$@
  #### $@
       $@@
       $@
 #    #$@
 #    #$@
 #    #$@
 #    #$@
  #  # $@
   ##  $@
       $@@
       $@
 #    #$@
 #    #$@
 #    #$@
 # ## #$@
 ##  ##$@
 #    #$@
       $@@
       $@
 #    #$@
  #  # $@
   ##  $@
   ##  $@
  #  # $@
 #    #$@
       $@@
      $@
 #   #$@
  # # $@
   #  $@
   #  $@
   #  $@
   #  $@
      $@@
       $@
 ######$@
     # $@
    #  $@
   #   $@
  #    $@
 ######$@
       $@@
   ###$@
  #   $@
  #   $@
 ##   $@
  #   $@
  #   $@
   ###$@
      $@@
 #$@
 #$@
 #$@
  $@
 #$@
 #$@
 #$@
  $@@
 ###  $@
    # $@
    # $@
    ##$@
    # $@
    # $@
 ###  $@
      $@@
  ##    $@
 #  #  #$@
     ## $@
        $@
        $@
        $@
        $@
        $@@
 #  #  #$@
   # #  $@
  #   # $@
 #     #$@
 #######$@
 #     #$@
 #     #$@
        $@@
 #     #$@
  ##### $@
 #     #$@
 #     #$@
 #     #$@
 #     #$@
  ##### $@
        $@@
 #     #$@
        $@
 #     #$@
 #     #$@
 #     #$@
 #     #$@
  ##### $@
        $@@
       $@
 #    #$@
  #### $@
 #    #$@
 ######$@
 #    #$@
 #    #$@
       $@@
       $@
 #    #$@
  #### $@
 #    #$@
 #    #$@
 #    #$@
  #### $@
       $@@
       $@
 #    #$@
       $@
 #    #$@
 #    #$@
 #    #$@
  #### $@
       $@@
 ###### $@
 #     #$@
 #     #$@
 ###### $@
 #     #$@
 #     #$@
 ###### $@
 #      $@@
160  NO-BREAK SPACE
         $@
         $@
         $@
         $@
 ########$@
    ##   $@
    ##   $@
    ##   $@@
169  COPYRIGHT SIGN
 $@
 $@
 $@
 $@
 $@
 $@
 $@
 $@@
176  DEGREE SIGN
         $@
         $@
         $@
         $@
 ########$@
         $@
         $@
         $@@
178  SUPERSCRIPT TWO
    ##   $@
    ##   $@
    ##   $@
    ##   $@
 ########$@
    ##   $@
    ##   $@
    ##   $@@
183  MIDDLE DOT
 ##   $@
 ##   $@
 #####$@
 ##   $@
 #####$@
 ##   $@
 ##   $@
 ##   $@@
196  LATIN CAPITAL LETTER A WITH DIAERESIS
 #  #  #$@
   # #  $@
  #   # $@
 #     #$@
 #######$@
 #     #$@
 #     #$@
        $@@
214  LATIN CAPITAL LETTER O WITH DIAERESIS
 #     #$@
  ##### $@
 #     #$@
 #     #$@
 #     #$@
 #     #$@
  ##### $@
        $@@
220  LATIN CAPITAL LETTER U WITH DIAERESIS
 #     #$@
        $@
 #     #$@
 #     #$@
 #     #$@
 #     #$@
  ##### $@
        $@@
223  LATIN SMALL LETTER SHARP S
 ###### $@
 #     #$@
 #     #$@
 ###### $@
 #     #$@
 #     #$@
 ###### $@
 #      $@@
228  LATIN SMALL LETTER A WITH DIAERESIS
       $@
 #    #$@
  #### $@
 #    #$@
 ######$@
 #    #$@
 #    #$@
       $@@
246  LATIN SMALL LETTER O WITH DIAERESIS
       $@
 #    #$@
  #### $@
 #    #$@
 #    #$@
 #    #$@
  #### $@
       $@@
247  DIVISION SIGN
 #### $@
 #### $@
 #### $@
 #### $@
 #####$@
 #### $@
 #### $@
 #### $@@
252  LATIN SMALL LETTER U WITH DIAERESIS
       $@
 #    #$@
       $@
 #    #$@
 #    #$@
 #    #$@
  #### $@
       $@@
0x0401  CYRILLIC CAPITAL LETTER IO
 ########$@
 ########$@
 ########$@
 ########$@
 ########$@
 ########$@
 ########$@
 ########$@@
0x0410  CYRILLIC CAPITAL LETTER A
    ####$@
   ## ##$@
  ##  ##$@
 ##   ##$@
 #######$@
 ##   ##$@
 ##   ##$@
        $@@
0x0411  CYRILLIC CAPITAL LETTER BE
 #######$@
 ##     $@
 ##     $@
 ###### $@
 ##   ##$@
 ##   ##$@
 ###### $@
        $@@
0x0412  CYRILLIC CAPITAL LETTER VE
 ###### $@
 ##   ##$@
 ##   ##$@
 ###### $@
 ##   ##$@
 ##   ##$@
 ###### $@
        $@@
0x0413  CYRILLIC CAPITAL LETTER GHE
 #######$@
 ##     $@
 ##     $@
 ##     $@
 ##     $@
 ##     $@
 ##     $@
        $@@
0x0414  CYRILLIC CAPITAL LETTER DE
   #### $@
  ## ## $@
  ## ## $@
  ## ## $@
  ## ## $@
 #######$@
 ##   ##$@
        $@@
0x0415  CYRILLIC CAPITAL LETTER IE
 #######$@
 ##     $@
 ##     $@
 ###### $@
 ##     $@
 ##     $@
 #######$@
        $@@
0x0416  CYRILLIC CAPITAL LETTER ZHE
 ## # ##$@
  # # # $@
   ###  $@
   ###  $@
  # # # $@
  # # # $@
 ## # ##$@
        $@@
0x0417  CYRILLIC CAPITAL LETTER ZE
  ##### $@
 ##   ##$@
      ##$@
    ##  $@
      ##$@
 ##   ##$@
  ##### $@
        $@@
0x0418  CYRILLIC CAPITAL LETTER I
 ##   ##$@
 ##  ###$@
 ##  ###$@
 ## # ##$@
 ###  ##$@
 ##   ##$@
 ##   ##$@
        $@@
0x0419  CYRILLIC CAPITAL LETTER SHORT I
 ## ## #$@
 ##   ##$@
 ##  ###$@
 ## # ##$@
 ###  ##$@
 ##   ##$@
 ##   ##$@
        $@@
0x041A  CYRILLIC CAPITAL LETTER KA
 ##   ##$@
 ##  ## $@
 ## ##  $@
 #####  $@
 ##  ## $@
 ##   ##$@
 ##   ##$@
        $@@
0x041B  CYRILLIC CAPITAL LETTER EL
   #####$@
  ##  ##$@
  ##  ##$@
  ##  ##$@
  ##  ##$@
  ##  ##$@
 ##   ##$@
        $@@
0x041C  CYRILLIC CAPITAL LETTER EM
 ##   ##$@
 ##   ##$@
 ### ###$@
 ## # ##$@
 ##   ##$@
 ##   ##$@
 ##   ##$@
        $@@
0x041D  CYRILLIC CAPITAL LETTER EN
 ##   ##$@
 ##   ##$@
 ##   ##$@
 #######$@
 ##   ##$@
 ##   ##$@
 ##   ##$@
        $@@
0x041E  CYRILLIC CAPITAL LETTER O
  ##### $@
 ##   ##$@
 ##   ##$@
 ##   ##$@
 ##   ##$@
 ##   ##$@
  ##### $@
        $@@
0x041F  CYRILLIC CAPITAL LETTER PE
 #######$@
 ##   ##$@
 ##   ##$@
 ##   ##$@
 ##   ##$@
 ##   ##$@
 ##   ##$@
        $@@
0x0420  CYRILLIC CAPITAL LETTER ER
 ###### $@
 ##   ##$@
 ##   ##$@
 ###### $@
 ##     $@
 ##     $@
 ##     $@
        $@@
0x0421  CYRILLIC CAPITAL LETTER ES
  ##### $@
 ##   ##$@
 ##     $@
 ##     $@
 ##     $@
 ##   ##$@
  ##### $@
        $@@
0x0422  CYRILLIC CAPITAL LETTER TE
 ###### $@
   ##   $@
   ##   $@
   ##   $@
   ##   $@
   ##   $@
   ##   $@
        $@@
0x0423  CYRILLIC CAPITAL LETTER U
 ##   ##$@
 ##   ##$@
 ##   ##$@
  ######$@
      ##$@
 ##   ##$@
  ##### $@
        $@@
0x0424  CYRILLIC CAPITAL LETTER EF
    #   $@
  ##### $@
 ## # ##$@
 ## # ##$@
 ## # ##$@
  ##### $@
    #   $@
        $@@
0x0425  CYRILLIC CAPITAL LETTER HA
 ##   ##$@
  ## ## $@
   ###  $@
   ###  $@
   ###  $@
  ## ## $@
 ##   ##$@
        $@@
0x0426  CYRILLIC CAPITAL LETTER TSE
 ##  ## $@
 ##  ## $@
 ##  ## $@
 ##  ## $@
 ##  ## $@
 ##  ## $@
 #######$@
       #$@@
0x0427  CYRILLIC CAPITAL LETTER CHE
 ##   ##$@
 ##   ##$@
 ##   ##$@
  ######$@
      ##$@
      ##$@
      ##$@
        $@@
0x0428  CYRILLIC CAPITAL LETTER SHA
 ## # ##$@
 ## # ##$@
 ## # ##$@
 ## # ##$@
 ## # ##$@
 ## # ##$@
 #######$@
        $@@
0x0429  CYRILLIC CAPITAL LETTER SHCHA
 ## # ##$@
 ## # ##$@
 ## # ##$@
 ## # ##$@
 ## # ##$@
 ## # ##$@
 #######$@
       #$@@
0x042A  CYRILLIC CAPITAL LETTER HARD SIGN
 ###    $@
 ###    $@
  ##    $@
  ##### $@
  ##  ##$@
  ##  ##$@
  ##### $@
        $@@
0x042B  CYRILLIC CAPITAL LETTER YERU
 ##   ##$@
 ##   ##$@
 ##   ##$@
 ####  #$@
 ##  # #$@
 ##  # #$@
 ####  #$@
        $@@
0x042C  CYRILLIC CAPITAL LETTER SOFT SIGN
 ##     $@
 ##     $@
 ##     $@
 ###### $@
 ##   ##$@
 ##   ##$@
 ###### $@
        $@@
0x042D  CYRILLIC CAPITAL LETTER E
  ##### $@
 ##   ##$@
      ##$@
   #####$@
      ##$@
 ##   ##$@
  ##### $@
        $@@
0x042E  CYRILLIC CAPITAL LETTER YU
 ##  ## $@
 ## # ##$@
 ## # ##$@
 #### ##$@
 ## # ##$@
 ## # ##$@
 ##  ## $@
        $@@
0x042F  CYRILLIC CAPITAL LETTER YA
   #####$@
  ##  ##$@
  ##  ##$@
   #####$@
   ## ##$@
  ##  ##$@
 ##   ##$@
        $@@
0x0430  CYRILLIC SMALL LETTER A
        $@
        $@
  ####  $@
     ## $@
  ##### $@
 ##  ## $@
  ######$@
        $@@
0x0431  CYRILLIC SMALL LETTER BE
        $@
     ## $@
  ####  $@
 ##     $@
 ###### $@
 ##   ##$@
  ##### $@
        $@@
0x0432  CYRILLIC SMALL LETTER VE
        $@
        $@
 #####  $@
 ##  ## $@
 ###### $@
 ##   ##$@
 ###### $@
        $@@
0x0433  CYRILLIC SMALL LETTER GHE
        $@
        $@
  ##### $@
      ##$@
  ##### $@
 ##     $@
  ######$@
        $@@
0x0434  CYRILLIC SMALL LETTER DE
        $@
   #### $@
      ##$@
   #####$@
  ##  ##$@
 ##   ##$@
  ##### $@
        $@@
0x0435  CYRILLIC SMALL LETTER IE
        $@
        $@
  ##### $@
 ##   ##$@
 ###### $@
 ##     $@
  ##### $@
        $@@
0x0436  CYRILLIC SMALL LETTER ZHE
        $@
        $@
 ## # ##$@
  # # # $@
   ###  $@
  # # # $@
 ## # ##$@
        $@@
0x0437  CYRILLIC SMALL LETTER ZE
        $@
        $@
  ##### $@
 ##   ##$@
    ### $@
 ##   ##$@
  ##### $@
        $@@
0x0438  CYRILLIC SMALL LETTER I
        $@
        $@
 ##   ##$@
 ##  ###$@
 ## # ##$@
 ###  ##$@
 ##   ##$@
        $@@
0x0439  CYRILLIC SMALL LETTER SHORT I
        $@
    ##  $@
 ##   ##$@
 ##  ###$@
 ## # ##$@
 ###  ##$@
 ##   ##$@
        $@@
0x043A  CYRILLIC SMALL LETTER KA
        $@
        $@
 ##   ##$@
 ##  ## $@
 #####  $@
 ##  ## $@
 ##   ##$@
        $@@
0x043B  CYRILLIC SMALL LETTER EL
        $@
        $@
   #####$@
  ##  ##$@
  ##  ##$@
  ##  ##$@
 ##   ##$@
        $@@
0x043C  CYRILLIC SMALL LETTER EM
        $@
        $@
 ##   ##$@
 ### ###$@
 ## # ##$@
 ##   ##$@
 ##   ##$@
        $@@
0x043D  CYRILLIC SMALL LETTER EN
        $@
        $@
 ##   ##$@
 ##   ##$@
 #######$@
 ##   ##$@
 ##   ##$@
        $@@
0x043E  CYRILLIC SMALL LETTER O
        $@
        $@
  ##### $@
 ##   ##$@
 ##   ##$@
 ##   ##$@
  ##### $@
        $@@
0x043F  CYRILLIC SMALL LETTER PE
        $@
        $@
 ###### $@
 ##   ##$@
 ##   ##$@
 ##   ##$@
 ##   ##$@
        $@@
0x0440  CYRILLIC SMALL LETTER ER
        $@
        $@
 ###### $@
 ##   ##$@
 ###### $@
 ##     $@
 ##     $@
        $@@
0x0441  CYRILLIC SMALL LETTER ES
        $@
        $@
  ##### $@
 ##     $@
 ##     $@
 ##     $@
  ##### $@
        $@@
0x0442  CYRILLIC SMALL LETTER TE
        $@
        $@
 ###### $@
   ##   $@
   ##   $@
   ##   $@
   ##   $@
        $@@
0x0443  CYRILLIC SMALL LETTER U
        $@
        $@
 ##   ##$@
 ##   ##$@
 ##   ##$@
  ######$@
      ##$@
  ##### $@@
0x0444  CYRILLIC SMALL LETTER EF
        $@
    #   $@
  ##### $@
 ## # ##$@
 ## # ##$@
  ##### $@
    #   $@
        $@@
0x0445  CYRILLIC SMALL LETTER HA
        $@
        $@
 ##   ##$@
  ## ## $@
   ###  $@
  ## ## $@
 ##   ##$@
        $@@
0x0446  CYRILLIC SMALL LETTER TSE
        $@
        $@
 ##   ##$@
 ##   ##$@
 ##   ##$@
 ##  ## $@
  ### ##$@
       #$@@
0x0447  CYRILLIC SMALL LETTER CHE
        $@
        $@
 ##   ##$@
 ##   ##$@
  ######$@
      ##$@
      ##$@
        $@@
0x0448  CYRILLIC SMALL LETTER SHA
        $@
        $@
 ## # ##$@
 ## # ##$@
 ## # ##$@
 ## # ##$@
 #######$@
        $@@
0x0449  CYRILLIC SMALL LETTER SHCHA
        $@
        $@
 ## # ##$@
 ## # ##$@
 ## # ##$@
 ## # ##$@
 #######$@
       #$@@
0x044A  CYRILLIC SMALL LETTER HARD SIGN
        $@
        $@
 ###    $@
  ##    $@
  ##### $@
  ##  ##$@
  ##### $@
        $@@
0x044B  CYRILLIC SMALL LETTER YERU
        $@
        $@
 ##   ##$@
 ##   ##$@
 ####  #$@
 ##  # #$@
 ####  #$@
        $@@
0x044C  CYRILLIC SMALL LETTER SOFT SIGN
        $@
        $@
 ##     $@
 ##     $@
 ###### $@
 ##   ##$@
 ###### $@
        $@@
0x044D  CYRILLIC SMALL LETTER E
        $@
        $@
 ###### $@
      ##$@
   #####$@
      ##$@
 ###### $@
        $@@
0x044E  CYRILLIC SMALL LETTER YU
        $@
        $@
 #  ### $@
 # ## ##$@
 #### ##$@
 # ## ##$@
 #  ### $@
        $@@
0x044F  CYRILLIC SMALL LETTER YA
        $@
        $@
   #####$@
  ##  ##$@
   #####$@
  ##  ##$@
 ##   ##$@
        $@@
0x0451  CYRILLIC SMALL LETTER IO
         $@
         $@
 ########$@
         $@
 #### ###$@
   ## ## $@
   ## ## $@
   ## ## $@@
0x2219  BULLET OPERATOR
   ## ##$@
   ## ##$@
   ## ##$@
   ## ##$@
 #######$@
        $@
        $@
        $@@
0x221A  SQUARE ROOT
    ## $@
    ## $@
 ##### $@
    ## $@
 ##### $@
       $@
       $@
       $@@
0x2248  ALMOST EQUAL TO
       $@
       $@
       $@
       $@
 ##### $@
    ## $@
    ## $@
    ## $@@
0x2264  LESS-THAN OR EQUAL TO
 ##   $@
 ##   $@
 ##   $@
 ##   $@
 #####$@
      $@
      $@
      $@@
0x2265  GREATER-THAN OR EQUAL TO
    ##   $@
    ##   $@
    ##   $@
    ##   $@
 ########$@
         $@
         $@
         $@@
0x2320  TOP HALF INTEGRAL
        $@
        $@
 #######$@
      ##$@
 #### ##$@
   ## ##$@
   ## ##$@
   ## ##$@@
0x2321  BOTTOM HALF INTEGRAL
 ##   $@
 ##   $@
 ##   $@
 ##   $@
 #####$@
 ##   $@
 ##   $@
 ##   $@@
0x2500  BOX DRAWINGS LIGHT HORIZONTAL
   ##  $@
       $@
   ##  $@
  ##   $@
 ##    $@
 ##  ##$@
  #### $@
       $@@
0x2502  BOX DRAWINGS LIGHT VERTICAL
       $@
       $@
       $@
 ######$@
 ##    $@
 ##    $@
       $@
       $@@
0x250C  BOX DRAWINGS LIGHT DOWN AND RIGHT
       $@
       $@
       $@
 ######$@
     ##$@
     ##$@
       $@
       $@@
0x2510  BOX DRAWINGS LIGHT DOWN AND LEFT
 ##    ##$@
 ##   ## $@
 ##  ##  $@
 ## #### $@
   ##  ##$@
  ##  ## $@
 ##  ##  $@
     ####$@@
0x2514  BOX DRAWINGS LIGHT UP AND RIGHT
 ##    ##$@
 ##   ## $@
 ##  ##  $@
 ## ## ##$@
   ## ###$@
  ## ####$@
 ##  ####$@
       ##$@@
0x2518  BOX DRAWINGS LIGHT UP AND LEFT
 ## $@
 ## $@
    $@
 ## $@
 ## $@
 ## $@
 ## $@
    $@@
0x251C  BOX DRAWINGS LIGHT VERTICAL AND RIGHT
         $@
   ##  ##$@
  ##  ## $@
 ##  ##  $@
  ##  ## $@
   ##  ##$@
         $@
         $@@
0x2524  BOX DRAWINGS LIGHT VERTICAL AND LEFT
         $@
 ##  ##  $@
  ##  ## $@
   ##  ##$@
  ##  ## $@
 ##  ##  $@
         $@
         $@@
0x252C  BOX DRAWINGS LIGHT DOWN AND HORIZONTAL
  # #$@
 # # $@
  # #$@
 # # $@
  # #$@
 # # $@
  # #$@
 # # $@@
0x2534  BOX DRAWINGS LIGHT UP AND HORIZONTAL
  # # # #$@
 # # # # $@
  # # # #$@
 # # # # $@
  # # # #$@
 # # # # $@
  # # # #$@
 # # # # $@@
0x253C  BOX DRAWINGS LIGHT VERTICAL AND HORIZONTAL
 ## ## ##$@
  ### ###$@
 ## ## ##$@
 ### ### $@
 ## ## ##$@
  ### ###$@
 ## ## ##$@
 ### ### $@@
0x2550  BOX DRAWINGS DOUBLE HORIZONTAL
 ## ## $@
 ## ## $@
 ## ###$@
 ##    $@
 ######$@
       $@
       $@
       $@@
0x2551  BOX DRAWINGS DOUBLE VERTICAL
       $@
       $@
 ######$@
 ##    $@
 ## ###$@
 ## ## $@
 ## ## $@
 ## ## $@@
0x2552  BOX DRAWINGS DOWN SINGLE AND RIGHT DOUBLE
   ## ## $@
   ## ## $@
 #### ###$@
         $@
 ########$@
         $@
         $@
         $@@
0x2553  BOX DRAWINGS DOWN DOUBLE AND RIGHT SINGLE
 #### $@
 #### $@
 #####$@
 ##   $@
 #####$@
 #### $@
 #### $@
 #### $@@
0x2554  BOX DRAWINGS DOUBLE DOWN AND RIGHT
         $@
         $@
 ########$@
         $@
 ########$@
         $@
         $@
         $@@
0x2555  BOX DRAWINGS DOWN SINGLE AND LEFT DOUBLE
   #### $@
   #### $@
 #######$@
        $@
 #######$@
   #### $@
   #### $@
   #### $@@
0x2556  BOX DRAWINGS DOWN DOUBLE AND LEFT SINGLE
    ##   $@
    ##   $@
 ########$@
         $@
 ########$@
         $@
         $@
         $@@
0x2557  BOX DRAWINGS DOUBLE DOWN AND LEFT
   ## ## $@
   ## ## $@
   ## ## $@
   ## ## $@
 ########$@
         $@
         $@
         $@@
0x2558  BOX DRAWINGS UP SINGLE AND RIGHT DOUBLE
         $@
         $@
 ########$@
         $@
 ########$@
    ##   $@
    ##   $@
    ##   $@@
0x2559  BOX DRAWINGS UP DOUBLE AND RIGHT SINGLE
         $@
         $@
         $@
         $@
 ########$@
   ## ## $@
   ## ## $@
   ## ## $@@
0x255A  BOX DRAWINGS DOUBLE UP AND RIGHT
 ## ## $@
 ## ## $@
 ## ## $@
 ## ## $@
 ######$@
       $@
       $@
       $@@
0x255B  BOX DRAWINGS UP SINGLE AND LEFT DOUBLE
 ##   $@
 ##   $@
 #####$@
 ##   $@
 #####$@
      $@
      $@
      $@@
0x255C  BOX DRAWINGS UP DOUBLE AND LEFT SINGLE
      $@
      $@
 #####$@
 ##   $@
 #####$@
 ##   $@
 ##   $@
 ##   $@@
0x255D  BOX DRAWINGS DOUBLE UP AND LEFT
       $@
       $@
       $@
       $@
 ######$@
 ## ## $@
 ## ## $@
 ## ## $@@
0x255E  BOX DRAWINGS VERTICAL SINGLE AND RIGHT DOUBLE
   ## ## $@
   ## ## $@
   ## ## $@
   ## ## $@
 ########$@
   ## ## $@
   ## ## $@
   ## ## $@@
0x255F  BOX DRAWINGS VERTICAL DOUBLE AND RIGHT SINGLE
    ##   $@
    ##   $@
 ########$@
    ##   $@
 ########$@
    ##   $@
    ##   $@
    ##   $@@
0x2560  BOX DRAWINGS DOUBLE VERTICAL AND RIGHT
    ## $@
    ## $@
    ## $@
    ## $@
 ##### $@
       $@
       $@
       $@@
0x2561  BOX DRAWINGS VERTICAL SINGLE AND LEFT DOUBLE
      $@
      $@
      $@
      $@
 #####$@
 ##   $@
 ##   $@
 ##   $@@
0x2562  BOX DRAWINGS VERTICAL DOUBLE AND LEFT SINGLE
         $@
         $@
         $@
         $@
 ########$@
 ########$@
 ########$@
 ########$@@
0x2563  BOX DRAWINGS DOUBLE VERTICAL AND LEFT
 ####  $@
 ####  $@
 ####  $@
 ####  $@
 ####  $@
 ####  $@
 ####  $@
 ####  $@@
0x2564  BOX DRAWINGS DOWN SINGLE AND HORIZONTAL DOUBLE
 ####$@
 ####$@
 ####$@
 ####$@
 ####$@
 ####$@
 ####$@
 ####$@@
0x2565  BOX DRAWINGS DOWN DOUBLE AND HORIZONTAL SINGLE
 ########$@
 ########$@
 ########$@
 ########$@
         $@
         $@
         $@
         $@@
0x2566  BOX DRAWINGS DOUBLE DOWN AND HORIZONTAL
  ###  $@
 ## ## $@
 ## ## $@
  ###  $@
       $@
       $@
       $@
       $@@
0x2567  BOX DRAWINGS UP SINGLE AND HORIZONTAL DOUBLE
    $@
    $@
    $@
 ## $@
 ## $@
    $@
    $@
    $@@
0x2568  BOX DRAWINGS UP DOUBLE AND HORIZONTAL SINGLE
    $@
    $@
    $@
    $@
 ## $@
    $@
    $@
    $@@
0x2569  BOX DRAWINGS DOUBLE UP AND HORIZONTAL
     ####$@
     ##  $@
     ##  $@
     ##  $@
 ### ##  $@
  ## ##  $@
   ####  $@
    ###  $@@
0x256A  BOX DRAWINGS VERTICAL SINGLE AND HORIZONTAL DOUBLE
 ####  $@
 ## ## $@
 ## ## $@
 ## ## $@
 ## ## $@
       $@
       $@
       $@@
0x256B  BOX DRAWINGS VERTICAL DOUBLE AND HORIZONTAL SINGLE
 ###  $@
   ## $@
  ##  $@
 ##   $@
 #### $@
      $@
      $@
      $@@
0x256C  BOX DRAWINGS DOUBLE VERTICAL AND HORIZONTAL
      $@
      $@
 #### $@
 #### $@
 #### $@
 #### $@
      $@
      $@@
0x2580  UPPER HALF BLOCK
 ## $@
 ## $@
 ## $@
 ## $@
 ## $@
 ## $@
 ## $@
 ## $@@
0x2584  LOWER HALF BLOCK
    ## $@
    ## $@
    ## $@
    ## $@
 ##### $@
    ## $@
    ## $@
    ## $@@
0x2588  FULL BLOCK
    ## $@
    ## $@
 ##### $@
    ## $@
 ##### $@
    ## $@
    ## $@
    ## $@@
0x258C  LEFT HALF BLOCK
   ####$@
   ####$@
   ####$@
   ####$@
 ######$@
   ####$@
   ####$@
   ####$@@
0x2590  RIGHT HALF BLOCK
        $@
        $@
        $@
        $@
 #######$@
   ## ##$@
   ## ##$@
   ## ##$@@
0x2591  LIGHT SHADE
       $@
       $@
 ##### $@
    ## $@
 ##### $@
    ## $@
    ## $@
    ## $@@
0x2592  MEDIUM SHADE
   ####$@
   ####$@
 ######$@
     ##$@
 ######$@
   ####$@
   ####$@
   ####$@@
0x2593  DARK SHADE
 ####$@
 ####$@
 ####$@
 ####$@
 ####$@
 ####$@
 ####$@
 ####$@@
0x25A0  BLACK SQUARE
   ## ##$@
   ## ##$@
 #### ##$@
      ##$@
 #######$@
        $@
        $@
        $@@
0x30A2  A
 ##########$@
       ### $@
      #    $@
     #     $@
    #      $@
   #       $@
  #        $@
           $@@
0x30A4  I
       ##$@
     ##  $@
   ## #  $@
 ##   #  $@
      #  $@
      #  $@
      #  $@
         $@@
0x30A6  U
     #     $@
 ##########$@
 #        #$@
        ## $@
      ##   $@
    ##     $@
  ##       $@
           $@@
0x30A8  E
           $@
   ####### $@
      #    $@
      #    $@
      #    $@
      #    $@
 ##########$@
           $@@
0x30AA  O
        #  $@
 ##########$@
       ##  $@
     ## #  $@
   ##   #  $@
 ##    ##  $@
        #  $@
           $@@
0x30AB  KA
      #    $@
 ##########$@
     #    #$@
     #    #$@
    #     #$@
   #   # # $@
  #     #  $@
           $@@
0x30AD  KI
 # #    $@
  #   # $@
 # # #  $@
    #   $@
   # #  $@
  #   # $@
       #$@
        $@@
0x30AF  KU
    #      $@
   ########$@
  #       #$@
 #      ## $@
      ##   $@
    ##     $@
  ##       $@
           $@@
0x30B1  KE
    #      $@
   ########$@
  #    #   $@
 #    #    $@
     #     $@
    #      $@
   #       $@
           $@@
0x30B3  KO
           $@
 ##########$@
          #$@
          #$@
          #$@
          #$@
 ######### $@
           $@@
0x30B5  SA
   #    #  $@
 ##########$@
   #    #  $@
        #  $@
       #   $@
      #    $@
    #      $@
           $@@
0x30B7  SI (SHI)
   #       #$@
 #  #     # $@
  #      #  $@
       ##   $@
     ##     $@
   ##       $@
 ##         $@
            $@@
0x30B9  SU
 ########$@
        #$@
       # $@
     ##  $@
   ## #  $@
  ##   # $@
 #      #$@
         $@@
0x30BB  SE
   #       $@
   #       $@
 ##########$@
   #     # $@
   #       $@
   #       $@
    ###### $@
           $@@
0x30BD  SO
 #       #$@
 #       #$@
        # $@
       #  $@
     ##   $@
   ##     $@
 ##       $@
          $@@
0x30BF  TA
    #     $@
   #######$@
  #     # $@
 # #   #  $@
    ###   $@
   ##     $@
 ##       $@
          $@@
0x30C1  TI (CHI)
        ## $@
  ######   $@
      #    $@
 ##########$@
      #    $@
      #    $@
    ##     $@
           $@@
0x30C4  TU (TSU)
 # #     #$@
 # #     #$@
        # $@
       #  $@
     ##   $@
   ##     $@
 ##       $@
          $@@
0x30C6  TE
   ######  $@
           $@
 ##########$@
      #    $@
      #    $@
     #     $@
   ##      $@
           $@@
0x30C8  TO
 #   $@
 #   $@
 ##  $@
 # # $@
 #  #$@
 #   $@
 #   $@
     $@@
0x30CA  NA
      #    $@
 ##########$@
      #    $@
      #    $@
     #     $@
    #      $@
  ##       $@
           $@@
0x30CB  NI
           $@
           $@
   ######  $@
           $@
           $@
 ##########$@
           $@
           $@@
0x30CC  NU
 ##########$@
          #$@
    #    # $@
     # ##  $@
     ##    $@
   ##  #   $@
 ##     #  $@
           $@@
0x30CD  NE
      #    $@
 ##########$@
         # $@
      ###  $@
   ######  $@
 ##   #  ##$@
      #    $@
           $@@
0x30CE  NO
         #$@
         #$@
        # $@
       #  $@
     ##   $@
   ##     $@
 ##       $@
          $@@
0x30CF  HA
          $@
          $@
    #  #  $@
   #    # $@
  #      #$@
 #        $@
          $@
          $@@
0x30D2  HI
 #       $@
 #   ### $@
 ####    $@
 #       $@
 #       $@
 #       $@
  #######$@
         $@@
0x30D5  HU (FU)
 ########$@
        #$@
        #$@
       # $@
     ##  $@
   ##    $@
 ##      $@
         $@@
0x30D8  HE
           $@
           $@
   ##      $@
  #  ##    $@
 #     ##  $@
         ##$@
           $@
           $@@
0x30DB  HO
      #    $@
 ##########$@
      #    $@
   #  # #  $@
  #   #  # $@
 #   ##   #$@
      #    $@
           $@@
0x30DE  MA
           $@
 ##########$@
         # $@
        #  $@
     # #   $@
      #    $@
       #   $@
           $@@
0x30DF  MI
 ####  $@
     ##$@
 ###   $@
    ###$@
       $@
 ###   $@
    ###$@
       $@@
0x30E0  MU
      #    $@
     #     $@
    #      $@
   #       $@
  #     #  $@
 ######### $@
          #$@
           $@@
0x30E1  ME
         #$@
        # $@
   #   #  $@
    # #   $@
     #    $@
   ## #   $@
 ##    #  $@
          $@@
0x30E2  MO
   ######  $@
     #     $@
 ##########$@
     #     $@
     #     $@
     #     $@
      #### $@
           $@@
0x30E4  YA
 #     ##  $@
  #  ## #  $@
  ###      $@
 #  #      $@
     #     $@
      #    $@
       #   $@
           $@@
0x30E6  YU
           $@
   ######  $@
        #  $@
        #  $@
        #  $@
 ##########$@
           $@
           $@@
0x30E8  YO
           $@
   ######  $@
       #   $@
      #    $@
      #    $@
 ##########$@
           $@
           $@@
0x30E9  RA
   ######  $@
           $@
 ##########$@
 #        #$@
        ## $@
      ##   $@
    ##     $@
           $@@
0x30EA  RI
 #   #$@
 #   #$@
 #   #$@
 #   #$@
    # $@
   #  $@
 ##   $@
      $@@
0x30EB  RU
    # #    $@
    # #    $@
    # #    $@
    # #   #$@
   #  #  # $@
  #   # #  $@
 #    ##   $@
           $@@
0x30EC  RE
 #       $@
 #       $@
 #       $@
 #     ##$@
 #   ##  $@
 # ##    $@
 ##      $@
         $@@
0x30ED  RO
          $@
 #########$@
 #       #$@
 #       #$@
 #       #$@
 #########$@
          $@
          $@@
0x30EF  WA
 ##########$@
 #        #$@
         # $@
        #  $@
       #   $@
     ##    $@
   ##      $@
           $@@
0x30F0  WI
      #    $@
   ####### $@
    # #    $@
    # #    $@
 ##########$@
      #    $@
      #    $@
           $@@
0x30F1  WE
 #########$@
         #$@
         #$@
 ######## $@
        # $@
        # $@
 ######## $@
          $@@
0x30F2  WO
 ##########$@
          #$@
         # $@
 ########  $@
     ##    $@
   ##      $@
 ##        $@
           $@@
0x30F3  N
         #$@
 #       #$@
  #     # $@
       #  $@
     ##   $@
   ##     $@
 ##       $@
          $@@
-0x0004  KATAMAP
                                                    @
a-A i-B u-C e-D o-E ka-F ki-G ku-H ke-I ko-J        @
sa-K shi-L su-M se-N so-O ta-P chi-Q tsu-R te-S to-T@
na-U ni-V nu-W ne-X no-Y ha-Z hi-a fu-b he-c ho-d   @
ma-e mi-f mu-g me-h mo-i ya-j yu-k we-l yo-m        @
ra-n ri-o ru-p re-q ro-r wa-s wi-t wo-u             @
n-v                                                 @
                                                    @@
-0x0006  MOSCOWMAP
a-a, b-b, v-v, g-g, d-d, e-e, zh-j, z-z, i-i@
short i->, k-k, l-l, m-m, n-n, o-o, p-p, r-r@
s-s, t-t, u-u, f-f, kh-h, ts-q, ch-c, sh-w  @
shch-x, hard-\\, yeru-|, soft-/, reverse e-~ @
yu-\`, ya-y                                  @
Capitals use Latin capital letters, except: @
Reverse E-<, Yu-@                           @
No caps for short i, hard, yeru, soft.      @@
`});var Ii={};_t(Ii,{default:()=>W$});var W$,di=J_(()=>{W$=`flf2a$ 8 6 27 0 10 0 576
Block by Glenn Chappell 4/93 -- straight version of Lean
Includes ISO Latin-1
figlet release 2.1 -- 12 Aug 1994
Permission is hereby given to modify this font, as long as the
modifier's name is placed on a comment line.

Modified by Paul Burton <solution@earthlink.net> 12/96 to include new parameter
supported by FIGlet and FIGWin.  May also be slightly modified for better use
of new full-width/kern/smush alternatives, but default output is NOT changed.

$  $@
$  $@
$  $@
$  $@
$  $@
$  $@
$  $@
$  $@@
   $$@
 _| $@
 _| $@
 _| $@
   $$@
 _| $@
   $$@
     @@
 _|  _| $@
 _|  _| $@
       $$@
   $$    @
   $$    @
   $$    @
         @
         @@
         $$  @
   _|  _|   $@
 _|_|_|_|_| $@
   _|  _|   $@
 _|_|_|_|_| $@
   _|  _|   $@
         $$  @
             @@
     $$  @
   _|   $@
 _|_|_| $@
 _|_|   $@
   _|_| $@
 _|_|_| $@
   _|   $@
     $$  @@
           $$@
 _|_|    _| $@
 _|_|  _|   $@
     _|     $@
   _|  _|_| $@
 _|    _|_| $@
           $$@
             @@
     $$      @
   _|   $    @
 _|  _|     $@
   _|_|  _| $@
 _|    _|   $@
   _|_|  _| $@
           $$@
             @@
   _| $@
 _|   $@
   $$  @
 $$    @
 $$    @
 $$    @
       @
       @@
   _| $@
 _|   $@
 _| $  @
 _| $  @
 _| $  @
 _|   $@
   _| $@
     $$@@
 _|   $@
   _| $@
   _| $@
   _| $@
   _| $@
   _| $@
 _|   $@
   $$  @@
           $$@
 _|  _|  _| $@
   _|_|_|   $@
 _|_|_|_|_| $@
   _|_|_|   $@
 _|  _|  _| $@
           $$@
             @@
       $$    @
     _| $    @
     _|     $@
 _|_|_|_|_| $@
     _|     $@
     _| $    @
       $$    @
             @@
       @
       @
       @
       @
     $$@
   _| $@
 _|   $@
   $$  @@
             @
             @
           $$@
 _|_|_|_|_| $@
           $$@
             @
             @
             @@
     @
     @
     @
     @
   $$@
 _| $@
   $$@
     @@
           $$@
         _| $@
       _|   $@
     _|   $  @
   _|   $    @
 _|   $      @
   $$        @
             @@
     $$  @
   _|   $@
 _|  _| $@
 _|  _| $@
 _|  _| $@
   _|   $@
     $$  @
         @@
     $$@
   _| $@
 _|_| $@
   _| $@
   _| $@
   _| $@
     $$@
       @@
       $$  @
   _|_|   $@
 _|    _| $@
     _|   $@
   _|     $@
 _|_|_|_| $@
         $$@
           @@
       $$  @
 _|_|_|   $@
       _| $@
   _|_|   $@
       _| $@
 _|_|_|   $@
       $$  @
           @@
       $$  @
 _|  _| $  @
 _|  _|   $@
 _|_|_|_| $@
     _|   $@
     _| $  @
       $$  @
           @@
         $$@
 _|_|_|_| $@
 _|       $@
 _|_|_|   $@
       _| $@
 _|_|_|   $@
       $$  @
           @@
         $$@
   _|_|_| $@
 _|       $@
 _|_|_|   $@
 _|    _| $@
   _|_|   $@
       $$  @
           @@
           $$@
 _|_|_|_|_| $@
         _| $@
       _|   $@
     _|   $  @
   _|   $    @
     $$      @
             @@
       $$  @
   _|_|   $@
 _|    _| $@
   _|_|   $@
 _|    _| $@
   _|_|   $@
       $$  @
           @@
       $$  @
   _|_|   $@
 _|    _| $@
   _|_|_| $@
       _| $@
 _|_|_|   $@
       $$  @
           @@
     @
   $$@
 _| $@
   $$@
   $$@
 _| $@
   $$@
     @@
       @
     $$@
   _| $@
     $$@
     $$@
   _| $@
 _|   $@
   $$  @@
       $$@
     _| $@
   _|   $@
 _|   $  @
   _|   $@
     _| $@
       $$@
         @@
             @
           $$@
 _|_|_|_|_| $@
           $$@
 _|_|_|_|_| $@
           $$@
             @
             @@
   $$    @
 _|   $  @
   _|   $@
     _| $@
   _|   $@
 _|   $  @
   $$    @
         @@
     $$  @
 _|_|   $@
     _| $@
 _|_|   $@
     $$  @
 _| $    @
   $$    @
         @@
               $$  @
     _|_|_|_|_|   $@
   _|          _| $@
 _|    _|_|_|  _| $@
 _|  _|    _|  _| $@
 _|    _|_|_|_|   $@
   _|             $@
     _|_|_|_|_|_| $@@
       $$  @
   _|_|   $@
 _|    _| $@
 _|_|_|_| $@
 _|    _| $@
 _|    _| $@
         $$@
           @@
       $$  @
 _|_|_|   $@
 _|    _| $@
 _|_|_|   $@
 _|    _| $@
 _|_|_|   $@
       $$  @
           @@
         $$@
   _|_|_| $@
 _|       $@
 _|   $    @
 _|       $@
   _|_|_| $@
         $$@
           @@
       $$  @
 _|_|_|   $@
 _|    _| $@
 _|    _| $@
 _|    _| $@
 _|_|_|   $@
       $$  @
           @@
         $$@
 _|_|_|_| $@
 _|       $@
 _|_|_| $  @
 _|       $@
 _|_|_|_| $@
         $$@
           @@
         $$@
 _|_|_|_| $@
 _|       $@
 _|_|_| $  @
 _|     $  @
 _| $      @
   $$      @
           @@
         $$@
   _|_|_| $@
 _|       $@
 _|  _|_| $@
 _|    _| $@
   _|_|_| $@
         $$@
           @@
         $$@
 _|    _| $@
 _|    _| $@
 _|_|_|_| $@
 _|    _| $@
 _|    _| $@
         $$@
           @@
       $$@
 _|_|_| $@
   _|   $@
   _| $  @
   _|   $@
 _|_|_| $@
       $$@
         @@
         $$@
       _| $@
       _| $@
       _| $@
 _|    _| $@
   _|_|   $@
       $$  @
           @@
         $$@
 _|    _| $@
 _|  _|   $@
 _|_|   $  @
 _|  _|   $@
 _|    _| $@
         $$@
           @@
   $$      @
 _| $      @
 _| $      @
 _| $      @
 _|       $@
 _|_|_|_| $@
         $$@
           @@
           $$@
 _|      _| $@
 _|_|  _|_| $@
 _|  _|  _| $@
 _|      _| $@
 _|      _| $@
           $$@
             @@
           $$@
 _|      _| $@
 _|_|    _| $@
 _|  _|  _| $@
 _|    _|_| $@
 _|      _| $@
           $$@
             @@
       $$  @
   _|_|   $@
 _|    _| $@
 _|    _| $@
 _|    _| $@
   _|_|   $@
       $$  @
           @@
       $$  @
 _|_|_|   $@
 _|    _| $@
 _|_|_|   $@
 _|     $  @
 _| $      @
   $$      @
           @@
       $$    @
   _|_|   $  @
 _|    _| $  @
 _|  _|_| $  @
 _|    _|   $@
   _|_|  _| $@
           $$@
             @@
       $$  @
 _|_|_|   $@
 _|    _| $@
 _|_|_|   $@
 _|    _| $@
 _|    _| $@
         $$@
           @@
         $$@
   _|_|_| $@
 _|       $@
   _|_|   $@
       _| $@
 _|_|_|   $@
       $$  @
           @@
           $$@
 _|_|_|_|_| $@
     _|     $@
     _| $    @
     _| $    @
     _| $    @
       $$    @
             @@
         $$@
 _|    _| $@
 _|    _| $@
 _|    _| $@
 _|    _| $@
   _|_|   $@
       $$  @
           @@
           $$@
 _|      _| $@
 _|      _| $@
 _|      _| $@
   _|  _|   $@
     _|   $  @
       $$    @
             @@
               $$@
 _|          _| $@
 _|          _| $@
 _|    _|    _| $@
   _|  _|  _|   $@
     _|  _|   $  @
           $$    @
                 @@
           $$@
 _|      _| $@
   _|  _|   $@
     _|   $  @
   _|  _|   $@
 _|      _| $@
           $$@
             @@
           $$@
 _|      _| $@
   _|  _|   $@
     _|   $  @
     _| $    @
     _| $    @
       $$    @
             @@
           $$@
 _|_|_|_|_| $@
       _|   $@
     _|   $  @
   _|       $@
 _|_|_|_|_| $@
           $$@
             @@
 _|_| $@
 _|   $@
 _| $  @
 _| $  @
 _| $  @
 _|   $@
 _|_| $@
     $$@@
   $$        @
 _|   $      @
   _|   $    @
     _|   $  @
       _|   $@
         _| $@
           $$@
             @@
 _|_| $@
   _| $@
   _| $@
   _| $@
   _| $@
   _| $@
 _|_| $@
     $$@@
   _|   $@
 _|  _| $@
       $$@
   $$    @
   $$    @
   $$    @
         @
         @@
             @
             @
     $$      @
     $$      @
     $$      @
     $$      @
           $$@
 _|_|_|_|_| $@@
 _|   $@
   _| $@
     $$@
   $$  @
   $$  @
   $$  @
       @
       @@
           @
         $$@
   _|_|_| $@
 _|    _| $@
 _|    _| $@
   _|_|_| $@
         $$@
           @@
   $$      @
 _|     $  @
 _|_|_|   $@
 _|    _| $@
 _|    _| $@
 _|_|_|   $@
       $$  @
           @@
           @
         $$@
   _|_|_| $@
 _|       $@
 _|       $@
   _|_|_| $@
         $$@
           @@
         $$@
       _| $@
   _|_|_| $@
 _|    _| $@
 _|    _| $@
   _|_|_| $@
         $$@
           @@
           @
       $$  @
   _|_|   $@
 _|_|_|_| $@
 _|       $@
   _|_|_| $@
         $$@
           @@
         $$@
     _|_| $@
   _|     $@
 _|_|_|_| $@
   _|     $@
   _| $    @
     $$    @
           @@
           @
         $$@
   _|_|_| $@
 _|    _| $@
 _|    _| $@
   _|_|_| $@
       _| $@
   _|_|   $@@
   $$      @
 _|     $  @
 _|_|_|   $@
 _|    _| $@
 _|    _| $@
 _|    _| $@
         $$@
           @@
   $$@
 _| $@
   $$@
 _| $@
 _| $@
 _| $@
   $$@
     @@
     $$@
   _| $@
     $$@
   _| $@
   _| $@
   _| $@
   _| $@
 _|   $@@
   $$      @
 _|     $  @
 _|  _| $  @
 _|_|   $  @
 _|  _|   $@
 _|    _| $@
         $$@
           @@
   $$@
 _| $@
 _| $@
 _| $@
 _| $@
 _| $@
   $$@
     @@
                 @
             $$  @
 _|_|_|  _|_|   $@
 _|    _|    _| $@
 _|    _|    _| $@
 _|    _|    _| $@
               $$@
                 @@
           @
       $$  @
 _|_|_|   $@
 _|    _| $@
 _|    _| $@
 _|    _| $@
         $$@
           @@
           @
       $$  @
   _|_|   $@
 _|    _| $@
 _|    _| $@
   _|_|   $@
       $$  @
           @@
           @
       $$  @
 _|_|_|   $@
 _|    _| $@
 _|    _| $@
 _|_|_|   $@
 _|     $  @
 _| $      @@
           @
         $$@
   _|_|_| $@
 _|    _| $@
 _|    _| $@
   _|_|_| $@
       _| $@
       _| $@@
           @
         $$@
 _|  _|_| $@
 _|_|     $@
 _|   $    @
 _| $      @
   $$      @
           @@
           @
         $$@
   _|_|_| $@
 _|_|     $@
     _|_| $@
 _|_|_|   $@
       $$  @
           @@
     $$    @
   _|     $@
 _|_|_|_|  @
   _|     $@
   _|     $@
     _|_| $@
         $$@
           @@
           @
         $$@
 _|    _| $@
 _|    _| $@
 _|    _| $@
   _|_|_| $@
         $$@
           @@
             @
           $$@
 _|      _| $@
 _|      _| $@
   _|  _|   $@
     _|   $  @
       $$    @
             @@
                     @
                   $$@
 _|      _|      _| $@
 _|      _|      _| $@
   _|  _|  _|  _|   $@
     _|      _|   $  @
               $$    @
                     @@
           @
         $$@
 _|    _| $@
   _|_|   $@
 _|    _| $@
 _|    _| $@
         $$@
           @@
           @
         $$@
 _|    _| $@
 _|    _| $@
 _|    _| $@
   _|_|_| $@
       _| $@
   _|_|   $@@
           @
         $$@
 _|_|_|_| $@
     _|   $@
   _|     $@
 _|_|_|_| $@
         $$@
           @@
     _| $@
   _|   $@
   _|   $@
 _|   $  @
   _|   $@
   _|   $@
     _| $@
       $$@@
 _| $@
 _| $@
 _| $@
 _| $@
 _| $@
 _| $@
 _| $@
 _| $@@
 _|   $  @
   _|   $@
   _|   $@
     _| $@
   _|   $@
   _|   $@
 _|   $  @
   $$    @@
   _|  _| $@
 _|  _|   $@
       $$  @
     $$    @
     $$    @
     $$    @
           @
           @@
 _|    _| $@
         $$@
   _|_|   $@
 _|    _| $@
 _|_|_|_| $@
 _|    _| $@
         $$@
           @@
 _|    _| $@
         $$@
   _|_|   $@
 _|    _| $@
 _|    _| $@
   _|_|   $@
       $$  @
           @@
 _|    _| $@
         $$@
 _|    _| $@
 _|    _| $@
 _|    _| $@
   _|_|   $@
       $$  @
           @@
 _|    _| $@
         $$@
   _|_|_| $@
 _|    _| $@
 _|    _| $@
   _|_|_| $@
         $$@
           @@
 _|    _| $@
         $$@
   _|_|   $@
 _|    _| $@
 _|    _| $@
   _|_|   $@
       $$  @
           @@
 _|    _| $@
         $$@
 _|    _| $@
 _|    _| $@
 _|    _| $@
   _|_|_| $@
         $$@
           @@
       $$  @
   _|_|   $@
 _|    _| $@
 _|  _|   $@
 _|    _| $@
 _|  _|   $@
 _|     $  @
   $$      @@
160  NO-BREAK SPACE
 $  $@
 $  $@
 $  $@
 $  $@
 $  $@
 $  $@
 $  $@
 $  $@@
161  INVERTED EXCLAMATION MARK
   $$@
 _| $@
   $$@
 _| $@
 _| $@
 _| $@
   $$@
     @@
162  CENT SIGN
       $$  @
     _|   $@
   _|_|_| $@
 _|  _|   $@
 _|  _|   $@
   _|_|_| $@
     _|   $@
       $$  @@
163  POUND SIGN
         $$    @
     _|_|   $  @
   _|    _| $  @
 _|_|_|     $  @
   _|         $@
 _|_|_|    _| $@
 _|_|  _|_|   $@
               @@
164  CURRENCY SIGN
             $$@
 _|        _| $@
   _|_|_|_|   $@
   _|    _| $  @
   _|    _| $  @
   _|_|_|_|   $@
 _|        _| $@
             $$@@
165  YEN SIGN
           $$@
 _|      _| $@
   _|  _|   $@
 _|_|_|_|_| $@
     _|     $@
 _|_|_|_|_| $@
     _|     $@
       $$    @@
166  BROKEN BAR
 _| $@
 _| $@
 _| $@
   $$@
   $$@
 _| $@
 _| $@
 _| $@@
167  SECTION SIGN
   _|_| $@
 _|     $@
   _|   $@
 _|  _| $@
   _|   $@
     _| $@
 _|_|   $@
     $$  @@
168  DIAERESIS
 _|    _| $@
         $$@
 $      $  @
 $      $  @
 $      $  @
 $      $  @
           @
           @@
169  COPYRIGHT SIGN
     _|_|_|_|   $  @
   _|        _|   $@
 _|    _|_|_|  _| $@
 _|  _|        _| $@
 _|  _|        _| $@
 _|    _|_|_|  _| $@
   _|        _|   $@
     _|_|_|_|   $  @@
170  FEMININE ORDINAL INDICATOR
         $$@
   _|_|_| $@
 _|    _| $@
   _|_|_| $@
         $$@
 _|_|_|_| $@
           @
           @@
171  LEFT-POINTING DOUBLE ANGLE QUOTATION MARK
           $$@
     _|  _| $@
   _|  _|   $@
 _|  _|   $  @
   _|  _|   $@
     _|  _| $@
           $$@
             @@
172  NOT SIGN
             @
             @
           $$@
 _|_|_|_|_| $@
         _| $@
           $$@
             @
             @@
173  SOFT HYPHEN
           @
           @
         $$@
 _|_|_|_| $@
         $$@
     $$    @
           @
           @@
174  REGISTERED SIGN
     _|_|_|_|   $  @
   _|        _|   $@
 _|  _|_|_|    _| $@
 _|  _|    _|  _| $@
 _|  _|_|_|    _| $@
 _|  _|    _|  _| $@
   _|        _|   $@
     _|_|_|_|   $  @@
175  MACRON
 _|_|_|_|_| $@
           $$@
     $$      @
     $$      @
     $$      @
     $$      @
             @
             @@
176  DEGREE SIGN
   _|   $@
 _|  _| $@
   _|   $@
     $$  @
   $$    @
   $$    @
         @
         @@
177  PLUS-MINUS SIGN
       $$    @
     _| $    @
     _|     $@
 _|_|_|_|_| $@
     _|     $@
 _|_|_|_|_| $@
           $$@
             @@
178  SUPERSCRIPT TWO
     $$  @
 _|_|   $@
     _| $@
   _|   $@
 _|_|_| $@
       $$@
         @
         @@
179  SUPERSCRIPT THREE
       $$@
 _|_|_| $@
   _|   $@
     _| $@
 _|_|   $@
     $$  @
         @
         @@
180  ACUTE ACCENT
   _| $@
 _|   $@
   $$  @
 $$    @
 $$    @
 $$    @
       @
       @@
181  MICRO SIGN
           @
         $$@
 _|    _| $@
 _|    _| $@
 _|    _| $@
 _|_|_|_| $@
 _|       $@
 _| $      @@
182  PILCROW SIGN
           $$@
   _|_|_|_| $@
 _|_|_|  _| $@
   _|_|  _| $@
     _|  _| $@
     _|  _| $@
           $$@
             @@
183  MIDDLE DOT
     @
     @
   $$@
 _| $@
   $$@
 $$  @
     @
     @@
184  CEDILLA
       @
       @
       @
       @
       @
     $$@
   _| $@
 _|_| $@@
185  SUPERSCRIPT ONE
     $$@
   _| $@
 _|_| $@
   _| $@
   _| $@
     $$@
       @
       @@
186  MASCULINE ORDINAL INDICATOR
       $$  @
   _|_|   $@
 _|    _| $@
   _|_|   $@
         $$@
 _|_|_|_| $@
           @
           @@
187  RIGHT-POINTING DOUBLE ANGLE QUOTATION MARK
       $$    @
 _|  _|   $  @
   _|  _|   $@
     _|  _| $@
   _|  _|   $@
 _|  _|   $  @
       $$    @
             @@
188  VULGAR FRACTION ONE QUARTER
               $$        @
   _|        _|       $  @
 _|_|      _|  _|  _| $  @
   _|    _|    _|  _|   $@
   _|  _|      _|_|_|_| $@
     _|            _|   $@
                     $$  @
                         @@
189  VULGAR FRACTION ONE HALF
               $$      @
   _|        _|     $  @
 _|_|      _|  _|_|   $@
   _|    _|        _| $@
   _|  _|        _|   $@
     _|        _|_|_| $@
                     $$@
                       @@
190  VULGAR FRACTION THREE QUARTERS
               $$        @
 _|_|_|      _|       $  @
   _|      _|  _|  _| $  @
     _|  _|    _|  _|   $@
 _|_|  _|      _|_|_|_| $@
     _|            _|   $@
                     $$  @
                         @@
191  INVERTED QUESTION MARK
       $$@
     _| $@
       $$@
   _|_| $@
 _|     $@
   _|_| $@
       $$@
         @@
192  LATIN CAPITAL LETTER A WITH GRAVE
   _|   $  @
     _| $  @
   _|_|   $@
 _|    _| $@
 _|_|_|_| $@
 _|    _| $@
         $$@
           @@
193  LATIN CAPITAL LETTER A WITH ACUTE
     _| $  @
   _|   $  @
   _|_|   $@
 _|    _| $@
 _|_|_|_| $@
 _|    _| $@
         $$@
           @@
194  LATIN CAPITAL LETTER A WITH CIRCUMFLEX
   _|_|   $@
 _|    _| $@
         $$@
   _|_|   $@
 _|_|_|_| $@
 _|    _| $@
         $$@
           @@
195  LATIN CAPITAL LETTER A WITH TILDE
   _|  _| $@
 _|  _|   $@
       $$  @
   _|_|   $@
 _|_|_|_| $@
 _|    _| $@
         $$@
           @@
196  LATIN CAPITAL LETTER A WITH DIAERESIS
 _|    _| $@
         $$@
   _|_|   $@
 _|    _| $@
 _|_|_|_| $@
 _|    _| $@
         $$@
           @@
197  LATIN CAPITAL LETTER A WITH RING ABOVE
   _|_|   $@
 _|    _| $@
   _|_|   $@
 _|    _| $@
 _|_|_|_| $@
 _|    _| $@
         $$@
           @@
198  LATIN CAPITAL LETTER AE
               $$@
   _|_|_|_|_|_| $@
 _|    _|       $@
 _|_|_|_|_|_| $  @
 _|    _|       $@
 _|    _|_|_|_| $@
               $$@
                 @@
199  LATIN CAPITAL LETTER C WITH CEDILLA
         $$@
   _|_|_| $@
 _|       $@
 _|   $    @
 _|       $@
   _|_|_| $@
     _|   $@
   _|_| $  @@
200  LATIN CAPITAL LETTER E WITH GRAVE
   _|   $  @
     _|   $@
 _|_|_|_| $@
 _|_|_| $  @
 _|       $@
 _|_|_|_| $@
         $$@
           @@
201  LATIN CAPITAL LETTER E WITH ACUTE
     _| $  @
   _|     $@
 _|_|_|_| $@
 _|_|_| $  @
 _|       $@
 _|_|_|_| $@
         $$@
           @@
202  LATIN CAPITAL LETTER E WITH CIRCUMFLEX
   _|_|   $@
 _|    _| $@
 _|_|_|_| $@
 _|_|_| $  @
 _|       $@
 _|_|_|_| $@
         $$@
           @@
203  LATIN CAPITAL LETTER E WITH DIAERESIS
 _|    _| $@
         $$@
 _|_|_|_| $@
 _|_|_| $  @
 _|       $@
 _|_|_|_| $@
         $$@
           @@
204  LATIN CAPITAL LETTER I WITH GRAVE
 _|   $  @
   _|   $@
 _|_|_| $@
   _|   $@
   _|   $@
 _|_|_| $@
       $$@
         @@
205  LATIN CAPITAL LETTER I WITH ACUTE
     _| $@
   _|   $@
 _|_|_| $@
   _|   $@
   _|   $@
 _|_|_| $@
       $$@
         @@
206  LATIN CAPITAL LETTER I WITH CIRCUMFLEX
   _|   $@
 _|  _| $@
 _|_|_| $@
   _|   $@
   _|   $@
 _|_|_| $@
       $$@
         @@
207  LATIN CAPITAL LETTER I WITH DIAERESIS
 _|  _| $@
       $$@
 _|_|_| $@
   _|   $@
   _|   $@
 _|_|_| $@
       $$@
         @@
208  LATIN CAPITAL LETTER ETH
         $$  @
   _|_|_|   $@
   _|    _| $@
 _|_|_|  _| $@
   _|    _| $@
   _|_|_|   $@
         $$  @
             @@
209  LATIN CAPITAL LETTER N WITH TILDE
   _|  _| $@
 _|  _|   $@
 _|    _| $@
 _|_|  _| $@
 _|  _|_| $@
 _|    _| $@
         $$@
           @@
210  LATIN CAPITAL LETTER O WITH GRAVE
   _|   $  @
     _| $  @
   _|_|   $@
 _|    _| $@
 _|    _| $@
   _|_|   $@
       $$  @
           @@
211  LATIN CAPITAL LETTER O WITH ACUTE
     _| $  @
   _|   $  @
   _|_|   $@
 _|    _| $@
 _|    _| $@
   _|_|   $@
       $$  @
           @@
212  LATIN CAPITAL LETTER O WITH CIRCUMFLEX
   _|_|   $@
 _|    _| $@
   _|_|   $@
 _|    _| $@
 _|    _| $@
   _|_|   $@
       $$  @
           @@
213  LATIN CAPITAL LETTER O WITH TILDE
   _|  _| $@
 _|  _|   $@
   _|_|   $@
 _|    _| $@
 _|    _| $@
   _|_|   $@
       $$  @
           @@
214  LATIN CAPITAL LETTER O WITH DIAERESIS
 _|    _| $@
         $$@
   _|_|   $@
 _|    _| $@
 _|    _| $@
   _|_|   $@
       $$  @
           @@
215  MULTIPLICATION SIGN
         @
       $$@
 _|  _| $@
   _|   $@
 _|  _| $@
       $$@
         @
         @@
216  LATIN CAPITAL LETTER O WITH STROKE
           $$@
   _|_|_|_| $@
 _|    _|_| $@
 _|  _|  _| $@
 _|_|    _| $@
 _|_|_|_|   $@
         $$  @
             @@
217  LATIN CAPITAL LETTER U WITH GRAVE
   _|   $  @
     _| $  @
         $$@
 _|    _| $@
 _|    _| $@
   _|_|   $@
       $$  @
           @@
218  LATIN CAPITAL LETTER U WITH ACUTE
     _| $  @
   _|   $  @
         $$@
 _|    _| $@
 _|    _| $@
   _|_|   $@
       $$  @
           @@
219  LATIN CAPITAL LETTER U WITH CIRCUMFLEX
   _|_|   $@
 _|    _| $@
         $$@
 _|    _| $@
 _|    _| $@
   _|_|   $@
       $$  @
           @@
220  LATIN CAPITAL LETTER U WITH DIAERESIS
 _|    _| $@
         $$@
 _|    _| $@
 _|    _| $@
 _|    _| $@
   _|_|   $@
       $$  @
           @@
221  LATIN CAPITAL LETTER Y WITH ACUTE
       _| $  @
     _|     $@
 _|      _| $@
   _|  _|   $@
     _|   $  @
     _| $    @
       $$    @
             @@
222  LATIN CAPITAL LETTER THORN
   $$      @
 _|     $  @
 _|_|_|   $@
 _|    _| $@
 _|_|_|   $@
 _|     $  @
   $$      @
           @@
223  LATIN SMALL LETTER SHARP S
       $$  @
   _|_|   $@
 _|    _| $@
 _|  _|   $@
 _|    _| $@
 _|  _|   $@
 _|     $  @
   $$      @@
224  LATIN SMALL LETTER A WITH GRAVE
   _|   $  @
     _| $  @
         $$@
   _|_|_| $@
 _|    _| $@
   _|_|_| $@
         $$@
           @@
225  LATIN SMALL LETTER A WITH ACUTE
       _| $@
     _|   $@
         $$@
   _|_|_| $@
 _|    _| $@
   _|_|_| $@
         $$@
           @@
226  LATIN SMALL LETTER A WITH CIRCUMFLEX
     _|   $@
   _|  _| $@
         $$@
   _|_|_| $@
 _|    _| $@
   _|_|_| $@
         $$@
           @@
227  LATIN SMALL LETTER A WITH TILDE
   _|  _| $@
 _|  _|   $@
         $$@
   _|_|_| $@
 _|    _| $@
   _|_|_| $@
         $$@
           @@
228  LATIN SMALL LETTER A WITH DIAERESIS
 _|    _| $@
         $$@
   _|_|_| $@
 _|    _| $@
 _|    _| $@
   _|_|_| $@
         $$@
           @@
229  LATIN SMALL LETTER A WITH RING ABOVE
     _|   $@
   _|  _| $@
     _|   $@
   _|_|_| $@
 _|    _| $@
   _|_|_| $@
         $$@
           @@
230  LATIN SMALL LETTER AE
                   @
               $$  @
   _|_|_|  _|_|   $@
 _|    _|_|_|_|_| $@
 _|    _|_|       $@
   _|_|_|  _|_|_| $@
                 $$@
                   @@
231  LATIN SMALL LETTER C WITH CEDILLA
           @
         $$@
   _|_|_| $@
 _|       $@
 _|       $@
   _|_|_| $@
     _|   $@
   _|_| $  @@
232  LATIN SMALL LETTER E WITH GRAVE
   _|     $@
     _| $  @
   _|_|   $@
 _|_|_|_| $@
 _|       $@
   _|_|_| $@
         $$@
           @@
233  LATIN SMALL LETTER E WITH ACUTE
       _| $@
     _|   $@
   _|_|   $@
 _|_|_|_| $@
 _|       $@
   _|_|_| $@
         $$@
           @@
234  LATIN SMALL LETTER E WITH CIRCUMFLEX
   _|_|   $@
 _|    _| $@
   _|_|   $@
 _|_|_|_| $@
 _|       $@
   _|_|_| $@
         $$@
           @@
235  LATIN SMALL LETTER E WITH DIAERESIS
 _|    _| $@
         $$@
   _|_|   $@
 _|_|_|_| $@
 _|       $@
   _|_|_| $@
         $$@
           @@
236  LATIN SMALL LETTER I WITH GRAVE
 _|   $@
   _| $@
     $$@
   _| $@
   _| $@
   _| $@
     $$@
       @@
237  LATIN SMALL LETTER I WITH ACUTE
   _| $@
 _|   $@
   $$  @
 _| $  @
 _| $  @
 _| $  @
   $$  @
       @@
238  LATIN SMALL LETTER I WITH CIRCUMFLEX
   _|   $@
 _|  _| $@
       $$@
   _| $  @
   _| $  @
   _| $  @
     $$  @
         @@
239  LATIN SMALL LETTER I WITH DIAERESIS
 _|  _| $@
       $$@
   _| $  @
   _| $  @
   _| $  @
   _| $  @
     $$  @
         @@
240  LATIN SMALL LETTER ETH
 _|  _| $  @
   _|   $  @
 _|  _|   $@
   _|_|_| $@
 _|    _| $@
   _|_|   $@
       $$  @
           @@
241  LATIN SMALL LETTER N WITH TILDE
   _|  _| $@
 _|  _|   $@
       $$  @
 _|_|_|   $@
 _|    _| $@
 _|    _| $@
         $$@
           @@
242  LATIN SMALL LETTER O WITH GRAVE
   _|   $  @
     _| $  @
       $$  @
   _|_|   $@
 _|    _| $@
   _|_|   $@
       $$  @
           @@
243  LATIN SMALL LETTER O WITH ACUTE
     _| $  @
   _|   $  @
       $$  @
   _|_|   $@
 _|    _| $@
   _|_|   $@
       $$  @
           @@
244  LATIN SMALL LETTER O WITH CIRCUMFLEX
   _|_|   $@
 _|    _| $@
         $$@
   _|_|   $@
 _|    _| $@
   _|_|   $@
       $$  @
           @@
245  LATIN SMALL LETTER O WITH TILDE
   _|_|_| $@
 _|  _|   $@
       $$  @
   _|_|   $@
 _|    _| $@
   _|_|   $@
       $$  @
           @@
246  LATIN SMALL LETTER O WITH DIAERESIS
 _|    _| $@
         $$@
   _|_|   $@
 _|    _| $@
 _|    _| $@
   _|_|   $@
       $$  @
           @@
247  DIVISION SIGN
       $$    @
     _| $    @
           $$@
 _|_|_|_|_| $@
           $$@
     _| $    @
       $$    @
             @@
248  LATIN SMALL LETTER O WITH STROKE
           @
         $$@
   _|_|_| $@
 _|  _|_| $@
 _|_|  _| $@
 _|_|_|   $@
       $$  @
           @@
249  LATIN SMALL LETTER U WITH GRAVE
 _|   $    @
   _| $    @
         $$@
 _|    _| $@
 _|    _| $@
   _|_|_| $@
         $$@
           @@
250  LATIN SMALL LETTER U WITH ACUTE
       _| $@
     _|   $@
         $$@
 _|    _| $@
 _|    _| $@
   _|_|_| $@
         $$@
           @@
251  LATIN SMALL LETTER U WITH CIRCUMFLEX
   _|_|   $@
 _|    _| $@
         $$@
 _|    _| $@
 _|    _| $@
   _|_|_| $@
         $$@
           @@
252  LATIN SMALL LETTER U WITH DIAERESIS
 _|    _| $@
         $$@
 _|    _| $@
 _|    _| $@
 _|    _| $@
   _|_|_| $@
         $$@
           @@
253  LATIN SMALL LETTER Y WITH ACUTE
     _| $  @
   _|   $  @
         $$@
 _|    _| $@
 _|    _| $@
   _|_|_| $@
       _| $@
   _|_|   $@@
254  LATIN SMALL LETTER THORN
   $$      @
 _|     $  @
 _|_|_|   $@
 _|    _| $@
 _|    _| $@
 _|_|_|   $@
 _|     $  @
 _| $      @@
255  LATIN SMALL LETTER Y WITH DIAERESIS
 _|    _| $@
         $$@
 _|    _| $@
 _|    _| $@
 _|    _| $@
   _|_|_| $@
       _| $@
   _|_|   $@@
`});var ui={};_t(ui,{default:()=>U$});var U$,fi=J_(()=>{U$=`flf2a\x7F 4 3 8 15 11 0 10127 242
Bubble by Glenn Chappell 4/93
Includes characters 128-255
Enhanced for Latin-2,3,4 by John Cowan <cowan@ccil.org>
Latin character sets supported only if your screen font does
figlet release 2.2 -- November 1996
Permission is hereby given to modify this font, as long as the
modifier's name is placed on a comment line.

Modified by Paul Burton <solution@earthlink.net> 12/96 to include new parameter
supported by FIGlet and FIGWin.  May also be slightly modified for better use
of new full-width/kern/smush alternatives, but default output is NOT changed.
 \x7F@
 \x7F@
 \x7F@
 \x7F@@
   _  @
  / \\ @
 ( ! )@
  \\_/ @@
   _  @
  / \\ @
 ( " )@
  \\_/ @@
   _  @
  / \\ @
 ( # )@
  \\_/ @@
   _  @
  / \\ @
 ( $ )@
  \\_/ @@
   _  @
  / \\ @
 ( % )@
  \\_/ @@
   _  @
  / \\ @
 ( & )@
  \\_/ @@
   _  @
  / \\ @
 ( ' )@
  \\_/ @@
   _  @
  / \\ @
 ( ( )@
  \\_/ @@
   _  @
  / \\ @
 ( ) )@
  \\_/ @@
   _  @
  / \\ @
 ( * )@
  \\_/ @@
   _  @
  / \\ @
 ( + )@
  \\_/ @@
   _  @
  / \\ @
 ( , )@
  \\_/ @@
   _  @
  / \\ @
 ( - )@
  \\_/ @@
   _  @
  / \\ @
 ( . )@
  \\_/ @@
   _  @
  / \\ @
 ( / )@
  \\_/ @@
   _  @
  / \\ @
 ( 0 )@
  \\_/ @@
   _  @
  / \\ @
 ( 1 )@
  \\_/ @@
   _  @
  / \\ @
 ( 2 )@
  \\_/ @@
   _  @
  / \\ @
 ( 3 )@
  \\_/ @@
   _  @
  / \\ @
 ( 4 )@
  \\_/ @@
   _  @
  / \\ @
 ( 5 )@
  \\_/ @@
   _  @
  / \\ @
 ( 6 )@
  \\_/ @@
   _  @
  / \\ @
 ( 7 )@
  \\_/ @@
   _  @
  / \\ @
 ( 8 )@
  \\_/ @@
   _  @
  / \\ @
 ( 9 )@
  \\_/ @@
   _  @
  / \\ @
 ( : )@
  \\_/ @@
   _  @
  / \\ @
 ( ; )@
  \\_/ @@
   _  @
  / \\ @
 ( < )@
  \\_/ @@
   _  @
  / \\ @
 ( = )@
  \\_/ @@
   _  @
  / \\ @
 ( > )@
  \\_/ @@
   _  @
  / \\ @
 ( ? )@
  \\_/ @@
   _  @
  / \\ @
 ( @ )@
  \\_/ @@
   _  @
  / \\ @
 ( A )@
  \\_/ @@
   _  @
  / \\ @
 ( B )@
  \\_/ @@
   _  @
  / \\ @
 ( C )@
  \\_/ @@
   _  @
  / \\ @
 ( D )@
  \\_/ @@
   _  @
  / \\ @
 ( E )@
  \\_/ @@
   _  @
  / \\ @
 ( F )@
  \\_/ @@
   _  @
  / \\ @
 ( G )@
  \\_/ @@
   _  @
  / \\ @
 ( H )@
  \\_/ @@
   _  @
  / \\ @
 ( I )@
  \\_/ @@
   _  @
  / \\ @
 ( J )@
  \\_/ @@
   _  @
  / \\ @
 ( K )@
  \\_/ @@
   _  @
  / \\ @
 ( L )@
  \\_/ @@
   _  @
  / \\ @
 ( M )@
  \\_/ @@
   _  @
  / \\ @
 ( N )@
  \\_/ @@
   _  @
  / \\ @
 ( O )@
  \\_/ @@
   _  @
  / \\ @
 ( P )@
  \\_/ @@
   _  @
  / \\ @
 ( Q )@
  \\_/ @@
   _  @
  / \\ @
 ( R )@
  \\_/ @@
   _  @
  / \\ @
 ( S )@
  \\_/ @@
   _  @
  / \\ @
 ( T )@
  \\_/ @@
   _  @
  / \\ @
 ( U )@
  \\_/ @@
   _  @
  / \\ @
 ( V )@
  \\_/ @@
   _  @
  / \\ @
 ( W )@
  \\_/ @@
   _  @
  / \\ @
 ( X )@
  \\_/ @@
   _  @
  / \\ @
 ( Y )@
  \\_/ @@
   _  @
  / \\ @
 ( Z )@
  \\_/ @@
   _  @
  / \\ @
 ( [ )@
  \\_/ @@
   _  @
  / \\ @
 ( \\ )@
  \\_/ @@
   _  @
  / \\ @
 ( ] )@
  \\_/ @@
   _  @
  / \\ @
 ( ^ )@
  \\_/ @@
   _  @
  / \\ @
 ( _ )@
  \\_/ @@
   _  @
  / \\ @
 ( \` )@
  \\_/ @@
   _  @
  / \\ @
 ( a )@
  \\_/ @@
   _  @
  / \\ @
 ( b )@
  \\_/ @@
   _  @
  / \\ @
 ( c )@
  \\_/ @@
   _  @
  / \\ @
 ( d )@
  \\_/ @@
   _  @
  / \\ @
 ( e )@
  \\_/ @@
   _  @
  / \\ @
 ( f )@
  \\_/ @@
   _  @
  / \\ @
 ( g )@
  \\_/ @@
   _  @
  / \\ @
 ( h )@
  \\_/ @@
   _  @
  / \\ @
 ( i )@
  \\_/ @@
   _  @
  / \\ @
 ( j )@
  \\_/ @@
   _  @
  / \\ @
 ( k )@
  \\_/ @@
   _  @
  / \\ @
 ( l )@
  \\_/ @@
   _  @
  / \\ @
 ( m )@
  \\_/ @@
   _  @
  / \\ @
 ( n )@
  \\_/ @@
   _  @
  / \\ @
 ( o )@
  \\_/ @@
   _  @
  / \\ @
 ( p )@
  \\_/ @@
   _  @
  / \\ @
 ( q )@
  \\_/ @@
   _  @
  / \\ @
 ( r )@
  \\_/ @@
   _  @
  / \\ @
 ( s )@
  \\_/ @@
   _  @
  / \\ @
 ( t )@
  \\_/ @@
   _  @
  / \\ @
 ( u )@
  \\_/ @@
   _  @
  / \\ @
 ( v )@
  \\_/ @@
   _  @
  / \\ @
 ( w )@
  \\_/ @@
   _  @
  / \\ @
 ( x )@
  \\_/ @@
   _  @
  / \\ @
 ( y )@
  \\_/ @@
   _  @
  / \\ @
 ( z )@
  \\_/ @@
   _  @
  / \\ @
 ( { )@
  \\_/ @@
   _  @
  / \\ @
 ( | )@
  \\_/ @@
   _  @
  / \\ @
 ( } )@
  \\_/ @@
   _  @
  / \\ @
 ( ~ )@
  \\_/ @@
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
128
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
129
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
130
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
131
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
132
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
133
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
134
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
135
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
136
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
137
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
138
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
139
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
140
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
141
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
142
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
143
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
144
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
145
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
146
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
147
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
148
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
149
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
150
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
151
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
152
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
153
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
154
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
155
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
156
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
157
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
158
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
159
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
160  NO-BREAK SPACE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
161  INVERTED EXCLAMATION MARK
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
162  CENT SIGN
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
163  POUND SIGN
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
164  CURRENCY SIGN
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
165  YEN SIGN
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
166  BROKEN BAR
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
167  SECTION SIGN
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
168  DIAERESIS
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
169  COPYRIGHT SIGN
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
170  FEMININE ORDINAL INDICATOR
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
171  LEFT-POINTING DOUBLE ANGLE QUOTATION MARK
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
172  NOT SIGN
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
173  SOFT HYPHEN
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
174  REGISTERED SIGN
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
175  MACRON
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
176  DEGREE SIGN
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
177  PLUS-MINUS SIGN
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
178  SUPERSCRIPT TWO
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
179  SUPERSCRIPT THREE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
180  ACUTE ACCENT
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
181  MICRO SIGN
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
182  PILCROW SIGN
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
183  MIDDLE DOT
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
184  CEDILLA
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
185  SUPERSCRIPT ONE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
186  MASCULINE ORDINAL INDICATOR
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
187  RIGHT-POINTING DOUBLE ANGLE QUOTATION MARK
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
188  VULGAR FRACTION ONE QUARTER
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
189  VULGAR FRACTION ONE HALF
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
190  VULGAR FRACTION THREE QUARTERS
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
191  INVERTED QUESTION MARK
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
192  LATIN CAPITAL LETTER A WITH GRAVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
193  LATIN CAPITAL LETTER A WITH ACUTE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
194  LATIN CAPITAL LETTER A WITH CIRCUMFLEX
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
195  LATIN CAPITAL LETTER A WITH TILDE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
196  LATIN CAPITAL LETTER A WITH DIAERESIS
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
197  LATIN CAPITAL LETTER A WITH RING ABOVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
198  LATIN CAPITAL LETTER AE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
199  LATIN CAPITAL LETTER C WITH CEDILLA
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
200  LATIN CAPITAL LETTER E WITH GRAVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
201  LATIN CAPITAL LETTER E WITH ACUTE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
202  LATIN CAPITAL LETTER E WITH CIRCUMFLEX
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
203  LATIN CAPITAL LETTER E WITH DIAERESIS
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
204  LATIN CAPITAL LETTER I WITH GRAVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
205  LATIN CAPITAL LETTER I WITH ACUTE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
206  LATIN CAPITAL LETTER I WITH CIRCUMFLEX
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
207  LATIN CAPITAL LETTER I WITH DIAERESIS
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
208  LATIN CAPITAL LETTER ETH
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
209  LATIN CAPITAL LETTER N WITH TILDE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
210  LATIN CAPITAL LETTER O WITH GRAVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
211  LATIN CAPITAL LETTER O WITH ACUTE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
212  LATIN CAPITAL LETTER O WITH CIRCUMFLEX
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
213  LATIN CAPITAL LETTER O WITH TILDE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
214  LATIN CAPITAL LETTER O WITH DIAERESIS
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
215  MULTIPLICATION SIGN
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
216  LATIN CAPITAL LETTER O WITH STROKE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
217  LATIN CAPITAL LETTER U WITH GRAVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
218  LATIN CAPITAL LETTER U WITH ACUTE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
219  LATIN CAPITAL LETTER U WITH CIRCUMFLEX
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
220  LATIN CAPITAL LETTER U WITH DIAERESIS
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
221  LATIN CAPITAL LETTER Y WITH ACUTE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
222  LATIN CAPITAL LETTER THORN
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
223  LATIN SMALL LETTER SHARP S
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
224  LATIN SMALL LETTER A WITH GRAVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
225  LATIN SMALL LETTER A WITH ACUTE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
226  LATIN SMALL LETTER A WITH CIRCUMFLEX
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
227  LATIN SMALL LETTER A WITH TILDE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
228  LATIN SMALL LETTER A WITH DIAERESIS
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
229  LATIN SMALL LETTER A WITH RING ABOVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
230  LATIN SMALL LETTER AE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
231  LATIN SMALL LETTER C WITH CEDILLA
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
232  LATIN SMALL LETTER E WITH GRAVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
233  LATIN SMALL LETTER E WITH ACUTE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
234  LATIN SMALL LETTER E WITH CIRCUMFLEX
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
235  LATIN SMALL LETTER E WITH DIAERESIS
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
236  LATIN SMALL LETTER I WITH GRAVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
237  LATIN SMALL LETTER I WITH ACUTE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
238  LATIN SMALL LETTER I WITH CIRCUMFLEX
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
239  LATIN SMALL LETTER I WITH DIAERESIS
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
240  LATIN SMALL LETTER ETH
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
241  LATIN SMALL LETTER N WITH TILDE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
242  LATIN SMALL LETTER O WITH GRAVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
243  LATIN SMALL LETTER O WITH ACUTE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
244  LATIN SMALL LETTER O WITH CIRCUMFLEX
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
245  LATIN SMALL LETTER O WITH TILDE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
246  LATIN SMALL LETTER O WITH DIAERESIS
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
247  DIVISION SIGN
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
248  LATIN SMALL LETTER O WITH STROKE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
249  LATIN SMALL LETTER U WITH GRAVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
250  LATIN SMALL LETTER U WITH ACUTE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
251  LATIN SMALL LETTER U WITH CIRCUMFLEX
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
252  LATIN SMALL LETTER U WITH DIAERESIS
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
253  LATIN SMALL LETTER Y WITH ACUTE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
254  LATIN SMALL LETTER THORN
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
255  LATIN SMALL LETTER Y WITH DIAERESIS
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0100  LATIN CAPITAL LETTER A WITH MACRON
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0101  LATIN SMALL LETTER A WITH MACRON
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0102  LATIN CAPITAL LETTER A WITH BREVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0103  LATIN SMALL LETTER A WITH BREVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0104  LATIN CAPITAL LETTER A WITH OGONEK
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0105  LATIN SMALL LETTER A WITH OGONEK
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0106  LATIN CAPITAL LETTER C WITH ACUTE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0107  LATIN SMALL LETTER C WITH ACUTE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0108  LATIN CAPITAL LETTER C WITH CIRCUMFLEX
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0109  LATIN SMALL LETTER C WITH CIRCUMFLEX
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x010A  LATIN CAPITAL LETTER C WITH DOT ABOVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x010B  LATIN SMALL LETTER C WITH DOT ABOVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x010C  LATIN CAPITAL LETTER C WITH CARON
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x010D  LATIN SMALL LETTER C WITH CARON
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x010E  LATIN CAPITAL LETTER D WITH CARON
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x010F  LATIN SMALL LETTER D WITH CARON
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0110  LATIN CAPITAL LETTER D WITH STROKE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0111  LATIN SMALL LETTER D WITH STROKE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0112  LATIN CAPITAL LETTER E WITH MACRON
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0113  LATIN SMALL LETTER E WITH MACRON
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0116  LATIN CAPITAL LETTER E WITH DOT ABOVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0117  LATIN SMALL LETTER E WITH DOT ABOVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0118  LATIN CAPITAL LETTER E WITH OGONEK
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0119  LATIN SMALL LETTER E WITH OGONEK
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x011A  LATIN CAPITAL LETTER E WITH CARON
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x011B  LATIN SMALL LETTER E WITH CARON
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x011C  LATIN CAPITAL LETTER G WITH CIRCUMFLEX
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x011D  LATIN SMALL LETTER G WITH CIRCUMFLEX
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x011E  LATIN CAPITAL LETTER G WITH BREVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x011F  LATIN SMALL LETTER G WITH BREVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0120  LATIN CAPITAL LETTER G WITH DOT ABOVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0121  LATIN SMALL LETTER G WITH DOT ABOVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0122  LATIN CAPITAL LETTER G WITH CEDILLA
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0123  LATIN SMALL LETTER G WITH CEDILLA
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0124  LATIN CAPITAL LETTER H WITH CIRCUMFLEX
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0125  LATIN SMALL LETTER H WITH CIRCUMFLEX
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0126  LATIN CAPITAL LETTER H WITH STROKE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0127  LATIN SMALL LETTER H WITH STROKE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0128  LATIN CAPITAL LETTER I WITH TILDE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0129  LATIN SMALL LETTER I WITH TILDE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x012A  LATIN CAPITAL LETTER I WITH MACRON
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x012B  LATIN SMALL LETTER I WITH MACRON
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x012E  LATIN CAPITAL LETTER I WITH OGONEK
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x012F  LATIN SMALL LETTER I WITH OGONEK
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0130  LATIN CAPITAL LETTER I WITH DOT ABOVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0131  LATIN SMALL LETTER DOTLESS I
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0134  LATIN CAPITAL LETTER J WITH CIRCUMFLEX
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0135  LATIN SMALL LETTER J WITH CIRCUMFLEX
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0136  LATIN CAPITAL LETTER K WITH CEDILLA
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0137  LATIN SMALL LETTER K WITH CEDILLA
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0138  LATIN SMALL LETTER KRA
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0139  LATIN CAPITAL LETTER L WITH ACUTE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x013A  LATIN SMALL LETTER L WITH ACUTE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x013B  LATIN CAPITAL LETTER L WITH CEDILLA
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x013C  LATIN SMALL LETTER L WITH CEDILLA
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x013D  LATIN CAPITAL LETTER L WITH CARON
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x013E  LATIN SMALL LETTER L WITH CARON
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0141  LATIN CAPITAL LETTER L WITH STROKE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0142  LATIN SMALL LETTER L WITH STROKE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0143  LATIN CAPITAL LETTER N WITH ACUTE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0144  LATIN SMALL LETTER N WITH ACUTE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0145  LATIN CAPITAL LETTER N WITH CEDILLA
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0146  LATIN SMALL LETTER N WITH CEDILLA
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0147  LATIN CAPITAL LETTER N WITH CARON
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0148  LATIN SMALL LETTER N WITH CARON
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x014A  LATIN CAPITAL LETTER ENG
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x014B  LATIN SMALL LETTER ENG
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x014C  LATIN CAPITAL LETTER O WITH MACRON
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x014D  LATIN SMALL LETTER O WITH MACRON
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0150  LATIN CAPITAL LETTER O WITH DOUBLE ACUTE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0151  LATIN SMALL LETTER O WITH DOUBLE ACUTE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0154  LATIN CAPITAL LETTER R WITH ACUTE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0155  LATIN SMALL LETTER R WITH ACUTE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0156  LATIN CAPITAL LETTER R WITH CEDILLA
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0157  LATIN SMALL LETTER R WITH CEDILLA
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0158  LATIN CAPITAL LETTER R WITH CARON
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0159  LATIN SMALL LETTER R WITH CARON
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x015A  LATIN CAPITAL LETTER S WITH ACUTE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x015B  LATIN SMALL LETTER S WITH ACUTE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x015C  LATIN CAPITAL LETTER S WITH CIRCUMFLEX
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x015D  LATIN SMALL LETTER S WITH CIRCUMFLEX
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x015E  LATIN CAPITAL LETTER S WITH CEDILLA
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x015F  LATIN SMALL LETTER S WITH CEDILLA
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0160  LATIN CAPITAL LETTER S WITH CARON
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0161  LATIN SMALL LETTER S WITH CARON
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0162  LATIN CAPITAL LETTER T WITH CEDILLA
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0163  LATIN SMALL LETTER T WITH CEDILLA
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0164  LATIN CAPITAL LETTER T WITH CARON
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0165  LATIN SMALL LETTER T WITH CARON
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0166  LATIN CAPITAL LETTER T WITH STROKE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0167  LATIN SMALL LETTER T WITH STROKE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0168  LATIN CAPITAL LETTER U WITH TILDE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0169  LATIN SMALL LETTER U WITH TILDE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x016A  LATIN CAPITAL LETTER U WITH MACRON
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x016B  LATIN SMALL LETTER U WITH MACRON
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x016C  LATIN CAPITAL LETTER U WITH BREVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x016D  LATIN SMALL LETTER U WITH BREVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x016E  LATIN CAPITAL LETTER U WITH RING ABOVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x016F  LATIN SMALL LETTER U WITH RING ABOVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0170  LATIN CAPITAL LETTER U WITH DOUBLE ACUTE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0171  LATIN SMALL LETTER U WITH DOUBLE ACUTE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0172  LATIN CAPITAL LETTER U WITH OGONEK
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0173  LATIN SMALL LETTER U WITH OGONEK
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x0179  LATIN CAPITAL LETTER Z WITH ACUTE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x017A  LATIN SMALL LETTER Z WITH ACUTE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x017B  LATIN CAPITAL LETTER Z WITH DOT ABOVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x017C  LATIN SMALL LETTER Z WITH DOT ABOVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x017D  LATIN CAPITAL LETTER Z WITH CARON
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x017E  LATIN SMALL LETTER Z WITH CARON
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x02C7  CARON
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x02D8  BREVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x02D9  DOT ABOVE
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x02DB  OGONEK
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
0x02DD  DOUBLE ACUTE ACCENT
   _  @
  / \\ @
 ( \uFFFD )@
  \\_/ @@
`});var mi={};_t(mi,{default:()=>D$});var D$,Mi=J_(()=>{D$=`flf2a\x7F 3 2 6 1 11 0 16513
Digital by Glenn Chappell 1/94 -- based on Bubble
Includes characters 128-255
Enhanced for Latin-2,3,4 by John Cowan <cowan@ccil.org>
Latin character sets supported only if your screen font does
figlet release 2.2 -- November 1996
Permission is hereby given to modify this font, as long as the
modifier's name is placed on a comment line.

Modified by Paul Burton <solution@earthlink.net> 12/96 to include new parameter
supported by FIGlet and FIGWin.  May also be slightly modified for better use
of new full-width/kern/smush alternatives, but default output is NOT changed.
 \x7F@
 \x7F@
 \x7F@@
 +-+@
 |!|@
 +-+@@
 +-+@
 |"|@
 +-+@@
 +-+@
 |#|@
 +-+@@
 +-+@
 |$|@
 +-+@@
 +-+@
 |%|@
 +-+@@
 +-+@
 |&|@
 +-+@@
 +-+@
 |'|@
 +-+@@
 +-+@
 |(|@
 +-+@@
 +-+@
 |)|@
 +-+@@
 +-+@
 |*|@
 +-+@@
 +-+@
 |+|@
 +-+@@
 +-+@
 |,|@
 +-+@@
 +-+@
 |-|@
 +-+@@
 +-+@
 |.|@
 +-+@@
 +-+@
 |/|@
 +-+@@
 +-+@
 |0|@
 +-+@@
 +-+@
 |1|@
 +-+@@
 +-+@
 |2|@
 +-+@@
 +-+@
 |3|@
 +-+@@
 +-+@
 |4|@
 +-+@@
 +-+@
 |5|@
 +-+@@
 +-+@
 |6|@
 +-+@@
 +-+@
 |7|@
 +-+@@
 +-+@
 |8|@
 +-+@@
 +-+@
 |9|@
 +-+@@
 +-+@
 |:|@
 +-+@@
 +-+@
 |;|@
 +-+@@
 +-+@
 |<|@
 +-+@@
 +-+@
 |=|@
 +-+@@
 +-+@
 |>|@
 +-+@@
 +-+@
 |?|@
 +-+@@
 +-+@
 |@|@
 +-+@@
 +-+@
 |A|@
 +-+@@
 +-+@
 |B|@
 +-+@@
 +-+@
 |C|@
 +-+@@
 +-+@
 |D|@
 +-+@@
 +-+@
 |E|@
 +-+@@
 +-+@
 |F|@
 +-+@@
 +-+@
 |G|@
 +-+@@
 +-+@
 |H|@
 +-+@@
 +-+@
 |I|@
 +-+@@
 +-+@
 |J|@
 +-+@@
 +-+@
 |K|@
 +-+@@
 +-+@
 |L|@
 +-+@@
 +-+@
 |M|@
 +-+@@
 +-+@
 |N|@
 +-+@@
 +-+@
 |O|@
 +-+@@
 +-+@
 |P|@
 +-+@@
 +-+@
 |Q|@
 +-+@@
 +-+@
 |R|@
 +-+@@
 +-+@
 |S|@
 +-+@@
 +-+@
 |T|@
 +-+@@
 +-+@
 |U|@
 +-+@@
 +-+@
 |V|@
 +-+@@
 +-+@
 |W|@
 +-+@@
 +-+@
 |X|@
 +-+@@
 +-+@
 |Y|@
 +-+@@
 +-+@
 |Z|@
 +-+@@
 +-+@
 |[|@
 +-+@@
 +-+@
 |\\|@
 +-+@@
 +-+@
 |]|@
 +-+@@
 +-+@
 |^|@
 +-+@@
 +-+@
 |_|@
 +-+@@
 +-+@
 |\`|@
 +-+@@
 +-+@
 |a|@
 +-+@@
 +-+@
 |b|@
 +-+@@
 +-+@
 |c|@
 +-+@@
 +-+@
 |d|@
 +-+@@
 +-+@
 |e|@
 +-+@@
 +-+@
 |f|@
 +-+@@
 +-+@
 |g|@
 +-+@@
 +-+@
 |h|@
 +-+@@
 +-+@
 |i|@
 +-+@@
 +-+@
 |j|@
 +-+@@
 +-+@
 |k|@
 +-+@@
 +-+@
 |l|@
 +-+@@
 +-+@
 |m|@
 +-+@@
 +-+@
 |n|@
 +-+@@
 +-+@
 |o|@
 +-+@@
 +-+@
 |p|@
 +-+@@
 +-+@
 |q|@
 +-+@@
 +-+@
 |r|@
 +-+@@
 +-+@
 |s|@
 +-+@@
 +-+@
 |t|@
 +-+@@
 +-+@
 |u|@
 +-+@@
 +-+@
 |v|@
 +-+@@
 +-+@
 |w|@
 +-+@@
 +-+@
 |x|@
 +-+@@
 +-+@
 |y|@
 +-+@@
 +-+@
 |z|@
 +-+@@
 +-+@
 |{|@
 +-+@@
 +-+@
 |||@
 +-+@@
 +-+@
 |}|@
 +-+@@
 +-+@
 |~|@
 +-+@@
 +-+@
 |\uFFFD|@
 +-+@@
 +-+@
 |\uFFFD|@
 +-+@@
 +-+@
 |\uFFFD|@
 +-+@@
 +-+@
 |\uFFFD|@
 +-+@@
 +-+@
 |\uFFFD|@
 +-+@@
 +-+@
 |\uFFFD|@
 +-+@@
 +-+@
 |\uFFFD|@
 +-+@@
128
 +-+@
 |\uFFFD|@
 +-+@@
129
 +-+@
 |\uFFFD|@
 +-+@@
130
 +-+@
 |\uFFFD|@
 +-+@@
131
 +-+@
 |\uFFFD|@
 +-+@@
132
 +-+@
 |\uFFFD|@
 +-+@@
133
 +-+@
 |\uFFFD|@
 +-+@@
134
 +-+@
 |\uFFFD|@
 +-+@@
135
 +-+@
 |\uFFFD|@
 +-+@@
136
 +-+@
 |\uFFFD|@
 +-+@@
137
 +-+@
 |\uFFFD|@
 +-+@@
138
 +-+@
 |\uFFFD|@
 +-+@@
139
 +-+@
 |\uFFFD|@
 +-+@@
140
 +-+@
 |\uFFFD|@
 +-+@@
141
 +-+@
 |\uFFFD|@
 +-+@@
142
 +-+@
 |\uFFFD|@
 +-+@@
143
 +-+@
 |\uFFFD|@
 +-+@@
144
 +-+@
 |\uFFFD|@
 +-+@@
145
 +-+@
 |\uFFFD|@
 +-+@@
146
 +-+@
 |\uFFFD|@
 +-+@@
147
 +-+@
 |\uFFFD|@
 +-+@@
148
 +-+@
 |\uFFFD|@
 +-+@@
149
 +-+@
 |\uFFFD|@
 +-+@@
150
 +-+@
 |\uFFFD|@
 +-+@@
151
 +-+@
 |\uFFFD|@
 +-+@@
152
 +-+@
 |\uFFFD|@
 +-+@@
153
 +-+@
 |\uFFFD|@
 +-+@@
154
 +-+@
 |\uFFFD|@
 +-+@@
155
 +-+@
 |\uFFFD|@
 +-+@@
156
 +-+@
 |\uFFFD|@
 +-+@@
157
 +-+@
 |\uFFFD|@
 +-+@@
158
 +-+@
 |\uFFFD|@
 +-+@@
159
 +-+@
 |\uFFFD|@
 +-+@@
160  NO-BREAK SPACE
 +-+@
 |\uFFFD|@
 +-+@@
161  INVERTED EXCLAMATION MARK
 +-+@
 |\uFFFD|@
 +-+@@
162  CENT SIGN
 +-+@
 |\uFFFD|@
 +-+@@
163  POUND SIGN
 +-+@
 |\uFFFD|@
 +-+@@
164  CURRENCY SIGN
 +-+@
 |\uFFFD|@
 +-+@@
165  YEN SIGN
 +-+@
 |\uFFFD|@
 +-+@@
166  BROKEN BAR
 +-+@
 |\uFFFD|@
 +-+@@
167  SECTION SIGN
 +-+@
 |\uFFFD|@
 +-+@@
168  DIAERESIS
 +-+@
 |\uFFFD|@
 +-+@@
169  COPYRIGHT SIGN
 +-+@
 |\uFFFD|@
 +-+@@
170  FEMININE ORDINAL INDICATOR
 +-+@
 |\uFFFD|@
 +-+@@
171  LEFT-POINTING DOUBLE ANGLE QUOTATION MARK
 +-+@
 |\uFFFD|@
 +-+@@
172  NOT SIGN
 +-+@
 |\uFFFD|@
 +-+@@
173  SOFT HYPHEN
 +-+@
 |\uFFFD|@
 +-+@@
174  REGISTERED SIGN
 +-+@
 |\uFFFD|@
 +-+@@
175  MACRON
 +-+@
 |\uFFFD|@
 +-+@@
176  DEGREE SIGN
 +-+@
 |\uFFFD|@
 +-+@@
177  PLUS-MINUS SIGN
 +-+@
 |\uFFFD|@
 +-+@@
178  SUPERSCRIPT TWO
 +-+@
 |\uFFFD|@
 +-+@@
179  SUPERSCRIPT THREE
 +-+@
 |\uFFFD|@
 +-+@@
180  ACUTE ACCENT
 +-+@
 |\uFFFD|@
 +-+@@
181  MICRO SIGN
 +-+@
 |\uFFFD|@
 +-+@@
182  PILCROW SIGN
 +-+@
 |\uFFFD|@
 +-+@@
183  MIDDLE DOT
 +-+@
 |\uFFFD|@
 +-+@@
184  CEDILLA
 +-+@
 |\uFFFD|@
 +-+@@
185  SUPERSCRIPT ONE
 +-+@
 |\uFFFD|@
 +-+@@
186  MASCULINE ORDINAL INDICATOR
 +-+@
 |\uFFFD|@
 +-+@@
187  RIGHT-POINTING DOUBLE ANGLE QUOTATION MARK
 +-+@
 |\uFFFD|@
 +-+@@
188  VULGAR FRACTION ONE QUARTER
 +-+@
 |\uFFFD|@
 +-+@@
189  VULGAR FRACTION ONE HALF
 +-+@
 |\uFFFD|@
 +-+@@
190  VULGAR FRACTION THREE QUARTERS
 +-+@
 |\uFFFD|@
 +-+@@
191  INVERTED QUESTION MARK
 +-+@
 |\uFFFD|@
 +-+@@
192  LATIN CAPITAL LETTER A WITH GRAVE
 +-+@
 |\uFFFD|@
 +-+@@
193  LATIN CAPITAL LETTER A WITH ACUTE
 +-+@
 |\uFFFD|@
 +-+@@
194  LATIN CAPITAL LETTER A WITH CIRCUMFLEX
 +-+@
 |\uFFFD|@
 +-+@@
195  LATIN CAPITAL LETTER A WITH TILDE
 +-+@
 |\uFFFD|@
 +-+@@
196  LATIN CAPITAL LETTER A WITH DIAERESIS
 +-+@
 |\uFFFD|@
 +-+@@
197  LATIN CAPITAL LETTER A WITH RING ABOVE
 +-+@
 |\uFFFD|@
 +-+@@
198  LATIN CAPITAL LETTER AE
 +-+@
 |\uFFFD|@
 +-+@@
199  LATIN CAPITAL LETTER C WITH CEDILLA
 +-+@
 |\uFFFD|@
 +-+@@
200  LATIN CAPITAL LETTER E WITH GRAVE
 +-+@
 |\uFFFD|@
 +-+@@
201  LATIN CAPITAL LETTER E WITH ACUTE
 +-+@
 |\uFFFD|@
 +-+@@
202  LATIN CAPITAL LETTER E WITH CIRCUMFLEX
 +-+@
 |\uFFFD|@
 +-+@@
203  LATIN CAPITAL LETTER E WITH DIAERESIS
 +-+@
 |\uFFFD|@
 +-+@@
204  LATIN CAPITAL LETTER I WITH GRAVE
 +-+@
 |\uFFFD|@
 +-+@@
205  LATIN CAPITAL LETTER I WITH ACUTE
 +-+@
 |\uFFFD|@
 +-+@@
206  LATIN CAPITAL LETTER I WITH CIRCUMFLEX
 +-+@
 |\uFFFD|@
 +-+@@
207  LATIN CAPITAL LETTER I WITH DIAERESIS
 +-+@
 |\uFFFD|@
 +-+@@
208  LATIN CAPITAL LETTER ETH
 +-+@
 |\uFFFD|@
 +-+@@
209  LATIN CAPITAL LETTER N WITH TILDE
 +-+@
 |\uFFFD|@
 +-+@@
210  LATIN CAPITAL LETTER O WITH GRAVE
 +-+@
 |\uFFFD|@
 +-+@@
211  LATIN CAPITAL LETTER O WITH ACUTE
 +-+@
 |\uFFFD|@
 +-+@@
212  LATIN CAPITAL LETTER O WITH CIRCUMFLEX
 +-+@
 |\uFFFD|@
 +-+@@
213  LATIN CAPITAL LETTER O WITH TILDE
 +-+@
 |\uFFFD|@
 +-+@@
214  LATIN CAPITAL LETTER O WITH DIAERESIS
 +-+@
 |\uFFFD|@
 +-+@@
215  MULTIPLICATION SIGN
 +-+@
 |\uFFFD|@
 +-+@@
216  LATIN CAPITAL LETTER O WITH STROKE
 +-+@
 |\uFFFD|@
 +-+@@
217  LATIN CAPITAL LETTER U WITH GRAVE
 +-+@
 |\uFFFD|@
 +-+@@
218  LATIN CAPITAL LETTER U WITH ACUTE
 +-+@
 |\uFFFD|@
 +-+@@
219  LATIN CAPITAL LETTER U WITH CIRCUMFLEX
 +-+@
 |\uFFFD|@
 +-+@@
220  LATIN CAPITAL LETTER U WITH DIAERESIS
 +-+@
 |\uFFFD|@
 +-+@@
221  LATIN CAPITAL LETTER Y WITH ACUTE
 +-+@
 |\uFFFD|@
 +-+@@
222  LATIN CAPITAL LETTER THORN
 +-+@
 |\uFFFD|@
 +-+@@
223  LATIN SMALL LETTER SHARP S
 +-+@
 |\uFFFD|@
 +-+@@
224  LATIN SMALL LETTER A WITH GRAVE
 +-+@
 |\uFFFD|@
 +-+@@
225  LATIN SMALL LETTER A WITH ACUTE
 +-+@
 |\uFFFD|@
 +-+@@
226  LATIN SMALL LETTER A WITH CIRCUMFLEX
 +-+@
 |\uFFFD|@
 +-+@@
227  LATIN SMALL LETTER A WITH TILDE
 +-+@
 |\uFFFD|@
 +-+@@
228  LATIN SMALL LETTER A WITH DIAERESIS
 +-+@
 |\uFFFD|@
 +-+@@
229  LATIN SMALL LETTER A WITH RING ABOVE
 +-+@
 |\uFFFD|@
 +-+@@
230  LATIN SMALL LETTER AE
 +-+@
 |\uFFFD|@
 +-+@@
231  LATIN SMALL LETTER C WITH CEDILLA
 +-+@
 |\uFFFD|@
 +-+@@
232  LATIN SMALL LETTER E WITH GRAVE
 +-+@
 |\uFFFD|@
 +-+@@
233  LATIN SMALL LETTER E WITH ACUTE
 +-+@
 |\uFFFD|@
 +-+@@
234  LATIN SMALL LETTER E WITH CIRCUMFLEX
 +-+@
 |\uFFFD|@
 +-+@@
235  LATIN SMALL LETTER E WITH DIAERESIS
 +-+@
 |\uFFFD|@
 +-+@@
236  LATIN SMALL LETTER I WITH GRAVE
 +-+@
 |\uFFFD|@
 +-+@@
237  LATIN SMALL LETTER I WITH ACUTE
 +-+@
 |\uFFFD|@
 +-+@@
238  LATIN SMALL LETTER I WITH CIRCUMFLEX
 +-+@
 |\uFFFD|@
 +-+@@
239  LATIN SMALL LETTER I WITH DIAERESIS
 +-+@
 |\uFFFD|@
 +-+@@
240  LATIN SMALL LETTER ETH
 +-+@
 |\uFFFD|@
 +-+@@
241  LATIN SMALL LETTER N WITH TILDE
 +-+@
 |\uFFFD|@
 +-+@@
242  LATIN SMALL LETTER O WITH GRAVE
 +-+@
 |\uFFFD|@
 +-+@@
243  LATIN SMALL LETTER O WITH ACUTE
 +-+@
 |\uFFFD|@
 +-+@@
244  LATIN SMALL LETTER O WITH CIRCUMFLEX
 +-+@
 |\uFFFD|@
 +-+@@
245  LATIN SMALL LETTER O WITH TILDE
 +-+@
 |\uFFFD|@
 +-+@@
246  LATIN SMALL LETTER O WITH DIAERESIS
 +-+@
 |\uFFFD|@
 +-+@@
247  DIVISION SIGN
 +-+@
 |\uFFFD|@
 +-+@@
248  LATIN SMALL LETTER O WITH STROKE
 +-+@
 |\uFFFD|@
 +-+@@
249  LATIN SMALL LETTER U WITH GRAVE
 +-+@
 |\uFFFD|@
 +-+@@
250  LATIN SMALL LETTER U WITH ACUTE
 +-+@
 |\uFFFD|@
 +-+@@
251  LATIN SMALL LETTER U WITH CIRCUMFLEX
 +-+@
 |\uFFFD|@
 +-+@@
252  LATIN SMALL LETTER U WITH DIAERESIS
 +-+@
 |\uFFFD|@
 +-+@@
253  LATIN SMALL LETTER Y WITH ACUTE
 +-+@
 |\uFFFD|@
 +-+@@
254  LATIN SMALL LETTER THORN
 +-+@
 |\uFFFD|@
 +-+@@
255  LATIN SMALL LETTER Y WITH DIAERESIS
 +-+@
 |\uFFFD|@
 +-+@@
0x0100  LATIN CAPITAL LETTER A WITH MACRON
 +-+@
 |\uFFFD|@
 +-+@@
0x0101  LATIN SMALL LETTER A WITH MACRON
 +-+@
 |\uFFFD|@
 +-+@@
0x0102  LATIN CAPITAL LETTER A WITH BREVE
 +-+@
 |\uFFFD|@
 +-+@@
0x0103  LATIN SMALL LETTER A WITH BREVE
 +-+@
 |\uFFFD|@
 +-+@@
0x0104  LATIN CAPITAL LETTER A WITH OGONEK
 +-+@
 |\uFFFD|@
 +-+@@
0x0105  LATIN SMALL LETTER A WITH OGONEK
 +-+@
 |\uFFFD|@
 +-+@@
0x0106  LATIN CAPITAL LETTER C WITH ACUTE
 +-+@
 |\uFFFD|@
 +-+@@
0x0107  LATIN SMALL LETTER C WITH ACUTE
 +-+@
 |\uFFFD|@
 +-+@@
0x0108  LATIN CAPITAL LETTER C WITH CIRCUMFLEX
 +-+@
 |\uFFFD|@
 +-+@@
0x0109  LATIN SMALL LETTER C WITH CIRCUMFLEX
 +-+@
 |\uFFFD|@
 +-+@@
0x010A  LATIN CAPITAL LETTER C WITH DOT ABOVE
 +-+@
 |\uFFFD|@
 +-+@@
0x010B  LATIN SMALL LETTER C WITH DOT ABOVE
 +-+@
 |\uFFFD|@
 +-+@@
0x010C  LATIN CAPITAL LETTER C WITH CARON
 +-+@
 |\uFFFD|@
 +-+@@
0x010D  LATIN SMALL LETTER C WITH CARON
 +-+@
 |\uFFFD|@
 +-+@@
0x010E  LATIN CAPITAL LETTER D WITH CARON
 +-+@
 |\uFFFD|@
 +-+@@
0x010F  LATIN SMALL LETTER D WITH CARON
 +-+@
 |\uFFFD|@
 +-+@@
0x0110  LATIN CAPITAL LETTER D WITH STROKE
 +-+@
 |\uFFFD|@
 +-+@@
0x0111  LATIN SMALL LETTER D WITH STROKE
 +-+@
 |\uFFFD|@
 +-+@@
0x0112  LATIN CAPITAL LETTER E WITH MACRON
 +-+@
 |\uFFFD|@
 +-+@@
0x0113  LATIN SMALL LETTER E WITH MACRON
 +-+@
 |\uFFFD|@
 +-+@@
0x0116  LATIN CAPITAL LETTER E WITH DOT ABOVE
 +-+@
 |\uFFFD|@
 +-+@@
0x0117  LATIN SMALL LETTER E WITH DOT ABOVE
 +-+@
 |\uFFFD|@
 +-+@@
0x0118  LATIN CAPITAL LETTER E WITH OGONEK
 +-+@
 |\uFFFD|@
 +-+@@
0x0119  LATIN SMALL LETTER E WITH OGONEK
 +-+@
 |\uFFFD|@
 +-+@@
0x011A  LATIN CAPITAL LETTER E WITH CARON
 +-+@
 |\uFFFD|@
 +-+@@
0x011B  LATIN SMALL LETTER E WITH CARON
 +-+@
 |\uFFFD|@
 +-+@@
0x011C  LATIN CAPITAL LETTER G WITH CIRCUMFLEX
 +-+@
 |\uFFFD|@
 +-+@@
0x011D  LATIN SMALL LETTER G WITH CIRCUMFLEX
 +-+@
 |\uFFFD|@
 +-+@@
0x011E  LATIN CAPITAL LETTER G WITH BREVE
 +-+@
 |\uFFFD|@
 +-+@@
0x011F  LATIN SMALL LETTER G WITH BREVE
 +-+@
 |\uFFFD|@
 +-+@@
0x0120  LATIN CAPITAL LETTER G WITH DOT ABOVE
 +-+@
 |\uFFFD|@
 +-+@@
0x0121  LATIN SMALL LETTER G WITH DOT ABOVE
 +-+@
 |\uFFFD|@
 +-+@@
0x0122  LATIN CAPITAL LETTER G WITH CEDILLA
 +-+@
 |\uFFFD|@
 +-+@@
0x0123  LATIN SMALL LETTER G WITH CEDILLA
 +-+@
 |\uFFFD|@
 +-+@@
0x0124  LATIN CAPITAL LETTER H WITH CIRCUMFLEX
 +-+@
 |\uFFFD|@
 +-+@@
0x0125  LATIN SMALL LETTER H WITH CIRCUMFLEX
 +-+@
 |\uFFFD|@
 +-+@@
0x0126  LATIN CAPITAL LETTER H WITH STROKE
 +-+@
 |\uFFFD|@
 +-+@@
0x0127  LATIN SMALL LETTER H WITH STROKE
 +-+@
 |\uFFFD|@
 +-+@@
0x0128  LATIN CAPITAL LETTER I WITH TILDE
 +-+@
 |\uFFFD|@
 +-+@@
0x0129  LATIN SMALL LETTER I WITH TILDE
 +-+@
 |\uFFFD|@
 +-+@@
0x012A  LATIN CAPITAL LETTER I WITH MACRON
 +-+@
 |\uFFFD|@
 +-+@@
0x012B  LATIN SMALL LETTER I WITH MACRON
 +-+@
 |\uFFFD|@
 +-+@@
0x012E  LATIN CAPITAL LETTER I WITH OGONEK
 +-+@
 |\uFFFD|@
 +-+@@
0x012F  LATIN SMALL LETTER I WITH OGONEK
 +-+@
 |\uFFFD|@
 +-+@@
0x0130  LATIN CAPITAL LETTER I WITH DOT ABOVE
 +-+@
 |\uFFFD|@
 +-+@@
0x0131  LATIN SMALL LETTER DOTLESS I
 +-+@
 |\uFFFD|@
 +-+@@
0x0134  LATIN CAPITAL LETTER J WITH CIRCUMFLEX
 +-+@
 |\uFFFD|@
 +-+@@
0x0135  LATIN SMALL LETTER J WITH CIRCUMFLEX
 +-+@
 |\uFFFD|@
 +-+@@
0x0136  LATIN CAPITAL LETTER K WITH CEDILLA
 +-+@
 |\uFFFD|@
 +-+@@
0x0137  LATIN SMALL LETTER K WITH CEDILLA
 +-+@
 |\uFFFD|@
 +-+@@
0x0138  LATIN SMALL LETTER KRA
 +-+@
 |\uFFFD|@
 +-+@@
0x0139  LATIN CAPITAL LETTER L WITH ACUTE
 +-+@
 |\uFFFD|@
 +-+@@
0x013A  LATIN SMALL LETTER L WITH ACUTE
 +-+@
 |\uFFFD|@
 +-+@@
0x013B  LATIN CAPITAL LETTER L WITH CEDILLA
 +-+@
 |\uFFFD|@
 +-+@@
0x013C  LATIN SMALL LETTER L WITH CEDILLA
 +-+@
 |\uFFFD|@
 +-+@@
0x013D  LATIN CAPITAL LETTER L WITH CARON
 +-+@
 |\uFFFD|@
 +-+@@
0x013E  LATIN SMALL LETTER L WITH CARON
 +-+@
 |\uFFFD|@
 +-+@@
0x0141  LATIN CAPITAL LETTER L WITH STROKE
 +-+@
 |\uFFFD|@
 +-+@@
0x0142  LATIN SMALL LETTER L WITH STROKE
 +-+@
 |\uFFFD|@
 +-+@@
0x0143  LATIN CAPITAL LETTER N WITH ACUTE
 +-+@
 |\uFFFD|@
 +-+@@
0x0144  LATIN SMALL LETTER N WITH ACUTE
 +-+@
 |\uFFFD|@
 +-+@@
0x0145  LATIN CAPITAL LETTER N WITH CEDILLA
 +-+@
 |\uFFFD|@
 +-+@@
0x0146  LATIN SMALL LETTER N WITH CEDILLA
 +-+@
 |\uFFFD|@
 +-+@@
0x0147  LATIN CAPITAL LETTER N WITH CARON
 +-+@
 |\uFFFD|@
 +-+@@
0x0148  LATIN SMALL LETTER N WITH CARON
 +-+@
 |\uFFFD|@
 +-+@@
0x014A  LATIN CAPITAL LETTER ENG
 +-+@
 |\uFFFD|@
 +-+@@
0x014B  LATIN SMALL LETTER ENG
 +-+@
 |\uFFFD|@
 +-+@@
0x014C  LATIN CAPITAL LETTER O WITH MACRON
 +-+@
 |\uFFFD|@
 +-+@@
0x014D  LATIN SMALL LETTER O WITH MACRON
 +-+@
 |\uFFFD|@
 +-+@@
0x0150  LATIN CAPITAL LETTER O WITH DOUBLE ACUTE
 +-+@
 |\uFFFD|@
 +-+@@
0x0151  LATIN SMALL LETTER O WITH DOUBLE ACUTE
 +-+@
 |\uFFFD|@
 +-+@@
0x0154  LATIN CAPITAL LETTER R WITH ACUTE
 +-+@
 |\uFFFD|@
 +-+@@
0x0155  LATIN SMALL LETTER R WITH ACUTE
 +-+@
 |\uFFFD|@
 +-+@@
0x0156  LATIN CAPITAL LETTER R WITH CEDILLA
 +-+@
 |\uFFFD|@
 +-+@@
0x0157  LATIN SMALL LETTER R WITH CEDILLA
 +-+@
 |\uFFFD|@
 +-+@@
0x0158  LATIN CAPITAL LETTER R WITH CARON
 +-+@
 |\uFFFD|@
 +-+@@
0x0159  LATIN SMALL LETTER R WITH CARON
 +-+@
 |\uFFFD|@
 +-+@@
0x015A  LATIN CAPITAL LETTER S WITH ACUTE
 +-+@
 |\uFFFD|@
 +-+@@
0x015B  LATIN SMALL LETTER S WITH ACUTE
 +-+@
 |\uFFFD|@
 +-+@@
0x015C  LATIN CAPITAL LETTER S WITH CIRCUMFLEX
 +-+@
 |\uFFFD|@
 +-+@@
0x015D  LATIN SMALL LETTER S WITH CIRCUMFLEX
 +-+@
 |\uFFFD|@
 +-+@@
0x015E  LATIN CAPITAL LETTER S WITH CEDILLA
 +-+@
 |\uFFFD|@
 +-+@@
0x015F  LATIN SMALL LETTER S WITH CEDILLA
 +-+@
 |\uFFFD|@
 +-+@@
0x0160  LATIN CAPITAL LETTER S WITH CARON
 +-+@
 |\uFFFD|@
 +-+@@
0x0161  LATIN SMALL LETTER S WITH CARON
 +-+@
 |\uFFFD|@
 +-+@@
0x0162  LATIN CAPITAL LETTER T WITH CEDILLA
 +-+@
 |\uFFFD|@
 +-+@@
0x0163  LATIN SMALL LETTER T WITH CEDILLA
 +-+@
 |\uFFFD|@
 +-+@@
0x0164  LATIN CAPITAL LETTER T WITH CARON
 +-+@
 |\uFFFD|@
 +-+@@
0x0165  LATIN SMALL LETTER T WITH CARON
 +-+@
 |\uFFFD|@
 +-+@@
0x0166  LATIN CAPITAL LETTER T WITH STROKE
 +-+@
 |\uFFFD|@
 +-+@@
0x0167  LATIN SMALL LETTER T WITH STROKE
 +-+@
 |\uFFFD|@
 +-+@@
0x0168  LATIN CAPITAL LETTER U WITH TILDE
 +-+@
 |\uFFFD|@
 +-+@@
0x0169  LATIN SMALL LETTER U WITH TILDE
 +-+@
 |\uFFFD|@
 +-+@@
0x016A  LATIN CAPITAL LETTER U WITH MACRON
 +-+@
 |\uFFFD|@
 +-+@@
0x016B  LATIN SMALL LETTER U WITH MACRON
 +-+@
 |\uFFFD|@
 +-+@@
0x016C  LATIN CAPITAL LETTER U WITH BREVE
 +-+@
 |\uFFFD|@
 +-+@@
0x016D  LATIN SMALL LETTER U WITH BREVE
 +-+@
 |\uFFFD|@
 +-+@@
0x016E  LATIN CAPITAL LETTER U WITH RING ABOVE
 +-+@
 |\uFFFD|@
 +-+@@
0x016F  LATIN SMALL LETTER U WITH RING ABOVE
 +-+@
 |\uFFFD|@
 +-+@@
0x0170  LATIN CAPITAL LETTER U WITH DOUBLE ACUTE
 +-+@
 |\uFFFD|@
 +-+@@
0x0171  LATIN SMALL LETTER U WITH DOUBLE ACUTE
 +-+@
 |\uFFFD|@
 +-+@@
0x0172  LATIN CAPITAL LETTER U WITH OGONEK
 +-+@
 |\uFFFD|@
 +-+@@
0x0173  LATIN SMALL LETTER U WITH OGONEK
 +-+@
 |\uFFFD|@
 +-+@@
0x0179  LATIN CAPITAL LETTER Z WITH ACUTE
 +-+@
 |\uFFFD|@
 +-+@@
0x017A  LATIN SMALL LETTER Z WITH ACUTE
 +-+@
 |\uFFFD|@
 +-+@@
0x017B  LATIN CAPITAL LETTER Z WITH DOT ABOVE
 +-+@
 |\uFFFD|@
 +-+@@
0x017C  LATIN SMALL LETTER Z WITH DOT ABOVE
 +-+@
 |\uFFFD|@
 +-+@@
0x017D  LATIN CAPITAL LETTER Z WITH CARON
 +-+@
 |\uFFFD|@
 +-+@@
0x017E  LATIN SMALL LETTER Z WITH CARON
 +-+@
 |\uFFFD|@
 +-+@@
0x02C7  CARON
 +-+@
 |\uFFFD|@
 +-+@@
0x02D8  BREVE
 +-+@
 |\uFFFD|@
 +-+@@
0x02D9  DOT ABOVE
 +-+@
 |\uFFFD|@
 +-+@@
0x02DB  OGONEK
 +-+@
 |\uFFFD|@
 +-+@@
0x02DD  DOUBLE ACUTE ACCENT
 +-+@
 |\uFFFD|@
 +-+@@
`});var Ri={};_t(Ri,{default:()=>k$});var k$,pi=J_(()=>{k$=`flf2a$ 8 6 14 15 16
DOOM by Frans P. de Vries <fpv@xymph.iaf.nl>  18 Jun 1996
based on Big by Glenn Chappell 4/93 -- based on Standard
figlet release 2.1 -- 12 Aug 1994
Permission is hereby given to modify this font, as long as the
modifier's name is placed on a comment line.

Explanation of first line:
flf2 - "magic number" for file identification
a    - should always be \`a', for now
$    - the "hardblank" -- prints as a blank, but can't be smushed
8    - height of a character
6    - height of a character, not including descenders
14   - max line length (excluding comment lines) + a fudge factor
15   - default smushmode for this font
16   - number of comment lines

$@
$@
$@
$@
$@
$@
$@
$@@
 _ @
| |@
| |@
| |@
|_|@
(_)@
   @
   @@
 _ _ @
( | )@
 V V @
  $  @
  $  @
  $  @
     @
     @@
   _  _   @
 _| || |_ @
|_  __  _|@
 _| || |_ @
|_  __  _|@
  |_||_|  @
          @
          @@
  _  @
 | | @
/ __)@
\\__ \\@
(   /@
 |_| @
     @
     @@
 _   __@
(_) / /@
   / / @
  / /  @
 / / _ @
/_/ (_)@
       @
       @@
        @
  ___   @
 ( _ )  @
 / _ \\/\\@
| (_>  <@
 \\___/\\/@
        @
        @@
 _ @
( )@
|/ @
 $ @
 $ @
 $ @
   @
   @@
  __@
 / /@
| | @
| | @
| | @
| | @
 \\_\\@
    @@
__  @
\\ \\ @
 | |@
 | |@
 | |@
 | |@
/_/ @
    @@
    _    @
 /\\| |/\\ @
 \\ \` ' / @
|_     _|@
 / , . \\ @
 \\/|_|\\/ @
         @
         @@
       @
   _   @
 _| |_ @
|_   _|@
  |_|  @
   $   @
       @
       @@
   @
   @
   @
   @
 _ @
( )@
|/ @
   @@
        @
        @
 ______ @
|______|@
    $   @
    $   @
        @
        @@
   @
   @
   @
   @
 _ @
(_)@
   @
   @@
     __@
    / /@
   / / @
  / /  @
 / /   @
/_/    @
       @
       @@
 _____ @
|  _  |@
| |/' |@
|  /| |@
\\ |_/ /@
 \\___/ @
       @
       @@
 __  @
/  | @
\`| | @
 | | @
_| |_@
\\___/@
     @
     @@
 _____ @
/ __  \\@
\`' / /'@
  / /  @
./ /___@
\\_____/@
       @
       @@
 _____ @
|____ |@
    / /@
  $ \\ \\@
.___/ /@
\\____/ @
       @
       @@
   ___ @
  /   |@
 / /| |@
/ /_| |@
\\___  |@
    |_/@
       @
       @@
 _____ @
|  ___|@
|___ \\ @
    \\ \\@
/\\__/ /@
\\____/ @
       @
       @@
  ____ @
 / ___|@
/ /___ @
| ___ \\@
| \\_/ |@
\\_____/@
       @
       @@
 ______@
|___  /@
  $/ / @
  / /  @
./ /   @
\\_/    @
       @
       @@
 _____ @
|  _  |@
 \\ V / @
 / _ \\ @
| |_| |@
\\_____/@
       @
       @@
 _____ @
|  _  |@
| |_| |@
\\____ |@
.___/ /@
\\____/ @
       @
       @@
   @
 _ @
(_)@
 $ @
 _ @
(_)@
   @
   @@
   @
 _ @
(_)@
 $ @
 _ @
( )@
|/ @
   @@
   __@
  / /@
 / / @
< <  @
 \\ \\ @
  \\_\\@
     @
     @@
        @
 ______ @
|______|@
 ______ @
|______|@
        @
        @
        @@
__   @
\\ \\  @
 \\ \\ @
  > >@
 / / @
/_/  @
     @
     @@
 ___  @
|__ \\ @
   ) |@
  / / @
 |_|  @
 (_)  @
      @
      @@
         @
   ____  @
  / __ \\ @
 / / _\` |@
| | (_| |@
 \\ \\__,_|@
  \\____/ @
         @@
  ___  @
 / _ \\ @
/ /_\\ \\@
|  _  |@
| | | |@
\\_| |_/@
       @
       @@
______ @
| ___ \\@
| |_/ /@
| ___ \\@
| |_/ /@
\\____/ @
       @
       @@
 _____ @
/  __ \\@
| /  \\/@
| |    @
| \\__/\\@
 \\____/@
       @
       @@
______ @
|  _  \\@
| | | |@
| | | |@
| |/ / @
|___/  @
       @
       @@
 _____ @
|  ___|@
| |__  @
|  __| @
| |___ @
\\____/ @
       @
       @@
______ @
|  ___|@
| |_   @
|  _|  @
| |    @
\\_|    @
       @
       @@
 _____ @
|  __ \\@
| |  \\/@
| | __ @
| |_\\ \\@
 \\____/@
       @
       @@
 _   _ @
| | | |@
| |_| |@
|  _  |@
| | | |@
\\_| |_/@
       @
       @@
 _____ @
|_   _|@
  | |  @
  | |  @
 _| |_ @
 \\___/ @
       @
       @@
   ___ @
  |_  |@
  $ | |@
    | |@
/\\__/ /@
\\____/ @
       @
       @@
 _   __@
| | / /@
| |/ / @
|    \\ @
| |\\  \\@
\\_| \\_/@
       @
       @@
 _     @
| | $  @
| | $  @
| |    @
| |____@
\\_____/@
       @
       @@
___  ___@
|  \\/  |@
| .  . |@
| |\\/| |@
| |  | |@
\\_|  |_/@
        @
        @@
 _   _ @
| \\ | |@
|  \\| |@
| . \` |@
| |\\  |@
\\_| \\_/@
       @
       @@
 _____ @
|  _  |@
| | | |@
| | | |@
\\ \\_/ /@
 \\___/ @
       @
       @@
______ @
| ___ \\@
| |_/ /@
|  __/ @
| |    @
\\_|    @
       @
       @@
 _____ @
|  _  |@
| | | |@
| | | |@
\\ \\/' /@
 \\_/\\_\\@
       @
       @@
______ @
| ___ \\@
| |_/ /@
|    / @
| |\\ \\ @
\\_| \\_|@
       @
       @@
 _____ @
/  ___|@
\\ \`--. @
 \`--. \\@
/\\__/ /@
\\____/ @
       @
       @@
 _____ @
|_   _|@
  | |  @
  | |  @
  | |  @
  \\_/  @
       @
       @@
 _   _ @
| | | |@
| | | |@
| | | |@
| |_| |@
 \\___/ @
       @
       @@
 _   _ @
| | | |@
| | | |@
| | | |@
\\ \\_/ /@
 \\___/ @
       @
       @@
 _    _ @
| |  | |@
| |  | |@
| |/\\| |@
\\  /\\  /@
 \\/  \\/ @
        @
        @@
__   __@
\\ \\ / /@
 \\ V / @
 /   \\ @
/ /^\\ \\@
\\/   \\/@
       @
       @@
__   __@
\\ \\ / /@
 \\ V / @
  \\ /  @
  | |  @
  \\_/  @
       @
       @@
 ______@
|___  /@
  $/ / @
  / /  @
./ /___@
\\_____/@
       @
       @@
 ___ @
|  _|@
| |  @
| |  @
| |  @
| |_ @
|___|@
     @@
__     @
\\ \\    @
 \\ \\   @
  \\ \\  @
   \\ \\ @
    \\_\\@
       @
       @@
 ___ @
|_  |@
  | |@
  | |@
  | |@
 _| |@
|___|@
     @@
 /\\ @
|/\\|@
  $ @
  $ @
  $ @
  $ @
    @
    @@
        @
        @
        @
        @
        @
    $   @
 ______ @
|______|@@
 _ @
( )@
 \\|@
 $ @
 $ @
 $ @
   @
   @@
       @
       @
  __ _ @
 / _\` |@
| (_| |@
 \\__,_|@
       @
       @@
 _     @
| |    @
| |__  @
| '_ \\ @
| |_) |@
|_.__/ @
       @
       @@
      @
      @
  ___ @
 / __|@
| (__ @
 \\___|@
      @
      @@
     _ @
    | |@
  __| |@
 / _\` |@
| (_| |@
 \\__,_|@
       @
       @@
      @
      @
  ___ @
 / _ \\@
|  __/@
 \\___|@
      @
      @@
  __ @
 / _|@
| |_ @
|  _|@
| |  @
|_|  @
     @
     @@
       @
       @
  __ _ @
 / _\` |@
| (_| |@
 \\__, |@
  __/ |@
 |___/ @@
 _     @
| |    @
| |__  @
| '_ \\ @
| | | |@
|_| |_|@
       @
       @@
 _ @
(_)@
 _ @
| |@
| |@
|_|@
   @
   @@
   _ @
  (_)@
   _ @
  | |@
  | |@
  | |@
 _/ |@
|__/ @@
 _    @
| |   @
| | __@
| |/ /@
|   < @
|_|\\_\\@
      @
      @@
 _ @
| |@
| |@
| |@
| |@
|_|@
   @
   @@
           @
           @
 _ __ ___  @
| '_ \` _ \\ @
| | | | | |@
|_| |_| |_|@
           @
           @@
       @
       @
 _ __  @
| '_ \\ @
| | | |@
|_| |_|@
       @
       @@
       @
       @
  ___  @
 / _ \\ @
| (_) |@
 \\___/ @
       @
       @@
       @
       @
 _ __  @
| '_ \\ @
| |_) |@
| .__/ @
| |    @
|_|    @@
       @
       @
  __ _ @
 / _\` |@
| (_| |@
 \\__, |@
    | |@
    |_|@@
      @
      @
 _ __ @
| '__|@
| |   @
|_|   @
      @
      @@
     @
     @
 ___ @
/ __|@
\\__ \\@
|___/@
     @
     @@
 _   @
| |  @
| |_ @
| __|@
| |_ @
 \\__|@
     @
     @@
       @
       @
 _   _ @
| | | |@
| |_| |@
 \\__,_|@
       @
       @@
       @
       @
__   __@
\\ \\ / /@
 \\ V / @
  \\_/  @
       @
       @@
          @
          @
__      __@
\\ \\ /\\ / /@
 \\ V  V / @
  \\_/\\_/  @
          @
          @@
      @
      @
__  __@
\\ \\/ /@
 >  < @
/_/\\_\\@
      @
      @@
       @
       @
 _   _ @
| | | |@
| |_| |@
 \\__, |@
  __/ |@
 |___/ @@
     @
     @
 ____@
|_  /@
 / / @
/___|@
     @
     @@
   __@
  / /@
 | | @
/ /  @
\\ \\  @
 | | @
  \\_\\@
     @@
 _ @
| |@
| |@
| |@
| |@
| |@
| |@
|_|@@
__   @
\\ \\  @
 | | @
  \\ \\@
  / /@
 | | @
/_/  @
     @@
 /\\/|@
|/\\/ @
  $  @
  $  @
  $  @
  $  @
     @
     @@
 _   _ @
(_)_(_)@
 / _ \\ @
/ /_\\ \\@
|  _  |@
\\_| |_/@
       @
       @@
 _   _ @
(_)_(_)@
|  _  |@
| | | |@
\\ \\_/ /@
 \\___/ @
       @
       @@
 _   _ @
(_) (_)@
| | | |@
| | | |@
| |_| |@
 \\___/ @
       @
       @@
 _   _ @
(_) (_)@
  __ _ @
 / _\` |@
| (_| |@
 \\__,_|@
       @
       @@
 _   _ @
(_) (_)@
  ___  @
 / _ \\ @
| (_) |@
 \\___/ @
       @
       @@
 _   _ @
(_) (_)@
 _   _ @
| | | |@
| |_| |@
 \\__,_|@
       @
       @@
  ___  @
 / _ \\ @
| | ) |@
| |< < @
| | ) |@
| ||_/ @
\\_|    @
       @@
`});var gi={};_t(gi,{default:()=>F$});var F$,xi=J_(()=>{F$=`flf2a$ 8 6 27 0 10 0 576
Lean by Glenn Chappell 4/93 -- based on various .sig's
Includes ISO Latin-1
figlet release 2.1 -- 12 Aug 1994
Permission is hereby given to modify this font, as long as the
modifier's name is placed on a comment line.

Modified by Paul Burton <solution@earthlink.net> 12/96 to include new parameter
supported by FIGlet and FIGWin.  May also be slightly modified for better use
of new full-width/kern/smush alternatives, but default output is NOT changed.

       $  $@
      $  $ @
     $  $  @
    $  $   @
   $  $    @
  $  $     @
 $  $      @
$  $       @@
       $$@
    _/ $ @
   _/ $  @
  _/ $   @
   $$    @
_/ $     @
 $$      @
         @@
   _/  _/ $@
  _/  _/ $ @
       $$  @
  $$       @
 $$        @
$$         @
           @
           @@
            $$ @
     _/  _/   $@
  _/_/_/_/_/ $ @
   _/  _/   $  @
_/_/_/_/_/ $   @
 _/  _/   $    @
      $$       @
               @@
         $$ @
      _/   $@
   _/_/_/ $ @
  _/_/   $  @
   _/_/ $   @
_/_/_/ $    @
 _/   $     @
  $$        @@
               $$@
    _/_/    _/ $ @
   _/_/  _/   $  @
      _/     $   @
   _/  _/_/ $    @
_/    _/_/ $     @
         $$      @
                 @@
        $$    @
     _/   $   @
  _/  _/     $@
   _/_/  _/ $ @
_/    _/   $  @
 _/_/  _/ $   @
        $$    @
              @@
       _/ $@
    _/   $ @
     $$    @
  $$       @
 $$        @
$$         @
           @
           @@
       _/ $@
    _/   $ @
   _/ $    @
  _/ $     @
 _/ $      @
_/   $     @
 _/ $      @
  $$       @@
      _/   $@
       _/ $ @
      _/ $  @
     _/ $   @
    _/ $    @
   _/ $     @
_/   $      @
 $$         @@
               $$@
    _/  _/  _/ $ @
     _/_/_/   $  @
  _/_/_/_/_/ $   @
   _/_/_/   $    @
_/  _/  _/ $     @
         $$      @
                 @@
         $$  @
      _/ $   @
     _/     $@
_/_/_/_/_/ $ @
   _/     $  @
  _/ $       @
   $$        @
             @@
        @
        @
        @
        @
      $$@
   _/ $ @
_/   $  @
 $$     @@
             @
             @
           $$@
_/_/_/_/_/ $ @
         $$  @
             @
             @
             @@
     @
     @
     @
     @
   $$@
_/ $ @
 $$  @
     @@
               $$@
            _/ $ @
         _/   $  @
      _/   $     @
   _/   $        @
_/   $           @
 $$              @
                 @@
        $$ @
     _/   $@
  _/  _/ $ @
 _/  _/ $  @
_/  _/ $   @
 _/   $    @
  $$       @
           @@
       $$@
    _/ $ @
 _/_/ $  @
  _/ $   @
 _/ $    @
_/ $     @
 $$      @
         @@
           $$ @
      _/_/   $@
   _/    _/ $ @
      _/   $  @
   _/     $   @
_/_/_/_/ $    @
       $$     @
              @@
           $$ @
    _/_/_/   $@
         _/ $ @
    _/_/   $  @
       _/ $   @
_/_/_/   $    @
     $$       @
              @@
         $$@
  _/  _/ $ @
 _/  _/   $@
_/_/_/_/ $ @
   _/   $  @
  _/ $     @
   $$      @
           @@
             $$@
    _/_/_/_/ $ @
   _/       $  @
  _/_/_/   $   @
       _/ $    @
_/_/_/   $     @
     $$        @
               @@
            $$@
     _/_/_/ $ @
  _/       $  @
 _/_/_/   $   @
_/    _/ $    @
 _/_/   $     @
    $$        @
              @@
             $$@
  _/_/_/_/_/ $ @
         _/ $  @
      _/   $   @
   _/   $      @
_/   $         @
 $$            @
               @@
          $$ @
     _/_/   $@
  _/    _/ $ @
   _/_/   $  @
_/    _/ $   @
 _/_/   $    @
    $$       @
             @@
           $$ @
      _/_/   $@
   _/    _/ $ @
    _/_/_/ $  @
       _/ $   @
_/_/_/   $    @
     $$       @
              @@
        @
      $$@
   _/ $ @
    $$  @
   $$   @
_/ $    @
 $$     @
        @@
           @
         $$@
      _/ $ @
       $$  @
      $$   @
   _/ $    @
_/   $     @
 $$        @@
         $$@
      _/ $ @
   _/   $  @
_/   $     @
 _/   $    @
  _/ $     @
   $$      @
           @@
               @
             $$@
  _/_/_/_/_/ $ @
           $$  @
_/_/_/_/_/ $   @
         $$    @
               @
               @@
       $$  @
    _/   $ @
     _/   $@
      _/ $ @
   _/   $  @
_/   $     @
 $$        @
           @@
         $$ @
    _/_/   $@
       _/ $ @
  _/_/   $  @
     $$     @
_/ $        @
 $$         @
            @@
                   $$ @
        _/_/_/_/_/   $@
     _/          _/ $ @
  _/    _/_/_/  _/ $  @
 _/  _/    _/  _/ $   @
_/    _/_/_/_/   $    @
 _/             $     @
  _/_/_/_/_/_/ $      @@
           $$ @
      _/_/   $@
   _/    _/ $ @
  _/_/_/_/ $  @
 _/    _/ $   @
_/    _/ $    @
       $$     @
              @@
           $$ @
    _/_/_/   $@
   _/    _/ $ @
  _/_/_/   $  @
 _/    _/ $   @
_/_/_/   $    @
     $$       @
              @@
            $$@
     _/_/_/ $ @
  _/       $  @
 _/   $       @
_/       $    @
 _/_/_/ $     @
      $$      @
              @@
           $$ @
    _/_/_/   $@
   _/    _/ $ @
  _/    _/ $  @
 _/    _/ $   @
_/_/_/   $    @
     $$       @
              @@
             $$@
    _/_/_/_/ $ @
   _/       $  @
  _/_/_/ $     @
 _/       $    @
_/_/_/_/ $     @
       $$      @
               @@
             $$@
    _/_/_/_/ $ @
   _/       $  @
  _/_/_/ $     @
 _/     $      @
_/ $           @
 $$            @
               @@
            $$@
     _/_/_/ $ @
  _/       $  @
 _/  _/_/ $   @
_/    _/ $    @
 _/_/_/ $     @
      $$      @
              @@
             $$@
    _/    _/ $ @
   _/    _/ $  @
  _/_/_/_/ $   @
 _/    _/ $    @
_/    _/ $     @
       $$      @
               @@
           $$@
    _/_/_/ $ @
     _/   $  @
    _/ $     @
   _/   $    @
_/_/_/ $     @
     $$      @
             @@
            $$@
         _/ $ @
        _/ $  @
       _/ $   @
_/    _/ $    @
 _/_/   $     @
    $$        @
              @@
             $$@
    _/    _/ $ @
   _/  _/   $  @
  _/_/   $     @
 _/  _/   $    @
_/    _/ $     @
       $$      @
               @@
       $$  @
    _/ $   @
   _/ $    @
  _/ $     @
 _/       $@
_/_/_/_/ $ @
       $$  @
           @@
               $$@
    _/      _/ $ @
   _/_/  _/_/ $  @
  _/  _/  _/ $   @
 _/      _/ $    @
_/      _/ $     @
         $$      @
                 @@
               $$@
    _/      _/ $ @
   _/_/    _/ $  @
  _/  _/  _/ $   @
 _/    _/_/ $    @
_/      _/ $     @
         $$      @
                 @@
          $$ @
     _/_/   $@
  _/    _/ $ @
 _/    _/ $  @
_/    _/ $   @
 _/_/   $    @
    $$       @
             @@
           $$ @
    _/_/_/   $@
   _/    _/ $ @
  _/_/_/   $  @
 _/     $     @
_/ $          @
 $$           @
              @@
          $$ @
     _/_/   $@
  _/    _/ $ @
 _/  _/_/ $  @
_/    _/   $ @
 _/_/  _/ $  @
        $$   @
             @@
           $$ @
    _/_/_/   $@
   _/    _/ $ @
  _/_/_/   $  @
 _/    _/ $   @
_/    _/ $    @
       $$     @
              @@
             $$@
      _/_/_/ $ @
   _/       $  @
    _/_/   $   @
       _/ $    @
_/_/_/   $     @
     $$        @
               @@
           $$@
_/_/_/_/_/ $ @
   _/     $  @
  _/ $       @
 _/ $        @
_/ $         @
 $$          @
             @@
            $$@
   _/    _/ $ @
  _/    _/ $  @
 _/    _/ $   @
_/    _/ $    @
 _/_/   $     @
    $$        @
              @@
             $$@
  _/      _/ $ @
 _/      _/ $  @
_/      _/ $   @
 _/  _/   $    @
  _/   $       @
   $$          @
               @@
                 $$@
  _/          _/ $ @
 _/          _/ $  @
_/    _/    _/ $   @
 _/  _/  _/   $    @
  _/  _/   $       @
       $$          @
                   @@
               $$@
    _/      _/ $ @
     _/  _/   $  @
      _/   $     @
   _/  _/   $    @
_/      _/ $     @
         $$      @
                 @@
           $$@
_/      _/ $ @
 _/  _/   $  @
  _/   $     @
 _/ $        @
_/ $         @
 $$          @
             @@
               $$@
    _/_/_/_/_/ $ @
         _/   $  @
      _/   $     @
   _/       $    @
_/_/_/_/_/ $     @
         $$      @
                 @@
      _/_/ $@
     _/   $ @
    _/ $    @
   _/ $     @
  _/ $      @
 _/   $     @
_/_/ $      @
   $$       @@
   $$    @
_/   $   @
 _/   $  @
  _/   $ @
   _/   $@
    _/ $ @
     $$  @
         @@
      _/_/ $@
       _/ $ @
      _/ $  @
     _/ $   @
    _/ $    @
   _/ $     @
_/_/ $      @
   $$       @@
     _/   $@
  _/  _/ $ @
       $$  @
  $$       @
 $$        @
$$         @
           @
           @@
             @
             @
             @
             @
             @
      $$     @
           $$@
_/_/_/_/_/ $ @@
   _/   $@
    _/ $ @
     $$  @
  $$     @
 $$      @
$$       @
         @
         @@
             @
           $$@
    _/_/_/ $ @
 _/    _/ $  @
_/    _/ $   @
 _/_/_/ $    @
      $$     @
             @@
       $$    @
    _/     $ @
   _/_/_/   $@
  _/    _/ $ @
 _/    _/ $  @
_/_/_/   $   @
     $$      @
             @@
             @
           $$@
    _/_/_/ $ @
 _/       $  @
_/       $   @
 _/_/_/ $    @
      $$     @
             @@
            $$@
         _/ $ @
    _/_/_/ $  @
 _/    _/ $   @
_/    _/ $    @
 _/_/_/ $     @
      $$      @
              @@
            @
         $$ @
    _/_/   $@
 _/_/_/_/ $ @
_/       $  @
 _/_/_/ $   @
      $$    @
            @@
           $$@
      _/_/ $ @
   _/     $  @
_/_/_/_/     @
 _/     $    @
_/ $         @
 $$          @
             @@
              @
            $$@
     _/_/_/ $ @
  _/    _/ $  @
 _/    _/ $   @
  _/_/_/ $    @
     _/ $     @
_/_/   $      @@
       $$    @
    _/     $ @
   _/_/_/   $@
  _/    _/ $ @
 _/    _/ $  @
_/    _/ $   @
       $$    @
             @@
       $$@
    _/ $ @
     $$  @
  _/ $   @
 _/ $    @
_/ $     @
 $$      @
         @@
           $$@
        _/ $ @
         $$  @
      _/ $   @
     _/ $    @
    _/ $     @
   _/ $      @
_/   $       @@
       $$   @
    _/     $@
   _/  _/ $ @
  _/_/   $  @
 _/  _/   $ @
_/    _/ $  @
       $$   @
            @@
       $$@
    _/ $ @
   _/ $  @
  _/ $   @
 _/ $    @
_/ $     @
 $$      @
         @@
                   @
                $$ @
   _/_/_/  _/_/   $@
  _/    _/    _/ $ @
 _/    _/    _/ $  @
_/    _/    _/ $   @
             $$    @
                   @@
             @
          $$ @
   _/_/_/   $@
  _/    _/ $ @
 _/    _/ $  @
_/    _/ $   @
       $$    @
             @@
            @
         $$ @
    _/_/   $@
 _/    _/ $ @
_/    _/ $  @
 _/_/   $   @
    $$      @
            @@
               @
            $$ @
     _/_/_/   $@
    _/    _/ $ @
   _/    _/ $  @
  _/_/_/   $   @
 _/     $      @
_/ $           @@
             @
           $$@
    _/_/_/ $ @
 _/    _/ $  @
_/    _/ $   @
 _/_/_/ $    @
    _/ $     @
   _/ $      @@
              @
            $$@
   _/  _/_/ $ @
  _/_/     $  @
 _/   $       @
_/ $          @
 $$           @
              @@
              @
            $$@
     _/_/_/ $ @
  _/_/     $  @
     _/_/ $   @
_/_/_/   $    @
     $$       @
              @@
      $$   @
   _/     $@
_/_/_/_/   @
 _/     $  @
_/     $   @
 _/_/ $    @
    $$     @
           @@
             @
           $$@
  _/    _/ $ @
 _/    _/ $  @
_/    _/ $   @
 _/_/_/ $    @
      $$     @
             @@
              @
            $$@
 _/      _/ $ @
_/      _/ $  @
 _/  _/   $   @
  _/   $      @
   $$         @
              @@
                      @
                    $$@
 _/      _/      _/ $ @
_/      _/      _/ $  @
 _/  _/  _/  _/   $   @
  _/      _/   $      @
           $$         @
                      @@
              @
            $$@
   _/    _/ $ @
    _/_/   $  @
 _/    _/ $   @
_/    _/ $    @
       $$     @
              @@
              @
            $$@
   _/    _/ $ @
  _/    _/ $  @
 _/    _/ $   @
  _/_/_/ $    @
     _/ $     @
_/_/   $      @@
              @
            $$@
   _/_/_/_/ $ @
      _/   $  @
   _/     $   @
_/_/_/_/ $    @
       $$     @
              @@
       _/ $@
    _/   $ @
   _/   $  @
_/   $     @
 _/   $    @
_/   $     @
 _/ $      @
  $$       @@
       _/ $@
      _/ $ @
     _/ $  @
    _/ $   @
   _/ $    @
  _/ $     @
 _/ $      @
_/ $       @@
      _/   $ @
       _/   $@
      _/   $ @
       _/ $  @
    _/   $   @
   _/   $    @
_/   $       @
 $$          @@
   _/  _/ $@
_/  _/   $ @
     $$    @
  $$       @
 $$        @
$$         @
           @
           @@
     _/    _/ $@
            $$ @
     _/_/   $  @
  _/    _/ $   @
 _/_/_/_/ $    @
_/    _/ $     @
       $$      @
               @@
    _/    _/ $@
           $$ @
    _/_/   $  @
 _/    _/ $   @
_/    _/ $    @
 _/_/   $     @
    $$        @
              @@
    _/    _/ $@
           $$ @
  _/    _/ $  @
 _/    _/ $   @
_/    _/ $    @
 _/_/   $     @
    $$        @
              @@
    _/    _/ $@
           $$ @
    _/_/_/ $  @
 _/    _/ $   @
_/    _/ $    @
 _/_/_/ $     @
      $$      @
              @@
    _/    _/ $@
           $$ @
    _/_/   $  @
 _/    _/ $   @
_/    _/ $    @
 _/_/   $     @
    $$        @
              @@
    _/    _/ $@
           $$ @
  _/    _/ $  @
 _/    _/ $   @
_/    _/ $    @
 _/_/_/ $     @
      $$      @
              @@
            $$ @
       _/_/   $@
    _/    _/ $ @
   _/  _/   $  @
  _/    _/ $   @
 _/  _/   $    @
_/     $       @
 $$            @@
160  NO-BREAK SPACE
       $  $@
      $  $ @
     $  $  @
    $  $   @
   $  $    @
  $  $     @
 $  $      @
$  $       @@
161  INVERTED EXCLAMATION MARK
       $$@
    _/ $ @
     $$  @
  _/ $   @
 _/ $    @
_/ $     @
 $$      @
         @@
162  CENT SIGN
          $$ @
       _/   $@
    _/_/_/ $ @
 _/  _/   $  @
_/  _/   $   @
 _/_/_/ $    @
  _/   $     @
   $$        @@
163  POUND SIGN
              $$ @
         _/_/   $@
      _/    _/ $ @
   _/_/_/     $  @
    _/         $ @
 _/_/_/    _/ $  @
_/_/  _/_/   $   @
                 @@
164  CURRENCY SIGN
                  $$@
     _/        _/ $ @
      _/_/_/_/   $  @
     _/    _/ $     @
    _/    _/ $      @
   _/_/_/_/   $     @
_/        _/ $      @
           $$       @@
165  YEN SIGN
               $$@
    _/      _/ $ @
     _/  _/   $  @
  _/_/_/_/_/ $   @
     _/     $    @
_/_/_/_/_/ $     @
   _/     $      @
    $$           @@
166  BROKEN BAR
       _/ $@
      _/ $ @
     _/ $  @
      $$   @
     $$    @
  _/ $     @
 _/ $      @
_/ $       @@
167  SECTION SIGN
        _/_/ $@
     _/     $ @
      _/   $  @
   _/  _/ $   @
    _/   $    @
     _/ $     @
_/_/   $      @
   $$         @@
168  DIAERESIS
     _/    _/ $@
            $$ @
   $      $    @
  $      $     @
 $      $      @
$      $       @
               @
               @@
169  COPYRIGHT SIGN
         _/_/_/_/   $ @
      _/        _/   $@
   _/    _/_/_/  _/ $ @
  _/  _/        _/ $  @
 _/  _/        _/ $   @
_/    _/_/_/  _/ $    @
 _/        _/   $     @
  _/_/_/_/   $        @@
170  FEMININE ORDINAL INDICATOR
             $$@
      _/_/_/ $ @
   _/    _/ $  @
    _/_/_/ $   @
         $$    @
_/_/_/_/ $     @
               @
               @@
171  LEFT-POINTING DOUBLE ANGLE QUOTATION MARK
             $$@
      _/  _/ $ @
   _/  _/   $  @
_/  _/   $     @
 _/  _/   $    @
  _/  _/ $     @
       $$      @
               @@
172  NOT SIGN
             @
             @
           $$@
_/_/_/_/_/ $ @
       _/ $  @
        $$   @
             @
             @@
173  SOFT HYPHEN
           @
           @
         $$@
_/_/_/_/ $ @
       $$  @
  $$       @
           @
           @@
174  REGISTERED SIGN
         _/_/_/_/   $ @
      _/        _/   $@
   _/  _/_/_/    _/ $ @
  _/  _/    _/  _/ $  @
 _/  _/_/_/    _/ $   @
_/  _/    _/  _/ $    @
 _/        _/   $     @
  _/_/_/_/   $        @@
175  MACRON
 _/_/_/_/_/ $@
          $$ @
   $$        @
  $$         @
 $$          @
$$           @
             @
             @@
176  DEGREE SIGN
     _/   $@
  _/  _/ $ @
   _/   $  @
    $$     @
 $$        @
$$         @
           @
           @@
177  PLUS-MINUS SIGN
           $$  @
        _/ $   @
       _/     $@
  _/_/_/_/_/ $ @
     _/     $  @
_/_/_/_/_/ $   @
         $$    @
               @@
178  SUPERSCRIPT TWO
        $$ @
   _/_/   $@
      _/ $ @
   _/   $  @
_/_/_/ $   @
     $$    @
           @
           @@
179  SUPERSCRIPT THREE
          $$@
   _/_/_/ $ @
    _/   $  @
     _/ $   @
_/_/   $    @
   $$       @
            @
            @@
180  ACUTE ACCENT
       _/ $@
    _/   $ @
     $$    @
  $$       @
 $$        @
$$         @
           @
           @@
181  MICRO SIGN
                @
              $$@
     _/    _/ $ @
    _/    _/ $  @
   _/    _/ $   @
  _/_/_/_/ $    @
 _/       $     @
_/ $            @@
182  PILCROW SIGN
            $$@
   _/_/_/_/ $ @
_/_/_/  _/ $  @
 _/_/  _/ $   @
  _/  _/ $    @
 _/  _/ $     @
      $$      @
              @@
183  MIDDLE DOT
       @
       @
     $$@
  _/ $ @
   $$  @
$$     @
       @
       @@
184  CEDILLA
        @
        @
        @
        @
        @
      $$@
   _/ $ @
_/_/ $  @@
185  SUPERSCRIPT ONE
      $$@
   _/ $ @
_/_/ $  @
 _/ $   @
_/ $    @
 $$     @
        @
        @@
186  MASCULINE ORDINAL INDICATOR
           $$ @
      _/_/   $@
   _/    _/ $ @
    _/_/   $  @
         $$   @
_/_/_/_/ $    @
              @
              @@
187  RIGHT-POINTING DOUBLE ANGLE QUOTATION MARK
           $$  @
    _/  _/   $ @
     _/  _/   $@
      _/  _/ $ @
   _/  _/   $  @
_/  _/   $     @
     $$        @
               @@
188  VULGAR FRACTION ONE QUARTER
                $$     @
   _/        _/       $@
_/_/      _/  _/  _/ $ @
 _/    _/    _/  _/   $@
_/  _/      _/_/_/_/ $ @
 _/            _/   $  @
                $$     @
                       @@
189  VULGAR FRACTION ONE HALF
                $$    @
   _/        _/     $ @
_/_/      _/  _/_/   $@
 _/    _/        _/ $ @
_/  _/        _/   $  @
 _/        _/_/_/ $   @
                $$    @
                      @@
190  VULGAR FRACTION THREE QUARTERS
                  $$     @
   _/_/_/      _/       $@
    _/      _/  _/  _/ $ @
     _/  _/    _/  _/   $@
_/_/  _/      _/_/_/_/ $ @
   _/            _/   $  @
                  $$     @
                         @@
191  INVERTED QUESTION MARK
          $$@
       _/ $ @
        $$  @
   _/_/ $   @
_/     $    @
 _/_/ $     @
    $$      @
            @@
192  LATIN CAPITAL LETTER A WITH GRAVE
       _/   $@
        _/ $ @
     _/_/   $@
  _/    _/ $ @
 _/_/_/_/ $  @
_/    _/ $   @
       $$    @
             @@
193  LATIN CAPITAL LETTER A WITH ACUTE
         _/ $@
      _/   $ @
     _/_/   $@
  _/    _/ $ @
 _/_/_/_/ $  @
_/    _/ $   @
       $$    @
             @@
194  LATIN CAPITAL LETTER A WITH CIRCUMFLEX
       _/_/   $@
    _/    _/ $ @
           $$  @
    _/_/   $   @
 _/_/_/_/ $    @
_/    _/ $     @
       $$      @
               @@
195  LATIN CAPITAL LETTER A WITH TILDE
       _/  _/ $@
    _/  _/   $ @
         $$    @
    _/_/   $   @
 _/_/_/_/ $    @
_/    _/ $     @
       $$      @
               @@
196  LATIN CAPITAL LETTER A WITH DIAERESIS
     _/    _/ $@
            $$ @
     _/_/   $  @
  _/    _/ $   @
 _/_/_/_/ $    @
_/    _/ $     @
       $$      @
               @@
197  LATIN CAPITAL LETTER A WITH RING ABOVE
       _/_/   $@
    _/    _/ $ @
     _/_/   $  @
  _/    _/ $   @
 _/_/_/_/ $    @
_/    _/ $     @
       $$      @
               @@
198  LATIN CAPITAL LETTER AE
                   $$@
      _/_/_/_/_/_/ $ @
   _/    _/       $  @
  _/_/_/_/_/_/ $     @
 _/    _/       $    @
_/    _/_/_/_/ $     @
             $$      @
                     @@
199  LATIN CAPITAL LETTER C WITH CEDILLA
             $$@
      _/_/_/ $ @
   _/       $  @
  _/   $       @
 _/       $    @
  _/_/_/ $     @
   _/   $      @
_/_/ $         @@
200  LATIN CAPITAL LETTER E WITH GRAVE
       _/   $ @
        _/   $@
   _/_/_/_/ $ @
  _/_/_/ $    @
 _/       $   @
_/_/_/_/ $    @
       $$     @
              @@
201  LATIN CAPITAL LETTER E WITH ACUTE
         _/ $ @
      _/     $@
   _/_/_/_/ $ @
  _/_/_/ $    @
 _/       $   @
_/_/_/_/ $    @
       $$     @
              @@
202  LATIN CAPITAL LETTER E WITH CIRCUMFLEX
       _/_/   $@
    _/    _/ $ @
   _/_/_/_/ $  @
  _/_/_/ $     @
 _/       $    @
_/_/_/_/ $     @
       $$      @
               @@
203  LATIN CAPITAL LETTER E WITH DIAERESIS
     _/    _/ $@
            $$ @
   _/_/_/_/ $  @
  _/_/_/ $     @
 _/       $    @
_/_/_/_/ $     @
       $$      @
               @@
204  LATIN CAPITAL LETTER I WITH GRAVE
     _/   $ @
      _/   $@
   _/_/_/ $ @
    _/   $  @
   _/   $   @
_/_/_/ $    @
     $$     @
            @@
205  LATIN CAPITAL LETTER I WITH ACUTE
         _/ $@
      _/   $ @
   _/_/_/ $  @
    _/   $   @
   _/   $    @
_/_/_/ $     @
     $$      @
             @@
206  LATIN CAPITAL LETTER I WITH CIRCUMFLEX
       _/   $@
    _/  _/ $ @
   _/_/_/ $  @
    _/   $   @
   _/   $    @
_/_/_/ $     @
     $$      @
             @@
207  LATIN CAPITAL LETTER I WITH DIAERESIS
     _/  _/ $@
          $$ @
   _/_/_/ $  @
    _/   $   @
   _/   $    @
_/_/_/ $     @
     $$      @
             @@
208  LATIN CAPITAL LETTER ETH
           $$ @
    _/_/_/   $@
   _/    _/ $ @
_/_/_/  _/ $  @
 _/    _/ $   @
_/_/_/   $    @
     $$       @
              @@
209  LATIN CAPITAL LETTER N WITH TILDE
       _/  _/ $@
    _/  _/   $ @
   _/    _/ $  @
  _/_/  _/ $   @
 _/  _/_/ $    @
_/    _/ $     @
       $$      @
               @@
210  LATIN CAPITAL LETTER O WITH GRAVE
      _/   $@
       _/ $ @
    _/_/   $@
 _/    _/ $ @
_/    _/ $  @
 _/_/   $   @
    $$      @
            @@
211  LATIN CAPITAL LETTER O WITH ACUTE
        _/ $@
     _/   $ @
    _/_/   $@
 _/    _/ $ @
_/    _/ $  @
 _/_/   $   @
    $$      @
            @@
212  LATIN CAPITAL LETTER O WITH CIRCUMFLEX
      _/_/   $@
   _/    _/ $ @
    _/_/   $  @
 _/    _/ $   @
_/    _/ $    @
 _/_/   $     @
    $$        @
              @@
213  LATIN CAPITAL LETTER O WITH TILDE
      _/  _/ $@
   _/  _/   $ @
    _/_/   $  @
 _/    _/ $   @
_/    _/ $    @
 _/_/   $     @
    $$        @
              @@
214  LATIN CAPITAL LETTER O WITH DIAERESIS
    _/    _/ $@
           $$ @
    _/_/   $  @
 _/    _/ $   @
_/    _/ $    @
 _/_/   $     @
    $$        @
              @@
215  MULTIPLICATION SIGN
           @
         $$@
  _/  _/ $ @
   _/   $  @
_/  _/ $   @
     $$    @
           @
           @@
216  LATIN CAPITAL LETTER O WITH STROKE
               $$@
      _/_/_/_/ $ @
   _/    _/_/ $  @
  _/  _/  _/ $   @
 _/_/    _/ $    @
_/_/_/_/   $     @
       $$        @
                 @@
217  LATIN CAPITAL LETTER U WITH GRAVE
      _/   $@
       _/ $ @
          $$@
 _/    _/ $ @
_/    _/ $  @
 _/_/   $   @
    $$      @
            @@
218  LATIN CAPITAL LETTER U WITH ACUTE
        _/ $@
     _/   $ @
          $$@
 _/    _/ $ @
_/    _/ $  @
 _/_/   $   @
    $$      @
            @@
219  LATIN CAPITAL LETTER U WITH CIRCUMFLEX
      _/_/   $@
   _/    _/ $ @
          $$  @
 _/    _/ $   @
_/    _/ $    @
 _/_/   $     @
    $$        @
              @@
220  LATIN CAPITAL LETTER U WITH DIAERESIS
    _/    _/ $@
           $$ @
  _/    _/ $  @
 _/    _/ $   @
_/    _/ $    @
 _/_/   $     @
    $$        @
              @@
221  LATIN CAPITAL LETTER Y WITH ACUTE
        _/ $ @
     _/     $@
_/      _/ $ @
 _/  _/   $  @
  _/   $     @
 _/ $        @
  $$         @
             @@
222  LATIN CAPITAL LETTER THORN
       $$    @
    _/     $ @
   _/_/_/   $@
  _/    _/ $ @
 _/_/_/   $  @
_/     $     @
 $$          @
             @@
223  LATIN SMALL LETTER SHARP S
            $$ @
       _/_/   $@
    _/    _/ $ @
   _/  _/   $  @
  _/    _/ $   @
 _/  _/   $    @
_/     $       @
 $$            @@
224  LATIN SMALL LETTER A WITH GRAVE
      _/   $@
       _/ $ @
          $$@
   _/_/_/ $ @
_/    _/ $  @
 _/_/_/ $   @
      $$    @
            @@
225  LATIN SMALL LETTER A WITH ACUTE
          _/ $@
       _/   $ @
          $$  @
   _/_/_/ $   @
_/    _/ $    @
 _/_/_/ $     @
      $$      @
              @@
226  LATIN SMALL LETTER A WITH CIRCUMFLEX
        _/   $@
     _/  _/ $ @
          $$  @
   _/_/_/ $   @
_/    _/ $    @
 _/_/_/ $     @
      $$      @
              @@
227  LATIN SMALL LETTER A WITH TILDE
      _/  _/ $@
   _/  _/   $ @
          $$  @
   _/_/_/ $   @
_/    _/ $    @
 _/_/_/ $     @
      $$      @
              @@
228  LATIN SMALL LETTER A WITH DIAERESIS
    _/    _/ $@
           $$ @
    _/_/_/ $  @
 _/    _/ $   @
_/    _/ $    @
 _/_/_/ $     @
      $$      @
              @@
229  LATIN SMALL LETTER A WITH RING ABOVE
        _/   $@
     _/  _/ $ @
      _/   $  @
   _/_/_/ $   @
_/    _/ $    @
 _/_/_/ $     @
      $$      @
              @@
230  LATIN SMALL LETTER AE
                    @
                 $$ @
    _/_/_/  _/_/   $@
 _/    _/_/_/_/_/ $ @
_/    _/_/       $  @
 _/_/_/  _/_/_/ $   @
              $$    @
                    @@
231  LATIN SMALL LETTER C WITH CEDILLA
              @
            $$@
     _/_/_/ $ @
  _/       $  @
 _/       $   @
  _/_/_/ $    @
   _/   $     @
_/_/ $        @@
232  LATIN SMALL LETTER E WITH GRAVE
      _/     $@
       _/ $   @
    _/_/   $  @
 _/_/_/_/ $   @
_/       $    @
 _/_/_/ $     @
      $$      @
              @@
233  LATIN SMALL LETTER E WITH ACUTE
          _/ $@
       _/   $ @
    _/_/   $  @
 _/_/_/_/ $   @
_/       $    @
 _/_/_/ $     @
      $$      @
              @@
234  LATIN SMALL LETTER E WITH CIRCUMFLEX
      _/_/   $@
   _/    _/ $ @
    _/_/   $  @
 _/_/_/_/ $   @
_/       $    @
 _/_/_/ $     @
      $$      @
              @@
235  LATIN SMALL LETTER E WITH DIAERESIS
    _/    _/ $@
           $$ @
    _/_/   $  @
 _/_/_/_/ $   @
_/       $    @
 _/_/_/ $     @
      $$      @
              @@
236  LATIN SMALL LETTER I WITH GRAVE
   _/   $@
    _/ $ @
     $$  @
  _/ $   @
 _/ $    @
_/ $     @
 $$      @
         @@
237  LATIN SMALL LETTER I WITH ACUTE
       _/ $@
    _/   $ @
     $$    @
  _/ $     @
 _/ $      @
_/ $       @
 $$        @
           @@
238  LATIN SMALL LETTER I WITH CIRCUMFLEX
     _/   $@
  _/  _/ $ @
       $$  @
  _/ $     @
 _/ $      @
_/ $       @
 $$        @
           @@
239  LATIN SMALL LETTER I WITH DIAERESIS
   _/  _/ $@
        $$ @
   _/ $    @
  _/ $     @
 _/ $      @
_/ $       @
 $$        @
           @@
240  LATIN SMALL LETTER ETH
    _/  _/ $@
     _/   $ @
  _/  _/   $@
   _/_/_/ $ @
_/    _/ $  @
 _/_/   $   @
    $$      @
            @@
241  LATIN SMALL LETTER N WITH TILDE
       _/  _/ $@
    _/  _/   $ @
         $$    @
  _/_/_/   $   @
 _/    _/ $    @
_/    _/ $     @
       $$      @
               @@
242  LATIN SMALL LETTER O WITH GRAVE
      _/   $@
       _/ $ @
        $$  @
   _/_/   $ @
_/    _/ $  @
 _/_/   $   @
    $$      @
            @@
243  LATIN SMALL LETTER O WITH ACUTE
        _/ $@
     _/   $ @
        $$  @
   _/_/   $ @
_/    _/ $  @
 _/_/   $   @
    $$      @
            @@
244  LATIN SMALL LETTER O WITH CIRCUMFLEX
      _/_/   $@
   _/    _/ $ @
          $$  @
   _/_/   $   @
_/    _/ $    @
 _/_/   $     @
    $$        @
              @@
245  LATIN SMALL LETTER O WITH TILDE
      _/_/_/ $@
   _/  _/   $ @
        $$    @
   _/_/   $   @
_/    _/ $    @
 _/_/   $     @
    $$        @
              @@
246  LATIN SMALL LETTER O WITH DIAERESIS
    _/    _/ $@
           $$ @
    _/_/   $  @
 _/    _/ $   @
_/    _/ $    @
 _/_/   $     @
    $$        @
              @@
247  DIVISION SIGN
         $$  @
      _/ $   @
           $$@
_/_/_/_/_/ $ @
         $$  @
  _/ $       @
   $$        @
             @@
248  LATIN SMALL LETTER O WITH STROKE
              @
            $$@
     _/_/_/ $ @
  _/  _/_/ $  @
 _/_/  _/ $   @
_/_/_/   $    @
     $$       @
              @@
249  LATIN SMALL LETTER U WITH GRAVE
    _/   $  @
     _/ $   @
          $$@
 _/    _/ $ @
_/    _/ $  @
 _/_/_/ $   @
      $$    @
            @@
250  LATIN SMALL LETTER U WITH ACUTE
          _/ $@
       _/   $ @
          $$  @
 _/    _/ $   @
_/    _/ $    @
 _/_/_/ $     @
      $$      @
              @@
251  LATIN SMALL LETTER U WITH CIRCUMFLEX
      _/_/   $@
   _/    _/ $ @
          $$  @
 _/    _/ $   @
_/    _/ $    @
 _/_/_/ $     @
      $$      @
              @@
252  LATIN SMALL LETTER U WITH DIAERESIS
    _/    _/ $@
           $$ @
  _/    _/ $  @
 _/    _/ $   @
_/    _/ $    @
 _/_/_/ $     @
      $$      @
              @@
253  LATIN SMALL LETTER Y WITH ACUTE
         _/ $@
      _/   $ @
           $$@
  _/    _/ $ @
 _/    _/ $  @
  _/_/_/ $   @
     _/ $    @
_/_/   $     @@
254  LATIN SMALL LETTER THORN
         $$    @
      _/     $ @
     _/_/_/   $@
    _/    _/ $ @
   _/    _/ $  @
  _/_/_/   $   @
 _/     $      @
_/ $           @@
255  LATIN SMALL LETTER Y WITH DIAERESIS
     _/    _/ $@
            $$ @
   _/    _/ $  @
  _/    _/ $   @
 _/    _/ $    @
  _/_/_/ $     @
     _/ $      @
_/_/   $       @@
`});var Ni={};_t(Ni,{default:()=>G$});var G$,Ci=J_(()=>{G$=`flf2a$ 4 3 10 0 10 0 1920
Mini by Glenn Chappell 4/93
Includes ISO Latin-1
figlet release 2.1 -- 12 Aug 1994
Permission is hereby given to modify this font, as long as the
modifier's name is placed on a comment line.

Modified by Paul Burton <solution@earthlink.net> 12/96 to include new parameter
supported by FIGlet and FIGWin.  May also be slightly modified for better use
of new full-width/kern/smush alternatives, but default output is NOT changed.

$$@
$$@
$$@
$$@@
   @
 |$@
 o$@
   @@
    @
 ||$@
    @
    @@
       @
 -|-|-$@
 -|-|-$@
       @@
   _$@
 (|$ @
 _|)$@
     @@
    @
 O/$@
 /O$@
    @@
     @
 ()$ @
 (_X$@
     @@
   @
 /$@
   @
   @@
    @
  /$@
 |$ @
  \\$@@
    @
 \\$ @
  |$@
 /$ @@
     @
 \\|/$@
 /|\\$@
     @@
     @
 _|_$@
  |$ @
     @@
   @
   @
 o$@
 /$@@
    @
 __$@
    @
    @@
   @
   @
 o$@
   @@
    @
  /$@
 /$ @
    @@
  _$ @
 / \\$@
 \\_/$@
     @@
    @
 /|$@
  |$@
    @@
 _$ @
  )$@
 /_$@
    @@
 _$ @
 _)$@
 _)$@
    @@
      @
 |_|_$@
   |$ @
      @@
  _$ @
 |_$ @
  _)$@
     @@
  _$ @
 |_$ @
 |_)$@
     @@
 __$@
  /$@
 /$ @
    @@
  _$ @
 (_)$@
 (_)$@
     @@
  _$ @
 (_|$@
   |$@
     @@
   @
 o$@
 o$@
   @@
   @
 o$@
 o$@
 /$@@
   @
 /$@
 \\$@
   @@
    @
 --$@
 --$@
    @@
   @
 \\$@
 /$@
   @@
 _$ @
  )$@
 o$ @
    @@
   __$ @
  /  \\$@
 | (|/$@
  \\__$ @@
      @
  /\\$ @
 /--\\$@
      @@
  _$ @
 |_)$@
 |_)$@
     @@
  _$@
 /$ @
 \\_$@
    @@
  _$ @
 | \\$@
 |_/$@
     @@
  _$@
 |_$@
 |_$@
    @@
  _$@
 |_$@
 |$ @
    @@
  __$@
 /__$@
 \\_|$@
     @@
     @
 |_|$@
 | |$@
     @@
 ___$@
  |$ @
 _|_$@
     @@
     @
   |$@
 \\_|$@
     @@
    @
 |/$@
 |\\$@
    @@
    @
 |$ @
 |_$@
    @@
      @
 |\\/|$@
 |  |$@
      @@
      @
 |\\ |$@
 | \\|$@
      @@
  _$ @
 / \\$@
 \\_/$@
     @@
  _$ @
 |_)$@
 |$  @
     @@
  _$ @
 / \\$@
 \\_X$@
     @@
  _$ @
 |_)$@
 | \\$@
     @@
  __$@
 (_$ @
 __)$@
     @@
 ___$@
  |$ @
  |$ @
     @@
     @
 | |$@
 |_|$@
     @@
      @
 \\  /$@
  \\/$ @
      @@
        @
 \\    /$@
  \\/\\/$ @
        @@
    @
 \\/$@
 /\\$@
    @@
     @
 \\_/$@
  |$ @
     @@
 __$@
  /$@
 /_$@
    @@
  _$@
 |$ @
 |_$@
    @@
    @
 \\$ @
  \\$@
    @@
 _$ @
  |$@
 _|$@
    @@
 /\\$@
    @
    @
    @@
    @
    @
    @
 __$@@
   @
 \\$@
   @
   @@
     @
  _.$@
 (_|$@
     @@
     @
 |_$ @
 |_)$@
     @@
    @
  _$@
 (_$@
    @@
     @
  _|$@
 (_|$@
     @@
     @
  _$ @
 (/_$@
     @@
   _$@
 _|_$@
  |$ @
     @@
     @
  _$ @
 (_|$@
  _|$@@
     @
 |_$ @
 | |$@
     @@
   @
 o$@
 |$@
   @@
    @
  o$@
  |$@
 _|$@@
    @
 |$ @
 |<$@
    @@
   @
 |$@
 |$@
   @@
       @
 ._ _$ @
 | | |$@
       @@
     @
 ._$ @
 | |$@
     @@
     @
  _$ @
 (_)$@
     @@
     @
 ._$ @
 |_)$@
 |$  @@
     @
  _.$@
 (_|$@
   |$@@
    @
 ._$@
 |$ @
    @@
    @
  _$@
 _>$@
    @@
     @
 _|_$@
  |_$@
     @@
     @
     @
 |_|$@
     @@
    @
    @
 \\/$@
    @@
      @
      @
 \\/\\/$@
      @@
    @
    @
 ><$@
    @@
    @
    @
 \\/$@
 /$ @@
    @
 _$ @
 /_$@
    @@
  ,-$@
 _|$ @
  |$ @
  \`-$@@
 |$@
 |$@
 |$@
 |$@@
 -.$ @
  |_$@
  |$ @
 -'$ @@
 /\\/$@
     @
     @
     @@
 o  o$@
  /\\$ @
 /--\\$@
      @@
 o_o$@
 / \\$@
 \\_/$@
     @@
 o o$@
 | |$@
 |_|$@
     @@
 o o$@
  _.$@
 (_|$@
     @@
 o o$@
  _$ @
 (_)$@
     @@
 o o$@
     @
 |_|$@
     @@
  _$ @
 | )$@
 | )$@
 |$  @@
160  NO-BREAK SPACE
 $$@
 $$@
 $$@
 $$@@
161  INVERTED EXCLAMATION MARK
   @
 o$@
 |$@
   @@
162  CENT SIGN
     @
  |_$@
 (__$@
  |$ @@
163  POUND SIGN
    _$  @
  _/_\`$ @
   |___$@
        @@
164  CURRENCY SIGN
     @
 \`o'$@
 ' \`$@
     @@
165  YEN SIGN
       @
 _\\_/_$@
 --|--$@
       @@
166  BROKEN BAR
 |$@
 |$@
 |$@
 |$@@
167  SECTION SIGN
  _$@
 ($ @
 ()$@
 _)$@@
168  DIAERESIS
 o o$@
     @
     @
     @@
169  COPYRIGHT SIGN
  _$ @
 |C|$@
 \`-'$@
     @@
170  FEMININE ORDINAL INDICATOR
  _.$@
 (_|$@
 ---$@
     @@
171  LEFT-POINTING DOUBLE ANGLE QUOTATION MARK
    @
 //$@
 \\\\$@
    @@
172  NOT SIGN
     @
 __$ @
   |$@
     @@
173  SOFT HYPHEN
   @
 _$@
   @
   @@
174  REGISTERED SIGN
  _$ @
 |R|$@
 \`-'$@
     @@
175  MACRON
 __$@
    @
    @
    @@
176  DEGREE SIGN
 O$@
   @
   @
   @@
177  PLUS-MINUS SIGN
     @
 _|_$@
 _|_$@
     @@
178  SUPERSCRIPT TWO
 2$@
   @
   @
   @@
179  SUPERSCRIPT THREE
 3$@
   @
   @
   @@
180  ACUTE ACCENT
 /$@
   @
   @
   @@
181  MICRO SIGN
     @
     @
 |_|$@
 |$  @@
182  PILCROW SIGN
  __$ @
 (| |$@
  | |$@
      @@
183  MIDDLE DOT
   @
 o$@
   @
   @@
184  CEDILLA
   @
   @
   @
 S$@@
185  SUPERSCRIPT ONE
 1$@
   @
   @
   @@
186  MASCULINE ORDINAL INDICATOR
  _$ @
 (_)$@
 ---$@
     @@
187  RIGHT-POINTING DOUBLE ANGLE QUOTATION MARK
    @
 \\\\$@
 //$@
    @@
188  VULGAR FRACTION ONE QUARTER
    @
 1/$@
 /4$@
    @@
189  VULGAR FRACTION ONE HALF
    @
 1/$@
 /2$@
    @@
190  VULGAR FRACTION THREE QUARTERS
    @
 3/$@
 /4$@
    @@
191  INVERTED QUESTION MARK
    @
  o$@
 (_$@
    @@
192  LATIN CAPITAL LETTER A WITH GRAVE
   \\$ @
  /\\$ @
 /--\\$@
      @@
193  LATIN CAPITAL LETTER A WITH ACUTE
  /$  @
  /\\$ @
 /--\\$@
      @@
194  LATIN CAPITAL LETTER A WITH CIRCUMFLEX
  /\\$ @
  /\\$ @
 /--\\$@
      @@
195  LATIN CAPITAL LETTER A WITH TILDE
  /\\/$@
  /\\$ @
 /--\\$@
      @@
196  LATIN CAPITAL LETTER A WITH DIAERESIS
 o  o$@
  /\\$ @
 /--\\$@
      @@
197  LATIN CAPITAL LETTER A WITH RING ABOVE
   O$  @
  / \\$ @
 /---\\$@
       @@
198  LATIN CAPITAL LETTER AE
    _$@
  /|_$@
 /-|_$@
      @@
199  LATIN CAPITAL LETTER C WITH CEDILLA
  _$@
 /$ @
 \\_$@
  S$@@
200  LATIN CAPITAL LETTER E WITH GRAVE
 \\_$@
 |_$@
 |_$@
    @@
201  LATIN CAPITAL LETTER E WITH ACUTE
  _/$@
 |_$ @
 |_$ @
     @@
202  LATIN CAPITAL LETTER E WITH CIRCUMFLEX
  /\\$@
 |_$ @
 |_$ @
     @@
203  LATIN CAPITAL LETTER E WITH DIAERESIS
 o_o$@
 |_$ @
 |_$ @
     @@
204  LATIN CAPITAL LETTER I WITH GRAVE
 \\__$@
  |$ @
 _|_$@
     @@
205  LATIN CAPITAL LETTER I WITH ACUTE
 __/$@
  |$ @
 _|_$@
     @@
206  LATIN CAPITAL LETTER I WITH CIRCUMFLEX
  /\\$@
 ___$@
 _|_$@
     @@
207  LATIN CAPITAL LETTER I WITH DIAERESIS
 o_o$@
  |$ @
 _|_$@
     @@
208  LATIN CAPITAL LETTER ETH
   _$ @
 _|_\\$@
  |_/$@
      @@
209  LATIN CAPITAL LETTER N WITH TILDE
  /\\/$@
 |\\ |$@
 | \\|$@
      @@
210  LATIN CAPITAL LETTER O WITH GRAVE
  \\$ @
 / \\$@
 \\_/$@
     @@
211  LATIN CAPITAL LETTER O WITH ACUTE
  /$ @
 / \\$@
 \\_/$@
     @@
212  LATIN CAPITAL LETTER O WITH CIRCUMFLEX
  /\\$@
 / \\$@
 \\_/$@
     @@
213  LATIN CAPITAL LETTER O WITH TILDE
 /\\/$@
 / \\$@
 \\_/$@
     @@
214  LATIN CAPITAL LETTER O WITH DIAERESIS
 o_o$@
 / \\$@
 \\_/$@
     @@
215  MULTIPLICATION SIGN
   @
   @
 X$@
   @@
216  LATIN CAPITAL LETTER O WITH STROKE
  __$ @
 / /\\$@
 \\/_/$@
      @@
217  LATIN CAPITAL LETTER U WITH GRAVE
  \\$ @
 | |$@
 |_|$@
     @@
218  LATIN CAPITAL LETTER U WITH ACUTE
  /$ @
 | |$@
 |_|$@
     @@
219  LATIN CAPITAL LETTER U WITH CIRCUMFLEX
  /\\$@
 | |$@
 |_|$@
     @@
220  LATIN CAPITAL LETTER U WITH DIAERESIS
 o o$@
 | |$@
 |_|$@
     @@
221  LATIN CAPITAL LETTER Y WITH ACUTE
  /$ @
 \\_/$@
  |$ @
     @@
222  LATIN CAPITAL LETTER THORN
 |_$ @
 |_)$@
 |$  @
     @@
223  LATIN SMALL LETTER SHARP S
  _$ @
 | )$@
 | )$@
 |$  @@
224  LATIN SMALL LETTER A WITH GRAVE
  \\$ @
  _.$@
 (_|$@
     @@
225  LATIN SMALL LETTER A WITH ACUTE
  /$ @
  _.$@
 (_|$@
     @@
226  LATIN SMALL LETTER A WITH CIRCUMFLEX
  /\\$@
  _.$@
 (_|$@
     @@
227  LATIN SMALL LETTER A WITH TILDE
 /\\/$@
  _.$@
 (_|$@
     @@
228  LATIN SMALL LETTER A WITH DIAERESIS
 o o$@
  _.$@
 (_|$@
     @@
229  LATIN SMALL LETTER A WITH RING ABOVE
  O$ @
  _.$@
 (_|$@
     @@
230  LATIN SMALL LETTER AE
       @
  ___$ @
 (_|/_$@
       @@
231  LATIN SMALL LETTER C WITH CEDILLA
    @
  _$@
 (_$@
  S$@@
232  LATIN SMALL LETTER E WITH GRAVE
  \\$ @
  _$ @
 (/_$@
     @@
233  LATIN SMALL LETTER E WITH ACUTE
  /$ @
  _$ @
 (/_$@
     @@
234  LATIN SMALL LETTER E WITH CIRCUMFLEX
  /\\$@
  _$ @
 (/_$@
     @@
235  LATIN SMALL LETTER E WITH DIAERESIS
 o o$@
  _$ @
 (/_$@
     @@
236  LATIN SMALL LETTER I WITH GRAVE
 \\$@
   @
 |$@
   @@
237  LATIN SMALL LETTER I WITH ACUTE
 /$@
   @
 |$@
   @@
238  LATIN SMALL LETTER I WITH CIRCUMFLEX
 /\\$@
    @
 |$ @
    @@
239  LATIN SMALL LETTER I WITH DIAERESIS
 o o$@
     @
  |$ @
     @@
240  LATIN SMALL LETTER ETH
 X$  @
  \\$ @
 (_|$@
     @@
241  LATIN SMALL LETTER N WITH TILDE
 /\\/$@
 ._$ @
 | |$@
     @@
242  LATIN SMALL LETTER O WITH GRAVE
  \\$ @
  _$ @
 (_)$@
     @@
243  LATIN SMALL LETTER O WITH ACUTE
  /$ @
  _$ @
 (_)$@
     @@
244  LATIN SMALL LETTER O WITH CIRCUMFLEX
  /\\$@
  _$ @
 (_)$@
     @@
245  LATIN SMALL LETTER O WITH TILDE
 /\\/$@
  _$ @
 (_)$@
     @@
246  LATIN SMALL LETTER O WITH DIAERESIS
 o o$@
  _$ @
 (_)$@
     @@
247  DIVISION SIGN
  o$ @
 ---$@
  o$ @
     @@
248  LATIN SMALL LETTER O WITH STROKE
     @
  _$ @
 (/)$@
     @@
249  LATIN SMALL LETTER U WITH GRAVE
  \\$ @
     @
 |_|$@
     @@
250  LATIN SMALL LETTER U WITH ACUTE
  /$ @
     @
 |_|$@
     @@
251  LATIN SMALL LETTER U WITH CIRCUMFLEX
  /\\$@
     @
 |_|$@
     @@
252  LATIN SMALL LETTER U WITH DIAERESIS
 o o$@
     @
 |_|$@
     @@
253  LATIN SMALL LETTER Y WITH ACUTE
  /$@
    @
 \\/$@
 /$ @@
254  LATIN SMALL LETTER THORN
     @
 |_$ @
 |_)$@
 |$  @@
255  LATIN SMALL LETTER Y WITH DIAERESIS
 oo$@
    @
 \\/$@
 /$ @@
`});var Si={};_t(Si,{default:()=>B$});var B$,bi=J_(()=>{B$=`flf2a$ 7 5 16 0 10 0 3904 96
Script by Glenn Chappell 4/93
Includes ISO Latin-1
figlet release 2.1 -- 12 Aug 1994
Permission is hereby given to modify this font, as long as the
modifier's name is placed on a comment line.

Modified by Paul Burton <solution@earthlink.net> 12/96 to include new parameter
supported by FIGlet and FIGWin.  May also be slightly modified for better use
of new full-width/kern/smush alternatives, but default output is NOT changed.

$$@
$$@
$$@
$$@
$$@
$$@
$$@@
  @
 |@
 |@
 |@
 o@
  @
  @@
 oo@
 ||@
 $$@
 $$@
 $$@
   @
   @@
         @
   |  |  @
 --+--+--@
 --+--+--@
   |  |  @
         @
         @@
      @
  |_|_@
 (|_| @
 _|_|)@
  | | @
      @
      @@
     @
 () /@
   / @
  /  @
 / ()@
     @
     @@
      @
  ()  @
  /\\  @
 /  \\/@
 \\__/\\@
      @
      @@
 o@
 /@
 $@
 $@
 $@
  @
  @@
   @
  /@
 | @
 | @
 | @
  \\@
   @@
   @
 \\ @
  |@
  |@
  |@
 / @
   @@
      @
      @
  \\|/ @
 --*--@
  /|\\ @
      @
      @@
      @
      @
   |  @
 --+--@
   |  @
      @
      @@
  @
  @
  @
  @
 o@
 /@
  @@
      @
      @
      @
 -----@
   $  @
      @
      @@
  @
  @
  @
  @
 o@
  @
  @@
     @
    /@
   / @
  /  @
 /   @
     @
     @@
   __  @
  /  \\ @
 |    |@
 |    |@
  \\__/ @
       @
       @@
  ,@
 /|@
  |@
  |@
  |@
   @
   @@
  __ @
 /  )@
  $/ @
  /  @
 /___@
     @
     @@
  ___ @
 /   \\@
  $__/@
  $  \\@
 \\___/@
      @
      @@
      @
 |  | @
 |__|_@
    | @
    | @
      @
      @@
  ____@
 |    @
 |___ @
  $  \\@
 \\___/@
      @
      @@
   __ @
  /$  @
 | __ @
 |/  \\@
  \\__/@
      @
      @@
 _____@
  $  /@
  $ / @
  $/  @
  /   @
      @
      @@
  __ @
 /  \\@
 \\__/@
 /  \\@
 \\__/@
     @
     @@
  __ @
 /  |@
 \\_/|@
    |@
    |@
     @
     @@
  @
 o@
 $@
 $@
 o@
  @
  @@
  @
 o@
 $@
 $@
 o@
 /@
  @@
   @
  /@
 / @
 \\ @
  \\@
   @
   @@
      @
      @
 -----@
 -----@
      @
      @
      @@
   @
 \\ @
  \\@
  /@
 / @
   @
   @@
  __ @
 /  \\@
  $_/@
  |  @
  o  @
     @
     @@
         @
   ____  @
  / __,\\ @
 | /  | |@
 | \\_/|/ @
  \\____/ @
         @@
   ___,  @
  /   |  @
 |    |  @
 |    |  @
  \\__/\\_/@
         @
         @@
  , __ @
 /|/  \\@
  | __/@
  |   \\@
  |(__/@
       @
       @@
   ___$@
  / (_)@
 |   $ @
 |   $ @
  \\___/@
       @
       @@
  $____  @
  (|   \\ @
   |    |@
 $_|    |@
 (/\\___/ @
         @
         @@
  ___$@
 / (_)@
 \\__$ @
 /  $ @
 \\___/@
      @
      @@
 $______@
 (_) |$ @
    _|_$@
   / | |@
  (_/   @
        @
        @@
       @
   () |@
   /\\/|@
  /   |@
 /(__/ @
       @
       @@
  ,     @
 /|   | @
  |___| @
  |   |\\@
  |   |/@
        @
        @@
    _ @
   | |@
   | |@
 _ |/ @
 \\_/\\/@
      @
      @@
      @
  /\\  @
 |  | @
 |  | @
  \\_|/@
   /| @
   \\| @@
  ,     @
 /|   / @
  |__/  @
  | \\$  @
  |  \\_/@
        @
        @@
   $_$  @
 \\_|_)  @
   |$   @
 $_|$   @
 (/\\___/@
        @
        @@
  ,__ __   @
 /|  |  |  @
  |  |  |  @
  |  |  |  @
  |  |  |_/@
           @
           @@
  , _    @
 /|/ \\   @
  |   |  @
  |   |  @
  |   |_/@
         @
         @@
   __  @
  /\\_\\/@
 |    |@
 |    |@
  \\__/ @
       @
       @@
  , __ @
 /|/  \\@
  |___/@
  |   $@
  |   $@
       @
       @@
   __    @
  /  \\   @
 | __ |  @
 |/  \\|  @
  \\__/\\_/@
         @
         @@
  , __  @
 /|/  \\ @
  |___/ @
  | \\$  @
  |  \\_/@
        @
        @@
      @
   () @
   /\\ @
  /  \\@
 /(__/@
      @
      @@
 $______@
 (_) |  @
   $ |  @
  $_ |  @
  (_/   @
        @
        @@
 $_        @
 (_|    |  @
   |    |  @
   |    |  @
    \\__/\\_/@
           @
           @@
 $_       @
 (_|   |_/@
   |   |  @
   |   |  @
    \\_/   @
          @
          @@
 $_           @
 (_|   |   |_/@
   |   |   |  @
   |   |   |  @
    \\_/ \\_/   @
              @
              @@
 $_      @
 (_\\  /  @
   $\\/   @
   $/\\   @
  _/  \\_/@
         @
         @@
 $_      @
 (_|   | @
   |   | @
   |   | @
    \\_/|/@
      /| @
      \\| @@
 $__  @
 (_ \\ @
   $/ @
   /  @
  /__/@
   /| @
   \\| @@
  _@
 | @
 | @
 | @
 | @
 |_@
   @@
     @
 \\   @
  \\  @
   \\ @
    \\@
     @
     @@
 _ @
  |@
  |@
  |@
  |@
 _|@
   @@
 /\\@
  $@
  $@
  $@
  $@
   @
   @@
      @
      @
      @
      @
   $  @
   $  @
 _____@@
 o@
 \\@
 $@
 $@
 $@
  @
  @@
       @
       @
  __,  @
 /  |  @
 \\_/|_/@
       @
       @@
 $_$  @
 | |  @
 | |  @
 |/ \\_@
  \\_/ @
      @
      @@
      @
      @
  __  @
 /$   @
 \\___/@
      @
      @@
       @
    |  @
  __|  @
 /  |  @
 \\_/|_/@
       @
       @@
     @
     @
  _  @
 |/  @
 |__/@
     @
     @@
 $_$ @
 | | @
 | | @
 |/  @
 |__/@
 |\\  @
 |/  @@
      @
      @
  __, @
 /  | @
 \\_/|/@
   /| @
   \\| @@
 $_$    @
 | |    @
 | |    @
 |/ \\   @
 |   |_/@
        @
        @@
    @
 o  @
    @
 |  @
 |_/@
    @
    @@
    @
  o @
    @
  | @
  |/@
 /| @
 \\| @@
 $_$  @
 | |  @
 | |  @
 |/_) @
 | \\_/@
      @
      @@
 $_$ @
 | | @
 | | @
 |/  @
 |__/@
     @
     @@
            @
            @
  _  _  _   @
 / |/ |/ |  @
 $ |  |  |_/@
            @
            @@
         @
         @
  _  _   @
 / |/ |  @
 $ |  |_/@
         @
         @@
      @
      @
  __  @
 /  \\_@
 \\__/ @
      @
      @@
       @
       @
    _  @
  |/ \\_@
  |__/ @
 /|    @
 \\|    @@
       @
       @
  __,  @
 /  |  @
 \\_/|_/@
    |\\ @
    |/ @@
       @
       @
  ,_   @
 /  |  @
 $  |_/@
       @
       @@
     @
     @
  ,  @
 / \\_@
 $\\/ @
     @
     @@
     @
     @
 _|_ @
  |  @
  |_/@
     @
     @@
        @
        @
        @
 |   |  @
 $\\_/|_/@
        @
        @@
      @
      @
      @
 |  |_@
 $\\/  @
      @
      @@
         @
         @
         @
 |  |  |_@
 $\\/ \\/  @
         @
         @@
      @
      @
      @
 /\\/  @
 $/\\_/@
      @
      @@
       @
       @
       @
 |   | @
 $\\_/|/@
    /| @
    \\| @@
      @
      @
  __  @
 / / _@
 $/_/ @
   /| @
   \\| @@
    @
   /@
  | @
 <  @
  | @
   \\@
    @@
 |@
 |@
 |@
 |@
 |@
 |@
 |@@
    @
 \\  @
  | @
   >@
  | @
 /  @
    @@
 /\\/@
  $ @
  $ @
  $ @
  $ @
    @
    @@
  o   o  @
   ___,  @
  /   |  @
 |    |  @
  \\__/\\_/@
         @
         @@
  o  o @
   __  @
  /\\_\\/@
 |    |@
  \\__/ @
       @
       @@
    o  o   @
 $_        @
 (_|    |  @
   |    |  @
    \\__/\\_/@
           @
           @@
 o  o  @
       @
  __,  @
 /  |  @
 \\_/|_/@
       @
       @@
 o  o @
      @
  __  @
 /  \\_@
 \\__/ @
      @
      @@
 o   o  @
        @
        @
 |   |  @
 $\\_/|_/@
        @
        @@
   _ @
  / \\@
 |  /@
 |  \\@
 | _/@
 |   @
     @@
160  NO-BREAK SPACE
 $$@
 $$@
 $$@
 $$@
 $$@
 $$@
 $$@@
161  INVERTED EXCLAMATION MARK
  @
 o@
 |@
 |@
 |@
  @
  @@
162  CENT SIGN
      @
      @
  _|_ @
 / |  @
 \\_|_/@
   |  @
      @@
163  POUND SIGN
     _  @
    / \\ @
 __|__  @
  _| $  @
 (/ \\__/@
        @
        @@
164  CURRENCY SIGN
      @
 \\ _ /@
  / \\ @
  \\_/ @
 /   \\@
      @
      @@
165  YEN SIGN
      @
 \\   /@
 _\\_/_@
 __|__@
   |  @
      @
      @@
166  BROKEN BAR
 |@
 |@
 |@
  @
 |@
 |@
 |@@
167  SECTION SIGN
  _@
 ( @
 /\\@
 \\/@
 _)@
   @
   @@
168  DIAERESIS
 o  o@
 $  $@
 $  $@
 $  $@
 $  $@
     @
     @@
169  COPYRIGHT SIGN
    ____   @
   / __ \\  @
  / / () \\ @
 | |      |@
  \\ \\__/ / @
   \\____/  @
           @@
170  FEMININE ORDINAL INDICATOR
  __, @
 /  | @
 \\_/|_@
 ---- @
   $  @
      @
      @@
171  LEFT-POINTING DOUBLE ANGLE QUOTATION MARK
    @
  //@
 // @
 \\\\ @
  \\\\@
    @
    @@
172  NOT SIGN
     @
 ___ @
    |@
   $ @
   $ @
     @
     @@
173  SOFT HYPHEN
     @
     @
     @
 ----@
   $ @
     @
     @@
174  REGISTERED SIGN
    ____   @
   /, _ \\  @
  //|/ \\ \\ @
 |  |__/  |@
  \\ | \\_// @
   \\____/  @
           @@
175  MACRON
 _____@
   $  @
   $  @
   $  @
   $  @
      @
      @@
176  DEGREE SIGN
  _ @
 / \\@
 \\_/@
    @
  $ @
    @
    @@
177  PLUS-MINUS SIGN
      @
      @
   |  @
 --+--@
 __|__@
      @
      @@
178  SUPERSCRIPT TWO
 _ @
  )@
 /_@
   @
  $@
   @
   @@
179  SUPERSCRIPT THREE
 ___@
  _/@
 __)@
    @
  $ @
    @
    @@
180  ACUTE ACCENT
 /@
 $@
 $@
 $@
 $@
  @
  @@
181  MICRO SIGN
        @
        @
        @
 |   |  @
 |\\_/|_/@
 |      @
 |      @@
182  PILCROW SIGN
  ____ @
 / |  |@
 \\_|  |@
   |  |@
   |  |@
       @
       @@
183  MIDDLE DOT
    @
    @
 $O$@
  $ @
  $ @
    @
    @@
184  CEDILLA
   @
   @
   @
   @
 $ @
 _)@
   @@
185  SUPERSCRIPT ONE
  ,@
 /|@
  |@
   @
  $@
   @
   @@
186  MASCULINE ORDINAL INDICATOR
  __  @
 /  \\_@
 \\__/ @
 ---- @
   $  @
      @
      @@
187  RIGHT-POINTING DOUBLE ANGLE QUOTATION MARK
    @
 \\\\ @
  \\\\@
  //@
 // @
    @
    @@
188  VULGAR FRACTION ONE QUARTER
  ,    @
 /| /  @
  |/   @
  /|_|_@
 /   | @
       @
       @@
189  VULGAR FRACTION ONE HALF
  ,   @
 /| / @
  |/_ @
  /  )@
 /  /_@
      @
      @@
190  VULGAR FRACTION THREE QUARTERS
 ___    @
  _/ /  @
 __)/   @
   /|_|_@
  /   | @
        @
        @@
191  INVERTED QUESTION MARK
     @
   o @
  _| @
 /$  @
 \\__/@
     @
     @@
192  LATIN CAPITAL LETTER A WITH GRAVE
    \\    @
   ___,  @
  /   |  @
 |    |  @
  \\__/\\_/@
         @
         @@
193  LATIN CAPITAL LETTER A WITH ACUTE
    /    @
   ___,  @
  /   |  @
 |    |  @
  \\__/\\_/@
         @
         @@
194  LATIN CAPITAL LETTER A WITH CIRCUMFLEX
    /\\   @
   ___,  @
  /   |  @
 |    |  @
  \\__/\\_/@
         @
         @@
195  LATIN CAPITAL LETTER A WITH TILDE
   /\\/   @
   ___,  @
  /   |  @
 |    |  @
  \\__/\\_/@
         @
         @@
196  LATIN CAPITAL LETTER A WITH DIAERESIS
  o   o  @
   ___,  @
  /   |  @
 |    |  @
  \\__/\\_/@
         @
         @@
197  LATIN CAPITAL LETTER A WITH RING ABOVE
    _    @
   (_),  @
  /   |  @
 |    |  @
  \\__/\\_/@
         @
         @@
198  LATIN CAPITAL LETTER AE
   ___,___$@
  /   | (_)@
 |    |__  @
 |    |    @
  \\__/\\___/@
           @
           @@
199  LATIN CAPITAL LETTER C WITH CEDILLA
   ___$@
  / (_)@
 |   $ @
 |   $ @
  \\___/@
   _)  @
       @@
200  LATIN CAPITAL LETTER E WITH GRAVE
   \\   @
  ___$ @
 / (_) @
 >--$  @
 \\____/@
       @
       @@
201  LATIN CAPITAL LETTER E WITH ACUTE
   /   @
  ___$ @
 / (_) @
 >--$  @
 \\____/@
       @
       @@
202  LATIN CAPITAL LETTER E WITH CIRCUMFLEX
  /\\   @
  ___$ @
 / (_) @
 >--$  @
 \\____/@
       @
       @@
203  LATIN CAPITAL LETTER E WITH DIAERESIS
 o   o @
  ___$ @
 / (_) @
 >--$  @
 \\____/@
       @
       @@
204  LATIN CAPITAL LETTER I WITH GRAVE
    \\  @
   $_$ @
   | | @
 _ |/  @
 \\_/\\_/@
       @
       @@
205  LATIN CAPITAL LETTER I WITH ACUTE
    /  @
   $_$ @
   | | @
 _ |/  @
 \\_/\\_/@
       @
       @@
206  LATIN CAPITAL LETTER I WITH CIRCUMFLEX
   /\\  @
   $_$ @
   | | @
 _ |/  @
 \\_/\\_/@
       @
       @@
207  LATIN CAPITAL LETTER I WITH DIAERESIS
  o  o @
   $_$ @
   | | @
 _ |/  @
 \\_/\\_/@
       @
       @@
208  LATIN CAPITAL LETTER ETH
  $____  @
  (|   \\ @
 __|__  |@
 $_|    |@
 (/\\___/ @
         @
         @@
209  LATIN CAPITAL LETTER N WITH TILDE
   /\\/   @
  , _    @
 /|/ \\   @
  |   |  @
  |   |_/@
         @
         @@
210  LATIN CAPITAL LETTER O WITH GRAVE
   \\   @
   __  @
  /\\_\\/@
 |    |@
  \\__/ @
       @
       @@
211  LATIN CAPITAL LETTER O WITH ACUTE
    /  @
   __  @
  /\\_\\/@
 |    |@
  \\__/ @
       @
       @@
212  LATIN CAPITAL LETTER O WITH CIRCUMFLEX
   /\\  @
   __  @
  /\\_\\/@
 |    |@
  \\__/ @
       @
       @@
213  LATIN CAPITAL LETTER O WITH TILDE
   /\\/ @
   __  @
  /\\_\\/@
 |    |@
  \\__/ @
       @
       @@
214  LATIN CAPITAL LETTER O WITH DIAERESIS
  o  o @
   __  @
  /\\_\\/@
 |    |@
  \\__/ @
       @
       @@
215  MULTIPLICATION SIGN
     @
     @
 $\\/$@
 $/\\$@
 $  $@
     @
     @@
216  LATIN CAPITAL LETTER O WITH STROKE
   __ /@
  /\\_//@
 |  / |@
 | /  |@
  /__/ @
 /     @
       @@
217  LATIN CAPITAL LETTER U WITH GRAVE
     \\     @
 $_        @
 (_|    |  @
   |    |  @
    \\__/\\_/@
           @
           @@
218  LATIN CAPITAL LETTER U WITH ACUTE
      /    @
 $_        @
 (_|    |  @
   |    |  @
    \\__/\\_/@
           @
           @@
219  LATIN CAPITAL LETTER U WITH CIRCUMFLEX
     /\\    @
 $_        @
 (_|    |  @
   |    |  @
    \\__/\\_/@
           @
           @@
220  LATIN CAPITAL LETTER U WITH DIAERESIS
    o  o   @
 $_        @
 (_|    |  @
   |    |  @
    \\__/\\_/@
           @
           @@
221  LATIN CAPITAL LETTER Y WITH ACUTE
     /   @
 $_      @
 (_|   | @
   |   | @
    \\_/|/@
      /| @
      \\| @@
222  LATIN CAPITAL LETTER THORN
  ,    @
  | __ @
 /|/  \\@
  |___/@
  |   $@
       @
       @@
223  LATIN SMALL LETTER SHARP S
   _ @
  / \\@
 |  /@
 |  \\@
 | _/@
 |   @
     @@
224  LATIN SMALL LETTER A WITH GRAVE
   \\   @
       @
  __,  @
 /  |  @
 \\_/|_/@
       @
       @@
225  LATIN SMALL LETTER A WITH ACUTE
   /   @
       @
  __,  @
 /  |  @
 \\_/|_/@
       @
       @@
226  LATIN SMALL LETTER A WITH CIRCUMFLEX
  /\\   @
       @
  __,  @
 /  |  @
 \\_/|_/@
       @
       @@
227  LATIN SMALL LETTER A WITH TILDE
  /\\/  @
       @
  __,  @
 /  |  @
 \\_/|_/@
       @
       @@
228  LATIN SMALL LETTER A WITH DIAERESIS
 o  o  @
       @
  __,  @
 /  |  @
 \\_/|_/@
       @
       @@
229  LATIN SMALL LETTER A WITH RING ABOVE
       @
  ()   @
  __,  @
 /  |  @
 \\_/|_/@
       @
       @@
230  LATIN SMALL LETTER AE
        @
        @
  __,_  @
 /  |/  @
 \\_/|__/@
        @
        @@
231  LATIN SMALL LETTER C WITH CEDILLA
      @
      @
  __  @
 /    @
 \\___/@
  _)  @
      @@
232  LATIN SMALL LETTER E WITH GRAVE
  \\  @
     @
  _  @
 |/  @
 |__/@
     @
     @@
233  LATIN SMALL LETTER E WITH ACUTE
  /  @
     @
  _  @
 |/  @
 |__/@
     @
     @@
234  LATIN SMALL LETTER E WITH CIRCUMFLEX
 /\\  @
     @
  _  @
 |/  @
 |__/@
     @
     @@
235  LATIN SMALL LETTER E WITH DIAERESIS
 o o @
     @
  _  @
 |/  @
 |__/@
     @
     @@
236  LATIN SMALL LETTER I WITH GRAVE
 \\  @
    @
    @
 |  @
 |_/@
    @
    @@
237  LATIN SMALL LETTER I WITH ACUTE
 /  @
    @
    @
 |  @
 |_/@
    @
    @@
238  LATIN SMALL LETTER I WITH CIRCUMFLEX
 /\\ @
    @
    @
 |  @
 |_/@
    @
    @@
239  LATIN SMALL LETTER I WITH DIAERESIS
 o o @
     @
     @
 |   @
 |__/@
     @
     @@
240  LATIN SMALL LETTER ETH
     @
   \\/@
  _'|@
 /  |@
 \\_/ @
     @
     @@
241  LATIN SMALL LETTER N WITH TILDE
   /\\/   @
         @
  _  _   @
 / |/ |  @
 $ |  |_/@
         @
         @@
242  LATIN SMALL LETTER O WITH GRAVE
  \\   @
      @
  __  @
 /  \\_@
 \\__/ @
      @
      @@
243  LATIN SMALL LETTER O WITH ACUTE
   /  @
      @
  __  @
 /  \\_@
 \\__/ @
      @
      @@
244  LATIN SMALL LETTER O WITH CIRCUMFLEX
  /\\  @
      @
  __  @
 /  \\_@
 \\__/ @
      @
      @@
245  LATIN SMALL LETTER O WITH TILDE
  /\\/ @
      @
  __  @
 /  \\_@
 \\__/ @
      @
      @@
246  LATIN SMALL LETTER O WITH DIAERESIS
 o  o @
      @
  __  @
 /  \\_@
 \\__/ @
      @
      @@
247  DIVISION SIGN
      @
      @
   O  @
 -----@
   O  @
      @
      @@
248  LATIN SMALL LETTER O WITH STROKE
      @
      @
  __/ @
 / /\\_@
 \\/_/ @
 /    @
      @@
249  LATIN SMALL LETTER U WITH GRAVE
   \\    @
        @
        @
 |   |  @
 $\\_/|_/@
        @
        @@
250  LATIN SMALL LETTER U WITH ACUTE
   /    @
        @
        @
 |   |  @
 $\\_/|_/@
        @
        @@
251  LATIN SMALL LETTER U WITH CIRCUMFLEX
   /\\   @
        @
        @
 |   |  @
 $\\_/|_/@
        @
        @@
252  LATIN SMALL LETTER U WITH DIAERESIS
 o   o  @
        @
        @
 |   |  @
 $\\_/|_/@
        @
        @@
253  LATIN SMALL LETTER Y WITH ACUTE
   /   @
       @
       @
 |   | @
 $\\_/|/@
    /| @
    \\| @@
254  LATIN SMALL LETTER THORN
   _   @
  | |  @
  | |  @
  |/ \\_@
  |__/ @
 /|    @
 \\|    @@
255  LATIN SMALL LETTER Y WITH DIAERESIS
 o   o @
       @
       @
 |   | @
 $\\_/|/@
    /| @
    \\| @@
`});var vi={};_t(vi,{default:()=>Y$});var Y$,yi=J_(()=>{Y$=`flf2a$ 5 4 16 0 14 0 4992
Shadow by Glenn Chappell 6/93 -- based on Standard & SmShadow
Includes ISO Latin-1
figlet release 2.1 -- 12 Aug 1994
Permission is hereby given to modify this font, as long as the
modifier's name is placed on a comment line.

Modified by Paul Burton <solution@earthlink.net> 12/96 to include new parameter
supported by FIGlet and FIGWin.  May also be slightly modified for better use
of new full-width/kern/smush alternatives, but default output is NOT changed.

---

Font modified June 17, 2007 by patorjk 
This was to widen the space character.
$ $$@
$ $$@
$ $$@
$ $$@
$ $$@@
 $|$@
 $|$@
 _|$@
 _)$@
    @@
 $| )$@
 V V$ @
  $$  @
  $$  @
      @@
   $|  |$  @
 _  |_ |_|$@
 _  |_ |_|$@
   _| _|$  @
           @@
   $|$ @
 $ __)$@
 \\__ \\$@
 (   /$@
   _|$ @@
 _)  /$@
   $/$ @
  $/$  @
 _/ _)$@
       @@
 $ _ )$  @
  $_ \\ \\$@
 $( \`  <$@
 \\___/\\/$@
         @@
 $)$@
 /$ @
 $$ @
 $$ @
    @@
  $/$@
 $|$ @
 $|$ @
 $|$ @
 \\_\\$@@
 \\ \\$ @
   $|$@
   $|$@
   $|$@
  _/$ @@
   $\\$  @
 \\    /$@
 $_  _\\$@
   \\/$  @
        @@
        @
   $|$  @
 _   _|$@
   _|$  @
        @@
    @
    @
    @
 $)$@
 /$ @@
        @
        @
 _____|$@
   $$   @
        @@
    @
    @
    @
 _)$@
    @@
    $/$@
   $/$ @
  $/$  @
 _/$   @
       @@
  $_ \\$ @
 $|   |$@
 $|   |$@
 \\___/$ @
        @@
 _ |$@
  $|$@
  $|$@
  _|$@
     @@
 ___ \\$ @
    ) |$@
  $__/$ @
 _____|$@
        @@
 ___ /$ @
   _ \\$ @
    ) |$@
 ____/$ @
        @@
 $|  |$  @
 $|  |$  @
 ___ __|$@
    _|$  @
         @@
 $___|$ @
 $__ \\$ @
    ) |$@
 ____/$ @
        @@
  $/$   @
 $ _ \\$ @
 $(   |$@
 \\___/$ @
        @@
 ___  |$@
    $/$ @
   $/$  @
  _/$   @
        @@
 $ _ )$ @
  $_ \\$ @
 $(   |$@
 \\___/$ @
        @@
  $_ \\$ @
 $(   |$@
 \\__  |$@
   __/$ @
        @@
    @
 _)$@
 $$ @
 _)$@
    @@
    @
 _)$@
 $$ @
 $)$@
 /$ @@
   $/$@
  $/$ @
 \\ \\$ @
  \\_\\$@
      @@
        @
 _____|$@
 _____|$@
        @
        @@
 \\ \\$ @
  \\ \\$@
   $/$@
  _/$ @
      @@
 __ \\$@
   $/$@
  _|$ @
  _)$ @
      @@
   $__ \\$ @
  $/ _\` |$@
 $| (   |$@
 \\ \\__,_|$@
  \\____/$ @@
    $\\$   @
   $_ \\$  @
  $___ \\$ @
 _/    _\\$@
          @@
 $__ )$ @
 $__ \\$ @
 $|   |$@
 ____/$ @
        @@
  $___|$@
 $|$    @
 $|$    @
 \\____|$@
        @@
 $__ \\$ @
 $|   |$@
 $|   |$@
 ____/$ @
        @@
 $____|$@
 $__|$  @
 $|$    @
 _____|$@
        @@
 $____|$@
 $|$    @
 $__|$  @
 _|$    @
        @@
  $___|$@
 $|$    @
 $|   |$@
 \\____|$@
        @@
 $|   |$@
 $|   |$@
 $___ |$@
 _|  _|$@
        @@
 _ _|$@
  $|$ @
  $|$ @
 ___|$@
      @@
     $|$@
     $|$@
 $\\   |$@
 \\___/$ @
        @@
 $|  /$@
 $' /$ @
 $. \\$ @
 _|\\_\\$@
       @@
 $|$    @
 $|$    @
 $|$    @
 _____|$@
        @@
 $ \\  |$@
 $|\\/ |$@
 $|   |$@
 _|  _|$@
        @@
 $ \\  |$@
 $  \\ |$@
 $|\\  |$@
 _| \\_|$@
        @@
  $_ \\$ @
 $|   |$@
 $|   |$@
 \\___/$ @
        @@
 $ _ \\$ @
 $|   |$@
 $___/$ @
 _|$    @
        @@
  $_ \\$ @
 $|   |$@
 $|   |$@
 \\__\\_\\$@
        @@
 $ _ \\$ @
 $|   |$@
 $__ <$ @
 _| \\_\\$@
        @@
  $___|$ @
 \\___ \\$ @
      $|$@
 _____/$ @
         @@
 __ __|$@
   $|$  @
   $|$  @
   _|$  @
        @@
 $|   |$@
 $|   |$@
 $|   |$@
 \\___/$ @
        @@
 \\ \\     /$@
  \\ \\   /$ @
   \\ \\ /$  @
    \\_/$   @
           @@
 \\ \\        /$@
  \\ \\  \\   /$ @
   \\ \\  \\ /$  @
    \\_/\\_/$   @
              @@
 \\ \\  /$@
  \\  /$ @
   $ \\$ @
  _/\\_\\$@
        @@
 \\ \\   /$@
  \\   /$ @
    $|$  @
    _|$  @
         @@
 __  /$@
   $/$ @
  $/$  @
 ____|$@
       @@
 $_|$@
 $|$ @
 $|$ @
 $|$ @
 __|$@@
 \\ \\$   @
  \\ \\$  @
   \\ \\$ @
    \\_\\$@
        @@
 _ |$@
  $|$@
  $|$@
  $|$@
 __|$@@
 /\\\\$@
  $$ @
  $$ @
  $$ @
     @@
        @
        @
        @
   $$   @
 _____|$@@
 $)$@
 \\|$@
 $$ @
 $$ @
    @@
        @
  $_\` |$@
 $(   |$@
 \\__,_|$@
        @@
 $|$    @
 $__ \\$ @
 $|   |$@
 _.__/$ @
        @@
       @
  $__|$@
 $($   @
 \\___|$@
       @@
     $|$@
  $_\` |$@
 $(   |$@
 \\__,_|$@
        @@
       @
  $_ \\$@
 $ __/$@
 \\___|$@
       @@
  $_|$@
 $|$  @
 $__|$@
 _|$  @
      @@
        @
  $_\` |$@
 $(   |$@
 \\__, |$@
 |___/$ @@
 $|$    @
 $__ \\$ @
 $| | |$@
 _| |_|$@
        @@
 _)$@
 $|$@
 $|$@
 _|$@
    @@
    _)$@
    $|$@
    $|$@
    $|$@
 ___/$ @@
 $|$   @
 $|  /$@
 $  <$ @
 _|\\_\\$@
       @@
 $|$@
 $|$@
 $|$@
 _|$@
    @@
            @
 $__ \`__ \\$ @
 $|   |   |$@
 _|  _|  _|$@
            @@
        @
 $__ \\$ @
 $|   |$@
 _|  _|$@
        @@
        @
  $_ \\$ @
 $(   |$@
 \\___/$ @
        @@
        @
 $__ \\$ @
 $|   |$@
 $.__/$ @
 _|$    @@
        @
  $_\` |$@
 $(   |$@
 \\__, |$@
     _|$@@
       @
 $ __|$@
 $|$   @
 _|$   @
       @@
       @
  $__|$@
 \\__ \\$@
 ____/$@
       @@
 $|$  @
 $__|$@
 $|$  @
 \\__|$@
      @@
        @
 $|   |$@
 $|   |$@
 \\__,_|$@
        @@
         @
 \\ \\   /$@
  \\ \\ /$ @
   \\_/$  @
         @@
            @
 \\ \\  \\   /$@
  \\ \\  \\ /$ @
   \\_/\\_/$  @
            @@
        @
 \\ \\  /$@
  \`  <$ @
  _/\\_\\$@
        @@
        @
 $|   |$@
 $|   |$@
 \\__, |$@
 ____/$ @@
      @
 _  /$@
  $/$ @
 ___|$@
      @@
    $/$@
   $|$ @
 < <$  @
   $|$ @
   \\_\\$@@
 $|$@
 $|$@
 $|$@
 $|$@
 _|$@@
 \\ \\$  @
   $|$ @
   \` >$@
   $|$ @
  _/$  @@
 / _/$@
  $$  @
  $$  @
  $$  @
      @@
  _) \\ _)$@
   $_ \\$  @
  $___ \\$ @
 _/    _\\$@
          @@
 _)  _)$@
  $_ \\$ @
 $|   |$@
 \\___/$ @
        @@
 _)  _)$@
 $|   |$@
 $|   |$@
 \\___/$ @
        @@
 _)  _)$@
  $_\` |$@
 $(   |$@
 \\__,_|$@
        @@
 _)  _)$@
  $_ \\$ @
 $(   |$@
 \\___/$ @
        @@
 _)  _)$@
 $|   |$@
 $|   |$@
 \\__,_|$@
        @@
  $_ \\$@
 $|  /$@
 $|\\ \\$@
 $|__/$@
 _|$   @@
160  NO-BREAK SPACE
 $ $@
 $ $@
 $ $@
 $ $@
 $ $@@
161  INVERTED EXCLAMATION MARK
 _)$@
 $|$@
 $|$@
 _|$@
    @@
162  CENT SIGN
   $|$ @
  $__)$@
 $($   @
 \\   )$@
   _|$ @@
163  POUND SIGN
    $,_\\$ @
 _  |_$   @
   $|$    @
  _,____|$@
          @@
164  CURRENCY SIGN
 \\  _  /$@
  $(   |$@
  $___ \\$@
 \\/    /$@
         @@
165  YEN SIGN
 \\ \\ /$ @
 __ __|$@
 __ __|$@
   _|$  @
        @@
166  BROKEN BAR
 $|$@
 _|$@
    @
 $|$@
 _|$@@
167  SECTION SIGN
    $_)$@
  $\\ \\$ @
 \\ \\\\ \\$@
  \\ \\_/$@
 (__/$  @@
168  DIAERESIS
 _)  _)$@
 $    $ @
 $    $ @
 $    $ @
        @@
169  COPYRIGHT SIGN
   $    \\$  @
  $  __| \\$ @
 $  (     |$@
 \\ \\___| /$ @
  \\_____/$  @@
170  FEMININE ORDINAL INDICATOR
  $_\` |$@
 \\__,_|$@
 _____|$@
   $$   @
        @@
171  LEFT-POINTING DOUBLE ANGLE QUOTATION MARK
   $/ /$@
  $/ /$ @
 \\ \\ \\$ @
  \\_\\_\\$@
        @@
172  NOT SIGN
         @
 _____ |$@
      _|$@
    $$   @
         @@
173  SOFT HYPHEN
        @
        @
 _____|$@
   $$   @
        @@
174  REGISTERED SIGN
   $    \\$  @
  $  _ \\ \\$ @
 $     /  |$@
 \\  _|_\\ /$ @
  \\_____/$  @@
175  MACRON
 _____|$@
   $$   @
   $$   @
   $$   @
        @@
176  DEGREE SIGN
  $ \\$ @
 $(  |$@
 \\__/$ @
   $$  @
       @@
177  PLUS-MINUS SIGN
   $|$  @
 _   _|$@
   _|$  @
 _____|$@
        @@
178  SUPERSCRIPT TWO
 _  )$@
  $/$ @
 ___|$@
  $$  @
      @@
179  SUPERSCRIPT THREE
 __ /$@
  _ \\$@
 ___/$@
  $$  @
      @@
180  ACUTE ACCENT
 _/$@
 $$ @
 $$ @
 $$ @
    @@
181  MICRO SIGN
        @
 $|   |$@
 $|   |$@
 $._,_|$@
 _|$    @@
182  PILCROW SIGN
  $    |$@
 $(  | |$@
 \\__ | |$@
    _|_|$@
         @@
183  MIDDLE DOT
    @
 _)$@
 $$ @
 $$ @
    @@
184  CEDILLA
    @
    @
    @
 $$ @
 _)$@@
185  SUPERSCRIPT ONE
 _ |$@
  $|$@
  _|$@
  $$ @
     @@
186  MASCULINE ORDINAL INDICATOR
  $_ \\$@
 \\___/$@
 ____|$@
   $$  @
       @@
187  RIGHT-POINTING DOUBLE ANGLE QUOTATION MARK
 \\ \\ \\$ @
  \\ \\ \\$@
   $/ /$@
  _/_/$ @
        @@
188  VULGAR FRACTION ONE QUARTER
 _ |   /$    @
  $|  / | |$ @
  _| / __ _|$@
   _/    _|$ @
             @@
189  VULGAR FRACTION ONE HALF
 _ |   /$   @
  $|  /_  )$@
  _| /   /$ @
   _/  ___|$@
            @@
190  VULGAR FRACTION THREE QUARTERS
 __ /   /$    @
  _ \\  / | |$ @
 ___/ / __ _|$@
    _/    _|$ @
              @@
191  INVERTED QUESTION MARK
   _)$ @
   $|$ @
  $/$  @
 \\___|$@
       @@
192  LATIN CAPITAL LETTER A WITH GRAVE
  \\_\\$  @
   $\\$  @
  $_ \\$ @
 _/  _\\$@
        @@
193  LATIN CAPITAL LETTER A WITH ACUTE
   _/$  @
   $\\$  @
  $_ \\$ @
 _/  _\\$@
        @@
194  LATIN CAPITAL LETTER A WITH CIRCUMFLEX
   /\\\\$ @
   $\\$  @
  $_ \\$ @
 _/  _\\$@
        @@
195  LATIN CAPITAL LETTER A WITH TILDE
  / _/$ @
   $\\$  @
  $_ \\$ @
 _/  _\\$@
        @@
196  LATIN CAPITAL LETTER A WITH DIAERESIS
  _) \\ _)$@
   $_ \\$  @
  $___ \\$ @
 _/    _\\$@
          @@
197  LATIN CAPITAL LETTER A WITH RING ABOVE
    ( )$  @
   $_ \\$  @
  $___ \\$ @
 _/    _\\$@
          @@
198  LATIN CAPITAL LETTER AE
    $ ____|$@
   $/ __|$  @
  $__ |$    @
 _/  _____|$@
            @@
199  LATIN CAPITAL LETTER C WITH CEDILLA
  $___|$@
 $|$    @
 $|$    @
 \\____|$@
    _)$ @@
200  LATIN CAPITAL LETTER E WITH GRAVE
  \\_\\$  @
 $____|$@
 $ _|$  @
 _____|$@
        @@
201  LATIN CAPITAL LETTER E WITH ACUTE
   _/$  @
 $____|$@
 $ _|$  @
 _____|$@
        @@
202  LATIN CAPITAL LETTER E WITH CIRCUMFLEX
   /\\\\$ @
 $____|$@
 $ _|_$ @
 _____|$@
        @@
203  LATIN CAPITAL LETTER E WITH DIAERESIS
 _)  _)$@
 $____|$@
 $ _|$  @
 _____|$@
        @@
204  LATIN CAPITAL LETTER I WITH GRAVE
 \\_\\$ @
 _ _|$@
 | |$ @
 ___|$@
      @@
205  LATIN CAPITAL LETTER I WITH ACUTE
  _/$ @
 _ _|$@
  $|$ @
 ___|$@
      @@
206  LATIN CAPITAL LETTER I WITH CIRCUMFLEX
 /\\\\$ @
 _ _|$@
  $|$ @
 ___|$@
      @@
207  LATIN CAPITAL LETTER I WITH DIAERESIS
 _)  _)$@
  _ _|$ @
   $|$  @
  ___|$ @
        @@
208  LATIN CAPITAL LETTER ETH
    __ \\$ @
    |   |$@
 __ __| |$@
   ____/$ @
          @@
209  LATIN CAPITAL LETTER N WITH TILDE
  / _/$@
 $ \\ |$@
 $.  |$@
 _|\\_|$@
       @@
210  LATIN CAPITAL LETTER O WITH GRAVE
  \\_\\$  @
  $_ \\$ @
 $|   |$@
 \\___/$ @
        @@
211  LATIN CAPITAL LETTER O WITH ACUTE
   _/$  @
  $_ \\$ @
 $|   |$@
 \\___/$ @
        @@
212  LATIN CAPITAL LETTER O WITH CIRCUMFLEX
   /\\\\$ @
  $_ \\$ @
 $|   |$@
 \\___/$ @
        @@
213  LATIN CAPITAL LETTER O WITH TILDE
  / _/$ @
  $_ \\$ @
 $|   |$@
 \\___/$ @
        @@
214  LATIN CAPITAL LETTER O WITH DIAERESIS
 _)  _)$@
  $_ \\$ @
 $|   |$@
 \\___/$ @
        @@
215  MULTIPLICATION SIGN
      @
  \\ \\$@
 ,  '$@
 \\/\\/$@
      @@
216  LATIN CAPITAL LETTER O WITH STROKE
  $_ /$ @
 $| / |$@
 $ /  |$@
 _/__/$ @
        @@
217  LATIN CAPITAL LETTER U WITH GRAVE
  \\_\\$  @
 $|   |$@
 $|   |$@
 \\___/$ @
        @@
218  LATIN CAPITAL LETTER U WITH ACUTE
   _/$  @
 $|   |$@
 $|   |$@
 \\___/$ @
        @@
219  LATIN CAPITAL LETTER U WITH CIRCUMFLEX
   /\\\\$ @
 $|   |$@
 $|   |$@
 \\___/$ @
        @@
220  LATIN CAPITAL LETTER U WITH DIAERESIS
 _)  _)$@
 $|   |$@
 $|   |$@
 \\___/$ @
        @@
221  LATIN CAPITAL LETTER Y WITH ACUTE
    _/$ @
 \\ \\  /$@
  \\  /$ @
   _|$  @
        @@
222  LATIN CAPITAL LETTER THORN
 $|$    @
 $ __ \\$@
 $ ___/$@
 _|$    @
        @@
223  LATIN SMALL LETTER SHARP S
  $_ \\$@
 $|  /$@
 $|\\ \\$@
 $|__/$@
 _|$   @@
224  LATIN SMALL LETTER A WITH GRAVE
  \\_\\$  @
  $_\` |$@
 $(   |$@
 \\__,_|$@
        @@
225  LATIN SMALL LETTER A WITH ACUTE
   _/_$ @
  $_\` |$@
 $(   |$@
 \\__,_|$@
        @@
226  LATIN SMALL LETTER A WITH CIRCUMFLEX
   /\\\\$ @
  $_\` |$@
 $(   |$@
 \\__,_|$@
        @@
227  LATIN SMALL LETTER A WITH TILDE
  / _/$ @
  $_\` |$@
 $(   |$@
 \\__,_|$@
        @@
228  LATIN SMALL LETTER A WITH DIAERESIS
 _)  _)$@
  $_\` |$@
 $(   |$@
 \\__,_|$@
        @@
229  LATIN SMALL LETTER A WITH RING ABOVE
   ( )$ @
  $_ '|$@
 $(   |$@
 \\__,_|$@
        @@
230  LATIN SMALL LETTER AE
           @
  $_\`  _ \\$@
 $(    __/$@
 \\__,____|$@
           @@
231  LATIN SMALL LETTER C WITH CEDILLA
       @
  $__|$@
 $($   @
 \\___|$@
   _)$ @@
232  LATIN SMALL LETTER E WITH GRAVE
  \\_\\$ @
  $_ \\$@
 $ __/$@
 \\___|$@
       @@
233  LATIN SMALL LETTER E WITH ACUTE
   _/$ @
  $_ \\$@
 $ __/$@
 \\___|$@
       @@
234  LATIN SMALL LETTER E WITH CIRCUMFLEX
  /\\\\$ @
  $_ \\$@
 $ __/$@
 \\___|$@
       @@
235  LATIN SMALL LETTER E WITH DIAERESIS
 _)  _)$@
  $_ \\$ @
 $ __/$ @
 \\___|$ @
        @@
236  LATIN SMALL LETTER I WITH GRAVE
 \\_\\$@
  $|$@
  $|$@
  _|$@
     @@
237  LATIN SMALL LETTER I WITH ACUTE
 _/$@
 $|$@
 $|$@
 _|$@
    @@
238  LATIN SMALL LETTER I WITH CIRCUMFLEX
 /\\\\$@
 $|$ @
 $|$ @
 _|$ @
     @@
239  LATIN SMALL LETTER I WITH DIAERESIS
 _)  _)$@
   $|$  @
   $|$  @
   _|$  @
        @@
240  LATIN SMALL LETTER ETH
   \`  <$ @
   \\/\\ |$@
  $__\` |$@
 \\____/$ @
         @@
241  LATIN SMALL LETTER N WITH TILDE
  / _/$ @
 $'_ \\$ @
 $|   |$@
 _|  _|$@
        @@
242  LATIN SMALL LETTER O WITH GRAVE
  \\_\\$  @
  $_ \\$ @
 $(   |$@
 \\___/$ @
        @@
243  LATIN SMALL LETTER O WITH ACUTE
   _/$  @
  $_ \\$ @
 $(   |$@
 \\___/$ @
        @@
244  LATIN SMALL LETTER O WITH CIRCUMFLEX
   /\\\\$ @
  $_ \\$ @
 $(   |$@
 \\___/$ @
        @@
245  LATIN SMALL LETTER O WITH TILDE
  / _/$ @
  $_ \\$ @
 $(   |$@
 \\___/$ @
        @@
246  LATIN SMALL LETTER O WITH DIAERESIS
 _)  _)$@
  $_ \\$ @
 $(   |$@
 \\___/$ @
        @@
247  DIVISION SIGN
        @
   _)$  @
 _____|$@
   _)$  @
        @@
248  LATIN SMALL LETTER O WITH STROKE
         @
  $_ /\\$ @
 $( /  |$@
 \\_/__/$ @
         @@
249  LATIN SMALL LETTER U WITH GRAVE
  \\_\\$  @
 $|   |$@
 $|   |$@
 \\__,_|$@
        @@
250  LATIN SMALL LETTER U WITH ACUTE
   _/$  @
 $|   |$@
 $|   |$@
 \\__,_|$@
        @@
251  LATIN SMALL LETTER U WITH CIRCUMFLEX
   /\\\\$ @
 $|   |$@
 $|   |$@
 \\__,_|$@
        @@
252  LATIN SMALL LETTER U WITH DIAERESIS
 _)  _)$@
 $|   |$@
 $|   |$@
 \\__,_|$@
        @@
253  LATIN SMALL LETTER Y WITH ACUTE
   _/$  @
 $|   |$@
 $|   |$@
 \\__, |$@
 ____/$ @@
254  LATIN SMALL LETTER THORN
 $|$    @
 $__ \\$ @
 $|   |$@
 $.__/$ @
 _|$    @@
255  LATIN SMALL LETTER Y WITH DIAERESIS
 _)  _)$@
 $|   |$@
 $|   |$@
 \\__, |$@
 ____/$ @@
`});var Pi={};_t(Pi,{default:()=>V$});var V$,wi=J_(()=>{V$=`flf2a$ 6 5 16 15 16
Speed by Claude Martins 2/95 -- based on Slant
Includes ISO Latin-1
figlet release 2.1 -- 12 Aug 1994
Permission is hereby given to modify this font, as long as the
modifier's name is placed on a comment line.

Explanation of first line:
flf2 - "magic number" for file identification
a    - should always be \`a', for now
$    - the "hardblank" -- prints as a blank, but can't be smushed
6    - height of a character
5    - height of a character, not including descenders
14   - max line length (excluding comment lines) + a fudge factor
15   - default smushmode for this font
16   - number of comment lines

     $$@
    $$ @
   $$  @
  $$   @
 $$    @
$$     @@
______@
___  /@
__  / @
 /_/  @
(_)   @
      @@
___ _ @
_( | )@
_|/|/ @
  $   @
 $    @
      @@
_______ __ @
____/ // /_@
_ _  _  __/@
/_  _  __/ @
 /_//_/    @
           @@
_______@
____/ /@
__  __/@
_(_  ) @
/  _/  @
/_/    @@
____   __@
__(_)_/_/@
____/_/  @
__/_/_   @
/_/ (_)  @
         @@
______   @
__( _ )  @
_  __ \\/|@
/ /_/  < @
\\____/\\/ @
         @@
___ @
_( )@
_|/ @
 $  @
$   @
    @@
_______@
____/_/@
__  /  @
_  /   @
/ /    @
|_|    @@
______ @
____| |@
____  /@
___  / @
__/_/  @
/_/    @@
_____  @
____/|_@
_|    /@
/_ __| @
 |/    @
       @@
       @
______ @
___/ /_@
/_  __/@
 /_/   @
       @@
    @
    @
    @
___ @
_( )@
_|/ @@
        @
        @
________@
_/_____/@
   $    @
        @@
    @
    @
    @
___ @
_(_)@
    @@
_________@
______/_/@
____/_/  @
__/_/    @
/_/      @
         @@
_______ @
__  __ \\@
_  / / /@
/ /_/ / @
\\____/  @
        @@
______@
__<  /@
__  / @
_  /  @
/_/   @
      @@
______ @
__|__ \\@
____/ /@
_  __/ @
/____/ @
       @@
________@
__|__  /@
___/_ < @
____/ / @
/____/  @
        @@
_____ __@
__  // /@
_  // /_@
/__  __/@
  /_/   @
        @@
__________@
___  ____/@
______ \\  @
 ____/ /  @
/_____/   @
          @@
________@
__  ___/@
_  __ \\ @
/ /_/ / @
\\____/  @
        @@
______@
/__  /@
__  / @
_  /  @
/_/   @
      @@
_______ @
__( __ )@
_  __  |@
/ /_/ / @
\\____/  @
        @@
_______ @
__  __ \\@
_  /_/ /@
_\\__, / @
/____/  @
        @@
      @
_____ @
___(_)@
___   @
_(_)  @
      @@
      @
_____ @
___(_)@
___   @
_( )  @
_|/   @@
____@
_  /@
/ / @
\\ \\ @
 \\_\\@
    @@
       @
_______@
_ ____/@
/____/ @
  $    @
       @@
___  @
__ \\ @
___ \\@
__  /@
_/_/ @
     @@
_____ @
_ __ \\@
__/ _/@
_/_/  @
(_)   @
      @@
_________ @
__  ____ \\@
_  / __ \`/@
/ / /_/ / @
\\ \\__,_/  @
 \\____/   @@
_______ @
___    |@
__  /| |@
_  ___ |@
/_/  |_|@
        @@
________ @
___  __ )@
__  __  |@
_  /_/ / @
/_____/  @
         @@
_________@
__  ____/@
_  /     @
/ /___   @
\\____/   @
         @@
________ @
___  __ \\@
__  / / /@
_  /_/ / @
/_____/  @
         @@
__________@
___  ____/@
__  __/   @
_  /___   @
/_____/   @
          @@
__________@
___  ____/@
__  /_    @
_  __/    @
/_/       @
          @@
_________@
__  ____/@
_  / __  @
/ /_/ /  @
\\____/   @
         @@
______  __@
___  / / /@
__  /_/ / @
_  __  /  @
/_/ /_/   @
          @@
________@
____  _/@
 __  /  @
__/ /   @
/___/   @
        @@
_________@
______  /@
___ _  / @
/ /_/ /  @
\\____/   @
         @@
______ __@
___  //_/@
__  ,<   @
_  /| |  @
/_/ |_|  @
         @@
______ @
___  / @
__  /  @
_  /___@
/_____/@
       @@
______  ___@
___   |/  /@
__  /|_/ / @
_  /  / /  @
/_/  /_/   @
           @@
_____   __@
___  | / /@
__   |/ / @
_  /|  /  @
/_/ |_/   @
          @@
_______ @
__  __ \\@
_  / / /@
/ /_/ / @
\\____/  @
        @@
________ @
___  __ \\@
__  /_/ /@
_  ____/ @
/_/      @
         @@
_______ @
__  __ \\@
_  / / /@
/ /_/ / @
\\___\\_\\ @
        @@
________ @
___  __ \\@
__  /_/ /@
_  _, _/ @
/_/ |_|  @
         @@
________@
__  ___/@
_____ \\ @
____/ / @
/____/  @
        @@
________@
___  __/@
__  /   @
_  /    @
/_/     @
        @@
_____  __@
__  / / /@
_  / / / @
/ /_/ /  @
\\____/   @
         @@
___    __@
__ |  / /@
__ | / / @
__ |/ /  @
_____/   @
         @@
___       __@
__ |     / /@
__ | /| / / @
__ |/ |/ /  @
____/|__/   @
            @@
____  __@
__  |/ /@
__    / @
_    |  @
/_/|_|  @
        @@
__  __@
_ \\/ /@
__  / @
_  /  @
/_/   @
      @@
______@
___  /@
__  / @
_  /__@
/____/@
      @@
________@
____  _/@
___  /  @
__  /   @
_  /    @
/__/    @@
___    @
__ \\   @
___ \\  @
____ \\ @
______\\@
       @@
________@
____/  /@
____  / @
___  /  @
__/ /   @
/__/    @@
_ //|@
_|/||@
  $  @
 $   @
$    @
     @@
        @
        @
        @
        @
________@
_/_____/@@
___ @
_( )@
__V @
 $  @
$   @
    @@
        @
______ _@
_  __ \`/@
/ /_/ / @
\\__,_/  @
        @@
______  @
___  /_ @
__  __ \\@
_  /_/ /@
/_.___/ @
        @@
       @
_______@
_  ___/@
/ /__  @
\\___/  @
       @@
_________@
______  /@
_  __  / @
/ /_/ /  @
\\__,_/   @
         @@
      @
_____ @
_  _ \\@
/  __/@
\\___/ @
      @@
________@
___  __/@
__  /_  @
_  __/  @
/_/     @
        @@
         @
_______ _@
__  __ \`/@
_  /_/ / @
_\\__, /  @
/____/   @@
______  @
___  /_ @
__  __ \\@
_  / / /@
/_/ /_/ @
        @@
_____ @
___(_)@
__  / @
_  /  @
/_/   @
      @@
________ @
______(_)@
_____  / @
____  /  @
___  /   @
/___/    @@
______  @
___  /__@
__  //_/@
_  ,<   @
/_/|_|  @
        @@
______@
___  /@
__  / @
_  /  @
/_/   @
      @@
            @
_______ ___ @
__  __ \`__ \\@
_  / / / / /@
/_/ /_/ /_/ @
            @@
        @
_______ @
__  __ \\@
_  / / /@
/_/ /_/ @
        @@
       @
______ @
_  __ \\@
/ /_/ /@
\\____/ @
       @@
         @
________ @
___  __ \\@
__  /_/ /@
_  .___/ @
/_/      @@
        @
______ _@
_  __ \`/@
/ /_/ / @
\\__, /  @
  /_/   @@
        @
________@
__  ___/@
_  /    @
/_/     @
        @@
        @
________@
__  ___/@
_(__  ) @
/____/  @
        @@
_____ @
__  /_@
_  __/@
/ /_  @
\\__/  @
      @@
        @
____  __@
_  / / /@
/ /_/ / @
\\__,_/  @
        @@
        @
___   __@
__ | / /@
__ |/ / @
_____/  @
        @@
           @
___      __@
__ | /| / /@
__ |/ |/ / @
____/|__/  @
           @@
        @
____  __@
__  |/_/@
__>  <  @
/_/|_|  @
        @@
         @
_____  __@
__  / / /@
_  /_/ / @
_\\__, /  @
/____/   @@
      @
______@
___  /@
__  /_@
_____/@
      @@
_______@
____/_/@
__/_/  @
< <    @
/ /    @
\\_\\    @@
_______@
____  /@
___  / @
__  /  @
_  /   @
/_/    @@
____ _ @
____| |@
____/ /@
____>_>@
__/_/  @
/_/    @@
__/\\//@
_//\\/ @
  $   @
 $    @
$     @
      @@
_____  _ @
___(_)(_)@
__  _ |  @
_  __ |  @
/_/ |_|  @
         @@
____   _ @
__(_)_(_)@
_  __ \\  @
/ /_/ /  @
\\____/   @
         @@
____   _ @
__(_) (_)@
_  / / / @
/ /_/ /  @
\\____/   @
         @@
____   _ @
__(_)_(_)@
_  __ \`/ @
/ /_/ /  @
\\__,_/   @
         @@
____   _ @
__(_)_(_)@
_  __ \\  @
/ /_/ /  @
\\____/   @
         @@
____   _ @
__(_) (_)@
_  / / / @
/ /_/ /  @
\\__,_/   @
         @@
_________ @
____  __ \\@
___  / / /@
__  /_| | @
_  //__/  @
/_/       @@
160
     $$@
    $$ @
   $$  @
  $$   @
 $$    @
$$     @@
161
_____ @
___(_)@
__  / @
_  /  @
/_/   @
      @@
162
_______@
____/ /@
_  ___/@
/ /__  @
\\  _/  @
/_/    @@
163
_________ @
____  ,__\\@
___/ /_   @
__/ /___  @
(_,____/  @
          @@
164
___ /|___/|@
___| __  / @
__  /_/ /  @
_ ___  |   @
|/   |/    @
           @@
165
___ ____@
___| / /@
_ _  __/@
/_  __/ @
 /_/    @
        @@
166
_______@
____  /@
_____/ @
____   @
_  /   @
/_/    @@
167
_______ @
____/ _)@
__  | | @
_| || | @
_| |_/  @
(__/    @@
168
___   _ @
_(_) (_)@
  $   $ @
 $   $  @
$   $   @
        @@
169
__________  @
___  _____\\ @
__  / ___/ |@
_  / /__  / @
|  \\___/ /  @
 \\______/   @@
170
______ _@
__  _ \`/@
__\\_,_/ @
/____/  @
 $      @
        @@
171
______@
_  / /@
/ / / @
\\ \\ \\ @
 \\_\\_\\@
      @@
172
        @
________@
_/___  /@
    /_/ @
  $     @
        @@
173
       @
       @
_______@
_/____/@
   $   @
       @@
174
__________  @
___  ___  \\ @
__  / _ \\  |@
_  / , _/ / @
| /_/|_| /  @
 \\______/   @@
175
________@
_/_____/@
   $    @
  $     @
 $      @
        @@
176
_____ @
_  _ \\@
/ // /@
\\___/ @
 $    @
      @@
177
________ @
_____/ /_@
____  __/@
___/_/_  @
/_____/  @
         @@
178
__ ___ @
__|_  |@
_  __/ @
/____/ @
 $     @
       @@
179
__ ____@
__|_  /@
__/_ < @
/____/ @
 $     @
       @@
180
____@
_/_/@
  $ @
 $  @
$   @
    @@
181
          @
______  __@
___  / / /@
__  /_/ / @
_  ._,_/  @
/_/       @@
182
_________@
_  _    /@
/ (/ / / @
\\_  / /  @
 /_/_/   @
         @@
183
    @
___ @
_(_)@
  $ @
 $  @
    @@
184 
    @
    @
    @
    @
___ @
_/_)@@
185
_____@
_<  /@
_  / @
/_/  @
$    @
     @@
186
______ @
__  _ \\@
__\\___/@
/____/ @
 $     @
       @@
187
_____  @
__ \\ \\ @
___ \\ \\@
__  / /@
___/_/ @
       @@
188
_____   __ @
_<  / _/_/ @
_/ /_/_/___@
/_//_// / /@
 /_/ /_  _/@
      /_/  @@
189
_____   __   @
_<  / _/_/__ @
_/ /_/_/|_  |@
/_//_/ / __/ @
 /_/  /____/ @
             @@
190
__ ____    __ @
__|_  /  _/_/ @
__/_ < _/_/___@
/____//_// / /@
    /_/ /_  _/@
         /_/  @@
191
___ _ @
___(_)@
__  / @
/ _/_ @
\\___/ @
      @@
192
______ @
____\\_\\@
__  _ |@
_  __ |@
/_/ |_|@
       @@
193
_______@
____/_/@
__  _ |@
_  __ |@
/_/ |_|@
       @@
194
____ //|@
____|/||@
__  _ | @
_  __ | @
/_/ |_| @
        @@
195
_____/\\//@
____//\\/ @
__  _ |  @
_  __ |  @
/_/ |_|  @
         @@
196
_____  _ @
___(_)(_)@
__  _ |  @
_  __ |  @
/_/ |_|  @
         @@
197
____(())@
___    |@
__  /| |@
_  ___ |@
/_/  |_|@
        @@
198
______________@
___      ____/@
__  /|  __/   @
_  __  /___   @
/_/ /_____/   @
              @@
199
_________@
__  ____/@
_  /     @
/ /___   @
\\____/   @
 /_)     @@
200
______ @
____\\_\\@
__  __/@
_  _/  @
/___/  @
       @@
201
_______@
____/_/@
__  __/@
_  _/  @
/___/  @
       @@
202
____ //|@
____|/||@
__  __/ @
_  _/   @
/___/   @
        @@
203
_____  _ @
___(_)(_)@
__  __/  @
_  _/    @
/___/    @
         @@
204
______ @
____\\_\\@
__   _/@
__/ /  @
/___/  @
       @@
205
_______@
____/_/@
__   _/@
__/ /  @
/___/  @
       @@
206
____ //|@
____|/||@
__   _/ @
__/ /   @
/___/   @
        @@
207
_____  _ @
___(_)(_)@
__   _/  @
__/ /    @
/___/    @
         @@
208
_________ @
____  __ \\@
___  /_/ /@
/_  __/ / @
 /_____/  @
          @@
209
_____/\\//@
____//\\/ @
__  |/ / @
_     /  @
/_/|_/   @
         @@
210
______ @
____\\_\\@
_  __ \\@
/ /_/ /@
\\____/ @
       @@
211
_______@
____/_/@
_  __ \\@
/ /_/ /@
\\____/ @
       @@
212
___ //|@
___|/||@
_  __ \\@
/ /_/ /@
\\____/ @
       @@
213
____/\\//@
___//\\/ @
_  __ \\ @
/ /_/ / @
\\____/  @
        @@
214
____   _ @
__(_)_(_)@
_  __ \\  @
/ /_/ /  @
\\____/   @
         @@
215
     @
__   @
_/|/|@
 > < @
|/|/ @
     @@
216
________ @
__  _// \\@
_  //// /@
/ //// / @
\\_//__/  @
         @@
217
______  @
____\\_\\_@
_  / / /@
/ /_/ / @
\\____/  @
        @@
218
_______ @
____/_/_@
_  / / /@
/ /_/ / @
\\____/  @
        @@
219
___ //| @
___|/||_@
_  / / /@
/ /_/ / @
\\____/  @
        @@
220
____   _ @
__(_) (_)@
_  / / / @
/ /_/ /  @
\\____/   @
         @@
221
______ @
___/_/_@
__ \\/ /@
___  / @
__/_/  @
       @@
222
______  @
___  /_ @
__  __ \\@
_  ____/@
/_/     @
        @@
223
_________ @
____  __ \\@
___  / / /@
__  /_| | @
_  //__/  @
/_/       @@
224
______  @
____\\_\\_@
_  __ \`/@
/ /_/ / @
\\__,_/  @
        @@
225
_______ @
____/_/_@
_  __ \`/@
/ /_/ / @
\\__,_/  @
        @@
226
___ //| @
___|/||_@
_  __ \`/@
/ /_/ / @
\\__,_/  @
        @@
227
____/\\//@
___//\\/_@
_  __ \`/@
/ /_/ / @
\\__,_/  @
        @@
228
____   _ @
__(_)_(_)@
_  __ \`/ @
/ /_/ /  @
\\__,_/   @
         @@
229
_______ @
____(())@
_  __ \`/@
/ /_/ / @
\\__,_/  @
        @@
230
           @
______ ___ @
_  __ \` _ \\@
/ /_/   __/@
\\__,_____/ @
           @@
231
       @
_______@
_  ___/@
/ /__  @
\\___/  @
/_)    @@
232
_____ @
___\\_\\@
_  _ \\@
/  __/@
\\___/ @
      @@
233
______@
___/_/@
_  _ \\@
/  __/@
\\___/ @
      @@
234
___ //|@
___|/||@
_  _ \\ @
/  __/ @
\\___/  @
       @@
235
____  _ @
__(_)(_)@
_  _ \\  @
/  __/  @
\\___/   @
        @@
236
_____ @
___\\_\\@
__  / @
_  /  @
/_/   @
      @@
237
______@
___/_/@
__  / @
_  /  @
/_/   @
      @@
238
___ //|@
___|/||@
__  /  @
_  /   @
/_/    @
       @@
239
_ _   _ @
_(_)_(_)@
__/ /   @
_  /    @
/_/     @
        @@
240
____ || @
____=||=@
____ || @
/ __\` | @
\\____/  @
        @@
241
_____/\\//@
____//\\/ @
__  __ \\ @
_  / / / @
/_/ /_/  @
         @@
242
______ @
____\\_\\@
_  __ \\@
/ /_/ /@
\\____/ @
       @@
243
_______@
____/_/@
_  __ \\@
/ /_/ /@
\\____/ @
       @@
244
___ //|@
___|/||@
_  __ \\@
/ /_/ /@
\\____/ @
       @@
245
____/\\//@
___//\\/ @
_  __ \\ @
/ /_/ / @
\\____/  @
        @@
246
____   _ @
__(_)_(_)@
_  __ \\  @
/ /_/ /  @
\\____/   @
         @@
247
       @
_____  @
___(_)_@
/_____/@
 (_)   @
       @@
248
        @
_______ @
_  _// \\@
/ //// /@
\\_//__/ @
        @@
249
______  @
____\\_\\_@
_  / / /@
/ /_/ / @
\\__,_/  @
        @@
250
_______ @
____/_/_@
_  / / /@
/ /_/ / @
\\__,_/  @
        @@
251
___ //| @
___|/||_@
_  / / /@
/ /_/ / @
\\__,_/  @
        @@
252
____   _ @
__(_) (_)@
_  / / / @
/ /_/ /  @
\\__,_/   @
         @@
253
________ @
_____/_/_@
__  / / /@
_  /_/ / @
_\\__, /  @
/____/   @@
254
_______  @
____  /_ @
___  __ \\@
__  /_/ /@
_  .___/ @
/_/      @@
255
_____   _ @
___(_) (_)@
__  / / / @
_  /_/ /  @
_\\__, /   @
/____/    @@
`});var Oi={};_t(Oi,{default:()=>X$});var X$,Hi=J_(()=>{X$=`flf2a$ 7 6 22 15 4
starwars.flf by Ryan Youck (youck@cs.uregina.ca) Dec 25/1994
I am not responsible for use of this font  
Based on Big.flf by Glenn Chappell

$ $@
$ $@
$ $@
$ $@
$ $@
$ $@
$ $@@
 __ $@
|  |$@
|  |$@
|  |$@
|__|$@
(__)$@
    $@@
 _ _ @
( | )@
 V V @
  $  @
  $  @
  $  @
     @@
   _  _   @
 _| || |_$@
|_  __  _|@
 _| || |_ @
|_  __  _|@
  |_||_| $@
          @@
     __,--,_.@
    /       |@
   |   (----\`@
    \\   \\   $@
.----)   |  $@
|_    __/   $@
  '--'      $@@
  _     ___$ @
 / \\   /  /$ @
( o ) /  / $ @
 \\_/ /  / _$ @
    /  / / \\ @
   /  / ( o )@
  /__/   \\_/ @@
        @
  ___   @
 ( _ ) $@
 / _ \\/\\@
| (_>  <@
 \\___/\\/@
       $@@
 __ @
(_ )@
 |/ @
  $ @
  $ @
  $ @
    @@
  ___@
 /  /@
|  |$@
|  |$@
|  |$@
|  |$@
 \\__\\@@
___  @
\\  \\ @
 |  |@
 |  |@
 |  |@
 |  |@
/__/ @@
    _    @
 /\\| |/\\ @
 \\ \` ' /$@
|_     _|@
 / , . \\$@
 \\/|_|\\/ @
         @@
       @
   _   @
 _| |_$@
|_   _|@
  |_| $@
   $   @
       @@
    @
    @
  $ @
  $ @
 __ @
(_ )@
 |/ @@
        @
        @
 ______ @
|______|@
    $   @
    $   @
        @@
    @
    @
    @
  $ @
 __ @
(__)@
    @@
     ___@
    /  /@
   /  / @
  /  /$ @
 /  /$  @
/__/$   @
        @@
  ___  $@
 / _ \\ $@
| | | |$@
| | | |$@
| |_| |$@
 \\___/ $@
       $@@
 __ $@
/_ |$@
 | |$@
 | |$@
 | |$@
 |_|$@
    $@@
 ___  $@
|__ \\ $@
  $) |$@
  / / $@
 / /_ $@
|____|$@
      $@@
 ____  $@
|___ \\ $@
  __) |$@
 |__ < $@
 ___) |$@
|____/ $@
       $@@
 _  _   $@
| || |  $@
| || |_ $@
|__   _|$@
   | |  $@
   |_|  $@
        $@@
 _____ $@
| ____|$@
| |__  $@
|___ \\ $@
 ___) |$@
|____/ $@
       $@@
   __  $@
  / /  $@
 / /_  $@
| '_ \\ $@
| (_) |$@
 \\___/ $@
       $@@
 ______ $@
|____  |$@
   $/ / $@
   / /  $@
  / /   $@
 /_/    $@
        $@@
  ___  $@
 / _ \\ $@
| (_) |$@
 > _ < $@
| (_) |$@
 \\___/ $@
       $@@
  ___  $@
 / _ \\ $@
| (_) |$@
 \\__, |$@
   / / $@
  /_/  $@
       $@@
   @
 _ @
(_)@
 $ @
 _ @
(_)@
   @@
   @
 _ @
(_)@
 $ @
 _ @
( )@
|/ @@
   ___@
  /  /@
 /  /$@
<  <$ @
 \\  \\$@
  \\__\\@
      @@
        @
 ______ @
|______|@
 ______ @
|______|@
        @
        @@
___   @
\\  \\$ @
 \\  \\ @
  >  >@
 /  / @
/__/$ @
      @@
 ______  $@
|      \\ $@
\`----)  |$@
    /  / $@
   |__|  $@
    __   $@
   (__)  $@@
   ____  @
  / __ \\ @
 / / _\` |@
| | (_| |@
 \\ \\__,_|@
  \\____/ @
         @@
     ___  $   @
    /   \\ $   @
   /  ^  \\$   @
  /  /_\\  \\$  @
 /  _____  \\$ @
/__/     \\__\\$@
             $@@
.______  $@
|   _  \\ $@
|  |_)  |$@
|   _  < $@
|  |_)  |$@
|______/ $@
         $@@
  ______$@
 /      |@
|  ,----'@
|  |    $@
|  \`----.@
 \\______|@
        $@@
 _______ $@
|       \\$@
|  .--.  |@
|  |  |  |@
|  '--'  |@
|_______/$@
         $@@
 _______ @
|   ____|@
|  |__  $@
|   __| $@
|  |____ @
|_______|@
         @@
 _______ @
|   ____|@
|  |__  $@
|   __| $@
|  |   $ @
|__|     @
         @@
  _______ @
 /  _____|@
|  |  __ $@
|  | |_ |$@
|  |__| |$@
 \\______|$@
         $@@
 __    __ $@
|  |  |  |$@
|  |__|  |$@
|   __   |$@
|  |  |  |$@
|__|  |__|$@
          $@@
 __ $@
|  |$@
|  |$@
|  |$@
|  |$@
|__|$@
    $@@
       __ $@
      |  |$@
      |  |$@
.--.  |  |$@
|  \`--'  |$@
 \\______/ $@
          $@@
 __  ___$@
|  |/  /$@
|  '  / $@
|    <  $@
|  .  \\ $@
|__|\\__\\$@
        $@@
 __     $@
|  |    $@
|  |    $@
|  |    $@
|  \`----.@
|_______|@
        $@@
.___  ___.$@
|   \\/   |$@
|  \\  /  |$@
|  |\\/|  |$@
|  |  |  |$@
|__|  |__|$@
          $@@
.__   __.$@
|  \\ |  |$@
|   \\|  |$@
|  . \`  |$@
|  |\\   |$@
|__| \\__|$@
         $@@
  ______  $@
 /  __  \\ $@
|  |  |  |$@
|  |  |  |$@
|  \`--'  |$@
 \\______/ $@
          $@@
.______  $@
|   _  \\ $@
|  |_)  |$@
|   ___/ $@
|  |  $   @
| _|  $   @
      $   @@
  ______    $ @
 /  __  \\   $ @
|  |  |  |  $ @
|  |  |  |  $ @
|  \`--'  '--. @
 \\_____\\_____\\@
            $ @@
.______    $ @
|   _  \\   $ @
|  |_)  |  $ @
|      /   $ @
|  |\\  \\----.@
| _| \`._____|@
            $@@
     _______.@
    /       |@
   |   (----\`@
    \\   \\   $@
.----)   |  $@
|_______/   $@
            $@@
.___________.@
|           |@
\`---|  |----\`@
    |  |   $ @
    |  |   $ @
    |__|   $ @
           $ @@
 __    __ $@
|  |  |  |$@
|  |  |  |$@
|  |  |  |$@
|  \`--'  |$@
 \\______/ $@
          $@@
____    ____$@
\\   \\  /   /$@
 \\   \\/   /$ @
  \\      /$  @
   \\    /$   @
    \\__/$    @
        $    @@
____    __    ____$@
\\   \\  /  \\  /   /$@
 \\   \\/    \\/   /$ @
  \\            /$  @
   \\    /\\    /$   @
    \\__/  \\__/$    @
              $    @@
___   ___$@
\\  \\ /  /$@
 \\  V  / $@
  >   <  $@
 /  .  \\ $@
/__/ \\__\\$@
         $@@
____    ____$@
\\   \\  /   /$@
 \\   \\/   /$ @
  \\_    _/$  @
    |  |$    @
    |__|$    @
        $    @@
 ________ $@
|       / $@
\`---/  /  $@
   /  /   $@
  /  /----.@
 /________|@
          $@@
 ____ @
|    |@
|  |-\`@
|  | $@
|  | $@
|  |-.@
|____|@@
___     @
\\  \\ $  @
 \\  \\$  @
  \\  \\$ @
   \\  \\$@
    \\__\\@
        @@
 ____ @
|    |@
\`-|  |@
  |  |@
  |  |@
.-|  |@
|____|@@
  ___  @
 /   \\ @
/--^--\\@
      $@
      $@
      $@
      $@@
        @
        @
        @
    $   @
    $   @
 ______ @
|______|@@
 __ @
( _)@
 \\| @
  $ @
  $ @
  $ @
    @@
     ___  $   @
    /   \\ $   @
   /  ^  \\$   @
  /  /_\\  \\$  @
 /  _____  \\$ @
/__/     \\__\\$@
             $@@
.______  $@
|   _  \\ $@
|  |_)  |$@
|   _  < $@
|  |_)  |$@
|______/ $@
         $@@
  ______$@
 /      |@
|  ,----'@
|  |    $@
|  \`----.@
 \\______|@
        $@@
 _______ $@
|       \\$@
|  .--.  |@
|  |  |  |@
|  '--'  |@
|_______/$@
         $@@
 _______ @
|   ____|@
|  |__  $@
|   __| $@
|  |____ @
|_______|@
         @@
 _______ @
|   ____|@
|  |__  $@
|   __| $@
|  |   $ @
|__|     @
         @@
  _______ @
 /  _____|@
|  |  __ $@
|  | |_ |$@
|  |__| |$@
 \\______|$@
         $@@
 __    __ $@
|  |  |  |$@
|  |__|  |$@
|   __   |$@
|  |  |  |$@
|__|  |__|$@
          $@@
 __ $@
|  |$@
|  |$@
|  |$@
|  |$@
|__|$@
    $@@
       __ $@
      |  |$@
      |  |$@
.--.  |  |$@
|  \`--'  |$@
 \\______/ $@
          $@@
 __  ___$@
|  |/  /$@
|  '  / $@
|    <  $@
|  .  \\ $@
|__|\\__\\$@
        $@@
 __     $@
|  |    $@
|  |    $@
|  |    $@
|  \`----.@
|_______|@
        $@@
.___  ___.$@
|   \\/   |$@
|  \\  /  |$@
|  |\\/|  |$@
|  |  |  |$@
|__|  |__|$@
          $@@
.__   __.$@
|  \\ |  |$@
|   \\|  |$@
|  . \`  |$@
|  |\\   |$@
|__| \\__|$@
         $@@
  ______  $@
 /  __  \\ $@
|  |  |  |$@
|  |  |  |$@
|  \`--'  |$@
 \\______/ $@
          $@@
.______  $@
|   _  \\ $@
|  |_)  |$@
|   ___/ $@
|  |  $   @
| _|  $   @
      $   @@
  ______    $ @
 /  __  \\   $ @
|  |  |  |  $ @
|  |  |  |  $ @
|  \`--'  '--. @
 \\_____\\_____\\@
            $ @@
.______    $ @
|   _  \\   $ @
|  |_)  |  $ @
|      /   $ @
|  |\\  \\----.@
| _| \`._____|@
            $@@
     _______.@
    /       |@
   |   (----\`@
    \\   \\   $@
.----)   |  $@
|_______/   $@
            $@@
.___________.@
|           |@
\`---|  |----\`@
    |  |   $ @
    |  |   $ @
    |__|   $ @
           $ @@
 __    __ $@
|  |  |  |$@
|  |  |  |$@
|  |  |  |$@
|  \`--'  |$@
 \\______/ $@
          $@@
____    ____$@
\\   \\  /   /$@
 \\   \\/   /$ @
  \\      /$  @
   \\    /$   @
    \\__/$    @
        $    @@
____    __    ____$@
\\   \\  /  \\  /   /$@
 \\   \\/    \\/   /$ @
  \\            /$  @
   \\    /\\    /$   @
    \\__/  \\__/$    @
              $    @@
___   ___$@
\\  \\ /  /$@
 \\  V  / $@
  >   <  $@
 /  .  \\ $@
/__/ \\__\\$@
         $@@
____    ____$@
\\   \\  /   /$@
 \\   \\/   /$ @
  \\_    _/$  @
    |  |$    @
    |__|$    @
        $    @@
 ________ $@
|       / $@
\`---/  /  $@
   /  /   $@
  /  /----.@
 /________|@
          $@@
   ___@
  /  /@
 |  |$@
/  /$ @
\\  \\$ @
 |  |$@
  \\__\\@@
 __ $@
|  |$@
|  |$@
|  |$@
|  |$@
|  |$@
|__|$@@
___   @
\\  \\$ @
 |  | @
  \\  \\@
  /  /@
 |  | @
/__/$ @@
  __  _ @
 /  \\/ |@
|_/\\__/ @
     $  @
     $  @
     $  @
        @@
  _   _  @
 (_)_(_) @
   / \\   @
  / _ \\  @
 / ___ \\ @
/_/   \\_\\@
         @@
 _   _ @
(_)_(_)@
 / _ \\ @
| | | |@
| |_| |@
 \\___/ @
       @@
 _   _ @
(_) (_)@
| | | |@
| | | |@
| |_| |@
 \\___/ @
       @@
 _   _ @
(_) (_)@
  __ _ @
 / _\` |@
| (_| |@
 \\__,_|@
       @@
 _   _ @
(_) (_)@
  ___  @
 / _ \\ @
| (_) |@
 \\___/ @
       @@
 _   _ @
(_) (_)@
 _   _ @
| | | |@
| |_| |@
 \\__,_|@
       @@
  ___  @
 / _ \\ @
| | ) |@
| |< < @
| | ) |@
| ||_/ @
|_|    @@
`});var Wi={};_t(Wi,{default:()=>K$});var K$,Ui=J_(()=>{K$=`flf2a$ 7 6 20 15 3
Stop by David Walton <walton@cs.ucdavis.edu>
Derived from Rounded by Nick Miners N.M.Miners@durham.ac.uk
21 August 1994
$$#
$$#
$$#
$$#
$$#
$$#
$$##
 _ #
| |#
| |#
|_|#
 _ #
|_|#
   ##
 _  _ #
( )( )#
|/ |/ #
      #
      #
      #
      ##
   __  _   #
 _|  || |_ #
(_   ||  _)#
 _|  || |_ #
(_   ||  _)#
  |__||_|  #
           ##
   _   #
 _| |_ #
|  ___)#
|___  |#
(_   _|#
  |_|  #
       ##
 _   _ #
(_) | |#
   / / #
  / /  #
 / / _ #
|_| (_)#
       ##
  ___   #
 / _ \\  #
( (_) ) #
 ) _ (  #
( (/  \\ #
 \\__/\\_)#
        ##
 _ #
( )#
|/ #
   #
   #
   #
   ##
   __ #
  / _)#
 / /  #
( (   #
 \\ \\_ #
  \\__)#
      ##
 __   #
(_ \\  #
  \\ \\ #
   ) )#
 _/ / #
(__/  #
      ##
 _  _  _ #
( \\| |/ )#
 \\  _  / #
(_ (_) _)#
 /     \\ #
(_/|_|\\_)#
         ##
       #
   _   #
 _| |_ #
(_   _)#
  |_|  #
       #
       ##
   #
   #
   #
   #
 _ #
( )#
|/ ##
     #
     #
 ___ #
(___)#
     #
     #
     ##
   #
   #
   #
   #
 _ #
(_)#
   ##
     _ #
    | |#
   / / #
  / /  #
 / /   #
|_|    #
       ##
  ______ #
 / __   |#
| | //| |#
| |// | |#
|  /__| |#
 \\_____/ #
         ##
  __ #
 /  |#
/_/ |#
  | |#
  | |#
  |_|#
     ##
 ______  #
(_____ \\ #
  ____) )#
 /_____/ #
 _______ #
(_______)#
         ##
 ________#
(_______/#
   ____  #
  (___ \\ #
 _____) )#
(______/ #
         ##
   __    #
  / /    #
 / /____ #
|___   _)#
    | |  #
    |_|  #
         ##
 _______ #
(_______)#
 ______  #
(_____ \\ #
 _____) )#
(______/ #
         ##
    __  #
   / /  #
  / /_  #
 / __ \\ #
( (__) )#
 \\____/ #
        ##
 _______ #
(_______)#
      _  #
     / ) #
    / /  #
   (_/   #
         ##
  _____  #
 / ___ \\ #
( (   ) )#
 > > < < #
( (___) )#
 \\_____/ #
         ##
  ____  #
 / __ \\ #
( (__) )#
 \\__  / #
   / /  #
  /_/   #
        ##
   #
   #
 _ #
(_)#
 _ #
(_)#
   ##
   #
   #
 _ #
(_)#
 _ #
( )#
|/ ##
       #
  _  _ #
 / )/ )#
( (( ( #
 \\_)\\_)#
       #
       ##
     #
 ___ #
(___)#
 ___ #
(___)#
     #
     ##
       #
 _  _  #
( \\( \\ #
 ) )) )#
(_/(_/ #
       #
       ##
 ____  #
(___ \\ #
    ) )#
   /_/ #
   _   #
  (_)  #
       ##
 $       $ #
 $       $ #
 $       $ #
 $    _|_$ #
 $__   | $ #
$(_/|_/|_/$#
 $       $ ##
        #
   /\\   #
  /  \\  #
 / /\\ \\ #
| |__| |#
|______|#
        ##
 ______  #
(____  \\ #
 ____)  )#
|  __  ( #
| |__)  )#
|______/ #
         ##
  ______ #
 / _____)#
| /      #
| |      #
| \\_____ #
 \\______)#
         ##
 _____   #
(____ \\  #
 _   \\ \\ #
| |   | |#
| |__/ / #
|_____/  #
         ##
 _______ #
(_______)#
 _____   #
|  ___)  #
| |_____ #
|_______)#
         ##
 _______ #
(_______)#
 _____   #
|  ___)  #
| |      #
|_|      #
         ##
  ______ #
 / _____)#
| /  ___ #
| | (___)#
| \\____/|#
 \\_____/ #
         ##
 _     _ #
| |   | |#
| |__ | |#
|  __)| |#
| |   | |#
|_|   |_|#
         ##
 _____ #
(_____)#
   _   #
  | |  #
 _| |_ #
(_____)#
       ##
   _____ #
  (_____)#
     _   #
    | |  #
 ___| |  #
(____/   #
         ##
 _    _ #
| |  / )#
| | / / #
| |< <  #
| | \\ \\ #
|_|  \\_)#
        ##
 _       #
| |      #
| |      #
| |      #
| |_____ #
|_______)#
         ##
 ______  #
|  ___ \\ #
| | _ | |#
| || || |#
| || || |#
|_||_||_|#
         ##
 ______  #
|  ___ \\ #
| |   | |#
| |   | |#
| |   | |#
|_|   |_|#
         ##
  _____  #
 / ___ \\ #
| |   | |#
| |   | |#
| |___| |#
 \\_____/ #
         ##
 ______  #
(_____ \\ #
 _____) )#
|  ____/ #
| |      #
|_|      #
         ##
  _____  #
 / ___ \\ #
| |   | |#
| |   |_|#
 \\ \\____ #
  \\_____)#
         ##
 ______  #
(_____ \\ #
 _____) )#
(_____ ( #
      | |#
      |_|#
         ##
    _    #
   | |   #
    \\ \\  #
     \\ \\ #
 _____) )#
(______/ #
         ##
 _______ #
(_______)#
 _       #
| |      #
| |_____ #
 \\______)#
         ##
 _     _ #
| |   | |#
| |   | |#
| |   | |#
| |___| |#
 \\______|#
         ##
 _    _ #
| |  | |#
| |  | |#
 \\ \\/ / #
  \\  /  #
   \\/   #
        ##
 _  _  _ #
| || || |#
| || || |#
| ||_|| |#
| |___| |#
 \\______|#
         ##
 _    _ #
\\ \\  / /#
 \\ \\/ / #
  )  (  #
 / /\\ \\ #
/_/  \\_\\#
        ##
 _     _ #
| |   | |#
| |___| |#
 \\_____/ #
   ___   #
  (___)  #
         ##
 _______ #
(_______)#
   __    #
  / /    #
 / /____ #
(_______)#
         ##
 ___ #
|  _)#
| |  #
| |  #
| |_ #
|___)#
     ##
 _     #
| |    #
 \\ \\   #
  \\ \\  #
   \\ \\ #
    |_|#
       ##
 ___ #
(_  |#
  | |#
  | |#
 _| |#
(___|#
     ##
   /\\  #
  //\\\\ #
 (____)#
       #
       #
       #
       ##
         #
         #
         #
         #
 _______ #
(_______)#
         ##
 _ #
( )#
 \\|#
   #
   #
   #
   ##
       #
       #
  ____ #
 / _  |#
( ( | |#
 \\_||_|#
       ##
 _     #
| |    #
| | _  #
| || \\ #
| |_) )#
|____/ #
       ##
       #
       #
  ____ #
 / ___)#
( (___ #
 \\____)#
       ##
     _ #
    | |#
  _ | |#
 / || |#
( (_| |#
 \\____|#
       ##
       #
       #
  ____ #
 / _  )#
( (/ / #
 \\____)#
       ##
  ___ #
 / __)#
| |__ #
|  __)#
| |   #
|_|   #
      ##
       #
       #
  ____ #
 / _  |#
( ( | |#
 \\_|| |#
(_____|##
 _     #
| |    #
| | _  #
| || \\ #
| | | |#
|_| |_|#
       ##
 _ #
(_)#
 _ #
| |#
| |#
|_|#
   ##
   _ #
  (_)#
   _ #
  | |#
  | |#
 _| |#
(__/ ##
 _     #
| |    #
| |  _ #
| | / )#
| |< ( #
|_| \\_)#
       ##
 _ #
| |#
| |#
| |#
| |#
|_|#
   ##
       #
       #
 ____  #
|    \\ #
| | | |#
|_|_|_|#
       ##
       #
       #
 ____  #
|  _ \\ #
| | | |#
|_| |_|#
       ##
       #
       #
  ___  #
 / _ \\ #
| |_| |#
 \\___/ #
       ##
       #
       #
 ____  #
|  _ \\ #
| | | |#
| ||_/ #
|_|    ##
       #
       #
  ____ #
 / _  |#
| | | |#
 \\_|| |#
    |_|##
       #
       #
  ____ #
 / ___)#
| |    #
|_|    #
       ##
      #
      #
  ___ #
 /___)#
|___ |#
(___/ #
      ##
      #
 _    #
| |_  #
|  _) #
| |__ #
 \\___)#
      ##
       #
       #
 _   _ #
| | | |#
| |_| |#
 \\____|#
       ##
       #
       #
 _   _ #
| | | |#
 \\ V / #
  \\_/  #
       ##
       #
       #
 _ _ _ #
| | | |#
| | | |#
 \\____|#
       ##
       #
       #
 _   _ #
( \\ / )#
 ) X ( #
(_/ \\_)#
       ##
       #
       #
 _   _ #
| | | |#
| |_| |#
 \\__  |#
(____/ ##
       #
       #
 _____ #
(___  )#
 / __/ #
(_____)#
       ##
   __ #
  / _)#
 | |  #
( (   #
 | |_ #
  \\__)#
      ##
 _ #
| |#
|_|#
 _ #
| |#
|_|#
   ##
 __   #
(_ \\  #
  | | #
   ) )#
 _| | #
(__/  #
      ##
  __  _ #
 /  \\/ )#
(_/\\__/ #
        #
        #
        #
        ##
 _     _ #
(_) _ (_)#
   / \\   #
  / _ \\  #
 / /_\\ \\ #
|_______|#
         ##
 _     _ #
(_)___(_)#
 / ___ \\ #
| |   | |#
| |___| |#
 \\_____/ #
         ##
 _     _ #
(_)   (_)#
 _     _ #
| |   | |#
| |___| |#
 \\______|#
         ##
 _   _ #
(_) (_)#
  ____ #
 / _  |#
( ( | |#
 \\_||_|#
       ##
 _   _ #
(_) (_)#
  ___  #
 / _ \\ #
| |_| |#
 \\___/ #
       ##
 _   _ #
(_) (_)#
 _   _ #
| | | |#
| |_| |#
 \\____|#
       ##
  ___  #
 / _ \\ #
| | ) )#
| |< ( #
| | ) )#
|_|(_/ #
       ##
`});var Di={};_t(Di,{default:()=>q$});var q$,ki=J_(()=>{q$=`flf2a$ 4 3 10 0 4
straight.flf		Version 2
by:  Bas Meijer   meijer@info.win.tue.nl   bas@damek.kth.se
fixed by: Ryan Youck  youck@cs.uregina.ca
Disclaimer: most capitals have been designed by someone else
$$@
$$@
$$@
$$@@
  @
| @
. @
  @@
// @
$$ @
   @
   @@
      @
_|_|_ @
-|-|- @
      @@
 ||_ @
(||$ @
_||) @
 ||  @@
   @
0/ @
/0 @
   @@
    @
()/ @
(X  @
    @@
/ @
$ @
$ @
  @@
$/ @
($ @
$\\ @
   @@
\\$ @
$) @
/$ @
   @@
$  $@
$\\/$@
$/\\$@
$  $@@
$   $@
$_|_$@
$ | $@
$   $@@
 $@
$$@
,$@
 $@@
$  $@
$__$@
$  $@
$  $@@
  $@
$ $@
. $@
  $@@
   @
$/ @
/$ @
   @@
$ __  @
$/  \\ @
$\\__/ @
$     @@
$   @
$/| @
$ | @
$   @@
$__  @
$ _) @
$/__ @
$    @@
$__  @
$ _) @
$__) @
$    @@
$     @
$|__| @
$   | @
$     @@
$ __ @
$|_  @
$__) @
$    @@
$ __  @
$/__  @
$\\__) @
$     @@
$___ @
$  / @
$ /  @
$    @@
$ __  @
$(__) @
$(__) @
$     @@
$ __  @
$(__\\ @
$ __/ @
$     @@
  @
. @
. @
  @@
  @
. @
, @
  @@
$ $@
$/$@
$\\$@
$ $@@
$  $@
$__$@
$--$@
$  $@@
$ $@
$\\$@
$/$@
$ $@@
$ _ @
$  )@
$ . @
$   @@
 @
 @
 @
 @@
     @
$/\\  @
/--\\ @
     @@
$__  @
|__) @
|__) @
     @@
$__ @
/   @
\\__ @
    @@
$__  @
|  \\ @
|__/ @
     @@
$__ @
|_  @
|__ @
    @@
$__ @
|_  @
|   @
    @@
$__  @
/ _  @
\\__) @
     @@
$    @
|__| @
|  | @
     @@
$ @
| @
| @
  @@
 $  @
 $| @
__) @
    @@
$   @
|_/ @
| \\ @
    @@
$   @
|   @
|__ @
    @@
$    @
|\\/| @
|  | @
     @@
$    @
|\\ | @
| \\| @
     @@
$__  @
/  \\ @
\\__/ @
     @@
$__  @
|__) @
| $  @
     @@
$__  @
/  \\ @
\\_\\/ @
     @@
$__  @
|__) @
| \\  @
     @@
$__ @
(_  @
__) @
    @@
___ @
$|$ @
 |  @
    @@
$    @
/  \\ @
\\__/ @
     @@
$    @
\\  / @
 \\/  @
     @@
$    @
|  | @
|/\\| @
     @@
$   @
\\_/ @
/ \\ @
    @@
$   @
\\_/ @
 |  @
    @@
___ @
$_/ @
/__ @
    @@
 _ @
|$ @
|_ @
   @@
   @
\\  @
 \\ @
   @@
_  @
$| @
_| @
   @@
   @
/\\ @
$$ @
   @@
   @
   @
__ @
   @@
\\ @
$ @
$ @
  @@
    @
 _  @
(_| @
    @@
    @
|_  @
|_) @
    @@
   @
 _ @
(_ @
   @@
    @
 _| @
(_| @
    @@
   @
 _ @
(- @
   @@
 _ @
(_ @
|$ @
   @@
    @
 _  @
(_) @
_/  @@
    @
|_  @
| ) @
    @@
  @
. @
| @
  @@
  @
. @
| @
/ @@
   @
|$ @
|( @
   @@
  @
| @
| @
  @@
    @
 _  @
||| @
    @@
    @
 _  @
| ) @
    @@
    @
 _  @
(_) @
    @@
    @
 _  @
|_) @
|   @@
    @
 _  @
(_| @
  | @@
   @
 _ @
|$ @
   @@
   @
 _ @
_) @
   @@
   @
|_ @
|_ @
   @@
    @
$ $ @
|_| @
    @@
   @
$$ @
\\/ @
   @@
    @
$ $ @
\\)/ @
    @@
   @
$$ @
)( @
   @@
   @
$$ @
\\/ @
/  @@
   @
_  @
/_ @
   @@
( @
< @
( @
  @@
| @
| @
| @
  @@
) @
> @
) @
  @@
    @
/\\/ @
    @
    @@
o  o @
 /\\  @
/--\\ @
     @@
o__o @
/  \\ @
\\__/ @
     @@
o  o @
/  \\ @
\\__/ @
     @@
    @
-_- @
(_| @
    @@
    @
-_- @
(_) @
    @@
    @
- - @
|_| @
    @@
 __  @
|__) @
|__) @
|    @@
`});var Fi={};_t(Fi,{default:()=>z$});var z$,Gi=J_(()=>{z$=`flf2a$ 6 5 8 -1 12
Based on a lowercase font posted by robert@cs.caltech.edu
Figletized by Wendell Hicken 11/93 (whicken@parasoft.com)
Explanation of first line:
flf2 - "magic number" for file identification
a    - should always be \`a', for now
$    - the "hardblank" -- prints as a blank, but can't be smushed
6    - height of a character
5    - height of a character, not including descenders
8    - max line length (excluding comment lines) + a fudge factor
-1   - default smushmode for this font (like "-m 15" on command line)
12   - number of comment lines

    @
    @
    @
    @
    @
    @@
 @
|@
|@
 @
o@
 @@
   @
| |@
\` \`@
   @
   @
   @@
     @
 . . @
-+-+-@
-+-+-@
 \` \` @
     @@
  ,  @
,-|-.@
\`-|-.@
  | |@
\`-|-'@
  \`  @@
    @
o  /@
  / @
 /  @
/  o@
    @@
     @
     @
 ,-. @
 |_|_@
   | @
     @@
  @
 |@
' @
  @
  @
  @@
  @
 /@
| @
| @
| @
 \\@@
  @
\\ @
 |@
 |@
 |@
/ @@
   @
   @
.|.@
-*-@
'|\`@
   @@
    @
    @
 |  @
-+- @
 |  @
    @@
    @
    @
    @
    @
 |  @
'   @@
   @
   @
   @
---@
   @
   @@
 @
 @
 @
 @
o@
 @@
    @
   /@
  / @
 /  @
/   @
    @@
    @
,--.@
|  |@
|  |@
\`--'@
    @@
   @
 '|@
  |@
  |@
  \`@
   @@
    @
,--.@
,--'@
|   @
\`--'@
    @@
    @
,--.@
  -|@
   |@
\`--'@
    @@
    @
|  |@
\`--|@
   |@
   \`@
    @@
    @
---.@
\`--.@
   |@
\`--'@
    @@
    @
,--.@
|--.@
|  |@
\`--'@
    @@
    @
---.@
   /@
  | @
  | @
    @@
    @
,--.@
,--.@
|  |@
\`--'@
    @@
    @
,--.@
\`__|@
   |@
   '@
    @@
 @
 @
o@
 @
o@
 @@
  @
  @
 o@
  @
 |@
' @@
  @
 /@
/ @
\\ @
 \\@
  @@
   @
   @
---@
---@
   @
   @@
  @
\\ @
 \\@
 /@
/ @
  @@
     @
,---.@
  ,-'@
  |  @
  o  @
     @@
     @
,---.@
| o_/@
|    @
\`---'@
     @@
     @
,---.@
|---|@
|   |@
\`   '@
     @@
     @
,---.@
|---.@
|   |@
\`---'@
     @@
     @
,---.@
|    @
|    @
\`---'@
     @@
     @
,--. @
|   |@
|   |@
\`--' @
     @@
     @
,---.@
|--- @
|    @
\`---'@
     @@
     @
,---.@
|__. @
|    @
\`    @
     @@
     @
,---.@
|  _.@
|   |@
\`---'@
     @@
     @
|   |@
|---|@
|   |@
\`   '@
     @@
 @
|@
|@
|@
\`@
 @@
     @
    |@
    |@
    |@
\`---'@
     @@
     @
|   /@
|__/ @
|  \\ @
\`   \`@
     @@
     @
|    @
|    @
|    @
\`---'@
     @@
     @
,-.-.@
| | |@
| | |@
\` ' '@
     @@
     @
,   .@
|\\  |@
| \\ |@
\`  \`'@
     @@
     @
,---.@
|   |@
|   |@
\`---'@
     @@
     @
,---.@
|---'@
|    @
\`    @
     @@
     @
,---.@
|   |@
|   |@
\`---\\@
     @@
     @
,---.@
|---'@
|  \\ @
\`   \`@
     @@
     @
,---.@
\`---.@
    |@
\`---'@
     @@
     @
--.--@
  |  @
  |  @
  \`  @
     @@
     @
.   .@
|   |@
|   |@
\`---'@
     @@
      @
.    ,@
|    |@
 \\  / @
  \`'  @
      @@
     @
. . .@
| | |@
| | |@
\`-'-'@
     @@
    @
.  ,@
 >< @
|  |@
'  \`@
    @@
     @
,   .@
|   |@
\`---'@
  |  @
  \`  @@
     @
,---,@
 .-' @
|    @
\`---'@
     @@
  @
,-@
| @
: @
| @
\`-@@
    @
\\   @
 \\  @
  \\ @
   \\@
    @@
  @
-.@
 |@
 :@
 |@
-'@@
   @
 . @
/ \\@
   @
   @
   @@
   @
   @
   @
   @
   @
---@@
  @
| @
 \`@
  @
  @
  @@
     @
     @
,---.@
,---|@
\`---^@
     @@
     @
|    @
|---.@
|   |@
\`---'@
     @@
     @
     @
,---.@
|    @
\`---'@
     @@
     @
    |@
,---|@
|   |@
\`---'@
     @@
     @
     @
,---.@
|---'@
\`---'@
     @@
     @
,---.@
|__. @
|    @
\`    @
     @@
     @
     @
,---.@
|   |@
\`---|@
\`---'@@
     @
|    @
|---.@
|   |@
\`   '@
     @@
 @
o@
.@
|@
\`@
 @@
     @
    o@
    .@
    |@
    |@
\`---'@@
     @
|    @
|__/ @
|  \\ @
\`   \`@
     @@
     @
|    @
|    @
|    @
\`---'@
     @@
     @
     @
,-.-.@
| | |@
\` ' '@
     @@
     @
     @
,---.@
|   |@
\`   '@
     @@
     @
     @
,---.@
|   |@
\`---'@
     @@
     @
     @
,---.@
|   |@
|---'@
|    @@
     @
     @
,---.@
|   |@
\`---|@
    |@@
     @
     @
,---.@
|    @
\`    @
     @@
     @
     @
,---.@
\`---.@
\`---'@
     @@
     @
|    @
|--- @
|    @
\`---'@
     @@
     @
     @
.   .@
|   |@
\`---'@
     @@
      @
      @
.    ,@
 \\  / @
  \`'  @
      @@
     @
     @
. . .@
| | |@
\`-'-'@
     @@
    @
    @
.  ,@
 >< @
'  \`@
    @@
     @
     @
,   .@
|   |@
\`---|@
\`---'@@
     @
     @
,---,@
 .-' @
'---'@
     @@
   @
 ,-@
 | @
-: @
 | @
 \`-@@
 @
|@
|@
|@
|@
 @@
   @
-. @
 | @
 :-@
 | @
-' @@
     @
 _   @
/ \\_/@
     @
     @
     @@
 o o @
,---.@
|---|@
|   |@
\`   '@
     @@
 o o @
,---.@
|   |@
|   |@
\`---'@
     @@
 o o @
.   .@
|   |@
|   |@
\`---'@
     @@
     @
 o o @
,---.@
,---|@
\`---^@
     @@
     @
 o o @
,---.@
|   |@
\`---'@
     @@
     @
 o o @
.   .@
|   |@
\`---'@
     @@
     @
,---.@
|---.@
|   |@
|---'@
|    @@
`});var Bi={};_t(Bi,{default:()=>j$});var j$,Yi=J_(()=>{j$=`flf2a$ 8 8 20 -1 6
3-D font created by Daniel Henninger <dahennin@eos.ncsu.edu>

---

Font modified June 17, 2007 by patorjk 
This was to widen the space character.
$    $@
$    $@
$    $@
$    $@
$    $@
$    $@
$    $@
$    $@@
 **@
/**@
/**@
/**@
/**@
// @
 **@
// @@
 *  *@
/* /*@
/  / @
     @
     @
     @
     @
     @@
             @
   **    **  @
 ************@
///**////**/ @
  /**   /**  @
 ************@
///**////**/ @
  //    //   @@
   *  @
 *****@
/*/*/ @
/*****@
///*/*@
 *****@
///*/ @
  /   @@
         @
 **   ** @
//   **  @
    **   @
   **    @
  **     @
 **   ** @
//   //  @@
   **   @
  */ *  @
 / **   @
  */ * *@
 *  / * @
/*   /* @
/ **** *@
 //// / @@
 **@
//*@
 / @
   @
   @
   @
   @
   @@
   **@
  ** @
 **  @
/**  @
/**  @
//** @
 //**@
  // @@
 **  @
//** @
 //**@
  /**@
  /**@
  ** @
 **  @
//   @@
       **      @
  **  /**   ** @
 //** /**  **  @
 **************@
///**//**//**/ @
  **  /** //** @
 //   /**  //  @
      //       @@
           @
      *    @
     /*    @
  *********@
 /////*/// @
     /*    @
     /     @
           @@
   @
   @
   @
   @
   @
 **@
//*@
 / @@
      @
      @
      @
 *****@
///// @
      @
      @
      @@
   @
   @
   @
   @
   @
 **@
/**@
// @@
       **@
      ** @
     **  @
    **   @
   **    @
  **     @
 **      @
//       @@
  **** @
 *///**@
/*  */*@
/* * /*@
/**  /*@
/*   /*@
/ **** @
 ////  @@
  ** @
 *** @
//** @
 /** @
 /** @
 /** @
 ****@
//// @@
  **** @
 */// *@
/    /*@
   *** @
  *//  @
 *     @
/******@
////// @@
  **** @
 */// *@
/    /*@
   *** @
  /// *@
 *   /*@
/ **** @
 ////  @@
    ** @
   */* @
  * /* @
 ******@
/////* @
    /* @
    /* @
    /  @@
 ******@
/*//// @
/***** @
///// *@
     /*@
 *   /*@
/ **** @
 ////  @@
  **** @
 */// *@
/*   / @
/***** @
/*/// *@
/*   /*@
/ **** @
 ////  @@
 ******@
//////*@
     /*@
     * @
    *  @
   *   @
  *    @
 /     @@
  **** @
 */// *@
/*   /*@
/ **** @
 */// *@
/*   /*@
/ **** @
 ////  @@
  **** @
 */// *@
/*   /*@
/ **** @
 ///*  @
   *   @
  *    @
 /     @@
   @
   @
   @
   @
 **@
// @
 **@
// @@
   @
   @
   @
 **@
// @
 **@
//*@
 / @@
       **@
     **/ @
   **/   @
 **/     @
// **    @
  // **  @
    // **@
      // @@
       @
       @
 ******@
////// @
 ******@
////// @
       @
       @@
 **      @
// **    @
  // **  @
    // **@
     **/ @
   **/   @
 **/     @
//       @@
  **** @
 **//**@
/** /**@
//  ** @
   **  @
  //   @
   **  @
  //   @@
  **** @
 */// *@
/* **/*@
/*/* /*@
/*/ ** @
/* //  @
/ *****@
 ///// @@
     **    @
    ****   @
   **//**  @
  **  //** @
 **********@
/**//////**@
/**     /**@
//      // @@
 ******  @
/*////** @
/*   /** @
/******  @
/*//// **@
/*    /**@
/******* @
///////  @@
   ****** @
  **////**@
 **    // @
/**       @
/**       @
//**    **@
 //****** @
  //////  @@
 *******  @
/**////** @
/**    /**@
/**    /**@
/**    /**@
/**    ** @
/*******  @
///////   @@
 ********@
/**///// @
/**      @
/******* @
/**////  @
/**      @
/********@
//////// @@
 ********@
/**///// @
/**      @
/******* @
/**////  @
/**      @
/**      @
//       @@
   ******** @
  **//////**@
 **      // @
/**         @
/**    *****@
//**  ////**@
 //******** @
  ////////  @@
 **      **@
/**     /**@
/**     /**@
/**********@
/**//////**@
/**     /**@
/**     /**@
//      // @@
 **@
/**@
/**@
/**@
/**@
/**@
/**@
// @@
      **@
     /**@
     /**@
     /**@
     /**@
 **  /**@
//***** @
 /////  @@
 **   **@
/**  ** @
/** **  @
/****   @
/**/**  @
/**//** @
/** //**@
//   // @@
 **      @
/**      @
/**      @
/**      @
/**      @
/**      @
/********@
//////// @@
 ****     ****@
/**/**   **/**@
/**//** ** /**@
/** //***  /**@
/**  //*   /**@
/**   /    /**@
/**        /**@
//         // @@
 ****     **@
/**/**   /**@
/**//**  /**@
/** //** /**@
/**  //**/**@
/**   //****@
/**    //***@
//      /// @@
   *******  @
  **/////** @
 **     //**@
/**      /**@
/**      /**@
//**     ** @
 //*******  @
  ///////   @@
 ******* @
/**////**@
/**   /**@
/******* @
/**////  @
/**      @
/**      @
//       @@
   *******   @
  **/////**  @
 **     //** @
/**      /** @
/**    **/** @
//**  // **  @
 //******* **@
  /////// // @@
 *******  @
/**////** @
/**   /** @
/*******  @
/**///**  @
/**  //** @
/**   //**@
//     // @@
  ********@
 **////// @
/**       @
/*********@
////////**@
       /**@
 ******** @
////////  @@
 **********@
/////**/// @
    /**    @
    /**    @
    /**    @
    /**    @
    /**    @
    //     @@
 **     **@
/**    /**@
/**    /**@
/**    /**@
/**    /**@
/**    /**@
//******* @
 ///////  @@
 **      **@
/**     /**@
/**     /**@
//**    ** @
 //**  **  @
  //****   @
   //**    @
    //     @@
 **       **@
/**      /**@
/**   *  /**@
/**  *** /**@
/** **/**/**@
/**** //****@
/**/   ///**@
//       // @@
 **     **@
//**   ** @
 //** **  @
  //***   @
   **/**  @
  ** //** @
 **   //**@
//     // @@
 **    **@
//**  ** @
 //****  @
  //**   @
   /**   @
   /**   @
   /**   @
   //    @@
 ********@
//////** @
     **  @
    **   @
   **    @
  **     @
 ********@
//////// @@
 *****@
/**// @
/**   @
/**   @
/**   @
/**   @
/*****@
///// @@
 **      @
//**     @
 //**    @
  //**   @
   //**  @
    //** @
     //**@
      // @@
 *****@
////**@
   /**@
   /**@
   /**@
   /**@
 *****@
///// @@
     **    @
   **/ **  @
 **   // **@
//      // @
           @
           @
           @
           @@
      @
      @
      @
      @
      @
      @
 *****@
///// @@
 **@
/* @
/  @
   @
   @
   @
   @
   @@
          @
          @
  ******  @
 //////** @
  ******* @
 **////** @
//********@
 //////// @@
 **     @
/**     @
/**     @
/****** @
/**///**@
/**  /**@
/****** @
/////   @@
        @
        @
  ***** @
 **///**@
/**  // @
/**   **@
//***** @
 /////  @@
      **@
     /**@
     /**@
  ******@
 **///**@
/**  /**@
//******@
 ////// @@
        @
        @
  ***** @
 **///**@
/*******@
/**//// @
//******@
 ////// @@
   ****@
  /**/ @
 ******@
///**/ @
  /**  @
  /**  @
  /**  @
  //   @@
        @
  ***** @
 **///**@
/**  /**@
//******@
 /////**@
  ***** @
 /////  @@
 **     @
/**     @
/**     @
/****** @
/**///**@
/**  /**@
/**  /**@
//   // @@
 **@
// @
 **@
/**@
/**@
/**@
/**@
// @@
    **@
   // @
    **@
   /**@
   /**@
 **/**@
//*** @
 ///  @@
 **    @
/**    @
/**  **@
/** ** @
/****  @
/**/** @
/**//**@
//  // @@
  **@
 /**@
 /**@
 /**@
 /**@
 /**@
 ***@
/// @@
            @
            @
 ********** @
//**//**//**@
 /** /** /**@
 /** /** /**@
 *** /** /**@
///  //  // @@
         @
         @
 ******* @
//**///**@
 /**  /**@
 /**  /**@
 ***  /**@
///   // @@
         @
         @
  ****** @
 **////**@
/**   /**@
/**   /**@
//****** @
 //////  @@
        @
 ****** @
/**///**@
/**  /**@
/****** @
/**///  @
/**     @
//      @@
        @
  ****  @
 **//** @
/** /** @
//***** @
 ////** @
    /***@
    /// @@
       @
       @
 ******@
//**//*@
 /** / @
 /**   @
/***   @
///    @@
        @
        @
  ******@
 **//// @
//***** @
 /////**@
 ****** @
//////  @@
   **  @
  /**  @
 ******@
///**/ @
  /**  @
  /**  @
  //** @
   //  @@
        @
        @
 **   **@
/**  /**@
/**  /**@
/**  /**@
//******@
 ////// @@
         @
         @
 **    **@
/**   /**@
//** /** @
 //****  @
  //**   @
   //    @@
           @
           @
 ***     **@
//**  * /**@
 /** ***/**@
 /****/****@
 ***/ ///**@
///    /// @@
        @
        @
 **   **@
//** ** @
 //***  @
  **/** @
 ** //**@
//   // @@
         @
  **   **@
 //** ** @
  //***  @
   /**   @
   **    @
  **     @
 //      @@
       @
       @
 ******@
////** @
   **  @
  **   @
 ******@
////// @@
    ***@
   **/ @
  /**  @
 ***   @
///**  @
  /**  @
  //***@
   /// @@
 *@
/*@
/*@
/ @
 *@
/*@
/*@
/ @@
 ***   @
///**  @
  /**  @
  //***@
   **/ @
  /**  @
 ***   @
///    @@
 **  *** @
//***//**@
 ///  // @
         @
         @
         @
         @
         @@
@
@
@
@
@
@
@
@@
@
@
@
@
@
@
@
@@
@
@
@
@
@
@
@
@@
@
@
@
@
@
@
@
@@
@
@
@
@
@
@
@
@@
@
@
@
@
@
@
@
@@
@
@
@
@
@
@
@
@@
`});var Vi={};_t(Vi,{default:()=>Q$});var Q$,Xi=J_(()=>{Q$=`flf2a$ 11 9 40 32 14
Univers by Normand Veilleux <nveilleu@emr.ca>
figletized by Glenn Chappell <ggc@uiuc.edu> January 12, 1994
Date: 5 Mar 1994

Explanation of first line:
flf2 - "magic number" for file identification
a    - should always be \`a', for now
$    - the "hardblank" -- prints as a blank, but can't be smushed
11   - height of a character
9    - height of a character, not including descenders
40   - max line length (excluding comment lines) + a fudge factor
32   - default smushmode for this font
14   - number of comment lines

$  $@
$  $@
$  $@
$  $@
$  $@
$  $@
$  $@
$  $@
$  $@
$  $@
$  $@@
    @
88 $@
88 $@
88 $@
88 $@
88 $@
"" $@
aa $@
88 $@
    @
    @@
       @
88 88 $@
88 88 $@
"" "" $@
 $  $  @
 $  $  @
 $  $  @
 $  $  @
 $  $  @
 $  $  @
 $  $  @@
             @
  88   88 $  @
  88   88 $  @
aa88aaa88aa $@
""88"""88"" $@
aa88aaa88aa $@
""88"""88"" $@
  88   88 $  @
  88   88 $  @
             @
             @@
    8 8 $    @
 ad88888ba $ @
d8" 8 8 "8b $@
Y8, 8 8 $    @
\`Y8a8a8a, $  @
  \`"8"8"8b, $@
 $  8 8 \`8b $@
Y8a 8 8 a8P $@
 "Y88888P" $ @
    8 8 $    @
             @@
                 @
,adba,      ,d8 $@
8I  I8    ,d8" $ @
"fbdP'  ,d8" $   @
      ,d8" $     @
    ,d8" $       @
  ,d8"   ,adba, $@
,d8"     8I  I8 $@
8"       "fbdP' $@
                 @
                 @@
              @
   ,adba, $   @
   8I  I8 $   @
   "8bdP' $   @
  ,d8"8b  88 $@
.dP'   Yb,8I $@
8P      888' $@
8b,   ,dP8b $ @
\`Y8888P"  Yb $@
              @
              @@
       @
  d8' $@
 d8' $ @
"" $   @
 $     @
 $     @
 $     @
 $     @
 $     @
 $     @
 $     @@
   a8 $@
  d8' $@
 d8' $ @
d8' $  @
88 $   @
88 $   @
Y8, $  @
 Y8, $ @
  Y8, $@
   "8 $@
       @@
8a $   @
\`8b $  @
 \`8b $ @
  \`8b $@
   88 $@
   88 $@
  ,8P $@
 ,8P $ @
,8P $  @
8" $   @
       @@
              @
              @
 I8a    a8I $ @
  "Yb,,dP" $  @
aaaa8888aaaa $@
""""8888"""" $@
  ,dP'\`Yb, $  @
 I8"    "8I $ @
              @
              @
              @@
            @
            @
    aa $    @
    88 $    @
aaaa88aaaa $@
""""88"""" $@
    88 $    @
    "" $    @
            @
            @
            @@
      @
      @
      @
      @
      @
      @
 aaa $@
 "88 $@
 d8' $@
8" $  @
      @@
          @
          @
          @
          @
          @
aaaaaaaa $@
"""""""" $@
          @
          @
          @
          @@
     @
     @
     @
     @
     @
     @
     @
888 $@
888 $@
     @
     @@
              @
          d8 $@
        ,8P' $@
       d8" $  @
     ,8P' $   @
    d8" $     @
  ,8P' $      @
 d8" $        @
8P' $         @
              @
              @@
                @
   ,a8888a, $   @
 ,8P"'  \`"Y8, $ @
,8P        Y8, $@
88          88 $@
88          88 $@
\`8b        d8' $@
 \`8ba,  ,ad8' $ @
   "Y8888P" $   @
                @
                @@
        @
    88 $@
  ,d88 $@
888888 $@
    88 $@
    88 $@
    88 $@
    88 $@
    88 $@
        @
        @@
             @
 ad888888b, $@
d8"     "88 $@
 $      a8P $@
 $   ,d8P" $ @
 $ a8P" $    @
 a8P' $      @
d8" $        @
88888888888 $@
             @
             @@
             @
 ad888888b, $@
d8"     "88 $@
 $      a8P $@
 $   aad8" $ @
 $   ""Y8, $ @
 $      "8b $@
Y8,     a88 $@
 "Y888888P' $@
             @
             @@
               @
        ,d8 $  @
      ,d888 $  @
    ,d8" 88 $  @
  ,d8"   88 $  @
,d8"     88 $  @
8888888888888 $@
         88 $  @
         88 $  @
               @
               @@
             @
8888888888 $ @
88     $     @
88  ____ $   @
88a8PPPP8b, $@
PP"     \`8b $@
 $       d8 $@
Y8a     a8P $@
 "Y88888P" $ @
             @
             @@
             @
  ad8888ba, $@
 8P'    "Y8 $@
d8        $  @
88,dd888bb, $@
88P'    \`8b $@
88       d8 $@
88a     a8P $@
 "Y88888P" $ @
             @
             @@
              @
888888888888 $@
        ,8P' $@
       d8" $  @
     ,8P' $   @
    d8" $     @
  ,8P' $      @
 d8" $        @
8P' $         @
              @
              @@
             @
 ad88888ba $ @
d8"     "8b $@
Y8a     a8P $@
 "Y8aaa8P" $ @
 ,d8"""8b, $ @
d8"     "8b $@
Y8a     a8P $@
 "Y88888P" $ @
             @
             @@
             @
 ad88888ba $ @
d8"     "88 $@
8P       88 $@
Y8,    ,d88 $@
 "PPPPPP"88 $@
  $      8P $@
8b,    a8P $ @
\`"Y8888P' $  @
             @
             @@
     @
     @
     @
     @
888 $@
888 $@
 $$  @
888 $@
888 $@
     @
     @@
      @
      @
      @
      @
 888 $@
 """ $@
 aaa $@
 "88 $@
 d8' $@
8" $  @
      @@
           @
      a8" $@
    a8" $  @
  a8" $    @
a8" $      @
"8a $      @
  "8a $    @
    "8a $  @
      "8a $@
           @
           @@
            @
            @
            @
8888888888 $@
 $       $  @
8888888888 $@
            @
            @
            @
            @
            @@
           @
"8a $      @
  "8a $    @
    "8a $  @
      "8a $@
      a8" $@
    a8" $  @
  a8" $    @
a8" $      @
           @
           @@
             @
 ad88888ba $ @
d8"     "8b $@
""      a8P $@
     ,a8P" $ @
    d8" $    @
    "" $     @
    aa $     @
    88 $     @
             @
             @@
                  @
  ,ad88PPP88ba, $ @
 d8"  .ama.a "8a $@
d8'  ,8P"88"  88 $@
88  .8P  8P   88 $@
88  88   8'   8P $@
88  8B ,d8 ,ad8' $@
"8a "88P"888P" $  @
 \`Y8aaaaaaaad8P $ @
    """"""""" $   @
                  @@
                  @
       db $       @
      d88b $      @
     d8'\`8b $     @
    d8'  \`8b $    @
   d8YaaaaY8b $   @
  d8""""""""8b $  @
 d8'        \`8b $ @
d8'          \`8b $@
                  @
                  @@
             @
88888888ba $ @
88      "8b $@
88      ,8P $@
88aaaaaa8P' $@
88""""""8b, $@
88      \`8b $@
88      a8P $@
88888888P" $ @
             @
             @@
               @
  ,ad8888ba, $ @
 d8"'    \`"8b $@
d8'         $  @
88          $  @
88          $  @
Y8,         $  @
 Y8a.    .a8P $@
  \`"Y8888Y"' $ @
               @
               @@
               @
88888888ba, $  @
88      \`"8b $ @
88        \`8b $@
88         88 $@
88         88 $@
88         8P $@
88      .a8P $ @
88888888Y"' $  @
               @
               @@
             @
88888888888 $@
88 $         @
88 $         @
88aaaaa $    @
88""""" $    @
88 $         @
88 $         @
88888888888 $@
             @
             @@
             @
88888888888 $@
88 $         @
88 $         @
88aaaaa $    @
88""""" $    @
88 $         @
88 $         @
88 $         @
             @
             @@
               @
  ,ad8888ba, $ @
 d8"'    \`"8b $@
d8'         $  @
88          $  @
88      88888 $@
Y8,        88 $@
 Y8a.    .a88 $@
  \`"Y88888P" $ @
               @
               @@
              @
88        88 $@
88        88 $@
88        88 $@
88aaaaaaaa88 $@
88""""""""88 $@
88        88 $@
88        88 $@
88        88 $@
              @
              @@
    @
88 $@
88 $@
88 $@
88 $@
88 $@
88 $@
88 $@
88 $@
    @
    @@
            @
        88 $@
        88 $@
        88 $@
        88 $@
        88 $@
        88 $@
88,   ,d88 $@
 "Y8888P" $ @
            @
            @@
              @
88      a8P $ @
88    ,88' $  @
88  ,88" $    @
88,d88' $     @
8888"88, $    @
88P   Y8b $   @
88     "88, $ @
88       Y8b $@
              @
              @@
             @
88 $         @
88 $         @
88 $         @
88 $         @
88 $         @
88 $         @
88 $         @
88888888888 $@
             @
             @@
                   @
88b           d88 $@
888b         d888 $@
88\`8b       d8'88 $@
88 \`8b     d8' 88 $@
88  \`8b   d8'  88 $@
88   \`8b d8'   88 $@
88    \`888'    88 $@
88     \`8'     88 $@
                   @
                   @@
              @
888b      88 $@
8888b     88 $@
88 \`8b    88 $@
88  \`8b   88 $@
88   \`8b  88 $@
88    \`8b 88 $@
88     \`8888 $@
88      \`888 $@
              @
              @@
                @
  ,ad8888ba, $  @
 d8"'    \`"8b $ @
d8'        \`8b $@
88          88 $@
88          88 $@
Y8,        ,8P $@
 Y8a.    .a8P $ @
  \`"Y8888Y"' $  @
                @
                @@
             @
88888888ba $ @
88      "8b $@
88      ,8P $@
88aaaaaa8P' $@
88""""""' $  @
88 $         @
88 $         @
88 $         @
             @
             @@
                @
  ,ad8888ba, $  @
 d8"'    \`"8b $ @
d8'        \`8b $@
88          88 $@
88          88 $@
Y8,    "88,,8P $@
 Y8a.    Y88P $ @
  \`"Y8888Y"Y8a $@
                @
                @@
             @
88888888ba $ @
88      "8b $@
88      ,8P $@
88aaaaaa8P' $@
88""""88' $  @
88    \`8b $  @
88     \`8b $ @
88      \`8b $@
             @
             @@
             @
 ad88888ba $ @
d8"     "8b $@
Y8,     $    @
\`Y8aaaaa, $  @
  \`"""""8b, $@
   $    \`8b $@
Y8a     a8P $@
 "Y88888P" $ @
             @
             @@
              @
888888888888 $@
     88 $     @
     88 $     @
     88 $     @
     88 $     @
     88 $     @
     88 $     @
     88 $     @
              @
              @@
              @
88        88 $@
88        88 $@
88        88 $@
88        88 $@
88        88 $@
88        88 $@
Y8a.    .a8P $@
 \`"Y8888Y"' $ @
              @
              @@
                 @
8b           d8 $@
\`8b         d8' $@
 \`8b       d8' $ @
  \`8b     d8' $  @
   \`8b   d8' $   @
    \`8b d8' $    @
     \`888' $     @
      \`8' $      @
                 @
                 @@
                         @
I8,        8        ,8I $@
\`8b       d8b       d8' $@
 "8,     ,8"8,     ,8" $ @
  Y8     8P Y8     8P $  @
  \`8b   d8' \`8b   d8' $  @
   \`8a a8'   \`8a a8' $   @
    \`8a8'     \`8a8' $    @
     \`8'       \`8' $     @
                         @
                         @@
              @
8b        d8 $@
 Y8,    ,8P $ @
  \`8b  d8' $  @
    Y88P $    @
    d88b $    @
  ,8P  Y8, $  @
 d8'    \`8b $ @
8P        Y8 $@
              @
              @@
              @
8b        d8 $@
 Y8,    ,8P $ @
  Y8,  ,8P $  @
   "8aa8" $   @
    \`88' $    @
     88 $     @
     88 $     @
     88 $     @
              @
              @@
              @
888888888888 $@
         ,88 $@
       ,88" $ @
     ,88" $   @
   ,88" $     @
 ,88" $       @
88" $         @
888888888888 $@
              @
              @@
88888 $@
88 $   @
88 $   @
88 $   @
88 $   @
88 $   @
88 $   @
88 $   @
88 $   @
88888 $@
       @@
              @
8b $          @
\`Y8, $        @
  "8b $       @
   \`P8, $     @
     "8b $    @
      \`Y8, $  @
        "8b $ @
         \`Y8 $@
              @
              @@
88888 $@
   88 $@
   88 $@
   88 $@
   88 $@
   88 $@
   88 $@
   88 $@
   88 $@
88888 $@
       @@
     a $     @
   ,888, $   @
 ,d8P"Y8b, $ @
I8"     "8I $@
 $        $  @
 $        $  @
 $        $  @
 $        $  @
 $        $  @
 $        $  @
 $        $  @@
 $         $  @
 $         $  @
 $         $  @
 $         $  @
 $         $  @
 $         $  @
 $         $  @
 $         $  @
 $         $  @
 $         $  @
888888888888 $@@
       @
\`8b $  @
 \`8b $ @
   "" $@
    $  @
    $  @
    $  @
    $  @
    $  @
    $  @
    $  @@
            @
            @
            @
            @
,adPPYYba, $@
""     \`Y8 $@
,adPPPPP88 $@
88,    ,88 $@
\`"8bbdP"Y8 $@
            @
            @@
             @
88 $         @
88 $         @
88 $         @
88,dPPYba, $ @
88P'    "8a $@
88       d8 $@
88b,   ,a8" $@
8Y"Ybbd8"' $ @
             @
             @@
            @
            @
            @
            @
 ,adPPYba, $@
a8"     "" $@
8b       $  @
"8a,   ,aa $@
 \`"Ybbd8"' $@
            @
            @@
             @
         88 $@
         88 $@
         88 $@
 ,adPPYb,88 $@
a8"    \`Y88 $@
8b       88 $@
"8a,   ,d88 $@
 \`"8bbdP"Y8 $@
             @
             @@
            @
            @
            @
            @
 ,adPPYba, $@
a8P_____88 $@
8PP""""""" $@
"8b,   ,aa $@
 \`"Ybbd8"' $@
            @
            @@
         @
   ad88 $@
  d8" $  @
  88 $   @
MM88MMM $@
  88 $   @
  88 $   @
  88 $   @
  88 $   @
         @
         @@
             @
             @
             @
             @
 ,adPPYb,d8 $@
a8"    \`Y88 $@
8b       88 $@
"8a,   ,d88 $@
 \`"YbbdP"Y8 $@
 aa,    ,88 $@
  "Y8bbdP" $ @@
             @
88 $         @
88 $         @
88 $         @
88,dPPYba, $ @
88P'    "8a $@
88       88 $@
88       88 $@
88       88 $@
             @
             @@
    @
88 $@
"" $@
 $  @
88 $@
88 $@
88 $@
88 $@
88 $@
    @
    @@
       @
   88 $@
   "" $@
    $  @
   88 $@
   88 $@
   88 $@
   88 $@
   88 $@
  ,88 $@
888P" $@@
           @
88 $       @
88 $       @
88 $       @
88   ,d8 $ @
88 ,a8" $  @
8888[ $    @
88\`"Yba, $ @
88   \`Y8a $@
           @
           @@
    @
88 $@
88 $@
88 $@
88 $@
88 $@
88 $@
88 $@
88 $@
    @
    @@
                    @
                    @
                    @
                    @
88,dPYba,,adPYba, $ @
88P'   "88"    "8a $@
88      88      88 $@
88      88      88 $@
88      88      88 $@
                    @
                    @@
             @
             @
             @
             @
8b,dPPYba, $ @
88P'   \`"8a $@
88       88 $@
88       88 $@
88       88 $@
             @
             @@
             @
             @
             @
             @
 ,adPPYba, $ @
a8"     "8a $@
8b       d8 $@
"8a,   ,a8" $@
 \`"YbbdP"' $ @
             @
             @@
             @
             @
             @
             @
8b,dPPYba, $ @
88P'    "8a $@
88       d8 $@
88b,   ,a8" $@
88\`YbbdP"' $ @
88 $         @
88 $         @@
             @
             @
             @
             @
 ,adPPYb,d8 $@
a8"    \`Y88 $@
8b       88 $@
"8a    ,d88 $@
 \`"YbbdP'88 $@
         88 $@
         88 $@@
            @
            @
            @
            @
8b,dPPYba, $@
88P'   "Y8 $@
88 $        @
88 $        @
88 $        @
            @
            @@
           @
           @
           @
           @
,adPPYba, $@
I8[    "" $@
 \`"Y8ba, $ @
aa    ]8I $@
\`"YbbdP"' $@
           @
           @@
         @
         @
  ,d $   @
  88 $   @
MM88MMM $@
  88 $   @
  88 $   @
  88, $  @
  "Y888 $@
         @
         @@
             @
             @
             @
             @
88       88 $@
88       88 $@
88       88 $@
"8a,   ,a88 $@
 \`"YbbdP'Y8 $@
             @
             @@
             @
             @
             @
             @
8b       d8 $@
\`8b     d8' $@
 \`8b   d8' $ @
  \`8b,d8' $  @
    "8" $    @
             @
             @@
                    @
                    @
                    @
                    @
8b      db      d8 $@
\`8b    d88b    d8' $@
 \`8b  d8'\`8b  d8' $ @
  \`8bd8'  \`8bd8' $  @
    YP      YP $    @
                    @
                    @@
             @
             @
             @
             @
8b,     ,d8 $@
 \`Y8, ,8P' $ @
   )888( $   @
 ,d8" "8b, $ @
8P'     \`Y8 $@
             @
             @@
             @
             @
             @
             @
8b       d8 $@
\`8b     d8' $@
 \`8b   d8' $ @
  \`8b,d8' $  @
    Y88' $   @
    d8' $    @
   d8' $     @@
           @
           @
           @
           @
888888888 $@
     a8P" $@
  ,d8P' $  @
,d8" $     @
888888888 $@
           @
           @@
  ad888 $@
  88' $  @
  88 $   @
  88 $   @
 ,8P $   @
88( $    @
 "8b $   @
  88 $   @
  88 $   @
  88, $  @
  "Y888 $@@
    @
88 $@
88 $@
88 $@
88 $@
 $  @
88 $@
88 $@
88 $@
88 $@
    @@
888ba $  @
  \`88 $  @
   88 $  @
   88 $  @
   Y8, $ @
    )88 $@
   d8" $ @
   88 $  @
   88 $  @
  ,88 $  @
888P" $  @@
               @
               @
               @
               @
 ad8bba,  ,aa $@
""    ""Y8P" $ @
 $         $   @
 $         $   @
 $         $   @
 $         $   @
 $         $   @@
@
@
@
@
@
@
@
@
@
@
@@
@
@
@
@
@
@
@
@
@
@
@@
@
@
@
@
@
@
@
@
@
@
@@
@
@
@
@
@
@
@
@
@
@
@@
@
@
@
@
@
@
@
@
@
@
@@
@
@
@
@
@
@
@
@
@
@
@@
@
@
@
@
@
@
@
@
@
@
@@
`});var Ki={};_t(Ki,{default:()=>Z$});var Z$,qi=J_(()=>{Z$=`flf2a$ 4 3 10 0 6 
Wavy by Brian Krog 10/05
Includes ISO Latin-1
figlet release 2.2.2 -- 05 Jul 2005
Permission is hereby given to modify this font, as long as the
modifier's name is placed on a comment line.

$$@
$$@
$$@
$$@@
$ @
|$@
o$@
$ @@
 $ @
||$@
 $ @
 $ @@
     $ @
 _/_/_$@
-/-/-$ @
    $  @@
  $ @
(I\`$@
.I)$@
  $ @@
  $@
o/$@
/o$@
 $ @@
_$ @
\\)$@
(X$@
  $@@
$ @
|$@
$ @
$ @@
 /$@
($ @
 \\$@
  $@@
\\$ @
 )$@
/$ @
$  @@
   $ @
_\\/_$@
 /\\$ @
  $  @@
   $ @
$_|_$@
 $|$ @
  $  @@
$ @
$ @
o$@
/$@@
  $ @
$__$@
  $ @
  $ @@
$ @
$ @
o$@
$ @@
  $@
 /$@
/$ @
$  @@
 _$  @
(.\\$ @
 \\_)$@
   $ @@
  $  @
/($  @
 _)_$@
    $@@
_$ @
 )$@
/_$@
  $@@
_$ @
_)$@
_)$@
 $ @@
   $ @
/_(_$@
   )$@
   $ @@
__$ @
)_$ @
 _)$@
  $ @@
 _$  @
(__$ @
 \\_)$@
   $ @@
__$ @
  )$@
 ($ @
  $ @@
 _$ @
(_)$@
(_)$@
  $ @@
 _$  @
(_\\$ @
  _)$@
   $ @@
$ @
o$@
o$@
$ @@
$ @
o$@
o$@
/$@@
$ @
/$@
\\$@
$ @@
 $ @
__$@
--$@
 $ @@
$ @
\\$@
/$@
$ @@
_$ @
 )$@
o$ @
 $ @@
  ___$ @
 / _ )$@
( (_($ @
 \\___/$@@
  _$ @
 /_)$@
/ /$ @
  $  @@
 __$ @
 )_)$@
/__)$@
   $ @@
  _$ @
 / \`$@
(_.$ @
   $ @@
 __$ @
 ) )$@
/_/$ @
  $  @@
 ___$@
 )_$ @
(__$ @
   $ @@
 ___$@
 )_$ @
($   @
 $   @@
  _$ @
 / _$@
(__/$@
   $ @@
   $ @
 )_)$@
( ($ @
   $ @@
 ___$@
  )$ @
_(_$ @
   $ @@
___$ @
  ($ @
\\__)$@
   $ @@
    $@
 )_/$@
/  )$@
   $ @@
  $ @
 )$ @
(__$@
  $ @@
    $ @
 )\\/)$@
(  ($ @
    $ @@
    $ @
 )\\ )$@
(  ($ @
    $ @@
  _$ @
 / )$@
(_/$ @
  $  @@
 __$ @
 )_)$@
/$   @
$    @@
  _$ @
 / )$@
(_X$ @
     @@
 __$ @
 )_)$@
/ \\$ @
  $  @@
  __$ @
 (_ \`$@
.__)$ @
   $  @@
___$@
 )$ @
($  @
 $  @@
     @
 / /$@
(_/$ @
  $  @@
    $@
\\  /$@
 \\/$ @
  $  @@
       $@
\\  X  /$@
 \\/ \\/$ @
    $   @@
 $ @
(/$@
/)$@
 $ @@
    @
\\_)$@
 /$ @
 $  @@
__$@
 /$@
/_$@
 $ @@
 _$@
|$ @
|_$@
 $ @@
$  @
\\$ @
 \\$@
  $@@
_$ @
 |$@
_|$@
 $ @@
 $ @
/\\$@
 $ @
 $ @@
 $ @
 $ @
 $ @
__$@@
$ @
\\$@
$ @
$ @@
  $ @
 _$ @
(_($@
  $ @@
  $  @
( _$ @
 )_)$@
   $ @@
 $ @
 _$@
(_$@
 $ @@
   $ @
 _ )$@
(_($ @
  $  @@
   $ @
  _$ @
 )_)$@
(_$  @@
  $ @
_(_$@
  )$@
  $ @@
  $  @
 _$  @
(_($ @
  _)$@@
  $  @
( _$ @
 ) )$@
   $ @@
$ @
o$@
($@
$ @@
$  @
o$ @
($ @
_)$@@
  $ @
( _$@
 )\\$@
  $ @@
 $ @
 )$@
($ @
 $ @@
    $ @
 _ _$ @
) ) )$@
    $ @@
  $ @
 _$ @
) )$@
  $ @@
  $ @
 _$ @
(_)$@
  $ @@
   $ @
  _$ @
 )_)$@
(  $ @@
  $  @
 _$  @
(_($ @
   )$@@
 $ @
 _$@
)$ @
$  @@
 $ @
 _$@
($ @
_)$@@
  $ @
_)_$@
(_$ @
 $  @@
  $ @
  $ @
(_($@
  $ @@
 $ @
 $ @
\\)$@
 $ @@
    $ @
    $ @
)_)_)$@
    $ @@
 $ @
 $ @
\\)$@
(\\$@@
  $  @
  $  @
(_($ @
  _)$@@
  $  @
__$  @
  )$ @
 (__$@@
  _$@
_|$ @
 |_$@
  $ @@
$ @
|$@
|$@
|$@@
_$  @
 |_$@
_|$ @
 $  @@
  $ @
/\\/$@
  $ @
  $ @@
 o_o$@
 /_)$@
/ /$ @
  $  @@
 o_o$@
 / )$@
(_/$ @
  $  @@
  o o$@
 / /$ @
(_/$  @
  $   @@
o o$@
 _ $@
(_($@
   $@@
o o$@
 _$ @
(_)$@
  $ @@
o o$@
   $@
(_($@
   $@@
 __$ @
 ) )$@
/  )$@
   $ @@
160  NO-BREAK SPACE
$$@
$$@
$$@
$$@@
161  INVERTED EXCLAMATION MARK
$ @
o$@
|$@
$ @@
162  CENT SIGN
  $ @
 |$ @
(_\`$@
 |$ @@
163  POUND SIGN
  _$ @
_(_\`$@
 o)_$@
   $ @@
164  CURRENCY SIGN
  $ @
\`o'$@
' \`$@
  $ @@
165  YEN SIGN
   $  @
_\\_)_$@
--/--$@
    $ @@
166  BROKEN BAR
$ @
|$@
'$@
|$@@
167  SECTION SIGN
 _$@
($ @
()$@
_)$@@
168  DIAERESIS
o o$@
  $ @
  $ @
  $ @@
169  COPYRIGHT SIGN
 _$ @
(C)$@
  $ @
  $ @@
170  FEMININE ORDINAL INDICATOR
 _ $@
(_($@
---$@
  $ @@
171  LEFT-POINTING DOUBLE ANGLE QUOTATION MARK
  $@
//$@
\\\\$@
  $@@
172  NOT SIGN
  $ @
__$ @
  |$@
  $ @@
173  SOFT HYPHEN
$ @
_$@
$ @
$ @@
174  REGISTERED SIGN
 _$ @
(R)$@
  $ @
  $ @@
175  MACRON
__$@
 $ @
 $ @
 $ @@
176  DEGREE SIGN
O$@
$ @
$ @
$ @@
177  PLUS-MINUS SIGN
  $ @
_|_$@
_|_$@
  $ @@
178  SUPERSCRIPT TWO
2$@
  @
  @
  @@
179  SUPERSCRIPT THREE
3$@
$ @
$ @
$ @@
180  ACUTE ACCENT
/$@
$ @
$ @
$ @@
181  MICRO SIGN
   $ @
   $ @
 )_)$@
/$   @@
182  PILCROW SIGN
 __$@
(||$@
 ||$@
  $ @@
183  MIDDLE DOT
$ @
o$@
$ @
$ @@
184  CEDILLA
$ @
$ @
$ @
S$@@
185  SUPERSCRIPT ONE
1$@
$ @
$ @
$ @@
186  MASCULINE ORDINAL INDICATOR
 _$ @
(_)$@
---$@
  $ @@
187  RIGHT-POINTING DOUBLE ANGLE QUOTATION MARK
 $ @
\\\\$@
//$@
 $ @@
188  VULGAR FRACTION ONE QUARTER
  $@
1/$@
/4$@
 $ @@
189  VULGAR FRACTION ONE HALF
  $@
1/$@
/2$@
 $ @@
190  VULGAR FRACTION THREE QUARTERS
  $@
3/$@
/4$@
 $ @@
191  INVERTED QUESTION MARK
 $ @
 o$@
(_$@
 $ @@
192  LATIN CAPITAL LETTER A WITH GRAVE
  \\$ @
 /_)$@
/ /$ @
  $  @@
193  LATIN CAPITAL LETTER A WITH ACUTE
  _/$@
 /_)$@
/ /$ @
  $  @@
194  LATIN CAPITAL LETTER A WITH CIRCUMFLEX
  /\\$@
 /_)$@
/ /$ @
  $  @@
195  LATIN CAPITAL LETTER A WITH TILDE
 /\\/$@
 /_)$@
/ /$ @
  $  @@
196  LATIN CAPITAL LETTER A WITH DIAERESIS
 o_o$@
 /_)$@
/ /$ @
  $  @@
197  LATIN CAPITAL LETTER A WITH RING ABOVE
  O$ @
 /_)$@
/ /$ @
  $  @@
198  LATIN CAPITAL LETTER AE
  ____$@
 /_)_$ @
/ /__$ @
     $ @@
199  LATIN CAPITAL LETTER C WITH CEDILLA
  _$ @
 / \`$@
(_.$ @
 S$  @@
200  LATIN CAPITAL LETTER E WITH GRAVE
 _\\_$@
 )_$ @
(__$ @
   $ @@
201  LATIN CAPITAL LETTER E WITH ACUTE
 _/_$@
 )_$ @
(__$ @
   $ @@
202  LATIN CAPITAL LETTER E WITH CIRCUMFLEX
 _/\\$@
 )_$ @
(__$ @
   $ @@
203  LATIN CAPITAL LETTER E WITH DIAERESIS
 o_o$@
 )_$ @
(__$ @
   $ @@
204  LATIN CAPITAL LETTER I WITH GRAVE
 _\\_$@
  )$ @
_(_$ @
   $ @@
205  LATIN CAPITAL LETTER I WITH ACUTE
 _/_$@
  )$ @
_(_$ @
   $ @@
206  LATIN CAPITAL LETTER I WITH CIRCUMFLEX
 _/\\$@
  )$ @
_(_$ @
   $ @@
207  LATIN CAPITAL LETTER I WITH DIAERESIS
 o_o$@
  )$ @
_(_$ @
     @@
208  LATIN CAPITAL LETTER ETH
 __$ @
_)_)$@
/_/$ @
  $  @@
209  LATIN CAPITAL LETTER N WITH TILDE
  /\\/$@
 )\\ )$@
(  ($ @
    $ @@
210  LATIN CAPITAL LETTER O WITH GRAVE
  \\$ @
 / )$@
(_/$ @
  $  @@
211  LATIN CAPITAL LETTER O WITH ACUTE
  _/$@
 / )$@
(_/$ @
  $  @@
212  LATIN CAPITAL LETTER O WITH CIRCUMFLEX
  /\\$@
 / )$@
(_/$ @
  $  @@
213  LATIN CAPITAL LETTER O WITH TILDE
 /\\/$@
 / )$@
(_/$ @
  $  @@
214  LATIN CAPITAL LETTER O WITH DIAERESIS
 o_o$@
 / )$@
(_/$ @
  $  @@
215  MULTIPLICATION SIGN
$ @
X$@
$ @
$ @@
216  LATIN CAPITAL LETTER O WITH STROKE
  _$ @
 //)$@
(//$ @
  $  @@
217  LATIN CAPITAL LETTER U WITH GRAVE
  \\$ @
 / /$@
(_/$ @
  $  @@
218  LATIN CAPITAL LETTER U WITH ACUTE
   /$@
 / /$@
(_/$ @
  $  @@
219  LATIN CAPITAL LETTER U WITH CIRCUMFLEX
  /\\$@
 / /$@
(_/$ @
  $  @@
220  LATIN CAPITAL LETTER U WITH DIAERESIS
  o o$@
 / /$ @
(_/$  @
  $   @@
221  LATIN CAPITAL LETTER Y WITH ACUTE
 /$ @
\\_)$@
 /$ @
 $  @@
222  LATIN CAPITAL LETTER THORN
( _$ @
 )_)$@
($   @
 $   @@
223  LATIN SMALL LETTER SHARP S
  __$ @
  ) )$@
 /  )$@
    $ @@
224  LATIN SMALL LETTER A WITH GRAVE
 \\$ @
 _ $@
(_($@
   $@@
225  LATIN SMALL LETTER A WITH ACUTE
 /$ @
 _ $@
(_($@
   $@@
226  LATIN SMALL LETTER A WITH CIRCUMFLEX
 /\\$@
 _ $@
(_($@
   $@@
227  LATIN SMALL LETTER A WITH TILDE
/\\/$@
 _ $@
(_($@
   $@@
228  LATIN SMALL LETTER A WITH DIAERESIS
o o$@
 _ $@
(_($@
   $@@
229  LATIN SMALL LETTER A WITH RING ABOVE
 O$ @
 _ $@
(_($@
   $@@
230  LATIN SMALL LETTER AE
     $ @
  _ _$ @
 _ )_)$@
(_(_$  @@
231  LATIN SMALL LETTER C WITH CEDILLA
 $ @
 _$@
(_$@
 S$@@
232  LATIN SMALL LETTER E WITH GRAVE
 \\$  @
  _$ @
 )_)$@
(_$  @@
233  LATIN SMALL LETTER E WITH ACUTE
  /$ @
  _$ @
 )_)$@
(_$  @@
234  LATIN SMALL LETTER E WITH CIRCUMFLEX
 /\\$ @
  _ $@
 )_)$@
(_$  @@
235  LATIN SMALL LETTER E WITH DIAERESIS
 o o$@
  _ $@
 )_)$@
(_$  @@
236  LATIN SMALL LETTER I WITH GRAVE
$ @
\\$@
($@
 $@@
237  LATIN SMALL LETTER I WITH ACUTE
$ @
/$@
($@
 $@@
238  LATIN SMALL LETTER I WITH CIRCUMFLEX
 $ @
/\\$@
($ @
 $ @@
239  LATIN SMALL LETTER I WITH DIAERESIS
 $ @
oo$@
($ @
 $ @@
240  LATIN SMALL LETTER ETH
  X$ @
 _ )$@
(_($ @
   $ @@
241  LATIN SMALL LETTER N WITH TILDE
/\\/$@
 _$ @
) )$@
  $ @@
242  LATIN SMALL LETTER O WITH GRAVE
 \\$ @
 _$ @
(_)$@
  $ @@
243  LATIN SMALL LETTER O WITH ACUTE
 /$ @
 _$ @
(_)$@
  $ @@
244  LATIN SMALL LETTER O WITH CIRCUMFLEX
 /\\$@
 _$ @
(_)$@
    @@
245  LATIN SMALL LETTER O WITH TILDE
/\\/$@
 _$ @
(_)$@
  $ @@
246  LATIN SMALL LETTER O WITH DIAERESIS
o o$@
 _$ @
(_)$@
  $ @@
247  DIVISION SIGN
 o$ @
---$@
 o$ @
  $ @@
248  LATIN SMALL LETTER O WITH STROKE
  $ @
 _$ @
(/)$@
  $ @@
249  LATIN SMALL LETTER U WITH GRAVE
 \\$ @
   $@
(_($@
   $@@
250  LATIN SMALL LETTER U WITH ACUTE
  /$@
   $@
(_($@
   $@@
251  LATIN SMALL LETTER U WITH CIRCUMFLEX
 /\\$@
   $@
(_($@
   $@@
252  LATIN SMALL LETTER U WITH DIAERESIS
o o$@
   $@
(_($@
   $@@
253  LATIN SMALL LETTER Y WITH ACUTE
  /$ @
   $ @
(_($ @
  _)$@@
254  LATIN SMALL LETTER THORN
  $  @
(_$  @
 )_)$@
($   @@
255  LATIN SMALL LETTER Y WITH DIAERESIS
o o$ @
   $ @
(_($ @
  _)$@@








`});var J$=[{value:"none",label:"Off",group:"Still",description:"Keep the artwork still under the pointer."},{value:"trail",label:"Trail",group:"Change characters",description:"A fluid wake changes character density and settles behind your cursor."},{value:"dissolve",label:"Dissolve",group:"Change characters",description:"Erase a soft path through the characters; the image gradually reforms."},{value:"contour",label:"Contour",group:"Change characters",description:"Fine tonal rings trace your path without moving the grid."},{value:"etch",label:"Emboss",group:"Change characters",description:"Press a light-and-shadow impression into the characters; the grid stays fixed."},{value:"ripple",label:"Ripple rings",group:"Change characters",description:"Expanding light-and-shadow rings follow your stroke. Faster movement excites stronger rings; the grid stays still."},{value:"bleed",label:"Ink bleed",group:"Change characters",description:"Ink wells up where the cursor rests, spreads along the paper grain, then dries back."},{value:"water",label:"Water",group:"Move the image",description:"Soft ripples refract the image and settle after your stroke."},{value:"silk",label:"Silk",group:"Move the image",description:"Directional folds follow the movement of your hand."},{value:"vortex",label:"Vortex",group:"Move the image",description:"A swirling wake curls through the image."},{value:"magnetic",label:"Magnetic Pull",group:"Move the image",description:"The image gathers toward your stroke, then relaxes."},{value:"scatter",label:"Scatter",group:"Move the image",description:"Characters scatter in soft drifts from your stroke, then spring back into place."},{value:"elastic",label:"Elastic",group:"Move the image",description:"Push the image with your stroke; it recoils past its rest once, then settles."},{value:"lens",label:"Lens wake",group:"Move the image",description:"A soft magnifying wake brings details closer, then relaxes back into focus."},{value:"smudge",label:"Smudge",group:"Move the image",description:"Drag the image in the direction of your stroke; a smooth, lingering pull settles without a bounce."},{value:"loupe",label:"Loupe",group:"Follow the cursor",description:"A glass loupe glides after the cursor and magnifies what it covers, easing through a soft rim."},{value:"reveal",label:"Reveal",group:"Follow the cursor",description:"A soft spotlight shows the original photograph through the characters."},{value:"repel",label:"Repel",group:"Follow the cursor",description:"Characters part around the cursor and spring back with one soft rebound when it leaves."},{value:"tilt",label:"Tilt",group:"Follow the cursor",description:"The image leans toward the cursor; bright areas sit nearer and move more, like a parallax card."},{value:"haze",label:"Heat haze",group:"Follow the cursor",description:"A rising shimmer bends the characters above the cursor, livelier while you move."}],zi={rake:"silk"},$e={radius:{label:"Hover size",min:.1,max:1,step:.05,default:.2},strength:{label:"Hover strength",min:0,max:1,step:.05,default:.55},decay:{label:"Linger",min:0,max:1,step:.05,default:.5}},_r={effect:"trail",strength:.55,radius:.2,decay:.5,scope:"all",edgeSafe:!1};function Na(_){if(typeof _=="string")return _ in zi?zi[_]:J$.some(e=>e.value===_)?_:void 0}var ji=_=>_==="subject"||_==="outside"?_:"all";function et(_,e,t,i,a){if(!(a<1))for(let r=0;r<2;r++){for(let $=0;$<i;$++){let s=0,n=$*t;for(let h=-a;h<=a;h++)s+=_[n+Math.max(0,Math.min(t-1,h))];for(let h=0;h<t;h++)e[n+h]=s/(2*a+1),s+=_[n+Math.min(t-1,h+a+1)]-_[n+Math.max(0,h-a)]}for(let $=0;$<t;$++){let s=0;for(let n=-a;n<=a;n++)s+=e[Math.max(0,Math.min(i-1,n))*t+$];for(let n=0;n<i;n++)_[n*t+$]=s/(2*a+1),s+=e[Math.min(i-1,n+a+1)*t+$]-e[Math.max(0,n-a)*t+$]}}}var He=new Float32Array(0);function Ca(_,e,t,i,a){let r=e*t,$=a&&a.width===e&&a.height===t?a:{width:e,height:t,subject:new Float32Array(r),depth:new Float32Array(r),key:"none"},{subject:s,depth:n}=$,h=0;for(let l=0;l<r;l++)_[4*l+3]<250&&h++;let T=l=>(.2126*_[4*l]+.7152*_[4*l+1]+.0722*_[4*l+2])/255,A="none",I=0;if(h>.01*r)A="alpha";else if(i)A="mask";else{let l=0,E=0,f=0,d=Math.max(1,Math.round(.03*Math.min(e,t)));for(let m=0;m<t;m++)for(let u=0;u<e;u++){if(u>=d&&m>=d&&u<e-d&&m<t-d)continue;let M=T(m*e+u);l+=M,E+=M*M,f++}I=l/Math.max(1,f),Math.sqrt(Math.max(0,E/Math.max(1,f)-I*I))<.07&&(A="ground")}for(let l=0;l<r;l++){let E=_[4*l+3]/255,f=T(l),d=1;if(A==="alpha")d=E;else if(A==="ground"){let m=Math.max(0,Math.min(1,(Math.abs(f-I)-.035)/.12));d=m*m*(3-2*m)}s[l]=d*(i?Math.max(0,Math.min(1,i[l])):1),n[l]=f*E}$.key=A,He.length<r&&(He=new Float32Array(r));let o=He;return et(s,o,e,t,Math.max(1,Math.round(.02*Math.min(e,t)))),et(n,o,e,t,Math.max(1,Math.round(.035*Math.min(e,t)))),$}function tr(_,e,t="ground"){return t==="none"?1:_==="subject"?e:_==="outside"?1-e:1}var Qi={caustics:"sheen",grain:"shimmer",trace:"relight",tidal:"current",weave:"current",breeze:"current",reform:"develop",print:"develop",unfold:"develop"},Sa=[{value:"none",mode:"none",group:"Still",label:"Off",description:"Keep the image still. Hover stays available."},{value:"relight",mode:"relight",group:"Light",label:"Relight",description:"A key light circles the subject and models its own relief, like moving a lamp around a sculpture."},{value:"sheen",mode:"sheen",group:"Light",label:"Specular sweep",description:"One slow pass of light glances across the highlights and follows their form, then rests."},{value:"glow",mode:"glow",group:"Light",label:"Highlight bloom",description:"The brightest areas breathe a soft halo into their surroundings. Shadows stay deep."},{value:"shimmer",mode:"shimmer",group:"Light",label:"Glints",description:"Sparse glints on bright fine detail, like light on water, metal or an eye. Everything else holds still."},{value:"parallax",mode:"parallax",group:"Depth",label:"Parallax",description:"A slow camera drift: the subject moves against its background, read from the photo\u2019s own depth cues."},{value:"push",mode:"push",group:"Depth",label:"Slow push",description:"A gentle push toward the subject and back, with nearer areas moving slightly more."},{value:"focus",mode:"focus",group:"Depth",label:"Focus pull",description:"Focus racks from the subject to the background and back; the characters soften out of focus."},{value:"mist",mode:"mist",group:"Atmosphere",label:"Mist",description:"Soft mist drifts through the distance and plain areas, leaving the subject clear."},{value:"current",mode:"current",group:"Atmosphere",label:"Drift",description:"Water swells and glints, falls stream down, sky and clouds drift slowly, like a cinemagraph. Subjects and buildings hold still."},{value:"develop",mode:"develop",group:"Reveal",label:"Develop",description:"The image holds, fades, then develops back in from its highlights to its shadows, like a print in the tray."}];function ba(_){let e=_&&Object.prototype.hasOwnProperty.call(Qi,_)?Qi[_]:_;return Sa.find(t=>t.value===e||t.mode===e)?.mode??"none"}var Ee=_=>Math.max(0,Math.min(1,_)),mt=(_,e,t)=>{let i=Ee((t-_)/(e-_));return i*i*(3-2*i)},me=(_,e)=>{let t=(.06711056*_+.00583715*e)%1*52.9829189;return t-Math.floor(t)},er=class{constructor(){this.last=null,this.mode="none",this.phase=0}update(_,e,t=1){let i=ba(e);return Number.isFinite(_)?((i!==this.mode||this.last!==null&&_<this.last)&&(this.mode=i,this.phase=0,this.last=_),this.last!==null&&(this.phase+=Math.max(0,_-this.last)*Math.max(.1,Math.min(3,Number.isFinite(t)?t:1))),this.last=_,this.phase):this.phase}};function Zi(_,e,t,i,a,r=.5,$,s=0){if(a[0]=a[1]=a[2]=0,a[3]=1,_==="none")return a;r=Ee(r);let n=$?$[s]:r,h=$?$[s+1]:.5+.5*Ee(1-2*Math.hypot(e-.5,t-.55)),T=$?$[s+2]:mt(.55,1,r)**2,A=$?$[s+3]:.5,I=$?$[s+4]:0,o=$?$[s+5]:0,l=i*Math.PI/6,E=(i%12+12)%12,f=mt(0,.12,Math.min(e,1-e,t,1-t));if(_==="relight"){let d=l+.6,m=Math.cos(d),u=Math.sin(d),M=Math.max(-1,Math.min(1,I*m+o*u))+.35*(m*(e-.5)+u*(t-.5));a[2]=.2*M*(.3+.7*mt(.04,.3,n)*(1-.6*mt(.82,1,r)))}else if(_==="sheen"){let d=1.9*mt(0,8,E)-.35,m=(.75*e+.45*t)/1.2+.05*(.75*I+.45*o),u=Math.exp(-(((m-d)/.12)**2));a[2]=u*mt(.3,.8,n)*(1-.5*mt(.9,1,r))*.45}else if(_==="glow"){let d=.5-.5*Math.cos(l),m=1-.8*d;a[2]=.2*mt(m-.3,m+.02,T)*Math.sqrt(T)*(1-.65*r)+.05*d*mt(.6,.95,r)}else if(_==="shimmer"){let d=me(Math.floor(160*e),Math.floor(100*t))*Math.PI*2,m=Math.pow(.5+.5*Math.cos(2*l+d),28);a[2]=m*mt(.5,.88,r)*(.35+.65*mt(.1,.55,A))*.42}else if(_==="parallax"){let d=h-.45;a[0]=16*d*Math.sin(l)*f,a[1]=7*d*Math.sin(2*l)*f}else if(_==="push"){let d=.045*(.5-.5*Math.cos(l))*(.7+.6*h)*960,m=$?$[s+6]:.5,u=$?$[s+7]:.5;a[0]=(e-m)*d,a[1]=(t-u)*d}else if(_==="focus"){let d=Math.sin(l),m=d*d*mt(.35,.85,d>=0?1-h:h);a[2]=(n-r)*m*.75}else if(_==="mist"){let d=Math.pow(1-h,1.5)*(1-.6*A),m=.5*Math.sin(4.1*e-l+.9*Math.sin(3.3*t+l))+.3*Math.sin(7.3*e+2.1*t-2*l+1.1*Math.sin(2.7*e-5.1*t+l))+.2*Math.sin(5.7*t-1.9*e+l);a[2]=mt(-.3,.9,m)*d*.16*(1-.55*r)}else if(_==="current"){let d=$?.[s+8]??0,m=$?.[s+9]??0,u=$?.[s+10]??0,M=mt(0,.06,Math.min(e,1-e,t,1-t)),N=$?0:(1-.4*A)*(1-.8*h)*f,w=H=>14*t-H+1.5*Math.sin(3*e+H),P=H=>16*t+2*e-H,C=H=>29*t-3*e-2*H,O=H=>1.7*e+2.3*t-H,y=H=>26*t+1.5*Math.sin(40*e)-2*H;a[0]=7*(Math.sin(w(l))-Math.sin(w(0))+.43*(Math.sin(5*e-3*t+l)-Math.sin(5*e-3*t)))*N+(3.5*(Math.sin(P(l))-Math.sin(P(0)))+1.5*(Math.sin(C(l))-Math.sin(C(0))))*d*M+5*(Math.sin(O(l))-Math.sin(O(0)))*m*M,a[1]=2*(Math.sin(11*e+l)-Math.sin(11*e))*N+.8*(Math.cos(P(l))-Math.cos(P(0)))*d*M+12*(Math.sin(y(l))-Math.sin(y(0)))*u*M;let G=Math.pow(.5+.5*Math.cos(2*l+9*e-4*t+6.2831853*me(Math.floor(160*e),Math.floor(100*t))),24)-Math.pow(.5+.5*Math.cos(9*e-4*t+6.2831853*me(Math.floor(160*e),Math.floor(100*t))),24);a[2]=.03*(Math.cos(w(l))-Math.cos(w(0)))*N+(G*mt(.5,.85,r)*.3+.025*(Math.cos(P(l))-Math.cos(P(0))))*d*M+.08*(Math.cos(y(l))-Math.cos(y(0)))*u*M}else if(_==="develop"){let d=mt(7,8.5,E),m=Ee((E-8.5)/3.5),u=E<8.5?1-d:mt(0,1,(1.45*m-(1-r)+.06*(me(Math.floor(160*e),Math.floor(100*t))-.5))/.3);a[2]=.3*-(1-u),a[3]=1-.9*(1-u)}return a}function Ji(_){let e=Math.floor(_),t=Math.max(0,Math.min(1,(_-e-.2)/.6));return e+t*t*(3-2*t)}function _a(_,e,t,i,a,r){return r[0]=Ji(Math.max(0,Math.min(i-1,e-_[0]/960*i))),r[1]=Ji(Math.max(0,Math.min(a-1,t-_[1]/960*a))),r}function ta(_,e){let t=Math.max(0,Math.min(2,Number.isFinite(e)?e:1));return _[0]*=t,_[1]*=t,_[2]*=t,_[3]=Ee(1+(_[3]-1)*t),_}var ir=["rgb","red","green","blue"],Fe=_=>Math.max(0,Math.min(1,_));function va(_){let e=new Map([[0,0],[1,1]]);if(Array.isArray(_))for(let t of _.slice(0,64)){if(!Array.isArray(t)||t.length<2||typeof t[0]!="number"||!Number.isFinite(t[0])||typeof t[1]!="number"||!Number.isFinite(t[1]))continue;let i=Math.round(255*Fe(t[0]))/255;!e.has(i)&&e.size>=16||e.set(i,Fe(t[1]))}return[...e].sort((t,i)=>t[0]-i[0])}function ar(_){let e=_&&typeof _=="object"?_:{};return Object.fromEntries(ir.map(t=>[t,va(e[t])]))}function ea(_){let e=va(_),t=e.length,i=e.slice(1).map((n,h)=>n[0]-e[h][0]),a=e.slice(1).map((n,h)=>(n[1]-e[h][1])/i[h]),r=new Float64Array(t);r[0]=a[0],r[t-1]=a[t-2];for(let n=1;n<t-1;n++){let h=a[n-1],T=a[n];if(h*T<=0)continue;let A=2*i[n]+i[n-1],I=i[n]+2*i[n-1];r[n]=(A+I)/(A/h+I/T)}let $=new Uint8Array(256),s=0;for(let n=0;n<256;n++){let h=n/255;for(;s<t-2&&h>e[s+1][0];)s++;let T=i[s],A=(h-e[s][0])/T,I=A*A,o=I*A,l=(2*o-3*I+1)*e[s][1]+(o-2*I+A)*T*r[s]+(-2*o+3*I)*e[s+1][1]+(o-I)*T*r[s+1];$[n]=Math.round(255*Fe(l))}return $}function Ne(_,e,t,i,a,r){i=Math.max(0,Math.min(e-1,i)),a=Math.max(0,Math.min(t-1,a));let $=Math.floor(i),s=Math.floor(a),n=i-$,h=a-s,T=4*(s*e+$);if(n===0&&h===0){for(let u=0;u<4;u++)r[u]=_[T+u];return}let A=4*(s*e+Math.min(e-1,$+1)),I=4*(Math.min(t-1,s+1)*e+$),o=4*(Math.min(t-1,s+1)*e+Math.min(e-1,$+1)),l=(1-n)*(1-h)*_[T+3],E=n*(1-h)*_[A+3],f=(1-n)*h*_[I+3],d=n*h*_[o+3],m=l+E+f+d;for(let u=0;u<3;u++)r[u]=m?(_[T+u]*l+_[A+u]*E+_[I+u]*f+_[o+u]*d)/m:0;r[3]=m}function $r(_,e,t,i,a,r){if(i>=0&&i<=e-1&&a>=0&&a<=t-1)return Ne(_,e,t,i,a,r);if(r[0]=r[1]=r[2]=r[3]=0,i<=-1||i>=e||a<=-1||a>=t)return;let $=Math.floor(i),s=Math.floor(a),n=i-$,h=a-s;for(let T=0;T<=1;T++)for(let A=0;A<=1;A++){let I=$+A,o=s+T;if(I<0||I>=e||o<0||o>=t)continue;let l=4*(o*e+I),E=(A?n:1-n)*(T?h:1-h)*_[l+3];r[0]+=_[l]*E,r[1]+=_[l+1]*E,r[2]+=_[l+2]*E,r[3]+=E}r[3]&&(r[0]/=r[3],r[1]/=r[3],r[2]/=r[3])}var rr=[{value:"twirl",label:"Twirl",description:"Rotate the center into a smooth spiral; the outer boundary stays fixed.",direction:!1,frequency:!1},{value:"pinch",label:"Pinch",description:"Contract the center, or expand it with negative strength.",direction:!1,frequency:!1},{value:"sphere",label:"Spherize",description:"Magnify a rounded lens through the source; negative strength recedes.",direction:!1,frequency:!1},{value:"ripple",label:"Ripple",description:"Bend the image through concentric, soft-edged waves.",direction:!1,frequency:!0},{value:"zigzag",label:"Zigzag",description:"Alternate the twist in sharp, concentric bands.",direction:!1,frequency:!0},{value:"shear",label:"Shear",description:"Slant a region along an adjustable direction.",direction:!0,frequency:!1},{value:"smudge",label:"Smudge",description:"Draw a soft region of the source along one direction.",direction:!0,frequency:!1},{value:"polar",label:"Polar",description:"Unwrap a region into polar coordinates; negative strength wraps it.",direction:!0,frequency:!1},{value:"fragment",label:"Fragment",description:"Offset small source tiles into a stable fractured texture.",direction:!0,frequency:!0}];var re=(_,e,t,i)=>typeof _=="number"&&Number.isFinite(_)?Math.max(t,Math.min(i,_)):e;function ya(_){if(!Array.isArray(_))return[];let e=[];for(let t of _.slice(0,64))if(t&&typeof t=="object"&&rr.some(i=>i.value===t.type)&&(e.push({type:t.type,enabled:t.enabled!==!1,amount:re(t.amount,.35,-1,1),x:re(t.x,.5,0,1),y:re(t.y,.5,0,1),radius:re(t.radius,.55,.05,2),angle:re(t.angle,0,-180,180),frequency:re(t.frequency,5,1,24)}),e.length===8))break;return e}var We=2*Math.PI,ia=(_,e)=>{let t=Math.imul(_,374761393)^Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},sr=class{constructor(_=[],e="clamp"){this.warps=[],this.signature="",this.geometry="",this.coordinates=new Float32Array(0),this.output=new Uint8ClampedArray(0),this.sampled=[0,0,0,0],this.edge="clamp",this.configure(_,e)}configure(_=[],e="clamp"){let t=ya(_).filter(a=>a.enabled&&a.amount!==0),i=JSON.stringify(t);this.edge=e==="transparent"?"transparent":"clamp",i!==this.signature&&(this.signature=i,this.geometry="",this.warps=t.map(a=>({...a,cos:Math.cos(a.angle*Math.PI/180),sin:Math.sin(a.angle*Math.PI/180)})),t.length||this.clear())}get active(){return this.warps.length>0}apply(_,e,t,i=e/t){if(!this.active)return _;if(!Number.isInteger(e)||!Number.isInteger(t)||e<1||t<1||e*t*4!==_.length||!Number.isFinite(i)||i<=0)throw new Error("Warp dimensions do not match the source.");let a=`${e}:${t}:${i}`;if(a!==this.geometry){this.coordinates.length!==e*t*2&&(this.coordinates=new Float32Array(e*t*2));let s=Math.max(1,i),n=Math.max(1,1/i);for(let h=0;h<t;h++)for(let T=0;T<e;T++){let A=(T+.5)/e,I=(h+.5)/t;for(let l=this.warps.length-1;l>=0;l--){let E=this.warps[l],f=(A-E.x)*s/E.radius,d=(I-E.y)*n/E.radius,m=f*f+d*d;if(m>=1)continue;let u=Math.sqrt(m),M=(1-m)*(1-m),N=E.amount,w=f,P=d;if(E.type==="twirl"||E.type==="zigzag"){let C=E.type==="twirl"?-N*We*M:.65*N*(2/Math.PI*Math.asin(Math.sin(u*We*E.frequency)))*M,O=Math.cos(C),y=Math.sin(C);w=f*O-d*y,P=f*y+d*O}else if(E.type==="pinch"){let C=Math.exp(2*N*M);w=f*C,P=d*C}else if(E.type==="sphere"&&u>0){let C=1+N*M*(2*Math.asin(u)/Math.PI/u-1);w=f*C,P=d*C}else if(E.type==="ripple"&&u>0){let C=1+.12*N*Math.sin(u*We*E.frequency)*M/u;w=f*C,P=d*C}else if(E.type==="shear"){let C=-f*E.sin+d*E.cos;w-=N*C*.9*M*E.cos,P-=N*C*.9*M*E.sin}else if(E.type==="smudge")w-=.65*N*M*E.cos,P-=.65*N*M*E.sin;else if(E.type==="polar"){let C=f*E.cos+d*E.sin,O=-f*E.sin+d*E.cos,y=Math.atan2(O,C),G=N>0?y/Math.PI:Math.cos(C*Math.PI)*(O+1)/2,H=N>0?2*u-1:Math.sin(C*Math.PI)*(O+1)/2,c=G*E.cos-H*E.sin,k=G*E.sin+H*E.cos;w+=(c-f)*Math.abs(N)*M,P+=(k-d)*Math.abs(N)*M}else if(E.type==="fragment"){let C=Math.floor((f*E.cos+d*E.sin)*E.frequency),O=Math.floor((-f*E.sin+d*E.cos)*E.frequency),y=(ia(C,O)-.5)*N*.5*M,G=(ia(O+71,C-31)-.5)*N*.5*M;w+=y*E.cos-G*E.sin,P+=y*E.sin+G*E.cos}A=E.x+w*E.radius/s,I=E.y+P*E.radius/n}let o=2*(h*e+T);this.coordinates[o]=A*e-.5,this.coordinates[o+1]=I*t-.5}this.geometry=a}this.output.length!==_.length&&(this.output=new Uint8ClampedArray(_.length));let r=_===this.output?_.slice():_,$=this.edge==="transparent"?$r:Ne;for(let s=0,n=0;s<_.length;s+=4,n+=2){$(r,e,t,this.coordinates[n],this.coordinates[n+1],this.sampled);for(let h=0;h<4;h++)this.output[s+h]=this.sampled[h]}return this.output}clear(){this.coordinates=new Float32Array(0),this.output=new Uint8ClampedArray(0),this.geometry=""}},Pa=["stipple","engraving","crosshatch","woodblock","risograph","pointillism"];function Xe(_){return Pa.includes(_)}var Ge={density:1,weight:1,angle:-35,roughness:.35,invert:!1,secondaryInk:"#ec6752",registration:.2,seed:7};function wa(_){let e=_&&typeof _=="object"&&!Array.isArray(_)?_:{},t=(i,a,r)=>{let $=e[i];return typeof $=="number"&&Number.isFinite($)?Math.max(a,Math.min(r,$)):Ge[i]};return{density:t("density",0,2),weight:t("weight",.25,2),angle:t("angle",-180,180),roughness:t("roughness",0,1),invert:e.invert===!0,secondaryInk:typeof e.secondaryInk=="string"&&/^#[\da-f]{6}$/i.test(e.secondaryInk)?e.secondaryInk:Ge.secondaryInk,registration:t("registration",0,1),seed:Math.round(t("seed",0,65535))}}var nr=["ascii","blocks","braille","dots","lines","cross","diagonal","diamond","mixed","pixel","mosaic","lego","voxel","disco","dither","hex","led","cmyk",...Pa],or=["none","bayer2","bayer4","bayer8","bayer16","floyd-steinberg","atkinson","stucki","sierra","sierra-lite","burkes","jarvis","halftone","lines","noise","vertical-lines","diagonal-lines","radial","blue-noise"],hr=["source-over","multiply","screen","overlay","soft-light","hard-light","color-dodge","color-burn","hue","saturation","color","luminosity"],Be={original:[],gray4:["#000000","#555555","#aaaaaa","#ffffff"],gray8:["#000000","#242424","#494949","#6d6d6d","#929292","#b6b6b6","#dbdbdb","#ffffff"],rgb8:["#000000","#ff0000","#00ff00","#0000ff","#ffff00","#ff00ff","#00ffff","#ffffff"],cyberpunk:["#08081a","#3c1670","#ed299a","#29dfef","#fff7bf"],pastel:["#393448","#a5b4d4","#9ed9c6","#e7aac1","#f5e8be"],mono:["#080808","#f2f2e8"],asciify:["#080808","#625b38","#a19558","#e8b900"],gameboy:["#0f380f","#306230","#8bac0f","#9bbc0f"],cga:["#000000","#55ffff","#ff55ff","#ffffff"],pico8:["#000000","#1d2b53","#7e2553","#008751","#ab5236","#5f574f","#c2c3c7","#fff1e8","#ff004d","#ffa300","#ffec27","#00e436","#29adff","#83769c","#ff77a8","#ffccaa"],c64:["#000000","#ffffff","#880000","#aaffee","#cc44cc","#00cc55","#0000aa","#eeee77","#dd8855","#664400","#ff7777","#333333","#777777","#aaff66","#0088ff","#bbbbbb"],amber:["#100b00","#5f3b00","#c98014","#ffd17c"],ice:["#081b29","#25586e","#69a6b3","#d9ece7"],risograph:["#f4ebd0","#f2594b","#2853a5","#29232e"],sepia:["#201b17","#6b5039","#b49868","#f6e6c5"],nord:["#2e3440","#4c566a","#88c0d0","#eceff4"],dusk:["#211b35","#654271","#c3788c","#f5c9a3"],forest:["#101f1b","#355747","#87a16f","#e4e3ba"],ocean:["#071b33","#17577f","#3fa7a4","#d9efde"],newsprint:["#191919","#666666","#aaaaaa","#eee9df"],custom:["#0b0b0a","#e6e3da"]},lr={version:1,aspectRatio:"original",style:"ascii",cellSize:6,charset:" .:-=+*#%@",colorMode:"accent",ink:"#e6e3da",print:{...Ge},crop:{x:.5,y:.5,zoom:1,rotation:0},warps:[],warpEdge:"clamp",backdrop:{mode:"solid",color:"#080808",color2:"#1d1d1b",blur:12,opacity:1},color:{brightness:0,contrast:1,saturation:1,grayscale:0,tint:"#e6e3da",amount:0,blend:"source-over",blackPoint:0,whitePoint:1,gamma:1,shadows:0,highlights:0,curves:{rgb:[[0,0],[1,1]],red:[[0,0],[1,1]],green:[[0,0],[1,1]],blue:[[0,0],[1,1]]},denoise:0,levels:"auto"},dither:{algorithm:"none",palette:"mono",colors:["#080808","#e6e3da"],amount:1,scale:2,threshold:.5,motion:"none",speed:1,direction:45,colorSpace:"rgb"},mask:{enabled:!1,invert:!1,shapes:[]},lights:[],effects:{bloom:0,characterBloom:0,grain:0,dust:0,scanlines:0,crt:0,prism:0,rgbSplit:0,sharpen:0,vignette:0,glitch:0,pixelate:0,blur:0,blurType:"gaussian",angle:0,focus:.5,halftone:0},motion:{type:"none",speed:1,amount:1},hover:{effect:"trail",strength:.55,radius:.2,edgeSafe:!1}},Ut=_=>_&&typeof _=="object"&&!Array.isArray(_)?_:{},a_=(_,e,t,i)=>typeof _=="number"&&Number.isFinite(_)?Math.min(i,Math.max(t,_)):e,se=(_,e)=>typeof _=="string"&&/^#[\da-f]{6}$/i.test(_)?_:e,Ht=(_,e,t)=>e.includes(_)?_:t;function Vt(_={}){let e=Ut(_),t=lr;if(e.version!==void 0&&e.version!==1)throw new Error("Unsupported studio settings version. Update asciify-engine.");let i=Ut(e.crop),a=Ut(e.backdrop),r=Ut(e.color),$=Ut(e.dither),s=Ut(e.mask),n=Ut(e.effects),h=Ut(e.motion),T=Ut(e.hover),A={...t.effects};for(let o of["bloom","characterBloom","grain","dust","scanlines","crt","prism","rgbSplit","sharpen","vignette","glitch","pixelate","halftone"])A[o]=a_(n[o],0,0,1);A.blur=a_(n.blur,0,0,24),A.blurType=Ht(n.blurType,["gaussian","directional","radial","progressive"],t.effects.blurType),A.angle=a_(n.angle,0,-180,180),A.focus=a_(n.focus,.5,0,1);let I=2048;return{version:1,aspectRatio:Ht(e.aspectRatio,["original","16:9","9:16","1:1","4:3","3:4","21:9"],"original"),style:Ht(e.style,nr,t.style),cellSize:a_(e.cellSize,t.cellSize,Xe(String(e.style))||["pixel","mosaic","lego","voxel","disco","dots","hex","led","cmyk"].includes(String(e.style))?1:3,60),charset:typeof e.charset=="string"&&e.charset.length?Array.from(e.charset).slice(0,128).join(""):t.charset,colorMode:Ht(e.colorMode,["accent","source","gray"],t.colorMode),ink:se(e.ink,t.ink),print:wa(e.print),warps:ya(e.warps),warpEdge:Ht(e.warpEdge,["clamp","transparent"],"clamp"),crop:{x:a_(i.x,.5,0,1),y:a_(i.y,.5,0,1),zoom:a_(i.zoom,1,1,5),rotation:90*Math.round(a_(i.rotation,0,-360,360)/90)},backdrop:{mode:Ht(a.mode,["solid","transparent","source","blurred","gradient"],t.backdrop.mode),color:se(a.color,t.backdrop.color),color2:se(a.color2,t.backdrop.color2),blur:a_(a.blur,12,0,32),opacity:a_(a.opacity,1,0,1)},color:{brightness:a_(r.brightness,0,-1,1),contrast:a_(r.contrast,1,0,3),saturation:a_(r.saturation,1,0,3),grayscale:a_(r.grayscale,0,0,1),tint:se(r.tint,t.color.tint),amount:a_(r.amount,0,0,1),blend:Ht(r.blend,hr,t.color.blend),blackPoint:a_(r.blackPoint,0,0,.99),whitePoint:Math.max(a_(r.blackPoint,0,0,.99)+1/255,a_(r.whitePoint,1,1/255,1)),gamma:a_(r.gamma,1,.25,4),shadows:a_(r.shadows,0,-1,1),highlights:a_(r.highlights,0,-1,1),curves:ar(r.curves),denoise:a_(r.denoise,0,0,1),levels:r.levels==="none"?"none":"auto"},dither:{algorithm:Ht($.algorithm,or,"none"),palette:typeof $.palette=="string"&&Object.prototype.hasOwnProperty.call(Be,$.palette)?$.palette:"mono",colors:Array.isArray($.colors)&&$.colors.length>=2?$.colors.slice(0,32).map(o=>se(o,"#000000")):[...t.dither.colors],amount:a_($.amount,1,0,2),scale:Math.round(a_($.scale,2,1,12)),threshold:a_($.threshold,.5,0,1),motion:Ht($.motion,["none","drift","shimmer"],"none"),speed:a_($.speed,1,.1,3),direction:a_($.direction,45,-180,180),colorSpace:Ht($.colorSpace,["rgb","luminance"],"rgb")},mask:{enabled:s.enabled===!0,invert:s.invert===!0,shapes:Array.isArray(s.shapes)?s.shapes.slice(0,64).map(o=>{let l=Ut(o),E=Ht(l.kind,["rectangle","ellipse","brush"],"rectangle"),f=E==="brush"&&Array.isArray(l.points)?l.points.slice(0,I).map(d=>Array.isArray(d)?[Math.round(1e4*a_(d[0],0,0,1))/1e4,Math.round(1e4*a_(d[1],0,0,1))/1e4]:[0,0]):[];return I-=f.length,{kind:E,x:a_(l.x,0,0,1),y:a_(l.y,0,0,1),width:a_(l.width,.5,0,1),height:a_(l.height,.5,0,1),size:a_(l.size,.05,.005,.5),points:f}}):[]},lights:Array.isArray(e.lights)?e.lights.slice(0,4).map(o=>{let l=Ut(o);return{x:a_(l.x,.5,0,1),y:a_(l.y,.5,0,1),radius:a_(l.radius,.3,.02,1),intensity:a_(l.intensity,.5,0,1),color:se(l.color,"#ffffff")}}):[],effects:A,motion:{type:Ht(typeof h.type=="string"?ba(h.type):h.type,Sa.map(o=>o.mode),"none"),speed:a_(h.speed,1,.1,3),amount:a_(h.amount,1,0,2)},hover:{effect:Na(T.effect)??_r.effect,strength:a_(T.strength,$e.strength.default,$e.strength.min,$e.strength.max),radius:a_(T.radius,$e.radius.default,$e.radius.min,$e.radius.max),edgeSafe:T.edgeSafe===!0,...ji(T.scope)!=="all"&&{scope:ji(T.scope)},...a_(T.decay,.5,0,1)!==.5&&{decay:a_(T.decay,.5,0,1)}}}}function Tr(_,e,t,i,a){let r=Math.abs(a.rotation/90)%2==1,$=r?e:_,s=r?_:e,n=Math.max(t/$,i/s)*a.zoom;return{width:$*n,height:s*n,x:(t-$*n)*a.x,y:(i-s*n)*a.y,scale:n,rotated:r}}function aa(_,e,t){if(Math.abs(t.crop.rotation/90)%2==1&&([_,e]=[e,_]),t.aspectRatio==="original")return[_,e];let[i,a]=t.aspectRatio.split(":").map(Number);return _/e>i/a?[Math.round(e*i/a),e]:[_,Math.round(_*a/i)]}function Lr(_,e){let t={..._,...e};for(let i of["crop","backdrop","color","dither","mask","effects","motion","hover","print"])e[i]&&Object.assign(t,{[i]:{..._[i],...e[i]}});return e.color?.curves&&(t.color.curves={..._.color.curves,...e.color.curves}),Vt(t)}function Er(_,e,t,i=12e3,a=1){let r=Math.max(2,Number.isFinite(_)?_:960),$=Math.max(2,Number.isFinite(e)?e:540),s=Math.max(1,Math.floor(Number.isFinite(i)?i:12e3)),n=Math.max(.01,Number.isFinite(a)?a:1),h=Xe(t.style)||["dither","pixel","mosaic","lego","voxel","disco","dots","hex","led","cmyk"].includes(t.style)?1:1.65,T=Math.max(1,Math.ceil(Math.sqrt(r*$/(s*h))/n));for(;Math.ceil(r/(T*n))*Math.ceil($/(T*n*h))>s;)T++;let A=t.style==="dither"?t.dither.scale:t.cellSize,I=Math.max(T,A)*n;return{cell:I,rowHeight:I*h,columns:Math.ceil(r/I),rows:Math.ceil($/(I*h)),minimum:T,limited:A<T}}var Jr=[["ascii","Signature ASCII","Clean characters in paper white on near black.",{cellSize:4,ink:"#ece9e0",backdrop:{mode:"solid",color:"#0b0b0a"},color:{contrast:1.25,gamma:1.25},effects:{characterBloom:.12}}],["print","Newsprint","Fine diffusion in soft black on warm paper.",{style:"dither",cellSize:6,ink:"#1d1c19",backdrop:{mode:"solid",color:"#efece4"},dither:{algorithm:"floyd-steinberg",palette:"custom",colors:["#efece4","#1d1c19"],scale:2}}],["handheld","Pocket camera","Four-tone ordered dither in graphite.",{style:"dither",cellSize:6,ink:"#dedbd2",backdrop:{mode:"solid",color:"#121211"},dither:{algorithm:"bayer4",palette:"custom",colors:["#121211","#3e3d39","#8a8880","#dedbd2"],scale:2}}],["riso","Two inks","Muted blue and coral on warm paper.",{style:"dither",cellSize:6,ink:"#3d5068",backdrop:{mode:"solid",color:"#f0ece3"},dither:{algorithm:"atkinson",palette:"custom",colors:["#f0ece3","#c27461","#3d5068"],scale:2}}],["night","Night signal","Graphite characters with a faint optical fringe.",{cellSize:4,ink:"#cdc9be",backdrop:{mode:"solid",color:"#0b0b0a"},color:{contrast:1.2,gamma:1.2},effects:{prism:.2,scanlines:.08,vignette:.3,bloom:.12}}],["terminal","Phosphor","Soft sage glyphs with a faint glow.",{cellSize:5,ink:"#a4c9b3",backdrop:{mode:"solid",color:"#0a0d0b"},effects:{bloom:.16,scanlines:.12,crt:.06}}],["mosaic","Mosaic study","Separated tiles in quiet source color.",{style:"mosaic",ink:"#e6e3da",cellSize:9,colorMode:"source",backdrop:{mode:"solid",color:"#0b0b0a"},color:{saturation:.55,contrast:1.05}}],["bricks","Brickwork","Studded cells in softened color.",{style:"lego",ink:"#e6e3da",cellSize:12,colorMode:"source",backdrop:{mode:"solid",color:"#0b0b0a"},color:{saturation:.55}}],["voxel","Little volumes","Three-face isometric tiles in muted color.",{style:"voxel",ink:"#e6e3da",cellSize:12,colorMode:"source",backdrop:{mode:"solid",color:"#0b0b0a"},color:{saturation:.5}}],["disco","Mirror room","Faceted tiles under one soft light.",{style:"disco",ink:"#e6e3da",cellSize:11,colorMode:"source",backdrop:{mode:"solid",color:"#0b0b0a"},color:{saturation:.5},lights:[{x:.35,y:.25,radius:.28,intensity:.28,color:"#f4efe4"}]}],["wallpaper","Wallpaper","Living ASCII over a softened source.",{cellSize:5,backdrop:{mode:"blurred",color:"#0b0b0a",blur:18,opacity:.4},ink:"#e6e3da",motion:{type:"relight",speed:.35,amount:.8}}],["blueprint","Blueprint","Fine linework in pale blue on deep navy.",{style:"lines",cellSize:6,ink:"#b3c9d8",backdrop:{mode:"solid",color:"#0e1b28"}}]].map(([_,e,t,i])=>({id:_,name:e,description:t,settings:Vt(i)}));var Ar="dot-fill";function $a(_){let e=(function($){let s=$.blackPoint??0,n=$.whitePoint??1,h=$.gamma??1,T=$.shadows??0,A=$.highlights??0;if(s===0&&n===1&&h===1&&T===0&&A===0)return null;let I=[0,.25+.2*T,.5,.75+.2*A,1],o=I.slice(1).map((f,d)=>4*(f-I[d])),l=[o[0],...o.slice(1).map((f,d)=>2*f*o[d]/(f+o[d])),o[3]],E=new Uint8Array(256);for(let f=0;f<256;f++){let d=Math.pow(Math.max(0,Math.min(1,(f/255-s)/(n-s))),1/h),m=Math.min(3,Math.floor(4*d)),u=4*d-m,M=u*u,N=M*u,w=(2*N-3*M+1)*I[m]+(N-2*M+u)*l[m]/4+(-2*N+3*M)*I[m+1]+(N-M)*l[m+1]/4;E[f]=Math.round(255*Math.max(0,Math.min(1,w)))}return E})(_),t=_.curves;if(!e&&(!t||Object.values(t).every($=>$.every(([s,n])=>s===n))))return null;let i=ea(t?.rgb),a=[t?.red,t?.green,t?.blue].map(ea),r=new Uint8Array(768);for(let $=0;$<256;$++)for(let s=0;s<3;s++)r[256*s+$]=a[s][i[e?e[$]:$]];return r}var cr=class{constructor(_=0){this.amount=0,this.weights=new Float32Array(256),this.source=new Uint8ClampedArray(0),this.configure(_)}configure(_=0){let e=Math.max(0,Math.min(1,Number.isFinite(_)?_:0));if(e===this.amount)return;if(this.amount=e,e===0)return void(this.source=new Uint8ClampedArray(0));let t=8+24*e;for(let i=0;i<256;i++)this.weights[i]=Math.exp(-i*i/(2*t*t))}apply(_,e,t){if(!this.amount)return;if(!Number.isInteger(e)||!Number.isInteger(t)||e<1||t<1||e*t*4!==_.length)throw new Error("Denoise dimensions do not match the source.");this.source.length!==_.length&&(this.source=new Uint8ClampedArray(_.length));let i=this.source;i.set(_);for(let a=0;a<t;a++)for(let r=0;r<e;r++){let $=4*(a*e+r);if(!i[$+3])continue;let s=i[$],n=i[$+1],h=i[$+2],T=0,A=0,I=0,o=0;for(let l=-1;l<=1;l++){let E=a+l;if(!(E<0||E>=t))for(let f=-1;f<=1;f++){let d=r+f;if(d<0||d>=e)continue;let m=4*(E*e+d);if(!i[m+3])continue;let u=Math.max(Math.abs(i[m]-s),Math.abs(i[m+1]-n),Math.abs(i[m+2]-h)),M=this.weights[u]*(f===0?1:.6)*(l===0?1:.6)*i[m+3];T+=i[m]*M,A+=i[m+1]*M,I+=i[m+2]*M,o+=M}}_[$]=s+(T/o-s)*this.amount,_[$+1]=n+(A/o-n)*this.amount,_[$+2]=h+(I/o-h)*this.amount}}},he=2*Math.PI,ra=_=>Math.max(0,Math.min(1,_)),sa=.1,na=_=>Math.max(-.1,Math.min(1.1,_)),Ir=Float32Array.from({length:2048},(_,e)=>Math.sin(e/2048*he)),oa=_=>Ir[2047&Math.floor(_*(2048/he))];function Me(_,e,t){let i=Math.imul(_,374761393)^Math.imul(e,668265263)^Math.imul(t,1442695041);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}function ha(_){let e=wa(_),{density:t,weight:i,angle:a,roughness:r,invert:$,secondaryInk:s,registration:n,seed:h}=e,T=a*Math.PI/180,A=[T,T+Math.PI/2,T+Math.PI/4].map(l=>[Math.cos(l),Math.sin(l)]),I=new Float32Array(6);function o(l,E,f,d,m,u,M,N,w=!1){if(M<=0)return;let[P,C]=A[N],O=-C,y=P,G=O*(E+.5)+y*(f+.5),H=.5*(Math.abs(O)+Math.abs(y)),c=w?1:.5,k=Math.ceil((G-H)/c),K=Math.floor((G+H)/c),P_=Math.min(.94*c,.72*c*M*i);l.lineWidth=u*P_,l.beginPath();for(let r_=k;r_<=K;r_++){let Z=r_*c-G,e_=.5+O*Z,o_=.5+y*Z,u_=-2,f_=2;if(Math.abs(P)>1e-8){let v=-e_/P,U=(1-e_)/P;u_=Math.max(u_,Math.min(v,U)),f_=Math.min(f_,Math.max(v,U))}else if(e_<0||e_>1)continue;if(Math.abs(C)>1e-8){let v=-o_/C,U=(1-o_)/C;u_=Math.max(u_,Math.min(v,U)),f_=Math.min(f_,Math.max(v,U))}else if(o_<0||o_>1)continue;if(!(f_<=u_))if(w&&(u_-=sa,f_+=sa),w){for(let v=0;v<6;v++){let U=u_+(f_-u_)*v/5,Lt=P*(E+e_+P*U)+C*(f+o_+C*U);I[v]=.5*oa(5.3*Lt+1.9*r_+h)+.25*oa(13.1*Lt+r_)}for(let v=0;v<2;v++)for(let U=0;U<6;U++){let Lt=u_+(f_-u_)*(v?5-U:U)/5,pt=I[v?5-U:U],Et=.5*P_*(1+r*pt*.5)*(v?-1:1),D=d+na(e_+P*Lt+O*Et)*u,p=m+na(o_+C*Lt+y*Et)*u;v||U?l.lineTo(D,p):l.moveTo(D,p)}l.closePath()}else l.moveTo(d+(e_+P*u_)*u,m+(o_+C*u_)*u),l.lineTo(d+(e_+P*f_)*u,m+(o_+C*f_)*u)}w?l.fill():l.stroke()}return{settings:e,paint(l,E,f,d,m,u,M,N,w,P,C,O,y){let G=ra(($?1-N:N)*t);if(G<=0||l.globalAlpha<=0)return;l.fillStyle=w,l.strokeStyle=w;let H=Me(f,d,h);if(E==="engraving"||E==="crosshatch"||E==="woodblock"){let c=G*(1-r*H*.3);E==="woodblock"?o(l,f,d,m,u,M,Math.ceil(5*c)/5,0,!0):(o(l,f,d,m,u,M,c,0),E==="crosshatch"&&(o(l,f,d,m,u,M,Math.max(0,1.5*c-.3),1),o(l,f,d,m,u,M,Math.max(0,2*c-1.2),2)))}else if(E==="risograph"){let c=y==="source"?ra(.5+(P-O)/510):.5,k=.38*n*M,K=M*Math.min(.48,.44*Math.sqrt(G)*i);l.beginPath(),l.arc(m+.5*M,u+.5*M,K*Math.sqrt(.35+.65*(1-c)),0,he),l.fill(),l.globalCompositeOperation="multiply",l.fillStyle=s;let P_=1-r*Me(f,d,h+13)*.3;l.beginPath(),l.arc(m+.5*M+k*A[0][0],u+.5*M+k*A[0][1],K*Math.sqrt(.3+.7*c)*P_,0,he),l.fill(),l.globalCompositeOperation="source-over"}else{let c=l.fillEllipse;E==="stipple"&&l.beginPath();for(let k=0;k<4;k++){let K=Me(2*f+k%2,2*d+(k>>1),h),P_=Me(f,d,h+11*k+1),r_=m+((k%2+.5)/2+(K-.5)*r*.28)*M,Z=u+((.5+(k>>1))/2+(P_-.5)*r*.28)*M,e_=Math.min(r_-m,m+M-r_,Z-u,u+M-Z,M*Math.min(.245,.21*i*Math.sqrt(G)*(1-r*K*.35)));if(E==="stipple")l.moveTo(r_+e_,Z),l.arc(r_,Z,e_,0,he);else{let o_=(K-.5)*r*64;if(c&&y!=="accent"){let u_=Math.round(P+o_);c(r_,Z,e_,.64*e_,K*Math.PI,u_,y==="source"?Math.round(C-.4*o_):u_,y==="source"?Math.round(O-o_):u_);continue}l.fillStyle=y==="source"?`rgb(${Math.round(P+o_)},${Math.round(C-.4*o_)},${Math.round(O-o_)})`:y==="gray"?`rgb(${Math.round(P+o_)},${Math.round(P+o_)},${Math.round(P+o_)})`:w,l.beginPath(),l.ellipse(r_,Z,e_,.64*e_,K*Math.PI,0,he),l.fill()}}E==="stipple"&&l.fill()}}}}var dr=new Set(["none","floyd-steinberg","atkinson","stucki","sierra","sierra-lite","burkes","jarvis"]);function Oa(_){return _.style==="dither"&&(_.dither.motion==="shimmer"||_.dither.motion==="drift"&&_.dither.amount>0&&!dr.has(_.dither.algorithm))}function Ha(_){return _.motion.type!=="none"&&(_.motion.amount??1)>0}function la(_){return Ha(_)||Oa(_)||_.effects.grain>0||_.effects.dust>0||_.effects.glitch>0}var ur=/^[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe4f\uff00-\uff60\uffe0-\uffe6]|^[\u{20000}-\u{3fffd}]/u,fr=_=>ur.test(_),mr='"Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic", YuGothic, "Noto Sans JP", "Noto Sans CJK JP", Meiryo, sans-serif',ne=11,Pt=_=>Math.max(0,Math.min(1,_)),Y=(_,e,t)=>{let i=Pt((t-_)/(e-_));return i*i*(3-2*i)};function Dt(_,e,t=256){let i=0;for(let s=0;s<_.length;s++)_[s]>i&&(i=_[s]);if(i<=0)return 0;let a=new Uint32Array(t);for(let s=0;s<_.length;s++)a[Math.min(t-1,Math.floor(Math.max(0,_[s])/i*t))]++;let r=0,$=_.length*e;for(let s=0;s<t;s++)if(r+=a[s],r>=$)return(s+1)/t*i;return i}var Mr=class{constructor(_){this.n=_,this.arrays=[],this.next=0}take(_){this.next===this.arrays.length&&this.arrays.push(new Float32Array(this.n));let e=this.arrays[this.next++];return _?e.set(_):e.fill(0),e}reset(){this.next=0}},Re=null;function te(_,e,t,i,a){let r=2*a+1;for(let $=0;$<i;$++){let s=$*t,n=0;for(let h=-a;h<=a;h++)n+=_[s+Math.max(0,Math.min(t-1,h))];for(let h=0;h<t;h++)e[s+h]=n/r,n+=_[s+Math.min(t-1,h+a+1)]-_[s+Math.max(0,h-a)]}for(let $=0;$<t;$++){let s=0;for(let n=-a;n<=a;n++)s+=e[Math.max(0,Math.min(i-1,n))*t+$];for(let n=0;n<i;n++)_[n*t+$]=s/r,s+=e[Math.min(i-1,n+a+1)*t+$]-e[Math.max(0,n-a)*t+$]}}function Ue(_,e,t,i,a,r,$){let s=t*i,n=$.take(),h=$.take(e),T=$.take(_),A=$.take(),I=$.take();for(let o=0;o<s;o++)A[o]=e[o]*e[o],I[o]=e[o]*_[o];te(h,n,t,i,a),te(T,n,t,i,a),te(A,n,t,i,a),te(I,n,t,i,a);for(let o=0;o<s;o++){let l=(I[o]-h[o]*T[o])/(A[o]-h[o]*h[o]+r);A[o]=l,I[o]=T[o]-l*h[o]}te(A,n,t,i,a),te(I,n,t,i,a);for(let o=0;o<s;o++)_[o]=A[o]*e[o]+I[o]}function De(_,e,t,i,a,r=2){for(let $=0;$<r;$++){for(let s=0;s<i;s++)for(let n=0;n<t;n++){let h=s*t+n,T=_[h];n>0&&(T=Math.max(T,Math.min(e[h],_[h-1]*a))),s>0&&(T=Math.max(T,Math.min(e[h],_[h-t]*a),n>0?Math.min(e[h],_[h-t-1]*a):0,n<t-1?Math.min(e[h],_[h-t+1]*a):0)),_[h]=T}for(let s=i-1;s>=0;s--)for(let n=t-1;n>=0;n--){let h=s*t+n,T=_[h];n<t-1&&(T=Math.max(T,Math.min(e[h],_[h+1]*a))),s<i-1&&(T=Math.max(T,Math.min(e[h],_[h+t]*a),n>0?Math.min(e[h],_[h+t-1]*a):0,n<t-1?Math.min(e[h],_[h+t+1]*a):0)),_[h]=T}}}function pe(_,e,t,i,a){for(let r=0;r<i;r++)for(let $=0;$<t;$++){let s=1;for(let n=Math.max(0,$-a);n<=Math.min(t-1,$+a);n++)s=Math.min(s,_[r*t+n]);e[r*t+$]=s}for(let r=0;r<i;r++)for(let $=0;$<t;$++){let s=1;for(let n=Math.max(0,r-a);n<=Math.min(i-1,r+a);n++)s=Math.min(s,e[n*t+$]);_[r*t+$]=s}}function Rr(_,e,t,i,a){let r=t*i,$=Math.min(t,i),s=a.take(),n=a.take(),h=a.take(),T=a.take(),A=a.take();for(let L=0;L<r;L++){let g=_[4*L+3]/255;A[L]=g,s[L]=e[4*L]/255*g,n[L]=e[4*L+1]/255*g,h[L]=e[4*L+2]/255*g,T[L]=(.299*_[4*L]+.587*_[4*L+1]+.114*_[4*L+2])/255*g}let I=a.take(),o=(L,g)=>{let x=a.take(L);return et(x,I,t,i,g),x},l=Math.max(2,Math.round(.04*$)),E=Math.max(l+2,Math.round(.12*$)),f=Math.max(2,Math.round(.05*$)),d=o(T,1),m=o(T,l),u=o(T,E),M=a.take(),N=a.take(),w=a.take(),P=a.take(),C=a.take();for(let L=0;L<i;L++)for(let g=0;g<t;g++){let x=L*t+g;M[x]=Math.abs(T[x]-d[x]),N[x]=Math.abs(d[x]-m[x]),w[x]=Math.abs(m[x]-u[x]),P[x]=Math.abs(T[L*t+Math.min(t-1,g+1)]-T[L*t+Math.max(0,g-1)]),C[x]=Math.abs(T[Math.min(i-1,L+1)*t+g]-T[Math.max(0,L-1)*t+g])}et(M,I,t,i,f),et(N,I,t,i,f),et(w,I,t,i,f),et(P,I,t,i,2),et(C,I,t,i,2);let O=Math.max(.01,Dt(M,.9)+Dt(N,.9)),y=o(s,1),G=o(n,1),H=o(h,1),c=a.take(),k=a.take(),K=a.take(),P_=0;for(let L=0;L<r;L++){let g=y[L],x=G[L],N_=H[L],b_=Math.max(g,x,N_),m_=b_-Math.min(g,x,N_);K[L]=b_,k[L]=b_>.001?m_/b_:0,P_+=m_;let J=0;m_>1e-4&&(J=b_===g?((x-N_)/m_+6)%6:b_===x?(N_-g)/m_+2:(g-x)/m_+4),c[L]=60*J}let r_=Y(.02,.07,P_/r),Z=Math.max(2,Math.round(.06*i)),e_=new Float32Array(i);for(let L=0;L<i;L++){let g=0;for(let x=0;x<t;x++)g+=M[L*t+x]+N[L*t+x];e_[L]=g/t}let o_=.5,u_=0;for(let L=Math.max(Z,Math.round(.12*i));L<=Math.min(i-Z,Math.round(.88*i));L++){let g=0,x=0,N_=0,b_=0;for(let t_=0;t_<t;t_++){let M_=0,I_=0,tt=0,nt=0,F_=0,it=0;for(let j_=1;j_<=Z;j_++){let T_=(L-j_)*t+t_,b=(L+j_-1)*t+t_;M_+=y[T_],I_+=G[T_],tt+=H[T_],nt+=y[b],F_+=G[b],it+=H[b]}let Wt=(Math.abs(M_-nt)+Math.abs(I_-F_)+Math.abs(tt-it))/Z;g+=Wt,x+=Wt>.12?1:0}let m_=Math.max(2,Math.round(.15*i)),J=Math.max(0,L-m_),__=Math.min(i,L+m_);for(let t_=J;t_<L;t_++)N_+=e_[t_];for(let t_=L;t_<__;t_++)b_+=e_[t_];N_/=L-J,b_/=__-L;let W=Y(-.05,.3,(b_-N_)/(b_+N_+1e-4)),j=Y(.08,.35,g/t)*(x/t)*W;j>u_&&(u_=j,o_=L/i)}let f_=Y(.15,.45,u_),v=a.take(),U=a.take(),Lt=a.take();for(let L=0;L<r;L++)v[L]=Math.min(s[L],n[L],h[L]);pe(v,I,t,i,1),et(v,I,t,i,l);for(let L=0;L<r;L++)U[L]=N[L]+w[L];let pt=0,Et=0,D=0;for(let L=0;L<r;L++)pt+=y[L],Et+=G[L],D+=H[L];pt/=r,Et/=r,D/=r;let p=o(y,l),B=o(G,l),E_=o(H,l),w_=o(y,E),At=o(G,E),ct=o(H,E);for(let L=0;L<r;L++){let g=Math.hypot(p[L]-pt,B[L]-Et,E_[L]-D),x=Math.hypot(p[L]-w_[L],B[L]-At[L],E_[L]-ct[L]);Lt[L]=(g+1.5*x)*(.4+.6*k[L]*r_+.4*(1-r_))}let h_=a.take(),O_=a.take(),D_=a.take(),X=a.take(),k_=a.take(),rt=a.take(),Y_=a.take(),St=a.take(),Xt=a.take(),kt=a.take();for(let L=0;L<i;L++)for(let g=0;g<t;g++)kt[L*t+g]=Math.abs(T[Math.min(i-1,L+1)*t+g]-T[Math.max(0,L-1)*t+g]);et(kt,I,t,i,1);for(let L=0;L<i;L++)for(let g=0;g<t;g++){let x=L*t+g,N_=(L+.5)/i,b_=c[x],m_=k[x]*r_,J=K[x],__=M[x]+N[x],W=Y(175,200,b_)*(1-Y(250,275,b_))*Y(.08,.25,m_),j=(1-Y(45,65,b_)+Y(290,330,b_))*Y(.2,.45,m_)*Y(.3,.55,J),t_=(1-Y(.15,.35,m_))*Y(.45,.7,J)*f_,M_=(1-Y(.08,.2,J))*f_,I_=f_>.3?1-Y(o_,o_+.1,N_):1-Y(.4,.8,N_),tt=1-Y(.02,.06,__),nt=1-Y(.03,.09,__);O_[x]=Math.max(W*tt,.7*M_*(1-Y(.008,.025,__)),j*nt*.9)*I_,D_[x]=Math.max(O_[x],t_*tt*I_),h_[x]=L===0?O_[x]:0,X[x]=Y(150,172,b_)*(1-Y(232,250,b_))*Y(.25,.45,m_),Y_[x]=Y(1.3,2.2,(P[x]+.004)/(C[x]+.004))*Y(.35,.55,d[x])*(1-Y(.1,.18,k[x]*r_))*Y(.025,.07,__)*Y(.025,.045,kt[x]);let F_=1-Y(.18,.4,m_),it=Y(.55,.8,J)*Y(.05,.12,__);k_[x]=Math.max(X[x],.85*F_,.8*it)}De(h_,O_,t,i,.995,1),De(h_,D_,t,i,.8,1);let Gt=0;for(let L=0;L<r;L++)Gt+=h_[L];let bt=Gt>.04*r&&f_>.3;if(bt)for(let L=0;L<i;L++)for(let g=0;g<t;g++)X[L*t+g]*=Y(o_,o_+.05,(L+.5)/i);if(bt){let L=a.take(),g=a.take(),x=a.take();for(let W=0;W<r;W++)L[W]=.299*p[W]+.587*B[W]+.114*E_[W];for(let W=0;W<i;W++)for(let j=0;j<t;j++)g[W*t+j]=d[Math.min(i-1,W+1)*t+j]-d[Math.max(0,W-1)*t+j];let N_=new Uint8Array(r);for(let W=1;W<i-1;W++)for(let j=0;j<t;j++){let t_=Math.abs(g[W*t+j]),M_=t_>.03;for(let I_=-3;I_<=3&&M_;I_++)I_&&W+I_>=0&&W+I_<i&&Math.abs(g[(W+I_)*t+j])>t_&&(M_=!1);N_[W*t+j]=M_?1:0}let b_=(W,j,t_,M_=!0)=>{let I_=p[j]+B[j]+E_[j]+.05,tt=p[t_]+B[t_]+E_[t_]+.05,nt=Math.abs(p[j]/I_-p[t_]/tt)+Math.abs(B[j]/I_-B[t_]/tt)+Math.abs(E_[j]/I_-E_[t_]/tt),F_=Math.min(Math.abs(c[j]-c[t_]),360-Math.abs(c[j]-c[t_])),it=Math.max(1-Y(.1,.25,nt),(1-Y(15,35,F_))*Y(.15,.3,Math.min(k[j],k[t_]))),Wt=Math.max(Y(2,3,(C[j]+.004)/(P[j]+.004))*Y(.015,.04,M[j]+N[j])*Y(.4,.55,M[j]/(M[j]+N[j]+1e-4)),1-Y(.12,.25,L[j]));return it*(M_?Wt:1)*(1-Y(.82*L[t_]+.02,1.02*L[t_]+.05,L[j]))},m_=0,J=0;for(let W=Math.max(3,Math.round(i*Math.max(.25,o_)));W<Math.round(.88*i);W++){let j=0;for(let M_=0;M_<t;M_++)(N_[(W-1)*t+M_]||N_[W*t+M_]||N_[(W+1)*t+M_])&&j++;if(j<.5*t)continue;let t_=0;for(let M_=W+1;M_<Math.min(i,2*W);M_++)for(let I_=0;I_<t;I_++)t_+=b_(W,M_*t+I_,(2*W-M_)*t+I_);t_>J&&(J=t_,m_=W)}let __=Y(.05,.1,J/r);if(__>0)for(let W=m_+1;W<Math.min(i,2*m_);W++)for(let j=0;j<t;j++){let t_=W*t+j;St[t_]=b_(m_,t_,(2*m_-W)*t+j)*__,Xt[t_]=b_(m_,t_,(2*m_-W)*t+j,!1)*__,x[t_]=St[t_]}et(x,I,t,i,1);for(let W=0;W<r;W++)St[W]=Math.max(St[W],x[W]),X[W]=Math.max(X[W],St[W])}let V_=o(X,E);for(let L=0;L<r;L++)X[L]*=Y(.15,.35,V_[L]);let st=o(X,l);for(let L=0;L<r;L++){X[L]*=1-.8*O_[L];let g=Math.min(Math.abs(c[L]-200),360-Math.abs(c[L]-200));rt[L]=Y(.28,.45,k[L]*r_)*Y(55,80,g)*(1-Y(.3,.6,Xt[L]))}let xt=o(rt,l);for(let L=0;L<r;L++)rt[L]=Math.max(rt[L]*(1-(1-Y(.15,.3,xt[L]))*Y(.55,.7,K[L])*Y(.5,.65,k[L])),1-A[L]),k_[L]=Math.min(Math.max(k_[L],.9*Xt[L]),Math.max(X[L],Y(.25,.6,st[L])))*(1-h_[L])*(1-rt[L]);De(X,k_,t,i,.97);let Ft=a.take(Y_),X_=Math.max(2,Math.round(.12*i));for(let L=0;L<t;L++){let g=0;for(let x=-X_;x<=X_;x++)g+=Y_[Math.max(0,Math.min(i-1,x))*t+L];for(let x=0;x<i;x++)Ft[x*t+L]=g/(2*X_+1),g+=Y_[Math.min(i-1,x+X_+1)*t+L]-Y_[Math.max(0,x-X_)*t+L]}et(Ft,I,t,i,1);for(let L=0;L<r;L++)Y_[L]=Y(.2,.45,Ft[L])*Y(.2,.5,Y_[L]+.5*Ft[L])*(1-h_[L]);Ue(h_,T,t,i,Math.max(2,Math.round(.04*$)),.002,a),Ue(X,T,t,i,Math.max(2,Math.round(.04*$)),.002,a),Ue(Y_,T,t,i,Math.max(2,Math.round(.03*$)),.002,a),et(rt,I,t,i,1);for(let L=0;L<r;L++)h_[L]=Y(.3,.7,h_[L])*A[L],Y_[L]=Y(.3,.7,Y_[L])*A[L]*(1-h_[L]),X[L]=Y(.3,.7,X[L])*(1-h_[L])*(1-Y_[L])*(1-Y(.15,.4,rt[L]));pe(h_,I,t,i,2),pe(X,I,t,i,2),pe(Y_,I,t,i,1),et(h_,I,t,i,1),et(X,I,t,i,1),et(Y_,I,t,i,1);let vt=1/Math.max(.02,Dt(Lt,.97)),Bt=1/Math.max(.01,Dt(U,.9)),Kt=Dt(v,.97),Jt=Dt(v,.1),be=Y(.06,.25,Kt-Jt),qt=a.take();for(let L=0;L<i;L++)for(let g=0;g<t;g++){let x=L*t+g,N_=(g+.5)/t,b_=(L+.5)/i,m_=Math.max(h_[x],X[x]),J=M[x]+N[x]+w[x],__=.6*Pt(((M[x]+.6*N[x])/(J+.004)-.25)/.55)+.4*Pt((M[x]+N[x])/O),W=Y(.04,.35,J/O)*(1-m_),j=.55*Pt((v[x]-Jt)/Math.max(.05,Kt-Jt))+.25*(1-Pt(U[x]*Bt))+.2*Pt(2*(H[x]-y[x])+.3)*r_,t_=be*Y(.12,.35,m[x])*(.4+.6*f_),M_=f_*(b_<o_?.45:.45+.55*Y(0,1,(b_-o_)/Math.max(.15,1-o_)))+(1-f_)*(.5+.4*(b_-.5)),I_=M[x]/(M[x]+N[x]+1e-4),tt=Y(.2,.7,(M[x]+N[x])/O)*(.35+.65*f_)*(1-m_),nt=1-Pt(1.5*Math.hypot(1.2*(N_-.5),b_-.52)),F_=Pt(Lt[x]*vt)*(.55+.45*nt),it=.3*W,Wt=.25*t_,j_=.12+.45*f_,T_=.12*tt,b=.35*(1-.4*f_)*(1-m_);qt[x]=(it*__+Wt*(1-j)+j_*M_+T_*Pt(1.6-1.6*I_)+b*F_+.04)/(it+Wt+j_+T_+b+.08)*(1-.85*h_[x])*(1-.45*X[x]*(1-f_))}let Ae=Ca(_,t,i);if(Ae.key!=="none")for(let L=0;L<r;L++)qt[L]=.7*Ae.subject[L]+.3*qt[L];return et(qt,I,t,i,Math.max(1,Math.round(.03*$))),(function(L,g,x,N_,b_,m_,J,__,W){let j=b_*m_,t_=W.take(),M_=S=>(te(S,t_,b_,m_,J),S),I_=(S,s_)=>{let n_=W.take();for(let A_=0;A_<j;A_++)n_[A_]=S[A_]*s_[A_];return M_(n_)},tt=M_(W.take(g)),nt=M_(W.take(x)),F_=M_(W.take(N_)),it=M_(W.take(L)),Wt=I_(g,g),j_=I_(g,x),T_=I_(g,N_),b=I_(x,x),y_=I_(x,N_),R_=I_(N_,N_),F=I_(g,L),ot=I_(x,L),yt=I_(N_,L),Q=W.take(),q=W.take(),R=W.take(),p_=W.take();for(let S=0;S<j;S++){let s_=F[S]-tt[S]*it[S],n_=ot[S]-nt[S]*it[S],A_=yt[S]-F_[S]*it[S],g_=Wt[S]-tt[S]*tt[S]+__,W_=j_[S]-tt[S]*nt[S],c_=T_[S]-tt[S]*F_[S],ht=b[S]-nt[S]*nt[S]+__,Q_=y_[S]-nt[S]*F_[S],G_=R_[S]-F_[S]*F_[S]+__,d_=ht*G_-Q_*Q_,H_=c_*Q_-W_*G_,U_=W_*Q_-c_*ht,C_=g_*G_-c_*c_,K_=W_*c_-g_*Q_,ft=g_*ht-W_*W_,B_=g_*d_+W_*H_+c_*U_,lt=Math.abs(B_)>1e-12?1/B_:0;Q[S]=(d_*s_+H_*n_+U_*A_)*lt,q[S]=(H_*s_+C_*n_+K_*A_)*lt,R[S]=(U_*s_+K_*n_+ft*A_)*lt,p_[S]=it[S]-Q[S]*tt[S]-q[S]*nt[S]-R[S]*F_[S]}M_(Q),M_(q),M_(R),M_(p_);for(let S=0;S<j;S++)L[S]=Q[S]*g[S]+q[S]*x[S]+R[S]*N_[S]+p_[S]})(qt,y,G,H,t,i,Math.max(2,Math.round(.07*$)),.004,a),{depth:qt,water:X,sky:h_,falls:Y_}}function ge(_,e,t,i,a,r,$){if(e===r&&t===$)return _[a*r+i];let s=Math.max(0,Math.min(e-1,(i+.5)*e/r-.5)),n=Math.max(0,Math.min(t-1,(a+.5)*t/$-.5)),h=Math.min(e-2,Math.floor(s)),T=Math.min(t-2,Math.floor(n)),A=s-h,I=n-T;if(h<0||T<0)return _[Math.round(n)*e+Math.round(s)];let o=T*e+h,l=o+e;return(_[o]*(1-A)+_[o+1]*A)*(1-I)+(_[l]*(1-A)+_[l+1]*A)*I}var Ta="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",La="bMQYjHDKpjf6EUzN7AC93uOzgXvsNVfHx1l2cu1LpMPvBbbZ10jmCzthLIYkurDmc8GPNX7LCRq/H385DsSvLrkoUnx2Z+Nz5juXJuhKNfT/4jtn78fEmVBCZV8roMCjsH5FUEvRMz5WTMorXOhyw3p4GxnM5TBATt+PDWXajMwr5VUoIuyfd/pLSo8tytjQWAna1yhVUwyQNcWKnlz2aR5JFhhm/2pgEGZO3sAQ0PeODCk7GdxSQU16JowUVw2bfgKAmX+QYdIRkF9yPsIxcdUF/vY5Qxtvh6puMj63SCHKefl9+LYJPb6ZFfgNIWQe+xtjbDJ0ou/ibPhLwYIPfOtDPK1qKiT2znkHQ8pKXz/qquSbb9LZ+oqCdMjOE0OmXRzcBtcW0qrmdeAq1gsK6aCey7ejIX7VadGCyKeEtJ1eLyrGCYu+KZiW1faaq03HMEB2Sw5uF4RAl6Ec41QZ+DBXnBYGdzv5IK9rcKvaIijAOH6R00iPXDF5Rv08tp9gHEqxiLQOF2SlxjMYZbl+RQjhL/szmlz6Nq4SUfluATaV8JRVg23fnsVpsrBaUUmqfSzFklwgf02Su/LcqeX6k+U8wy8eDuonh9OUEx6dVixzFFZGuwCIshlb5KMHaAnD6+M84Vuz9Ann5DgvvOEq2NYE8STkB6WTgdrfI9/wO4o7WbxnIca3EN/mNkx+8+cDE/7sXYMraJAtV/8Wdg0AGr2zJng/R546W+tcffmNMs4Bdwn9KNTf7tbtwsAjhYSyxmazT9fbK8aHDTU6+nKUdlojG3wbiu+AEjZavviMcO4EEdk/7KTHvxdBkjSMJLvCPXrvHIpE+TsViCPqDDjXORobbVuIMdz5BH84RY1WB+p8QS9whP2XN/HoV+/QrpEojjI1pbBJkP2oO+lkrVQkyM5vOKaj3VQEnf1TR9DSy/Kat8N5e71bLtp1Go6OY6jp4cUm18jRRxKXzb58Yjs7/ZTK5MF8mbczqkJYbIvLiVYbwQEJWOxaeIqXj+Qpd72tWm+XvX1NWwspe664GhXKjPAygHpoJ8tidWLv87qlVbgB9ZZZrZA3XXzUg31pqTAifmKzcACi4sciG0mowRKsfTANySXy8CTljZ3zVsGR+9Kb5bkLJNnkBv4qzWKRuPN6ngeYGQRl9MD7KFzMa24ouqSi++0DVNGV60YQkvIN3boARdGp3Cir9IQaDbV0Muwc/Nmuz8tKVxqMgMTGEu3qW8rCiROitOFAL9yLftsFPCdYTSsvam8ZRhXBFjZp6pCVQ45kL8acmpwkVHpINaEMnGLGYsDYllxGhTA7yXPUaIB8xUmIUiI7upaboB7odVTCGzXlPMFd8RNWyv9qbOlNQX9BJtbL3Wls90Q+Cg6/mwxkA62pM0y+f9tH9lokdLyztXiHrh0RhUOldX/rh8xHdN7Dt2eX4QOsrnUK4ieJtz+rMccU6ApaNFfaxhIej/2Js56jfAxIi8ZQBZrWMN1nt3FundztB3WHb5rXixXEIn4WhEXToeEAlYJAOci5UGImY3AmT6E67wHu03A9Rq3rVYFOkORWIMbS8gLUo1FplIT5gJziC4YI/6Fo3oO0q4COanLSpVTqJToJ5pSPh3C0d4V36lR4gGvhHn14NIwEbdRprOHQ+5Qhby2vwiC11A/jldxe3yedXGuAm2ZfsqIZqGOJya9pptzIDygIXI7kJ/24E4swQ6kev8TOi3Y1+JR7hMzfD1+z12dqGWvfX9+4xONEjnsSK27bnETy/7GMlW6gNU0neyt47HYaTBrIgFM46UPYpCLOktP15oKn8kcp1xX0gKApZTS5k81XuNRnx6ZXib8VK917drA1snzpGtmZ44W0kaP+sXWIlG1DKEo2Hc37ZsDNyqPzdiAnqEeeypCHZnkbVAKvAomtHg8GZ2GFWEcbG/+vwTCqfGUgjxC+mT7cLxm9wNJa+tOBb0BRqoNwnmU7bBqIJG5UWDL4cRutOPIQv1bYADM39bQNcEj2TWq+et8/WlkE4gZY0vPOVvtR9mFTxBo30Shl4AQCoCu91vjcr8TEaU3iqQzxOXwpScHW0WUR4vfWrDFDjo5/ev/VGGybCZ67P5nLhD9KpRBi7reh2YnW6Vx5gUEIuL65BE0NO6Iho+EitfJOi+75KfnTdASZ5hPFccWcLfxteQDqMR7EBoyniJJcYAGS94ZvsChbcBs9DdQlaL2iUZwuISTQ1of/u4jgYwzDEDSa1MZkj0UVFYRzKlXjpH4pWuL5gmY2ub25gA+mOyUlvQC8gx3jGureg9ET/KtbCrkM99TcwFXbfxN89CRbvdnSf3KO42B1/zNekY7xvGHAovMWl1Ypp6L7R3Gg+bLovZeAJCQPxXpv+aicuvcyHjRTzSmW/XGnlXUpLqaNyVmS5qYvRuy1M2X/0wKBl4Rk3ZY/IbqYlxHT2PoxFlkN51AV1wRGo0VhxxZWpsJ7WXhG+Fbl4CEl8Dct4rr3ezUCqm4FmH6zDiLQYfzJCF8qkgtBCcbprLRy5rE+zvqcBdeWHPq2/RbsuYm+8vV5v4b3pnOWzsdCQy+/bjTguscQWQNvc4kszaIridF03TeFyIPIAdzOQztUisBxWslJ1jAPaFGTVTgysl2fgDOTqHTi0jMtVg3eJPfDvJXvhe8FTJ3EOAj9LBF6iUDoPWfQBO7WGNg17+AOwxLwrkCX7fKmydrH+ZD8ZC5dQRvyS2C75wk5r1W4flKrwoPny6IlOQ7QiGyF/3N4cHS3GU4aZ/JRfU7PiyxEO972AUpBP6JelmbUu505W266xgUY4Iy5jvMx0yTTteXJ56hX0mYVmL3Fg7HBSeuKLmqVco9WlptuVBLl19HZpA9GY0nF+8bzvKncQ1K1pWCK5sxCoojJ/JvHEhZEo8DtaOkQ1Pcr5Hw0Ef+NVDC2epp/ONcVrBHdXtsma9neJmk1EsS7I0e+PlFCU9nr2dfr8Lj5FQMwZxIT/WcsiN6tSYCm3BGITRgqC3V23Kdau8XsipKIWyArPcnA2wLRRL+GsjUdM/HLWprQfuKysyQr47lTBh+pLVmg59Rr/4Dv3ldcuHm78Yqixc/nbHv3N9XqBsTI36r20+gjqJB7Phs4ark0eHsxMO1Rrt8TFBkxID1mQQ86sYzlc6UchftY0Ld2JvyEn//sjLNt4PYFm8yJJqYz0JhNV9wOCJd9K4xwVMN0ZL2sCGWoLijDBF5PH9la0Cuee5WfD3RZx/YH1UGewvNSzZWM7GkTJhZPw/Sh92bunRFPfsLW8HHe5iB0VmlKEv6neoDJzGS6Bp0chzFq9uSptLFS3vPGi71VlwrTg59LH1h1Q7df6DtWRRe8qK7JcFO3It88nJ6GI+jw8xnpVQ+kH+n2D+a4P2pcf1LuqfBry2T03AYiqDwSPBauqt4eOYYnRfu7aDle9fcxO2rua6kXMedbpUZl9jFnXfQmA8zkMqrAwH1iGvoNZcxpMKT8EPoYxJiDNPcfvMS1Lzb/AMhiRF3dfkyP/aALz16eVVhvNKtklRQtDngZmK/BH2gPxor+igG+5lLYsLHtUq6bAK1Sv/80SDHprsN+wZ7Rb4ma/MYUEgkCUzKw97DE1sje/TZB3LAJUQpqDM4hgOyo57pZvEXoMas0Tdl8YBG9uZ4TY7/fGA5AbqzuU0MM1FSVCM89Ko0toFWgguwM26oVgcKWWiC/hczmbb3Of8Jwt9T3eq3DOn8UcazziZWksddTHVQqrjeN+C0OYrseHiWZPNFGck9dCoiSIE2DeaPQlCD9dtJsijqwKx6uABuRdjpdZ4mAU/c7AxPu7eDRMDYmQ/7dmvsT5RLkmQUbE2pf4YDjwlIopStyAvPrvVICOa5mlvzPWPJUlAQKK3jF/8m3t63JKqmF0lWh7SM9pF+MzAS9r401WUw8SHnXZDj78PFz4xN7v6+qqL1/asmEeUz0ugEEd3OMYSwmAs+6i/YLQTkJafSkhHXQ6TmieT9JoSaMB5MS7jwXFV4OyHdJRtGEawjiUHwtPwqZb+vzFUZjKQhd8fPSCpfI+WFbyUP8KTWFzEjKHySQhIE3uDTD/EFwj32jTn+SG6fFq3NxxR7mK502oL95EB2GLLUS1EDrSU2Ws6ekotZegrT7nbA/6vwINQ8yDUfvH031ByjsRH39xFBQoDZ84dl7NNcgq533iEtqb1DOrw5eY+NhzYIdq1QFXVKGoUxvjI4bTVagGHeSsEBV4zN2lMcnrRHFZ6uhglJ2VS4wP3Cn9cuCJpZMp2gY1YXWrl6LaPm6VO8ufZq9VfdQL0wfH5ssVz0oIHUABc/xQv3XerKCnV8NihZq43gftg7vaZBnRXKhux6cnC2yRPWLfzIVy0QHw1/gkyNC7qxTj1Gfvqk3Mlcq5azqUjEeKJnyRczCOGu2JQ0GMXEZkK6o07T1hQ9ODlju6HfXpkXgm0MfyCV8v0FtUsoQAcM70IFMf5rz11k9dIClW7JJjav+a5qb68X2F/esRmqrX+AbcN/DUP2/sJSJDejEO8tG+7cCBKiFF969dZlqUM/ttSP4FyqhbTQuukZHObxDLK0iGXjb7nBMdh2rQV9iwVbRmGVWL36kX5Gl+HqROkzT/hE73kREASjVop2xDH5gJM1Zo6KthhY9H/n7w477dk2QV1lBuf9SXhQ2sWAhw2cTIkXwii71AI3SKHm4+OEtc07FuiZrS+rElHLMtNfJIs3+RO/kvFnZPPylSgvWgkZSosMLimVyvY9sKLVXtsa/mMTsuFQs0UBY9zfnWRLHFRoRNoHl1QLspYgg2aZtOu1Imc4UvtMbn6emwqSrgCr5VkPxfoDz09Oh/PaCCukZXeqvDLi6H8dvEXiwaEH754BjTUuEEH0hfjOfbrzhifMT8nfcFx7IlybouUPE0zkmZFvn4tfKTpa85SFcKg9xqNDxfVTAEyZwz/VJG84LBq1dmCH6pJ9EhuGkuoTYyc7YNi1Bc1xuWr5G1Jp+83NAnK2cc99DmzZUHDsZ4GEkQoxdCt2UZ0Nmx9TmIv6XDIsa+ER1BgjfyODclit5STjUWV7MNDsP+fhJPj8OkVa7tlL+Zg3GwCMkWCn3c34DGOomVKHN7zP0rSLaTuAafC0XUhjCPTJg48Mn8llLUJpy+UYoknJ1qBhoDpq6eBmeU2giJicY6ytMPd/IWj0VdUweHzoTbgyxJ3oiCbrMLX6IRMik//S0BIbw5cyuJ6i9QceVvjiInvCDbK+glOuOXmG2vkDZyYrUSWdxxZCwhqJBebsuUXvu/lWa0F9HMQ3gxYPt2MpwGDYCnwIIg4MoCd6WQG1rBwjzXC2LcPvpXZD6oqx7F1fLrqlhRSC5YxqS+jAZ40KeYg0ehgwnI6P/7lpXb6/HW1gLBepQYTPR7Z0ZNYAz29PgdRHkRejlXkGybCCPkUVUzoLgd02EqP8mVrnNhSZNu3O16rG7Ss98h504d5J9XF6qz3Kj+Ks+2CM6w5bcSSrc9oNdULE5dSzehxLTRolUHY0d93KD20sGVCa1mk6KiBE8oZ5tsRAHwKoH6sra/ANTiQ8cwAACR+bEtdJx3wGB/uU3gexinPNuIFUO8sucPVkDELU+h2cJFiUTl3Hs1hewECuQ6hpP4NZJER2msg6BOFuVT+mffwD2ywGYt+SLZdxlMGhOYq2BQIgbTZIGdPujDhapTxlc45FgyNfeTLsQltJkqaBUdm3MsomUAlbk3RplalvNOooX8jgW35YKozPAjSXplgK7SKtIkdWeA+d+Yci4FLZz79MvlPfN+YJdp78QTvzgJjdD+hK+0bYW32QwoO5nIzsOMPjNPD9XBDdpOL0TZm5CRwFEZKz4Q5i2MFHC1G7hA2yeI2QfuTEa6Mv9I4zQAwfh/0HfOt8Ew7ohKp4JPyxMp5S84uX8PL1lEOdulfCs7CpzEpuanOBNjqyhG1gTXr/yc/06ppYe15vwVu7/HJttkS/FgpIw5zq8+dYMRsegj6Xu5ybXkfMCU1cL9PRD3NaYwGnh1tgETFG5zrrd6CAYd8JFvrCan8iOW/s8OwvUWvRIkWNsb76EKYUkr72AOOwJC6VoHXhsKdk2D5n1f+LjWGyROdviV4e1CQxNnqJ+toM+pmCNz9+1njCkg6mjr6NJUyCybmLCmD+laigQlZWt/U1Kaor074K6yr/oHScj4Xgwy39QVnv2fd9tbQBmiKStmm8Ktr3/SF+2Z5w9RN7BpOCScGoPFk0QN3bf5QEV/LTr28haXARJtV4MLNWdF+8bh74nyZWqt/CLSALnHHolNBg+FJQWVReuBWSBo40sLEBkaBHvrJDwQjniM14+pi0MJWaxPeEYfPriNM3cGJcm1uKK9ThZSO8IkcuySmhjx8c5Fas3J5e0GLaSxb2KdFvTI8Q3pxGc55h+27vA8oyWTauJkr30wdmr49ahieUtsf76nzSq3QinzKHMumYhFXdO6mjYyToEVGy8BPjyUuulitYOPm38qOJfXiDGqjLeW6oKOD82ysmB7iPkowSzBun+YZj89FcvOro9X4eCQJaTCf7XKccMGjOCt1Jb7aFrk6NjwWe4LbZR61TekI+yRBsDMiAGYR9aIa52doqs+INlFKzwt0AFaWyA3IfM9N0rHU6iiaR6Z1ARvgilIB/Yfq5Oz+L2AXwDUvIUzjD/kB3mexp9Urym91YXgn2OQbvodKW91kEQ/dqdAEdy2HKVhFxqU43PuGOEbFmRRaJKZI2+n5S/khe3MymYF3VLOvl5a0vbDgqz1aVIL13tX1tmO5GmT4sigR3ajt/9NLrYVaJzvlOxmPA0ivqWD4V6noAg9YIAjWQDmOVtxKOIpTXnCU73nue/GwjrwaDP0xtThCBzds62JV+3u0R27gjTxVBGTX4KeZJX+wg0p3ddDalnx0Z3ms+BPZXcEmt7fi5Xn00pEr/GYD4ZRgLh70xQfp0YS4tA3naey9Ijhn6JGZzdljZ9IySGrN4kTo/1X7M58MxWPHrxW5EF1cZisIKSc2/ptQMhXdmJP9EKyjTN9RMmhp6fCvbiH40/m/SXZuA5RUgtatrrI3d11Hs2bxHqNbY8lSLFf4CB8htaR8bvsbTj4fOqud96ChdEI/gVo/EWk4VcGi2lcXogPpgsDB5ZWYpeHmhryB6StEa+5LIgsB0kVeJl2RqUwhec7OLDyg9nu1Lp5NSnjdwwESVlkR34pD/SEn6QprUWNGkuFH+cK/gaDfcS1ziqXPyyO7vB4HR/1OavvIi0MA5Ew+JEm50HNnkkSd2hBlUIHxkANroGZyAue2uSRjiTMpVFCTqydGGqV7myy4CA8dN1nt+RQMB9UNvSb2PoyGZh5Ydn2IXNmnxs7uphL6HGoc6YjkYyGseLrPKM6PTbBfkqWJ7USEbnv7E18iaQrgeK9hxyW3hW7yQil//CYYD08pkpxfQn3xiY81FIenXLqAbaIOgS0KsNg8IY2gizDQr/IqoIA4unPaHhX3SNgzwzUaMUB/8Bn4Np9vDVmdei/ctPFmfRroAA4meRuBOpJInUQdDA2ZGatx3pE9MIxPoaak22IpYuodMZayr9K023Qg4/uMWnLdbN8ANynQVZ8ae9Oj0aTziA50dHrF0gAW+ibh2es1Sf0EioVqtFMVxrPfaX2qMJ+VYlKPj4Vd0BhR5IvPcwoyMgU5beqFgo5xHwSRtCf7/5DXvcQL53ghwLFvi1BS7ToWFWyDYPtwG4zRSuvD/bbGMBzVDF8zkwOgsAF7lzeDJyZ7Ew4lcI2TXSHRhko5UBlrzXRCqnGK+sDkWxKuTh/Of2xAIf0fWNO/eMzyCEOekGUD13lEAfUenxaGyiSIeP2kQAiXAe5BceLPh0CWkzGbsUnHR0JrWSel5fXMQBzL/eq7w6P7lFAkqq8XzHCxvmHbhA6wwjNgm1bAxLjBryB43YlQQ09/BTu6l09kWzpN6NclJHXUqg7NOVJD/+lDHaveVP+erKRilV9eqpZo4RVj6xfYZAwB3hEznYwPIJh4BLVEfyJS9+SjjGKkQ9Xx6FOZbJCCXHfB2nRK7pHO0uPJY4FNcZofhw2uFsbWLAx3FetZz7+uHrx4c+2VWBs/NZb8mhJ4aK1CEbWW2FILPiuWLJFZ+0h/rbNHTP9Uaq3UmxOS5+p0zBYtuuch21kieGsk1+pG9VI5sMBBlod6UxnI8wscykJZYNNOTwst4yhtSxNRhB",Ce=new Uint16Array(4096);for(let _=0;_<Ce.length;_++)Ce[_]=Ta.indexOf(La[2*_])<<6|Ta.indexOf(La[2*_+1]);var Ea=(_,e)=>{let t=43758.5453*Math.sin(127.1*_+311.7*e);return t-Math.floor(t)},pr=new Map([2,4,8,16].map(_=>[_,Float64Array.from({length:_*_},(e,t)=>(function(i,a,r){let $=0;for(let s=1;s<r;s*=2){let n=(Math.floor(i/s)%2+2)%2;$=4*$+[[0,2],[3,1]][(Math.floor(a/s)%2+2)%2][n]}return($+.5)/(r*r)-.5})(t%_,Math.floor(t/_),_))])),gr={"floyd-steinberg":[[1,0,7/16],[-1,1,3/16],[0,1,5/16],[1,1,1/16]],atkinson:[[1,0,.125],[2,0,.125],[-1,1,.125],[0,1,.125],[1,1,.125],[0,2,.125]],stucki:[[1,0,8/42],[2,0,4/42],[-2,1,2/42],[-1,1,4/42],[0,1,8/42],[1,1,4/42],[2,1,2/42],[-2,2,1/42],[-1,2,2/42],[0,2,4/42],[1,2,2/42],[2,2,1/42]],sierra:[[1,0,5/32],[2,0,3/32],[-2,1,2/32],[-1,1,4/32],[0,1,5/32],[1,1,4/32],[2,1,2/32],[-1,2,2/32],[0,2,3/32],[1,2,2/32]],"sierra-lite":[[1,0,.5],[-1,1,.25],[0,1,.25]],burkes:[[1,0,.25],[2,0,4/32],[-2,1,2/32],[-1,1,4/32],[0,1,.25],[1,1,4/32],[2,1,2/32]],jarvis:[[1,0,7/48],[2,0,5/48],[-2,1,3/48],[-1,1,5/48],[0,1,7/48],[1,1,5/48],[2,1,3/48],[-2,2,1/48],[-1,2,3/48],[0,2,5/48],[1,2,3/48],[2,2,1/48]]},Aa=_=>[parseInt(_.slice(1,3),16),parseInt(_.slice(3,5),16),parseInt(_.slice(5,7),16)];function ee(_,e,t){let i=Math.min(_*Math.max(1,t),(1-_)*Math.max(1,t),e*Math.max(1,1/t),(1-e)*Math.max(1,1/t)),a=Math.max(0,Math.min(1,(i-.035)/.105));return a*a*a*(a*(6*a-15)+10)}var xr=class{constructor(_,e){this.edgeSafe=!1,this.rings=new Float64Array(40),this.slot=0,this.clock=0,this.lastRing=-1,this.previous=null,this.alive=!1,this.width=_,this.height=e,this.pixels=new Uint8Array(_*e*4),this.values=new Float32Array(_*e),this.clear()}get active(){return this.alive}clear(){this.rings.fill(0),this.values.fill(0),this.pixels.fill(0);for(let _=0;_<this.pixels.length;_+=4)this.pixels[_]=128;this.previous=null,this.alive=!1,this.slot=0,this.lastRing=-1,this.clock=0}leave(){this.previous=null}move(_,e,t,i){if(!Number.isFinite(_+e+t))return;_=Math.max(0,Math.min(1,_)),e=Math.max(0,Math.min(1,e));let a=Number.isFinite(i)?i/1e3:this.clock,r=this.previous;if(this.previous={x:_,y:e,time:a},!r)return;let $=this.width/this.height,s=Math.hypot((_-r.x)*Math.max(1,$),(e-r.y)*Math.max(1,1/$));if(s<1e-4||this.clock-this.lastRing<1/24)return;let n=s/Math.max(1/240,Math.min(.1,a-r.time||1/60)),h=5*this.slot;this.slot=(this.slot+1)%8,this.rings[h]=_,this.rings[h+1]=e,this.rings[h+2]=0,this.rings[h+3]=Math.min(.9,.26+.2*n),this.rings[h+4]=.035+.13*Math.max(.1,Math.min(1,t)),this.alive=!0,this.lastRing=this.clock}step(_){if(!Number.isFinite(_)||_<=0)return;let e=Math.min(.05,_);if(this.clock+=e,!this.alive)return;this.values.fill(0),this.alive=!1;let t=this.width/this.height,i=Math.max(1,t),a=Math.max(1,1/t);for(let r=0;r<this.rings.length;r+=5){if(!this.rings[r+3])continue;let $=this.rings[r+2]+=e;if($>2.8){this.rings[r+3]=0;continue}this.alive=!0;let s=this.rings[r+4],n=.17*$,h=this.rings[r+3]*(1-Math.exp(20*-$))*Math.exp(2.5*-$),T=n+1.8*s,A=this.rings[r],I=this.rings[r+1],o=Math.max(0,Math.floor((A-T/i)*(this.width-1))),l=Math.min(this.width-1,Math.ceil((A+T/i)*(this.width-1))),E=Math.max(0,Math.floor((I-T/a)*(this.height-1))),f=Math.min(this.height-1,Math.ceil((I+T/a)*(this.height-1)));for(let d=E;d<=f;d++)for(let m=o;m<=l;m++){let u=(Math.hypot((m/(this.width-1)-A)*i,(d/(this.height-1)-I)*a)-n)/s;Math.abs(u)>1.8||(this.values[d*this.width+m]+=h*Math.cos(u*Math.PI*2)*Math.exp(-u*u*2.5))}}for(let r=0;r<this.height;r++)for(let $=0;$<this.width;$++){let s=r*this.width+$,n=this.values[s]=Math.max(-1,Math.min(1,this.values[s]))*(this.edgeSafe?ee($/(this.width-1),r/(this.height-1),t):1),h=Math.round(32767*n+32768);this.pixels[4*s]=h>>>8,this.pixels[4*s+1]=255&h}}sample(_,e,t){let i=Math.max(0,Math.min(this.width-1.001,_*(this.width-1))),a=Math.max(0,Math.min(this.height-1.001,e*(this.height-1))),r=Math.floor(i),$=Math.floor(a),s=i-r,n=a-$,h=$*this.width+r,T=h+this.width;t[0]=t[1]=0,t[2]=3*((this.values[h]*(1-s)+this.values[h+1]*s)*(1-n)+(this.values[T]*(1-s)+this.values[T+1]*s)*n)}},oe=_=>["dissolve","silk","vortex","magnetic","scatter","etch","elastic","lens","smudge"].includes(_),ca=_=>_==="elastic"||_==="scatter",Ia={elastic:[150,4.2],scatter:[90,3.6]},Nr=class{constructor(_,e){this.edgeSafe=!1,this.previous=null,this.peak=0,this.scatterDirections=null,this.springX=null,this.springY=null,this.mode="dissolve",this.width=_,this.height=e;let t=_*e;this.pixels=new Uint8Array(4*t),this.ink=new Float32Array(t),this.targetX=new Float32Array(t),this.targetY=new Float32Array(t),this.offsetX=new Float32Array(t),this.offsetY=new Float32Array(t),this.edge=new Float32Array(t);for(let i=0;i<e;i++)for(let a=0;a<_;a++)this.edge[i*_+a]=ee(a/(_-1),i/(e-1),_/e);this.clear()}get active(){return this.peak>2e-4}setMode(_){if(ca(_)&&!this.springX&&(this.springX=new Float32Array(this.ink.length),this.springY=new Float32Array(this.ink.length)),_==="scatter"&&!this.scatterDirections){let e=this.scatterDirections=new Float64Array(this.width*this.height*2),t=(i,a)=>{let r=43758.5453*Math.sin(127.1*i+311.7*a);return r-Math.floor(r)};for(let i=0;i<this.height;i++)for(let a=0;a<this.width;a++){let r=.09*a,$=.09*i,s=Math.floor(r),n=Math.floor($),h=r-s,T=$-n,A=h*h*(3-2*h),I=T*T*(3-2*T),o=((t(s,n)*(1-A)+t(s+1,n)*A)*(1-I)+(t(s,n+1)*(1-A)+t(s+1,n+1)*A)*I)*Math.PI*4,l=2*(i*this.width+a);e[l]=.7*Math.cos(o),e[l+1]=.7*Math.sin(o)}}_!==this.mode&&(this.mode=_,this.clear())}clear(){for(let _ of[this.ink,this.targetX,this.targetY,this.offsetX,this.offsetY,this.pixels])_.fill(0);if(this.previous=null,this.peak=0,this.springX?.fill(0),this.springY?.fill(0),this.mode!=="dissolve")for(let _=0;_<this.pixels.length;_+=4)this.pixels[_]=this.pixels[_+2]=128}leave(){this.previous=null}move(_,e,t){if(!Number.isFinite(_+e+t))return;_=Math.max(0,Math.min(1,_)),e=Math.max(0,Math.min(1,e));let i=this.previous;this.previous={x:_,y:e};let a=this.width,r=this.height,$=Math.max(1,a/r),s=Math.max(1,r/a),n=i?(_-i.x)*$:0,h=i?(e-i.y)*s:0,T=Math.hypot(n,h);if(!i&&this.mode!=="dissolve"&&this.mode!=="etch"&&this.mode!=="lens"||i&&T<1e-4)return;let A=.035+.11*Math.max(.1,Math.min(1,t)),I=Math.min(128,Math.max(1,Math.ceil(T/(.45*A)))),o=T?n/T:1,l=T?h/T:0,E=i||this.mode!=="lens"?Math.min(1,T/(A*I)*2.2):.32;for(let f=0;f<I;f++){let d=(f+.5)/I,m=i?i.x+(_-i.x)*d:_,u=i?i.y+(e-i.y)*d:e,M=Math.max(0,Math.floor((m-2.5*A/$)*(a-1))),N=Math.min(a-1,Math.ceil((m+2.5*A/$)*(a-1))),w=Math.max(0,Math.floor((u-2.5*A/s)*(r-1))),P=Math.min(r-1,Math.ceil((u+2.5*A/s)*(r-1)));for(let C=w;C<=P;C++)for(let O=M;O<=N;O++){let y=(O/(a-1)-m)*$/A,G=(C/(r-1)-u)*s/A,H=Math.exp(1.5*-(y*y+G*G)),c=C*a+O;if(this.mode==="dissolve"||this.mode==="etch")this.ink[c]=Math.max(this.ink[c],H);else if(this.mode==="elastic")this.springX[c]=Math.max(-24,Math.min(24,this.springX[c]+o*H*E*12)),this.springY[c]=Math.max(-24,Math.min(24,this.springY[c]+l*H*E*12));else if(this.mode==="scatter"){let k=this.scatterDirections;this.springX[c]=Math.max(-24,Math.min(24,this.springX[c]+(.6*y+k[2*c])*H*E*7)),this.springY[c]=Math.max(-24,Math.min(24,this.springY[c]+(.6*G+k[2*c+1])*H*E*7))}else if(this.mode==="lens")this.targetX[c]=Math.max(-.65,Math.min(.65,this.targetX[c]+y*H*E*1.6)),this.targetY[c]=Math.max(-.65,Math.min(.65,this.targetY[c]+G*H*E*1.6));else if(this.mode==="smudge")this.targetX[c]=Math.max(-1,Math.min(1,this.targetX[c]+o*H*E*1.3)),this.targetY[c]=Math.max(-1,Math.min(1,this.targetY[c]+l*H*E*1.3));else{let k=(-y*l+G*o)*H*2.8,K=this.mode==="magnetic"?-y*H*2.5:this.mode==="silk"?o*k:-G*H*2.5,P_=this.mode==="magnetic"?-G*H*2.5:this.mode==="silk"?l*k:y*H*2.5;this.targetX[c]=Math.max(-1,Math.min(1,this.targetX[c]+K*E)),this.targetY[c]=Math.max(-1,Math.min(1,this.targetY[c]+P_*E))}}}this.peak=1}step(_){if(!this.active||!Number.isFinite(_))return;let e=Math.max(0,Math.min(.05,_)),t=this.mode==="dissolve"?2.15:this.mode==="smudge"?2.4:3.2,i=this.mode==="lens"?16:22,a=Math.exp(-t*e),r=1-Math.exp(-i*e),$=0,[s,n]=this.mode==="scatter"?Ia.scatter:Ia.elastic,h=Math.sqrt(s-n*n),T=Math.exp(-n*e),A=Math.cos(h*e),I=Math.sin(h*e)/h;for(let o=0;o<this.ink.length;o++)if(this.mode==="etch")this.ink[o]*=a,$=Math.max($,this.ink[o]);else if(this.mode==="dissolve"){this.ink[o]*=a,$=Math.max($,this.ink[o]);let l=Math.round(65535*this.ink[o]);this.pixels[4*o]=l>>>8,this.pixels[4*o+1]=255&l}else{if(ca(this.mode)){let f=this.offsetX[o],d=this.offsetY[o],m=this.springX[o],u=this.springY[o];this.offsetX[o]=Math.max(-1,Math.min(1,T*(f*A+(m+n*f)*I))),this.offsetY[o]=Math.max(-1,Math.min(1,T*(d*A+(u+n*d)*I))),this.springX[o]=T*(m*A-(n*m+s*f)*I),this.springY[o]=T*(u*A-(n*u+s*d)*I),$=Math.max($,.05*Math.abs(this.springX[o]),.05*Math.abs(this.springY[o]))}else if(this.mode==="lens"||this.mode==="smudge"){let f=1-r,d=i/(i-t)*(a-f);this.offsetX[o]=this.offsetX[o]*f+this.targetX[o]*d,this.offsetY[o]=this.offsetY[o]*f+this.targetY[o]*d,this.targetX[o]*=a,this.targetY[o]*=a}else this.targetX[o]*=a,this.targetY[o]*=a,this.offsetX[o]+=(this.targetX[o]-this.offsetX[o])*r,this.offsetY[o]+=(this.targetY[o]-this.offsetY[o])*r;$=Math.max($,Math.abs(this.offsetX[o]),Math.abs(this.offsetY[o]),Math.abs(this.targetX[o]),Math.abs(this.targetY[o]));let l=Math.round(this.offsetX[o]*(this.edgeSafe?this.edge[o]:1)*32767+32768),E=Math.round(this.offsetY[o]*(this.edgeSafe?this.edge[o]:1)*32767+32768);this.pixels[4*o]=l>>>8,this.pixels[4*o+1]=255&l,this.pixels[4*o+2]=E>>>8,this.pixels[4*o+3]=255&E}if(this.mode==="etch")for(let o=0;o<this.height;o++)for(let l=0;l<this.width;l++){let E=o*this.width+l,f=3*(this.ink[o*this.width+Math.max(0,l-1)]-this.ink[o*this.width+Math.min(this.width-1,l+1)]+this.ink[Math.max(0,o-1)*this.width+l]-this.ink[Math.min(this.height-1,o+1)*this.width+l]);this.offsetX[E]=Math.max(-1,Math.min(1,f))*(this.edgeSafe?this.edge[E]:1);let d=Math.round(32767*this.offsetX[E]+32768);this.pixels[4*E]=d>>>8,this.pixels[4*E+1]=255&d}this.peak=$,this.active||this.clear()}sample(_,e,t){let i=Math.max(0,Math.min(this.width-1.001,_*(this.width-1))),a=Math.max(0,Math.min(this.height-1.001,e*(this.height-1))),r=Math.floor(i),$=Math.floor(a),s=i-r,n=a-$,h=$*this.width+r,T=h+this.width,A=I=>(I[h]*(1-s)+I[h+1]*s)*(1-n)+(I[T]*(1-s)+I[T+1]*s)*n;if(this.mode==="etch")return t[0]=t[1]=0,void(t[2]=3*A(this.offsetX));t[0]=A(this.offsetX)*(this.edgeSafe?ee(_,e,this.width/this.height):1)*.08,t[1]=A(this.offsetY)*(this.edgeSafe?ee(_,e,this.width/this.height):1)*.08,t[2]=this.mode==="dissolve"?6*-A(this.ink):0}},Cr=class{constructor(_,e){this.rings=[],this.previous=null,this.elapsed=1,this.echoPeak=0,this.width=_,this.height=e,this.pixels=new Uint8Array(_*e*4),this.echo=new Float32Array(_*e)}get active(){return this.rings.length>0||this.echoPeak>2e-4}clear(){this.rings=[],this.previous=null,this.elapsed=1,this.pixels.fill(0),this.echo.fill(0),this.echoPeak=0}leave(){this.previous=null}move(_,e,t){let i=Math.max(1,this.width/this.height),a=Math.max(1,this.height/this.width);this.previous&&(Math.hypot((_-this.previous.x)*i,(e-this.previous.y)*a)<.065||this.elapsed<.3)||this.rings.length!==4&&(this.previous={x:_,y:e},this.elapsed=0,this.rings.push({x:_,y:e,age:0,radius:t}))}ringSample(_,e){let t=Math.max(1,this.width/this.height),i=Math.max(1,this.height/this.width),a=0;for(let r of this.rings){let $=.015+r.age*(.15+.22*r.radius),s=.009+.014*r.radius,n=(Math.hypot((_-r.x)*t,(e-r.y)*i)-$)/s,h=Math.sin(Math.min(1,r.age/.07)*Math.PI/2)*Math.max(0,1-r.age/1.35)**2;a=Math.max(a,Math.exp(-n*n)*h)}return a}sample(_,e){let t=Math.max(0,Math.min(this.width-1,Math.round(_*(this.width-1)))),i=Math.max(0,Math.min(this.height-1,Math.round(e*(this.height-1))));return Math.max(this.ringSample(_,e),this.echo[i*this.width+t])}step(_){if(!Number.isFinite(_))return;let e=Math.max(0,Math.min(.05,_));this.elapsed+=e;for(let a of this.rings)a.age+=e;if(this.rings=this.rings.filter(a=>a.age<1.35),!this.active)return void this.pixels.fill(0);let t=Math.exp(-5.5*e),i=0;for(let a=0;a<this.height;a++)for(let r=0;r<this.width;r++){let $=a*this.width+r;this.echo[$]=Math.max(this.ringSample(r/(this.width-1),a/(this.height-1)),this.echo[$]*t),i=Math.max(i,this.echo[$]);let s=Math.round(65535*this.echo[$]),n=4*$;this.pixels[n]=s>>>8,this.pixels[n+1]=255&s}this.echoPeak=i,this.active||(this.echo.fill(0),this.pixels.fill(0))}},Sr=class{constructor(_,e,t){this.previous=null,this.peak=0,this.width=_,this.height=e,this.span=t??Math.min(_,e);let i=_*e;this.pixels=new Uint8Array(4*i),this.signal=new Float32Array(i),this.offsetX=new Float32Array(i),this.offsetY=new Float32Array(i),this.driftX=new Float32Array(i),this.driftY=new Float32Array(i),this.u=new Float32Array(i),this.v=new Float32Array(i),this.ink=new Float32Array(i),this.a=new Float32Array(i),this.b=new Float32Array(i),this.c=new Float32Array(i),this.pressure=new Float32Array(i),this.pressureNext=new Float32Array(i),this.divergence=new Float32Array(i),this.curl=new Float32Array(i)}get active(){return this.peak>2e-4}clear(){for(let _ of[this.u,this.v,this.ink,this.a,this.b,this.c,this.pressure,this.pressureNext,this.divergence,this.curl,this.signal,this.pixels,this.offsetX,this.offsetY,this.driftX,this.driftY])_.fill(0);this.previous=null,this.peak=0}leave(){this.previous=null}move(_,e,t,i=performance.now()){if(!Number.isFinite(_+e+t+i))return;_=Math.max(0,Math.min(1,_)),e=Math.max(0,Math.min(1,e)),t=Math.max(.1,Math.min(1,t));let a=this.previous;if(this.previous={x:_,y:e,time:i},!a)return;let r=(_-a.x)*(this.width-1),$=(e-a.y)*(this.height-1),s=Math.hypot(r,$);if(s<.001)return;let n=this.span,h=i>a.time?Math.max(1/240,(i-a.time)/1e3):1/60,T=Math.min(12,s/n/h),A=1-Math.exp(-T/2.2),I=n*(.022+.075*t)*(.65+.95*A),o=Math.min(128,Math.max(1,Math.ceil(s/(.4*I)))),l=s/I*(.32+.22*A)/o,E=r/s,f=$/s,d=-f,m=E,u=s*(2+18*A)/o;for(let M=0;M<o;M++){let N=(M+.5)/o,w=(a.x+(_-a.x)*N)*(this.width-1),P=(a.y+(e-a.y)*N)*(this.height-1),C=Math.max(1,Math.floor(w-3*I)),O=Math.min(this.width-2,Math.ceil(w+3*I)),y=Math.max(1,Math.floor(P-3*I)),G=Math.min(this.height-2,Math.ceil(P+3*I));for(let H=y;H<=G;H++)for(let c=C;c<=O;c++){let k=((c-w)*E+(H-P)*f)/I,K=((c-w)*d+(H-P)*m)/I,P_=Math.exp(-k*k*.65-K*K*1.7),r_=H*this.width+c;this.ink[r_]=1-(1-this.ink[r_])*Math.exp(-P_*l);let Z=1-K*K*.55,e_=k*K*.7;this.u[r_]=Math.max(-80,Math.min(80,this.u[r_]+(E*Z+d*e_)*P_*u)),this.v[r_]=Math.max(-80,Math.min(80,this.v[r_]+(f*Z+m*e_)*P_*u))}}this.peak=1}read(_,e,t){let i=0|(e=Math.max(.5,Math.min(this.width-1.5,e))),a=0|(t=Math.max(.5,Math.min(this.height-1.5,t))),r=e-i,$=t-a,s=a*this.width+i;return(_[s]*(1-r)+_[s+1]*r)*(1-$)+(_[s+this.width]*(1-r)+_[s+this.width+1]*r)*$}sample(_,e){return this.read(this.signal,_*(this.width-1),e*(this.height-1))}displacement(_,e,t){t[0]=this.read(this.offsetX,_*(this.width-1),e*(this.height-1)),t[1]=this.read(this.offsetY,_*(this.width-1),e*(this.height-1))}step(_){if(!this.active||!Number.isFinite(_))return;let e=Math.max(0,Math.min(.05,_)),t=this.width,i=this.height;for(;e>1e-7;){let a=Math.min(.016666666666666666,e);e-=a;let r=Math.exp(-1.9*a),$=Math.exp(-3.2*a);for(let n=1;n<i-1;n++)for(let h=1;h<t-1;h++){let T=n*t+h,A=Math.max(.5,Math.min(t-1.5,h-this.u[T]*a)),I=Math.max(.5,Math.min(i-1.5,n-this.v[T]*a)),o=0|A,l=0|I,E=A-o,f=I-l,d=l*t+o,m=(1-E)*(1-f),u=E*(1-f),M=(1-E)*f,N=E*f;this.a[T]=(this.u[d]*m+this.u[d+1]*u+this.u[d+t]*M+this.u[d+t+1]*N)*r,this.b[T]=(this.v[d]*m+this.v[d+1]*u+this.v[d+t]*M+this.v[d+t+1]*N)*r,this.c[T]=(this.ink[d]*m+this.ink[d+1]*u+this.ink[d+t]*M+this.ink[d+t+1]*N)*$}[this.u,this.a]=[this.a,this.u],[this.v,this.b]=[this.b,this.v],[this.ink,this.c]=[this.c,this.ink];for(let n=1;n<i-1;n++)for(let h=1;h<t-1;h++){let T=n*t+h;this.curl[T]=.5*(this.v[T+1]-this.v[T-1]-this.u[T+t]+this.u[T-t])}for(let n=1;n<i-1;n++)for(let h=1;h<t-1;h++){let T=n*t+h,A=Math.abs(this.curl[T+1])-Math.abs(this.curl[T-1]),I=Math.abs(this.curl[T+t])-Math.abs(this.curl[T-t]),o=Math.hypot(A,I)+1e-4,l=this.curl[T]*a*10,E=Math.hypot(this.u[T],this.v[T]);this.u[T]+=I/o*l,this.v[T]-=A/o*l;let f=Math.min(1,E/(Math.hypot(this.u[T],this.v[T])+1e-6));this.u[T]*=f,this.v[T]*=f,this.divergence[T]=-.5*(this.u[T+1]-this.u[T-1]+this.v[T+t]-this.v[T-t])}this.pressure.fill(0);for(let n=0;n<4;n++){for(let h=1;h<i-1;h++)for(let T=1;T<t-1;T++){let A=h*t+T;this.pressureNext[A]=.25*(this.divergence[A]+this.pressure[A-1]+this.pressure[A+1]+this.pressure[A-t]+this.pressure[A+t])}[this.pressure,this.pressureNext]=[this.pressureNext,this.pressure]}let s=0;for(let n=1;n<i-1;n++)for(let h=1;h<t-1;h++){let T=n*t+h;this.u[T]=Math.max(-80,Math.min(80,this.u[T]-.5*(this.pressure[T+1]-this.pressure[T-1]))),this.v[T]=Math.max(-80,Math.min(80,this.v[T]-.5*(this.pressure[T+t]-this.pressure[T-t]))),this.driftX[T]+=(3.6*this.u[T]-58*this.offsetX[T]-12*this.driftX[T])*a,this.driftY[T]+=(3.6*this.v[T]-58*this.offsetY[T]-12*this.driftY[T])*a,this.offsetX[T]=Math.max(-2,Math.min(2,this.offsetX[T]+this.driftX[T]*a)),this.offsetY[T]=Math.max(-2,Math.min(2,this.offsetY[T]+this.driftY[T]*a)),this.signal[T]=1-Math.exp(.06*-Math.hypot(this.u[T],this.v[T])-.16*this.ink[T]),s=Math.max(s,this.signal[T])}this.peak=s}if(this.active)for(let a=0;a<this.ink.length;a++){let r=Math.round(65535*Math.min(1,this.signal[a]));this.pixels[4*a]=r>>>8,this.pixels[4*a+1]=255&r,this.pixels[4*a+2]=Math.round(128+63.5*this.offsetX[a]),this.pixels[4*a+3]=Math.round(128+63.5*this.offsetY[a])}else this.clear()}},br=["loupe","repel","tilt","reveal","haze","bleed"],Yt=_=>br.includes(_),le=class{constructor(){this.value=0,this.velocity=0}step(_,e,t,i){let a=2*Math.sqrt(t)*i;for(let r=e;r>1e-6;r-=1/480){let $=Math.min(.0020833333333333333,r);this.velocity+=((_-this.value)*t-this.velocity*a)*$,this.value+=this.velocity*$}}resting(_){return Math.abs(this.value-_)<.0015&&Math.abs(this.velocity)<.01}set(_){this.value=_,this.velocity=0}},da=_=>_*_*(3-2*_),Le=(_,e)=>{let t=43758.5453*Math.sin(127.1*_+311.7*e);return t-Math.floor(t)};function xe(_,e){let t=Math.floor(_),i=Math.floor(e),a=da(_-t),r=da(e-i),$=Le(t,i),s=Le(t+1,i),n=Le(t,i+1);return($+(s-$)*a)*(1-r)+(n+(Le(t+1,i+1)-n)*a)*r}var vr=class{constructor(_,e){this.edgeSafe=!1,this.settle=1,this.focus=[.5,.5,0,.2],this.guide=null,this.mode="loupe",this.radius=.35,this.x=new le,this.y=new le,this.tx=new le,this.ty=new le,this.presence=new le,this.target=null,this.speed=0,this.clock=0,this.inkPeak=0,this.ink=null,this.next=null,this.fiber=null,this.sampled=[0,0,0],this.width=_,this.height=e,this.pixels=new Uint8Array(_*e*4),this.sx=Math.max(1,_/e),this.sy=Math.max(1,e/_),this.clear()}setMode(_){if(_!==this.mode&&(this.mode=_,this.clear(),_==="bleed"&&!this.ink)){let e=this.width*this.height;this.ink=new Float32Array(e),this.next=new Float32Array(e),this.fiber=new Float32Array(e);for(let t=0;t<this.height;t++)for(let i=0;i<this.width;i++)this.fiber[t*this.width+i]=.35+.5*xe(.09*i,.045*t)+.15*Le(i,t)}}setRadius(_){this.radius=Math.max(.1,Math.min(1,_))}get reach(){return(.05+.25*this.radius)*(this.mode==="loupe"?1-.14*this.speed:1)}get engaged(){return this.presence.value>.002||this.inkPeak>.002||Math.abs(this.tx.value)+Math.abs(this.ty.value)>4e-4}get active(){let _=this.target?1:0;return!this.presence.resting(_)||!!this.target&&(!this.x.resting(this.target.x)||!this.y.resting(this.target.y))||!this.tx.resting(this.tiltGoal(0))||!this.ty.resting(this.tiltGoal(1))||this.speed>.01||this.mode==="haze"&&this.presence.value>.002||this.inkPeak>.002}tiltGoal(_){return this.target&&this.mode==="tilt"?2*((_?this.target.y:this.target.x)-.5):0}clear(){for(let _ of[this.x,this.y,this.tx,this.ty,this.presence])_.set(0);this.x.set(.5),this.y.set(.5),this.target=null,this.speed=0,this.inkPeak=0,this.ink?.fill(0),this.next?.fill(0),this.encode()}move(_,e,t){if(!Number.isFinite(_+e))return;_=Math.max(0,Math.min(1,_)),e=Math.max(0,Math.min(1,e));let i=Number.isFinite(t)?t/1e3:this.clock,a=this.target;if(!a&&this.presence.value<.05&&(this.x.set(_),this.y.set(e)),a){let r=Math.hypot((_-a.x)*this.sx,(e-a.y)*this.sy),$=r/Math.max(1/240,Math.min(.1,i-a.time||1/60));this.speed=Math.max(this.speed,Math.min(1,$/1.6)),this.mode==="bleed"&&this.deposit(a.x,a.y,_,e,Math.min(1,9*r))}else this.mode==="bleed"&&this.deposit(_,e,_,e,.5);this.target={x:_,y:e,time:i}}leave(){this.target=null}deposit(_,e,t,i,a){let r=this.ink,$=this.width,s=this.height,n=.55*this.reach,h=Math.hypot((t-_)*this.sx,(i-e)*this.sy),T=Math.min(48,Math.max(1,Math.ceil(h/(.5*n))));for(let A=0;A<T;A++){let I=(A+.5)/T,o=_+(t-_)*I,l=e+(i-e)*I,E=Math.max(0,Math.floor((o-2*n/this.sx)*($-1))),f=Math.min($-1,Math.ceil((o+2*n/this.sx)*($-1))),d=Math.max(0,Math.floor((l-2*n/this.sy)*(s-1))),m=Math.min(s-1,Math.ceil((l+2*n/this.sy)*(s-1)));for(let u=d;u<=m;u++)for(let M=E;M<=f;M++){let N=(M/($-1)-o)*this.sx/n,w=(u/(s-1)-l)*this.sy/n,P=u*$+M;r[P]=Math.min(1.4,r[P]+Math.exp(1.8*-(N*N+w*w))*a/T*1.6)}}this.inkPeak=Math.max(this.inkPeak,.01)}step(_){if(!Number.isFinite(_)||_<=0)return;let e=Math.min(.05,_),t=e*this.settle;this.clock+=e;let i=this.target,a=this.mode;if(i?this.presence.step(1,e,190,1):this.presence.step(0,t,a==="repel"?120:70,a==="repel"?.42:1),i){let r=a==="tilt"?60:a==="haze"?90:240,$=a==="loupe"||a==="repel"?.72:.9;this.x.step(i.x,e,r,$),this.y.step(i.y,e,r,$)}this.tx.step(this.tiltGoal(0),i?e:t,45,.78),this.ty.step(this.tiltGoal(1),i?e:t,45,.78),this.speed*=Math.exp(7*-e),a==="bleed"&&this.spread(e,t,!!i),this.engaged||this.active||(this.presence.set(0),this.tx.set(0),this.ty.set(0)),this.focus[0]=this.x.value,this.focus[1]=this.y.value,this.focus[2]=Math.max(0,Math.min(1,this.presence.value)),this.focus[3]=this.reach,this.encode()}spread(_,e,t){let i=this.ink,a=this.next,r=this.fiber,$=this.width,s=this.height;t&&this.target&&this.deposit(this.x.value,this.y.value,this.x.value,this.y.value,.9*_);let n=Math.max(1,Math.ceil(_/(1/240))),h=_/n,T=26*(.4+this.radius),A=(t?.02:.1)*e/_,I=Math.exp(-(t?.15:.9)*e/n),o=0;for(let l=0;l<n;l++){o=0;for(let E=1;E<s-1;E++)for(let f=1;f<$-1;f++){let d=E*$+f,m=i[d],u=r[d],M=Math.min(u,r[d-1])*(i[d-1]-m)+Math.min(u,r[d+1])*(i[d+1]-m)+Math.min(u,r[d-$])*(i[d-$]-m)+Math.min(u,r[d+$])*(i[d+$]-m),N=Math.max(0,(m+M*Math.min(.24,T*h))*I-A*h);a[d]=N,N>o&&(o=N)}i.set(a)}this.inkPeak=o}sample(_,e,t){t[0]=t[1]=t[2]=0;let i=this.presence.value,a=this.mode;if(a==="bleed"){if(this.inkPeak<=.002)return;let I=this.width,o=this.height,l=this.ink,E=Math.max(0,Math.min(I-1.001,_*(I-1))),f=Math.max(0,Math.min(o-1.001,e*(o-1))),d=Math.floor(E),m=Math.floor(f),u=E-d,M=f-m,N=m*I+d,w=N+I,P=(l[N]*(1-u)+l[N+1]*u)*(1-M)+(l[w]*(1-u)+l[w+1]*u)*M;return void(t[2]=1-Math.exp(2.4*-P))}if(a==="tilt"){let I=this.guide?(function(E,f,d,m){let u=E[f],M=E.width,N=E.height,w=Math.max(0,Math.min(M-1.001,d*(M-1))),P=Math.max(0,Math.min(N-1.001,m*(N-1))),C=Math.floor(w),O=Math.floor(P),y=w-C,G=P-O,H=O*M+C,c=Math.min(N-1,O+1)*M+C,k=C+1<M?1:0;return(u[H]*(1-y)+u[H+k]*y)*(1-G)+(u[c]*(1-y)+u[c+k]*y)*G})(this.guide,"depth",_,e):.6,o=.2+.8*I,l=this.edgeSafe?ee(_,e,this.sx/this.sy):1;return t[0]=.024*this.tx.value*o*l/this.sx,void(t[1]=.024*this.ty.value*o*l/this.sy)}if(i<=.001)return;let r=this.reach,$=(_-this.x.value)*this.sx,s=(e-this.y.value)*this.sy,n=($*$+s*s)/(r*r);if(a==="reveal")return void(t[2]=Math.exp(2.4*-n)*i);if(n>9)return;let h=this.edgeSafe?ee(_,e,this.sx/this.sy):1,T=0,A=0;if(a==="loupe"){let I=Math.exp(-n*n)*i*.5;T=$*I,A=s*I;let o=Math.sqrt(n)-1;t[2]=Math.exp(-o*o/.018)*i*.55}else if(a==="repel"){let I=Math.sqrt(n),o=.5*r*Math.exp(-n/1.7)*i,l=Math.max(1e-6,Math.sqrt($*$+s*s));T=$/l*Math.min(o,l+.5*r*i),A=s/l*Math.min(o,l+.5*r*i);let E=Math.max(0,Math.min(1,(I-.3)/.32));t[2]=-(1-E*E*(3-2*E))*i}else if(a==="haze"){let I=s/r+.45,o=Math.exp(-$*$/(r*r)-I*I/2.6)*i*(.35+.65*Math.min(1,1.4*this.speed+.25));if(o<.002)return;let l=this.clock,E=_*this.sx*9,f=e*this.sy*9+2.3*l;T=.06*(xe(E,f)-.5)*o,A=.026*(xe(E+17.3,1.3*f+.7*l)-.5)*o,t[2]=.35*(xe(1.7*E+5,1.7*f)-.5)*o}t[0]=T*h/this.sx,t[1]=A*h/this.sy}encode(){let _=this.width,e=this.height,t=this.pixels,i=this.sampled,a=this.engaged;for(let r=0;r<e;r++)for(let $=0;$<_;$++){let s=4*(r*_+$);if(a?this.sample($/(_-1),r/(e-1),i):i[0]=i[1]=i[2]=0,this.mode==="bleed"){let n=Math.round(32767*Math.max(-1,Math.min(1,i[2]))+32768);t[s]=n>>>8,t[s+1]=255&n,t[s+2]=128,t[s+3]=0}else{this.mode==="repel"&&(i[0]*=.3,i[1]*=.3);let n=Math.round(32767*Math.max(-1,Math.min(1,i[0]/.16))+32768),h=Math.round(32767*Math.max(-1,Math.min(1,i[1]/.16))+32768);t[s]=n>>>8,t[s+1]=255&n,t[s+2]=h>>>8,t[s+3]=255&h}}}},ua=(_,e)=>_==="water"?30*e/.55:_==="silk"?28*e:_==="vortex"?38*e:["magnetic","scatter","elastic","lens","smudge"].includes(_)?32*e:["loupe","repel","tilt","haze"].includes(_)?.16*e/.55:0;function fa(_,e,t,i=!1){if(!t)return e;let a=r=>Math.max(0,Math.min(1,r));switch(_){case"trail":case"contour":return(function(r,$){let s=Math.max(0,Math.min(1,$/.38));return r+s*s*(3-2*s)*(1-2*r)})(e,t);case"etch":case"ripple":return a(e+.35*t);case"dissolve":{let r=Math.max(0,1+t);return i?1-(1-e)*r:e*r}case"bleed":return a(e+t*(i?-.6:.6));case"loupe":return a(e+.3*t);case"haze":return a(e+.5*t);default:return e}}var yr=_=>["trail","contour","etch","ripple","bleed","haze"].includes(_),ma=class{constructor(_=1){this.ripple=null,this.cursor=null,this.settle=1,this.mode="water",this.amount=.55,this.radius=.2,this.lensX=.5,this.lensY=.5,this.lensStrength=0,this.previous=null,this.energy=0,this.pending=!1,this.remainder=0,this.quiet=0,this.guide=null,_=Math.max(.25,Math.min(4,_)),this.columns=Math.round(_>=1?128:128*_),this.rows=Math.round(_>=1?128/_:128),this.xScale=Math.max(1,_),this.yScale=Math.max(1,1/_),this.heights=new Float32Array(this.columns*this.rows),this.velocity=new Float32Array(this.heights.length),this.next=new Float32Array(this.heights.length),this.normals=new Float32Array(2*this.heights.length),this.edgeMask=new Float32Array(this.heights.length);for(let e=0;e<this.rows;e++)for(let t=0;t<this.columns;t++)this.edgeMask[e*this.columns+t]=ee(t/(this.columns-1),e/(this.rows-1),_);this.refraction={width:this.columns,height:this.rows,pixels:new Uint8Array(4*this.heights.length),strength:30,mode:"water",focus:[.5,.5,0,.2]},this.waterPixels=this.refraction.pixels,this.trail=new Sr(this.columns,this.rows),this.contour=new Cr(this.columns,this.rows),this.afterimage=new Nr(this.columns,this.rows),this.clear()}get invertsDensity(){return this.mode==="trail"}get densityTrail(){return["trail","contour","dissolve","etch","ripple","bleed"].includes(this.mode)}get hasRefraction(){return this.active||this.lensStrength>15e-5}get effect(){return this.mode}get engaged(){return Yt(this.mode)?this.cursor.engaged:this.active}get spotlight(){return this.mode==="reveal"&&this.cursor?this.cursor.focus:null}get signature(){return Yt(this.mode)&&this.cursor.engaged?this.cursor.focus.map(_=>_.toFixed(4)).join(","):""}setGuide(_){this.cursor&&(this.cursor.guide=_),this.guide=_}get active(){return Yt(this.mode)?this.cursor.active:this.mode==="ripple"?this.ripple?.active??!1:oe(this.mode)?this.afterimage.active:this.mode==="contour"?this.contour.active:this.mode==="trail"?this.trail.active:this.pending||this.energy>15e-5}setMode(_){let e=_==="light"||_==="scan"?_:Na(_)??"none";e!==this.mode&&(this.clear(),this.mode=e,this.refraction.mode=e,oe(e)&&this.afterimage.setMode(e),e!=="ripple"||this.ripple||(this.ripple=new xr(this.columns,this.rows)),Yt(e)&&(this.cursor??(this.cursor=new vr(this.columns,this.rows)),this.cursor.guide=this.guide,this.cursor.setMode(e)),this.refraction.pixels=Yt(e)?this.cursor.pixels:e==="ripple"?this.ripple.pixels:e==="trail"?this.trail.pixels:e==="contour"?this.contour.pixels:oe(e)?this.afterimage.pixels:this.waterPixels,this.refraction.strength=ua(e,this.amount),this.refraction.relative=Yt(e))}configure(_,e=.55,t=.2,i=!1,a=.5){this.setMode(_),this.settle=((r=.5)=>Math.pow(2,2.4*(.5-(Number.isFinite(r)?Math.max(0,Math.min(1,r)):.5))))(a),this.refraction.edgeSafe=i,this.afterimage.edgeSafe=i,this.ripple&&(this.ripple.edgeSafe=i),this.amount=Number.isFinite(e)?Math.max(0,Math.min(1,e)):.55,this.radius=Number.isFinite(t)?Math.max(.1,Math.min(1,t)):.2,this.cursor&&(this.cursor.edgeSafe=i,this.cursor.settle=this.settle,this.cursor.setRadius(this.radius)),this.refraction.strength=ua(this.mode,this.amount),this.refraction.focus[2]=this.densityTrail?this.amount:this.lensStrength*this.amount,this.refraction.focus[3]=this.radius,this.mode!=="reveal"&&this.mode!=="repel"||this.syncSpot()}syncSpot(){let _=this.cursor.focus;this.refraction.focus=[_[0],_[1],_[2]*(this.mode==="repel"?Math.min(1,this.amount/.55):this.amount),_[3]]}move(_,e,t){if(this.mode==="none"||this.amount===0||!Number.isFinite(_+e))return;if(_=Math.max(0,Math.min(1,_)),e=Math.max(0,Math.min(1,e)),Yt(this.mode))return void this.cursor.move(_,e,t);if(this.mode==="ripple")return void this.ripple.move(_,e,this.radius,t);if(oe(this.mode))return void this.afterimage.move(_,e,this.radius);if(this.mode==="contour")return void this.contour.move(_,e,this.radius);if(this.mode==="trail")return void this.trail.move(_,e,this.radius,t);if(this.mode!=="water")return!this.previous&&this.lensStrength<.001&&(this.lensX=_,this.lensY=e),this.previous={x:_,y:e},void(this.pending=!0);if(!this.previous)return void(this.previous={x:_,y:e});let i=this.previous;this.previous={x:_,y:e};let a=(_-i.x)*this.xScale,r=(e-i.y)*this.yScale,$=Math.hypot(a,r);if($<1e-5)return;let s=.035+.1*this.radius,n=3*s,h=Math.min(192,Math.max(1,Math.ceil($/(.5*s)))),T=95*Math.min($,1)/h;for(let A=0;A<h;A++){let I=(A+.5)/h,o=i.x+(_-i.x)*I,l=i.y+(e-i.y)*I,E=Math.max(1,Math.floor((o-n/this.xScale)*(this.columns-1))),f=Math.min(this.columns-2,Math.ceil((o+n/this.xScale)*(this.columns-1))),d=Math.max(1,Math.floor((l-n/this.yScale)*(this.rows-1))),m=Math.min(this.rows-2,Math.ceil((l+n/this.yScale)*(this.rows-1)));for(let u=d;u<=m;u++)for(let M=E;M<=f;M++){let N=(M/(this.columns-1)-o)*this.xScale,w=(u/(this.rows-1)-l)*this.yScale,P=Math.exp(-(N*N+w*w)/(s*s))*T,C=u*this.columns+M;this.velocity[C]=Math.max(-12,this.velocity[C]-P)}}this.pending=!0,this.quiet=0}leave(){this.cursor?.leave(),this.ripple?.leave(),this.afterimage.leave(),this.contour.leave(),this.trail.leave(),this.previous=null,this.mode!=="water"&&this.lensStrength&&(this.pending=!0)}clear(){this.trail.clear(),this.contour.clear(),this.afterimage.clear(),this.ripple?.clear(),this.cursor?.clear(),this.heights.fill(0),this.velocity.fill(0),this.next.fill(0),this.normals.fill(0),this.refraction.focus[2]=0,this.previous=null,this.lensStrength=0,this.energy=0,this.pending=!1,this.remainder=0,this.quiet=0;for(let _=0;_<this.waterPixels.length;_+=4)this.waterPixels[_]=this.waterPixels[_+2]=128,this.waterPixels[_+1]=this.waterPixels[_+3]=0}step(_){if(!this.active||!Number.isFinite(_))return;if(Yt(this.mode))return this.cursor.step(_),void(this.mode!=="reveal"&&this.mode!=="repel"||this.syncSpot());if(_*=this.settle,this.mode==="ripple")return void this.ripple.step(_);if(oe(this.mode))return void this.afterimage.step(_);if(this.mode==="contour")return void this.contour.step(_);if(this.mode==="trail")return void this.trail.step(_);if(this.mode!=="water")return void this.stepLight(Math.max(0,Math.min(.05,_)));this.remainder+=Math.max(0,Math.min(.05,_));let e=1/120,t=.3*Math.min(this.columns,this.rows);for(;this.remainder+1e-8>=e;){this.remainder-=e,this.quiet+=e;let a=Math.max(0,Math.min(1,(this.quiet-.2)/.6)),r=a*a*(3-2*a),$=Math.exp(-(3.8+3*r)*e),s=Math.exp(7*-r*e),n=0;for(let h=1;h<this.rows-1;h++)for(let T=1;T<this.columns-1;T++){let A=h*this.columns+T,I=this.heights[A],o=this.heights[A-1]+this.heights[A+1]+this.heights[A-this.columns]+this.heights[A+this.columns]-4*I,l=Math.min(T,h,this.columns-1-T,this.rows-1-h),E=l<5?.88+.024*l:1,f=(this.velocity[A]+(o*t*t-8*I)*e)*$*E;this.velocity[A]=f,this.next[A]=(I+f*e)*E*s,n=Math.max(n,Math.abs(this.next[A]),.1*Math.abs(f))}this.heights.set(this.next),this.energy=n,this.pending=!1}if(!this.active)return void this.clear();let i=.18*Math.min(this.columns,this.rows);for(let a=0;a<this.rows;a++)for(let r=0;r<this.columns;r++){let $=a*this.columns+r,s=(this.heights[a*this.columns+Math.max(0,r-1)]-this.heights[a*this.columns+Math.min(this.columns-1,r+1)])*i,n=(this.heights[Math.max(0,a-1)*this.columns+r]-this.heights[Math.min(this.rows-1,a+1)*this.columns+r])*i,h=Math.tanh(s)*(this.refraction.edgeSafe?this.edgeMask[$]:1),T=Math.tanh(n)*(this.refraction.edgeSafe?this.edgeMask[$]:1);this.normals[2*$]=h,this.normals[2*$+1]=T;let A=Math.round(32767*h+32768),I=Math.round(32767*T+32768);this.refraction.pixels[4*$]=A>>>8,this.refraction.pixels[4*$+1]=255&A,this.refraction.pixels[4*$+2]=I>>>8,this.refraction.pixels[4*$+3]=255&I}}stepLight(_){let e=this.previous,t=1-Math.exp(-30*_),i=1-Math.exp(-12*_);e&&(this.lensX+=(e.x-this.lensX)*t,this.lensY+=(e.y-this.lensY)*t),this.lensStrength+=((e?1:0)-this.lensStrength)*i,this.energy=Math.max(e?Math.abs(e.x-this.lensX)+Math.abs(e.y-this.lensY):0,Math.abs((e?1:0)-this.lensStrength)),this.pending=!1,e||this.active?this.refraction.focus=[this.lensX,this.lensY,this.lensStrength*this.amount,this.radius]:this.clear()}sample(_,e,t){if(Yt(this.mode))return this.cursor.sample(_,e,t),t[0]*=this.amount/.55,t[1]*=this.amount/.55,void(t[2]*=this.mode==="reveal"||this.mode==="repel"?Math.min(1,this.amount/.55):3*this.amount);if(this.mode==="ripple")return this.ripple.sample(_,e,t),void(t[2]*=this.amount);if(oe(this.mode))return this.afterimage.sample(_,e,t),t[0]*=this.amount,t[1]*=this.amount,void(t[2]*=this.amount);if(this.mode==="contour")return t[0]=t[1]=0,void(t[2]=this.contour.sample(_,e)*this.amount*3);if(this.mode==="trail")return t[0]=t[1]=0,void(t[2]=this.trail.sample(_,e)*this.amount*3);let i=Math.max(0,Math.min(this.columns-1.001,_*(this.columns-1))),a=Math.max(0,Math.min(this.rows-1.001,e*(this.rows-1))),r=Math.floor(i),$=Math.floor(a),s=i-r,n=a-$,h=2*($*this.columns+r),T=h+2*this.columns;for(let A=0;A<2;A++)t[A]=.08*((this.normals[h+A]*(1-s)+this.normals[h+2+A]*s)*(1-n)+(this.normals[T+A]*(1-s)+this.normals[T+2+A]*s)*n);t[0]*=this.amount/.55,t[1]*=this.amount/.55,t[2]=this.mode==="light"||this.mode==="scan"?(function(A,I,o,l){let[E,f,d,m]=o.focus,u=(A-E)*Math.max(1,l)/m,M=(I-f)*Math.max(1,1/l)/m;return o.mode==="light"?Math.exp(-3*(u*u+M*M))*d:o.mode==="scan"?(1.3*Math.exp(-u*u*110)-.3*Math.exp(-u*u*12))*Math.exp(-M*M*1.8)*d:0})(_,e,this.refraction,this.xScale/this.yScale):0}};function Ke(_){return"videoWidth"in _?[_.videoWidth,_.videoHeight]:"naturalWidth"in _?[_.naturalWidth,_.naturalHeight]:[_.width,_.height]}var Pr=(_=!1)=>{let e=document.createElement("canvas"),t=e.getContext("2d",{willReadFrequently:_});if(!t)throw new Error("Canvas 2D is unavailable.");return{canvas:e,ctx:t}},Ct=(_,e,t)=>{_.width===e&&_.height===t||(_.width=e,_.height=t)},Ma={blocks:" \u2591\u2592\u2593\u2588",braille:" \u2801\u2803\u2807\u2847\u28C7\u28E7\u28F7\u28FF",lines:" -\u2550\u256A\u256C",cross:" \xB7+xX#",diagonal:" /\u2571\u2573",diamond:" \xB7\u25C7\u25C8\u25C6",mixed:" .:+/\u25C7#@"},wr=new Set(["pointillism","stipple","led","dots"]),ke=.32,Ye=.9;function Or(_){let e=new Uint32Array(256),t=0;for(let $=0;$<_.length;$+=4)_[$+3]<8||(e[Math.min(255,.299*_[$]+.587*_[$+1]+.114*_[$+2]|0)]++,t++);if(!t)return[0,1];let i=$=>{let s=0,n=$*t;for(let h=0;h<256;h++)if((s+=e[h])>=n)return h/255;return 1},a=i(.01),r=i(.99);return r-a<ke&&(a=Math.max(0,Math.min(1-ke,(a+r)/2-.16)),r=a+ke),[a,r]}function Hr(_,e,t){let i=Math.max(.001,t-e),a=0,r=0;for(let s=0;s<_.length;s+=4){if(_[s+3]<8)continue;let n=((.299*_[s]+.587*_[s+1]+.114*_[s+2])/255-e)/i;n<=.06||(a+=Math.min(1,n),r++)}if(!r)return Ye;let $=Math.min(.99,Math.max(.01,a/r));return Math.min(Ye,Math.max(.6,Math.log(.5)/Math.log($)))}function Wr(_,e=.9){let t=Math.min(..._),i=Math.max(..._);if(!(i-t>1e-4))return null;let a=_.map($=>($-t)/(i-t)),r=new Uint8Array(256);for(let $=0;$<256;$++){if($/255<.07){r[$]=a.indexOf(0);continue}let s=Math.pow($/255,e),n=0;for(let h=1;h<a.length;h++)Math.abs(a[h]-s)<Math.abs(a[n]-s)&&(n=h);r[$]=n}return r}function Ra(_,e,t,i){_.clearRect(0,0,e,t),_.fillStyle="#fff",_.strokeStyle="#fff",_.lineCap="round",_.lineJoin="round";for(let a of i){if(_.beginPath(),a.kind==="ellipse")_.ellipse((a.x+a.width/2)*e,(a.y+a.height/2)*t,a.width*e/2,a.height*t/2,0,0,2*Math.PI);else{if(a.kind!=="rectangle"){if(_.lineWidth=(a.size??.05)*e,a.points?.length===1){_.arc(a.points[0][0]*e,a.points[0][1]*t,_.lineWidth/2,0,2*Math.PI),_.fill();continue}a.points?.forEach(([r,$],s)=>s?_.lineTo(r*e,$*t):_.moveTo(r*e,$*t)),_.stroke();continue}_.rect(a.x*e,a.y*t,a.width*e,a.height*t)}_.fill()}}var Ur=new WeakMap,Wa=_=>Math.max(64,Math.min(4096,Number.isFinite(_)?_:960));function Ve(_,e,t){let i=Math.min(1,_/Math.max(e,t));return[Math.max(2,Math.round(e*i)),Math.max(2,Math.round(t*i))]}function Ua(_,e,t,i,a){let[r,$]=Ke(e);_.clearRect(0,0,t,i),_.save();let s=Tr(r,$,t,i,a);_.translate(s.x+s.width/2,s.y+s.height/2),_.rotate(a.rotation*Math.PI/180),_.drawImage(e,-r*s.scale/2,-$*s.scale/2,r*s.scale,$*s.scale),_.restore()}function Dr(_,e={},t={}){return(function(i,a,r,$){let s=$.surface,n=i.getContext("2d");if(!n)throw new Error("Canvas is already owned by another renderer.");let h=s(),T=s(!0),A=s(),I=s(),o=s(),l=s(),E=s(),f=s(),d=s(),m=s(),u,M,N=0,w=0,P=1,C=Ye,O=null,y=null,G=null,H="",c=Vt(a),k=0,K="",P_="",r_="",Z=new Uint8ClampedArray(0),e_=new Uint8ClampedArray(0),o_=new Uint8ClampedArray(0),u_=null,f_="",v=0,U=0,Lt=0,pt=null,Et="",D=new ma,p=null,B=new Float32Array(0),E_=s(!0),w_=s(),At=s(),ct=0,h_=[0,0,0],O_=[0,0,0,1],D_=[0,0],X=[0,0,0,0],k_=$a(c.color),rt=ha(c.print),Y_=new cr(c.color.denoise),St=new sr(c.warps,c.warpEdge),Xt=Wa(r.maxDimension),kt=Math.max(256,Math.min(1048576,Number.isFinite(r.maxCells)?r.maxCells:12e3)),Gt=kt,bt=Math.max(.1,Math.min(8,r.pixelRatio??1)),V_=(X_,vt,Bt)=>{D.configure(c.hover.effect,c.hover.strength,c.hover.radius,c.hover.edgeSafe,c.hover.decay),D.move(X_,vt,Bt)};function st(X_,vt=0,Bt=960,Kt=540,Jt=vt*c.motion.speed){xt(X_,vt,Bt,Kt,Jt,!0)}function xt(X_,vt,Bt,Kt,Jt,be){if(Number.isFinite(vt)||(vt=0),!Number.isFinite(Bt)||!Number.isFinite(Kt)||Bt<1||Kt<1)throw new Error("Render dimensions must be positive finite numbers.");let[qt,Ae]=Ke(X_);if(!qt||!Ae)return;let[L,g]=Ve(Xt,Bt,Kt);Ct(i,L,g),Ct(h.canvas,L,g),Ct(A.canvas,L,g),Ct(I.canvas,L,g),Ct(o.canvas,L,g),ct!==L/g&&(ct=L/g,D=new ma(ct),D.setGuide(p)),D.configure(c.hover.effect,c.hover.strength,c.hover.radius,c.hover.edgeSafe,c.hover.decay),D.step(Math.max(0,Math.min(.05,vt-Lt))),Lt=vt;let x=$.media(X_),N_=[k,L,g,x.time].join(":"),b_=c.style==="dither",m_=Er(L,g,c,Gt,bt),J=m_.cell,__=m_.rowHeight,W=m_.columns,j=m_.rows;if(K!==N_||pt!==x.key||v!==W||U!==j){pt=x.key,K=N_,f_="",P_="",r_="",v=W,U=j,$.scene?$.scene(h.ctx,L,g):Ua(h.ctx,X_,L,g,c.crop),Ct(T.canvas,v,U),T.ctx.clearRect(0,0,v,U),T.ctx.drawImage(h.canvas,0,0,v,U),Z=T.ctx.getImageData(0,0,v,U).data,Y_.apply(Z,v,U),e_.length!==Z.length&&(e_=new Uint8ClampedArray(Z.length)),e_.set(Z);let j_=c.color;for(let y_=0;y_<Z.length;y_+=4){let R_=.299*Z[y_]+.587*Z[y_+1]+.114*Z[y_+2];for(let F=0;F<3;F++){let ot=R_+(Z[y_+F]-R_)*j_.saturation;Z[y_+F]=((ot*(1-j_.grayscale)+R_*j_.grayscale)/255-.5)*j_.contrast*255+127.5+255*j_.brightness}}if(k_&&(function(y_,R_){for(let F=0;F<y_.length;F+=4)y_[F+3]&&(y_[F]=R_[y_[F]],y_[F+1]=R_[256+y_[F+1]],y_[F+2]=R_[512+y_[F+2]])})(Z,k_),Z=St.apply(Z,v,U,L/g),c.color.levels!=="none"){let[y_,R_]=Or(Z),F=Hr(Z,y_,R_),ot=O===x.key&&x.video?.15:1;O=x.key,w+=(y_-w)*ot,P+=(R_-P)*ot,C+=(F-C)*ot}let T_=c.hover,b=T_.scope??"all";if(T_.effect==="none"||b==="all"&&T_.effect!=="tilt")p=null;else{let y_=null;if(c.mask.enabled&&c.mask.shapes.length){Ct(E_.canvas,v,U),E_.ctx.clearRect(0,0,v,U),Ra(E_.ctx,v,U,c.mask.shapes);let R_=E_.ctx.getImageData(0,0,v,U).data;y_=new Float32Array(v*U);for(let F=0;F<y_.length;F++)y_[F]=c.mask.invert?1-R_[4*F+3]/255:R_[4*F+3]/255}p=Ca(Z,v,U,y_,p),B.length!==v*U&&(B=new Float32Array(v*U));for(let R_=0;R_<B.length;R_++)B[R_]=tr(b,p.subject[R_],p.key);if(T_.effect==="reveal"){Ct(w_.canvas,v,U);let R_=new ImageData(v,U);for(let F=0;F<B.length;F++)R_.data[4*F+3]=255*B[F];w_.ctx.putImageData(R_,0,0)}}D.setGuide(p)}if(!be)return void(r_=P_="");let t_=Ha(c),M_=Oa(c),I_=!D.active&&!t_&&!M_,tt=[N_,v,U,J,__,bt,D.signature].join(":"),nt=D.engaged,F_=D.effect;if(!I_||r_!==tt){A.ctx.clearRect(0,0,L,g),A.ctx.globalAlpha=1,A.ctx.globalCompositeOperation="source-over";let j_=Jt,T_=t_?c.motion.type:"none",b=c.motion.amount??1,y_=(it=T_)==="relight"||it==="sheen"||it==="glow"||it==="shimmer"||it==="mist";T_!=="none"&&f_!==K&&(u_=(function(Q,q,R,p_,S=Q){let s_=q*R,n_=p_?.length===s_*ne?p_:new Float32Array(s_*ne);if(!s_)return n_;let A_=Math.min(q,R),g_=new Float32Array(s_),W_=new Float32Array(s_),c_=new Float32Array(s_),ht=new Float32Array(s_),Q_=new Float32Array(s_),G_=new Float32Array(s_);for(let V=0;V<s_;V++){let i_=Q[4*V+3]/255;g_[V]=(.299*Q[4*V]+.587*Q[4*V+1]+.114*Q[4*V+2])/255*i_}W_.set(g_),et(W_,G_,q,R,Math.max(1,Math.round(.012*A_))),c_.set(g_),et(c_,G_,q,R,Math.max(1,Math.round(.03*A_)));for(let V=0;V<s_;V++){ht[V]=Math.abs(g_[V]-W_[V]);let i_=Math.max(0,g_[V]-.55)/.45;Q_[V]=i_*i_}et(ht,G_,q,R,Math.max(1,Math.round(.02*A_)));let d_=1/Math.max(.02,Dt(ht,.95));et(Q_,G_,q,R,Math.max(1,Math.round(.05*A_)));let H_=1/Math.max(.03,Dt(Q_,.98)),U_=Math.max(1,Math.ceil(Math.sqrt(s_/12e3))),C_=Math.max(1,Math.floor(q/U_)),K_=Math.max(1,Math.floor(R/U_)),ft=C_*K_,B_=Q,lt=S;if(U_>1){let V=new Uint8ClampedArray(4*ft),i_=S===Q?V:new Uint8ClampedArray(4*ft);for(let v_=0;v_<K_;v_++)for(let x_=0;x_<C_;x_++){let z_=[0,0,0,0,0,0,0];for(let q_=v_*U_;q_<(v_+1)*U_;q_++)for(let Ot=x_*U_;Ot<(x_+1)*U_;Ot++){let Nt=4*(q_*q+Ot);for(let ut=0;ut<4;ut++)z_[ut]+=Q[Nt+ut];if(i_!==V)for(let ut=0;ut<3;ut++)z_[4+ut]+=S[Nt+ut]}let Z_=4*(v_*C_+x_),Rt=U_*U_;for(let q_=0;q_<4;q_++)V[Z_+q_]=z_[q_]/Rt;if(i_!==V){for(let q_=0;q_<3;q_++)i_[Z_+q_]=z_[4+q_]/Rt;i_[Z_+3]=V[Z_+3]}}B_=V,lt=i_}Re?.n!==ft&&(Re=new Mr(ft)),Re.reset();let{depth:Mt,water:wt,sky:_e,falls:$_}=Rr(B_,lt,C_,K_,Re),l_=Dt(Mt,.03),S_=Dt(Mt,.97),Tt=Math.max(.05,S_-l_),at=0,It=0,gt=0,z=new Float32Array(s_);for(let V=0;V<R;V++)for(let i_=0;i_<q;i_++){let v_=V*q+i_,x_=v_*ne,z_=Pt((ge(Mt,C_,K_,i_,V,q,R)-l_)/Tt);n_[x_+1]=z_,n_[x_+8]=Pt(ge(wt,C_,K_,i_,V,q,R)),n_[x_+9]=Pt(ge(_e,C_,K_,i_,V,q,R)),n_[x_+10]=Pt(ge($_,C_,K_,i_,V,q,R));let Z_=z_*z_*z_*(.25+g_[v_]);at+=(i_+.5)/q*Z_,It+=(V+.5)/R*Z_,gt+=Z_,z[v_]=Math.hypot(c_[V*q+Math.min(q-1,i_+1)]-c_[V*q+Math.max(0,i_-1)],c_[Math.min(R-1,V+1)*q+i_]-c_[Math.max(0,V-1)*q+i_])}at=gt>0?Math.max(.3,Math.min(.7,at/gt)):.5,It=gt>0?Math.max(.3,Math.min(.7,It/gt)):.5;let dt=1/Math.max(.004,Dt(z,.97));for(let V=0;V<R;V++)for(let i_=0;i_<q;i_++){let v_=V*q+i_,x_=v_*ne,z_=(c_[V*q+Math.min(q-1,i_+1)]-c_[V*q+Math.max(0,i_-1)])*dt,Z_=(c_[Math.min(R-1,V+1)*q+i_]-c_[Math.max(0,V-1)*q+i_])*dt;n_[x_]=c_[v_],n_[x_+2]=Math.min(1,Q_[v_]*H_),n_[x_+3]=Math.min(1,ht[v_]*d_),n_[x_+4]=Math.max(-1,Math.min(1,-z_)),n_[x_+5]=Math.max(-1,Math.min(1,-Z_)),n_[x_+6]=at,n_[x_+7]=It}return n_})(e_,v,U,u_),f_=K);let R_=null;if(b_){let Q=I_;if(!Q||P_!==N_){o_.length!==Z.length&&(o_=new Uint8ClampedArray(Z.length));let q=o_;if(q.set(Z),nt||T_!=="none")for(let R=0;R<U;R++)for(let p_=0;p_<v;p_++){let S=p_/v,s_=R/U,n_=p_,A_=R,g_=0,W_=0,c_=1;if(nt){D.sample(S,s_,h_);let G_=p?B[R*v+p_]:1;n_-=h_[0]*G_*v,A_-=h_[1]*G_*U,F_==="reveal"?c_=1-.72*Math.min(1,h_[2]*G_):F_==="repel"?c_=1+Math.max(-1,h_[2])*G_:g_=h_[2]/3*G_}let ht=4*(R*v+p_);Zi(T_,S,s_,j_,O_,(.299*Z[ht]+.587*Z[ht+1]+.114*Z[ht+2])/255,u_??void 0,(R*v+p_)*ne),ta(O_,b),(O_[0]||O_[1])&&(_a(O_,n_,A_,v,U,D_),n_=D_[0],A_=D_[1]),W_=O_[2],c_*=O_[3];let Q_=4*(R*v+p_);Ne(Z,v,U,n_,A_,X);for(let G_=0;G_<3;G_++){let d_=fa(F_,X[G_]/255,g_)+W_;q[Q_+G_]=255*d_}q[Q_+3]=X[3]*c_}(function(R,p_,S,s_,n_=0){let{algorithm:A_,amount:g_,threshold:W_}=s_,c_=A_==="blue-noise",ht=A_.startsWith("bayer")?Number(A_.slice(5)):0,Q_=pr.get(ht),G_=ht-1,d_=s_.colorSpace==="luminance",H_=(s_.palette==="custom"?s_.colors:Be[s_.palette]??Be.mono).map(Aa),U_=gr[A_],C_=U_?new Float32Array(3*p_*3):null,K_=s_.motion==="drift"?n_*s_.speed*3:0,ft=(s_.direction??45)*Math.PI/180,B_=Math.round(Math.cos(ft)*K_),lt=Math.round(Math.sin(ft)*K_),Mt=($_,l_)=>($_%l_+l_)%l_,wt=H_.map($_=>.299*$_[0]+.587*$_[1]+.114*$_[2]),_e=s_.motion==="shimmer"?.15*Math.sin(n_*s_.speed*2):0;for(let $_=0;$_<S;$_++)for(let l_=0;l_<p_;l_++){let S_=4*($_*p_+l_),Tt=3*($_%3*p_+l_);if(R[S_+3]===0){C_&&(C_[Tt]=C_[Tt+1]=C_[Tt+2]=0);continue}let at=0,It=c_?(Ce[64*($_-lt&63)+(l_-B_&63)]+.5)/Ce.length:0;Q_?at=Q_[($_-lt&G_)*ht+(l_-B_&G_)]:A_==="noise"?at=Ea(l_-B_,$_-lt)-.5:A_==="lines"?at=Mt($_-lt,4)/3-.5:A_==="vertical-lines"?at=Mt(l_-B_,4)/3-.5:A_==="diagonal-lines"?at=Mt(l_-B_+$_-lt,4)/3-.5:A_==="radial"?at=Mt(Math.hypot(l_-p_/2,$_-S/2)-K_,6)/6-.5:A_==="halftone"&&(at=Math.hypot(Mt(l_-B_,6)-2.5,Mt($_-lt,6)-2.5)/3.54-.5);let gt=128*(at*g_+_e+(.5-W_)),z=R[S_]+gt+(C_?.[Tt]??0),dt=R[S_+1]+gt+(C_?.[Tt+1]??0),V=R[S_+2]+gt+(C_?.[Tt+2]??0),i_=0,v_=0,x_=0;if(H_.length){let z_=1/0,Z_=1/0,Rt=0,q_=0,Ot=.299*z+.587*dt+.114*V;for(let Nt=0;Nt<H_.length;Nt++){let ut=H_[Nt],zt=d_?(Ot-wt[Nt])**2:(z-ut[0])**2*.299+(dt-ut[1])**2*.587+(V-ut[2])**2*.114;zt<z_?(c_&&(Z_=z_,q_=Rt,Rt=Nt),z_=zt,[i_,v_,x_]=ut):c_&&zt<Z_&&(Z_=zt,q_=Nt)}if(c_&&g_>0&&Number.isFinite(Z_)){let Nt=H_[q_],ut=Nt[0]-i_,zt=Nt[1]-v_,ve=Nt[2]-x_,ye=wt[q_]-wt[Rt],Ze=d_?ye*ye:ut*ut*.299+zt*zt*.587+ve*ve*.114,qa=d_?(Ot-wt[Rt])*ye:(z-i_)*ut*.299+(dt-v_)*zt*.587+(V-x_)*ve*.114;It<(Ze?Math.max(0,Math.min(1,qa/Ze*g_)):0)&&([i_,v_,x_]=Nt)}}else if(c_){let z_=Math.max(0,Math.min(1,.5+(It-.5)*g_));i_=51*Math.floor(z/51+1-z_),v_=51*Math.floor(dt/51+1-z_),x_=51*Math.floor(V/51+1-z_)}else i_=51*Math.round(z/51),v_=51*Math.round(dt/51),x_=51*Math.round(V/51);if(R[S_]=i_,R[S_+1]=v_,R[S_+2]=x_,C_&&U_){C_[Tt]=C_[Tt+1]=C_[Tt+2]=0;for(let[z_,Z_,Rt]of U_){let q_=l_+z_;if(q_<0||q_>=p_||$_+Z_>=S)continue;let Ot=3*(($_+Z_)%3*p_+q_);C_[Ot]+=(z-i_)*Rt*g_,C_[Ot+1]+=(dt-v_)*Rt*g_,C_[Ot+2]+=(V-x_)*Rt*g_}}}})(q,v,U,c.dither,vt),T.ctx.putImageData(new ImageData(q,v,U),0,0),P_=Q?N_:""}A.ctx.imageSmoothingEnabled=!1,A.ctx.drawImage(T.canvas,0,0,L,g)}else{let Q=wr.has(c.style);Q&&$.marks&&M===void 0&&(M=$.marks()),R_=Q&&M?.begin(L,g,c.style==="led"||c.style==="dots")?M:null;let q=Array.from(Ma[c.style]??c.charset),R=R_?.ctx??A.ctx,p_=Aa(c.ink),S=F_==="ripple"||F_==="etch",s_=S&&.299*p_[0]+.587*p_[1]+.114*p_[2]<90?[214,214,214]:p_,n_=c.style==="ascii"||!!Ma[c.style],A_=Xe(c.style)?c.style:null,g_=Math.max(3,Math.round(.92*__)),W_=Math.ceil(J+4),c_=Math.ceil(__+4),ht=[q.join(""),g_,W_,c_,c.ink,c.colorMode].join(":");if(n_&&ht!==Et){Et=ht,Ct(E.canvas,W_*q.length,c_),E.ctx.clearRect(0,0,E.canvas.width,c_),E.ctx.font=`${g_}px monospace`,E.ctx.textBaseline="middle",E.ctx.textAlign="center",E.ctx.fillStyle=c.colorMode==="accent"?c.ink:"#ffffff";let d_=`${Math.max(3,Math.min(g_,Math.floor(.98*J)))}px ${mr}`;q.forEach((H_,U_)=>{fr(H_)?(E.ctx.font=d_,E.ctx.fillText(H_,U_*W_+W_/2,c_/2),E.ctx.font=`${g_}px monospace`):E.ctx.fillText(H_,U_*W_+W_/2,c_/2)}),y=null,H="";try{let H_=E.ctx.getImageData(0,0,E.canvas.width,E.canvas.height).data;y=q.map((U_,C_)=>{let K_=0;for(let ft=0;ft<E.canvas.height;ft++)for(let B_=C_*W_;B_<(C_+1)*W_&&B_<E.canvas.width;B_++)K_+=H_[4*(ft*E.canvas.width+B_)+3];return K_})}catch{y=null}}let Q_=n_&&c.color.levels!=="none";if(Q_&&y){let d_=Et+":"+C.toFixed(2);d_!==H&&(H=d_,G=Wr(y,C))}let G_=Math.max(.001,P-w);if(c.style==="lego"&&N!==J){N=J,Ct(m.canvas,Math.ceil(J),Math.ceil(__));let d_=m.ctx;d_.clearRect(0,0,m.canvas.width,m.canvas.height),d_.fillStyle="rgba(255,255,255,.2)",d_.strokeStyle="rgba(0,0,0,.25)",d_.lineWidth=Math.max(.5,.6*bt),d_.beginPath(),d_.arc(J/2,__/2,.28*J,0,2*Math.PI),d_.fill(),d_.stroke()}R.font=`${g_}px monospace`,R.textBaseline="middle",R.textAlign="center";for(let d_=0;d_<U;d_++)for(let H_=0;H_<v;H_++){let U_=H_,C_=d_,K_=0,ft=0;if(nt){D.sample(H_/v,d_/U,h_);let z=p?B[d_*v+H_]:1;U_=Math.max(0,Math.min(v-1,H_-h_[0]*z*v)),C_=Math.max(0,Math.min(U-1,d_-h_[1]*z*U)),F_==="reveal"?ft=.72*Math.min(1,h_[2]*z):F_==="repel"?ft=-Math.max(-1,h_[2])*z:K_=h_[2]/3*z}if(T_!=="none"){let z=4*(d_*v+H_);Zi(T_,H_/v,d_/U,j_,O_,(.299*Z[z]+.587*Z[z+1]+.114*Z[z+2])/255,u_??void 0,(d_*v+H_)*ne),ta(O_,b),(O_[0]||O_[1])&&(_a(O_,U_,C_,v,U,D_),U_=D_[0],C_=D_[1])}Ne(Z,v,U,U_,C_,X);let B_=0;if(S&&K_>.012&&(X[3]?X[3]>250&&.299*X[0]+.587*X[1]+.114*X[2]<30:c.hover.scope==="outside")){let z=Math.min(1,(K_-.012)/.12);B_=z*z*(3-2*z)}if(!X[3]){if(!(B_||K_>.03)||c.hover.scope!=="outside"||!yr(F_))continue;X[0]=s_[0],X[1]=s_[1],X[2]=s_[2],X[3]=B_?255:Math.min(255,640*K_)}let lt=X[0],Mt=X[1],wt=X[2],_e=(.299*lt+.587*Mt+.114*wt)/255,$_=Q_?Math.max(0,Math.min(1,(_e-w)/G_)):_e;$_=fa(F_,$_,K_,!!A_&&rt.settings.invert);let l_=H_*J,S_=d_*__,Tt=1,at=$_;if(T_!=="none"){let z=O_[2]/(Q_?Math.max(.5,G_):1);$_=Math.max(0,Math.min(1,$_+z)),at=Math.max(0,Math.min(1,at+z*(y_?.45:1)))}else at=$_;B_&&($_=at=Math.max($_,.1+.45*B_)),Tt=(T_!=="none"?O_[3]:1)*X[3]/255*(1-ft)*(B_?.3+.45*B_:1),n_||A_||c.colorMode!=="accent"||c.style==="cmyk"?Q_&&c.colorMode==="accent"&&(Tt*=.32+.68*Math.pow($_,C)):Tt*=$_,R.globalAlpha=Tt;let It=255*($_-_e),gt;if(R_&&c.colorMode!=="accent"&&c.style==="pointillism")gt=c.ink;else if(R_&&c.colorMode!=="accent"){if(c.colorMode==="source")R_.ctx.fillColor(lt+It,Mt+It,wt+It);else{let z=Math.round(255*$_);R_.ctx.fillColor(z,z,z)}gt=Ar}else gt=c.colorMode==="source"?`rgb(${lt+It},${Mt+It},${wt+It})`:c.colorMode==="gray"?`rgb(${Math.round(255*$_)},${Math.round(255*$_)},${Math.round(255*$_)})`:c.ink;if(R.fillStyle=gt,A_)rt.paint(R,A_,H_,d_,l_,S_,J,$_,gt,c.colorMode==="gray"?255*$_:lt+It,c.colorMode==="gray"?255*$_:Mt+It,c.colorMode==="gray"?255*$_:wt+It,c.colorMode);else if(n_){let z=Q_&&G?G[Math.round(255*at)]:Math.max(0,Math.min(q.length-1,Math.round(at*(q.length-1))));if(c.colorMode==="accent"?y?.[z]===0:q[z]===" ")continue;c.colorMode==="accent"?R.drawImage(E.canvas,z*W_,0,W_,c_,Math.round(l_+(J-W_)/2),Math.round(S_+(__-c_)/2),W_,c_):R.fillText(q[z],l_+J/2,S_+__/2)}else if(c.style==="dots")R.beginPath(),R.arc(l_+J/2,S_+__/2,.48*J*Math.sqrt($_),0,2*Math.PI),R.fill();else if(c.style==="led")R.beginPath(),R.arc(l_+J/2,S_+__/2,.39*J,0,2*Math.PI),R.fill(),R.globalAlpha=.35*Tt,R.fillStyle="#ffffff",R.beginPath(),R.arc(l_+.43*J,S_+.4*__,.11*J,0,2*Math.PI),R.fill();else if(c.style==="hex"){let z=l_+J/2,dt=S_+__/2;R.beginPath();for(let V=0;V<6;V++){let i_=Math.PI/3*V,v_=z+Math.cos(i_)*J*.49,x_=dt+Math.sin(i_)*__*.49;V===0?R.moveTo(v_,x_):R.lineTo(v_,x_)}R.closePath(),R.fill()}else if(c.style==="cmyk"){R.fillStyle="#ffffff",R.fillRect(l_,S_,J,__);let z=(Z_,Rt)=>Math.max(0,Math.min(255,c.colorMode==="source"?Z_+It:c.colorMode==="gray"?255*$_:Rt*$_)),dt=z(lt,p_[0]),V=z(Mt,p_[1]),i_=z(wt,p_[2]),v_=1-Math.max(dt,V,i_)/255,x_=Math.max(.001,1-v_),z_=[["#00ffff",(1-dt/255-v_)/x_,.36,.36],["#ff00ff",(1-V/255-v_)/x_,.64,.36],["#ffff00",(1-i_/255-v_)/x_,.5,.66],["#000000",v_,.5,.5]];R.globalCompositeOperation="multiply";for(let[Z_,Rt,q_,Ot]of z_)Rt>0&&(R.fillStyle=Z_,R.beginPath(),R.arc(l_+J*q_,S_+__*Ot,.48*J*Math.sqrt(Math.max(0,Rt)),0,2*Math.PI),R.fill());R.globalCompositeOperation="source-over"}else if(c.style==="voxel"){let z=l_+J/2,dt=S_+__/2;R.beginPath(),R.moveTo(z,S_),R.lineTo(l_+J,S_+.25*__),R.lineTo(z,dt),R.lineTo(l_,S_+.25*__),R.closePath(),R.fill(),R.globalAlpha=.72*Tt,R.beginPath(),R.moveTo(l_,S_+.25*__),R.lineTo(z,dt),R.lineTo(z,S_+__),R.lineTo(l_,S_+.75*__),R.closePath(),R.fill(),R.globalAlpha=.42*Tt,R.beginPath(),R.moveTo(z,dt),R.lineTo(l_+J,S_+.25*__),R.lineTo(l_+J,S_+.75*__),R.lineTo(z,S_+__),R.closePath(),R.fill()}else{let z=c.style==="pixel"?0:Math.max(.5,.06*J);R.fillRect(l_,S_,J-z,__-z),c.style==="lego"&&R.drawImage(m.canvas,l_,S_),c.style==="disco"&&(R.fillStyle=`rgba(255,255,255,${.1+.25*Ea(H_,d_)})`,R.fillRect(l_,S_,J-z,.35*__),R.fillStyle="rgba(0,0,0,.25)",R.fillRect(l_,S_+.65*__,J-z,.35*__-z))}}}if(A.ctx.globalAlpha=1,R_){let Q=R_.finish();Q&&A.ctx.drawImage(Q,0,0)}(c.color.amount||c.lights.length)&&(Ct(f.canvas,L,g),f.ctx.clearRect(0,0,L,g),f.ctx.drawImage(A.canvas,0,0)),c.color.amount&&(A.ctx.save(),A.ctx.globalCompositeOperation=c.color.blend,A.ctx.globalAlpha=c.color.amount,A.ctx.fillStyle=c.color.tint,A.ctx.fillRect(0,0,L,g),A.ctx.restore());for(let Q of c.lights){let q=Q.radius*Math.max(L,g),R=A.ctx.createRadialGradient(Q.x*L,Q.y*g,0,Q.x*L,Q.y*g,q);R.addColorStop(0,Q.color),R.addColorStop(1,"transparent"),A.ctx.save(),A.ctx.globalCompositeOperation="screen",A.ctx.globalAlpha=Q.intensity,A.ctx.fillStyle=R,A.ctx.fillRect(0,0,L,g),A.ctx.restore()}(c.color.amount||c.lights.length)&&(A.ctx.globalCompositeOperation="destination-in",A.ctx.drawImage(f.canvas,0,0),A.ctx.globalCompositeOperation="source-over"),c.mask.enabled&&c.mask.shapes.length&&(Ra(o.ctx,L,g,c.mask.shapes),A.ctx.globalCompositeOperation=c.mask.invert?"destination-out":"destination-in",A.ctx.drawImage(o.canvas,0,0),A.ctx.globalCompositeOperation="source-over");let F=I.ctx;F.clearRect(0,0,L,g),F.globalAlpha=c.backdrop.opacity;let ot=c.backdrop;if(ot.mode==="solid"&&(F.fillStyle=ot.color,F.fillRect(0,0,L,g)),ot.mode==="gradient"){let Q=F.createLinearGradient(0,0,L,g);Q.addColorStop(0,ot.color),Q.addColorStop(1,ot.color2),F.fillStyle=Q,F.fillRect(0,0,L,g)}if(ot.mode==="source"&&F.drawImage(h.canvas,0,0),ot.mode==="blurred"){let Q=Math.max(1,ot.blur);Ct(l.canvas,Math.max(2,Math.round(L/Q)),Math.max(2,Math.round(g/Q))),l.ctx.drawImage(h.canvas,0,0,l.canvas.width,l.canvas.height),F.imageSmoothingEnabled=!0,F.drawImage(l.canvas,0,0,L,g)}F.globalAlpha=1,c.effects.characterBloom>0&&(Ct(d.canvas,Math.max(2,Math.round(L/3)),Math.max(2,Math.round(g/3))),d.ctx.clearRect(0,0,d.canvas.width,d.canvas.height),d.ctx.drawImage(A.canvas,0,0,d.canvas.width,d.canvas.height),F.save(),F.globalAlpha=.8*c.effects.characterBloom,F.globalCompositeOperation="screen",F.filter=`blur(${1+4*c.effects.characterBloom}px)`,F.drawImage(d.canvas,0,0,L,g),F.restore());let yt=D.spotlight;if(yt&&yt[2]>.002){Ct(At.canvas,L,g);let Q=At.ctx,q=yt[3]*Math.min(L,g)*1.6;Q.globalCompositeOperation="source-over",Q.clearRect(0,0,L,g),Q.drawImage(h.canvas,0,0),Q.globalCompositeOperation="destination-in";let R=Q.createRadialGradient(yt[0]*L,yt[1]*g,0,yt[0]*L,yt[1]*g,q),p_=Math.min(1,yt[2]*c.hover.strength/.55);for(let S of[0,.2,.4,.6,.8,1])R.addColorStop(S,`rgba(0,0,0,${p_*Math.exp(-2.4*(1.6*S)**2)*(1-S)})`);Q.fillStyle=R,Q.fillRect(0,0,L,g),p&&(c.hover.scope??"all")!=="all"&&(Q.imageSmoothingEnabled=!0,Q.drawImage(w_.canvas,0,0,L,g)),Q.globalCompositeOperation="source-over",F.drawImage(At.canvas,0,0)}F.drawImage(A.canvas,0,0),r_=I_?tt:""}var it;let Wt=Object.entries(c.effects).some(([j_,T_])=>!["angle","focus","blurType","characterBloom"].includes(j_)&&typeof T_=="number"&&T_>0);n.clearRect(0,0,L,g),Wt?(u===void 0&&(u=(function(j_=()=>document.createElement("canvas")){let T_=j_(),b=T_.getContext("webgl",{alpha:!0,premultipliedAlpha:!1,antialias:!1,preserveDrawingBuffer:!0});if(!b)return null;let y_=[],R_=(S,s_)=>{let n_=b.createShader(S);if(y_.push(n_),b.shaderSource(n_,s_),b.compileShader(n_),!b.getShaderParameter(n_,b.COMPILE_STATUS))throw new Error(b.getShaderInfoLog(n_)||"Finish shader failed");return n_},F=b.createProgram();if(b.attachShader(F,R_(b.VERTEX_SHADER,"attribute vec2 p;varying vec2 uv;void main(){uv=(p+1.)*.5;gl_Position=vec4(p,0.,1.);}")),b.attachShader(F,R_(b.FRAGMENT_SHADER,`precision mediump float;varying vec2 uv;uniform sampler2D src;uniform vec2 size;uniform float t,bloom,grain,dust,scanlines,crt,prism,vignette,glitch,pixelate,blur,blurMode,angle,focus,halftone,rgbSplit,sharpen;
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 vec4 sampleAt(vec2 p){if(min(min(p.x,p.y),min(1.-p.x,1.-p.y))<0.)return vec4(0.);return texture2D(src,vec2(p.x,1.-p.y));}
 void main(){vec2 q=uv,c=q-.5;q=c*(1.+dot(c,c)*crt*.25)+.5;
 if(glitch>0.)q.x+=(hash(vec2(floor(q.y*35.),floor(t*5.)))-.5)*.07*glitch*step(.82,hash(vec2(floor(q.y*35.),floor(t*5.)+3.)));
 if(pixelate>0.){vec2 grid=size/(1.+pixelate*20.);q=(floor(q*grid)+.5)/grid;}
 vec4 base=sampleAt(q);float edge=smoothstep(.12,.65,length(c));
 vec2 shift=vec2((prism*3.*edge+rgbSplit*8.)/size.x,prism*edge/size.y);
 if(prism>0.||rgbSplit>0.)base.rgb=vec3(sampleAt(q+shift).r,base.g,sampleAt(q-shift).b);
 vec2 dir=vec2(cos(angle),sin(angle))/size;float amount=blur;
 if(blurMode>1.5&&blurMode<2.5){dir=normalize(c+vec2(.0001))/size;amount*=length(c)*2.;}
 if(blurMode>2.5)amount*=smoothstep(.05,.5,abs(q.y-focus));
 vec4 blurred=base;
 if(amount>0.){blurred=base*.2;for(int i=1;i<=4;i++){float f=float(i)*amount*.35;vec2 off=dir*f;if(blurMode<.5)off=vec2(cos(float(i)*1.57),sin(float(i)*1.57))*amount/size;blurred+=sampleAt(q+off)*.1+sampleAt(q-off)*.1;}}
 vec3 light=vec3(0.);
 // Bloom: a wide golden-angle disc of soft-kneed highlights, screened on, so light spills like halation instead of ghosting glyphs.
 if(bloom>0.){float total=0.;for(int i=0;i<16;i++){float f=float(i);vec2 o=vec2(cos(f*2.39996),sin(f*2.39996))*(2.+f*1.6)/size;vec3 s=sampleAt(q+o).rgb;float w=1./(1.+f*.18);light+=s*smoothstep(.35,.9,max(s.r,max(s.g,s.b)))*w;total+=w;}light*=bloom*3.2/total;}
 vec3 col=1.-(1.-blurred.rgb)*(1.-min(light,vec3(1.)));
 if(sharpen>0.){vec2 px=1./size;vec3 near=sampleAt(q+vec2(px.x,0.)).rgb+sampleAt(q-vec2(px.x,0.)).rgb+sampleAt(q+vec2(0.,px.y)).rgb+sampleAt(q-vec2(0.,px.y)).rgb;col+=(base.rgb*4.-near)*sharpen*.5;}
col*=1.-scanlines*.4*(.5+.5*cos(q.y*size.y*3.14159));
 col*=1.-vignette*smoothstep(.15,.72,length(c));
 // Film grain: soft triangular noise, strongest in the midtones, quiet in deep shadow and paper-white highlights.
 float luma=dot(col,vec3(.299,.587,.114));vec2 g=floor(q*size/1.25)+floor(t*24.)*vec2(7.,13.);
 col+=(hash(g)+hash(g+31.7)-1.)*grain*.17*(.2+3.2*luma*(1.-luma));
 if(dust>0.)col+=step(1.-dust*.002,hash(floor(q*size*.25)+floor(t*2.)))*.4;
 if(halftone>0.)col*=mix(1.,smoothstep(.1,.65,length(fract(q*size/6.)-.5)),halftone);
 gl_FragColor=vec4(clamp(col,0.,1.),blurred.a);}`)),b.linkProgram(F),!b.getProgramParameter(F,b.LINK_STATUS))throw new Error("Finish link failed");b.useProgram(F);let ot=b.createBuffer();b.bindBuffer(b.ARRAY_BUFFER,ot),b.bufferData(b.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),b.STATIC_DRAW);let yt=b.getAttribLocation(F,"p");b.enableVertexAttribArray(yt),b.vertexAttribPointer(yt,2,b.FLOAT,!1,0,0);let Q=b.createTexture();b.bindTexture(b.TEXTURE_2D,Q),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MIN_FILTER,b.LINEAR),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_MAG_FILTER,b.LINEAR),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_S,b.CLAMP_TO_EDGE),b.texParameteri(b.TEXTURE_2D,b.TEXTURE_WRAP_T,b.CLAMP_TO_EDGE);let q=["t","bloom","grain","dust","scanlines","crt","prism","rgbSplit","sharpen","vignette","glitch","pixelate","blur","blurMode","angle","focus","halftone"],R=Object.fromEntries(q.map(S=>[S,b.getUniformLocation(F,S)])),p_=b.getUniformLocation(F,"size");return{canvas:T_,render(S,s_,n_,A_=1){T_.width===S.width&&T_.height===S.height||(T_.width=S.width,T_.height=S.height,b.viewport(0,0,T_.width,T_.height)),b.useProgram(F),b.bindTexture(b.TEXTURE_2D,Q),b.texImage2D(b.TEXTURE_2D,0,b.RGBA,b.RGBA,b.UNSIGNED_BYTE,S),b.uniform2f(p_,T_.width/A_,T_.height/A_);for(let g_ of q)b.uniform1f(R[g_],g_==="t"?n_:g_==="blurMode"?["gaussian","directional","radial","progressive"].indexOf(s_.blurType):g_==="angle"?s_.angle*Math.PI/180:s_[g_]??0);return b.drawArrays(b.TRIANGLE_STRIP,0,4),T_},destroy(){b.deleteTexture(Q),b.deleteBuffer(ot),b.deleteProgram(F),y_.forEach(S=>b.deleteShader(S)),T_.width=T_.height=1,b.getExtension("WEBGL_lose_context")?.loseContext()}}})($.finishCanvas)),u?n.drawImage(u.render(I.canvas,c.effects,vt,bt),0,0):n.drawImage(I.canvas,0,0),$.finished(u?"gpu":"unavailable")):(n.drawImage(I.canvas,0,0),$.finished("none"))}let Ft={canvas:i,render:st,setPixelRatio(X_){bt=Math.max(.1,Math.min(8,Number.isFinite(X_)?X_:1))},get pixelRatio(){return bt},setBudget(X_){Gt=Math.max(256,Math.min(kt,Number.isFinite(X_)?Math.round(X_):kt))},get maxCells(){return Gt},configure(X_){c=Vt(X_),k_=$a(c.color),rt=ha(c.print),Y_.configure(c.color.denoise),St.configure(c.warps,c.warpEdge),k++},pointer:V_,leave(){D.leave()},get active(){return D.active},get settings(){return Vt(c)},get capabilities(){return{gpuFinish:u!==null}},invalidate(){K=""},destroy(){u?.destroy(),M?.destroy(),M=void 0,St.clear(),Y_.configure(0);for(let X_ of[h,T,A,I,o,l,E,f,d,m,E_,w_,At])X_.canvas.width=X_.canvas.height=1;pt=null,Z=new Uint8ClampedArray(0),o_=new Uint8ClampedArray(0),u_=null,f_=""}};return Ur.set(Ft,xt),Ft})(_,e,t,(i=>({surface:Pr,media:a=>"currentTime"in a?{video:!0,time:a.getVideoPlaybackQuality?.().totalVideoFrames??a.currentTime,key:a}:{video:!1,time:0,key:a},finished(a){i.dataset.studioFinish=a}}))(_))}function pa(_,e,t){return new Promise((i,a)=>{let r=()=>{h(),i()},$=()=>{h(),a(new Error("Unable to load this media. Check its format and cross-origin permissions."))},s=()=>{h(),a(new DOMException("Cancelled","AbortError"))},n=setTimeout($,2e4),h=()=>{clearTimeout(n),_.removeEventListener(e,r),_.removeEventListener("error",$),t?.removeEventListener("abort",s)};_.addEventListener(e,r,{once:!0}),_.addEventListener("error",$,{once:!0}),t?.addEventListener("abort",s,{once:!0}),t?.aborted&&s()})}async function Da(_,e){if(typeof _=="string"&&_.startsWith("blob:")){let n=await fetch(_,{signal:e}),h=await n.blob();return Da(new File([h],"Imported media",{type:h.type}),e)}let t=typeof _!="string",i=t?_.name:_;if(t?_.type==="image/gif":/\.gif(?:[?#]|$)/i.test(i)){let n=await Promise.resolve().then(()=>t$(ai(),1)),{parseGIF:h,decompressFrames:T}=typeof n.parseGIF=="function"?n:n.default,A=t?await _.arrayBuffer():await fetch(_,{signal:e}).then(O=>{if(!O.ok)throw new Error("GIF download failed.");return O.arrayBuffer()});if(e?.aborted)throw new DOMException("Cancelled","AbortError");let I=h(A),o=I.lsd.width,l=I.lsd.height;if(o*l>4e6)throw new Error("GIF is too large. Use a smaller GIF or an MP4.");let E=I.frames.filter(O=>"image"in O).length;if(!E||E*o*l*4>128e6)throw new Error("GIF exceeds the decoded memory budget. Use MP4 for long animations.");let f=T(I,!0);if(f.length*o*l*4>128e6)throw new Error("GIF exceeds the 128 MB decoded budget. Use MP4 for long animations.");let d=document.createElement("canvas");d.width=o,d.height=l;let m=d.getContext("2d"),u=document.createElement("canvas"),M=u.getContext("2d"),N=f.reduce((O,y)=>O+Math.max(20,y.delay),0)/1e3,w=-1,P=null,C=O=>{let y=(O%N+N)%N*1e3,G=0,H=0;for(;H<f.length-1&&(G+=Math.max(20,f[H].delay),!(y<G));H++);H<w&&(m.clearRect(0,0,o,l),w=-1,P=null);for(let c=w+1;c<=H;c++){let k=f[c-1];k?.disposalType===2&&m.clearRect(k.dims.left,k.dims.top,k.dims.width,k.dims.height),k?.disposalType===3&&P&&m.putImageData(P,0,0);let K=f[c];P=K.disposalType===3?m.getImageData(0,0,o,l):null,u.width=K.dims.width,u.height=K.dims.height,M.putImageData(new ImageData(new Uint8ClampedArray(K.patch),u.width,u.height),0,0),m.drawImage(u,K.dims.left,K.dims.top)}return w=H,d};return C(0),{source:d,width:o,height:l,duration:N,animated:!0,seek:async()=>{},frame:C,destroy(){d.width=u.width=1,f.length=0,P=null}}}let a=t?_.type.startsWith("video/"):/\.(mp4|webm|mov)(?:[?#]|$)/i.test(i),r=t?URL.createObjectURL(_):_,$=a?document.createElement("video"):new Image;$.crossOrigin="anonymous",$ instanceof HTMLVideoElement&&($.muted=!0,$.playsInline=!0,$.preload="auto");let s=()=>{$ instanceof HTMLVideoElement?($.pause(),$.removeAttribute("src"),$.load()):$.src="",t&&URL.revokeObjectURL(r)};try{let n=pa($,a?"loadeddata":"load",e);$.src=r,await n;let h=$ instanceof HTMLVideoElement?$.videoWidth:$.naturalWidth,T=$ instanceof HTMLVideoElement?$.videoHeight:$.naturalHeight;return{source:$,width:h,height:T,duration:$ instanceof HTMLVideoElement?$.duration:0,animated:a,async seek(A,I){if(!($ instanceof HTMLVideoElement))return;if(!Number.isFinite($.duration)||$.duration<=0)throw new Error("Video duration is unavailable.");let o=Math.max(0,Math.min($.duration-.001,A%$.duration));if(Math.abs($.currentTime-o)<.001&&$.readyState>=2)return;let l=pa($,"seeked",I);$.currentTime=o,await l},frame:()=>$,destroy:s}}catch(n){throw s(),n}}var kr=class{constructor(){this.stride=1,this.period=1/0,this.last=0,this.short=0,this.shortCount=0,this.lateRun=0,this.grace=0,this.probeAt=0,this.delay=500,this.probing=-1}tick(_,e,t){let i=this.last?_-this.last:0;if(this.last=_,i<3||i>100)return this.lateRun=0,this.stride;if(this.short+=i,++this.shortCount===8&&(this.period=Math.min(this.period,this.short/8),this.short=this.shortCount=0),!Number.isFinite(this.period))return this.stride;let a=e||i>1.25*this.period;return this.grace>0?(this.grace--,this.lateRun=0):this.lateRun=a?this.lateRun+1:0,this.probing>=0&&_-this.probing>=500&&(this.probing=-1,this.delay=500),this.lateRun>=8&&t>.4*this.period&&this.stride<4?(this.probing>=0&&(this.delay=Math.min(1e3,2*this.delay)),this.probing=-1,this.stride++,this.lateRun=0,this.grace=8,this.probeAt=_+this.delay):this.stride>1&&_>=this.probeAt&&(this.stride=1,this.lateRun=0,this.grace=8,this.probing=_,this.probeAt=_+this.delay),this.stride}reset(){this.stride=1,this.lateRun=this.grace=0,this.delay=500,this.probing=-1,this.last=0}},ga=null,ka=()=>ga??(ga=Promise.resolve().then(()=>(ri(),$i)).then(({default:_})=>_?URL.createObjectURL(new Blob([_],{type:"text/javascript"})):null,()=>null)),Te=null;function Fa(){if(Te!==null)return Te;try{Te=typeof Worker=="function"&&typeof OffscreenCanvas=="function"&&typeof createImageBitmap=="function"&&"transferToImageBitmap"in OffscreenCanvas.prototype&&!!new OffscreenCanvas(1,1).getContext("2d")}catch{Te=!1}return Te}var xa=new WeakSet;function Fr(_,e,t,i,a={width:960,height:540}){let r=null,$=Wa(t.maxDimension),[s,n]=Ve($,Math.max(2,a.width),Math.max(2,a.height)),h=navigator.hardwareConcurrency??2,T=p=>Math.max(1,Math.min(h>=8?3:h>=4?2:1,Math.floor(6e6/p))),A=T(s*n),I=s*n,o=[],l=[],E=A>Math.min(2,A)?[]:null,f=Math.max(256,Math.min(1048576,Number.isFinite(t.maxCells)?t.maxCells:12e3)),d=f,m=Math.max(.1,Math.min(8,t.pixelRatio??1)),u=()=>2*o.length,M,N=!1,w=!1,P=0,C=null,O=!1,y=!1,G="none",H=JSON.stringify(Vt(e).crop),c=null,k=null,K="",P_=!0,r_=new WeakMap,Z=0,e_=[],o_=null,u_=p=>{if(!N){for(let B of o)B.post(p);if(E?.push({message:p}),E&&E.length>4096){for(let{spares:B}of E)B?.forEach(E_=>E_.close());E=null}}},f_=p=>{w?i.error(new Error(p)):(D(),i.unavailable())},v=[],U=()=>{let p=!1;for(;e_.length&&e_[0].reply!==void 0;){let B=e_.shift();B.reply&&(v.push(B),p=!0)}for(;v.length>2;)v.shift().reply.bitmap.close();p&&i.ready()},Lt=p=>{let B=p.worker=new Worker(r);B.onmessage=E_=>{let w_=E_.data;if(N)return void(w_.type==="frame"&&w_.bitmap.close());if(w_.type==="ready")return;w_.type==="error"&&f_(w_.message);let At=e_.find(ct=>ct.seq===w_.seq);At?(At.reply=w_.type==="frame"?w_:null,w_.type==="frame"&&E&&l.push(w_.cost)>=3&&(function(ct){let h_=E;E=null;let O_=Math.min(A,T(I),Math.max(o.length,Math.ceil(ct/7)))-o.length;for(let D_=0;D_<O_;D_++){let X=pt();X.post(Et);for(let{message:k_,spares:rt}of h_)if(k_.type==="source"){let Y_=rt[D_];X.post({...k_,scene:Y_},[Y_])}else X.post(k_.type==="render"?{...k_,type:"advance"}:k_)}for(let{spares:D_}of h_)D_?.slice(Math.max(0,O_)).forEach(X=>X.close())})(l.sort((ct,h_)=>ct-h_)[1]),U()):w_.type==="frame"&&w_.bitmap.close()},B.onerror=E_=>{E_.preventDefault?.(),f_(E_.message||"The Studio worker failed.")};for(let[E_,w_]of p.waiting)B.postMessage(E_,w_);p.waiting=[]},pt=()=>{let p={worker:null,waiting:[],post(B,E_=[]){p.worker?p.worker.postMessage(B,E_):p.waiting.push([B,E_])}};return o.push(p),r&&Lt(p),p},Et={type:"init",settings:e,limits:{maxDimension:t.maxDimension,maxCells:t.maxCells},pixelRatio:m,budget:d};for(let p=Math.min(2,A);p>0;p--)pt().post(Et);ka().then(p=>{N||(p?(r=p,o.forEach(Lt)):f_("The Studio worker could not load."))});function D(){if(!N){N=!0;for(let p of o)p.worker?.terminate();for(let{spares:p}of E??[])p?.forEach(B=>B.close());for(let p of o)for(let[,B]of p.waiting)for(let E_ of B)E_.close?.();E=null;for(let p of[...e_,...v])p.reply?.bitmap.close();e_=[],v=[],c&&(c.width=c.height=1),c=k=null,r_=new WeakMap}}return{get turns(){return o.length},get busy(){return e_.length>=u()},get drawing(){return e_.length>0||v.length>0},show:()=>{let p=v.shift();return!!p?.reply&&(O=p.reply.active||v.some(E_=>E_.reply.active),G=p.reply.finish,B=p.reply.bitmap,_.width!==B.width&&(_.width=B.width),_.height!==B.height&&(_.height=B.height),M===void 0&&(M=_.getContext("bitmaprenderer"),M||(o_=_.getContext("2d"))),M?M.transferFromImageBitmap(B):(o_?.clearRect(0,0,_.width,_.height),o_?.drawImage(B,0,0),B.close()),_.dataset.studioFinish=G,w=!0,i.frame(p.time,p.reply.cost),!0);var B},render(p,B,E_,w_,At,ct){if(N||e_.length>=u())return!1;let[h_,O_]=Ke(p);if(!h_||!O_)return!1;let[D_,X]=Ve($,E_,w_);for(I=D_*X;o.length>T(I);){let V_=o.pop();V_.worker?.terminate();for(let[,st]of V_.waiting)for(let xt of st)xt.close?.();for(let st of e_)st.lane===V_&&st.reply===void 0&&(st.reply=null);U()}let k_=++P,rt=o[k_%o.length];e_.push({seq:k_,time:B,input:y,lane:rt}),y=!1;let Y_=(V_=>{let st=r_.get(V_);return st===void 0&&r_.set(V_,st=++Z),st})(p),St=()=>{if(!N){for(let V_ of o)V_.post({type:V_===rt?"render":"advance",seq:k_,time:B,width:E_,height:w_,motionTime:At});E?.push({message:{type:"advance",seq:k_,time:B,width:E_,height:w_,motionTime:At}})}},Xt=[Y_,ct.video?ct.time:0,D_,X,H].join(":");if(!P_&&Xt===K)return C?C.then(St):St(),!0;P_=!1,K=Xt;let kt=()=>{if(N)throw new DOMException("Cancelled","AbortError");return c||(c=document.createElement("canvas"),k=c.getContext("2d")),c.width!==D_&&(c.width=D_),c.height!==X&&(c.height=X),Ua(k,p,D_,X,JSON.parse(H)),Promise.all(Array.from({length:o.length+(E?A-o.length:0)},()=>createImageBitmap(c)))},Gt=p instanceof HTMLImageElement&&!xa.has(p)?p.decode().catch(()=>{}).then(()=>{xa.add(p)}):null,bt=(C??Promise.resolve()).then(()=>Gt?Gt.then(kt):kt()).then(V_=>{if(N){for(let xt of V_)xt.close();return}let st={type:"source",scene:V_[0],width:h_,height:O_,video:ct.video,time:ct.time,key:Y_};o.forEach((xt,Ft)=>xt.post({...st,scene:V_[Ft]},[V_[Ft]])),E?E.push({message:st,spares:V_.slice(o.length)}):V_.slice(o.length).forEach(xt=>xt.close()),St()},V_=>{let st=e_.find(xt=>xt.seq===k_);st&&(st.reply=null,U()),P_=!0,N||f_(V_ instanceof Error?V_.message:String(V_))});return C=bt,bt.then(()=>{C===bt&&(C=null)}),!0},pointer(p,B,E_){y=!0,u_({type:"pointer",x:p,y:B,time:E_})},leave(){y=!0,u_({type:"leave"})},configure(p){H=JSON.stringify(Vt(p).crop),u_({type:"configure",settings:p})},setBudget(p){d=Math.max(256,Math.min(f,Number.isFinite(p)?Math.round(p):f)),u_({type:"budget",cells:p})},get maxCells(){return d},setPixelRatio(p){m=Math.max(.1,Math.min(8,Number.isFinite(p)?p:1)),u_({type:"ratio",ratio:p})},get pixelRatio(){return m},get active(){return O||y||e_.some(p=>p.input)||v.some(p=>p.input||p.reply.active)},get capabilities(){return{gpuFinish:G!=="unavailable"}},invalidate(){P_=!0,u_({type:"invalidate"})},destroy:D}}async function Ga(_,e,t={}){Fa()&&ka();let i=await Da(e,t.signal);try{return Gr(_,i,t)}catch(a){throw i.destroy(),a}}function Gr(_,e,t={}){let i,a=Vt(t.settings),r=t.width??e.width,$=t.height??e.height,s=null,n=()=>Dr(_,a,t);if(Fa())try{i=s=Fr(_,a,t,{frame:function(D,p){A||(t.onFrame?.(D,p),u_(p/(s?.turns??1),P_()&&(e.animated||la(a))),M=i.active,N||M||I||s?.drawing?K():H()&&(I=!0,K()))},ready:()=>K(),unavailable(){let D=i.maxCells,p=i.pixelRatio;s=null,i=n(),i.setBudget(D),i.setPixelRatio(p),I=!0,K()},error:f_},{width:r,height:$})}catch{s=null,i=n()}else i=n();let h=new er,T=0,A=!1,I=!0,o=!1,l=!0,E=0,f=0,d=0,m=0,u=-1,M=!1,N=!1,w=t.adaptive!==!1,P=0,C=0,O=0,y=0,G=i.maxCells,H=()=>!(i.maxCells>=G)&&(i.setBudget(G),t.onQualityChange?.(i.maxCells),O=y=C=P=0,!0),c=matchMedia("(prefers-reduced-motion: reduce)"),k=e.source instanceof HTMLVideoElement?e.source:null,K=()=>{A||T||!l||document.hidden||(T=requestAnimationFrame(Z))},P_=()=>!o&&!c.matches&&l&&!document.hidden,r_=()=>{k&&(k.loop=!0,P_()?k.play().catch(()=>{o=!0,I=!0,K()}):k.pause()),d=0,I=!0,K()};function Z(D){if(T=0,A||!l||document.hidden)return;let p=s?.show()??!1;p&&s.drawing&&K();let B=P_();B&&(E+=d?Math.min(.1,(D-d)/1e3):0),d=D;let E_=la(a),w_=B&&(e.animated||E_),At=k?.getVideoPlaybackQuality?.().totalVideoFrames??-1,ct=!k||At<0||At!==u,h_=1e3/Math.max(1,Math.min(60,t.fps??60))-.5,O_=I||(i.active?s||D-m>=Math.max(h_,2*C):M)||w_&&(ct||E_)&&D-m>=h_;if(s&&(e_.tick(D,i.active&&e_.stride===1&&!p&&s.drawing,C),o_++),O_&&s&&!I&&o_%e_.stride)N=!0;else if(O_&&s)if(s.busy)N=!0;else{e.animated&&!k&&s.invalidate();let[D_,X]=aa(r,$,a);f=h.update(E,a.motion.type,a.motion.speed);let k_=k?.currentTime??E;(s.render(e.frame(k_),k_,D_,X,f,{video:!!k,time:At})||I)&&(I=!1,m=D,N=!1,u=At)}else if(O_){let D_=performance.now();try{e.animated&&!k&&i.invalidate();let[X,k_]=aa(r,$,a);f=h.update(E,a.motion.type,a.motion.speed),i.render(e.frame(k?.currentTime??E),E,X,k_,f);let rt=performance.now()-D_;t.onFrame?.(k?.currentTime??E,rt),u_(rt,w_)}catch(X){f_(X)}I=!1,m=D,M=i.active,u=At}B&&(w_||i.active||N)?K():w_||i.active||s?.drawing||!H()||(I=!0,K())}let e_=new kr,o_=0;function u_(D,p){if(C=C?.9*C+.1*D:D,++P>20&&w&&(p||i.active)){let B=1e3/Math.max(1,Math.min(60,t.fps??60));O=C>1.1*B?O+1:0,y=C<.5*B?y+1:0,O>=20&&i.maxCells>3e3?(i.setBudget(Math.max(3e3,.8*i.maxCells)),t.onQualityChange?.(i.maxCells),O=0,C=0):y>=30&&i.maxCells<G&&(i.setBudget(Math.min(G,1.25*i.maxCells)),t.onQualityChange?.(i.maxCells),y=0,C=0)}}function f_(D){o=!0,t.onError?.(D instanceof Error?D:new Error(String(D)))}let v=D=>{if(!P_())return;i.active||e_.reset();let p=_.getBoundingClientRect();i.pointer((D.clientX-p.left)/p.width,(D.clientY-p.top)/p.height,D.timeStamp),K()},U=()=>{i.leave(),K()},Lt=D=>{D.pointerType==="touch"&&U()},pt=new IntersectionObserver(([D])=>{l=D.isIntersecting,r_()});pt.observe(_),_.addEventListener("pointermove",v),_.addEventListener("pointerup",Lt),_.addEventListener("pointerleave",U),_.addEventListener("pointercancel",U),document.addEventListener("visibilitychange",r_),c.addEventListener("change",r_);let Et=()=>{A||(A=!0,cancelAnimationFrame(T),pt.disconnect(),_.removeEventListener("pointermove",v),_.removeEventListener("pointerup",Lt),_.removeEventListener("pointerleave",U),_.removeEventListener("pointercancel",U),document.removeEventListener("visibilitychange",r_),c.removeEventListener("change",r_),t.signal?.removeEventListener("abort",Et),i.destroy(),e.destroy())};if(t.signal?.addEventListener("abort",Et,{once:!0}),t.signal?.aborted)throw Et(),new DOMException("Cancelled","AbortError");return r_(),{canvas:_,media:e,update(D){a=Lr(a,D),i.configure(a),I=!0,K()},resize(D,p,B){B!==void 0&&i.setPixelRatio(B),r=Math.max(2,D),$=Math.max(2,p),I=!0,K()},pause(D=!0){o=D,r_()},async seek(D){E=Math.max(0,D),await e.seek(E),i.invalidate(),I=!0,K()},redraw(){i.invalidate(),I=!0,K()},get time(){return k?.currentTime??E},get settings(){return Vt(a)},get motionTime(){return f},get paused(){return o||c.matches},setAdaptive(D){w=D,P=O=C=0},setBudget(D){i.setBudget(D),G=i.maxCells,O=y=C=P=0,t.onQualityChange?.(i.maxCells),I=!0,K()},get pixelRatio(){return i.pixelRatio},get maxCells(){return i.maxCells},get capabilities(){return i.capabilities},destroy:Et}}var Br={Standard:()=>Promise.resolve().then(()=>(ni(),si)),Slant:()=>Promise.resolve().then(()=>(hi(),oi)),Small:()=>Promise.resolve().then(()=>(Ti(),li)),Big:()=>Promise.resolve().then(()=>(Ei(),Li)),Banner:()=>Promise.resolve().then(()=>(ci(),Ai)),Block:()=>Promise.resolve().then(()=>(di(),Ii)),Bubble:()=>Promise.resolve().then(()=>(fi(),ui)),Digital:()=>Promise.resolve().then(()=>(Mi(),mi)),Doom:()=>Promise.resolve().then(()=>(pi(),Ri)),Lean:()=>Promise.resolve().then(()=>(xi(),gi)),Mini:()=>Promise.resolve().then(()=>(Ci(),Ni)),Script:()=>Promise.resolve().then(()=>(bi(),Si)),Shadow:()=>Promise.resolve().then(()=>(yi(),vi)),Speed:()=>Promise.resolve().then(()=>(wi(),Pi)),Starwars:()=>Promise.resolve().then(()=>(Hi(),Oi)),Stop:()=>Promise.resolve().then(()=>(Ui(),Wi)),Straight:()=>Promise.resolve().then(()=>(ki(),Di)),Thin:()=>Promise.resolve().then(()=>(Gi(),Fi)),ThreeD:()=>Promise.resolve().then(()=>(Yi(),Bi)),Univers:()=>Promise.resolve().then(()=>(Xi(),Vi)),Wavy:()=>Promise.resolve().then(()=>(qi(),Ki))},_s=Object.keys(Br);var je=document.querySelector(".rover-preview"),Ya=je.querySelector("canvas"),qe=je.querySelector("img"),Qe=matchMedia("(prefers-reduced-motion: reduce)"),ze=!1,Ba=!1,Va=!1,Se,Yr={version:1,aspectRatio:"original",style:"dots",cellSize:7,charset:" .:-=+*#%@",colorMode:"source",ink:"#e6e3da",print:{density:1,weight:1,angle:-35,roughness:.35,invert:!1,secondaryInk:"#ec6752",registration:.2,seed:7},warps:[],warpEdge:"clamp",crop:{x:.5,y:.5,zoom:1,rotation:0},backdrop:{mode:"transparent",opacity:0},color:{brightness:.05,contrast:1.2,saturation:1.2,levels:"auto"},dither:{algorithm:"atkinson",palette:"original",colors:["#080808","#e6e3da"],amount:1,scale:4,threshold:.5,motion:"none",speed:1,direction:45,colorSpace:"rgb"},mask:{enabled:!1,invert:!1,shapes:[]},lights:[],effects:{characterBloom:0},motion:{type:"none",speed:1,amount:1},hover:{effect:"trail",strength:.8,radius:.42,edgeSafe:!1}};function ie(){Se?.pause(!ze||Qe.matches||document.body.classList.contains("motion-off")||document.hidden)}async function Vr(){let _=await Ga(Ya,qe.src,{settings:Yr,maxDimension:960});if(Va){_.destroy();return}Se=_,Se.redraw(),qe.hidden=!0,ie()}var Xa=new IntersectionObserver(([_])=>{ze=_.isIntersecting,ze&&!Ba&&(Ba=!0,Vr().catch(()=>{Ya.hidden=!0,qe.hidden=!1})),ie()});Xa.observe(je);var Ka=new MutationObserver(ie);Ka.observe(document.body,{attributes:!0,attributeFilter:["class"]});Qe.addEventListener("change",ie);document.addEventListener("visibilitychange",ie);window.addEventListener("pagehide",_=>{_.persisted||(Va=!0,Xa.disconnect(),Ka.disconnect(),Qe.removeEventListener("change",ie),document.removeEventListener("visibilitychange",ie),Se?.destroy())});
