import { Children, cloneElement, isValidElement, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

function words(children, cursor) {
  return Children.map(children, child => {
    if (typeof child === 'string') return child.split(/(\s+)/).map((word, index) => {
      if (!word.trim()) return word;
      const direction = cursor.value++ % 2 ? 1 : -1;
      return <span className="split-word" style={{ '--direction': direction }} key={index}>{word}</span>;
    });
    if (isValidElement(child) && child.props.children) return cloneElement(child, {}, words(child.props.children, cursor));
    return child;
  });
}

export default function SplitText({ as = 'span', children, quiet = false, className = '', ...props }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 100%', 'start 58%'] });
  const progress = useTransform(scrollYProgress, [0, 1], [.04, 1]);
  const Tag = motion[as];
  return <Tag {...props} ref={ref} className={`split-text ${className}`} style={{ '--sentence-progress': quiet ? 1 : progress }}>{words(children, { value: 0 })}</Tag>;
}
