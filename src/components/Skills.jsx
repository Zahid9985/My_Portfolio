import React, { useEffect } from 'react';

export default function Skills() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bars = entry.target.querySelectorAll('.skill-progress');
          bars.forEach(bar => {
            const w = bar.datasetWidth || bar.style.width;
            bar.style.width = w || bar.getAttribute('data-default') || '0%';
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    const skillSections = document.querySelectorAll('.skills');
    skillSections.forEach(s => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return null; // this component just wires behavior; markup remains in App or separate presentational components
}