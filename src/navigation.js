export function focusDestination(hash, { focusInput = false, scroll = false, focus = true } = {}) {
  const id = hash.slice(1);
  const target = id && document.getElementById(id);
  if (!target) return;
  if (target instanceof HTMLDetailsElement) target.open = true;
  if (focus) {
    const heading = id === 'main' ? target : target.querySelector(focusInput ? 'input' : 'h1, h2, summary') || target;
    if (heading.tabIndex < 0 && !heading.hasAttribute('tabindex')) heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
  if (scroll) target.scrollIntoView({ behavior: 'instant', block: 'start' });
}
