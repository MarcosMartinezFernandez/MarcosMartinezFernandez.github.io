// What is a COF?: fluorinated monomers float; "Crystallise" assembles them into a layered imine COF that keeps turning
(()=>{
const cv=document.getElementById('crystal'); if(!cv)return;
const btn=document.getElementById('crystallise'), say=document.getElementById('crystal-state');
const gl=cv.getContext('webgl2',{antialias:true,premultipliedAlpha:true});
if(!gl){cv.hidden=true;btn.hidden=true;document.getElementById('crystal-fallback').hidden=false;return;}
const MONO={"node":{"atoms":[[1.39,0.0,0.0,0.52,0],[0.695,1.204,0.0,0.52,0],[-0.695,1.204,0.0,0.52,0],[-1.39,0.0,0.0,0.52,0],[-0.695,-1.204,0.0,0.52,0],[0.695,-1.204,0.0,0.52,0],[1.235,2.139,0.0,0.3,0],[-2.47,0.0,0.0,0.3,0],[1.235,-2.139,0.0,0.3,0],[2.88,0.0,0.0,0.52,0],[3.575,0.986,0.69,0.52,0],[4.965,0.986,0.69,0.52,0],[5.66,0.0,0.0,0.52,0],[4.965,-0.986,-0.69,0.52,0],[3.575,-0.986,-0.69,0.52,0],[2.905,1.937,1.356,0.46,0],[5.635,1.937,1.356,0.46,0],[5.635,-1.937,-1.356,0.46,0],[2.905,-1.937,-1.356,0.46,0],[7.06,0.0,0.0,0.54,0],[7.56,0.866,0.0,0.3,1],[7.56,-0.866,0.0,0.3,1],[-1.44,2.494,0.0,0.52,0],[-2.641,2.603,0.69,0.52,0],[-3.336,3.807,0.69,0.52,0],[-2.83,4.902,0.0,0.52,0],[-1.629,4.793,-0.69,0.52,0],[-0.934,3.589,-0.69,0.52,0],[-3.13,1.547,1.356,0.46,0],[-4.495,3.912,1.356,0.46,0],[-1.14,5.848,-1.356,0.46,0],[0.225,3.484,-1.356,0.46,0],[-3.53,6.114,0.0,0.54,0],[-4.53,6.114,0.0,0.3,2],[-3.03,6.98,0.0,0.3,2],[-1.44,-2.494,0.0,0.52,0],[-0.934,-3.589,0.69,0.52,0],[-1.629,-4.793,0.69,0.52,0],[-2.83,-4.902,-0.0,0.52,0],[-3.336,-3.807,-0.69,0.52,0],[-2.641,-2.603,-0.69,0.52,0],[0.225,-3.484,1.356,0.46,0],[-1.14,-5.848,1.356,0.46,0],[-4.495,-3.912,-1.356,0.46,0],[-3.13,-1.547,-1.356,0.46,0],[-3.53,-6.114,0.0,0.54,0],[-3.03,-6.98,0.0,0.3,3],[-4.53,-6.114,0.0,0.3,3]],"bonds":[[0,1,0],[1,2,0],[2,3,0],[3,4,0],[4,5,0],[5,0,0],[1,6,0],[3,7,0],[5,8,0],[0,9,0],[9,10,0],[10,11,0],[11,12,0],[12,13,0],[13,14,0],[14,9,0],[10,15,0],[11,16,0],[13,17,0],[14,18,0],[12,19,0],[19,20,1],[19,21,1],[2,22,0],[22,23,0],[23,24,0],[24,25,0],[25,26,0],[26,27,0],[27,22,0],[23,28,0],[24,29,0],[26,30,0],[27,31,0],[25,32,0],[32,33,2],[32,34,2],[4,35,0],[35,36,0],[36,37,0],[37,38,0],[38,39,0],[39,40,0],[40,35,0],[36,41,0],[37,42,0],[39,43,0],[40,44,0],[38,45,0],[45,46,3],[45,47,3]]},"link":{"atoms":[[-1.39,0.0,0.0,0.52,0],[-0.695,1.131,0.412,0.52,0],[0.695,1.131,0.412,0.52,0],[1.39,0.0,0.0,0.52,0],[0.695,-1.131,-0.412,0.52,0],[-0.695,-1.131,-0.412,0.52,0],[-1.365,2.222,0.809,0.46,0],[1.365,2.222,0.809,0.46,0],[1.365,-2.222,-0.809,0.46,0],[-1.365,-2.222,-0.809,0.46,0],[-2.87,0.0,0.0,0.52,0],[-3.475,-1.048,0.0,0.52,4],[-3.415,0.944,0.0,0.3,0],[2.87,0.0,0.0,0.52,0],[3.475,1.048,0.0,0.52,4],[3.415,-0.944,0.0,0.3,0],[-3.51,-1.109,0.0,0,0],[3.51,1.109,0.0,0,0]],"bonds":[[0,1,0],[1,2,0],[2,3,0],[3,4,0],[4,5,0],[5,0,0],[1,6,0],[2,7,0],[4,8,0],[5,9,0],[0,10,0],[10,11,4],[10,12,0],[3,13,0],[13,14,4],[13,15,0],[10,16,5],[13,17,5]]},"water":{"atoms":[[0.0,0.0,0.0,0.52,0],[0.76,0.59,0.0,0.3,0],[-0.76,0.59,0.0,0.3,0]],"bonds":[[0,1,0],[0,2,0]]}};
const RAD=Math.PI/180, D=2*Math.hypot(10.56,1.11), DELTA=Math.atan2(1.11,10.56), small=cv.clientWidth<520;
const N=small?3:4, LAYERS=small?3:4, C=4.6;
// ---------- shaders: same holographic glass as the rest of the page ----------
const LOOK=`
vec3 pal(float t){vec3 P[6]=vec3[6](vec3(1.,.54,.82),vec3(1.,.86,.45),vec3(.60,.93,.48),vec3(.34,.90,.86),vec3(.46,.70,1.),vec3(.77,.55,1.));
  t=fract(t)*6.;int i=int(t);return mix(P[i%6],P[(i+1)%6],fract(t));}
vec4 look(vec3 n,float hue,float depth){
  vec3 l=normalize(vec3(-.48,.6,.64)),h=normalize(l+vec3(0,0,1));
  float nz=max(n.z,0.),diff=max(dot(n,l),0.),f=1.-nz,nh=max(dot(n,h),0.),spec=pow(nh,60.),rim=pow(f,2.2);
  float ph=.95*f+.38*n.x-.30*n.y+hue;
  vec3 c=pal(ph),c2=pal(ph+.42);
  vec3 col=(c*c*.68+c*.32)*(.66+.38*diff)*(1.-.45*rim)+c2*rim*.6+pow(nh,14.)*.2+spec*.9;
  col=mix(col,vec3(1.,.99,.97),depth*.5);            // far atoms fade into the paper
  float a=(.82+.16*f+spec*.3)*(1.-depth*.3);
  a=min(a,1.);return vec4(clamp(col,0.,1.)*a,a);}`;
const HEAD=`#version 300 es
precision highp float;
uniform mat3 uR,uView; uniform vec3 uT,uArm; uniform vec2 uScale; uniform float uLeave,uDepth,uHue;
float factor(float flag){ // 1-3: amine H of that arm, 4: aldehyde O (both leave as water), 5: new C=N bond
  if(flag<.5)return 1.; if(flag<3.5){float linked=flag<1.5?uArm.x:flag<2.5?uArm.y:uArm.z;return 1.-linked*uLeave;}
  return flag<4.5?1.-uLeave:uLeave;}
vec3 toView(vec3 p){return uView*(uR*p+uT);}`;
const SPHERE_V=HEAD+`
layout(location=0) in vec2 q; layout(location=1) in vec4 atom; layout(location=2) in float flag;
out vec2 vq; out float vz,vr,vh;
void main(){float r=atom.w*factor(flag);vec3 c=toView(atom.xyz);vq=q;vz=c.z;vr=r;vh=uHue;
  gl_Position=vec4((c.xy+q*r)*uScale,-c.z/uDepth,1.);}`;
const SPHERE_F=`#version 300 es
precision highp float; uniform float uDepth,uFog; in vec2 vq; in float vz,vr,vh; out vec4 o;`+LOOK+`
void main(){float d=dot(vq,vq);if(d>1.||vr<.01)discard;vec3 n=vec3(vq,sqrt(1.-d));float z=vz+n.z*vr;
  gl_FragDepth=clamp(.5-.5*z/uDepth,0.,1.);o=look(n,vh+vq.x*.05,clamp(.5-z/uFog,0.,1.));}`;
const STICK_V=HEAD+`
layout(location=0) in vec3 m; layout(location=1) in vec3 a; layout(location=2) in vec3 b; layout(location=3) in vec2 rf;
out vec3 vn; out float vz,vh;
void main(){vec3 A=toView(a),B=toView(b),w=normalize(B-A),u=normalize(cross(w,abs(w.z)<.9?vec3(0,0,1):vec3(1,0,0))),v=cross(w,u);
  float f=factor(rf.y);vec3 n=u*m.x+v*m.y,p=mix(A,B,m.z)+n*rf.x*(f>.02?f:0.);vn=n;vz=p.z;vh=uHue;gl_Position=vec4(p.xy*uScale,-p.z/uDepth,1.);
  if(f<=.02)gl_Position=vec4(2.,2.,2.,1.);}`;
const STICK_F=`#version 300 es
precision highp float; uniform float uDepth,uFog; in vec3 vn; in float vz,vh; out vec4 o;`+LOOK+`
void main(){gl_FragDepth=clamp(.5-.5*vz/uDepth,0.,1.);o=look(normalize(vn),vh,clamp(.5-vz/uFog,0.,1.));}`;
function program(v,f){const p=gl.createProgram();
  for(const [t,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const sh=gl.createShader(t);gl.shaderSource(sh,s);gl.compileShader(sh);
    if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(sh));gl.attachShader(p,sh);}
  gl.linkProgram(p);const u={};for(const n of ['uR','uView','uT','uArm','uScale','uLeave','uDepth','uHue','uFog'])u[n]=gl.getUniformLocation(p,n);return{p,u};}
const sp=program(SPHERE_V,SPHERE_F), st=program(STICK_V,STICK_F);
function vao(mesh,msize,inst,layout,stride){const v=gl.createVertexArray();gl.bindVertexArray(v);
  const buf=d=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.STATIC_DRAW);};
  buf(mesh);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,msize,gl.FLOAT,false,0,0);
  buf(inst);let off=0;layout.forEach((n,i)=>{gl.enableVertexAttribArray(i+1);gl.vertexAttribPointer(i+1,n,gl.FLOAT,false,stride*4,off*4);gl.vertexAttribDivisor(i+1,1);off+=n;});
  return v;}
