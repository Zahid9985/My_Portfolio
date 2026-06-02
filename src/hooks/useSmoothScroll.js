import { useEffect, useRef } from 'react';

export default function useSmoothScroll() {
  const smootherRef = useRef(null);

  useEffect(() => {
    const gsap = window.gsap;
    const ScrollSmoother = window.ScrollSmoother;
    if (gsap && ScrollSmoother) {
      try {
        gsap.registerPlugin(ScrollSmoother);
        smootherRef.current = ScrollSmoother.create({ smooth: 1, effects: true });
      } catch {
        console.warn('ScrollSmoother init failed, fallback to native scroll');
      }
    }
    return () => {
      if (smootherRef.current && smootherRef.current.kill) {
        try { smootherRef.current.kill(); } catch { /* ignore */ }
        smootherRef.current = null;
      }
    };
  }, []);

  return smootherRef;
}