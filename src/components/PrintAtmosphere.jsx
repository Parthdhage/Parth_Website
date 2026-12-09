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

export default function PrintAtmosphere({quiet}){
  const ref=useRef(null);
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
  return <div className="print-atmosphere" ref={ref} aria-hidden="true" style={{'--near':near,'--far':far,'--sparks':glow}}><span/><i className="atmosphere-sparks"/></div>;
}
