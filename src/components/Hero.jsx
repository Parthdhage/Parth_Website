import { lazy, memo, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { role, introduction } from '../portfolio';
import LiquidText from './LiquidText';

const EngineeringObject = lazy(() => import('./EngineeringObject'));

function Hero({ quiet, onResume }) {
  const root = useRef(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  return <section ref={root} id="home" className="hero ink-zone" data-ink-zone aria-labelledby="hero-title" data-still={quiet || !visible}>
    <svg className="hero-fluid-defs" width="0" height="0" aria-hidden="true" focusable="false">
      <defs><filter id="hero-ink-fluid" x="-15%" y="-20%" width="130%" height="140%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency=".022 .038" numOctaves="2" seed="17" result="inkNoise"/>
        <feDisplacementMap in="SourceGraphic" in2="inkNoise" scale="6" xChannelSelector="R" yChannelSelector="G"/>
      </filter></defs>
    </svg>
    <div className="hero-layout">
      <div className="hero-copy">
        <LiquidText as="h1" id="hero-title" className="hero-liquid-name" quiet={quiet || !visible} aria-label="Parth Dhage"><span className="hero-name-line">PARTH</span><span className="hero-name-line">DHAGE<span className="hero-name-dot">.</span></span></LiquidText>
        <p className="hero-role">{role}</p>
        <p className="hero-description">{introduction}</p>
        <p className="hero-location">Pune, India</p>
        <div className="hero-actions">
          <a className="primary-button" href="#work">Explore projects <ArrowDown size={16} aria-hidden="true"/></a>
          <button className="subtle-button" type="button" onClick={onResume}>View résumé</button>
          <a className="paper-link hero-demo-link" href="/projects/emotion#try-it">Try the classifier</a>
        </div>
      </div>
      <div className="hero-illustration">
        <Suspense fallback={null}><EngineeringObject quiet={quiet || !visible}/></Suspense>
      </div>
    </div>
  </section>;
}

export default memo(Hero);
