import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, RotateCcw, Move, ChevronLeft, ChevronRight, Play } from 'lucide-react';

const modes=[
  {id:'nlp',label:'Text',title:'Language intelligence',copy:'Text → TF-IDF features → emotion classification. Explore my XGBoost text classifier.',href:'/projects/emotion',link:'Emotion detection',seed:2},
  {id:'data',label:'Data',title:'AI-assisted analytics',copy:'CSV data → profiling → analytical functions. Natural-language function selection is in development.',href:'/projects/analyst',link:'AI data analyst',seed:4},
  {id:'ml',label:'Regression',title:'Predictive modelling',copy:'Engineered features → regression model → prediction. Explore my Gradient Boosting GPA project.',href:'/projects/gpa',link:'GPA predictor',seed:6},
];
const stageNames=['Input','Features','Model','Output'];
const counts=[5,9,9,5];
const nodes=counts.flatMap((count,layer)=>Array.from({length:count},(_,i)=>{
  const theta=i*Math.PI*2/count+layer*.39;
  const radius=layer===0||layer===3?66:96;
  return {id:layer+'-'+i,layer,i,p:[-163+layer*108.7,Math.cos(theta)*radius,Math.sin(theta)*radius]};
}));
const connections=nodes.flatMap(a=>nodes.filter(b=>b.layer===a.layer+1).map(b=>({a,b,id:a.id+'>'+b.id})));
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const initial={yaw:-.38,pitch:.28};
const selectedRoute=(seed)=>counts.map((n,layer)=>(seed*(layer+1)+layer*2)%n);

