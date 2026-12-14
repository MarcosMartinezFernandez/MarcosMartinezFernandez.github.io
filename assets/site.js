document.documentElement.classList.add('js');
// animations follow the system setting, and can be switched on or off by the visitor
const root=document.documentElement, motion=document.getElementById('motion');
let anim=!matchMedia('(prefers-reduced-motion: reduce)').matches;
try{const v=localStorage.getItem('anim');if(v)anim=v==='on';}catch(e){}
function setAnim(on){
  anim=on;root.classList.toggle('anim',on);
  if(motion){motion.hidden=false;motion.textContent=on?'❚❚ Pause animations':'▶ Play animations';}
  dispatchEvent(new Event('animchange'));
}
setAnim(anim);
motion&&motion.addEventListener('click',()=>{setAnim(!anim);try{localStorage.setItem('anim',anim?'on':'off')}catch(e){}});
// honeycomb markers turn once when their section is clicked
const turn=c=>{c.classList.remove('turn');void c.offsetWidth;c.classList.add('turn');};
document.querySelectorAll('summary').forEach(s=>{const c=s.querySelector('.comb');if(!c)return;
  s.addEventListener('click',()=>turn(c));c.addEventListener('animationend',()=>c.classList.remove('turn'));});
// open the folded section that a link points to
function openTarget(hash){
  if(hash.length<2)return;
  const el=document.getElementById(hash.slice(1)), d=el&&el.querySelector('details');
  if(d){d.open=true;const c=d.querySelector('.comb');c&&turn(c);requestAnimationFrame(()=>el.scrollIntoView());}
}
addEventListener('hashchange',()=>openTarget(location.hash));
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>openTarget(a.getAttribute('href'))));
openTarget(location.hash);
// carousel: the slide in the middle is large, its neighbours shrink
(()=>{
  const track=document.querySelector('.track'); if(!track)return;
  const slides=[...track.querySelectorAll('.slide')], btns=[...document.querySelectorAll('.levels button')];
  let current=0;
  function paint(){
    if(!track.clientWidth)return;
    const mid=track.getBoundingClientRect().left+track.clientWidth/2; let best=1e9;
    slides.forEach((s,i)=>{
      const r=s.getBoundingClientRect(), off=Math.min(1,Math.abs(r.left+r.width/2-mid)/(s.offsetWidth||1));
      s.style.transform='scale('+(1.04-.22*off)+')';s.style.opacity=1-.5*off;
      if(off<best){best=off;current=i;}
    });
    btns.forEach(b=>b.classList.toggle('on',b.dataset.l===slides[current].dataset.l));
  }
  function go(i){
    const s=slides[(i+slides.length)%slides.length], r=s.getBoundingClientRect(), t=track.getBoundingClientRect();
    track.scrollBy({left:r.left+r.width/2-(t.left+t.width/2),behavior:anim?'smooth':'auto'});
  }
  track.addEventListener('scroll',()=>requestAnimationFrame(paint),{passive:true});
  document.querySelector('.prev').addEventListener('click',()=>go(current-1));
  document.querySelector('.next').addEventListener('click',()=>go(current+1));
  btns.forEach(b=>b.addEventListener('click',()=>go(+b.dataset.l-1)));
  new ResizeObserver(paint).observe(track);
})();
// map with pins
(()=>{
  const map=document.getElementById('map'); if(!map)return;
  const pins=[...map.querySelectorAll('.pin')], info=document.getElementById('place');
  function size(){
    const box=map.getAttribute('viewBox').split(' ').map(Number), px=map.clientWidth; if(!px)return;
    const k=box[2]/px; // map units per screen pixel keeps pins the same size at every zoom
    pins.forEach(p=>p.setAttribute('transform','translate('+p.dataset.x+' '+p.dataset.y+') scale('+k+')'));
  }
  document.querySelectorAll('.views button').forEach(b=>b.addEventListener('click',()=>{
    map.setAttribute('viewBox',b.dataset.v);
    document.querySelectorAll('.views button').forEach(o=>o.classList.toggle('on',o===b));size();
  }));
  pins.forEach(p=>['click','focus','mouseenter'].forEach(ev=>p.addEventListener(ev,()=>{
    pins.forEach(o=>o.classList.toggle('on',o===p));info.textContent=p.dataset.info;
  })));
  new ResizeObserver(size).observe(map);
})();
