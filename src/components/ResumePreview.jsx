import { useState } from 'react';
import { shortResume, masterResume } from '../portfolio';
import { recordResume } from '../analytics';

const versions = [
  { title: 'One page', url: shortResume },
  { title: 'Full résumé & credentials', url: masterResume },
];

export default function ResumePreview() {
  const [selected, setSelected] = useState(0);
  const version = versions[selected];
  const [embed] = useState(() => matchMedia('(min-width: 751px)').matches && navigator.pdfViewerEnabled);
  return <div className="resume-preview">
    <label>Résumé version
      <select className="form-input" value={selected} onChange={event => setSelected(Number(event.target.value))}>
        {versions.map(({ title }, index) => <option key={title} value={index}>{title}</option>)}
      </select>
    </label>
    <div className="project-actions">
      <a className="primary-button" href={version.url} target="_blank" rel="noopener noreferrer">Open PDF</a>
      <a className="subtle-button" href={version.url} download onClick={() => recordResume(selected ? 'full' : 'short', 'preview')}>Download</a>
    </div>
    {embed && <iframe key={version.url} title={version.title + ' résumé PDF'} src={version.url} tabIndex={-1}/>}
  </div>;
}
