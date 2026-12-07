import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll } from 'framer-motion';
import { Check, Copy, Menu, Pause, Play, Plus } from 'lucide-react';
import data from './data.json';
import ArchitectureBoard from './components/ArchitectureBoard';
import ContactForm from './components/ContactForm';
import LiquidText from './components/LiquidText';
import LiquidPointer from './components/LiquidPointer';
import { portrait } from './profile';
import ClipReveal from './components/ClipReveal';
import DetailDialog from './components/DetailDialog';
import ProjectWalkthrough from './components/ProjectWalkthrough';
import MotionReveal from './components/MotionReveal';
import InkField from './components/InkField';
import StudioEffects from './components/StudioEffects';
import MaterialMotion from './components/MaterialMotion';
import SmoothScroll from './components/SmoothScroll';
import SplitText from './components/SplitText';
import PaperObject from './components/PaperObject';
import ProjectStage from './components/ProjectStage';
import CapabilityList from './components/CapabilityList';
import { motionEase as easing } from './motion';

const resume = '/assets/Parth_Dhage_Master_Resume_Credentials.pdf';
const filters = [['all','All work'],['ai','AI & ML'],['data','Data & tools'],['web','Full stack'],['hardware','Embedded & EV']];
const preference = '(prefers-reduced-motion: reduce)';
function subscribeMotion(callback){const query=matchMedia(preference);query.addEventListener('change',callback);return()=>query.removeEventListener('change',callback);}
function reducedMotion(){return matchMedia(preference).matches;}
function SectionMark({ number, title, meta }) { return <div className="section-marker"><span>/{number}</span><h2>{title}</h2><p>{meta}</p></div>; }

