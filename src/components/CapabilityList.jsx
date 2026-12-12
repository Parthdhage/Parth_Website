import { memo } from 'react';
import data from '../data.json';

const areas = [
  ['Python & APIs', 'analyst', 'I built FastAPI endpoints that accept CSV files, report missing values and summarize columns.', 'Python / FastAPI / Pandas / Pytest'],
  ['Machine learning', 'emotion', 'I trained an XGBoost text classifier that reached 90% accuracy across six emotions on 2,000 validation samples.', 'TF-IDF / XGBoost / Flask'],
  ['Data modelling', 'gpa', 'I compared GPA regressors on a 479-row held-out split and served the selected Gradient Boosting pipeline through Flask.', 'Scikit-learn / Pandas / Flask'],
  ['Full-stack development', 'agri', 'I built React screens, REST endpoints and database integrations for a team agricultural trading prototype.', 'React / Express / SQLite / Solidity'],
  ['Engineering software', 'axlemetry', 'I built 18 linked engineering calculators that carry results forward and convert units.', 'Streamlit / Pint / Altair'],
  ['Embedded systems', 'ebaja', 'I simulated circuits in Proteus, planned the vehicle layout in CATIA and wrote embedded C for Team VARCAS.', 'Proteus / CATIA / Embedded C'],
];

function CapabilityList({ onOpen }) {
  return <div className="evidence-list">{areas.map(([name,id,description,tools])=>{
    const project=data.projects.find(p=>p.id===id);
    return <article key={id}>
      <h3>{name}</h3>
      <div><p>{description}</p><small>{tools}</small>
      <button className="paper-link" type="button" onClick={e=>onOpen(project,e.currentTarget)}>{project.title} ↗</button></div>
    </article>;
  })}</div>;
}

export default memo(CapabilityList);
