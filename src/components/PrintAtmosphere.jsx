import { useEffect, useRef } from 'react';

// Both layers tile the same pale ink as the paper texture. Only their transforms move.
function flecks(seed,count){
  let path='';
  const random=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;};
  for(let i=0;i<count;i++){
    const x=Math.floor(random()*480),y=Math.floor(random()*480),w=(.7+random()**3*2.7).toFixed(1);
    path+=`M${x} ${y}l${w} -.5 -.4 ${w} -${w} .3Z`;
  }
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="480" height="480"><path fill="white" d="${path}"/></svg>`;
  return 'url("data:image/svg+xml,'+encodeURIComponent(svg)+'")';
}
const near=flecks(37,88),far=flecks(91,154);
function sparks(seed,count){
  let shapes='';
  const random=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;};
  for(let i=0;i<count;i++){
    const x=Math.floor(random()*640),y=Math.floor(random()*640),r=(.6+random()**2*1.65).toFixed(2);
    shapes+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(i%4===0?'#f2ff3d':'#b9e9df')+'" opacity="'+(.4+random()*.55).toFixed(2)+'"/>';
  }
  return 'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640">'+shapes+'</svg>')+'")';
}
const glow=sparks(213,52);

// A single adaptive canvas supplies pointer-reactive particles even over opaque
// sections. It is decorative, never intercepts scrolling and does not use React state.
function useInteractiveField(ref, quiet) {
  useEffect(() => {
    const canvas=ref.current;
    const connection=navigator.connection;
    const coarse=matchMedia('(pointer:coarse), (max-width:767px)');
    const reduced=matchMedia('(prefers-reduced-motion:reduce)');
    const ctx=canvas.getContext('2d', {alpha:true});
    if(!ctx)return;
    let width=0,height=0,ratio=1,frame=0,last=0,particles=[],px=-1000,py=-1000,tx=-1000,ty=-1000,strength=0,target=0;
    let mobile=false,limited=false,disposed=false,touchId=null,touchStart=null;
    const ripples=[];
    const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
    const allowed=()=>!quiet&&!reduced.matches&&!connection?.saveData&&!document.hidden;
    function stop(){cancelAnimationFrame(frame);frame=0;last=0;}
    function clear(){ctx.clearRect(0,0,width,height);}
    function resize(){
      mobile=coarse.matches;
      limited=navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4;
      width=window.innerWidth;height=window.innerHeight;
      ratio=Math.min(window.devicePixelRatio||1,mobile||limited?1:1.5,Math.sqrt(1800000/Math.max(1,width*height)));
      canvas.width=Math.max(1,Math.round(width*ratio));canvas.height=Math.max(1,Math.round(height*ratio));
      ctx.setTransform(ratio,0,0,ratio,0,0);
      const count=mobile?28:limited?40:Math.min(92,Math.max(48,Math.round(width*height/18000)));
      particles=Array.from({length:count},(_,i)=>({
        x:Math.random()*width,y:Math.random()*height,vx:0,vy:0,
        dx:(Math.random()-.5)*.28,dy:(Math.random()-.5)*.32-.13,
        r:.65+Math.random()*1.25,a:.3+Math.random()*.5,accent:i%5===0,
      }));
      sync();
    }
    function draw(now){
      frame=0;
      if(disposed||!allowed())return;
      const interval=mobile||limited?1000/30:1000/45;
      if(last&&now-last<interval-2){frame=requestAnimationFrame(draw);return;}
      const dt=clamp((now-(last||now-16.7))/16.7,.5,2.5);last=now;
      px+=(tx-px)*Math.min(1,.15*dt);py+=(ty-py)*Math.min(1,.15*dt);
      strength+=(target-strength)*Math.min(1,.085*dt);
      clear();
      // Each wave has a finite lifetime and only affects particles near its front.
      for(let i=ripples.length-1;i>=0;i--){
        const wave=ripples[i];
        wave.age+=dt*16.7;
        if(wave.age>=wave.duration){ripples.splice(i,1);continue;}
        wave.progress=wave.age/wave.duration;
        wave.radius=wave.max*wave.progress;
        const fade=Math.pow(1-wave.progress,1.7);
        ctx.lineWidth=1.3;
        for(let j=0;j<2;j++){
          const r=wave.radius-j*19;
          if(r<=0)continue;
          ctx.strokeStyle=j===0?'rgba(191,239,220,'+fade*.36+')':'rgba(242,255,61,'+fade*.20+')';
          ctx.beginPath();ctx.arc(wave.x,wave.y,r,0,Math.PI*2);ctx.stroke();
        }
      }
      const radius=mobile?104:155;
      if(strength>.015){
        const halo=ctx.createRadialGradient(px,py,0,px,py,radius);
        halo.addColorStop(0,'rgba(114,218,188,'+(.065*strength)+')');
        halo.addColorStop(1,'rgba(114,218,188,0)');
        ctx.fillStyle=halo;ctx.fillRect(px-radius,py-radius,radius*2,radius*2);
      }
      for(const p of particles){
        const dx=p.x-px,dy=p.y-py,d=Math.hypot(dx,dy);
        if(d<radius&&d>1&&strength>.01){
          const force=(1-d/radius)*strength*.67*dt;
          p.vx+=dx/d*force-dy/d*force*.4;p.vy+=dy/d*force+dx/d*force*.4;
        }
        let pulse=0;
        for(const wave of ripples){
          const wx=p.x-wave.x,wy=p.y-wave.y,dist=Math.hypot(wx,wy);
          const width=mobile?33:46;
          const band=Math.max(0,1-Math.abs(dist-wave.radius)/width);
          if(band>0&&dist>1){
            const impact=band*(1-wave.progress)*1.45*dt;
            p.vx+=wx/dist*impact;p.vy+=wy/dist*impact;
            pulse=Math.max(pulse,band*(1-wave.progress));
          }
        }
        p.vx=clamp(p.vx,-16,16);p.vy=clamp(p.vy,-16,16);
        p.vx*=Math.pow(.94,dt);p.vy*=Math.pow(.94,dt);
        p.x+=(p.dx+p.vx)*dt;p.y+=(p.dy+p.vy)*dt;
        if(p.x<-5)p.x=width+5;if(p.x>width+5)p.x=-5;
        if(p.y<-5)p.y=height+5;if(p.y>height+5)p.y=-5;
        const nearby=Math.max(pulse,d<radius?Math.max(0,1-d/radius)*strength:0);
        ctx.fillStyle=p.accent?'rgba(242,255,61,'+(p.a*.58+nearby*.32)+')':'rgba(180,231,220,'+(p.a*.44+nearby*.38)+')';
        ctx.beginPath();ctx.arc(p.x,p.y,p.r+nearby*.75,0,Math.PI*2);ctx.fill();
        if(!mobile&&!limited&&nearby>.38){
          ctx.strokeStyle='rgba(169,227,215,'+(nearby*.16)+')';ctx.lineWidth=.65;
          ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*6,p.y-p.vy*6);ctx.stroke();
        }
      }
      frame=requestAnimationFrame(draw);
    }
    function sync(){if(allowed()){if(!frame)frame=requestAnimationFrame(draw);}else{stop();clear();target=strength=0;ripples.length=0;}}
    function track(e){
      if(!allowed()||e.target.closest?.('dialog[open]'))return;
      if(e.pointerType==='touch'&&e.pointerId!==touchId)return;
      if(e.pointerType!=='mouse'&&e.pointerType!=='pen'&&e.pointerType!=='touch')return;
      if(target===0&&strength<.05){px=e.clientX;py=e.clientY;}
      tx=e.clientX;ty=e.clientY;target=1;
    }
    function ripple(e){
      if(!allowed()||e.target.closest?.('dialog[open]'))return;
      const max=Math.min(Math.hypot(width,height),mobile?410:700);
      ripples.push({x:e.clientX,y:e.clientY,age:0,duration:mobile?920:1150,max,progress:0,radius:0});
      if(ripples.length>(mobile?3:6))ripples.shift();
    }
    function down(e){
      if(e.pointerType==='touch'){touchId=e.pointerId;touchStart={x:e.clientX,y:e.clientY,time:performance.now()};}
      else if(e.button===0)ripple(e);
      track(e);
    }
    function up(e){
      if(e.pointerId===touchId){
        if(e.type==='pointerup'&&touchStart&&Math.hypot(e.clientX-touchStart.x,e.clientY-touchStart.y)<14&&performance.now()-touchStart.time<500)ripple(e);
        touchId=null;touchStart=null;target=0;
      }
    }
    function leave(e){if(!e.relatedTarget)target=0;}
    function blur(){target=0;touchId=null;}
    const controller=new AbortController(),opts={passive:true,signal:controller.signal};
    window.addEventListener('resize',resize,opts);
    window.addEventListener('pointermove',track,opts);
    window.addEventListener('pointerdown',down,opts);
    window.addEventListener('pointerup',up,opts);
    window.addEventListener('pointercancel',up,opts);
    window.addEventListener('pointerout',leave,opts);
    window.addEventListener('blur',blur,opts);
    document.addEventListener('visibilitychange',sync,opts);
    coarse.addEventListener('change',resize);
    reduced.addEventListener('change',sync);
    connection?.addEventListener?.('change',sync);
    resize();
    return()=>{disposed=true;stop();clear();controller.abort();coarse.removeEventListener('change',resize);reduced.removeEventListener('change',sync);connection?.removeEventListener?.('change',sync);};
  },[ref,quiet]);
}

export default function PrintAtmosphere({quiet}){
  const ref=useRef(null),canvas=useRef(null);
  useInteractiveField(canvas,quiet);
  useEffect(()=>{
    const el=ref.current,connection=navigator.connection;
    const small=matchMedia('(max-width:767px), (pointer:coarse)');
    function update(){
      const limited=connection?.saveData || navigator.deviceMemory<=4 || navigator.hardwareConcurrency<=4;
      el.dataset.density=limited?'low':small.matches?'medium':'full';
      el.dataset.still=Boolean(quiet || document.hidden || connection?.saveData);
    }
    update();
    small.addEventListener('change',update);
    connection?.addEventListener?.('change',update);
    document.addEventListener('visibilitychange',update);
    return ()=>{
      small.removeEventListener('change',update);
      connection?.removeEventListener?.('change',update);
      document.removeEventListener('visibilitychange',update);
    };
  },[quiet]);
  return <div className="print-atmosphere" ref={ref} aria-hidden="true" style={{'--near':near,'--far':far,'--sparks':glow}}><span/><i className="atmosphere-sparks"/><canvas className="interactive-particles" ref={canvas}/></div>;
}
