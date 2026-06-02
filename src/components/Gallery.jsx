import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import './gallery-tailwind.css';

const PHOTOS = [
  {
    src: '/galary/hackathon group 4th pos.jpeg',
    event: 'Smart India Hackathon',
    location: 'Kolkata, India',
    team: 'Connect Crew',
  },
  {
    src: '/galary/hackathon with frn.jpeg',
    event: 'Smart India Hackathon',
    location: 'Kolkata, India',
    team: 'Connect Crew',
  },
  {
    src: '/galary/hackathon grp.jpeg',
    event: 'Smart India Hackathon',
    location: 'Kolkata, India',
    team: 'Connect Crew',
  },
  {
    src: '/galary/icdmai.jpeg',
    event: 'Smart India Hackathon',
    location: 'Kolkata, India',
    team: 'Connect Crew',
  },
  {
    src: '/photo/20241113_124722.jpg',
    event: 'Smart India Hackathon',
    location: 'Kolkata, India',
    team: 'Connect Crew',
  },
  {
    src: '/photo/IMG-20241206-WA0033.jpg',
    event: 'Smart India Hackathon',
    location: 'Kolkata, India',
    team: 'Connect Crew',
  },
];

function GalleryLightbox({ photos, activeIndex, onClose, onPrev, onNext }) {
  const active = photos[activeIndex];

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, onPrev, onNext]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-md"
      onClick={onClose}
    >
      <button className="gallery-lightbox-btn right-4 top-4" onClick={onClose} aria-label="Close preview">
        <span aria-hidden="true">x</span>
      </button>

      <button
        className="gallery-lightbox-btn left-4 top-1/2 -translate-y-1/2"
        onClick={(event) => {
          event.stopPropagation();
          onPrev();
        }}
        aria-label="Previous image"
      >
        <span aria-hidden="true">&lt;</span>
      </button>

      <button
        className="gallery-lightbox-btn right-4 top-1/2 -translate-y-1/2"
        onClick={(event) => {
          event.stopPropagation();
          onNext();
        }}
        aria-label="Next image"
      >
        <span aria-hidden="true">&gt;</span>
      </button>

      <div className="h-full w-full px-16 py-8 flex items-center justify-center" onClick={(event) => event.stopPropagation()}>
        <AnimatePresence mode="wait">
          <motion.figure
            key={active.src}
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -14 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="max-w-6xl w-full"
          >
            <img
              src={active.src}
              alt={`${active.event} - ${active.location}`}
              className="w-full max-h-[75vh] object-contain rounded-2xl shadow-2xl"
            />
            <figcaption className="text-center mt-4 text-white/85 text-sm tracking-wide">
              Event: {active.event} | Location: {active.location} | Team: {active.team}
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function HackathonGallery() {
  const [activeIndex, setActiveIndex] = useState(null);
  const railRef = useRef(null);
  const dragState = useRef({
    isDragging: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });

  const canNavigate = useMemo(() => PHOTOS.length > 1, []);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);
  const openLightbox = useCallback((index) => setActiveIndex(index), []);

  const showPrev = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return null;
      return (current - 1 + PHOTOS.length) % PHOTOS.length;
    });
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return null;
      return (current + 1) % PHOTOS.length;
    });
  }, []);

  const onMouseDown = (event) => {
    if (!railRef.current) return;
    dragState.current.isDragging = true;
    dragState.current.startX = event.pageX - railRef.current.offsetLeft;
    dragState.current.scrollLeft = railRef.current.scrollLeft;
    dragState.current.moved = false;
    railRef.current.classList.add('is-dragging');
  };

  const onMouseLeave = () => {
    dragState.current.isDragging = false;
    railRef.current?.classList.remove('is-dragging');
  };

  const onMouseUp = () => {
    dragState.current.isDragging = false;
    railRef.current?.classList.remove('is-dragging');
  };

  const onMouseMove = (event) => {
    if (!dragState.current.isDragging || !railRef.current) return;
    event.preventDefault();
    const x = event.pageX - railRef.current.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.2;
    railRef.current.scrollLeft = dragState.current.scrollLeft - walk;
    if (Math.abs(walk) > 6) {
      dragState.current.moved = true;
    }
  };

  return (
    <section className="gallery-premium-wrap">
      <div className="text-center mb-8 md:mb-10">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.45 }}
          className="gallery-title"
        >
          Our Hackathon Journey
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="gallery-subtitle"
        >
          Smart India Hackathon 2024 - Team Connect Crew
        </motion.p>
      </div>

      <p className="gallery-scroll-indicator">Scroll to explore -&gt;</p>

      <div
        ref={railRef}
        className="gallery-horizontal-rail"
        onMouseDown={onMouseDown}
        onMouseLeave={onMouseLeave}
        onMouseUp={onMouseUp}
        onMouseMove={onMouseMove}
      >
        {PHOTOS.map((photo, index) => (
          <motion.article
            key={photo.src}
            className="gallery-cinematic-card"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
            onClick={() => {
              if (!dragState.current.moved) {
                openLightbox(index);
              }
            }}
          >
            <img
              src={photo.src}
              alt={`Event: ${photo.event}, Location: ${photo.location}, Team: ${photo.team}`}
              loading={index === 0 ? 'eager' : 'lazy'}
              className="gallery-cinematic-image"
            />

            <div className="gallery-card-overlay" />

            <div className="gallery-card-caption">
              <p>Event: {photo.event}</p>
              <p>Location: {photo.location}</p>
              <p>Team: {photo.team}</p>
            </div>
          </motion.article>
        ))}
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <GalleryLightbox
            photos={PHOTOS}
            activeIndex={activeIndex}
            onClose={closeLightbox}
            onPrev={canNavigate ? showPrev : closeLightbox}
            onNext={canNavigate ? showNext : closeLightbox}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
