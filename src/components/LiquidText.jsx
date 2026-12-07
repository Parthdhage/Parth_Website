import SplitText from './SplitText';

export default function LiquidText({ as: Tag = 'span', children, className = '', id, quiet = false, ...props }) {
  return <Tag {...props} id={id} className={`liquid-text ${className}`} data-liquid-surface>
    <SplitText className="liquid-base" quiet={quiet}>{children}</SplitText>
    <span className="liquid-ink" aria-hidden="true">{children}</span>
  </Tag>;
}
