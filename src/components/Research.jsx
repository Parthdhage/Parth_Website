import { ArrowUpRight, BookOpen, Award } from 'lucide-react';

const papers = [{
  id: 'ebaja-battery',
  index: '01',
  title: 'Hierarchical Battery Pack Integration and Parametric Analysis for eBAJA Electric All-Terrain Vehicle Powertrain Simulation in MATLAB/Simulink',
  authors: ['Mrunal Dhawade', 'Parth Dhage'],
  journal: 'IJRASET',
  journalFull: 'International Journal for Research in Applied Science & Engineering Technology',
  date: 'June 2026',
  doi: '10.22214/ijraset.2026.83506',
  summary: 'We replaced the lumped battery in the MathWorks eBAJA vehicle model with a hierarchical pack built in Simscape Battery Builder: five 4S16P module assemblies, each cell a first-order Thevenin equivalent circuit. A monitoring layer tracks pack and per-module SOC, voltage and current. An energy analytics subsystem turns pack power into kWh consumed and two range estimates. A parametric study of gear ratio, mass and pack configuration gives design guidance for competition vehicles.',
  award: 'Top 10 · MathWorks eBAJA Challenge 2026, MATLAB simulation round',
  figures: [
    { label: 'Pack', value: '72 V', context: '80 Ah · 5.76 kWh nominal' },
    { label: 'Observable states', value: '39', context: 'Per-cell and per-module signals' },
    { label: 'Energy used', value: '0.149 kWh', context: '1000 s run on a 600 s ATV cycle' },
    { label: 'Projected range', value: '≈95 km', context: 'Linear estimator, full charge' },
  ],
  keywords: ['MATLAB/Simulink', 'Simscape Battery', 'Thevenin ECM', 'State of charge', 'Range estimation', 'Powertrain simulation'],
  links: [
    { label: 'Read on ResearchGate', href: 'https://www.researchgate.net/publication/407573326_Hierarchical_Battery_Pack_Integration_and_Parametric_Analysis_for_eBAJA_Electric_All-Terrain_Vehicle_Powertrain_Simulation_in_MATLABSimulink', primary: true },
    { label: 'Journal page', href: 'https://www.ijraset.com/research-paper/hierarchical-battery-pack-integration-and-parametric-analysis-for-ebaja-electric' },
    { label: 'DOI', href: 'https://doi.org/10.22214/ijraset.2026.83506' },
  ],
}];

function Paper({ paper }) {
  return <article className="research-paper" aria-labelledby={`${paper.id}-title`}>
    <div className="research-rail">
      <span className="research-index" aria-hidden="true">{paper.index}</span>
      <dl className="research-facts">
        <div><dt className="micro">Published in</dt><dd><abbr title={paper.journalFull}>{paper.journal}</abbr></dd></div>
        <div><dt className="micro">Date</dt><dd>{paper.date}</dd></div>
        <div><dt className="micro">DOI</dt><dd className="research-doi">{paper.doi}</dd></div>
      </dl>
    </div>
    <div className="research-body">
      <p className="research-kicker"><BookOpen size={14} aria-hidden="true"/>Journal article · Peer-reviewed</p>
      <h3 id={`${paper.id}-title`} className="research-title">{paper.title}</h3>
      <p className="research-authors">{paper.authors.map((name, i) => <span key={name}>{i > 0 && ', '}{name === 'Parth Dhage' ? <strong>{name}</strong> : name}</span>)}</p>
      <p className="research-summary">{paper.summary}</p>
      <p className="research-award"><Award size={16} aria-hidden="true"/>{paper.award}</p>
      <div className="evaluation-grid research-figures">{paper.figures.map(item => <div key={item.label}><span>{item.label}</span><strong>{item.value}</strong><p>{item.context}</p></div>)}</div>
      <p className="tool-list research-keywords">{paper.keywords.map((item, index) => <span key={item}>{index > 0 && <span className="tool-separator" aria-hidden="true"> / </span>}{item}</span>)}</p>
      <div className="research-links">{paper.links.map(link => <a key={link.href} className={link.primary ? 'primary-button' : 'paper-link'} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}<ArrowUpRight size={15} aria-hidden="true"/></a>)}</div>
    </div>
  </article>;
}

export default function Research() {
  return <div className="research-list">{papers.map(paper => <Paper key={paper.id} paper={paper}/>)}</div>;
}
