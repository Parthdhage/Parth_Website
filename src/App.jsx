import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useMemo, useState, useSyncExternalStore } from 'react';
import Hero from './components/Hero';
import { Check, Copy, Menu, Pause, Play, Plus } from 'lucide-react';
import data from './data.json';
import { Achievements, BuildingNow, DeveloperTerminal, FeaturedWork, GitHubActivity, Toolkit } from './components/PortfolioExtras';
import { caseUrl, masterResume as resume, shortResume } from './portfolio';

import LiquidText from './components/LiquidText';
import LiquidPointer from './components/LiquidPointer';
import { portrait } from './profile';
import ClipReveal from './components/ClipReveal';

import InkField from './components/InkField';
import PrintAtmosphere from './components/PrintAtmosphere';
import MaterialMotion from './components/MaterialMotion';

import SplitText from './components/SplitText';
import PaperObject from './components/PaperObject';
import ProjectStage from './components/ProjectStage';
import CapabilityList from './components/CapabilityList';
import Research from './components/Research';

const ArchitectureBoard = lazy(() => import('./components/ArchitectureBoard'));
const ContactForm = lazy(() => import('./components/ContactForm'));
const DetailDialog = lazy(() => import('./components/DetailDialog'));
const ProjectWalkthrough = lazy(() => import('./components/ProjectWalkthrough'));

const filters = [['all','All work'],['ai','AI & ML'],['data','Data & tools'],['web','Full stack'],['hardware','Embedded & EV']];
const preference = '(prefers-reduced-motion: reduce)';
function subscribeMotion(callback){const query=matchMedia(preference);query.addEventListener('change',callback);return()=>query.removeEventListener('change',callback);}
function reducedMotion(){return matchMedia(preference).matches;}
function SectionMark({ number, title, meta }) { return <div className="section-marker"><span>/{number}</span><h2>{title}</h2><p>{meta}</p></div>; }

function Tags({ items }) {
  return <p className="tool-list">{items.map((item, index) => <span key={item}>{index > 0 && <span className="tool-separator" aria-hidden="true"> / </span>}{item}</span>)}</p>;
}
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
function ExperienceRow({ item }) {
  return <details className="timeline-entry border-b border-edge py-5 first:pt-0">
    <summary>
      <span className="block font-mono text-xs text-muted">{item.date}</span>
      <strong className="block mt-2">{item.title}</strong>
      <span className="block text-sm text-muted">{item.organization}</span>
      <Plus aria-hidden="true" size={18}/>
    </summary>
    <p className="my-4 text-sm leading-7 text-muted">{item.description}</p>
    {item.tags.length > 0 && <Tags items={item.tags}/>}
  </details>;
}
function Credentials() {
  return <div><p className="mb-6 text-base leading-7 text-muted">Six credentials across cloud foundations, machine learning APIs, and generative AI.</p><div className="divide-y divide-edge">{data.credentials.map((item, index) => <a key={item.id} href={item.href} target="_blank" rel="noopener noreferrer" className="credential-entry flex items-start gap-4 py-5 first:pt-0"><span className="mt-1 font-mono text-xs text-muted" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><span className="min-w-0 flex-1"><span className="block text-base font-medium leading-7 tracking-tight text-white">{item.title}</span><span className="mt-1 block text-sm leading-6 text-muted">{item.issuer} · {item.date}</span></span><span className="mt-1 text-xs text-accent">{item.direct ? 'Verify' : 'LinkedIn'}</span></a>)}</div><div className="mt-6 border-t border-edge py-5"><p className="eyebrow !mb-2">MILESTONE</p><p className="text-sm leading-7 text-muted">Represented my college at the <strong className="font-medium text-white">Avishkar Zonal Level Competition</strong>, a research and innovation event.</p></div></div>;
}
function ProfileDetails() {
  return <div className="space-y-7"><p className="text-base leading-8 text-muted">I studied computer engineering at K. J. College of Engineering and Management Research in Pune. My projects range from training text classifiers to building APIs and browser applications.</p><div className="grid grid-cols-2 gap-4 border-t border-edge py-5"><div><span className="font-display text-4xl text-white">2026</span><p className="mt-1 text-sm text-muted">B.E. Computer Engineering</p></div><div><span className="font-display text-4xl text-white">8.0<span className="text-xl text-muted">/10</span></span><p className="mt-1 text-sm text-muted">CGPA</p></div></div><div className="grid gap-6 sm:grid-cols-2">{data.skills.map(group => <div key={group.title}><h3 className="mb-3 text-base font-medium text-white">{group.title}</h3><Tags items={group.items} /></div>)}</div><p className="border-t border-edge pt-6 text-sm leading-7 text-muted">For Team VARCAS, I used Proteus to simulate circuits and CATIA to plan the electrical layout before integration and testing.</p><a className="subtle-button" href={resume} target="_blank" rel="noopener">View master resume</a></div>;
}