const quad=[-1,-1,1,-1,-1,1,-1,1,1,-1,1,1], tube=[];
for(let k=0;k<8;k++){const p=a=>[Math.cos(a),Math.sin(a)],a=p(k*Math.PI/4),b=p((k+1)*Math.PI/4);
  tube.push(...a,0,...b,0,...a,1, ...a,1,...b,0,...b,1);}
const FAT=1.55;
function shape(m){ // m: atoms [x,y,z,radius,flag], bonds [i,j,flag]; extra bonds [x1..z2,flag]
  const atoms=m.atoms.flatMap(a=>[a[0],a[1],a[2],a[3]*FAT,a[4]]);
  const sticks=m.bonds.flatMap(([i,j,f])=>[...m.atoms[i].slice(0,3),...m.atoms[j].slice(0,3),.4,f]);
  return{s:vao(quad,2,atoms,[4,1],5),ns:m.atoms.length,t:vao(tube,3,sticks,[3,3,2],8),nt:m.bonds.length};}
const SHAPE={node:shape(MONO.node),link:shape(MONO.link),water:shape(MONO.water)};
// ---------- quaternions ----------
const qz=a=>[0,0,Math.sin(a/2),Math.cos(a/2)];
function qrand(){const u=Math.random(),v=Math.random()*6.232,w=Math.random()*6.232,a=Math.sqrt(1-u),b=Math.sqrt(u);return[a*Math.sin(v),a*Math.cos(v),b*Math.sin(w),b*Math.cos(w)];}
function slerp(a,b,t){let d=a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3];if(d<0){b=b.map(x=>-x);d=-d;}
  if(d>.9995){const r=a.map((x,i)=>x+(b[i]-x)*t),l=Math.hypot(...r);return r.map(x=>x/l);}
  const th=Math.acos(d),s=Math.sin(th);return a.map((x,i)=>(x*Math.sin((1-t)*th)+b[i]*Math.sin(t*th))/s);}
