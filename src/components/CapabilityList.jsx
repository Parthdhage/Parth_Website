import { memo } from 'react';
import data from '../data.json';

const areas = [
  ['Python & APIs', 'analyst', 'I built FastAPI endpoints that accept a CSV, report missing values and summarise columns. I wrote 20 tests covering the API, calculations and invalid inputs.', 'Python / FastAPI / Pandas / Pytest'],
  ['Machine learning', 'emotion', 'I trained XGBoost to distinguish six emotions in text. It reached 90% accuracy on 2,000 validation samples. I also checked precision and recall for each emotion to see where the model struggled.', 'TF-IDF / XGBoost / Flask'],
  ['Data modelling', 'gpa', 'I compared regression models for student GPA using the same held-out data. Gradient Boosting reduced mean squared error by 12.36% compared with Random Forest. I packaged the model for use in a Flask app.', 'Scikit-learn / Pandas / Flask'],
  ['Full-stack development', 'agri', 'On a team trading prototype, I worked on the React screens, REST endpoints and database behind crop listings and bids. We connected wallets to escrow contracts on a local test network.', 'React / Express / SQLite / Solidity'],
  ['Engineering software', 'axlemetry', 'I turned formulas our team developed into 18 linked calculators. A result can feed the next calculation, even when the inputs use different units. Users can inspect plots and export their work as JSON.', 'Streamlit / Pint / Altair'],
  ['Embedded systems', 'ebaja', 'For Team VARCAS, I simulated control circuits and faults in Proteus, worked on the vehicle layout in CATIA and wrote embedded C for controller interfaces. I helped integrate and test the electrical system on the vehicle.', 'Proteus / CATIA / Embedded C'],
];

function CapabilityList({ onOpen }) {
  return <div className="evidence-list">{areas.map(([name,id,description,tools],i)=>{
    const project=data.projects.find(p=>p.id===id);
    return <article key={id}>
      <h3><span>0{i+1}</span>{name}</h3>
      <div><p>{description}</p><small>{tools}</small>
      <button className="paper-link" type="button" onClick={e=>onOpen(project,e.currentTarget)}>{project.title} ↗</button></div>
    </article>;
  })}</div>;
}

export default memo(CapabilityList);
