import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Terminal } from 'lucide-react';
import { TypingIntro } from './PortfolioExtras';
import LiquidText from './LiquidText';

// Project a twisted ring onto the page. The geometry stays fixed while signals
// travel along the strands, so animation needs no per-frame JavaScript.
function point(t, angle) {
  const twist = angle + t * 1.5;
  const radius = 151 + 58 * Math.cos(twist);
  const x = radius * Math.cos(t);
  const y = radius * Math.sin(t) * .67 + 60 * Math.sin(twist);
  return [250 + x * .87 + y * .49, 225 - x * .49 + y * .87].map(Math.round);
}

const rings = Array.from({ length: 48 }, (_, i) =>
  Array.from({ length: 10 }, (_, j) => point(i * Math.PI / 24, j * Math.PI / 5)));
const strands = rings[0].map((_, j) => 'M' + rings.map(ring => ring[j]).join('L') + 'L' + rings[0][(j + 5) % 10]);
const mesh = rings.map(ring => 'M' + ring.join('L') + 'Z').join('');
const artwork = <svg className="signal-art" viewBox="0 0 500 450" aria-hidden="true">
  <defs>
    <linearGradient id="wire" x2="1" y2="1">
      <stop stopColor="#f2ff3d"/><stop offset=".52" stopColor="#87d8cd"/><stop offset="1" stopColor="#489096"/>
    </linearGradient>
  </defs>
  <g fill="none" stroke="url(#wire)">
    <path d={mesh} strokeOpacity=".33" strokeWidth=".85"/>
    {strands.map((path, index) => <g key={index}>
      <path d={path} strokeOpacity=".7" strokeWidth="1.15"/>
      <path className="signal-trace" d={path} pathLength="100" stroke="#f2ff3d" strokeWidth="2.6"
        strokeLinecap="round" strokeDasharray="1 8 6 85" style={{ animationDelay: `-${index * 1.7}s` }}/>
    </g>)}
  </g>
  {rings.map((ring, i) => <circle key={i} cx={ring[i % 10][0]} cy={ring[i % 10][1]}
    r={i % 4 ? 2 : 3.5} fill={i % 4 ? '#d7ece4' : '#f2ff3d'}/>)}
</svg>;

export default function Hero({ quiet }) {
  const root = useRef(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);
  function openTerminal() {
    const terminal = document.getElementById('terminal');
    terminal.open = true;
    terminal.querySelector('input').focus({ preventScroll: true });
    terminal.scrollIntoView({ block: 'center', behavior: quiet ? 'instant' : 'smooth' });
  }
  return <section ref={root} id="home" className="hero ink-zone" data-ink-zone aria-labelledby="hero-title"
    data-still={quiet || !visible}>
    <svg className="hero-fluid-defs" width="0" height="0" aria-hidden="true" focusable="false">
      <defs><filter id="hero-ink-fluid" x="-15%" y="-20%" width="130%" height="140%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".022 .038" numOctaves="2" seed="17" result="inkNoise"/>
        <feDisplacementMap in="SourceGraphic" in2="inkNoise" scale="13" xChannelSelector="R" yChannelSelector="G"/>
      </filter></defs>
    </svg>
    <div className="hero-layout">
      <div className="hero-copy">
        <p className="hero-location">Computer Engineering · Pune, India</p>
        <LiquidText as="h1" id="hero-title" className="hero-liquid-name" quiet={quiet || !visible} aria-label="Parth Dhage"><span className="hero-name-line">PARTH</span><span className="hero-name-line">DHAGE<span className="hero-name-dot">.</span></span></LiquidText>
        <TypingIntro quiet={quiet || !visible}/>
        <p className="hero-description">I build Python tools for text classification, data analysis and vehicle engineering.</p>
        <div className="hero-actions">
          <a className="hero-demo" href="/projects/emotion#try-it">Try the AI demo <ArrowUpRight size={18}/></a>
          <a href="#work">Projects <ArrowDown size={16}/></a>
          <button type="button" onClick={openTerminal}><Terminal size={17}/> Terminal</button>
        </div>
      </div>
      {artwork}
    </div>
  </section>;
}
