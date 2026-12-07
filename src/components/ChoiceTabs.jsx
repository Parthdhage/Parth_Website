export default function ChoiceTabs({ items, selected, onSelect, prefix, label, orientation = 'horizontal', className = '' }) {
  function navigate(event, index) {
    const keys = ['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'Home', 'End'];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : (index + (['ArrowRight', 'ArrowDown'].includes(event.key) ? 1 : -1) + items.length) % items.length;
    onSelect(next);
    const target = event.currentTarget.parentElement.querySelectorAll('[role="tab"]')[next];
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
  }
  return <div className={`choice-tabs ${className}`} role="tablist" aria-label={label} aria-orientation={orientation}>{items.map((item, index) => <button type="button" key={item.label} role="tab" id={`${prefix}-tab-${index}`} aria-selected={selected === index} aria-controls={selected === index ? `${prefix}-panel-${index}` : undefined} tabIndex={selected === index ? 0 : -1} onClick={() => onSelect(index)} onKeyDown={event => navigate(event, index)}>{item.label}</button>)}</div>;
}
