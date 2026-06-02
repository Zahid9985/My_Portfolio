import { useRef, useEffect, useState } from 'react';
import './SkillsSlider.css';

const CATEGORIES = [
  {
    title: 'Programming Languages',
    icon: 'fas fa-code',
    theme: 'theme-programming',
    skills: [
      { name: 'Python',      pct: 80, icon: 'fab fa-python' },
      { name: 'C',           pct: 60, icon: 'fas fa-c' },
      { name: 'Java',        pct: 45, icon: 'fab fa-java' },
    ],
  },
  {
    title: 'AI / ML',
    icon: 'fas fa-brain',
    theme: 'theme-ai',
    skills: [
      { name: 'Python',            pct: 80, icon: 'fab fa-python' },
      { name: 'Linear Regression', pct: 30, icon: 'fas fa-chart-line' },
      { name: 'NumPy',             pct: 60, icon: 'fas fa-calculator' },
      { name: 'Pandas',            pct: 60, icon: 'fas fa-table' },
    ],
  },
  {
    title: 'Web Development',
    icon: 'fas fa-globe',
    theme: 'theme-web',
    skills: [
      { name: 'HTML',              pct: 95, icon: 'fab fa-html5' },
      { name: 'CSS',               pct: 80, icon: 'fab fa-css3-alt' },
      { name: 'JavaScript',        pct: 60, icon: 'fab fa-js' },
      { name: 'Responsive Design', pct: 50, icon: 'fas fa-laptop-code' },
    ],
  },
  {
    title: 'Backend',
    icon: 'fas fa-server',
    theme: 'theme-backend',
    skills: [
      { name: 'Node.js',     pct: 70, icon: 'fab fa-node-js' },
      { name: 'Python',      pct: 65, icon: 'fab fa-python' },
      { name: 'Git & GitHub',pct: 60, icon: 'fab fa-github' },
    ],
  },
  {
    title: 'Soft Skills',
    icon: 'fas fa-users',
    theme: 'theme-soft',
    skills: [
      { name: 'Problem Solving',   pct: 70, icon: 'fas fa-lightbulb' },
      { name: 'Team Collaboration', pct: 90, icon: 'fas fa-users' },
      { name: 'Communication',     pct: 60, icon: 'fas fa-comments' },
    ],
  },
];

const getSkillLevel = (pct) => {
  if (pct >= 75) return 'Advanced';
  if (pct >= 45) return 'Intermediate';
  return 'Beginner';
};

export default function SkillsSlider() {
  const sliderRef = useRef(null);
  const trackRef  = useRef(null);
  const animRef   = useRef(null);
  const cardWidthRef = useRef(320);
  const posRef    = useRef(0);
  const velocityRef = useRef(0);
  const lastMoveRef = useRef({ x: 0, t: 0 });
  const dragRef   = useRef({ active: false, startX: 0, startPos: 0 });
  const pausedRef = useRef(false);
  const [dragging, setDragging] = useState(false);
  const [visible, setVisible] = useState(false);

  const SPEED = 0.6;
  const TOTAL = CATEGORIES.length;
  const items = [...CATEGORIES, ...CATEGORIES];

  useEffect(() => {
    const node = sliderRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const recalcWidth = () => {
      const firstCard = track.querySelector('.skill-card');
      const computed = window.getComputedStyle(track);
      const gap = parseFloat(computed.columnGap || computed.gap || '0') || 0;
      if (firstCard) {
        cardWidthRef.current = firstCard.getBoundingClientRect().width + gap;
      }
    };

    recalcWidth();
    window.addEventListener('resize', recalcWidth);

    const tick = () => {
      const singleSetWidth = cardWidthRef.current * TOTAL;
      if (!dragRef.current.active) {
        if (!pausedRef.current) {
          posRef.current -= SPEED;
        }

        if (Math.abs(velocityRef.current) > 0.02) {
          posRef.current += velocityRef.current;
          velocityRef.current *= 0.94;
        } else {
          velocityRef.current = 0;
        }

        if (posRef.current <= -singleSetWidth) posRef.current += singleSetWidth;
        if (posRef.current > 0) posRef.current -= singleSetWidth;
      }
      track.style.transform = `translateX(${posRef.current}px)`;
      animRef.current = requestAnimationFrame(tick);
    };
    animRef.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', recalcWidth);
    };
  }, [TOTAL]);

  const onMouseEnter = () => { pausedRef.current = true; };
  const onMouseLeave = () => { if (!dragRef.current.active) pausedRef.current = false; };

  const startDrag = (clientX) => {
    dragRef.current = { active: true, startX: clientX, startPos: posRef.current };
    lastMoveRef.current = { x: clientX, t: performance.now() };
    velocityRef.current = 0;
    pausedRef.current = true;
    setDragging(true);
  };
  const moveDrag = (clientX) => {
    if (!dragRef.current.active) return;
    const now = performance.now();
    const dt = Math.max(now - lastMoveRef.current.t, 1);
    const dx = clientX - lastMoveRef.current.x;
    velocityRef.current = (dx / dt) * 16;
    lastMoveRef.current = { x: clientX, t: now };

    posRef.current = dragRef.current.startPos + (clientX - dragRef.current.startX);
  };
  const endDrag = () => { dragRef.current.active = false; pausedRef.current = false; setDragging(false); };

  const onMouseDown = (e) => { e.preventDefault(); startDrag(e.clientX); };
  const onMouseMove = (e) => { if (dragRef.current.active) moveDrag(e.clientX); };
  const onMouseUp   = () => endDrag();
  const onTouchStart = (e) => startDrag(e.touches[0].clientX);
  const onTouchMove  = (e) => {
    if (dragRef.current.active) e.preventDefault();
    moveDrag(e.touches[0].clientX);
  };
  const onTouchEnd   = () => endDrag();

  return (
    <div className="skills-slider" ref={sliderRef} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
      <div
        className={`skills-track${dragging ? ' is-dragging' : ''}`}
        ref={trackRef}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {items.map((cat, i) => (
          <div
            className={`skill-card ${cat.theme} ${visible ? 'is-visible' : ''}`}
            key={i}
            style={{ animationDelay: `${(i % TOTAL) * 90}ms` }}
          >
            <div className="skill-card-head">
              <span className="skill-category-icon" aria-hidden="true">
                <i className={cat.icon}></i>
              </span>
              <h3>{cat.title}</h3>
            </div>
            <div className="skill-items">
              {cat.skills.map((s, j) => (
                <div className="skill-item" key={j}>
                  <div className="skill-meta">
                    <span className={`skill-name${s.name === 'Responsive Design' ? ' skill-name-nowrap' : ''}`}>
                      <i className={s.icon} aria-hidden="true"></i>
                      <span>{s.name}</span>
                    </span>
                    <span className={`skill-level level-${getSkillLevel(s.pct).toLowerCase()}`}>
                      {getSkillLevel(s.pct)}
                    </span>
                  </div>
                  <div className="skill-bar">
                    <div
                      className={`skill-progress ${visible ? 'is-filled' : ''}`}
                      style={{ '--target-width': `${s.pct}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
