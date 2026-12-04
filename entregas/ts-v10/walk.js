/* El Tesoro del Sir Drake · walk: real photos turned into 3D with a depth map, camera walks forward. No libraries. */
(()=>{
const sec=document.getElementById('walk');if(!sec)return;
const stage=sec.querySelector('.wstage'),cv=document.getElementById('wcv');
const STOPS=[...sec.querySelectorAll('.wcap')].map(el=>({el,img:el.dataset.img,dolly:+(el.dataset.d||.34),fy:+(el.dataset.fy||.5),ex:+(el.dataset.ex||1)}));
const N=STOPS.length,TAIL=.55;
const dots=[...sec.querySelectorAll('.wdot')],bar=sec.querySelector('.wbar i'),playBtn=document.getElementById('wplay');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const easeIO=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;

/* ---------- WebGL ---------- */
let gl=null;
try{gl=cv.getContext('webgl',{antialias:true,alpha:false,premultipliedAlpha:false,powerPreference:'high-performance'})}catch(e){}
const okGL=gl&&gl.getParameter(gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS)>0&&gl.getExtension('OES_standard_derivatives')!==null;
let cvs=cv;function to2D(){sec.classList.add('nogl');const n=cv.cloneNode();cv.replaceWith(n);cvs=n}
if(!okGL)to2D();

const VS=`
attribute vec2 a;
uniform sampler2D uD;uniform vec2 uSize;uniform vec3 uCam;uniform vec2 uLook;uniform float uAsp,uF,uNear;
varying vec2 vUv;varying float vZ;
void main(){
  vUv=a;
  float d=texture2D(uD,a).r;
  float Z=1.0/(uNear+(1.0-uNear)*d);
  vec3 p=vec3((a.x-0.5)*uSize.x*Z,(0.5-a.y)*uSize.y*Z,-Z)-uCam;
  float cy=cos(uLook.x),sy=sin(uLook.x);p.xz=vec2(cy*p.x+sy*p.z,-sy*p.x+cy*p.z);
  float cp=cos(uLook.y),sp=sin(uLook.y);p.yz=vec2(cp*p.y-sp*p.z,sp*p.y+cp*p.z);
  vZ=-p.z;
  float w=-p.z;
  gl_Position=vec4(p.x*uF/uAsp,p.y*uF,w*1.002-0.1002,w);
}`;
const FS=`
#extension GL_OES_standard_derivatives : enable
precision highp float;
uniform sampler2D uT;uniform float uA,uV,uWarm,uEx;uniform vec2 uRes;
varying vec2 vUv;varying float vZ;
void main(){
  vec3 c=texture2D(uT,vUv).rgb;c=1.0-pow(1.0-min(c*uEx,1.0),vec3(1.0));c=pow(c,vec3(1.0/(0.85+0.15*uEx)));
  float st=clamp(length(vec2(dFdx(vZ),dFdy(vZ)))/vZ*14.0,0.0,1.0);
  c=mix(c,c*0.86,st);
  vec2 q=gl_FragCoord.xy/uRes-0.5;
  c*=1.0-uV*dot(q,q)*1.25;
  c=mix(c,c*vec3(1.04,1.0,0.94),uWarm);
  gl_FragColor=vec4(c,uA);
}`;
let prog,buf,ibuf,icount,U={};
function sh(t,s){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(o);return o}
function initGL(){
  prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,VS));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(prog);
  if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw gl.getProgramInfoLog(prog);
  gl.useProgram(prog);
  const G=192,v=[],ix=[];
  for(let j=0;j<=G;j++)for(let i=0;i<=G;i++)v.push(i/G,j/G);
  for(let j=0;j<G;j++)for(let i=0;i<G;i++){const a=j*(G+1)+i,b=a+1,c=a+G+1,d=c+1;ix.push(a,c,b,b,c,d)}
  buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);
  const ext=gl.getExtension('OES_element_index_uint');
  ibuf=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ibuf);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ext?new Uint32Array(ix):new Uint16Array(ix),gl.STATIC_DRAW);
  U.type=ext?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT;icount=ix.length;
  if(!ext){/* 16-bit fallback: smaller grid */icount=0}
  const loc=gl.getAttribLocation(prog,'a');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
  ['uD','uT','uSize','uCam','uLook','uAsp','uF','uNear','uA','uV','uWarm','uRes','uEx'].forEach(n=>U[n]=gl.getUniformLocation(prog,n));
  gl.uniform1i(U.uT,0);gl.uniform1i(U.uD,1);
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
  if(!ext){/* rebuild small grid with 16-bit indices */
    const g=120,v2=[],i2=[];for(let j=0;j<=g;j++)for(let i=0;i<=g;i++)v2.push(i/g,j/g);
    for(let j=0;j<g;j++)for(let i=0;i<g;i++){const a=j*(g+1)+i,b=a+1,c=a+g+1,d=c+1;i2.push(a,c,b,b,c,d)}
    gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v2),gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ibuf);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(i2),gl.STATIC_DRAW);
    gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);icount=i2.length;
  }
}
function tex(img){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t}
function loadImg(src){return new Promise((res,rej)=>{let n=0;const go=()=>{const i=new Image();i.decoding='async';i.onload=()=>res(i);i.onerror=()=>{if(++n<4)setTimeout(go,600*n);else rej(src)};i.src=src};go()})}
const cache=new Array(N);
function want(i){if(i<0||i>=N||cache[i])return;const s=STOPS[i];
  cache[i]={ready:false};
  Promise.all([loadImg('assets/walk/'+s.img+'.jpg?v=hd'),loadImg('assets/walk/'+s.img+'_d.png')]).then(([im,dm])=>{
    cache[i]={ready:true,w:im.naturalWidth,h:im.naturalHeight,im,t:okGL?tex(im):null,d:okGL?tex(dm):null};
    if(i===0)sec.classList.add('ready');need=true;
  }).catch(()=>{cache[i]=null})}

