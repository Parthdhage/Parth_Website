import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll, useTransform } from 'framer-motion';
import { Check, Copy, Menu, Pause, Play, Plus } from 'lucide-react';
import data from './data.json';
import ArchitectureBoard from './components/ArchitectureBoard';
import ContactForm from './components/ContactForm';
import CursorHalo from './components/CursorHalo';
import LiquidText from './components/LiquidText';
import LiquidPointer from './components/LiquidPointer';
import ProjectArtwork from './components/ProjectArtwork';
import { portrait } from './profile';
import ClipReveal from './components/ClipReveal';
import DetailDialog from './components/DetailDialog';

const resume = '/assets/Parth_Dhage_Master_Resume_Credentials.pdf';
const filters = [['all', 'All work'], ['ai', 'AI & ML'], ['data', 'Data & tools'], ['web', 'Full stack'], ['hardware', 'Embedded & EV']];
const easing = [.22, 1, .36, 1];
const motionPreference = '(prefers-reduced-motion: reduce)';
function subscribeMotionPreference(callback) {
  const query = window.matchMedia(motionPreference);
  query.addEventListener('change', callback);
  return () => query.removeEventListener('change', callback);
}
function prefersReducedMotion() { return window.matchMedia(motionPreference).matches; }

function Tags({ items }) {
  return <p className="tool-list">{items.map((item, index) => <span key={item}>{index > 0 && <span className="tool-separator" aria-hidden="true"> / </span>}{item}</span>)}</p>;
}
function ProjectCase({ project, index, quiet, onOpen }) {
  const ordinal = String(data.projects.findIndex(item => item.id === project.id) + 1).padStart(2, '0');
  return <article className={`project-card project-case ${index % 2 ? 'case-dark' : ''}`} data-project={project.id} style={{ '--case-index': index }}>
    <div className="case-content"><div className="case-top"><span>{ordinal} / 07</span><span>{project.status}</span></div><div className="case-description"><LiquidText as="h3" className="case-title">{project.title}</LiquidText><p className="case-summary">{project.summary}</p><p className="case-tools">{project.tags.join(' / ')}</p></div><div className="case-bottom">{project.metric && <div className="case-metric"><strong>{project.metric.value}</strong><p>{project.metric.label}</p></div>}<button type="button" className="pill-button dark-button" onClick={event => onOpen(project, event.currentTarget)} aria-label={`View details for ${project.title}`}>View project <span aria-hidden="true">↗</span></button></div></div>
    <button type="button" className="case-art-button" onClick={event => onOpen(project, event.currentTarget)} aria-label={`Preview ${project.title}`} data-cursor-label="View"><ClipReveal quiet={quiet}><ProjectArtwork project={project} /></ClipReveal></button>
  </article>;
}
function ProjectDetails({ project }) {
  return <div className="project-detail">
    <div className="detail-meta"><span>{project.category}</span><span>{project.status}</span></div>
    <section><h3>Overview</h3><p>{project.description}</p></section>
    <section><h3>My contribution</h3><p>{project.contribution}</p></section>
    <section><h3>Tools & stack</h3><Tags items={project.tags} /></section>
    <section><h3>Implementation</h3>{project.details.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</section>
    {project.evaluation?.length > 0 && <section><h3>{project.id === 'axlemetry' ? 'Documented check results' : project.id === 'analyst' ? 'Testing scope' : 'Evaluation'}</h3><div className="evaluation-grid">{project.evaluation.map(item => <div key={item.label}><span>{item.label}</span><strong>{item.value}</strong><p>{item.context}</p></div>)}</div></section>}
    <section><h3>Project status</h3><p>{project.statusDetail}</p></section>
    <div className="detail-links">{project.live && <a className="primary-button" href={project.live} target="_blank" rel="noopener noreferrer">{project.id === 'axlemetry' ? 'Try Axlemetry live' : 'Visit website'} ↗</a>}<a className="subtle-button" href={project.source} target="_blank" rel="noopener noreferrer">{project.id === 'ebaja' ? 'View experience' : 'View source'} ↗</a></div>
  </div>;
}
function ExperienceRow({ item, quiet }) {
  const [expanded, setExpanded] = useState(false);
  return <div className="border-b border-edge py-5 first:pt-0"><button type="button" className="flex w-full items-start gap-4 text-left" aria-expanded={expanded} aria-controls={`${item.id}-details`} onClick={() => setExpanded(!expanded)}><span className="min-w-0 flex-1"><span className="block font-mono text-[11px] tracking-wide text-[#8da6c8]">{item.date}</span><span className="mt-2 block text-base font-medium tracking-tight text-white">{item.title}</span><span className="mt-1 block text-sm leading-6 text-muted">{item.organization}</span></span><motion.span className="mt-1 text-accent" animate={{ rotate: expanded ? 45 : 0 }} transition={{ duration: quiet ? 0 : .2 }}><Plus size={18} aria-hidden="true" /></motion.span></button><AnimatePresence initial={false}>{expanded && <motion.div id={`${item.id}-details`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: quiet ? 0 : .25, ease: easing }} className="overflow-hidden"><div className="pt-4"><p className="mb-4 text-sm leading-7 text-muted">{item.description}</p>{item.tags.length > 0 && <Tags items={item.tags} />}</div></motion.div>}</AnimatePresence></div>;
}
function Credentials() {
  return <div><p className="mb-6 text-base leading-7 text-muted">Six credentials across cloud foundations, machine learning APIs, and generative AI.</p><div className="divide-y divide-edge">{data.credentials.map((item, index) => <a key={item.id} href={item.href} target="_blank" rel="noopener noreferrer" className="credential-entry flex items-start gap-4 py-5 first:pt-0"><span className="mt-1 font-mono text-xs text-muted" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><span className="min-w-0 flex-1"><span className="block text-base font-medium leading-7 tracking-tight text-white">{item.title}</span><span className="mt-1 block text-sm leading-6 text-muted">{item.issuer} · {item.date}</span></span><span className="mt-1 text-xs text-accent">{item.direct ? 'Verify' : 'LinkedIn'}</span></a>)}</div><div className="mt-6 border-t border-edge py-5"><p className="eyebrow !mb-2">MILESTONE</p><p className="text-sm leading-7 text-muted">Represented my college at the <strong className="font-medium text-white">Avishkar Zonal Level Competition</strong>, a research and innovation event.</p></div></div>;
}
function ProfileDetails() {
  return <div className="space-y-7"><p className="text-base leading-8 text-muted">I’m a Computer Engineering graduate from Pune, focused on Python development, machine learning, and full-stack applications. My projects cover text classification, regression, data processing, REST APIs, and web applications.</p><div className="grid grid-cols-2 gap-4 border-t border-edge py-5"><div><span className="font-display text-4xl text-white">2026</span><p className="mt-1 text-sm text-muted">B.E. Computer Engineering</p></div><div><span className="font-display text-4xl text-white">8.0<span className="text-xl text-muted">/10</span></span><p className="mt-1 text-sm text-muted">CGPA</p></div></div><div className="grid gap-6 sm:grid-cols-2">{data.skills.map(group => <div key={group.title}><h3 className="mb-3 text-base font-medium text-white">{group.title}</h3><Tags items={group.items} /></div>)}</div><p className="border-t border-edge pt-6 text-sm leading-7 text-muted">Alongside software, my electrical systems work with Team VARCAS gave me practical experience in system integration and testing. </p><a className="subtle-button" href={resume} target="_blank" rel="noopener">View master resume</a></div>;
}