const mat=([x,y,z,w])=>[1-2*(y*y+z*z),2*(x*y+z*w),2*(x*z-y*w), 2*(x*y-z*w),1-2*(x*x+z*z),2*(y*z+x*w), 2*(x*z+y*w),2*(y*z-x*w),1-2*(x*x+y*y)];
const apply=(m,p)=>[m[0]*p[0]+m[3]*p[1]+m[6]*p[2],m[1]*p[0]+m[4]*p[1]+m[7]*p[2],m[2]*p[0]+m[5]*p[1]+m[8]*p[2]];
// ---------- the crystal: hexagonal imine net, AA stacked ----------
const a1=[Math.sqrt(3)*D,0], a2=[Math.sqrt(3)*D/2,1.5*D], dir=t=>[Math.cos(t*RAD),Math.sin(t*RAD)];
const units=[];
for(let l=0;l<LAYERS;l++){const z=(l-(LAYERS-1)/2)*C;
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){
    const A=[i*a1[0]+j*a2[0],i*a1[1]+j*a2[1]], B=[A[0],A[1]-D];
    const up=j+1<N, down=j>0;
    units.push({shape:'node',to:[...A,z],q:qz(30*RAD-DELTA),arm:[+up,+(up&&i>0),1]});
    units.push({shape:'node',to:[...B,z],q:qz(210*RAD-DELTA),arm:[+down,+(down&&i+1<N),1]});
    for(const [on,ang] of [[true,270],[up,30],[up&&i>0,150]]) if(on){const u=dir(ang);
      units.push({shape:'link',to:[A[0]+D/2*u[0],A[1]+D/2*u[1],z],q:qz(ang*RAD-DELTA),arm:[0,0,0]});}
  }
}
const mid=[0,1,2].map(k=>units.reduce((s,u)=>s+u.to[k],0)/units.length);
units.forEach(u=>u.to=u.to.map((x,k)=>x-mid[k]));
const R=Math.max(...units.map(u=>Math.hypot(u.to[0],u.to[1])))+9;   // radius of the whole block
const rnd=s=>(Math.random()-.5)*2*s;
units.forEach(u=>{u.home=[rnd(R*1.25),rnd(R*.8),rnd(R*.8)];u.q0=qrand();u.ph=Math.random()*6.2;
  u.axis=qrand();u.delay=Math.hypot(u.to[0],u.to[1],u.to[2]*3)/R*5200+Math.random()*700;}); // grows out from a nucleus