export default function EngineeringObject({quiet}){
  const [mode,setMode]=useState('nlp');
  const [angle,setAngle]=useState(initial);
  const [selected,setSelected]=useState(null);
  const [hovered,setHovered]=useState(null);
  const [running,setRunning]=useState(false);
  const [dragging,setDragging]=useState(false);
  const [manual,setManual]=useState(false);
  const [hidden,setHidden]=useState(() => document.hidden);
  const still=quiet||hidden;
  const drag=useRef(null),frame=useRef(0),pending=useRef(null),timer=useRef(0);
  const displayedAngle = useRef(initial);
  const orbitPhase = useRef(0);
  const lastFrame = useRef(0);
  const info=modes.find(m=>m.id===mode);
  const route=selectedRoute(info.seed);
  const active=hovered||selected;
  const traced=selected==='3-'+route[3];
  const geometry=useMemo(()=>{
    const a=Math.cos(angle.yaw),b=Math.sin(angle.yaw),c=Math.cos(angle.pitch),d=Math.sin(angle.pitch);
    // Bound the projected mesh so it cannot clip at steep rotation angles.
    const vertical=96*Math.abs(c)+(163*Math.abs(b)+96*Math.abs(a))*Math.abs(d);
    const horizontal=163*Math.abs(a)+96*Math.abs(b);
    const scale=Math.min(1.12,137/Math.max(1,vertical),242/Math.max(1,horizontal));
    function project(p){
      const [x,y,z]=p,depth=-x*b+z*a;
      return {x:260+(x*a+z*b)*scale,y:155+(y*c-depth*d)*scale,depth:y*d+depth*c};
    }
    const points=Object.fromEntries(nodes.map(n=>[n.id,project(n.p)]));
    const rings=counts.map((n,l)=>{
      const pts=nodes.filter(node=>node.layer===l).map(node=>points[node.id]);
      return 'M'+pts.map(p=>p.x.toFixed(1)+' '+p.y.toFixed(1)).join('L')+'Z';
    });
    const coordinates = Object.fromEntries(Object.entries(points).map(([id, point]) =>
      [id, point.x.toFixed(1) + ' ' + point.y.toFixed(1)]));
    const edges = connections.map(edge => {
      const depth = (points[edge.a.id].depth + points[edge.b.id].depth) / 2;
      const band = depth > 55 ? 0 : depth > -55 ? 1 : 2;
      return { ...edge, band, path: 'M' + coordinates[edge.a.id] + 'L' + coordinates[edge.b.id] };
    });
    return {points,rings,edges,sorted:[...nodes].sort((a,b)=>points[b.id].depth-points[a.id].depth)};
  },[angle]);
  useEffect(()=>()=>{cancelAnimationFrame(frame.current);clearTimeout(timer.current);},[]);
  useEffect(() => {
    const update = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);
  useEffect(() => {
    if (!still) return;
    clearTimeout(timer.current);
    stopRotation();
    setRunning(false);
  }, [still]);
  useEffect(() => {
    if (still || manual || running || hovered) return;
    let frameId = 0;
    let last;
    function orbit(now) {
      last ??= now;
      if (now - last >= 15) {
        orbitPhase.current += Math.min(now - last, 48) / 1900;
        const phase = orbitPhase.current;
        showAngle({ yaw: initial.yaw + Math.sin(phase) * .48, pitch: initial.pitch + Math.sin(phase * .8) * .15 });
        last = now;
      }
      frameId = requestAnimationFrame(orbit);
    }
    frameId = requestAnimationFrame(orbit);
    return () => cancelAnimationFrame(frameId);
  }, [still, manual, running, hovered]);
  const paths = ['', '', ''];
  let routePath = '';
  let linkedPath = '';
  const signal = [];
  for (const edge of geometry.edges) {
    const onRoute = edge.a.i === route[edge.a.layer] && edge.b.i === route[edge.b.layer];
    if (active === edge.a.id || active === edge.b.id) linkedPath += edge.path;
    else if (onRoute) routePath += edge.path;
    else paths[edge.band] += edge.path;
    if (onRoute) signal.push(edge);
  }
  function stopRotation() {
    cancelAnimationFrame(frame.current);
    frame.current = 0;
    lastFrame.current = 0;
  }
  function showAngle(next) {
    displayedAngle.current = next;
    setAngle(next);
  }
  function easeRotation(now) {
    const elapsed = lastFrame.current ? now - lastFrame.current : 16;
    lastFrame.current = now;
    const weight = 1 - Math.exp(-elapsed / 26);
    const current = displayedAngle.current;
    const target = pending.current;
    const yaw = target.yaw - current.yaw;
    const pitch = target.pitch - current.pitch;
    if (Math.abs(yaw) + Math.abs(pitch) < .005) {
      showAngle(target);
      stopRotation();
      return;
    }
    showAngle({ yaw: current.yaw + yaw * weight, pitch: current.pitch + pitch * weight });
    frame.current = requestAnimationFrame(easeRotation);
  }
  function schedule(next) {
    if (still) { showAngle(next); return; }
    pending.current = next;
    if (!frame.current) frame.current = requestAnimationFrame(easeRotation);
  }
  function down(e){
    if((e.pointerType==='mouse'&&e.button!==0)||!e.isPrimary)return;
    setManual(true);
    stopRotation();
    drag.current={id:e.pointerId,x:e.clientX,y:e.clientY,angle:displayedAngle.current,node:e.target.closest('[data-node]')?.dataset.node,moved:false};
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);setHovered(null);
  }
  function move(e){
    const s=drag.current;
    if(!s||s.id!==e.pointerId)return;
    const dx=e.clientX-s.x,dy=e.clientY-s.y;
    if(Math.hypot(dx,dy)>5)s.moved=true;
    if(s.moved)schedule({yaw:s.angle.yaw+dx*.008,pitch:clamp(s.angle.pitch+dy*.005,-.65,.65)});
  }
  function end(e){
    const s=drag.current;
    if(!s||s.id!==e.pointerId)return;
    if(e.type==='pointerup'&&!s.moved)setSelected(s.node||null);
    drag.current=null;setDragging(false);
    if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);
  }
  function rotate(dx,dy=0) {
    setManual(true);
    stopRotation();
    const current = displayedAngle.current;
    showAngle({ yaw: current.yaw + dx, pitch: clamp(current.pitch + dy, -.65, .65) });
  }
  function key(e){
    const delta={ArrowLeft:[-.16,0],ArrowRight:[.16,0],ArrowUp:[0,-.12],ArrowDown:[0,.12]}[e.key];
    if(!delta)return;
    e.preventDefault();rotate(...delta);
  }
  function pulse(){
    clearTimeout(timer.current);setSelected(null);setHovered(null);
    if(still){setRunning(false);setSelected('3-'+route[3]);return;}
    setRunning(true);timer.current=setTimeout(()=>{setRunning(false);setSelected('3-'+route[3]);},2350);
  }
  function selectMode(id){clearTimeout(timer.current);setMode(id);setRunning(false);setSelected(null);setHovered(null);}
  function reset(){stopRotation();clearTimeout(timer.current);orbitPhase.current=0;showAngle(initial);setManual(false);setRunning(false);setSelected(null);setHovered(null);}
  const activeNode=nodes.find(n=>n.id===active);
  return <div className="engineering-object neural-object" data-still={still} data-dragging={dragging} data-running={running && !still} data-traced={traced}>
    <div className="engineering-heading"><span>Interactive neural network</span></div>
    <div className="engineering-stage">
      <svg className="engineering-svg neural-svg" viewBox="0 0 520 310" role="img" aria-label="Interactive conceptual neural network. Drag or use arrow keys to rotate, select a node or send a signal." tabIndex={0}
        onPointerDown={down} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={()=>{drag.current=null;setDragging(false);}} onKeyDown={key}>
        <g className="neural-scales" fill="none" pointerEvents="none">
          <ellipse cx="260" cy="155" rx="238" ry="133"/>
          <ellipse cx="260" cy="155" rx="215" ry="118" strokeDasharray="2 6"/>
          <path d="M260 15v16m0 248v16M15 155h16m458 0h16"/>
        </g>
        {geometry.rings.map((d,i)=><path key={i} d={d} fill="#143e4545" stroke="#739f9e" strokeWidth=".7" strokeDasharray="3 5" opacity=".55" pointerEvents="none"/>)}
        {paths.map((path, band) => <path key={band} d={path} fill="none" className="neural-edge"
          opacity={[.11, .18, .26][band]} pointerEvents="none"/>)}
        <path d={routePath} pathLength="100" fill="none" className="neural-edge" data-route="true" pointerEvents="none"/>
        <path d={routePath} pathLength="100" fill="none" className="neural-ambient" pointerEvents="none"/>
        <path d={linkedPath} fill="none" className="neural-edge" data-linked="true" pointerEvents="none"/>
        {signal.map(edge => <path key={edge.id} d={edge.path} pathLength="100" className="neural-pulse" fill="none"
          style={{ animationDelay: edge.a.layer * .55 + 's' }} pointerEvents="none"/>)}
        {geometry.sorted.map(n=>{
          const p=geometry.points[n.id],routed=n.i===route[n.layer],highlight=active===n.id;
          const radius = clamp(1.02 - p.depth / 750, .78, 1.22);
          return <g key={n.id} data-node={n.id} data-route={routed} data-highlight={highlight} className="neural-node"
            onPointerEnter={e=>{if(e.pointerType==='mouse'&&!drag.current)setHovered(n.id);}} onPointerLeave={()=>setHovered(v=>v===n.id?null:v)}>
            <circle cx={p.x} cy={p.y} r="13" fill="transparent"/>
            <circle className="neural-node-ring" cx={p.x} cy={p.y} r={(highlight ? 10 : 7.2) * radius} pointerEvents="none"/>
            <circle className="neural-node-core" cx={p.x} cy={p.y} r={(routed ? 3.6 : 2.6) * radius} pointerEvents="none"/>
          </g>;
        })}
      </svg>
      <div className="neural-stages" aria-hidden="true">{stageNames.map(name=><span key={name}>{name}</span>)}</div>
      <div className="engineering-hint"><Move size={13} aria-hidden="true"/> Drag to rotate or tap a node.</div>
    </div>
    <div className="engineering-controls" role="group" aria-label="AI and ML projects">
      {modes.map(m=><button type="button" key={m.id} aria-pressed={mode===m.id} onClick={()=>selectMode(m.id)}>{m.label}</button>)}
    </div>
    <div className="engineering-info" key={mode}>
      <div><h2>{info.title}</h2><p>{info.copy}</p><p className="neural-status" aria-live="polite">{running?'Signal propagating…':traced?'Signal reached the output along the highlighted path.':activeNode?stageNames[activeNode.layer]+' / Node '+(activeNode.i+1):'Send a signal to see the path from input to output.'}</p></div>
      <a href={info.href}>{info.link} <ArrowUpRight size={14} aria-hidden="true"/></a>
    </div>
    <div className="engineering-tools" role="group" aria-label="Network controls">
      <button type="button" onClick={()=>rotate(-.28)} aria-label="Rotate left"><ChevronLeft size={17}/></button>
      <button type="button" onClick={()=>rotate(.28)} aria-label="Rotate right"><ChevronRight size={17}/></button>
      <button type="button" className="neural-run" onClick={pulse} disabled={running}><Play size={13} aria-hidden="true"/> Send signal</button>
      <button type="button" onClick={reset}><RotateCcw size={13} aria-hidden="true"/> Reset</button>
    </div>
  </div>;
}