export default function App() {
  const reduced=useSyncExternalStore(subscribeMotion,reducedMotion,()=>true);
  const [paused,setPaused]=useState(false),[filter,setFilter]=useState('all');
  const [dialog,setDialog]=useState(null),[dialogOpen,setDialogOpen]=useState(false),[copied,setCopied]=useState(false),[active,setActive]=useState('home');
  const quiet=Boolean(paused||reduced);

  const header=useRef(null),navRef=useRef(null);
  useEffect(()=>{
    let frame=0,last=-1;
    function update(){
      frame=0;
      const progress=Math.max(0,Math.min(1,window.scrollY/150));
      if(progress===last)return;
      last=progress;
      header.current?.style.setProperty('--nav-progress',progress.toFixed(4));
    }
    function schedule(){if(!frame)frame=requestAnimationFrame(update);}
    update();
    window.addEventListener('scroll',schedule,{passive:true});
    return ()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);};
  },[]);
  useEffect(()=>{try{setPaused(localStorage.getItem('parth-motion')==='paused');}catch{}},[]);
  useEffect(()=>{document.documentElement.classList.toggle('motion-paused',quiet);return()=>document.documentElement.classList.remove('motion-paused');},[quiet]);
  useEffect(()=>{
    const sections=['home','work','about','capabilities','experience','research','contact'].map(id=>document.getElementById(id));
    const update=()=>setActive(sections.filter(section=>section.getBoundingClientRect().top<=innerHeight*.4).at(-1)?.id||'home');
    let observer;
    const observe=()=>{
      observer?.disconnect();
      const line=Math.floor(innerHeight*.4);
      observer=new IntersectionObserver(update,{rootMargin:'-'+line+'px 0px -'+(innerHeight-line-2)+'px 0px'});
      sections.forEach(section=>observer.observe(section));
      update();
    };
    observe();
    window.addEventListener('resize',observe);
    return ()=>{observer.disconnect();window.removeEventListener('resize',observe);};
  },[]);
  useLayoutEffect(()=>{
    const nav=navRef.current;
    if(!nav)return;
    let hovered=null,focused=null;
    const position=(link,prefix)=>{
      if(!link)return;
      nav.style.setProperty('--'+prefix+'-x',link.offsetLeft+'px');
      nav.style.setProperty('--'+prefix+'-w',link.offsetWidth+'px');
    };
    const place=()=>{
      const link=nav.querySelector('[aria-current]');
      nav.toggleAttribute('data-indicator',Boolean(link));
      position(link,'nav');
      const target=hovered||focused;
      nav.toggleAttribute('data-hover',Boolean(target));
      position(target,'hover');
    };
    const enter=e=>{hovered=e.target.closest('a');place();};
    const leave=()=>{hovered=null;place();};
    const focus=e=>{focused=e.target.closest('a');place();};
    const blur=e=>{focused=e.relatedTarget instanceof Element&&nav.contains(e.relatedTarget)?e.relatedTarget.closest('a'):null;place();};
    const resize=new ResizeObserver(place);
    resize.observe(nav);
    nav.querySelectorAll('a').forEach(link=>resize.observe(link));
    nav.addEventListener('pointerover',enter);
    nav.addEventListener('pointerleave',leave);
    nav.addEventListener('focusin',focus);
    nav.addEventListener('focusout',blur);
    place();
    return ()=>{resize.disconnect();nav.removeEventListener('pointerover',enter);nav.removeEventListener('pointerleave',leave);nav.removeEventListener('focusin',focus);nav.removeEventListener('focusout',blur);nav.removeAttribute('data-hover');};
  },[active]);
  const matching=useMemo(()=>data.projects.filter(project=>filter==='all'||project.categories.includes(filter)),[filter]);
  const openProject=(project,trigger)=>open({kind:'project',project},trigger);
  function open(payload,trigger){trigger?.focus({preventScroll:true});setDialog(payload);setDialogOpen(true);}
  function toggle(){setPaused(value=>{const next=!value;try{localStorage.setItem('parth-motion',next?'paused':'playing');}catch{}return next;});}
  async function copy(){try{await navigator.clipboard.writeText('dhage.parth82@gmail.com');setCopied(true);}catch{setCopied(false);}}
  const nav=[['work','Projects'],['about','Profile'],['capabilities','Capabilities'],['experience','Experience'],['research','Research'],['contact','Contact']];
  const dialogTitle=dialog?.kind==='project'?dialog.project.title:dialog?.kind==='credentials'?'Credentials & milestones':dialog?.kind==='profile'?'Background and tools':dialog?.kind==='menu'?'Explore':'Let’s talk';
  const year=new Intl.DateTimeFormat('en',{year:'numeric',timeZone:'Asia/Kolkata'}).format(new Date());
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <InkField quiet={quiet||dialogOpen} /><PrintAtmosphere quiet={quiet||dialogOpen}/><MaterialMotion quiet={quiet||dialogOpen}/>
    <div className="reading-progress" aria-hidden="true"/>
    <header ref={header} className={`site-header ${active==='home'?'at-home':''}`}><a href="#home" className="brand-name" aria-label="Parth Dhage home">PARTH DHAGE<span>COMPUTER ENGINEER</span></a><nav ref={navRef} className="desktop-nav" aria-label="Main navigation">{[['work','Projects'],['about','Profile'],['experience','Experience'],['research','Research']].map(([id,label])=><a key={id} href={`#${id}`} aria-current={active===id?'location':undefined}>{label}</a>)}</nav><div className="header-controls"><a href={shortResume} target="_blank" rel="noopener" className="header-resume paper-link">RÉSUMÉ ↗</a><button type="button" className="motion-switch" aria-label={paused?'Play animations':'Pause animations'} aria-pressed={paused} onClick={toggle}>{paused?<Play size={16}/>:<Pause size={16}/>}</button><button type="button" className="menu-switch" aria-label="Open navigation" aria-haspopup="dialog" aria-expanded={dialogOpen&&dialog?.kind==='menu'} onClick={event=>open({kind:'menu'},event.currentTarget)}><Menu size={22}/></button><button className="mobile-contact" type="button" onClick={event=>open({kind:'contact'},event.currentTarget)}>Contact ↗</button></div></header>
    <main id="main">
      <Hero quiet={quiet || dialogOpen}/>
      <section id="work" className="work" aria-labelledby="projects-title"><div className="work-heading studio-section"><PaperObject variant="ring" className="work-paper"/><SectionMark number="02" title="Project index" meta="SELECT A PROJECT TO SEE HOW IT WORKS"/><div className="work-intro"><ClipReveal quiet={quiet}><LiquidText quiet={quiet} as="h2" id="projects-title" className="section-title">PROJECTS.</LiquidText></ClipReveal><a className="paper-link" href="https://github.com/Parthdhage?tab=repositories" target="_blank" rel="noopener noreferrer">ALL REPOSITORIES ↗</a></div><FeaturedWork quiet={quiet || dialogOpen}/><div className="work-toolbar"><div className="project-filters" role="group" aria-label="Filter projects">{filters.map(([key,label])=><button key={key} type="button" className="filter-button" aria-pressed={filter===key} onClick={()=>setFilter(key)}>{label}</button>)}</div><span className="work-count" aria-live="polite">{matching.length} OF {data.projects.length} PROJECTS</span></div></div><ProjectStage projects={matching} all={data.projects} quiet={quiet||dialogOpen} onOpen={openProject}/></section>
      <section id="about" className="profile-section studio-section" aria-labelledby="about-title"><SectionMark number="03" title="Profile" meta="PUNE, INDIA"/><div className="profile-introduction"><ClipReveal quiet={quiet}><LiquidText quiet={quiet} as="h2" id="about-title" className="studio-statement">WHERE I <mark>STARTED.</mark></LiquidText></ClipReveal><SplitText as="p" quiet={quiet}>I’m Parth, a computer engineering graduate from Pune. I work mostly in Python. Sometimes the question is how much a model can tell from a sentence. Other times it’s how to spare a teammate from entering the same measurement into several calculators.</SplitText></div><div className="profile-spread"><aside className="profile-caption"><span className="micro">EDUCATION</span><p>B.E. Computer Engineering<br/>2022—2026<br/>8.0 / 10 CGPA</p><a className="paper-link" href={resume} target="_blank" rel="noopener">VIEW MASTER RÉSUMÉ ↗</a></aside><figure className="profile-portrait"><div className="portrait-material" data-liquid-surface><span className="liquid-ink portrait-detail" style={{backgroundImage:`url(${portrait})`}} aria-hidden="true"/><img src={portrait} alt="Illustrated portrait of Parth Dhage wearing sunglasses and a black T-shirt" width="816" height="917" loading="lazy" decoding="async"/></div><figcaption>PARTH DHAGE / SOFTWARE, ML & DATA</figcaption></figure><div className="profile-note"><span className="micro">TEAM VARCAS</span><p>A year between code<br/>and the workshop.</p><p>I worked on the electrical controls for our eBAJA vehicle and built the team website. Axlemetry brought our engineering calculations into one Python app.</p><button className="paper-link" type="button" onClick={event=>open({kind:'profile'},event.currentTarget)}>VIEW FULL PROFILE & TOOLKIT ↗</button></div></div></section>
      <section id="capabilities" className="capabilities-section studio-section ink-zone" data-ink-zone aria-labelledby="capabilities-title"><SectionMark number="04" title="Technical capabilities" meta="METHODS, RESULTS & PROJECTS"/><ClipReveal><LiquidText quiet={quiet} as="h2" id="capabilities-title" className="section-title">HOW I <mark>WORK.</mark></LiquidText></ClipReveal><CapabilityList onOpen={openProject}/><Toolkit/><BuildingNow/><DeveloperTerminal/><GitHubActivity quiet={quiet}/></section>
      <section id="experience" className="experience studio-section" aria-labelledby="experience-title"><SectionMark number="05" title="Experience & learning" meta="PUNE / 2022–2026"/><ClipReveal quiet={quiet}><LiquidText quiet={quiet} as="h2" id="experience-title" className="section-title">EXPERIENCE.</LiquidText></ClipReveal><div className="experience-grid"><div className="timeline">{data.experience.map(item=><ExperienceRow key={item.id} item={item}/>)}</div><aside className="credential-summary"><span className="big-number">06</span><div><h3>Cloud and machine learning</h3><p>Google Cloud and AWS credentials, with my Avishkar competition entry listed separately.</p><button type="button" className="paper-link" onClick={event=>open({kind:'credentials'},event.currentTarget)}>VIEW ALL CREDENTIALS ↗</button></div></aside></div><Achievements/></section>
      <section id="research" className="research-section studio-section" aria-labelledby="research-title"><SectionMark number="06" title="Research & publications" meta="ENGINEERING / BLOCKCHAIN · 2026"/><div className="research-intro"><ClipReveal quiet={quiet}><LiquidText quiet={quiet} as="h2" id="research-title" className="section-title">RESEARCH<mark>.</mark></LiquidText></ClipReveal><SplitText as="p" quiet={quiet}>Two collaborative research publications exploring electric vehicle powertrain simulation and blockchain-based agricultural trade. Each connects a practical engineering problem with a computational approach.</SplitText></div><Research/></section>
      <section id="contact" className="contact-section studio-section" aria-labelledby="contact-title"><PaperObject className="contact-paper"/><SectionMark number="07" title="Contact" meta="PUNE, INDIA"/><div className="contact-grid"><span className="micro">EMAIL / LINKEDIN</span><div><ClipReveal quiet={quiet}><LiquidText quiet={quiet} as="h2" id="contact-title" className="contact-title">DROP ME <mark>A LINE.</mark></LiquidText></ClipReveal><SplitText as="p" quiet={quiet}>I’m interested in Python, machine learning and full-stack roles. If you’re hiring or want to talk through a project, email me.</SplitText><button type="button" className="paper-link" onClick={event=>open({kind:'contact'},event.currentTarget)}>WRITE A MESSAGE ↗</button><div className="contact-address"><a className="paper-link" href="mailto:dhage.parth82@gmail.com">dhage.parth82@gmail.com</a><button type="button" className="copy-button" aria-label={copied?'Email copied':'Copy email address'} onClick={copy}>{copied?<Check size={20}/>:<Copy size={20}/>}</button><span className="copy-feedback" role="status">{copied?'Copied':''}</span></div></div></div></section>
    </main>
    <footer className="site-footer"><div className="footer-top"><div><span className="micro">EXPLORE</span>{nav.map(([id,label])=><a key={id} href={`#${id}`}>{label}</a>)}</div><div><span className="micro">ELSEWHERE</span><a href="https://github.com/Parthdhage" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/parthdhage/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href={shortResume} target="_blank" rel="noopener">One-page résumé ↗</a><a href={resume} target="_blank" rel="noopener">Master résumé & credentials ↗</a></div><p>COMPUTER ENGINEERING.<br/>PUNE, INDIA.</p></div><ClipReveal quiet={quiet}><LiquidText quiet={quiet} as="div" className="footer-wordmark">PARTH DHAGE</LiquidText></ClipReveal><div className="footer-bottom"><span>© {year} PARTH DHAGE</span><span>SOFTWARE / ML / DATA</span><a href="#home">BACK TO TOP ↑</a></div></footer>
    {dialog && <Suspense fallback={<p className="dialog-loading" role="status">Opening…</p>}><DetailDialog open={dialogOpen} onClose={()=>setDialogOpen(false)} title={dialogTitle} quiet={quiet} wide={dialog?.kind==='profile'} full={dialog?.kind==='menu'}>{dialog?.kind==='project'?<ProjectDetails project={dialog.project} quiet={quiet}/>:dialog?.kind==='credentials'?<Credentials/>:dialog?.kind==='profile'?<ProfileDetails/>:dialog?.kind==='menu'?<div className="menu-panel"><nav aria-label="Expanded navigation">{nav.map(([id,label],index)=><a key={id} href={`#${id}`} onClick={()=>setDialogOpen(false)}><span>0{index+1}</span><LiquidText quiet={quiet}>{label}</LiquidText><span aria-hidden="true">↗</span></a>)}</nav><div className="menu-bottom"><a href="mailto:dhage.parth82@gmail.com">dhage.parth82@gmail.com</a><a href={shortResume}>One-page résumé ↗</a><a href={resume} target="_blank" rel="noopener">Master résumé ↗</a></div></div>:<ContactForm/>}</DetailDialog></Suspense>}<LiquidPointer quiet={quiet}/>
  </>;
}
