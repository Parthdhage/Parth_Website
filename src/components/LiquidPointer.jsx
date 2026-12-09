import { useEffect } from 'react';

// A soft contour stretches behind the leading edge. Small drops separate in its wake.
function contour(x,y,r,vx,vy,phase) {
  const speed=Math.min(1,Math.hypot(vx,vy)/(r*1.6));
  const bearing=Math.atan2(vy,vx);
  const points=Array.from({length:24},(_,i)=>{
    const a=i*Math.PI/12;
    const tail=Math.max(0,-Math.cos(a-bearing));
    const ripple=.14*Math.sin(3*a+phase)+.09*Math.cos(5*a-phase*.7)+.045*Math.sin(8*a+phase);
    const radius=r*(.94+ripple+speed*(1.25*tail**5-.16));
    return [x+radius*Math.cos(a),y+radius*Math.sin(a)];
  });
  const mid=(a,b)=>a.map((v,i)=>((v+b[i])/2).toFixed(1)).join(' ');
  let path='M'+mid(points.at(-1),points[0]);
  points.forEach((p,i)=>{path+='Q'+p.map(v=>v.toFixed(1)).join(' ')+' '+mid(p,points[(i+1)%points.length]);});
  path+='Z';
  for(let i=0;i<15;i++){
    const a=bearing+Math.PI+Math.sin(i*12.4)*1.25;
    const d=r*(1.14+(i%5)*.084+speed*.7);
    const size=r*(.014+(i%4)*.009+speed*.022);
    const sx=x+d*Math.cos(a),sy=y+d*Math.sin(a);
    path+=`M${sx} ${sy}q${size*2} ${-size} ${size} ${size}t${-size} ${-size}Z`;
  }
  return 'path("'+path+'")';
}

export default function LiquidPointer({quiet}) {
  useEffect(()=>{
    const fine=matchMedia('(hover:hover) and (pointer:fine)');
    if(quiet || navigator.connection?.saveData || !CSS.supports('clip-path','path("M0 0H1V1Z")')) return;
    let active,ink,bounds,frame=0,last=0,x,y,tx,ty,phase=0,dx=0,dy=0,size=0,inside=false,touchId=null;
    function reset(){
      cancelAnimationFrame(frame);frame=last=0;
      active?.removeAttribute('data-liquid-active');
      if(ink){ink.style.clipPath='';ink.style.opacity='';}
      active=ink=null;size=dx=dy=0;inside=false;
    }
    function draw(now){
      frame=0;
      const dt=Math.min(40,now-last||16);last=now;
      const ease=1-Math.exp(-dt/44),drag=1-Math.exp(-dt/110);
      const mx=tx-x,my=ty-y;
      x+=mx*ease;y+=my*ease;
      dx+=(mx-dx)*drag;dy+=(my-dy)*drag;
      phase+=Math.hypot(mx,my)*ease*.009+dt*.0018;
      size+=((inside?1:0)-size)*(1-Math.exp(-dt/75));
      if(!inside && size<.025)return reset();
      const radius=(active.classList.contains('hero-liquid-name')?Math.min(145,Math.max(52,bounds.height*.3)):Math.min(112,Math.max(44,bounds.height*.39)))*size;
      ink.style.clipPath=contour(x,y,radius,dx,dy,phase);
      ink.style.opacity=String(Math.min(1,size*2));
      if(!inside || size<.998 || Math.hypot(mx,my,dx,dy)>.35)frame=requestAnimationFrame(draw);
      else last=0;
    }
    const wake=()=>{if(!frame)frame=requestAnimationFrame(draw);};
    function leave(){if(active){inside=false;wake();}}
    function move(e){
      const target=e.target.closest?.('[data-liquid-surface]');
      const mouse=e.pointerType==='mouse'&&fine.matches;
      const touch=e.pointerType==='touch'&&touchId===e.pointerId&&target?.classList.contains('hero-liquid-name');
      if(!target||(!mouse&&!touch))return leave();
      if(target!==active){
        reset();active=target;ink=target.querySelector('.liquid-ink');
        if(!ink)return reset();
        bounds=target.getBoundingClientRect();
        x=e.clientX-bounds.left;y=e.clientY-bounds.top;
        active.dataset.liquidActive='true';
      }
      tx=e.clientX-bounds.left;ty=e.clientY-bounds.top;inside=true;wake();
    }
    const controller=new AbortController(),opts={passive:true,signal:controller.signal};
    document.addEventListener('pointermove',move,opts);
    document.addEventListener('pointerdown',e=>{
      if(e.pointerType==='touch'&&e.target.closest?.('.hero-liquid-name')){touchId=e.pointerId;move(e);}
    },opts);
    const endTouch=e=>{if(e.pointerId===touchId){touchId=null;leave();}};
    document.addEventListener('pointerup',endTouch,opts);
    document.addEventListener('pointercancel',endTouch,opts);
    document.addEventListener('pointerout',e=>{if(!e.relatedTarget)leave();},opts);
    for(const name of ['scroll','resize','blur','keydown'])window.addEventListener(name,reset,{...opts,capture:true});
    document.addEventListener('visibilitychange',reset,opts);
    return ()=>{controller.abort();reset();};
  },[quiet]);
  return null;
}
