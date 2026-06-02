import { useEffect, useState } from 'react';

export default function useScrollSpy({ offset = 120, smootherRef = null } = {}) {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    function update() {
      const sections = Array.from(document.querySelectorAll('section[id]'));
      const scrollPos = smootherRef?.current ? smootherRef.current.scrollTop() : (window.scrollY || document.documentElement.scrollTop);
      let current = '';
      sections.forEach(section => {
        const top = section.offsetTop - offset;
        const height = section.offsetHeight;
        if (scrollPos >= top && scrollPos < top + height) current = section.id;
      });
      setActiveId(current);
    }

    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [offset, smootherRef]);

  return activeId;
}