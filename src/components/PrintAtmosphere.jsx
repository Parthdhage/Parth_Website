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
const near=flecks(37,128),far=flecks(91,200);
function sparks(seed,count){
  let shapes='';
  const random=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;};
  for(let i=0;i<count;i++){
    const x=Math.floor(random()*640),y=Math.floor(random()*640),r=(.6+random()**2*1.65).toFixed(2);
    shapes+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(i%4===0?'#f2ff3d':'#b9e9df')+'" opacity="'+(.4+random()*.55).toFixed(2)+'"/>';
  }
  return 'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640">'+shapes+'</svg>')+'")';
}
const glow=sparks(213,72);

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
    let mobile=false,limited=false,disposed=false,touchId=null,touchStart=null,focused=true,resizeTimer=0;
    const ripples=[];
    // Low-resolution velocity and wave fields; particles are passive water tracers.
    let cols=0,rows=0,spacing=32,water,prev,next,flowX,flowY;
    let pointerTime=0,oldX=0,oldY=0,clock=0,accumulator=0,energy=0,quality=1,slowFrames=0;
    let pendingStroke=null;
    const sampleOut=new Float32Array(3);
    function fieldResize(){
      spacing=Math.max(mobile?38:limited?36:28,Math.sqrt(width*height/2600));
      cols=Math.ceil(width/spacing)+3;rows=Math.ceil(height/spacing)+3;
      const n=cols*rows;
      water=new Float32Array(n);prev=new Float32Array(n);next=new Float32Array(n);
      flowX=new Float32Array(n);flowY=new Float32Array(n);
      energy=accumulator=0;
    }
    function stir(x,y,dx,dy,amount){
      if(!water)return;
      const gx=x/spacing+1,gy=y/spacing+1,reach=mobile?2.8:3.8;
      const speed=Math.hypot(dx,dy),ux=speed>0?dx/speed:0,uy=speed>0?dy/speed:0;
      for(let j=Math.max(1,Math.floor(gy-reach));j<Math.min(rows-1,Math.ceil(gy+reach));j++){
        for(let i=Math.max(1,Math.floor(gx-reach));i<Math.min(cols-1,Math.ceil(gx+reach));i++){
          const rx=i-gx,ry=j-gy,r=Math.hypot(rx,ry),q=Math.max(0,1-r/reach);
          if(!q)continue;
          const k=j*cols+i,w=q*q;
          // Counter-rotating eddies carry particles around and behind the pointer.
          const side=-rx*uy+ry*ux,swirl=side*amount*.9*w;
          flowX[k]=clamp(flowX[k]+(dx*.17-ry*swirl)*w,-7,7);
          flowY[k]=clamp(flowY[k]+(dy*.17+rx*swirl)*w,-7,7);
          water[k]=clamp(water[k]+w*amount*.22,-4,4);
        }
      }
      energy=1;
    }
    function waveStep(){
      for(let j=1;j<rows-1;j++)for(let i=1;i<cols-1;i++){
        const k=j*cols+i,h=water[k];
        const lap=water[k-1]+water[k+1]+water[k-cols]+water[k+cols]-4*h;
        next[k]=clamp((h+(h-prev[k])*.94+.18*lap)*.987,-5,5);
        // Diffuse the velocity into adjacent cells while allowing it to decay.
        flowX[k]=flowX[k]*.946+.009*(flowX[k-1]+flowX[k+1]+flowX[k-cols]+flowX[k+cols]);
        flowY[k]=flowY[k]*.946+.009*(flowY[k-1]+flowY[k+1]+flowY[k-cols]+flowY[k+cols]);
      }
      const temp=prev;prev=water;water=next;next=temp;
      energy*=.971;
    }
    function sample(p){
      const gx=clamp(p.x/spacing+1,1,cols-2.001),gy=clamp(p.y/spacing+1,1,rows-2.001);
      const i=Math.floor(gx),j=Math.floor(gy),a=gx-i,b=gy-j,k=j*cols+i;
      const wa=(1-a)*(1-b),wb=a*(1-b),wc=(1-a)*b,wd=a*b;
      const fx=flowX[k]*wa+flowX[k+1]*wb+flowX[k+cols]*wc+flowX[k+cols+1]*wd;
      const fy=flowY[k]*wa+flowY[k+1]*wb+flowY[k+cols]*wc+flowY[k+cols+1]*wd;
      const gradX=(water[k-1]-water[k+1])*(1-b)+(water[k+cols-1]-water[k+cols+1])*b;
      const gradY=(water[k-cols]-water[k+cols])*(1-a)+(water[k-cols+1]-water[k+cols+1])*a;
      sampleOut[0]=fx+gradX*1.7;sampleOut[1]=fy+gradY*1.7;
      sampleOut[2]=Math.min(1,Math.abs(water[k]*wa+water[k+1]*wb+water[k+cols]*wc+water[k+cols+1]*wd)*.5);
    }
    function flushStroke(){
      if(!pendingStroke)return;
      const s=pendingStroke;pendingStroke=null;
      const dx=s.x-s.x0,dy=s.y-s.y0,distance=Math.hypot(dx,dy);
      if(distance<.4)return;
      const steps=Math.min(8,Math.max(1,Math.ceil(distance/(spacing*.65))));
      for(let k=1;k<=steps;k++){
        const t=k/steps;
        stir(s.x0+dx*t,s.y0+dy*t,clamp(dx/steps,-24,24),clamp(dy/steps,-24,24),Math.min(1.3,distance/steps*.06));
      }
    }
    const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
    const allowed=()=>!quiet&&!reduced.matches&&!connection?.saveData&&!document.hidden&&focused;
    function stop(){cancelAnimationFrame(frame);frame=0;last=0;}
    function clear(){ctx.clearRect(0,0,width,height);}
    function resize(){
      mobile=coarse.matches;
      limited=navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4;
      width=window.innerWidth;height=window.innerHeight;
      ratio=Math.min(window.devicePixelRatio||1,mobile||limited?1:1.25,Math.sqrt(1000000/Math.max(1,width*height)));
      canvas.width=Math.max(1,Math.round(width*ratio));canvas.height=Math.max(1,Math.round(height*ratio));
      ctx.setTransform(ratio,0,0,ratio,0,0);
      fieldResize();
      const count=mobile?58:limited?72:Math.min(220,Math.max(116,Math.round(width*height/6500)));
      particles=Array.from({length:count},(_,i)=>({
        x:Math.random()*width,y:Math.random()*height,vx:0,vy:0,
        dx:(Math.random()-.5)*.12,dy:(Math.random()-.5)*.12,phase:Math.random()*Math.PI*2,
        r:.65+Math.random()*1.25,a:.3+Math.random()*.5,accent:i%11===0,
      }));
      canvas.dataset.count=particles.length;
      canvas.dataset.quality=mobile||limited?'economy':'full';
      sync();
    }
    function draw(now){
      frame=0;
      if(disposed||!allowed())return;
      const interval=mobile||limited||quality===0?1000/24:1000/30;
      if(last&&now-last<interval-2){frame=requestAnimationFrame(draw);return;}
      const started=performance.now();
      const dt=clamp((now-(last||now-16.7))/16.7,.5,2.5);last=now;
      px+=(tx-px)*Math.min(1,.15*dt);py+=(ty-py)*Math.min(1,.15*dt);
      strength+=(target-strength)*Math.min(1,.085*dt);
      clock+=dt*.011;
      flushStroke();
      // Fixed simulation step; do not update an almost motionless field.
      if(energy>.008){
        accumulator=Math.min(3,accumulator+dt);
        while(accumulator>=1){waveStep();accumulator-=1;}
      }
      clear();
      // Each wave has a finite lifetime and only affects particles near its front.
      for(let i=ripples.length-1;i>=0;i--){
        const wave=ripples[i];
        wave.age+=dt*16.7;
        if(wave.age>=wave.duration){ripples.splice(i,1);continue;}
        wave.progress=wave.age/wave.duration;
        wave.radius=wave.max*wave.progress;
        const fade=Math.pow(1-wave.progress,1.7);
        for(let j=0;j<2;j++){
          const r=wave.radius-j*24;
          if(r<=0)continue;
          ctx.lineWidth=j===0?1.5:.9;
          ctx.strokeStyle='rgba(169,227,215,'+fade*(.27-j*.13)+')';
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
        if(energy>.008)sample(p);else sampleOut.fill(0);
        const coupling=1-Math.exp(-.12*dt);
        const ambientX=Math.sin(p.y*.008+clock+p.phase)*.23;
        const ambientY=Math.cos(p.x*.007-clock+p.phase)*.21;
        p.vx+=(sampleOut[0]+ambientX-p.vx)*coupling;
        p.vy+=(sampleOut[1]+ambientY-p.vy)*coupling;
        let pulse=sampleOut[2];
        for(const wave of ripples){
          const wx=p.x-wave.x,wy=p.y-wave.y,dist=Math.hypot(wx,wy);
          const width=mobile?33:46;
          const band=Math.max(0,1-Math.abs(dist-wave.radius)/width);
          if(band>0&&dist>1){
            const signed=Math.sin((wave.radius-dist)/width*Math.PI)*band;
            const impact=signed*(1-wave.progress)*.95*dt;
            p.vx+=wx/dist*impact;p.vy+=wy/dist*impact;
            pulse=Math.max(pulse,band*(1-wave.progress));
          }
        }
        p.vx=clamp(p.vx,-16,16);p.vy=clamp(p.vy,-16,16);
        p.vx*=Math.pow(.985,dt);p.vy*=Math.pow(.985,dt);
        p.x+=(p.dx+p.vx)*dt;p.y+=(p.dy+p.vy)*dt;
        if(p.x<-5)p.x=width+5;if(p.x>width+5)p.x=-5;
        if(p.y<-5)p.y=height+5;if(p.y>height+5)p.y=-5;
        const nearby=Math.max(pulse,d<radius?Math.max(0,1-d/radius)*strength:0);
        // Keep the reading column quiet while the margins carry denser movement.
        const margin=Math.pow(Math.abs(p.x/Math.max(width,1)-.5)*2,2);
        const ink=.28+.72*margin;
        ctx.fillStyle=p.accent?'rgba(242,255,61,'+((p.a*.58+nearby*.32)*ink)+')':'rgba(180,231,220,'+((p.a*.54+nearby*.38)*ink)+')';
        ctx.beginPath();ctx.arc(p.x,p.y,p.r+nearby*.75,0,Math.PI*2);ctx.fill();
        if(!mobile&&!limited&&nearby>.38){
          ctx.strokeStyle='rgba(169,227,215,'+(nearby*.16)+')';ctx.lineWidth=.65;
          ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*6,p.y-p.vy*6);ctx.stroke();
        }
      }
      const cost=performance.now()-started;
      slowFrames=cost>8?slowFrames+1:Math.max(0,slowFrames-1);
      if(slowFrames>=12&&quality===1){
        quality=0;
        if(particles.length>100)particles.length=100;
        canvas.dataset.count=particles.length;canvas.dataset.quality='economy';
      }
      frame=requestAnimationFrame(draw);
    }
    function sync(){canvas.dataset.running=String(allowed());if(allowed()){if(!frame)frame=requestAnimationFrame(draw);}else{stop();clear();target=strength=0;ripples.length=0;pendingStroke=null;pointerTime=0;}}
    function track(e){
      if(!allowed()||e.target.closest?.('dialog[open]'))return;
      if(e.pointerType==='touch'&&e.pointerId!==touchId)return;
      if(e.pointerType!=='mouse'&&e.pointerType!=='pen'&&e.pointerType!=='touch')return;
      const now=performance.now();
      if(!pointerTime||now-pointerTime>180||target===0){
        oldX=e.clientX;oldY=e.clientY;px=e.clientX;py=e.clientY;pendingStroke=null;
      }
      if(!pendingStroke)pendingStroke={x0:oldX,y0:oldY,x:e.clientX,y:e.clientY};
      else{pendingStroke.x=e.clientX;pendingStroke.y=e.clientY;}
      oldX=e.clientX;oldY=e.clientY;pointerTime=now;
      tx=e.clientX;ty=e.clientY;target=1;
    }
    function ripple(e){
      if(!allowed()||e.target.closest?.('dialog[open]'))return;
      const max=Math.min(Math.hypot(width,height),mobile?410:700);
      stir(e.clientX,e.clientY,0,0,2.4);
      ripples.push({x:e.clientX,y:e.clientY,age:0,duration:mobile?1100:1450,max,progress:0,radius:0});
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
    function blur(){target=0;touchId=null;focused=false;sync();}
    function focus(){focused=true;sync();}
    function scheduleResize(){clearTimeout(resizeTimer);resizeTimer=setTimeout(resize,160);}
    const controller=new AbortController(),opts={passive:true,signal:controller.signal};
    window.addEventListener('resize',scheduleResize,opts);
    window.addEventListener('pointermove',track,opts);
    window.addEventListener('pointerdown',down,opts);
    window.addEventListener('pointerup',up,opts);
    window.addEventListener('pointercancel',up,opts);
    window.addEventListener('pointerout',leave,opts);
    window.addEventListener('blur',blur,opts);
    window.addEventListener('focus',focus,opts);
    document.addEventListener('visibilitychange',sync,opts);
    coarse.addEventListener('change',resize);
    reduced.addEventListener('change',sync);
    connection?.addEventListener?.('change',sync);
    resize();
    return()=>{disposed=true;stop();clear();clearTimeout(resizeTimer);controller.abort();coarse.removeEventListener('change',resize);reduced.removeEventListener('change',sync);connection?.removeEventListener?.('change',sync);};
  },[ref,quiet]);
}

