import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion, useMotionValue, useMotionValueEvent, useScroll } from 'framer-motion';
import './gallery-masonry.css';

const MotionCircle = motion.circle;
const MotionDiv = motion.div;

const PHOTOS = [
  { src: '/galary/hackathon group 4th pos.jpeg', event: 'Smart India Hackathon - Connect Crew', team: 'Connect Crew' },
  { src: '/galary/hackathon with frn.jpeg', event: 'Smart India Hackathon', location: 'Kolkata, India', team: 'Connect Crew' },
  { src: '/galary/hackathon grp.jpeg', event: 'Smart India Hackathon - Connect Crew' },
  { src: '/galary/WhatsApp Image 2025-08-30 at 01.10.58_2c2d21d1.jpg', event: "Hello, it's me", location: '', team: '' },
  { src: '/galary/WhatsApp Image 2026-06-02 at 10.04.41 PM.jpeg', event: 'Software Engineer at Collegepedia, turning code into education solutions.', location: '', team: '' },
  { src: '/galary/WhatsApp Image 2026-06-02 at 10.05.56 PM.jpeg', event: 'My workstation at Collegepedia, where education tech gets built.', location: '', team: '' },
  { src: '/galary/WhatsApp Image 2026-06-02 at 10.09.38 PM.jpeg', event: 'From whiteboards to keyboards: putting skills to the test at a coding interview.', location: '', team: '' },
  { src: '/galary/WhatsApp Image 2026-06-02 at 10.09.39 PM.jpeg', event: 'Judging SDE starts in 59 minutes: the moment before everything changed.', location: '', team: '' },
  { src: '/galary/WhatsApp Image 2026-06-02 at 10.11.31 PM.jpeg', event: 'Teamwork mode on. Thumbs up from the Collegepedia office.', location: '', team: '' },
  { src: '/galary/WhatsApp Image 2026-06-02 at 10.12.45 PM.jpeg', event: 'Pair programming at Collegepedia: two devs, one mission for better education tech.', location: '', team: '' },
  { src: '/photo/20241113_124722.jpg', event: 'Adamas Library', location: 'Kolkata, India', team: 'Connect Crew' },
];

const left = '0%';
const right = '100%';
const leftInset = '14%';
const rightInset = '86%';
const transparent = '#0000';
const opaque = '#000';

function useScrollOverflowMask(scrollXProgress) {
  const maskImage = useMotionValue(
    `linear-gradient(90deg, ${opaque}, ${opaque} ${left}, ${opaque} ${rightInset}, ${transparent})`
  );

  useMotionValueEvent(scrollXProgress, 'change', (value) => {
    const previous = scrollXProgress.getPrevious();

    if (value <= 0.01) {
      animate(
        maskImage,
        `linear-gradient(90deg, ${opaque}, ${opaque} ${left}, ${opaque} ${rightInset}, ${transparent})`
      );
    } else if (value >= 0.99) {
      animate(
        maskImage,
        `linear-gradient(90deg, ${transparent}, ${opaque} ${leftInset}, ${opaque} ${right}, ${opaque})`
      );
    } else if (previous <= 0.01 || previous >= 0.99) {
      animate(
        maskImage,
        `linear-gradient(90deg, ${transparent}, ${opaque} ${leftInset}, ${opaque} ${rightInset}, ${transparent})`
      );
    }
  });

  return maskImage;
}

function getPhotoAlt(photo) {
  return `${photo.event} - ${photo.location || photo.team || 'Gallery photo'}`;
}

function Lightbox({ photos, index, onClose, onPrev, onNext }) {
  const [hovering, setHovering] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    timerRef.current = setInterval(() => {
      if (!hovering) onNext();
    }, 3500);

    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [onClose, onPrev, onNext, hovering]);

  const photo = photos[index];
  if (!photo) return null;

  return (
    <MotionDiv className="mg-lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <button className="mg-close" onClick={onClose} aria-label="Close">&times;</button>
      <button className="mg-prev" onClick={(event) => { event.stopPropagation(); onPrev(); }} aria-label="Previous">&lt;</button>
      <button className="mg-next" onClick={(event) => { event.stopPropagation(); onNext(); }} aria-label="Next">&gt;</button>
      <div className="mg-inner" onClick={(event) => event.stopPropagation()} onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)}>
        <img src={photo.src} alt={getPhotoAlt(photo)} />
        <div className="mg-caption">{photo.event}</div>
      </div>
    </MotionDiv>
  );
}

