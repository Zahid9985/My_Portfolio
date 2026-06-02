import React, { useEffect, useState } from 'react';
import useSmoothScroll from '../hooks/useSmoothScroll';
import useScrollSpy from '../hooks/useScrollSpy';

export default function Navbar() {
  const smootherRef = useSmoothScroll();
  const activeId = useScrollSpy({ offset: 120, smootherRef });
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 50);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    // close menu on nav link click via event delegation is avoided;
    // we use react handlers in markup below
    if (!open) {
      // nothing to cleanup
    }
  }, [open]);

  function handleLinkClick(e, hash) {
    e.preventDefault();
    setOpen(false);
    const target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <ul className={`nav-menu ${open ? 'active' : ''}`}>
          {['home','about','skills','projects','gallery','contact'].map(id => (
            <li className="nav-item" key={id}>
              <a
                href={`#${id}`}
                className={`nav-link ${activeId === id ? 'active' : ''}`}
                onClick={(e) => handleLinkClick(e, `#${id}`)}
              >
                {id[0].toUpperCase() + id.slice(1)}
              </a>
            </li>
          ))}
        </ul>
        <button className={`hamburger ${open ? 'active' : ''}`} aria-label="Toggle menu" onClick={() => setOpen(o => !o)}>
          <span className="bar" />
          <span className="bar" />
          <span className="bar" />
        </button>
      </div>
    </nav>
  );
}