export default function PrintAtmosphere({quiet}){
  const ref=useRef(null),canvas=useRef(null);
  useInteractiveField(canvas,quiet);
  useEffect(()=>{
    const el=ref.current,connection=navigator.connection;
    const small=matchMedia('(max-width:767px), (pointer:coarse)');
    let focused=true;
    function update(){
      const limited=connection?.saveData || navigator.deviceMemory<=4 || navigator.hardwareConcurrency<=4;
      el.dataset.density=limited?'low':small.matches?'medium':'full';
      el.dataset.still=Boolean(quiet || document.hidden || !focused || connection?.saveData);
    }
    const blur=()=>{focused=false;update();},focus=()=>{focused=true;update();};
    window.addEventListener('blur',blur);window.addEventListener('focus',focus);
    update();
    small.addEventListener('change',update);
    connection?.addEventListener?.('change',update);
    document.addEventListener('visibilitychange',update);
    return ()=>{
      window.removeEventListener('blur',blur);window.removeEventListener('focus',focus);
      small.removeEventListener('change',update);
      connection?.removeEventListener?.('change',update);
      document.removeEventListener('visibilitychange',update);
    };
  },[quiet]);
  return <div className="print-atmosphere" ref={ref} aria-hidden="true" style={{'--near':near,'--far':far,'--sparks':glow}}><span/><i className="atmosphere-sparks"/><canvas className="interactive-particles" ref={canvas}/></div>;
}