export default function MasonryGallery() {
  const [active, setActive] = useState(null);
  const containerRef = useRef(null);
  const isPointerDown = useRef(false);
  const drag = useRef({ startX: 0, scrollLeft: 0, moved: false });
  const { scrollXProgress } = useScroll({ container: containerRef });
  const maskImage = useScrollOverflowMask(scrollXProgress);

  const open = useCallback((index) => setActive(index), []);
  const close = useCallback(() => setActive(null), []);

  const prev = useCallback(() => {
    setActive((current) => (current === null ? null : (current - 1 + PHOTOS.length) % PHOTOS.length));
  }, []);

  const next = useCallback(() => {
    setActive((current) => (current === null ? null : (current + 1) % PHOTOS.length));
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const onPointerDown = (event) => {
      isPointerDown.current = true;
      container.classList.add('is-dragging');
      drag.current.startX = event.pageX - container.offsetLeft;
      drag.current.scrollLeft = container.scrollLeft;
      drag.current.moved = false;
      container.setPointerCapture?.(event.pointerId);
    };

    const onPointerMove = (event) => {
      if (!isPointerDown.current) return;
      const x = event.pageX - container.offsetLeft;
      const walk = (x - drag.current.startX) * 1.2;
      container.scrollLeft = drag.current.scrollLeft - walk;
      if (Math.abs(walk) > 6) drag.current.moved = true;
    };

    const onPointerUp = (event) => {
      isPointerDown.current = false;
      container.classList.remove('is-dragging');
      if (container.hasPointerCapture?.(event.pointerId)) {
        container.releasePointerCapture(event.pointerId);
      }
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

  const scrollByAmount = (amount) => {
    const container = containerRef.current;
    if (!container) return;
    container.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <div className="masonry-wrap">
      <div className="masonry-header">
        <div className="masonry-copy">
          <h2 className="masonry-title">Gallery</h2>
          <p className="masonry-sub">Explore snapshots of my work, achievements, and memorable experiences</p>
        </div>

        <svg className="gallery-scroll-progress" width="80" height="80" viewBox="0 0 100 100" role="img" aria-label="Gallery scroll progress">
          <circle cx="50" cy="50" r="30" pathLength="1" className="bg" />
          <MotionCircle
            cx="50"
            cy="50"
            r="30"
            pathLength="1"
            className="indicator"
            style={{ pathLength: scrollXProgress }}
          />
        </svg>
      </div>

      <div className="masonry-loop" aria-label="Scrollable gallery">
        <button className="marquee-btn left" onClick={() => scrollByAmount(-460)} aria-label="Scroll left">
          <span aria-hidden="true">&lt;</span>
        </button>

        <MotionDiv
          className="marquee"
          ref={containerRef}
          style={{ maskImage, WebkitMaskImage: maskImage }}
        >
          <div className="marquee-track">
            {PHOTOS.map((photo, index) => (
              <div
                key={photo.src}
                className="marquee-item"
                role="button"
                tabIndex={0}
                onClick={() => {
                  if (drag.current.moved) {
                    drag.current.moved = false;
                    return;
                  }
                  open(index);
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    open(index);
                  }
                }}
              >
                <img draggable={false} src={photo.src} alt={getPhotoAlt(photo)} loading={index === 0 ? 'eager' : 'lazy'} />
                <div className="marquee-caption">{photo.event}</div>
              </div>
            ))}
          </div>
        </MotionDiv>

        <button className="marquee-btn right" onClick={() => scrollByAmount(460)} aria-label="Scroll right">
          <span aria-hidden="true">&gt;</span>
        </button>
      </div>

      <AnimatePresence>
        {active !== null && (
          <Lightbox photos={PHOTOS} index={active} onClose={close} onPrev={prev} onNext={next} />
        )}
      </AnimatePresence>
    </div>
  );
}
