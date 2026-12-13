import { recordEvent } from '../analytics';
import { lazy, Suspense, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import PrintAtmosphere from './PrintAtmosphere';
import EmotionDemo from './EmotionDemo';
import ProjectActions from './ProjectActions';
import EvidenceImage from './EvidenceImage';
import AnalystExample from './AnalystExample';
import data from '../data.json';
import { caseUrl, challenges, projectContext } from '../portfolio';
import confusion from '../emotionEvaluation.json';
import gpaEvaluation from '../gpaEvaluation.json';

const ArchitectureBoard = lazy(() => import('./ArchitectureBoard'));
const ProjectWalkthrough = lazy(() => import('./ProjectWalkthrough'));

const scene = { emotion: 'ml', analyst: 'data', agri: 'software', axlemetry: 'vehicle', gpa: 'regression', varcas: 'website', ebaja: 'controls' };
const clips = {
  emotion: 'An example sentence goes through the browser classifier and returns a label with scores.',
  analyst: 'The local FastAPI app profiles a sample CSV and returns the result in Swagger UI.',
  gpa: 'The local Flask app accepts study and attendance inputs and returns a GPA prediction.',
  axlemetry: 'The Streamlit toolkit opens a vehicle calculator and displays calculated results.',
  varcas: 'A scroll through the public Team VARCAS website.',
  agri: 'A walkthrough of the team prototype’s local React interface.',
};
const preference = '(prefers-reduced-motion: reduce)';
function subscribe(callback) {
  const query = matchMedia(preference);
  query.addEventListener('change', callback);navigator.connection?.addEventListener?.('change',callback);
  return () => {query.removeEventListener('change', callback);navigator.connection?.removeEventListener?.('change',callback);};
}
const reduced = () => matchMedia(preference).matches || Boolean(navigator.connection?.saveData);
function manuallyPaused() {
  try { return localStorage.getItem('parth-motion') === 'paused'; }
  catch { return false; }
}

function ConfusionMatrix() {
  const [percent, setPercent] = useState(false);
  const [selected, setSelected] = useState(0);
  const totals = confusion.matrix.map(row => row.reduce((sum, value) => sum + value, 0));
  const row = confusion.matrix[selected];
  const correct = row[selected];
  const total = totals[selected];
  const missed = row.map((value, index) => ({ value, index })).filter(item => item.index !== selected)
    .sort((a, b) => b.value - a.value)[0];
  const format = (value, rowTotal) => percent ? (100 * value / rowTotal).toFixed(1) + '%' : value;
  return <>
    <div className="enhance-actions" role="group" aria-label="Confusion matrix units">
      <button className="subtle-button" aria-pressed={!percent} onClick={() => setPercent(false)}>Counts</button>
      <button className="subtle-button" aria-pressed={percent} onClick={() => setPercent(true)}>Row percentages</button>
    </div>
    <div className="matrix-wrap">
    <table className="confusion-matrix">
      <caption>Confusion matrix · 2,000 validation samples. Rows are actual labels. Columns are predicted labels.</caption>
      <thead><tr><th scope="col">Actual</th>{confusion.labels.map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
      <tbody>{confusion.matrix.map((row, index) => <tr key={confusion.labels[index]} data-selected={selected === index}>
        <th scope="row"><button aria-pressed={selected === index} onClick={() => setSelected(index)}>{confusion.labels[index]}</button></th>
        {row.map((value, column) => <td key={confusion.labels[column]} data-correct={index === column}
          style={{ backgroundColor: `rgb(162 191 72 / ${.32 * Math.sqrt(value / totals[index])})` }}>
          {format(value, totals[index])}
        </td>)}
      </tr>)}</tbody>
    </table>
    </div>
    <div className="matrix-compact">
      <label>Actual emotion
        <select value={selected} onChange={event => setSelected(Number(event.target.value))}>
          {confusion.labels.map((label, index) => <option key={label} value={index}>{label}</option>)}
        </select>
      </label>
      <dl aria-label="Predictions for the selected emotion">
        {row.map((value, column) => <div key={confusion.labels[column]} data-correct={selected === column}>
          <dt>{confusion.labels[column]}</dt><dd>{format(value, total)}</dd>
        </div>)}
      </dl>
    </div>
    <p aria-live="polite">Select an emotion to inspect its errors. The model identified {correct} of {total} {confusion.labels[selected]} examples correctly ({(100 * correct / total).toFixed(1)}% recall). Its most frequent mix-up was {confusion.labels[missed.index]} ({missed.value} examples).</p>
  </>;
}

function ModelResults({ id }) {
  const [metric, setMetric] = useState('mse');
  if (id === 'emotion') return <ConfusionMatrix/>;
  if (id !== 'gpa') return null;
  const error = metric === 'mse';
  const models = [['Random Forest', 'random_forest'], ['Gradient Boosting', 'gradient_boosting']].map(([label, key]) => [label, gpaEvaluation.models[key][error ? 'mse' : 'r2']]);
  return <figure className="model-comparison">
    <figcaption>{error ? 'Mean squared error on the current 0–4 GPA held-out split. Lower is better.' : 'R² on the current 0–4 GPA held-out split. Higher is better.'}</figcaption>
    <div className="enhance-actions" role="group" aria-label="Regression comparison metric">
      <button className="subtle-button" aria-pressed={error} onClick={() => setMetric('mse')}>MSE</button>
      <button className="subtle-button" aria-pressed={!error} onClick={() => setMetric('r2')}>R²</button>
    </div>
    <ul className="score-list">{models.map(([label, value]) =>
      <li key={label}><span>{label}</span><meter min="0" max={error ? .15 : 1} value={value} aria-label={label} /><span>{value.toFixed(4)}</span></li>)}</ul>
    <details>
      <summary>Historical notebook chart: earlier 1–10 rescaled target</summary>
      <p>This historical chart used an earlier 1–10 target rescaling. Current metrics above use the original 0–4 GPA and shared training/serving pipeline.</p>
      <img src="/assets/gpa-notebook-results.png" loading="lazy"
        alt="Historical Random Forest scatterplot on the earlier rescaled GPA target; not current pipeline evaluation" />
    </details>
  </figure>;
}

function InteractiveDetails({ label, render }) {
  const [open, setOpen] = useState(false);
  return <details className="case-interaction" onToggle={event => setOpen(event.currentTarget.open)}>
    <summary>{label}</summary>
    {open && <Suspense fallback={<p role="status">Loading interactive details…</p>}>{render()}</Suspense>}
  </details>;
}

export default function CaseStudy({ id }) {
  const nav = useRef(null);
  const quiet = useSyncExternalStore(subscribe, reduced, () => true) || manuallyPaused();
  const project = data.projects.find(item => item.id === id);
  const context = projectContext[id];
  useEffect(() => {
    if (project) {
      document.title = project.title + ' | Parth Dhage';
      recordEvent('case_open', { projectId: project.id });
    }
    let frame=0,last=-1;
    const update=()=>{
      frame=0;
      const progress=Math.max(0,Math.min(1,window.scrollY/150));
      if(progress===last)return;
      last=progress;
      nav.current?.style.setProperty('--nav-progress',progress.toFixed(4));
    };
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};
    update();
    window.addEventListener('scroll',schedule,{passive:true});
    return ()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);};
  }, [project]);
  if (!project) return <main className="case-page"><h1>Project not found</h1><a href="/#all-projects">Return to projects</a></main>;

  return <main className="case-page" id="main" data-motion={quiet ? 'paused' : 'playing'}>
    <a className="skip-link" href="#case-content">Skip to case study</a><PrintAtmosphere quiet={quiet}/>
    <nav ref={nav} className="case-nav case-bar" aria-label="Project navigation"><a href="/#work">← Selected work</a><a href="/">Parth Dhage</a></nav>
    <header className="case-header" id="case-content">
      <h1>{project.title}</h1>
      <p>{project.summary}</p>
      <ProjectActions project={project} placement="case"/>
    </header>
    <section className="case-context enhance-panel" aria-labelledby="context-title">
      <h2 id="context-title">Project context</h2>
      <dl>
        <div><dt>Team and role</dt><dd>{context.who}</dd></div>
        <div><dt>When</dt><dd>{context.when}</dd></div>
        <div><dt>Where</dt><dd>{context.where}</dd></div>
        <div><dt>Why</dt><dd>{context.why}</dd></div>
        <div className="case-outcome"><dt>Outcome</dt><dd>{context.outcome}</dd></div>
      </dl>
      {id === 'ebaja' && <a className="paper-link" href="/#ebaja-battery-title">See the powertrain research and recognition</a>}
      {id === 'agri' && <a className="paper-link" href="/#agrihandshake-title">Read about the companion research</a>}
    </section>
    {['emotion', 'analyst', 'axlemetry', 'ebaja'].includes(id) && <div className="enhance-panel"><EvidenceImage id={id}/></div>}
    {id === 'emotion' && <section className="enhance-panel" id="try-it"><h2>Try the emotion classifier</h2><EmotionDemo /></section>}
    {id === 'analyst' && <AnalystExample/>}
    {clips[id] && <section className="enhance-panel" id="recording">
      <h2>Recorded project preview</h2>
      <figure>
        <video className="project-clip" controls playsInline preload="none" poster={`/assets/${id}-preview.webp`}
          aria-label={`${project.title} screen recording`}>
          <source src={`/assets/${id}-preview.mp4`} type="video/mp4" />
        </video>
        <figcaption>{clips[id]}</figcaption>
      </figure>
    </section>}
    {id === 'ebaja' && <figure className="enhance-panel hardware-preview" id="vehicle">
      <img src="/assets/varcas-vehicle-v1.webp" loading="lazy" alt="3D render of the Team VARCAS eBAJA vehicle" />
      <figcaption>Team VARCAS eBAJA vehicle design</figcaption>
    </figure>}
    <section className="enhance-panel"><h2>Architecture</h2><InteractiveDetails label="Explore the architecture" render={() => <ArchitectureBoard quiet={quiet} initialScene={scene[id]}/>}/></section>
    <section className="enhance-panel" id="implementation"><h2>Implementation</h2>
      {project.details.map(detail => <p key={detail}>{detail}</p>)}
      <InteractiveDetails label="Walk through the implementation" render={() => <ProjectWalkthrough project={project} quiet={quiet}/>}/>
    </section>
    <section className="enhance-panel"><h2>Challenges</h2><p>{challenges[id]}</p></section>
    <section className="enhance-panel" id="results">
      <h2>Results & status</h2>
      {project.evaluation.length > 0 && <dl className="evaluation-grid">
        {project.evaluation.map(item => <div key={item.label}><dt>{item.label}</dt><dd><strong>{item.value}</strong><p>{item.context}</p></dd></div>)}
      </dl>}
      {id === 'emotion' ? <section id="validation-matrix"><h3>Validation confusion matrix</h3><ModelResults id={id}/></section> : <ModelResults id={id}/>}
      <p>{project.statusDetail}</p>
    </section>
    <nav className="case-nav case-list" aria-label="Related projects">{context.related.map(relatedId => {
      const related = data.projects.find(item => item.id === relatedId);
      return <a key={relatedId} href={caseUrl(relatedId)}>{related.title}</a>;
    })}<a href="/#all-projects">Project archive</a></nav>
  </main>;
}
