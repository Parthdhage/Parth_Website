import { useEffect, useRef, useState } from 'react';
import { Illustrations } from './ProjectScenes';

export default function ProjectArtwork({ project, quiet }) {
  const ref=useRef(null);
  const [step,setStep]=useState(0);
  const [manual,setManual]=useState(false);
  const [visible,setVisible]=useState(false);
  const playing=visible && !quiet && !manual;
  const Scene=Illustrations[project.id];
  useEffect(()=>{
    let inside=false;
    const update=()=>setVisible(inside && !document.hidden);
    const observer=new IntersectionObserver(([entry])=>{inside=entry.intersectionRatio>=.2;update();},{threshold:[0,.2]});
    observer.observe(ref.current);
    document.addEventListener('visibilitychange',update);
    return ()=>{observer.disconnect();document.removeEventListener('visibilitychange',update);};
  },[]);
  useEffect(()=>{
    if (!playing) return;
    const timer=setTimeout(()=>setStep(s=>(s+1)%3),3600);
    return ()=>clearTimeout(timer);
  },[playing,step]);
  return <figure ref={ref} className="demo" aria-label={project.title+' illustrated example'} data-step={step} data-playing={playing}>
    <svg className="demo-scene" viewBox="0 0 600 224" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="etch" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M-1 1L1 -1M0 6L6 0M5 7L7 5" stroke="#b3d0d1" strokeWidth="1.3"/></pattern>
        <pattern id="dots" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.6" fill="#b3d0d1"/></pattern>
      </defs>
      <path className="register" d="M12 26V12H26M574 12H588V26M12 198V212H26M574 212H588V198"/>
      <Scene/>
    </svg>
    <figcaption>
      <div className="demo-steps" role="group" aria-label={project.title+' illustration steps'}>
        {project.demo.map(([label],i)=><button key={label} type="button" aria-pressed={step===i}
          onClick={()=>{setManual(true);setStep(i);}}>{label}</button>)}
        {!quiet && <button type="button" className="demo-toggle" aria-label={manual?'Play demonstration':'Pause demonstration'} onClick={()=>setManual(!manual)}>{manual?'▶':'Ⅱ'}</button>}
      </div>
      <div className="demo-caption">{project.demo.map(([label,caption],i)=><p key={label} aria-hidden={i!==step}>{caption}</p>)}</div>
    </figcaption>
  </figure>;
}
