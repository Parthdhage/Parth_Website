import { Children, cloneElement, isValidElement, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

function words(children, cursor) {
  return Children.map(children, child => {
    if (typeof child === 'string') return child.split(/(\s+)/).map((word, index) => {
      if (!word.trim()) return word;
      cursor.value++;
      return <span className="split-word" key={index}>{word}</span>;
    });
    if (isValidElement(child) && child.props.children) return cloneElement(child, {}, words(child.props.children, cursor));
    return child;
  });
}

export default function SplitText({ as = 'span', children, quiet = false, className = '', ...props }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 96%', 'start 52%'] });
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);
  useEffect(() => {
    const el=ref.current;
    let frame=0;
    function arrange(){
      frame=0;
      const lines=[];
      el.querySelectorAll('.split-word').forEach(word=>{
        const top=word.offsetTop;
        let line=lines.find(item=>Math.abs(item.top-top)<3);
        if(!line){line={top,words:[]};lines.push(line);}
        line.words.push(word);
      });
      lines.forEach((line,row)=>line.words.forEach((word,index)=>{
        const heading=el.classList.contains('liquid-base');
        const direction=heading&&lines.length===1?(index<line.words.length/2?-1:1):(row%2?1:-1);
        const order=direction<0?index:line.words.length-1-index;
        word.style.setProperty('--direction',direction);
        word.style.setProperty('--word-delay',Math.min(.22,row*.035+order*.012).toFixed(3));
      }));
    }
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(arrange);};
    const observer=new ResizeObserver(schedule);observer.observe(el);schedule();
    let mounted=true;
    document.fonts.ready.then(()=>{if(mounted)schedule();});
    return()=>{mounted=false;observer.disconnect();cancelAnimationFrame(frame);};
  },[children]);
  const Tag = motion[as];
  return <Tag {...props} ref={ref} className={`split-text ${className}`} style={{ '--sentence-progress': quiet ? 1 : progress }}>{words(children, { value: 0 })}</Tag>;
}