export default function App() {
  const reduced = useSyncExternalStore(subscribeMotionPreference, prefersReducedMotion, () => true);
  const [paused, setPaused] = useState(false);
  const quiet = Boolean(reduced || paused);
  const [compact, setCompact] = useState(false);
  const [filter, setFilter] = useState('all');
  const [showAll, setShowAll] = useState(false);
  const [dialog, setDialog] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const hero = useRef(null);
  const { scrollYProgress } = useScroll();
  const { scrollYProgress: heroProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] });
  const portraitY = useTransform(heroProgress, [0, 1], [0, 55]);
  useEffect(() => { try { setPaused(localStorage.getItem('parth-motion') === 'paused'); } catch { /* optional storage */ } }, []);
  useEffect(() => { document.documentElement.classList.toggle('motion-paused', quiet); return () => document.documentElement.classList.remove('motion-paused'); }, [quiet]);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setCompact(!entry.isIntersecting), { rootMargin: '-90px 0px 0px 0px' });
    observer.observe(hero.current); return () => observer.disconnect();
  }, []);
  const matching = useMemo(() => data.projects.filter(project => filter === 'all' || project.categories.includes(filter)), [filter]);
  const visibleProjects = filter === 'all' && !showAll ? matching.slice(0, 3) : matching;
  function openDialog(payload, trigger) { trigger?.focus({ preventScroll: true }); setDialog(payload); setDialogOpen(true); }
  function toggleMotion() { setPaused(value => { const next = !value; try { localStorage.setItem('parth-motion', next ? 'paused' : 'playing'); } catch { /* optional storage */ } return next; }); }
  async function copyEmail() { try { await navigator.clipboard.writeText('dhage.parth82@gmail.com'); setCopied(true); } catch { setCopied(false); } }
  const dialogTitle = dialog?.kind === 'project' ? dialog.project.title : dialog?.kind === 'architecture' ? 'Under the interface' : dialog?.kind === 'profile' ? 'The full toolkit' : dialog?.kind === 'credentials' ? 'Credentials & milestones' : dialog?.kind === 'menu' ? 'Explore' : 'Let’s talk';
  const nav = [['work', 'Projects'], ['about', 'Profile'], ['experience', 'Experience'], ['contact', 'Contact']];
  const menuOpen = dialogOpen && dialog?.kind === 'menu';
  const year = new Intl.DateTimeFormat('en', { year: 'numeric', timeZone: 'Asia/Kolkata' }).format(new Date());

  return <MotionConfig reducedMotion={quiet ? 'always' : 'user'} transition={{ duration: .4, ease: easing }}>
    <a className="skip-link" href="#main">Skip to content</a>
    <motion.div className="reading-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
    <header className={`site-header ${compact ? 'is-scrolled' : ''}`}>
      <a href="#home" className="brand-name" aria-label="Parth Dhage home"><span className="brand-photo" aria-hidden="true"><img src={portrait} alt="" width="40" height="40" /></span><span>Parth<span className="brand-surname"> Dhage</span></span></a>
      <nav className="desktop-nav" aria-label="Main navigation">{nav.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
      <div className="header-controls"><button type="button" className="motion-switch" aria-label={paused ? 'Play animations' : 'Pause animations'} aria-pressed={paused} onClick={toggleMotion}>{paused ? <Play size={14} /> : <Pause size={14} />}</button><button type="button" className="header-contact" onClick={event => openDialog({ kind: 'contact' }, event.currentTarget)}>Let’s talk <span aria-hidden="true">↗</span></button><button type="button" className="menu-switch" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-haspopup="dialog" aria-expanded={menuOpen} onClick={event => openDialog({ kind: 'menu' }, event.currentTarget)}><Menu size={20} /></button></div>
    </header>
    <main id="main">
      <section id="home" ref={hero} className="hero" aria-labelledby="hero-title">
        <div className="hero-stage">
          <ClipReveal quiet={quiet}><LiquidText as="h1" id="hero-title" className="hero-name" aria-label="Parth Dhage">PARTH</LiquidText></ClipReveal>

          <div className="hero-foot"><p className="hero-role"><span aria-hidden="true" />PYTHON / ML / FULL-STACK SOFTWARE</p><div className="hero-actions"><a className="pill-button light-button" href="#work">View my work <span aria-hidden="true">↗</span></a><button type="button" className="light-link" onClick={event => openDialog({ kind: 'contact' }, event.currentTarget)}>Get in touch</button></div></div>
        </div>
        <motion.img className="hero-portrait" src={portrait} alt="Illustrated portrait of Parth Dhage wearing sunglasses and a black T-shirt" width="816" height="917" fetchPriority="high" decoding="async" style={{ y: quiet ? 0 : portraitY }} />
        <aside className="hero-panel">
          <div className="hero-introduction"><p>Hi, I’m <span>Parth.</span> I build <span>Python applications</span>, machine learning models, and full-stack software.</p><ul><li>From the data to the interface</li><li>Built, tested, and documented</li><li>Based in Pune, India</li></ul></div>
          <div className="hero-resume"><p className="eyebrow">MASTER RESUME</p><div><strong>Parth Dhage</strong><p>Computer Engineering graduate · Class of 2026</p><a className="pill-button dark-button" href={resume} target="_blank" rel="noopener">View master resume <span aria-hidden="true">↗</span></a></div><a className="small-text-link" href={resume} download>DOWNLOAD PDF ↓</a></div>
          <div className="hero-panel-bottom"><span className="status-dot" aria-hidden="true" /> Software, AI & data <span>2026 / PUNE</span></div>
        </aside>
      </section>

      <section className="intro page-shell section-space" aria-labelledby="intro-title">
        <p className="eyebrow">THE WAY I THINK</p><ClipReveal quiet={quiet}><LiquidText as="h2" id="intro-title" className="statement">Good software connects the data, the model, and the person using it.</LiquidText></ClipReveal>
        <div className="discipline-strip"><span>Python</span><span>Machine learning</span><span>REST APIs</span><span>Full-stack development</span></div>
        <div className="intro-columns"><div><h3>What I build</h3><p>Python tools, predictive models, data applications, and web software that connect an interface to useful services.</p></div><div><h3>What I’m working on</h3><p>An AI-based data analyst with CSV profiling, analytical functions, and LLM tool selection using FastAPI and Pandas.</p></div><div><h3>What matters to me</h3><p>Clear inputs, useful outputs, and knowing how the pieces fit together. <button className="inline-link" type="button" onClick={event => openDialog({ kind: 'architecture' }, event.currentTarget)}>Explore the architecture ↗</button></p></div></div>
      </section>

      <section id="work" className="work page-shell section-space" aria-labelledby="projects-title">
        <div className="section-heading"><ClipReveal quiet={quiet}><LiquidText as="h2" id="projects-title" className="section-title">Selected work<sup>(07)</sup></LiquidText></ClipReveal><div><p>Models, tools, and applications.<br />The code and the thinking behind them.</p><a className="inline-link" href="https://github.com/Parthdhage?tab=repositories" target="_blank" rel="noopener noreferrer">All repositories ↗</a></div></div>
        <div className="work-toolbar"><div className="project-filters" role="group" aria-label="Filter projects">{filters.map(([key, label]) => <button type="button" key={key} aria-pressed={filter === key} className={`filter-button ${filter === key ? 'is-active' : ''}`} onClick={() => { setFilter(key); setShowAll(false); }}>{label}</button>)}</div><span className="work-count" aria-live="polite">{visibleProjects.length} OF {filter === 'all' ? data.projects.length : matching.length} PROJECTS</span></div>
        <div className="work-list">{visibleProjects.map((project, index) => <ProjectCase key={project.id} project={project} index={index} quiet={quiet} onOpen={(project, trigger) => openDialog({ kind: 'project', project }, trigger)} />)}</div>
        {filter === 'all' && <div className="work-more"><button type="button" className="pill-button dark-button" onClick={() => setShowAll(!showAll)} aria-expanded={showAll}>{showAll ? 'Show featured projects' : 'Show all 7 projects'}<span aria-hidden="true">{showAll ? '−' : '+'}</span></button></div>}
      </section>

      <section className="practice section-space" aria-labelledby="practice-title"><div className="page-shell"><div className="section-heading"><ClipReveal quiet={quiet}><LiquidText as="h2" id="practice-title" className="section-title">Behind the build.</LiquidText></ClipReveal><p>From raw inputs to a working application.<br />A look at the layers I work with.</p></div><div className="practice-list">{[
        ['01', 'The data', 'Ingestion, profiling, and features', 'CSV inputs, missing-value analysis, and TF-IDF text features. The input shapes the rest of the system.'],
        ['02', 'The model', 'Train, compare, evaluate', 'Classification and regression projects with validation context, per-class scores, and held-out evaluation.'],
        ['03', 'The service', 'Bring the pieces together', 'FastAPI and Flask endpoints, serialized model artifacts, and application data served through REST APIs.'],
        ['04', 'The interface', 'Make the work usable', 'React interfaces, Streamlit tools, responsive layouts, and the path from an input to a result.'],
      ].map(([number, title, subtitle, copy]) => <details key={number}><summary><span>{number}</span><LiquidText as="span" className="practice-name">{title}</LiquidText><span className="practice-subtitle">{subtitle}</span><span className="practice-symbol" aria-hidden="true">+</span></summary><p>{copy}</p></details>)}</div><button type="button" className="pill-button light-button" onClick={event => openDialog({ kind: 'architecture' }, event.currentTarget)}>Explore project layers<span aria-hidden="true">↗</span></button></div></section>

      <section id="about" className="about page-shell section-space" aria-labelledby="about-title"><div className="about-photo"><img src={portrait} alt="Parth Dhage" width="816" height="917" loading="lazy" decoding="async" /><span>PARTH DHAGE / PUNE, INDIA</span></div><div className="about-copy"><p className="eyebrow">A LITTLE ABOUT ME</p><ClipReveal quiet={quiet}><LiquidText as="h2" id="about-title" className="section-title">A computer engineer.<br />A practical builder.</LiquidText></ClipReveal><p>I’m a Computer Engineering graduate from Pune. My work moves between Python, machine learning, backend services, and web applications.</p><p>Alongside software, Team VARCAS gave me hands-on experience in electrical integration and testing. It taught me to look at the system as a whole.</p><div className="about-stats"><div><strong>8.0<span>/10</span></strong><p>B.E. CGPA</p></div><div><strong>2026</strong><p>Graduating class</p></div></div><button type="button" className="inline-link" onClick={event => openDialog({ kind: 'profile' }, event.currentTarget)}>View full profile & toolkit ↗</button></div></section>

      <section id="experience" className="experience page-shell section-space" aria-labelledby="experience-title"><div className="section-heading"><ClipReveal quiet={quiet}><LiquidText as="h2" id="experience-title" className="section-title">Experience<br />& learning.</LiquidText></ClipReveal><p>The teams, projects, and foundations<br />that have shaped my work.</p></div><div className="experience-grid"><div className="timeline">{data.experience.map(item => <ExperienceRow item={item} quiet={quiet} key={item.id} />)}</div><aside className="credential-summary"><span className="big-number">06</span><h3>Cloud, data<br />& generative AI.</h3><p>Six credentials from Google Cloud and AWS, plus the Avishkar Zonal Level Competition milestone.</p><button type="button" className="pill-button dark-button" onClick={event => openDialog({ kind: 'credentials' }, event.currentTarget)}>View all credentials <span aria-hidden="true">↗</span></button></aside></div></section>

      <section className="resume-section page-shell"><div className="resume-panel"><div><p className="eyebrow">THE FULL PICTURE</p><LiquidText as="h2" className="section-title">My master résumé.</LiquidText><p>Experience, projects, education, and credentials in one PDF.</p></div><div className="resume-actions"><a href={resume} target="_blank" rel="noopener" className="pill-button light-button">View resume<span aria-hidden="true">↗</span></a><a href={resume} download className="light-link">Download PDF ↓</a></div></div></section>

      <section id="contact" className="contact-section section-space" aria-labelledby="contact-title"><div className="page-shell"><p className="eyebrow">LET’S TALK</p><ClipReveal quiet={quiet}><LiquidText as="h2" id="contact-title" className="contact-title">Have something<br />in mind?</LiquidText></ClipReveal><div className="contact-actions"><button type="button" className="pill-button dark-button" onClick={event => openDialog({ kind: 'contact' }, event.currentTarget)}>Write a message<span aria-hidden="true">↗</span></button><a href="mailto:dhage.parth82@gmail.com">dhage.parth82@gmail.com</a><button type="button" className="copy-button" onClick={copyEmail} aria-label={copied ? 'Email copied' : 'Copy email address'}>{copied ? <Check size={18} /> : <Copy size={18} />}</button><span className="copy-feedback" role="status">{copied ? 'Copied' : ''}</span></div></div></section>
    </main>
    <footer className="site-footer"><div className="page-shell"><div className="footer-top"><div><h3>Say hello.</h3><a href="mailto:dhage.parth82@gmail.com">dhage.parth82@gmail.com</a><p>Pune, India · Computer Engineering</p></div><div><p className="eyebrow">EXPLORE</p>{nav.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</div><div><p className="eyebrow">ELSEWHERE</p><a href="https://github.com/Parthdhage" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/parthdhage/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href={resume} target="_blank" rel="noopener">Master resume ↗</a></div></div><LiquidText as="div" className="footer-wordmark">PARTH DHAGE</LiquidText><div className="footer-bottom"><span>© {year} Parth Dhage</span><span>Software, machine learning & data</span><a href="#home">Back to top ↑</a></div></div></footer>
    <DetailDialog open={dialogOpen} onClose={() => setDialogOpen(false)} title={dialogTitle} quiet={quiet} wide={dialog?.kind === 'architecture' || dialog?.kind === 'profile'} full={dialog?.kind === 'menu'}>
      {dialog?.kind === 'project' ? <ProjectDetails project={dialog.project} /> : dialog?.kind === 'architecture' ? <div className="mx-auto max-w-xl"><p className="mb-6 text-base leading-7 text-muted">Select a project scene and inspect its layers. These are illustrative views of the architectures.</p><ArchitectureBoard quiet={quiet} expanded /></div> : dialog?.kind === 'profile' ? <ProfileDetails /> : dialog?.kind === 'credentials' ? <Credentials /> : dialog?.kind === 'menu' ? <div className="menu-panel"><nav aria-label="Expanded navigation">{nav.map(([id, label], index) => <a key={id} href={`#${id}`} onClick={() => setDialogOpen(false)}><span>0{index + 1}</span><LiquidText>{label}</LiquidText><span aria-hidden="true">↗</span></a>)}</nav><div className="menu-bottom"><a href="mailto:dhage.parth82@gmail.com">dhage.parth82@gmail.com</a><a href={resume} target="_blank" rel="noopener">Master resume ↗</a></div></div> : <ContactForm />}
    </DetailDialog><CursorHalo quiet={quiet} /><LiquidPointer quiet={quiet} />
  </MotionConfig>;
}