/* ---------- size ---------- */
let W=1,H=1,dpr=1,need=true;
function resize(){dpr=Math.min(devicePixelRatio||1,window.innerWidth<700?1.75:1.5);W=stage.clientWidth;H=stage.clientHeight;
  cvs.width=Math.round(W*dpr);cvs.height=Math.round(H*dpr);if(mcv){mcv.width=Math.round(W*Math.min(dpr,1.25)*.6);mcv.height=Math.round(H*Math.min(dpr,1.25)*.6)}need=true}
addEventListener('resize',resize);

/* ---------- progress from scroll ---------- */
let target=0,shown=0;
function readScroll(){const r=sec.getBoundingClientRect();const total=sec.offsetHeight-innerHeight;
  const f=clamp(-r.top/Math.max(1,total),0,1);target=f*(N-1+TAIL);}
addEventListener('scroll',()=>{readScroll();need=true},{passive:true});

/* pointer look */
let lx=0,ly=0,tx=0,ty=0;
stage.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=stage.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*.05;ty=((e.clientY-r.top)/r.height-.5)*.03;need=true});
stage.addEventListener('pointerleave',()=>{tx=ty=0;need=true});

/* ---------- auto walk (for presentations) ---------- */
let auto=false,autoT0=0,autoP0=0;const SPEED=1/5.2; /* stops per second */
function setAuto(v){auto=v;playBtn.setAttribute('aria-pressed',v);playBtn.classList.toggle('on',v);
  if(v){if(shown>=N-1+TAIL-.05){scrollToP(0,true);shown=target=0}autoT0=performance.now();autoP0=shown;need=true}}
playBtn&&playBtn.addEventListener('click',()=>{if(!auto){const r=sec.getBoundingClientRect();if(Math.abs(r.top)>4&&(r.top>0||r.bottom<innerHeight)){scrollToP(shown,true)}}setAuto(!auto)});
['wheel','touchstart','keydown'].forEach(ev=>addEventListener(ev,e=>{if(auto&&!(e.target&&e.target.closest&&e.target.closest('#wplay')))setAuto(false)},{passive:true}));
function scrollToP(p,instant){const total=sec.offsetHeight-innerHeight;const y=sec.getBoundingClientRect().top+scrollY+p/(N-1+TAIL)*total;
  window.scrollTo({top:y,behavior:instant?'instant':'smooth'})}
dots.forEach((d,i)=>d.addEventListener('click',()=>{setAuto(false);scrollToP(i)}));

/* ---------- motes (fireflies / dust) ---------- */
const mcv=document.getElementById('wmotes'),mx=mcv&&mcv.getContext('2d');
const motes=Array.from({length:14},(_,i)=>({x:Math.random(),y:Math.random(),z:.3+Math.random()*1.4,s:Math.random()*6.28,r:.6+Math.random()*1.6}));

