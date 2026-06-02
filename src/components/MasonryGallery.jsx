import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import './gallery-masonry.css';

const PHOTOS = [
  { src: '/galary/hackathon group 4th pos.jpeg', event: 'Smart India Hackathon -Connect Crew', team: 'Connect Crew' },
  { src: '/galary/hackathon with frn.jpeg', event: 'Smart India Hackathon', location: 'Kolkata, India', team: 'Connect Crew' },
  { src: '/galary/hackathon grp.jpeg', event: 'Smart India Hackathon -Connect Crew'},
  { src: '/galary/WhatsApp Image 2025-08-30 at 01.10.58_2c2d21d1.jpg', event: "hello it's me", location: '', team: '' },
  { src: '/galary/WhatsApp Image 2026-06-02 at 10.04.41 PM.jpeg', event: 'Software Engineer Collegepedia | Turning code into education solutions.', location: '', team: '' },
  { src: '/galary/WhatsApp Image 2026-06-02 at 10.05.56 PM.jpeg', event: 'My workstation Collegepedia — where education tech gets built.', location: '', team: '' },
  { src: '/galary/WhatsApp Image 2026-06-02 at 10.09.38 PM.jpeg', event: 'From whiteboards to keyboards: putting skills to the test at a coding interview.', location: '', team: '' },
  { src: '/galary/WhatsApp Image 2026-06-02 at 10.09.39 PM.jpeg', event: 'JUDING SDE starts in 59 minutes” — the moment before everything changed.', location: '', team: '' },
  { src: '/galary/WhatsApp Image 2026-06-02 at 10.11.31 PM.jpeg', event: 'Teamwork mode: on. Thumbs up from the Collegepedia office.', location: '', team: '' },
  { src: '/galary/WhatsApp Image 2026-06-02 at 10.12.45 PM.jpeg', event: 'Pair programming at Collegepedia — two devs, one mission: better education tech.', location: '', team: '' },
  { src: '/photo/20241113_124722.jpg', event: 'Adamas Library', location: 'Kolkata, India', team: 'Connect Crew' },
  
];

function Lightbox({ photos, index, onClose, onPrev, onNext }) {
  const [hovering, setHovering] = useState(false);
  const timerRef = React.useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // autoplay loop every 3.5s
    const start = () => {
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        if (!hovering) onNext();
      }, 3500);
    };

    start();

    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [onClose, onPrev, onNext, hovering]);

  const photo = photos[index];
  if (!photo) return null;

  return (
    <motion.div className="mg-lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <button className="mg-close" onClick={onClose} aria-label="Close">×</button>
      <button className="mg-prev" onClick={(e) => { e.stopPropagation(); onPrev(); }} aria-label="Previous">‹</button>
      <button className="mg-next" onClick={(e) => { e.stopPropagation(); onNext(); }} aria-label="Next">›</button>
         <div className="mg-inner" onClick={(e) => e.stopPropagation()} onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)}>
           <img src={photo.src} alt={`${photo.event} — ${photo.location}`} />
           <div className="mg-caption">{photo.event}</div>
      </div>
    </motion.div>
  );
}

export default function MasonryGallery() {
  const [active, setActive] = useState(null);
  const [hovering, setHovering] = useState(false);
  const containerRef = useRef(null);
  const isPointerDown = useRef(false);
  const drag = useRef({ startX: 0, scrollLeft: 0 });

  const open = useCallback((i) => setActive(i), []);
  const close = useCallback(() => setActive(null), []);

  const prev = useCallback(() => setActive((s) => (s === null ? null : (s - 1 + PHOTOS.length) % PHOTOS.length)), []);
  const next = useCallback(() => setActive((s) => (s === null ? null : (s + 1) % PHOTOS.length)), []);

  // create a duplicated array for seamless looping
  const loopItems = [...PHOTOS, ...PHOTOS];

  // Auto-scroll using requestAnimationFrame
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let rafId = null;
    const speed = 0.5; // pixels per frame approx (adjustable)

    const step = () => {
      if (!container || hovering || isPointerDown.current) {
        rafId = requestAnimationFrame(step);
        return;
      }

      container.scrollLeft += speed;
      // loop when we've scrolled half (because items duplicated)
      if (container.scrollLeft >= container.scrollWidth / 2) {
        container.scrollLeft -= container.scrollWidth / 2;
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [hovering]);

  // pointer drag handlers for manual scrolling
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const onPointerDown = (e) => {
      isPointerDown.current = true;
      container.classList.add('is-dragging');
      drag.current.startX = e.pageX - container.offsetLeft;
      drag.current.scrollLeft = container.scrollLeft;
      drag.current.moved = false;
      // capture
      container.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e) => {
      if (!isPointerDown.current) return;
      const x = e.pageX - container.offsetLeft;
      const walk = (x - drag.current.startX) * 1.2;
      container.scrollLeft = drag.current.scrollLeft - walk;
      if (Math.abs(walk) > 6) drag.current.moved = true;
    };

    const onPointerUp = (e) => {
      isPointerDown.current = false;
      container.classList.remove('is-dragging');
      try { container.releasePointerCapture(e.pointerId); } catch (err) {}
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    return () => {
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  // scroll controls
  const scrollByAmount = (amount) => {
    const c = containerRef.current;
    if (!c) return;
    // temporarily pause auto-scroll by setting hovering
    setHovering(true);
    c.scrollBy({ left: amount, behavior: 'smooth' });
    setTimeout(() => setHovering(false), 900);
  };

  return (
    <div className="masonry-wrap">
      <h2 className="masonry-title">Gallery</h2>
      <p className="masonry-sub">Explore snapshots of my work, achievements, and memorable experiences</p>

      <div className="masonry-loop" aria-hidden={false}>
      <button className="marquee-btn left" onClick={() => scrollByAmount(-420)} aria-label="Scroll left">‹</button>
        <div className="marquee" ref={containerRef} onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)}>
          <div className="marquee-track">
            {loopItems.map((p, i) => (
              <div
                key={`${p.src}-${i}`}
                className="marquee-item"
                role="button"
                tabIndex={0}
                onClick={() => {
                  if (drag.current.moved) { drag.current.moved = false; return; }
                  open(i % PHOTOS.length);
                }}
                onKeyDown={(e) => { if (e.key === 'Enter') open(i % PHOTOS.length); }}
              >
                <img draggable={false} src={p.src} alt={`${p.event} — ${p.location}`} loading={i === 0 ? 'eager' : 'lazy'} />
                   <div className="marquee-caption">{p.event}</div>
              </div>
            ))}
          </div>
        </div>
        <button className="marquee-btn right" onClick={() => scrollByAmount(420)} aria-label="Scroll right">›</button>
      </div>

      <AnimatePresence>{active !== null && (
        <Lightbox photos={PHOTOS} index={active} onClose={close} onPrev={prev} onNext={next} />
      )}</AnimatePresence>
    </div>
  );
}
