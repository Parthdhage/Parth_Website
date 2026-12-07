export default function ClipReveal({ children, className = '' }) {
  return <div className={className}><div className="clip-reveal">{children}</div></div>;
}
