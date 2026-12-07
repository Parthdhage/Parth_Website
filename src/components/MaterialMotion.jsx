import { useEffect } from 'react';

export function InkBoundary({ dark = false }) {
  return <svg className={`ink-boundary ${dark?'boundary-dark':''}`} viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 45C130 64 180 8 320 34S525 75 690 35S955 9 1080 40S1300 65 1440 20V80H0Z"/></svg>;
}

// Scroll depth and highlighting stay on compositor properties and finish at rest.
export default function MaterialMotion({ quiet }) {
  useEffect(()=>{
    if(quiet||navigator.connection?.saveData)return;
    const fine=matchMedia('(min-width:768px) and (hover:hover) and (pointer:fine)'),items=new Set();let frame=0;
    const reveal=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('stroke-drawn');reveal.unobserve(e.target);}},{threshold:.5});
    document.querySelectorAll('.liquid-base mark').forEach(el=>{el.classList.add('pigment-stroke');reveal.observe(el);});
    const depth=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting)items.add(e.target);else items.delete(e.target);}schedule();});
    document.querySelectorAll('.portrait-material,.hero-topline,.ink-boundary').forEach(el=>depth.observe(el));
    function draw(){frame=0;for(const el of items){const r=el.getBoundingClientRect(),distance=Math.max(-1,Math.min(1,(r.top+r.height*.5-innerHeight*.5)/innerHeight));el.style.setProperty('--depth',fine.matches?`${(distance*16).toFixed(2)}px`:'0px');}}
    function schedule(){if(!frame&&!document.hidden)frame=requestAnimationFrame(draw);}
    window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule,{passive:true});
    return()=>{cancelAnimationFrame(frame);reveal.disconnect();depth.disconnect();window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);document.querySelectorAll('.pigment-stroke').forEach(el=>el.classList.remove('pigment-stroke','stroke-drawn'));document.querySelectorAll('[style*="--depth"]').forEach(el=>el.style.removeProperty('--depth'));};
  },[quiet]);
  return null;
}
