import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

export default function SmoothScroll({ quiet, suspended }) {
  useEffect(() => {
    if (quiet || suspended || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    const scroll = new Lenis({
      autoRaf: true,
      lerp: .13,
      smoothWheel: true,
      syncTouch: false,
      anchors: { offset: -100 },
      prevent: element => Boolean(element.closest('dialog,[role="tablist"],input,textarea,select')),
    });
    return () => scroll.destroy();
  }, [quiet, suspended]);
  return null;
}
