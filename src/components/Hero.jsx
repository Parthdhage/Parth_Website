import { memo, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Terminal } from 'lucide-react';
import { TypingIntro } from './PortfolioExtras';
import LiquidText from './LiquidText';

import EngineeringObject from './EngineeringObject';

function Hero({ quiet }) {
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
      <EngineeringObject quiet={quiet || !visible}/>
    </div>
  </section>;
}

export default memo(Hero);
