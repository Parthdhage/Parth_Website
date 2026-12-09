import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, RotateCcw, Move, ChevronLeft, ChevronRight } from 'lucide-react';

const parts = [
  {id:'battery',label:'01 / ENERGY',title:'Battery & simulation',copy:'From cell-level battery models to system-level energy analysis.',href:'#research',link:'Explore my research'},
  {id:'control',label:'02 / INTELLIGENCE',title:'Control & software',copy:'The connection between embedded logic, data and engineering tools.',href:'/projects/axlemetry',link:'Explore Axlemetry'},
  {id:'motor',label:'03 / MOTION',title:'Electric powertrain',copy:'Inspired by the electrical system I worked on with Team VARCAS.',href:'/projects/ebaja',link:'Explore eBAJA'},
];
const edges=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
function box(x,y,z,w,h,d){
  const p=[[x-w/2,y-h/2,z-d/2],[x+w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z-d/2],[x-w/2,y+h/2,z-d/2],[x-w/2,y-h/2,z+d/2],[x+w/2,y-h/2,z+d/2],[x+w/2,y+h/2,z+d/2],[x-w/2,y+h/2,z+d/2]];
  return edges.map(([a,b])=>[p[a],p[b]]);
}
function cylinder(x,y,z,r,length,axis='x',n=16){
  const ring=offset=>Array.from({length:n},(_,i)=>{
    const a=i*Math.PI*2/n;
    return axis==='x'?[x+offset,y+Math.cos(a)*r,z+Math.sin(a)*r]:[x+Math.cos(a)*r,y+offset,z+Math.sin(a)*r];
  });
  const a=ring(-length/2),b=ring(length/2);
  return [...a.map((p,i)=>[p,a[(i+1)%n]]),...b.map((p,i)=>[p,b[(i+1)%n]]),...a.flatMap((p,i)=>i%4===0?[[p,b[i]]]:[])];
}
const battery=[...box(-150,0,0,114,82,100),...box(-150,-46,0,114,5,100)];
for(let x=0;x<4;x++)for(let z=0;z<3;z++)battery.push(...cylinder(-190+x*27,0,-32+z*32,9,57,'y',8));
const control=[...box(-6,0,0,70,18,90),...box(-6,-17,0,27,13,31)];
for(let i=0;i<5;i++){
  const z=-34+i*17;
  control.push([[-39,-11,z],[-19,-11,z]],[[-19,-11,z],[-19,-11,z*.53]],[[8,-11,z*.53],[24,-11,z*.53]],[[24,-11,z*.53],[24,-11,z]],[[24,-11,z],[29,-11,z]]);
}
for(let i=0;i<4;i++)control.push(...box(-25+i*12,-13,-32,7,5,9));
const motor=[...cylinder(89,0,0,43,58),...cylinder(135,0,0,47,12),...cylinder(161,0,0,29,30),...cylinder(192,0,0,10,48),...cylinder(219,0,0,22,9)];
for(let i=0;i<8;i++){
  const a=i*Math.PI/4,y=Math.cos(a)*40,z=Math.sin(a)*40;
  motor.push([[65,y,z],[112,y,z]],[[135,y,z],[135,y*.63,z*.63]]);
}
const models={battery,control,motor};
const grid=[];
for(let i=-4;i<=4;i++)grid.push([[-236,63,i*25],[236,63,i*25]],[[i*56,63,-100],[i*56,63,100]]);
const initial={yaw:-.52,pitch:.48};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

