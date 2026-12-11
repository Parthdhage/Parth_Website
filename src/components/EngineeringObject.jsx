import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, RotateCcw, Move, ChevronLeft, ChevronRight, Play } from 'lucide-react';

const modes=[
  {id:'nlp',label:'01 / NLP',title:'Language intelligence',copy:'Text → TF-IDF features → emotion classification. Explore my XGBoost text classifier.',href:'/projects/emotion',link:'Emotion detection',seed:2},
  {id:'data',label:'02 / DATA',title:'AI-assisted analytics',copy:'CSV data → profiling → analytical functions. Natural-language function selection is in development.',href:'/projects/analyst',link:'AI data analyst',seed:4},
  {id:'ml',label:'03 / ML',title:'Predictive modelling',copy:'Engineered features → regression model → prediction. Explore my Gradient Boosting GPA project.',href:'/projects/gpa',link:'GPA predictor',seed:6},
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
  const drag=useRef(null),frame=useRef(0),pending=useRef(null),timer=useRef(0);
  const info=modes.find(m=>m.id===mode);
  const route=selectedRoute(info.seed);
  const active=hovered||selected;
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
    return {points,rings,sorted:[...nodes].sort((a,b)=>points[b.id].depth-points[a.id].depth)};
  },[angle]);
  useEffect(()=>()=>{cancelAnimationFrame(frame.current);clearTimeout(timer.current);},[]);
  useEffect(()=>{if(quiet){clearTimeout(timer.current);setRunning(false);}},[quiet]);
  const line=(a,b)=>{
    const p=geometry.points[a.id],q=geometry.points[b.id];
    return 'M'+p.x.toFixed(1)+' '+p.y.toFixed(1)+'L'+q.x.toFixed(1)+' '+q.y.toFixed(1);
  };
  function schedule(next){
    pending.current=next;
    if(!frame.current)frame.current=requestAnimationFrame(()=>{frame.current=0;setAngle(pending.current);});
  }
  function down(e){
    if((e.pointerType==='mouse'&&e.button!==0)||!e.isPrimary)return;
    drag.current={id:e.pointerId,x:e.clientX,y:e.clientY,angle,node:e.target.closest('[data-node]')?.dataset.node,moved:false};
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
  function rotate(dx,dy=0){setAngle(a=>({yaw:a.yaw+dx,pitch:clamp(a.pitch+dy,-.65,.65)}));}
  function key(e){
    const delta={ArrowLeft:[-.16,0],ArrowRight:[.16,0],ArrowUp:[0,-.12],ArrowDown:[0,.12]}[e.key];
    if(!delta)return;
    e.preventDefault();rotate(...delta);
  }
  function pulse(){
    clearTimeout(timer.current);setSelected(null);setHovered(null);
    if(quiet){setRunning(false);setSelected('3-'+route[3]);return;}
    setRunning(true);timer.current=setTimeout(()=>{setRunning(false);setSelected('3-'+route[3]);},2350);
  }
  function selectMode(id){clearTimeout(timer.current);setMode(id);setRunning(false);setSelected(null);setHovered(null);}
  function reset(){cancelAnimationFrame(frame.current);frame.current=0;clearTimeout(timer.current);setAngle(initial);setRunning(false);setSelected(null);setHovered(null);}
  const activeNode=nodes.find(n=>n.id===active);
  return <div className="engineering-object neural-object" data-still={quiet} data-dragging={dragging} data-running={running}>
    <div className="engineering-heading"><span>PD / INTELLIGENCE LAB</span><span>FIG. 01 — NEURAL SIGNAL</span></div>
    <div className="engineering-stage">
      <svg className="engineering-svg neural-svg" viewBox="0 0 520 310" role="img" aria-label="Interactive conceptual neural network. Drag or use arrow keys to rotate, select a node or send a signal." tabIndex={0}
        onPointerDown={down} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={()=>{drag.current=null;setDragging(false);}} onKeyDown={key}>
        <defs><radialGradient id="neural-field"><stop stopColor="#32766b" stopOpacity=".35"/><stop offset="1" stopColor="#32766b" stopOpacity="0"/></radialGradient></defs>
        <ellipse cx="260" cy="155" rx="253" ry="145" fill="url(#neural-field)"/>
        {geometry.rings.map((d,i)=><path key={i} d={d} fill="#143e4545" stroke="#739f9e" strokeWidth=".7" strokeDasharray="3 5" opacity=".55" pointerEvents="none"/>)}
        {connections.map(edge=>{
          const routed=edge.a.i===route[edge.a.layer]&&edge.b.i===route[edge.b.layer];
          const linked=active===edge.a.id||active===edge.b.id;
          return <path key={edge.id} d={line(edge.a,edge.b)} fill="none" className="neural-edge" data-route={routed} data-linked={linked} pointerEvents="none"/>;
        })}
        {connections.filter(edge=>edge.a.i===route[edge.a.layer]&&edge.b.i===route[edge.b.layer]).map(edge=><path key={edge.id} d={line(edge.a,edge.b)} pathLength="100" className="neural-pulse" fill="none" style={{animationDelay:edge.a.layer*.55+'s'}} pointerEvents="none"/>)}
        {geometry.sorted.map(n=>{
          const p=geometry.points[n.id],routed=n.i===route[n.layer],highlight=active===n.id;
          return <g key={n.id} data-node={n.id} data-route={routed} data-highlight={highlight} className="neural-node"
            onPointerEnter={e=>{if(e.pointerType==='mouse'&&!drag.current)setHovered(n.id);}} onPointerLeave={()=>setHovered(v=>v===n.id?null:v)}>
            <circle cx={p.x} cy={p.y} r="13" fill="transparent"/>
            <circle className="neural-node-ring" cx={p.x} cy={p.y} r={highlight?10:7.2} pointerEvents="none"/>
            <circle className="neural-node-core" cx={p.x} cy={p.y} r={routed?3.6:2.6} pointerEvents="none"/>
          </g>;
        })}
      </svg>
      <div className="neural-stages" aria-hidden="true">{stageNames.map(name=><span key={name}>{name}</span>)}</div>
      <div className="engineering-hint"><Move size={13} aria-hidden="true"/> Drag to rotate · Tap a node · Send a signal</div>
    </div>
    <div className="engineering-controls" role="group" aria-label="AI and ML projects">
      {modes.map(m=><button type="button" key={m.id} aria-pressed={mode===m.id} onClick={()=>selectMode(m.id)}>{m.label}</button>)}
    </div>
    <div className="engineering-info">
      <div><h2>{info.title}</h2><p>{info.copy}</p><p className="neural-status" aria-live="polite">{running?'Signal propagating…':activeNode?stageNames[activeNode.layer]+' / Node '+(activeNode.i+1):'Illustrative network · not a trained model'}</p></div>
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
