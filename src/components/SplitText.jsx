import { Children, cloneElement, isValidElement, useLayoutEffect, useRef } from 'react';

function words(children) {
  return Children.map(children, child => {
    if (typeof child === 'string') return child.split(/(\s+)/).map((word, i) =>
      word.trim() ? <span className="split-word" key={i}>{word}</span> : word);
    return isValidElement(child) && child.props.children
      ? cloneElement(child, {}, words(child.props.children)) : child;
  });
}

export default function SplitText({ as: Tag='span', children, quiet=false, className='', ...props }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (quiet || el.dataset.shown || !window.IntersectionObserver) return;
    el.classList.add('awaiting-print');
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(e=>e.isIntersecting)) return;
      observer.disconnect();
      const wordNodes=[...el.querySelectorAll('.split-word')];
      const lines = [];
      for (const word of wordNodes) {
        const top = word.offsetTop;
        if (!lines.length || Math.abs(lines.at(-1).top-top)>3) lines.push({top,words:[]});
        lines.at(-1).words.push(word);
      }
      lines.forEach(({words},row)=>words.forEach((word,i)=>{
        const left = lines.length===1 ? i<words.length/2 : row%2===0;
        word.style.setProperty('--direction',left?-1:1);
        word.style.animationDelay=Math.min(180,row*32+(left?i:words.length-i-1)*9)+'ms';
      }));
      el.dataset.shown='true';
      el.classList.replace('awaiting-print','printing');
      const cleanup = () => el.classList.remove('printing');
      timer = setTimeout(cleanup,1000);
    }, {rootMargin:'0px 0px -4% 0px'});
    let timer;
    observer.observe(el);
    return () => {observer.disconnect();clearTimeout(timer);el.classList.remove('awaiting-print','printing');};
  }, [quiet]);
  return <Tag {...props} ref={ref} className={`split-text ${className}`}>{words(children)}</Tag>;
}