function Tags({ items }) {
  return <p className="tool-list">{items.map((item, index) => <span key={item}>{index > 0 && <span className="tool-separator" aria-hidden="true"> / </span>}{item}</span>)}</p>;
}
function ProjectCase({ project, index, quiet, onOpen }) {
  const ordinal = String(data.projects.findIndex(item => item.id === project.id) + 1).padStart(2, '0');
  return <article className={`project-card project-case case-${project.id}`} data-project={project.id}>
    <div className="case-top"><span>/ {ordinal}</span><span>{project.category}</span><span>{project.status}</span></div>
    <ClipReveal quiet={quiet}><LiquidText quiet={quiet} as="h3" className="case-title" aria-label={project.title}>{project.title}</LiquidText></ClipReveal>
    <ProjectStage project={project} quiet={quiet} />
    <div className="case-bottom"><div className="case-overview"><SplitText as="p" quiet={quiet} className="case-summary">{project.summary}</SplitText><p className="case-tools">{project.tags.join(' / ')}</p></div><div className="case-facts">{project.metric && <div className="case-metric"><strong>{project.metric.value}</strong><p>{project.metric.label}</p></div>}<button type="button" className="paper-link" onClick={event=>onOpen(project,event.currentTarget)} aria-label={`View details for ${project.title}`}>Explore project <span aria-hidden="true">↗</span></button>{project.live && <a className="case-live paper-link" href={project.live} target="_blank" rel="noopener noreferrer">{project.id==='axlemetry'?'Try Axlemetry live':'Visit website'} ↗</a>}</div></div>
  </article>;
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
    <div className="detail-links">{project.live && <a className="primary-button" href={project.live} target="_blank" rel="noopener noreferrer">{project.id === 'axlemetry' ? 'Try Axlemetry live' : 'Visit website'} ↗</a>}<a className="subtle-button" href={project.source} target="_blank" rel="noopener noreferrer">{project.id === 'ebaja' ? 'View experience' : 'View source'} ↗</a></div>
  </div>;
}
function ExperienceRow({ item, quiet }) {
  const [expanded, setExpanded] = useState(false);
  return <MotionReveal quiet={quiet} className={`timeline-entry ${expanded ? 'is-expanded' : ''} border-b border-edge py-5 first:pt-0`}><button type="button" className="flex w-full items-start gap-4 text-left" aria-expanded={expanded} aria-controls={`${item.id}-details`} onClick={() => setExpanded(!expanded)}><span className="min-w-0 flex-1"><span className="block font-mono text-[11px] tracking-wide text-muted">{item.date}</span><span className="mt-2 block text-base font-medium tracking-tight text-white">{item.title}</span><span className="mt-1 block text-sm leading-6 text-muted">{item.organization}</span></span><motion.span className="mt-1 text-accent" animate={{ rotate: expanded ? 45 : 0 }} transition={{ duration: quiet ? 0 : .2 }}><Plus size={18} aria-hidden="true" /></motion.span></button><AnimatePresence initial={false}>{expanded && <motion.div id={`${item.id}-details`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: quiet ? 0 : .25, ease: easing }} className="overflow-hidden"><div className="pt-4"><p className="mb-4 text-sm leading-7 text-muted">{item.description}</p>{item.tags.length > 0 && <Tags items={item.tags} />}</div></motion.div>}</AnimatePresence></MotionReveal>;
}
function Credentials() {
  return <div><p className="mb-6 text-base leading-7 text-muted">Six credentials across cloud foundations, machine learning APIs, and generative AI.</p><div className="divide-y divide-edge">{data.credentials.map((item, index) => <a key={item.id} href={item.href} target="_blank" rel="noopener noreferrer" className="credential-entry flex items-start gap-4 py-5 first:pt-0"><span className="mt-1 font-mono text-xs text-muted" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><span className="min-w-0 flex-1"><span className="block text-base font-medium leading-7 tracking-tight text-white">{item.title}</span><span className="mt-1 block text-sm leading-6 text-muted">{item.issuer} · {item.date}</span></span><span className="mt-1 text-xs text-accent">{item.direct ? 'Verify' : 'LinkedIn'}</span></a>)}</div><div className="mt-6 border-t border-edge py-5"><p className="eyebrow !mb-2">MILESTONE</p><p className="text-sm leading-7 text-muted">Represented my college at the <strong className="font-medium text-white">Avishkar Zonal Level Competition</strong>, a research and innovation event.</p></div></div>;
}
function ProfileDetails() {
  return <div className="space-y-7"><p className="text-base leading-8 text-muted">I’m a Computer Engineering graduate from Pune, focused on Python development, machine learning, and full-stack applications. My projects cover text classification, regression, data processing, REST APIs, and web applications.</p><div className="grid grid-cols-2 gap-4 border-t border-edge py-5"><div><span className="font-display text-4xl text-white">2026</span><p className="mt-1 text-sm text-muted">B.E. Computer Engineering</p></div><div><span className="font-display text-4xl text-white">8.0<span className="text-xl text-muted">/10</span></span><p className="mt-1 text-sm text-muted">CGPA</p></div></div><div className="grid gap-6 sm:grid-cols-2">{data.skills.map(group => <div key={group.title}><h3 className="mb-3 text-base font-medium text-white">{group.title}</h3><Tags items={group.items} /></div>)}</div><p className="border-t border-edge pt-6 text-sm leading-7 text-muted">Alongside software, my electrical systems work with Team VARCAS gave me practical experience in system integration and testing. </p><a className="subtle-button" href={resume} target="_blank" rel="noopener">View master resume</a></div>;
}

