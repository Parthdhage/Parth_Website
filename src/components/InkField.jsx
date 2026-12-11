import { useEffect, useRef, useSyncExternalStore } from 'react';
import { createFluidMap } from '../effects/fluidMap';
import { makeTexture } from '../effects/gl';

const query = '(min-width: 768px) and (hover: hover) and (pointer: fine)';
function subscribe(callback) {
  const media = matchMedia(query);
  media.addEventListener('change', callback);
  navigator.connection?.addEventListener?.('change', callback);
  return () => { media.removeEventListener('change', callback); navigator.connection?.removeEventListener?.('change', callback); };
}
function capable() { return matchMedia(query).matches && !navigator.connection?.saveData && !(navigator.hardwareConcurrency<=4 || navigator.deviceMemory<=4); }
const vertex = 'attribute vec2 aPosition;void main(){gl_Position=vec4(aPosition,0.,1.);}';
const fragment = `
precision mediump float;
uniform vec2 uResolution;
uniform float uTime;

uniform sampler2D uFlow;
uniform vec4 uStrokes[10];
uniform float uStrength[10];
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
float segment(vec2 p,vec2 a,vec2 b){vec2 d=b-a;float t=clamp(dot(p-a,d)/max(dot(d,d),.0001),0.,1.);return length(p-a-t*d);}
vec3 ramp(float v){
 vec3 c0=vec3(.13,.30,.33),c1=vec3(.10,.25,.29),c2=vec3(.075,.20,.24),c3=vec3(.04,.14,.18),c4=vec3(.0275,.1059,.1255);
 if(v<.217)return mix(c0,c1,v/.217);
 if(v<.47826)return mix(c1,c2,(v-.217)/.26126);
 if(v<.72826)return mix(c2,c3,(v-.47826)/.25);
 return mix(c3,c4,(v-.72826)/.27174);
}
void main(){
 vec2 uv=gl_FragCoord.xy/uResolution,aspect=vec2(uResolution.x/uResolution.y,1.);
 vec2 p=uv*aspect;
 vec4 flow=texture2D(uFlow,uv);p+=(flow.rg-vec2(128./255.))*.65;
 p+=.16*vec2(noise(p*2.4+uTime*.035),noise(p*2.4+8.3-uTime*.028));

 float first=10.,second=10.;
 for(int i=0;i<8;i++){
  float k=float(i);
  vec2 seed=vec2(hash(vec2(k,2.4)),hash(vec2(k,7.8)))*aspect;
  seed+=vec2(sin(uTime*.12+k*2.3),cos(uTime*.09+k*3.7))*.11;
  float d=length(p-seed);
  if(d<first){second=first;first=d;}else if(d<second){second=d;}
 }
 float field=smoothstep(.005,.28,second-first);
 float ink=flow.b*.75;
 for(int i=0;i<10;i++){
  vec4 s=uStrokes[i];
  float d=segment(uv*aspect,s.xy*aspect,s.zw*aspect);
  ink+=exp(-d*d/ .004)*uStrength[i];
 }
 float grain=hash(gl_FragCoord.xy);
 float hatch=sin((uv.x*1.3+uv.y)*550.);
 float tone=clamp(.15+field*.74-ink*.52+(grain-.5)*.012+hatch*.001,0.,1.);
 vec3 color=ramp(tone);
 color*=.78+.22*smoothstep(0.,.75,uv.y);
 gl_FragColor=vec4(color,1.);
}`;
export default function InkField({ quiet, suspended=false }) {
  const ref = useRef(null);
  const suspendedRef=useRef(suspended),control=useRef(null);
  useEffect(()=>{suspendedRef.current=suspended;control.current?.();},[suspended]);
  const enabled = useSyncExternalStore(subscribe, capable, () => false);
  useEffect(() => {
    const canvas = ref.current;
    canvas.dataset.mode = 'static';
    if (!enabled || quiet) return;
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'low-power', preserveDrawingBuffer: false });
    if (!gl) return;
    function shader(type, source) {
      const value = gl.createShader(type); gl.shaderSource(value, source); gl.compileShader(value);
      if (!gl.getShaderParameter(value, gl.COMPILE_STATUS)) { gl.deleteShader(value); return null; }
      return value;
    }
    const vs = shader(gl.VERTEX_SHADER, vertex), fs = shader(gl.FRAGMENT_SHADER, fragment);
    if (!vs || !fs) { if(vs)gl.deleteShader(vs);if(fs)gl.deleteShader(fs);return; }
    const program = gl.createProgram(); gl.attachShader(program, vs); gl.attachShader(program, fs); gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { gl.deleteProgram(program); gl.deleteShader(vs); gl.deleteShader(fs); return; }
    gl.useProgram(program);
    const buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]), gl.STATIC_DRAW);
    const location = gl.getAttribLocation(program, 'aPosition'); gl.enableVertexAttribArray(location); gl.vertexAttribPointer(location, 2, gl.FLOAT, false, 0, 0);
    const uniform = Object.fromEntries(['uResolution','uTime','uFlow','uStrokes[0]','uStrength[0]'].map(key => [key, gl.getUniformLocation(program,key)]));
    const fluid=createFluidMap(gl),pointerVector=new Float32Array([.5,.5,0,0]);let impulse=0;
    const neutral=fluid?null:makeTexture(gl,null);
    if(neutral)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([128,128,0,255]));
    canvas.dataset.flow=fluid?'advection':'analytic';
    const debug = gl.getExtension('WEBGL_debug_renderer_info');
    const software = debug && /swiftshader|llvmpipe|software/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL));
    const fps = software ? 24 : 30, scale = software ? .28 : .42;
    const strokes = [], vectors = new Float32Array(40), strengths = new Float32Array(10);
    let frame = 0, lastFrame = 0, until = 0, clock = 0, lastTime = 0, previous = null, visible = true, disposed = false;
    const visibleZones = new Set();
    canvas.dataset.mode = 'gpu';
    function render(now) {
      frame = 0;
      if (disposed || !visible || document.hidden || suspendedRef.current) return;
      if (now-lastFrame >= 1000/fps) {
        const dt = Math.min(70, now-(lastTime||now)); clock+=dt*.001;lastTime=now;lastFrame=now;
        const texture=fluid?.step(dt*.001||1/fps,pointerVector,impulse,innerWidth/innerHeight)||neutral;gl.useProgram(program);gl.viewport(0,0,canvas.width,canvas.height);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.enableVertexAttribArray(location);gl.vertexAttribPointer(location,2,gl.FLOAT,false,0,0);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texture);gl.uniform1i(uniform.uFlow,0);impulse=0;
        vectors.fill(0); strengths.fill(0);
        strokes.forEach((stroke,index) => { vectors.set(stroke.points,index*4);strengths[index]=Math.max(0,1-(now-stroke.time)/1000); });
        gl.uniform2f(uniform.uResolution,canvas.width,canvas.height);gl.uniform1f(uniform.uTime,clock);
        gl.uniform4fv(uniform['uStrokes[0]'],vectors);gl.uniform1fv(uniform['uStrength[0]'],strengths);gl.drawArrays(gl.TRIANGLES,0,6);
      }
      if(now<until) frame=requestAnimationFrame(render);
      else lastTime=0;
    }
    function wake(duration=1200) { if(disposed||!visible||document.hidden||suspendedRef.current)return;until=Math.max(until,performance.now()+duration);if(!frame)frame=requestAnimationFrame(render); }
    function stop() { cancelAnimationFrame(frame);frame=0;lastTime=0;previous=null; }
    function resize() {
      const ratio=Math.min(scale,960/innerWidth);canvas.width=Math.max(1,Math.round(innerWidth*ratio));canvas.height=Math.max(1,Math.round(innerHeight*ratio));gl.viewport(0,0,canvas.width,canvas.height);wake(400);
    }
    function pointer(event) {
      if(event.pointerType!=='mouse'||document.querySelector('dialog[open]'))return;
      const now=performance.now(),point=[event.clientX/innerWidth,1-event.clientY/innerHeight];
      if(!previous||now-previous.time>150)previous={point,time:now};
      pointerVector.set([...point,Math.max(-1,Math.min(1,(point[0]-previous.point[0])*30)),Math.max(-1,Math.min(1,(point[1]-previous.point[1])*30))]);impulse=1;
      strokes.unshift({points:[...previous.point,...point],time:now});if(strokes.length>10)strokes.pop();previous={point,time:now};wake();
    }
    function scroll() { previous=null; }
    function visibility() { if(document.hidden)stop();else wake(400); }
    const observer = new IntersectionObserver(entries => { for(const entry of entries){if(entry.isIntersecting)visibleZones.add(entry.target);else visibleZones.delete(entry.target);}visible=visibleZones.size>0;if(visible)wake(500);else stop(); });
    document.querySelectorAll('[data-ink-zone]').forEach(zone=>observer.observe(zone));
    function lost(event) { event.preventDefault();disposed=true;stop();canvas.dataset.mode='static'; }
    canvas.addEventListener('webglcontextlost',lost);
    window.addEventListener('pointermove',pointer,{passive:true});window.addEventListener('scroll',scroll,{passive:true});window.addEventListener('resize',resize,{passive:true});window.addEventListener('blur',stop);document.addEventListener('visibilitychange',visibility);
    control.current=()=>{if(suspendedRef.current)stop();else wake(350);};
    resize();wake(2000);
    return () => { disposed=true;control.current=null;stop();observer.disconnect();fluid?.dispose();if(neutral)gl.deleteTexture(neutral);canvas.dataset.mode='static';canvas.removeEventListener('webglcontextlost',lost);window.removeEventListener('pointermove',pointer);window.removeEventListener('scroll',scroll);window.removeEventListener('resize',resize);window.removeEventListener('blur',stop);document.removeEventListener('visibilitychange',visibility);gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.deleteShader(vs);gl.deleteShader(fs); };
  }, [enabled,quiet]);
  return <div className="ink-field" aria-hidden="true"><canvas ref={ref} /></div>;
}
