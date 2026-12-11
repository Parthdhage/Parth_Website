import { lazy, Suspense } from 'react';
import data from '../data.json';
import { caseUrl, masterResume as resume } from '../portfolio';
const ArchitectureBoard = lazy(() => import('./ArchitectureBoard'));
const ContactForm = lazy(() => import('./ContactForm'));
const ProjectWalkthrough = lazy(() => import('./ProjectWalkthrough'));
function Tags({items}) {return <p className="tool-list">{items.join(' / ')}</p>;}
function ProjectDetails({ project, quiet }) {
  return <div className="project-detail">
    <div className="detail-meta"><span>{project.category}</span><span>{project.status}</span></div>
    <section><h3>Overview</h3><p>{project.description}</p></section>
    <section><h3>My contribution</h3><p>{project.contribution}</p></section>
    <section><h3>Tools & stack</h3><Tags items={project.tags} /></section>
    <section><h3>Implementation</h3><ProjectWalkthrough key={project.id} project={project} quiet={quiet} /></section>
    {project.evaluation?.length > 0 && <section><h3>{project.id === 'axlemetry' ? 'Documented check results' : project.id === 'analyst' ? 'Testing scope' : 'Evaluation'}</h3><div className="evaluation-grid">{project.evaluation.map(item => <div key={item.label}><span>{item.label}</span><strong>{item.value}</strong><p>{item.context}</p></div>)}</div></section>}
    <section><h3>Project status</h3><p>{project.statusDetail}</p></section>
    {['emotion', 'analyst', 'agri'].includes(project.id) && <details className="project-architecture"><summary>Explore this project’s architecture<span aria-hidden="true">+</span></summary><ArchitectureBoard quiet={quiet} initialScene={{ emotion: 'ml', analyst: 'data', agri: 'software' }[project.id]} /></details>}
    <div className="detail-links"><a className="primary-button" href={caseUrl(project.id)}>Read case study ↗</a>{project.live && <a className="primary-button" href={project.live} target="_blank" rel="noopener noreferrer">{project.id === 'axlemetry' ? 'Try Axlemetry live' : 'Visit website'} ↗</a>}<a className="subtle-button" href={project.source} target="_blank" rel="noopener noreferrer">{project.id === 'ebaja' ? 'View experience' : 'View source'} ↗</a></div>
  </div>;
}
function Credentials() {
  return <div><p className="mb-6 text-base leading-7 text-muted">Six credentials across cloud foundations, machine learning APIs, and generative AI.</p><div className="divide-y divide-edge">{data.credentials.map((item, index) => <a key={item.id} href={item.href} target="_blank" rel="noopener noreferrer" className="credential-entry flex items-start gap-4 py-5 first:pt-0"><span className="mt-1 font-mono text-xs text-muted" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><span className="min-w-0 flex-1"><span className="block text-base font-medium leading-7 tracking-tight text-white">{item.title}</span><span className="mt-1 block text-sm leading-6 text-muted">{item.issuer} · {item.date}</span></span><span className="mt-1 text-xs text-accent">{item.direct ? 'Verify' : 'LinkedIn'}</span></a>)}</div><div className="mt-6 border-t border-edge py-5"><p className="eyebrow !mb-2">MILESTONE</p><p className="text-sm leading-7 text-muted">Represented my college at the <strong className="font-medium text-white">Avishkar Zonal Level Competition</strong>, a research and innovation event.</p></div></div>;
}
function ProfileDetails() {
  return <div className="space-y-7"><p className="text-base leading-8 text-muted">I studied computer engineering at K. J. College of Engineering and Management Research in Pune. My projects range from training text classifiers to building APIs and browser applications.</p><div className="grid grid-cols-2 gap-4 border-t border-edge py-5"><div><span className="font-display text-4xl text-white">2026</span><p className="mt-1 text-sm text-muted">B.E. Computer Engineering</p></div><div><span className="font-display text-4xl text-white">8.0<span className="text-xl text-muted">/10</span></span><p className="mt-1 text-sm text-muted">CGPA</p></div></div><div className="grid gap-6 sm:grid-cols-2">{data.skills.map(group => <div key={group.title}><h3 className="mb-3 text-base font-medium text-white">{group.title}</h3><Tags items={group.items} /></div>)}</div><p className="border-t border-edge pt-6 text-sm leading-7 text-muted">For Team VARCAS, I used Proteus to simulate circuits and CATIA to plan the electrical layout before integration and testing.</p><a className="subtle-button" href={resume} download="Parth_Dhage_Resume.pdf">Download résumé</a></div>;
}


export default function PortfolioDialogContent({dialog,quiet}){
 return <Suspense fallback={<p role="status">Loading details…</p>}>
 {dialog.kind==='project'?<ProjectDetails project={dialog.project} quiet={quiet}/>:dialog.kind==='credentials'?<Credentials/>:dialog.kind==='profile'?<ProfileDetails/>:<ContactForm/>}
 </Suspense>;
}