const TRAVEL=2200, DONE=Math.max(...units.map(u=>u.delay))+TRAVEL+900;
// ---------- state ----------
let mode='float', clock=0, since=0, spin=0, tilt=.2, last=0, raf=0, visible=false, drag=null, W=0,H=0;
function size(){const w=cv.clientWidth,h=cv.clientHeight;if(!w)return;const k=Math.min(2,Math.max(1.5,devicePixelRatio||1));
  W=w;H=h;cv.width=w*k;cv.height=h*k;}
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2, clamp=t=>Math.max(0,Math.min(1,t));
const BLOCK=-30*RAD; // long diagonal of the rhombus horizontal
function draw(){
  if(!W)return;
  const grown=mode==='float'?0:ease(clamp(since/(DONE*.8)));
  const fit=Math.min((cv.width/2)/(R*(small?.98:1.02)),(cv.height/2)/(R*.66));
  const zoom=fit*(2.6-1.6*grown);
  const cy=Math.cos(spin),sy=Math.sin(spin),cx=Math.cos(tilt),sx=Math.sin(tilt),cz=Math.cos(BLOCK*grown),sz=Math.sin(BLOCK*grown);
  const Z=[cz,sz,0,-sz,cz,0,0,0,1], Y=[cy,0,-sy,0,1,0,sy,0,cy], X=[1,0,0,0,cx,sx,0,-sx,cx];
  const mul=(a,b)=>[0,1,2].flatMap(c=>apply(a,b.slice(c*3,c*3+3)));
  const view=mul(X,mul(Y,Z));
  gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  const list=[], t=clock/1000;
  for(const u of units){
    const wob=[Math.sin(t*.5+u.ph)*5,Math.cos(t*.4+u.ph*2)*5,Math.sin(t*.3+u.ph*3)*5];
    const q=slerp(u.q0,u.axis,(Math.sin(t*.12+u.ph)+1)/2);
    let p=u.home.map((x,k)=>x+wob[k]), rot=q, leave=0;
    if(mode!=='float'){
      const m=ease(clamp((since-u.delay)/TRAVEL));
      p=p.map((x,k)=>x+(u.to[k]-x)*m);rot=slerp(q,u.q,m);
      leave=clamp((since-u.delay-TRAVEL)/350);
      // condensation: each new imine bond releases one water molecule
      const w=(since-u.delay-TRAVEL)/1500;
      if(u.shape==='link'&&w>0&&w<1){const M=mat(u.q);
        for(const s of [-1,1]){const o=apply(M,[s*3.5,s*1.05,0]),dirw=[o[0]*.35,o[1]*.35,s*7];
          list.push({shape:'water',p:u.to.map((x,k)=>x+o[k]+dirw[k]*w*2.2),q:u.axis,arm:[0,0,0],leave:0,fade:1-w});}}
    }
    list.push({shape:u.shape,p,q:rot,arm:u.arm,leave,fade:1});
  }
  for(const o of list){o.v=apply(view,o.p);}
  list.sort((a,b)=>a.v[2]-b.v[2]); // far to near, so the glass lets the ones behind show through
  const depth=R*3.2, fog=R*(mode==='float'?3.2:2.1);
  for(const [prog,kind] of [[st,'t'],[sp,'s']]){
    gl.useProgram(prog.p);const U=prog.u;
    gl.uniformMatrix3fv(U.uView,false,view);gl.uniform2f(U.uScale,zoom*2/cv.width,zoom*2/cv.height);gl.uniform1f(U.uDepth,depth);gl.uniform1f(U.uFog,fog);
    for(const o of list){const S=SHAPE[o.shape];
      const M=mat(o.q);gl.uniformMatrix3fv(U.uR,false,o.fade<1?M.map(x=>x*Math.max(.2,o.fade)):M);
      gl.uniform3fv(U.uT,o.p);gl.uniform3fv(U.uArm,o.arm);gl.uniform1f(U.uLeave,o.leave);
      gl.uniform1f(U.uHue,(o.p[0]+o.p[1]*1.3)/(R*1.4));
      gl.bindVertexArray(kind==='s'?S.s:S.t);
      if(kind==='s')gl.drawArraysInstanced(gl.TRIANGLES,0,6,S.ns);else gl.drawArraysInstanced(gl.TRIANGLES,0,48,S.nt);}
  }
}
function tick(now){
  raf=0;if(!visible||!anim)return;
  const dt=Math.min(50,now-(last||now));last=now;clock+=dt;
  if(mode!=='float'){since+=dt;if(mode==='growing'&&since>DONE)setMode('crystal');
    if(!drag)spin+=dt*.00042*clamp((since-DONE*.55)/2500);
    tilt+=((drag?tilt:.2)-tilt)*.02;}
  draw();raf=requestAnimationFrame(tick);
}
const go=()=>{if(visible&&anim&&!raf){last=0;raf=requestAnimationFrame(tick);}};
function setMode(m){mode=m;
  btn.textContent=m==='float'?'Crystallise':'Dissolve';
  say.textContent=m==='float'?'Monomers in solution.':m==='growing'?'Forming imine bonds, releasing water…':'Crystalline COF. Drag to rotate it.';
  cv.dataset.mode=m;}
btn.addEventListener('click',()=>{
  if(mode==='float'){since=0;spin=0;setMode(anim?'growing':'crystal');if(!anim){since=DONE+2000;spin=.5;}}
  else{units.forEach(u=>{u.home=[rnd(R*1.25),rnd(R*.8),rnd(R*.8)];});since=0;spin=0;tilt=.2;setMode('float');}
  draw();go();});
cv.addEventListener('pointerdown',e=>{if(mode==='float')return;drag=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId);});
cv.addEventListener('pointermove',e=>{if(!drag)return;spin+=(e.clientX-drag[0])*.01;tilt=Math.max(-1.3,Math.min(1.3,tilt+(e.clientY-drag[1])*.008));drag=[e.clientX,e.clientY];if(!anim)draw();});
['pointerup','pointercancel'].forEach(ev=>cv.addEventListener(ev,()=>drag=null));
addEventListener('animchange',()=>{if(!anim&&mode==='growing'){since=DONE+2000;setMode('crystal');}draw();go();});
new ResizeObserver(()=>{if(cv.clientWidth&&cv.clientWidth!==W){size();draw();go();}}).observe(cv);
new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible){draw();go();}}).observe(cv);
setMode('float');size();
})();
