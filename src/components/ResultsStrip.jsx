import data from '../data.json';
import { caseUrl, flagshipProjects } from '../portfolio';

const [emotion, analyst, axlemetry] = flagshipProjects;
const measures = [
  { ...emotion.metric, href: caseUrl(emotion.id) + '#results' },
  { value: data.projects.length, label: 'projects in the portfolio', href: '#all-projects' },
  { ...axlemetry.metric, href: caseUrl(axlemetry.id) + '#implementation' },
  { value: analyst.evaluation.find(item => item.label === 'Authored test cases').value, label: 'analyst API and analysis tests authored', href: caseUrl(analyst.id) + '#results' },
];

export default function ResultsStrip() {
  return <dl className="results-strip" aria-label="Portfolio results">
    {measures.map(({ href, label, value }) => <div key={href}>
      <dt>{label}</dt>
      <dd><a href={href} aria-label={value + ' ' + label}>{value}<span aria-hidden="true">↗</span></a></dd>
    </div>)}
  </dl>;
}