/* ---------- render ---------- */
let visible=false,last=performance.now();
new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible){want(0);want(1);need=true;loop()}},{rootMargin:'200px'}).observe(sec);
let raf=0;
function loop(){if(raf)return;raf=requestAnimationFrame(frame)}
function camZ(s,tau){return s.dolly*(W<H?.55:1)*(.16-1.16*clamp((tau+.16)/1.16,0,1))}
function frame(now){raf=0;const dt=Math.min(.05,(now-last)/1000);last=now;
  if(auto){const p=autoP0+(now-autoT0)/1000*SPEED;if(p>=N-1+TAIL){scrollToP(N-1+TAIL,true);setAuto(false)}else{scrollToP(p,true)}}
  readScroll();
  const k=reduce?1:1-Math.exp(-dt*7);
  shown=lerp(shown,target,k);if(Math.abs(shown-target)<1e-4)shown=target;
  lx=lerp(lx,tx,1-Math.exp(-dt*3));ly=lerp(ly,ty,1-Math.exp(-dt*3));
  const i0=clamp(Math.floor(shown),0,N-1);
  for(let j=i0-1;j<=i0+2;j++)want(j);
  /* UI */
  const active=clamp(Math.floor(shown+.2),0,N-1);
  STOPS.forEach((s,i)=>{const tau=shown-i;const a=ss(-.32,-.08,tau)*(1-ss(.62,.8,tau))+(i===N-1?ss(-.32,-.08,tau):0);
    s.el.style.opacity=Math.min(1,a).toFixed(3);s.el.style.transform=`translate3d(0,${((1-Math.min(1,a))*18).toFixed(1)}px,0)`;s.el.classList.toggle('on',a>.5)});
  dots.forEach((d,i)=>d.setAttribute('aria-current',i===active?'step':'false'));
  if(bar)bar.style.transform=`scaleX(${(shown/(N-1+TAIL)).toFixed(4)})`;
  sec.style.setProperty('--wp',shown.toFixed(3));
  if(okGL&&gl)drawGL(); else draw2D();
  drawMotes(dt);
  const moving=Math.abs(shown-target)>1e-4||Math.abs(lx-tx)>1e-4||Math.abs(ly-ty)>1e-4||auto;
  if(visible&&(moving||need||mx))raf=requestAnimationFrame(frame);
  need=false;
}
function fit(c){ /* size of image plane at Z=1 so it covers the view with margin */
  const asp=W/H,F=1/Math.tan(.5*(W<H?62:50)*Math.PI/180);
  const vh=2/F,vw=vh*asp,ia=c.w/c.h;let sw,sh;
  if(ia>vw/vh){sh=vh*1.12;sw=sh*ia}else{sw=vw*1.12;sh=sw/ia}
  return {F,asp,sw,sh}}
function drawGL(){
  gl.viewport(0,0,cv.width,cv.height);gl.clearColor(.063,.094,.059,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.uniform2f(U.uRes,cv.width,cv.height);
  const list=[];for(let i=0;i<N;i++){const tau=shown-i;if(tau>-.18&&(tau<1.02||i===N-1))list.push(i)}
  list.forEach((i,n)=>{const c=cache[i];if(!c||!c.ready)return;const s=STOPS[i],tau=shown-i;
    let a=i===0?1:ss(-.17,-.01,tau);if(n===0)a=1;
    const f=fit(c);
    gl.uniform1f(U.uF,f.F);gl.uniform1f(U.uAsp,f.asp);gl.uniform2f(U.uSize,f.sw,f.sh);gl.uniform1f(U.uNear,.24);
    const z=camZ(s,tau);
    gl.uniform3f(U.uCam,0,(s.fy-.5)*-.06,z);gl.uniform2f(U.uLook,lx,ly);
    gl.uniform1f(U.uA,a);gl.uniform1f(U.uV,.55);gl.uniform1f(U.uWarm,.35);gl.uniform1f(U.uEx,s.ex);
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,c.t);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,c.d);
    if(n>0)gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.drawElements(gl.TRIANGLES,icount,U.type,0)});
}
/* 2D fallback: Ken Burns zoom */
let ctx2=null;
function draw2D(){if(!ctx2){ctx2=cvs.getContext('2d');if(!ctx2)return}const cv=cvs;ctx2.fillStyle='#0e2520';ctx2.fillRect(0,0,cv.width,cv.height);
  for(let i=0;i<N;i++){const tau=shown-i;if(tau<=-.18||tau>=1.02)continue;const c=cache[i];if(!c||!c.ready)continue;
    const a=i===0?1:ss(-.17,-.01,tau);const z=1+.16*clamp((tau+.17)/1.17,0,1);
    const s=Math.max(cv.width/c.w,cv.height/c.h)*z;ctx2.globalAlpha=a;
    ctx2.drawImage(c.im,(cv.width-c.w*s)/2,(cv.height-c.h*s)/2,c.w*s,c.h*s)}ctx2.globalAlpha=1}
function drawMotes(dt){if(!mx)return;const w=mcv.width,h=mcv.height;
  mx.clearRect(0,0,w,h);const t=performance.now()/1000;const night=STOPS[clamp(Math.round(shown),0,N-1)].el.dataset.night;
  mx.globalCompositeOperation='lighter';
  motes.forEach(m=>{const zz=m.z;const y=((m.y-shown*.35/zz-t*.004*zz)%1+1)%1,x=(m.x+Math.sin(t*.3+m.s)*.01+lx*.4/zz+1)%1;
    const px=x*w,py=y*h,r=m.r*(w/700+.6)*(1.4/zz);const fl=.45+.55*Math.sin(t*1.7+m.s*3);
    const g=mx.createRadialGradient(px,py,0,px,py,r*5);const col=night?'255,214,120':'255,246,214';
    g.addColorStop(0,`rgba(${col},${(.3*fl*(night?.8:.4)).toFixed(3)})`);g.addColorStop(1,`rgba(${col},0)`);
    mx.fillStyle=g;mx.beginPath();mx.arc(px,py,r*5,0,6.283);mx.fill()})}

resize();readScroll();shown=target;
if(okGL){try{initGL()}catch(e){console.warn(e);sec.classList.add('nogl')}}
})();