export default function App() {
  const reduced=useSyncExternalStore(subscribeMotion,reducedMotion,()=>true);
  const [paused,setPaused]=useState(false),[filter,setFilter]=useState('all'),[showAll,setShowAll]=useState(false);
  const [dialog,setDialog]=useState(null),[dialogOpen,setDialogOpen]=useState(false),[copied,setCopied]=useState(false),[active,setActive]=useState('home');
  const quiet=Boolean(paused||reduced);
  const {scrollYProgress}=useScroll();
  useEffect(()=>{try{setPaused(localStorage.getItem('parth-motion')==='paused');}catch{}},[]);
  useEffect(()=>{document.documentElement.classList.toggle('motion-paused',quiet);return()=>document.documentElement.classList.remove('motion-paused');},[quiet]);
  useEffect(()=>{
    const sections=['home','about','work','capabilities','experience','contact'].map(id=>document.getElementById(id));
    const update=()=>setActive(sections.filter(section=>section.getBoundingClientRect().top<=innerHeight*.4).at(-1)?.id||'home');
    const observer=new IntersectionObserver(update,{rootMargin:'-39% 0px -60% 0px',threshold:[0,1]});sections.forEach(section=>observer.observe(section));update();return()=>observer.disconnect();
  },[]);
  const matching=useMemo(()=>data.projects.filter(project=>filter==='all'||project.categories.includes(filter)),[filter]);
  const visible=filter==='all'&&!showAll?matching.slice(0,3):matching;
  function open(payload,trigger){trigger?.focus({preventScroll:true});setDialog(payload);setDialogOpen(true);}
  function toggle(){setPaused(value=>{const next=!value;try{localStorage.setItem('parth-motion',next?'paused':'playing');}catch{}return next;});}
  async function copy(){try{await navigator.clipboard.writeText('dhage.parth82@gmail.com');setCopied(true);}catch{setCopied(false);}}
  const nav=[['about','Profile'],['work','Projects'],['capabilities','Capabilities'],['experience','Experience'],['contact','Contact']];
  const dialogTitle=dialog?.kind==='project'?dialog.project.title:dialog?.kind==='credentials'?'Credentials & milestones':dialog?.kind==='profile'?'The full toolkit':dialog?.kind==='menu'?'Explore':'Let’s talk';
  const year=new Intl.DateTimeFormat('en',{year:'numeric',timeZone:'Asia/Kolkata'}).format(new Date());
  return <MotionConfig reducedMotion={quiet?'always':'user'} transition={{duration:.45,ease:easing}}>
    <a className="skip-link" href="#main">Skip to content</a>
    <SmoothScroll quiet={quiet} suspended={dialogOpen}/><InkField quiet={quiet} suspended={dialogOpen} /><StudioEffects quiet={quiet} suspended={dialogOpen}/><MaterialMotion quiet={quiet||dialogOpen}/>
    <motion.div className="reading-progress" style={{scaleX:scrollYProgress}} aria-hidden="true" />
    <header className={`site-header ${active==='home'?'at-home':''}`}><a href="#home" className="brand-name" aria-label="Parth Dhage home">PARTH DHAGE<span>COMPUTER ENGINEER</span></a><nav className="desktop-nav" aria-label="Main navigation">{[['about','Profile'],['work','Projects'],['experience','Experience']].map(([id,label])=><a key={id} href={`#${id}`} aria-current={active===id?'location':undefined}>{label}</a>)}</nav><div className="header-controls"><a href={resume} target="_blank" rel="noopener" className="header-resume paper-link">MASTER RÉSUMÉ ↗</a><button type="button" className="motion-switch" aria-label={paused?'Play animations':'Pause animations'} aria-pressed={paused} onClick={toggle}>{paused?<Play size={16}/>:<Pause size={16}/>}</button><button type="button" className="menu-switch" aria-label="Open navigation" aria-haspopup="dialog" aria-expanded={dialogOpen&&dialog?.kind==='menu'} onClick={event=>open({kind:'menu'},event.currentTarget)}><Menu size={22}/></button></div></header>
    <button className={`fixed-contact paper-link ${active==='contact'?'is-hidden':''}`} type="button" onClick={event=>open({kind:'contact'},event.currentTarget)}>GET IN TOUCH ↗</button>
    <main id="main">
      <section id="home" className="hero ink-zone" data-ink-zone aria-labelledby="hero-title"><PaperObject className="hero-paper" quiet={quiet}/><div className="hero-topline"><p>SOFTWARE ENGINEERING.<br/>MACHINE LEARNING. DATA APPLICATIONS.</p><p>FROM TECHNICAL IDEAS<br/>TO PRACTICAL APPLICATIONS.<br/><span>PUNE, INDIA / CLASS OF 2026</span></p></div><div className="hero-center"><ClipReveal quiet={quiet}><LiquidText quiet={quiet} as="h1" id="hero-title" className="hero-name" aria-label="Parth Dhage">PARTH DHAGE</LiquidText></ClipReveal><a className="hero-subline hero-work-link" href="#work">EXPLORE SELECTED WORK ↗</a></div><div className="hero-bottom"><a className="scroll-hint" href="#about">(SCROLL TO EXPLORE) ↓</a><span>/01</span></div></section>
      <section id="about" className="profile-section studio-section" aria-labelledby="about-title"><SectionMark number="02" title="The person behind the work" meta="PUNE, INDIA"/><div className="profile-introduction"><ClipReveal quiet={quiet}><LiquidText quiet={quiet} as="h2" id="about-title" className="studio-statement">COMPUTER ENGINEERING.<br/>APPLIED IN <mark>SOFTWARE.</mark></LiquidText></ClipReveal><SplitText as="p" quiet={quiet}>I am Parth Dhage, a Computer Engineering graduate based in Pune. I develop Python applications, machine learning models, and full-stack software, with an emphasis on clear implementation, testing, and practical use.</SplitText></div><div className="profile-spread"><aside className="profile-caption"><span className="micro">THE BACKGROUND</span><p>B.E. Computer Engineering<br/>2022—2026<br/>8.0 / 10 CGPA</p><a className="paper-link" href={resume} target="_blank" rel="noopener">VIEW MASTER RÉSUMÉ ↗</a></aside><figure className="profile-portrait"><div className="portrait-material"><img src={portrait} alt="Illustrated portrait of Parth Dhage wearing sunglasses and a black T-shirt" width="816" height="917" loading="lazy" decoding="async"/></div><figcaption>PARTH DHAGE / SOFTWARE, ML & DATA</figcaption></figure><div className="profile-note"><span className="micro">ENGINEERING APPROACH</span><p>Clear requirements.<br/>Sound implementation.<br/>Careful evaluation.</p><p>My work with Team VARCAS extended this approach to electrical integration, circuit simulation, and system testing.</p><button className="paper-link" type="button" onClick={event=>open({kind:'profile'},event.currentTarget)}>VIEW FULL PROFILE & TOOLKIT ↗</button><blockquote className="profile-principle">Let complexity yield to clarity.</blockquote></div></div></section>
      <section id="work" className="work" aria-labelledby="projects-title"><div className="work-heading studio-section"><PaperObject variant="ring" className="work-paper" quiet={quiet}/><SectionMark number="03" title="Selected work" meta="MODELS, TOOLS & APPLICATIONS"/><div className="work-intro"><ClipReveal quiet={quiet}><LiquidText quiet={quiet} as="h2" id="projects-title" className="section-title">THE WORK.</LiquidText></ClipReveal><a className="paper-link" href="https://github.com/Parthdhage?tab=repositories" target="_blank" rel="noopener noreferrer">ALL REPOSITORIES ↗</a></div><div className="work-toolbar"><div className="project-filters" role="group" aria-label="Filter projects">{filters.map(([key,label])=><button key={key} type="button" className="filter-button" aria-pressed={filter===key} onClick={()=>{setFilter(key);setShowAll(false);}}>{label}</button>)}</div><span className="work-count" aria-live="polite">{visible.length} OF {filter==='all'?7:matching.length} PROJECTS</span></div></div><div className="work-list">{visible.map((project,index)=><ProjectCase key={project.id} project={project} index={index} quiet={quiet} onOpen={(project,trigger)=>open({kind:'project',project},trigger)}/>)}</div>{filter==='all'&&<div className="work-more"><button className="paper-link" type="button" aria-expanded={showAll} onClick={()=>setShowAll(!showAll)}>{showAll?'Show featured projects':'Show all 7 projects'} <span aria-hidden="true">{showAll?'−':'+'}</span></button></div>}</section>
      <section id="capabilities" className="capabilities-section studio-section ink-zone" data-ink-zone aria-labelledby="capabilities-title"><SectionMark number="04" title="Technical capabilities" meta="FROM SOFTWARE TO SYSTEMS"/><h2 id="capabilities-title" className="sr-only">Capabilities</h2><CapabilityList quiet={quiet}/></section>
      <section id="experience" className="experience studio-section" aria-labelledby="experience-title"><SectionMark number="05" title="Experience & learning" meta="THE WORK THAT SHAPED THE WAY I BUILD"/><ClipReveal quiet={quiet}><LiquidText quiet={quiet} as="h2" id="experience-title" className="section-title">BUILT THROUGH<br/><mark>EXPERIENCE.</mark></LiquidText></ClipReveal><div className="experience-grid"><div className="timeline">{data.experience.map(item=><ExperienceRow key={item.id} item={item} quiet={quiet}/>)}</div><aside className="credential-summary"><span className="big-number">06</span><div><h3>Cloud, data<br/>& generative AI.</h3><p>Six credentials from Google Cloud and AWS, plus the Avishkar Zonal Level Competition milestone.</p><button type="button" className="paper-link" onClick={event=>open({kind:'credentials'},event.currentTarget)}>VIEW ALL CREDENTIALS ↗</button></div></aside></div></section>
      <section id="contact" className="contact-section studio-section" aria-labelledby="contact-title"><PaperObject className="contact-paper" quiet={quiet}/><SectionMark number="06" title="Contact" meta="LET’S CONNECT"/><div className="contact-grid"><span className="micro">HAVE SOMETHING IN MIND?</span><div><ClipReveal quiet={quiet}><LiquidText quiet={quiet} as="h2" id="contact-title" className="contact-title">LET’S DISCUSS<br/><mark>WHAT COMES NEXT.</mark></LiquidText></ClipReveal><SplitText as="p" quiet={quiet}>For software engineering opportunities, project collaborations, or technical discussions, please get in touch.</SplitText><button type="button" className="paper-link" onClick={event=>open({kind:'contact'},event.currentTarget)}>WRITE A MESSAGE ↗</button><div className="contact-address"><a className="paper-link" href="mailto:dhage.parth82@gmail.com">dhage.parth82@gmail.com</a><button type="button" className="copy-button" aria-label={copied?'Email copied':'Copy email address'} onClick={copy}>{copied?<Check size={20}/>:<Copy size={20}/>}</button><span className="copy-feedback" role="status">{copied?'Copied':''}</span></div></div></div></section>
    </main>
    <footer className="site-footer"><div className="footer-top"><div><span className="micro">EXPLORE</span>{nav.map(([id,label])=><a key={id} href={`#${id}`}>{label}</a>)}</div><div><span className="micro">ELSEWHERE</span><a href="https://github.com/Parthdhage" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/parthdhage/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href={resume} target="_blank" rel="noopener">Master résumé ↗</a></div><p>COMPUTER ENGINEERING.<br/>PUNE, INDIA.</p></div><ClipReveal quiet={quiet}><LiquidText quiet={quiet} as="div" className="footer-wordmark">PARTH DHAGE</LiquidText></ClipReveal><div className="footer-bottom"><span>© {year} PARTH DHAGE</span><span>SOFTWARE / ML / DATA</span><a href="#home">BACK TO TOP ↑</a></div></footer>
    <DetailDialog open={dialogOpen} onClose={()=>setDialogOpen(false)} title={dialogTitle} quiet={quiet} wide={dialog?.kind==='profile'} full={dialog?.kind==='menu'}>{dialog?.kind==='project'?<ProjectDetails project={dialog.project} quiet={quiet}/>:dialog?.kind==='credentials'?<Credentials/>:dialog?.kind==='profile'?<ProfileDetails/>:dialog?.kind==='menu'?<div className="menu-panel"><nav aria-label="Expanded navigation">{nav.map(([id,label],index)=><a key={id} href={`#${id}`} onClick={()=>setDialogOpen(false)}><span>0{index+1}</span><LiquidText quiet={quiet}>{label}</LiquidText><span aria-hidden="true">↗</span></a>)}</nav><div className="menu-bottom"><a href="mailto:dhage.parth82@gmail.com">dhage.parth82@gmail.com</a><a href={resume} target="_blank" rel="noopener">Master résumé ↗</a></div></div>:<ContactForm/>}</DetailDialog><LiquidPointer quiet={quiet}/>
  </MotionConfig>;
}
