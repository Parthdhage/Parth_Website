import { useId, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function PaperObject({ variant='fold', className='', quiet=false }) {
  const id=useId().replaceAll(':',''),ref=useRef(null);
  const {scrollYProgress}=useScroll({target:ref,offset:['start end','end start']});
  const y=useTransform(scrollYProgress,[0,1],[14,-14]);
  return <motion.svg ref={ref} className={`paper-object ${className}`} viewBox="0 0 320 320" fill="none" aria-hidden="true" focusable="false" style={{y:quiet?0:y}}>
    <defs>
      <linearGradient id={`${id}-front`} x1="45" y1="35" x2="260" y2="290" gradientUnits="userSpaceOnUse"><stop stopColor="#38636a"/><stop offset=".55" stopColor="#1c444d"/><stop offset="1" stopColor="#0b252e"/></linearGradient>
      <linearGradient id={`${id}-edge`} x1="100" y1="40" x2="220" y2="260" gradientUnits="userSpaceOnUse"><stop stopColor="#efff73"/><stop offset="1" stopColor="#8b9931"/></linearGradient>
      <filter id={`${id}-shadow`} x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dx="4" dy="16" stdDeviation="13" floodColor="#020e13" floodOpacity=".42"/></filter>
      <mask id={`${id}-ring`}><rect width="320" height="320" fill="white"/><circle cx="160" cy="160" r="57" fill="black"/><path d="M160 160L288 94L294 111Z" fill="black"/></mask>
    </defs>
    <g filter={`url(#${id}-shadow)`}>
      {variant==='ring'?<g mask={`url(#${id}-ring)`}><circle cx="160" cy="166" r="112" fill="#071e25"/><circle cx="160" cy="160" r="112" fill={`url(#${id}-front)`}/><path d="M66 102A112 112 0 0 1 258 105" stroke={`url(#${id}-edge)`} strokeWidth="4"/><circle cx="160" cy="160" r="90" stroke="#9abec2" strokeOpacity=".25" strokeWidth=".7"/></g>:<g><path d="M54 179L154 48L261 105L161 240Z" fill={`url(#${id}-front)`}/><path d="M54 179L161 240L241 209L134 148Z" fill="#0c2b34"/><path d="M134 148L241 209L261 105L154 48Z" fill={`url(#${id}-front)`}/><path d="M154 48L261 105L258 111L151 54Z" fill={`url(#${id}-edge)`}/><path d="M55 179L161 240L241 209M154 49L134 148L241 209" stroke="#8baeb3" strokeOpacity=".35" strokeWidth=".8"/></g>}
    </g>
    <path d={variant==='ring'?'M68 102A112 112 0 0 1 258 105':'M55 179L154 49L260 105'} stroke="#b9d5d8" strokeOpacity=".3" strokeWidth=".6"/>
  </motion.svg>;
}
