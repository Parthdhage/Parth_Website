import { lazy, Suspense, useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Check, Copy, Menu, Pause, Play, Search } from 'lucide-react';
import data from './data.json';
import { email, linkedIn, masterResume, sections, shortResume } from './portfolio';
import { focusDestination } from './navigation';
import { recordResume } from './analytics';
import { Achievements, BuildingNow, DeveloperTerminal, FeaturedWork, GitHubActivity, Toolkit } from './components/PortfolioExtras';
import Hero from './components/Hero';
import LiquidText from './components/LiquidText';
import { portrait } from './profile';
import ResultsStrip from './components/ResultsStrip';
import ProjectStage from './components/ProjectStage';
import CapabilityList from './components/CapabilityList';
import Research from './components/Research';

const DetailDialog = lazy(() => import('./components/DetailDialog'));
const PortfolioDialogContent = lazy(() => import('./components/PortfolioDialogContent'));
const CommandPalette = lazy(() => import('./components/CommandPalette'));
const InkField = lazy(() => import('./components/InkField'));
const PrintAtmosphere = lazy(() => import('./components/PrintAtmosphere'));
const MaterialMotion = lazy(() => import('./components/MaterialMotion'));
const LiquidPointer = lazy(() => import('./components/LiquidPointer'));

const filters = [['all', 'All work'], ['ai', 'AI & ML'], ['data', 'Data & tools'], ['web', 'Full stack'], ['hardware', 'Embedded & EV']];
const navSections = sections.filter(section => section.primary);
const menuSections = sections.filter(section => section.id !== 'home');
const sectionById = Object.fromEntries(sections.map(section => [section.id, section]));

function subscribeMotion(callback) {
  const query = matchMedia('(prefers-reduced-motion: reduce)');
  query.addEventListener('change', callback);
  navigator.connection?.addEventListener?.('change', callback);
  return () => {
    query.removeEventListener('change', callback);
    navigator.connection?.removeEventListener?.('change', callback);
  };
}

function reducedMotion() {
  return matchMedia('(prefers-reduced-motion: reduce)').matches || Boolean(navigator.connection?.saveData);
}

function Section({ id, className = '', children }) {
  const section = sectionById[id];
  return <section id={id} className={'studio-section page-section ' + className} aria-labelledby={id + '-title'}>
    <div className="section-heading">
      <h2 id={id + '-title'} tabIndex={-1}>{section.title}</h2>
    </div>
    {children}
  </section>;
}

function Experience({ item }) {
  return <article className="experience-entry">
    <p className="section-meta">{item.date}</p>
    <h3>{item.title}</h3>
    <p className="section-meta">{item.organization}</p>
    <p>{item.description}</p>
    {!!item.tags.length && <details><summary>Technologies</summary><p className="tool-list">{item.tags.join(' · ')}</p></details>}
  </article>;
}

const dialogTitles = {
  menu: 'Explore the portfolio',
  contact: 'Write a message',
  resume: 'Résumé',
  palette: 'Search the portfolio',
  profile: 'Background and tools',
};

