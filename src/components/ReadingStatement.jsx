import { useRef, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import LiquidText from './LiquidText';

const statement = 'Good software connects the data, the model, and the person using it.';
const words = statement.split(' ');
export default function ReadingStatement({ quiet }) {
  const ref = useRef(null);
  const [read, setRead] = useState(0);
  const lastRead = useRef(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start .88', 'end .45'] });
  useMotionValueEvent(scrollYProgress, 'change', value => {
    if (quiet) return;
    const next = Math.ceil(value * words.length);
    if (next !== lastRead.current) { lastRead.current = next; setRead(next); }
  });
  return <div ref={ref} className="reading-statement"><LiquidText as="h2" id="intro-title" className="statement" aria-label={statement}>{words.map((word, index) => <span key={index} className={`reading-word ${quiet || index < read ? 'is-read' : ''}`}>{word}{index < words.length - 1 ? ' ' : ''}</span>)}</LiquidText></div>;
}
