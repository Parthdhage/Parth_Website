import { useEffect, useRef, useSyncExternalStore } from 'react';
import { makeProgram, makeTexture, quadVertex } from '../effects/gl';
import { surfaceFragment, particleVertex, particleFragment } from '../effects/studioShaders';

const variants = ['emotion','analyst','agri','gpa','axlemetry','varcas','ebaja'];
const selector = '.hero-name,.footer-wordmark,.portrait-material,[data-shader-project],.ink-boundary';
const capabilityQuery='(min-width:768px) and (hover:hover) and (pointer:fine) and (forced-colors:none)';
function subscribeCapability(callback){const media=matchMedia(capabilityQuery);media.addEventListener('change',callback);navigator.connection?.addEventListener?.('change',callback);return()=>{media.removeEventListener('change',callback);navigator.connection?.removeEventListener?.('change',callback);};}
function capable(){return matchMedia(capabilityQuery).matches&&!navigator.connection?.saveData;}

// One context serves every decorative surface. DOM text and images remain the fallback.
export default function StudioEffects({ quiet, suspended }) {
  const ref = useRef(null);
  const enabled=useSyncExternalStore(subscribeCapability,capable,()=>false);
  useEffect(() => {
    const canvas=ref.current, media=matchMedia('(min-width:768px) and (hover:hover) and (pointer:fine)');
    canvas.dataset.mode='static';
    if(quiet||suspended||!enabled)return;
    const gl=canvas.getContext('webgl',{alpha:true,antialias:false,depth:false,stencil:false,premultipliedAlpha:false,powerPreference:'low-power'});
    if(!gl)return;
    const surface=makeProgram(gl,quadVertex,surfaceFragment),particles=makeProgram(gl,particleVertex,particleFragment);
    if(!surface||!particles){if(surface)gl.deleteProgram(surface);if(particles)gl.deleteProgram(particles);return;}
    const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
    const points=gl.createBuffer(),coordinates=new Float32Array(180*28*2);
    for(let y=0;y<28;y++)for(let x=0;x<180;x++){const i=(y*180+x)*2;coordinates[i]=(x+.5)/180;coordinates[i+1]=(y+.5)/28;}
    gl.bindBuffer(gl.ARRAY_BUFFER,points);gl.bufferData(gl.ARRAY_BUFFER,coordinates,gl.STATIC_DRAW);
    const names=['uImage','uSize','uPointer','uTime','uProgress','uHover','uKind','uVariant','uPixelRatio','uDepth'];
    const uniforms=new Map([surface,particles].map(p=>[p,Object.fromEntries(names.map(n=>[n,gl.getUniformLocation(p,n)]))]));
    const empty=makeTexture(gl,null),entries=new Map();let frame=0,last=0,until=0,ratio=1,disposed=false,dirty=true,active=null;
    let costAverage=0,renderCount=0,resolutionScale=1;
    const debug=gl.getExtension('WEBGL_debug_renderer_info');
    const software=debug&&/swiftshader|llvmpipe|software/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL));
    const fps=software?15:30;
    gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
    canvas.dataset.mode='gpu';
    function wake(duration=900){if(disposed||document.hidden)return;until=Math.max(until,performance.now()+duration);if(!frame)frame=requestAnimationFrame(draw);}
    function texture(entry){
      if(!entry.rect||entry.rect.width<=0||entry.rect.height<=0)return;
      const {el,kind}=entry;if(entry.texture)gl.deleteTexture(entry.texture);entry.texture=null;
      if(kind===1){
        const img=el.querySelector('img');if(!img?.complete||!img.naturalWidth)return;
        // Match object-fit: contain without changing the original portrait asset.
        const source=document.createElement('canvas');source.width=Math.min(700,Math.round(entry.rect.width));source.height=Math.round(source.width*entry.rect.height/entry.rect.width);
        const ctx=source.getContext('2d'),scale=Math.min(source.width/img.naturalWidth,source.height/img.naturalHeight),w=img.naturalWidth*scale,h=img.naturalHeight*scale;
        ctx.drawImage(img,(source.width-w)/2,source.height-h,w,h);entry.texture=makeTexture(gl,source);
      }else if(kind===0){
        const base=el.querySelector('.liquid-base'),style=getComputedStyle(el),source=document.createElement('canvas'),scale=Math.min(1.25,1800/entry.rect.width);
        source.width=Math.round(entry.rect.width*scale);source.height=Math.round(entry.rect.height*scale);
        const ctx=source.getContext('2d');ctx.scale(scale,scale);ctx.fillStyle='#fff';ctx.font=`${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        const spacing=parseFloat(style.letterSpacing)||0;let x=0;const text=base.textContent.trim(),metrics=ctx.measureText(text);
        const ascent=metrics.fontBoundingBoxAscent||parseFloat(style.fontSize)*.95,descent=metrics.fontBoundingBoxDescent||parseFloat(style.fontSize)*.23;
        const y=(entry.rect.height-ascent-descent)/2+ascent;
        for(const char of text){ctx.fillText(char,x,y);x+=ctx.measureText(char).width+spacing;}
        entry.texture=makeTexture(gl,source);
      }
    }
    function measure(){
      for(const entry of entries.values())if(entry.visible){
        const el=entry.kind===0?entry.el.querySelector('.liquid-base'):entry.el;
        const old=entry.rect;entry.rect=el.getBoundingClientRect();
        if(entry.kind<2&&(!entry.texture||!old||Math.abs(old.width-entry.rect.width)>1||Math.abs(old.height-entry.rect.height)>1))texture(entry);
      }
      dirty=false;
    }
    function draw(now){
      frame=0;if(disposed||document.hidden)return;
      if(now-last<1000/fps){frame=requestAnimationFrame(draw);return;}last=now;
      const start=performance.now();if(dirty)measure();gl.disable(gl.SCISSOR_TEST);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.SCISSOR_TEST);
      for(const entry of entries.values()){
        if(!entry.visible||!entry.rect||entry.kind<2&&!entry.texture)continue;
        const r=entry.rect;if(r.bottom<=0||r.top>=innerHeight)continue;
        const progress=entry.exit?Math.max(0,1-(now-entry.exit)/280):Math.min(1,(now-entry.start)/1350);
        const ease=1-Math.exp(-.2);entry.hover+=(entry.targetHover-entry.hover)*ease;
        const dx=entry.px-entry.x,dy=entry.py-entry.y;entry.x+=dx*.18;entry.y+=dy*.18;
        gl.viewport(Math.round(r.left*ratio),Math.round((innerHeight-r.bottom)*ratio),Math.max(1,Math.round(r.width*ratio)),Math.max(1,Math.round(r.height*ratio)));
        gl.scissor(Math.max(0,Math.round(r.left*ratio)),Math.max(0,Math.round((innerHeight-r.bottom)*ratio)),Math.min(canvas.width,Math.round(r.width*ratio)),Math.min(canvas.height,Math.round(r.height*ratio)));
        gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,entry.texture||empty);
        function setup(program,pointMode){
          gl.useProgram(program);const u=uniforms.get(program);gl.uniform1i(u.uImage,0);gl.uniform2f(u.uSize,r.width,r.height);gl.uniform2f(u.uPointer,entry.x,entry.y);gl.uniform1f(u.uTime,now*.001);gl.uniform1f(u.uProgress,progress);gl.uniform1f(u.uHover,entry.hover);gl.uniform1f(u.uKind,entry.kind);gl.uniform1f(u.uVariant,entry.variant);gl.uniform1f(u.uPixelRatio,ratio);gl.uniform1f(u.uDepth,Math.max(-1,Math.min(1,(r.top+r.height*.5-innerHeight*.5)/innerHeight)));
          gl.bindBuffer(gl.ARRAY_BUFFER,pointMode?points:buffer);const a=gl.getAttribLocation(program,pointMode?'aPoint':'aPosition');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
        }
        setup(surface,false);gl.drawArrays(gl.TRIANGLES,0,6);
        if((entry.kind===0||entry.kind===2)&&progress<1&&progress>0){setup(particles,true);gl.drawArrays(gl.POINTS,0,coordinates.length/2);}
        entry.el.dataset.gpuReady='true';
      }
      canvas.dataset.frames=String(++renderCount);costAverage=costAverage*.95+(performance.now()-start)*.05;
      if(costAverage>12&&ratio>.55){resize(.8);costAverage=0;}
      if(now<until)frame=requestAnimationFrame(draw);
    }
    const observer=new IntersectionObserver(changes=>{
      for(const change of changes){const entry=entries.get(change.target);if(!entry)continue;entry.visible=change.isIntersecting;if(entry.visible){if(!entry.seen){entry.start=performance.now();entry.seen=true;}dirty=true;wake(1500);}else{entry.hover=entry.targetHover=0;entry.el.removeAttribute('data-gpu-ready');}}
      wake(60);
    });
    function sync(){
      for(const [el,entry]of entries)if(!el.isConnected){observer.unobserve(el);if(entry.texture)gl.deleteTexture(entry.texture);entries.delete(el);}
      document.querySelectorAll(selector).forEach(el=>{if(entries.has(el))return;const kind=el.matches('.ink-boundary')?3:el.matches('[data-shader-project]')?2:el.matches('.portrait-material')?1:0;
        entries.set(el,{el,kind,variant:kind===3?Number(el.classList.contains('boundary-dark')):variants.indexOf(el.dataset.shaderProject),visible:false,seen:false,start:0,rect:null,texture:null,x:.5,y:.5,px:.5,py:.5,hover:0,targetHover:0});observer.observe(el);
      });dirty=true;wake(100);
    }
    const mutations=new MutationObserver(sync);mutations.observe(document.querySelector('main').parentNode,{childList:true,subtree:true});
    function resize(factor=1){if(factor===.8)resolutionScale=Math.max(.45,resolutionScale*.8);ratio=Math.min(software?.7:1.25,devicePixelRatio||1,1800/innerWidth)*resolutionScale;canvas.width=Math.round(innerWidth*ratio);canvas.height=Math.round(innerHeight*ratio);dirty=true;wake(500);}
    function scroll(){dirty=true;active=null;for(const e of entries.values())e.targetHover=0;wake(450);}
    function move(event){
      if(event.pointerType!=='mouse')return;
      const el=event.target.closest(selector),entry=entries.get(el);
      if(active&&active!==entry)active.targetHover=0;
      if(entry?.visible&&entry.rect){entry.px=(event.clientX-entry.rect.left)/entry.rect.width;entry.py=1-(event.clientY-entry.rect.top)/entry.rect.height;entry.targetHover=1;active=entry;wake(1000);}else if(active){active=null;wake(800);}
    }
    function disperse(event){for(const e of entries.values())if(e.el.dataset.shaderProject===event.detail){e.exit=performance.now();wake(320);}}
    function stop(){cancelAnimationFrame(frame);frame=0;}
    function visibility(){if(document.hidden)stop();else{dirty=true;wake(300);}}
    function lose(event){event.preventDefault();disposed=true;stop();canvas.dataset.mode='static';for(const e of entries.values())e.el.removeAttribute('data-gpu-ready');}
    function loaded(event){if(event.target.matches('img')){for(const e of entries.values())if(e.kind===1&&e.visible){texture(e);wake(500);}}}
    function capability(){if(!media.matches)lose({preventDefault(){}});}
    canvas.addEventListener('webglcontextlost',lose);document.addEventListener('load',loaded,true);window.addEventListener('portfolio:disperse',disperse);window.addEventListener('pointermove',move,{passive:true});window.addEventListener('scroll',scroll,{passive:true});window.addEventListener('resize',resize);document.addEventListener('visibilitychange',visibility);media.addEventListener('change',capability);
    resize();sync();document.fonts.ready.then(()=>{if(!disposed){for(const e of entries.values())if(e.visible&&e.kind===0)texture(e);wake(1500);}});
    return()=>{disposed=true;stop();observer.disconnect();mutations.disconnect();for(const e of entries.values()){e.el.removeAttribute('data-gpu-ready');if(e.texture)gl.deleteTexture(e.texture);}canvas.dataset.mode='static';gl.deleteTexture(empty);gl.deleteBuffer(buffer);gl.deleteBuffer(points);gl.deleteProgram(surface);gl.deleteProgram(particles);gl.clear(gl.COLOR_BUFFER_BIT);canvas.removeEventListener('webglcontextlost',lose);document.removeEventListener('load',loaded,true);window.removeEventListener('portfolio:disperse',disperse);window.removeEventListener('pointermove',move);window.removeEventListener('scroll',scroll);window.removeEventListener('resize',resize);document.removeEventListener('visibilitychange',visibility);media.removeEventListener('change',capability);};
  },[quiet,suspended,enabled]);
  return <canvas ref={ref} className="studio-effects" aria-hidden="true"/>;
}