export default function App() {
  const reduced = useSyncExternalStore(subscribeMotion, reducedMotion, () => true);
  const [paused, setPaused] = useState(() => {
    try { return localStorage.getItem('parth-motion') === 'paused'; }
    catch { return false; }
  });
  const [filter, setFilter] = useState('all');
  const [selection, setSelection] = useState(null);
  const [dialog, setDialog] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [effectsReady, setEffectsReady] = useState(false);
  const [copied, setCopied] = useState(false);
  const header = useRef(null);
  const main = useRef(null);
  const afterDialog = useRef(null);
  const quiet = paused || reduced;

  useEffect(() => {
    const start = () => setEffectsReady(true);
    if ('requestIdleCallback' in window) {
      const id = requestIdleCallback(start, { timeout: 1400 });
      return () => cancelIdleCallback(id);
    }
    const id = setTimeout(start, 350);
    return () => clearTimeout(id);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle('motion-paused', quiet);
    return () => document.documentElement.classList.remove('motion-paused');
  }, [quiet]);
  useEffect(() => {
    let frame = 0;
    const elements = sections.map(({ id }) => document.getElementById(id));
    function update() {
      frame = 0;
      const range = document.documentElement.scrollHeight - innerHeight;
      const progress = range > 0 ? Math.max(0, Math.min(1, scrollY / range)) : 0;
      header.current?.style.setProperty('--reading-progress', progress);
      const current = elements.findLast(element => element.getBoundingClientRect().top <= innerHeight * .4);
      setActive(progress === 1 ? 'contact' : current?.id || 'home');
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update); }
    const resize = new ResizeObserver(schedule);
    resize.observe(main.current);
    resize.observe(document.body);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);
  const open = useCallback((payload, trigger) => {
    trigger?.focus({ preventScroll: true });
    setDialog(payload);
    setDialogOpen(true);
  }, []);
  useEffect(() => {
    if (dialog) return;
    function shortcut(event) {
      if (event.defaultPrevented || !(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey ||
        event.key.toLowerCase() !== 'k' || event.target.closest?.('input, textarea, select, [contenteditable], dialog')) return;
      event.preventDefault();
      open({ kind: 'palette' });
    }
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, [dialog, open]);

  const openProject = useCallback((project, trigger) => open({ kind: 'project', project }, trigger), [open]);
  const matching = data.projects.filter(project => filter === 'all' || project.categories.includes(filter));
  function selectFilter(next) {
    setFilter(next);
    if (selection && next !== 'all' && !data.projects.find(project => project.id === selection)?.categories.includes(next)) {
      setSelection(null);
    }
  }
  function toggleMotion() {
    const next = !paused;
    setPaused(next);
    try { localStorage.setItem('parth-motion', next ? 'paused' : 'playing'); } catch {}
  }
  async function copyEmail() {
    try { await navigator.clipboard.writeText(email); setCopied(true); }
    catch { setCopied(false); }
  }
  function jumpFromDialog(event, href, focusInput = false) {
    if (event) event.preventDefault();
    afterDialog.current = () => {
      if (location.hash !== href) history.pushState(null, '', href);
      focusDestination(href, { focusInput, scroll: true });
    };
    setDialogOpen(false);
  }
  function finishDialog() {
    setDialog(null);
    const action = afterDialog.current;
    afterDialog.current = null;
    action?.();
  }
  const year = new Intl.DateTimeFormat('en', { year: 'numeric', timeZone: 'Asia/Kolkata' }).format(new Date());
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    {effectsReady && !reduced && <Suspense fallback={null}>
      <InkField quiet={quiet} suspended={dialogOpen}/>
      <PrintAtmosphere quiet={quiet || dialogOpen}/>
      <MaterialMotion quiet={quiet || dialogOpen}/>
      <LiquidPointer quiet={quiet || dialogOpen}/>
    </Suspense>}
    <header ref={header} className="site-header portfolio-header">
      <a href="#home" className="brand-name" aria-label="Parth Dhage home">PARTH DHAGE</a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navSections.map(({ id, label }) => <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}>{label}</a>)}
      </nav>
      <div className="header-controls">
        <a href={shortResume} download onClick={() => recordResume('short', 'header')} className="header-resume paper-link">Résumé ↓</a>
        <button type="button" className="motion-switch" aria-label="Pause portfolio animations" title={quiet ? 'Play animations' : 'Pause animations'} aria-pressed={quiet} disabled={reduced} onClick={toggleMotion}>{quiet ? <Play size={17}/> : <Pause size={17}/>}</button>
        <button type="button" className="menu-switch" aria-label="Open navigation" aria-haspopup="dialog" aria-expanded={dialogOpen && dialog?.kind === 'menu'} onClick={event => open({ kind: 'menu' }, event.currentTarget)}><Menu size={21}/><span>More</span></button>
        <button className="primary-button header-contact" type="button" onClick={event => open({ kind: 'contact' }, event.currentTarget)}>Contact</button>
      </div>
      <span className="header-progress" aria-hidden="true"/>
    </header>
    <main id="main" ref={main} tabIndex={-1}>
      <Hero quiet={quiet || dialogOpen} onResume={event => open({ kind: 'resume' }, event.currentTarget)}/>
      <ResultsStrip/>
      <Section id="work"><FeaturedWork/></Section>
      <Section id="capabilities" className="section-surface">
        <CapabilityList onOpen={openProject}/>
        <Toolkit/>
        <DeveloperTerminal/>
        <details className="enhance-panel disclosure-panel">
          <summary>Development updates and GitHub activity</summary>
          <BuildingNow/><GitHubActivity quiet={quiet || dialogOpen}/>
        </details>
      </Section>
      <Section id="experience" className="section-surface">
        <div className="portfolio-experience">{data.experience.filter(item => item.id !== 'experience-2').map(item => <Experience key={item.id} item={item}/>)}</div>
      </Section>
      <Section id="all-projects">
        <div className="work-toolbar">
          <div className="project-filters" role="group" aria-label="Filter projects">
            {filters.map(([key, label]) => <button key={key} className="filter-button" type="button" aria-pressed={key === filter} onClick={() => selectFilter(key)}>{label}</button>)}
          </div>
          <p className="work-count" role="status">{matching.length} of {data.projects.length} projects</p>
        </div>
        <ProjectStage projects={matching} all={data.projects} selection={selection} onSelect={setSelection} quiet={quiet || dialogOpen} onOpen={openProject}/>
        <a className="paper-link" href="https://github.com/Parthdhage?tab=repositories">All GitHub repositories ↗</a>
      </Section>
      <Section id="research" className="section-bordered"><Research/></Section>
      <Section id="about" className="section-bordered">
        <div className="about-grid">
          <div className="about-copy">
            <p>I’m Parth, a computer engineering graduate from Pune. I build Python applications, machine learning models and data tools.</p>
            <p>I worked on electrical controls for the Team VARCAS eBAJA vehicle and built the team website. Axlemetry brought our engineering calculations into one Python app.</p>
            <h3>Education</h3>
            <p>{data.experience[2].title} · {data.experience[2].organization}<br/>2022–2026 · 8.0 / 10 CGPA</p>
            <button className="paper-link" type="button" onClick={event => open({ kind: 'profile' }, event.currentTarget)}>View full profile ↗</button>
          </div>
          <figure className="about-portrait">
            <img src={portrait} srcSet="/assets/parth-portrait-illustrated-v2-480.webp 480w, /assets/parth-portrait-illustrated-v2.webp 816w" sizes="(max-width: 650px) 90vw, 400px" alt="Illustrated portrait of Parth Dhage" width="816" height="917" loading="lazy" decoding="async"/>
          </figure>
        </div>
      </Section>
      <Section id="credentials" className="section-bordered">
        <p>{data.credentials.length} Google Cloud and AWS credentials across cloud foundations, machine learning APIs and generative AI.</p>
        <Achievements/>
        <div className="credential-milestone"><h3>Avishkar Zonal Level Competition</h3><p>Represented my college at the research and innovation event.</p></div>
      </Section>
      <Section id="contact" className="section-surface">
        <p>I’m interested in Python, machine learning and full-stack roles. Email me to discuss an opportunity or project.</p>
        <div className="project-actions contact-actions">
          <button type="button" className="primary-button" onClick={event => open({ kind: 'contact' }, event.currentTarget)}>Write a message</button>
          <a className="subtle-button" href={linkedIn}>LinkedIn ↗</a>
        </div>
        <div className="contact-address">
          <a href={'mailto:' + email}>{email}</a>
          <button type="button" className="copy-button" aria-label="Copy email address" onClick={copyEmail}>{copied ? <Check size={19}/> : <Copy size={19}/>}</button>
          <span className="copy-feedback" role="status">{copied ? 'Copied' : ''}</span>
        </div>
      </Section>
    </main>
    <footer className="site-footer portfolio-footer">
      <div className="footer-top">
        <div><span className="micro">Explore</span>{menuSections.map(({ id, label }) => <a key={id} href={'#' + id}>{label}</a>)}</div>
        <div><span className="micro">Links</span><a href="https://github.com/Parthdhage">GitHub ↗</a><a href={linkedIn}>LinkedIn ↗</a><a href={shortResume} download onClick={() => recordResume('short', 'footer')}>One-page résumé ↓</a><a href={masterResume} download onClick={() => recordResume('full', 'footer')}>Full résumé & credentials ↓</a><a href="/?view=recruiter">Recruiter view ↗</a></div>
        <p>Parth Dhage<br/>Pune, India</p>
      </div>
      <LiquidText quiet={quiet} as="div" className="footer-wordmark">PARTH DHAGE</LiquidText>
      <div className="footer-bottom"><span>© {year} Parth Dhage</span><a href="#home">Back to top ↑</a></div>
    </footer>
    {dialog && <Suspense fallback={<p className="dialog-loading" role="status">Opening…</p>}>
      <DetailDialog open={dialogOpen} onClose={() => setDialogOpen(false)} onClosed={finishDialog}
        title={dialog.kind === 'project' ? dialog.project.title : dialogTitles[dialog.kind]} quiet={quiet} wide={['profile', 'resume'].includes(dialog.kind)}>
        {dialog.kind === 'menu' ? <div className="portfolio-menu">
          <button type="button" className="primary-button" onClick={() => open({ kind: 'palette' })}><Search size={17} aria-hidden="true"/> Search portfolio</button>
          <nav aria-label="Expanded navigation">
            {menuSections.map(({ id, label }) => <a key={id} className="paper-link" href={'#' + id} onClick={event => jumpFromDialog(event, '#' + id)}>{label}</a>)}
          </nav>
          <div className="project-actions">
            <a href="#terminal" className="subtle-button" onClick={event => jumpFromDialog(event, '#terminal', true)}>Terminal</a>
            <a href="#toolkit" className="subtle-button" onClick={event => jumpFromDialog(event, '#toolkit')}>Toolkit</a>
            <a href={shortResume} className="subtle-button" download onClick={() => recordResume('short', 'menu')}>Download résumé</a>
            <a href="/?view=recruiter" className="subtle-button">Recruiter view</a>
          </div>
        </div> : dialog.kind === 'palette' ? <Suspense fallback={<p role="status">Loading search…</p>}>
          <CommandPalette jump={href => jumpFromDialog(null, href, href === '#terminal')} open={kind => open({ kind })}/>
        </Suspense> : <PortfolioDialogContent key={dialog.kind} dialog={dialog} quiet={quiet}/>}
      </DetailDialog>
    </Suspense>}
  </>;
}
