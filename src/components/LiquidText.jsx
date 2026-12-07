export default function LiquidText({ as: Tag = 'span', children, className = '', id, ...props }) {
  return <Tag {...props} id={id} className={`liquid-text ${className}`} data-liquid-surface>
    <span className="liquid-base">{children}</span>
    <span className="liquid-ink" aria-hidden="true">{children}</span>
  </Tag>;
}