export default function EngineeringObject({quiet}){
  const [angle,setAngle]=useState(initial);
  const [selected,setSelected]=useState('battery');
  const [hovered,setHovered]=useState(null);
  const [exploded,setExploded]=useState(true);
  const [dragging,setDragging]=useState(false);
  const drag=useRef(null),frame=useRef(0),pending=useRef(null);
  useEffect(()=>()=>cancelAnimationFrame(frame.current),[]);
  const active=hovered||selected;
  const info=parts.find(p=>p.id===active)||parts[0];
  const geometry=useMemo(()=>{
    const shift=id=>exploded?0:id==='battery'?27:id==='motor'?-22:0;
    const a=Math.cos(angle.yaw),b=Math.sin(angle.yaw),c=Math.cos(angle.pitch),d=Math.sin(angle.pitch);
    // Fit all rotations inside the drawing, including steep pitch angles.
    const verticalExtent=66*Math.abs(c)+(236*Math.abs(b)+100*Math.abs(a))*Math.abs(d);
    const scale=Math.min(.99,132/Math.max(1,verticalExtent));
    function project(p,offset=0){
      const x=p[0]+offset,y=p[1],z=p[2],depth=-x*b+z*a;
      return [260+(x*a+z*b)*scale,155+(y*c-depth*d)*scale];
    }
    const path=(lines,offset=0)=>lines.map(line=>line.map((p,i)=>(i?'L':'M')+project(p,offset).map(v=>v.toFixed(1)).join(' ')).join('')).join('');
    const traces=[[-30,30].map(z=>[[-93+shift('battery'),0,z],[-65,0,z],[-65,-11,z*.87],[-42,-11,z*.87]]),[-25,25].map(z=>[[29,-11,z],[49,-11,z],[49,0,z*.76],[60+shift('motor'),0,z*.76]])].flat();
    return {grid:path(grid),traces:traces.map(line=>path([line])),parts:Object.fromEntries(parts.map(p=>[p.id,path(models[p.id],shift(p.id))])),nodes:Object.fromEntries(parts.map(p=>[p.id,project([p.id==='battery'?-150:p.id==='control'?-6:140,-65,0],shift(p.id))]))};
  },[angle,exploded]);
  function schedule(next){
    pending.current=next;
    if(!frame.current)frame.current=requestAnimationFrame(()=>{frame.current=0;setAngle(pending.current);});
  }
  function down(e){
    if(e.button!==0||!e.isPrimary)return;
    drag.current={id:e.pointerId,x:e.clientX,y:e.clientY,angle,part:e.target.closest('[data-part]')?.dataset.part,moved:false};
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);setHovered(null);
  }
  function move(e){
    const s=drag.current;
    if(!s||s.id!==e.pointerId)return;
    const dx=e.clientX-s.x,dy=e.clientY-s.y;
    if(Math.hypot(dx,dy)>5)s.moved=true;
    if(s.moved)schedule({yaw:s.angle.yaw+dx*.009,pitch:clamp(s.angle.pitch+dy*.006,-.65,.9)});
  }
  function end(e){
    const s=drag.current;
    if(!s||s.id!==e.pointerId)return;
    if(e.type==='pointerup'&&!s.moved&&s.part)setSelected(s.part);
    drag.current=null;setDragging(false);
    if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);
  }
  function rotate(dx,dy=0){setAngle(a=>({yaw:a.yaw+dx,pitch:clamp(a.pitch+dy,-.65,.9)}));}
  function key(e){
    const delta={ArrowLeft:[-.14,0],ArrowRight:[.14,0],ArrowUp:[0,-.12],ArrowDown:[0,.12]}[e.key];
    if(!delta)return;
    e.preventDefault();rotate(...delta);
  }
  function reset(){
    cancelAnimationFrame(frame.current);frame.current=0;pending.current=null;setAngle(initial);setExploded(true);setHovered(null);
  }
  return <div className="engineering-object" data-still={quiet} data-dragging={dragging}>
    <div className="engineering-heading"><span>PD / ENGINEERING LAB</span><span>FIG. 01 — CONCEPT MODEL</span></div>
    <div className="engineering-stage">
      <svg className="engineering-svg" viewBox="0 0 520 310" role="img" aria-label="Interactive electric powertrain concept. Drag or use the arrow keys to rotate. Select a component using the controls below." tabIndex={0}
        onPointerDown={down} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={()=>{drag.current=null;setDragging(false);}} onKeyDown={key}>
        <defs><radialGradient id="engineering-glow"><stop stopColor="#326861" stopOpacity=".32"/><stop offset="1" stopColor="#326861" stopOpacity="0"/></radialGradient></defs>
        <ellipse cx="260" cy="160" rx="248" ry="140" fill="url(#engineering-glow)"/>
        <path d={geometry.grid} fill="none" stroke="#6b9899" strokeWidth=".55" opacity=".23" pointerEvents="none"/>
        {geometry.traces.map((d,i)=><path key={i} d={d} fill="none" stroke="#85c7bf" strokeWidth="1.4" strokeDasharray="4 5" pointerEvents="none"/>)}
        {parts.map(p=><g key={p.id} data-part={p.id} className="engineering-part" data-active={active===p.id}
          onPointerEnter={e=>{if(e.pointerType==='mouse'&&!drag.current)setHovered(p.id);}}
          onPointerLeave={()=>setHovered(v=>v===p.id?null:v)}>
          <path d={geometry.parts[p.id]} fill="none" stroke="transparent" strokeWidth="16"/>
          <path className="engineering-wire" d={geometry.parts[p.id]} fill="none" strokeLinecap="round" strokeLinejoin="round" pointerEvents="none"/>
          <circle cx={geometry.nodes[p.id][0]} cy={geometry.nodes[p.id][1]} r="3.5" className="engineering-node" pointerEvents="none"/>
        </g>)}
        {geometry.traces.map((d,i)=><path key={i} className="engineering-signal" d={d} pathLength="100" fill="none" stroke="#f2ff3d" strokeWidth="2.1" strokeLinecap="round" strokeDasharray="4 96" style={{animationDelay:(-i*.8)+'s'}} pointerEvents="none"/>)}
      </svg>
      <div className="engineering-hint"><Move size={13} aria-hidden="true"/> Drag to rotate · Select a component</div>
    </div>
    <div className="engineering-controls" role="group" aria-label="Powertrain components">
      {parts.map(p=><button type="button" key={p.id} aria-pressed={selected===p.id} onClick={()=>{setSelected(p.id);setHovered(null);}}>{p.label}</button>)}
    </div>
    <div className="engineering-info">
      <div><h2>{info.title}</h2><p>{info.copy}</p></div>
      <a href={info.href}>{info.link} <ArrowUpRight size={14} aria-hidden="true"/></a>
    </div>
    <div className="engineering-tools" role="group" aria-label="Model controls">
      <button type="button" onClick={()=>rotate(-.28)} aria-label="Rotate left"><ChevronLeft size={17}/></button>
      <button type="button" onClick={()=>rotate(.28)} aria-label="Rotate right"><ChevronRight size={17}/></button>
      <button type="button" aria-pressed={exploded} onClick={()=>setExploded(v=>!v)}>{exploded?'Compress view':'Explode view'}</button>
      <button type="button" onClick={reset}><RotateCcw size={13} aria-hidden="true"/> Reset</button>
    </div>
  </div>;
}
