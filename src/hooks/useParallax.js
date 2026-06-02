import { useEffect, useRef } from 'react';

export default function useParallax() {
  const rafRef = useRef(null);
  const start = useRef(null);

  useEffect(() => {
    if (!start.current) start.current = Date.now();
    
    function updateParallax() {
      const scrolled = window.pageYOffset || document.documentElement.scrollTop;
      const heroBackground = document.querySelector('.hero-background');
      const hero = document.querySelector('.hero');
      const blobs = Array.from(document.querySelectorAll('.blob'));

      if (heroBackground && hero) {
        const heroTop = hero.offsetTop;
        const heroHeight = hero.offsetHeight;
        if (scrolled < heroTop + heroHeight) {
          const parallaxSpeed = 0.3;
          const yPos = -(scrolled * parallaxSpeed);
          heroBackground.style.transform = `translateY(${yPos}px)`;
          const time = (Date.now() - start.current) * 0.0005;
          blobs.forEach((blob, index) => {
            const blobSpeed = 0.15 + (index * 0.06);
            const blobYPos = -(scrolled * blobSpeed);
            const blobXPos = Math.sin(time + index) * 25 + Math.cos(time * 0.7 + index) * 20;
            const scrollXOffset = Math.sin(scrolled * 0.0008 + index) * 10;
            const scale = 1 + (scrolled * 0.00005);
            blob.style.transform = `translate3d(${blobXPos + scrollXOffset}px, ${blobYPos}px, 0) scale(${scale}) rotate(${time * 5 + index * 10}deg)`;
            blob.style.opacity = String(Math.min(0.7, 0.5 + (scrolled * 0.0001)));
          });
        }
      }
      rafRef.current = null;
    }

    function onScroll() {
      if (!rafRef.current) rafRef.current = requestAnimationFrame(updateParallax);
    }

    window.addEventListener('scroll', onScroll, { passive: true });

    // continuous tick in case needed
    const interval = setInterval(() => {
      const hero = document.querySelector('.hero');
      if (hero && window.pageYOffset < hero.offsetHeight && !rafRef.current) {
        rafRef.current = requestAnimationFrame(updateParallax);
      }
    }, 16);

    // initial call
    updateParallax();

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      clearInterval(interval);
    };
  }, []);
}