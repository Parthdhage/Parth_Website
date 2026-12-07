import { useState } from 'react';
import { motion } from 'framer-motion';

const areas = [
  { title:'Python development', text:'Backend services, numerical tools, and applications built with Python, Flask, FastAPI, and Streamlit.', projects:'Emotion Detection / AI-Based Data Analyst / Axlemetry' },
  { title:'Machine learning', text:'Text classification, regression, feature engineering, and model evaluation with scikit-learn and XGBoost.', projects:'Emotion Detection / Student Performance Predictor' },
  { title:'Full-stack web', text:'Responsive React interfaces, REST APIs, databases, and connected application workflows.', projects:'Agri-Handshake / Team VARCAS Website' },
  { title:'Data applications', text:'CSV profiling, analytical functions, unit-aware calculations, and practical tools for working with data.', projects:'AI-Based Data Analyst / Axlemetry' },
  { title:'Systems integration', text:'Electrical controls, simulation, and embedded interfacing from my work with Team VARCAS.', projects:'eBAJA Vehicle Electrical System' },
];
export default function CapabilityList({ quiet }) {
  const [selected,setSelected] = useState(0);
  return <div className="capability-browser"><div className="capability-list" role="tablist" aria-label="Explore capabilities" aria-orientation="vertical">{areas.map((area,index) => <motion.button type="button" key={area.title} role="tab" id={`capability-tab-${index}`} aria-selected={selected===index} aria-controls={selected===index?'capability-panel':undefined} tabIndex={selected===index?0:-1} onClick={()=>setSelected(index)} onKeyDown={event=>{if(!['ArrowDown','ArrowUp','Home','End'].includes(event.key))return;event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?areas.length-1:(index+(event.key==='ArrowDown'?1:-1)+areas.length)%areas.length;setSelected(next);event.currentTarget.parentElement.querySelectorAll('button')[next].focus();}} initial={quiet?false:{clipPath:'inset(0 0 100% 0)'}} whileInView={{clipPath:'inset(0 0 0% 0)'}} viewport={{once:true,amount:.3}} transition={{duration:quiet?0:.9,ease:[.16,1,.3,1]}}><span className="capability-index">0{index+1}</span><span>{area.title}</span><span className="capability-arrow" aria-hidden="true">↗</span></motion.button>)}</div><div className="capability-panel" role="tabpanel" id="capability-panel" aria-labelledby={`capability-tab-${selected}`} tabIndex={0}><motion.div key={selected} initial={quiet?false:{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:quiet?0:.35}}><p>{areas[selected].text}</p><span className="micro">IN THE WORK</span><p className="capability-projects">{areas[selected].projects}</p></motion.div></div></div>;
}
