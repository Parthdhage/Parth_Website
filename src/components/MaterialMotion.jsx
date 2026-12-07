import { useEffect } from 'react';

export default function MaterialMotion({ quiet }) {
  useEffect(() => {
    if (quiet || navigator.connection?.saveData) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('stroke-drawn');
        observer.unobserve(entry.target);
      }
    }, { threshold: .5 });
    document.querySelectorAll('.liquid-base mark').forEach(el => {
      el.classList.add('pigment-stroke'); observer.observe(el);
    });
    return () => {
      observer.disconnect();
      document.querySelectorAll('.pigment-stroke').forEach(el => el.classList.remove('pigment-stroke', 'stroke-drawn'));
    };
  }, [quiet]);
  return null;
}
