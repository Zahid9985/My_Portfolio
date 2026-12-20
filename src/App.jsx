import React, { useEffect, useRef, useState } from 'react'
import { useInView, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion'
import { AnimatePresence, motion } from "framer-motion";
import styled from 'styled-components';
import './App.css'
import useSmoothScroll from './hooks/useSmoothScroll';
import AnimatedContent from './components/AnimatedContent';
import TiltedCard from './components/TiltedCard';
import SkillsSlider from './components/SkillsSlider';
import MasonryGallery from './components/MasonryGallery';
import ShaderBackground from './components/ui/shader-background';
import Particles from './components/Particles';
import { Typewriter } from './components/ui/typewriter-text';
import { AnimatedText } from './components/ui/animated-underline-text-one';
import erpDashboardImage from './assets/1785788396257.jpg';
import erpLoginImage from './assets/1785788396371.jpg';

const MotionDiv = motion.div;
const MotionNav = motion.nav;

const ProjectAction = ({ href, children, className }) => {
  const isAvailable = Boolean(href && href !== '#');

  if (!isAvailable) {
    return (
      <span className={`${className} btn-disabled`} aria-disabled="true" onClick={(e) => e.stopPropagation()}>
        {children}
      </span>
    );
  }

  return (
    <a href={href} className={className} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>
      {children}
    </a>
  );
};

const ProjectPreview = ({ imageSrc, images = [], altText, title }) => {
  if (images.length > 1) {
    return (
      <div className="project-image-collage" aria-label={`${title} screenshots`}>
        {images.map((image, index) => (
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            className={`project-image-collage__img project-image-collage__img--${index === 0 ? 'primary' : 'secondary'}`}
            loading="lazy"
          />
        ))}
      </div>
    );
  }

  return (
    <TiltedCard
      imageSrc={imageSrc}
      altText={altText}
      captionText={title}
      containerHeight="100%"
      imageHeight="100%"
      imageWidth="100%"
      scaleOnHover={1}
      rotateAmplitude={0}
      showMobileWarning={false}
      showTooltip={false}
    />
  );
};

const ProjectCardWithTilt = ({
  imageSrc,
  images,
  altText,
  title,
  description,
  tech,
  liveLink,
  githubLink,
  liveLabel = 'Live Demo',
  githubLabel = 'GitHub',
  workflow,
  onViewDetails,
  isFlipped,
  onFlip,
}) => {
  const [isHovering, setIsHovering] = useState(false);
  const [cursorHintPos, setCursorHintPos] = useState({ x: 24, y: 24 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursorHintPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      className="project-card"
      style={{ perspective: '800px' }}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onMouseMove={handleMouseMove}
      onClick={onFlip}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onFlip();
        }
      }}
    >
      <MotionDiv
        className="project-card-inner"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.55, ease: 'easeInOut' }}
        style={{
          transformStyle: 'preserve-3d'
        }}
      >
        <div className="project-card-face project-card-front">
          <ProjectPreview imageSrc={imageSrc} images={images} altText={altText} title={title} />
          <div className="project-front-title">
            <h3>{title}</h3>
          </div>
        </div>

        <div className="project-card-face project-card-back">
          <div className="project-content">
            <h3>{title}</h3>
            <p>{description}</p>
            <div className="project-tech">
              {tech.map((t, i) => <span key={i}>{t}</span>)}
            </div>
            <div className="project-links">
              <ProjectAction href={liveLink} className="btn btn-small">{liveLabel}</ProjectAction>
              <ProjectAction href={githubLink} className="btn btn-small btn-outline">{githubLabel}</ProjectAction>
              {workflow?.length > 0 && (
                <button
                  type="button"
                  className="btn btn-small btn-outline project-workflow-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onViewDetails?.();
                  }}
                >
                  Workflow
                </button>
              )}
            </div>
          </div>
        </div>
      </MotionDiv>

      <span
        className={`project-cursor-hint ${isHovering ? 'is-visible' : ''}`}
        style={{
          left: `${cursorHintPos.x + 16}px`,
          top: `${cursorHintPos.y + 16}px`,
        }}
      >
        Click Me
      </span>
    </div>
  );
};

const btnVariants = {
  primary: {
    gradient: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    glow: 'rgba(96, 165, 250, 0.8)',
    shadow: 'rgba(59, 130, 246, 0.45)',
    shadowHover: 'rgba(59, 130, 246, 0.65)',
  },
  success: {
    gradient: 'linear-gradient(135deg, #10b981 0%, #047857 100%)',
    glow: 'rgba(52, 211, 153, 0.8)',
    shadow: 'rgba(16, 185, 129, 0.45)',
    shadowHover: 'rgba(16, 185, 129, 0.65)',
  },
  accent: {
    gradient: 'linear-gradient(135deg, #f97316 0%, #c2410c 100%)',
    glow: 'rgba(251, 146, 60, 0.8)',
    shadow: 'rgba(249, 115, 22, 0.45)',
    shadowHover: 'rgba(249, 115, 22, 0.65)',
  },
};

const HeroButtonBase = styled.a`
  --round: 0.75rem;
  --btn-gradient: ${({ $variant = 'primary' }) => btnVariants[$variant]?.gradient};
  --btn-glow:     ${({ $variant = 'primary' }) => btnVariants[$variant]?.glow};
  --btn-shadow:   ${({ $variant = 'primary' }) => btnVariants[$variant]?.shadow};
  --btn-shadow-h: ${({ $variant = 'primary' }) => btnVariants[$variant]?.shadowHover};

  cursor: pointer;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  background: radial-gradient(65.28% 65.28% at 50% 100%, var(--btn-glow) 0%, transparent 100%),
    var(--btn-gradient);
  border-radius: var(--round);
  border: none;
  outline: none;
  padding: 12px 18px;
  text-decoration: none;
  min-height: 48px;
  box-shadow:
    0 -3px 10px rgba(255, 255, 255, 0.08),
    0 8px 28px var(--btn-shadow),
    inset 0 1px 0 rgba(255, 255, 255, 0.18);

  &::before,
  &::after {
    content: "";
    position: absolute;
    inset: var(--space);
    transition: all 0.5s ease-in-out;
    border-radius: calc(var(--round) - var(--space));
    z-index: 0;
  }

  &::before {
    --space: 1px;
    background: linear-gradient(
      177.95deg,
      rgba(255, 255, 255, 0.19) 0%,
      rgba(255, 255, 255, 0) 100%
    );
  }

  &::after {
    --space: 2px;
    background: radial-gradient(65.28% 65.28% at 50% 100%, var(--btn-glow) 0%, transparent 100%),
      var(--btn-gradient);
  }

  &:hover {
    transform: scale(1.06) translateY(-2px);
    box-shadow:
      0 -3px 16px rgba(255, 255, 255, 0.14),
      0 14px 40px var(--btn-shadow-h),
      inset 0 1px 0 rgba(255, 255, 255, 0.26);
    cursor: pointer;
  }

  &:active {
    transform: scale(0.95);
  }

  .fold {
    z-index: 1;
    position: absolute;
    top: 0;
    right: 0;
    height: 1rem;
    width: 1rem;
    display: inline-block;
    transition: all 0.5s ease-in-out;
    background: radial-gradient(100% 75% at 55%, var(--btn-glow) 0%, transparent 100%);
    box-shadow: 0 0 3px black;
    border-bottom-left-radius: 0.5rem;
    border-top-right-radius: var(--round);
  }

  .fold::after {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    width: 150%;
    height: 150%;
    transform: rotate(45deg) translateX(0%) translateY(-18px);
    background-color: #e8e8e8;
    pointer-events: none;
  }

  &:hover .fold {
    margin-top: -1rem;
    margin-right: -1rem;
  }

  .points_wrapper {
    overflow: hidden;
    width: 100%;
    height: 100%;
    pointer-events: none;
    position: absolute;
    z-index: 1;
  }

  .points_wrapper .point {
    bottom: -10px;
    position: absolute;
    animation: floating-points infinite ease-in-out;
    pointer-events: none;
    width: 2px;
    height: 2px;
    background-color: #fff;
    border-radius: 9999px;
  }

  @keyframes floating-points {
    0%   { transform: translateY(0); }
    85%  { opacity: 0; }
    100% { transform: translateY(-55px); opacity: 0; }
  }

  .points_wrapper .point:nth-child(1)  { left: 10%; opacity: 1;   animation-duration: 2.35s; animation-delay: 0.2s;  }
  .points_wrapper .point:nth-child(2)  { left: 30%; opacity: 0.7; animation-duration: 2.5s;  animation-delay: 0.5s;  }
  .points_wrapper .point:nth-child(3)  { left: 25%; opacity: 0.8; animation-duration: 2.2s;  animation-delay: 0.1s;  }
  .points_wrapper .point:nth-child(4)  { left: 44%; opacity: 0.6; animation-duration: 2.05s;                         }
  .points_wrapper .point:nth-child(5)  { left: 50%; opacity: 1;   animation-duration: 1.9s;                          }
  .points_wrapper .point:nth-child(6)  { left: 75%; opacity: 0.5; animation-duration: 1.5s;  animation-delay: 1.5s;  }
  .points_wrapper .point:nth-child(7)  { left: 88%; opacity: 0.9; animation-duration: 2.2s;  animation-delay: 0.2s;  }
  .points_wrapper .point:nth-child(8)  { left: 58%; opacity: 0.8; animation-duration: 2.25s; animation-delay: 0.2s;  }
  .points_wrapper .point:nth-child(9)  { left: 98%; opacity: 0.6; animation-duration: 2.6s;  animation-delay: 0.1s;  }
  .points_wrapper .point:nth-child(10) { left: 65%; opacity: 1;   animation-duration: 2.5s;  animation-delay: 0.2s;  }

  .inner {
    z-index: 2;
    gap: 6px;
    position: relative;
    width: 100%;
    color: white;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    font-weight: 500;
    line-height: 1.5;
    transition: color 0.2s ease-in-out;
    white-space: nowrap;
  }

  .inner svg.icon {
    width: 18px;
    height: 18px;
    transition: fill 0.1s linear;
  }

  &:focus svg.icon,
  &:focus-visible svg.icon {
    fill: white;
  }

  &:hover svg.icon {
    fill: transparent;
    animation:
      dasharray 1s linear forwards,
      filled 0.1s linear forwards 0.95s;
  }

  @keyframes dasharray {
    from { stroke-dasharray: 0 0 0 0; }
    to   { stroke-dasharray: 68 68 0 0; }
  }

  @keyframes filled {
    to { fill: white; }
  }

  @media (max-width: 768px) {
    padding: 10px 14px;
    min-height: 44px;
    .inner { font-size: 14px; gap: 5px; }
    .inner svg.icon { width: 16px; height: 16px; }
  }

  @media (max-width: 480px) {
    padding: 9px 12px;
    min-height: 40px;
    .inner { font-size: 13px; }
  }
`;

const heroIcons = {
  primary: (
    <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  success: (
    <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  ),
  accent: (
    <svg className="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  ),
};

const HeroButton = ({ href, $variant = 'primary', children, ...rest }) => (
  <HeroButtonBase href={href} $variant={$variant} {...rest}>
    <span className="fold" />
    <div className="points_wrapper">
      {Array.from({ length: 10 }).map((_, index) => (
        <i key={index} className="point" />
      ))}
    </div>
    <span className="inner">
      {heroIcons[$variant]}
      {children}
    </span>
  </HeroButtonBase>
);

const ABOUT_STATS = [
  { value: 11, label: 'Projects Completed', icon: 'fas fa-diagram-project', cardClass: 'stat-projects' },
  { value: 3, label: 'Internship', icon: 'fas fa-briefcase', cardClass: 'stat-internships' },
  { value: 8, label: 'Tools & Frameworks', icon: 'fas fa-screwdriver-wrench', cardClass: 'stat-tools' },
  { value: 1, label: 'Hackathon Participant', icon: 'fas fa-trophy', cardClass: 'stat-hackathon' },
  { value: 13, label: 'Certification', icon: 'fas fa-certificate', cardClass: 'stat-certification' },
];

const PROJECT_PREVIEW_LIMIT = 4;

const PROJECTS = [
  {
    imageSrc: '/projects/applywise.png',
    altText: 'ApplyWise AI Resume Analyzer & Resume Builder interface',
    title: 'ApplyWise — AI Resume Analyzer & Resume Builder',
    description: 'A full-stack MERN application that analyzes a resume against a target job description, identifies fit gaps, generates a factual tailored resume with Google Gemini, and exports an editable ATS-friendly resume as a PDF.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'MongoDB', 'Google Gemini', 'Puppeteer'],
    liveLink: 'https://ai-resume-builder-five-tau.vercel.app/',
    githubLink: 'https://github.com/Zahid9985/ai-resume-builder.git',
    liveLabel: 'Live Demo',
    githubLabel: 'GitHub',
    workflow: [
      {
        step: 'Step 1',
        title: 'Upload Resume',
        detail: 'The user uploads a PDF or DOCX resume. The backend validates MIME type and file size, stores the upload temporarily, extracts text, rejects unsupported/scanned files when text extraction is insufficient, and deletes the temporary file.',
      },
      {
        step: 'Step 2',
        title: 'Enter Job Description',
        detail: 'The user pastes a target job description. The backend validates minimum length before sending the content to AI analysis.',
      },
      {
        step: 'Step 3',
        title: 'AI Resume Analysis',
        detail: 'Gemini compares the extracted resume text and job description. The application also calculates a deterministic keyword coverage estimate. The AI returns matched skills, missing skills, relevant experience, missing requirements, strengths, weaknesses, ATS recommendations, improvement suggestions, and a match-score rationale.',
      },
      {
        step: 'Step 4',
        title: 'Analysis Dashboard',
        detail: 'The frontend displays the estimated match score, matched skills, gaps, strengths, weaknesses, and recommendations. The score is explicitly presented as an estimate, not an official ATS result.',
      },
      {
        step: 'Step 5',
        title: 'AI Resume Generation',
        detail: 'The user clicks Generate Tailored Resume. Gemini creates a structured resume draft using only information supported by the original resume. The generated response is validated before the frontend receives it.',
      },
      {
        step: 'Step 6',
        title: 'Resume Builder',
        detail: 'The user edits personal information and resume sections, selects a template, and previews the resume in a live A4 layout.',
      },
      {
        step: 'Step 7',
        title: 'PDF Export',
        detail: 'The final resume JSON is sent to the backend. Puppeteer renders an ATS-friendly HTML/CSS template and returns a PDF download.',
      },
    ],
  },
  {
    imageSrc: erpDashboardImage,
    images: [
      { src: erpDashboardImage, alt: 'Internship ERP monthly admissions dashboard' },
      { src: erpLoginImage, alt: 'Internship ERP secure login screen' },
    ],
    altText: 'Internship ERP CRM screenshots',
    title: 'Internship ERP Project',
    description: 'Private CRM for admissions operations, counsellor and manager workflows, task and follow-up tracking, notifications, payments, incentives, and activity auditing.',
    tech: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'JWT authentication'],
    liveLink: '',
    githubLink: '',
    liveLabel: 'Private Demo',
    githubLabel: 'Private Repo',
  },
  {
    imageSrc: '/projects/extension.jpg',
    altText: 'Chrome extension',
    title: 'Chrome extension',
    description: 'I developed a simple web extension that help me to manage my job application in notion',
    tech: ['Node.js', 'Notion API'],
    // liveLink: '#',
    githubLink: 'https://github.com/Zahid9985/Job-management-automation-NOTION.git',
  },
  {
    imageSrc: '/projects/calender.png',
    altText: 'Next-Gen-Event-Calendar',
    title: 'Next-Gen-Event-Calendar',
    description: 'An ongoing web application designed to help students stay informed about upcoming events, programs, competitions, and growth opportunities. By providing relevant recommendations, the platform aims to support students in building skills and advancing their careers. Currently in Development',
    tech: ['HTML', 'CSS', 'JS'],
    // liveLink: '#',
    githubLink: 'https://github.com/Zahid9985/Next-Gen-Event-Calendar.git',
  },
  {
    imageSrc: '/projects/qr.jpeg',
    altText: 'QR Code Generator',
    title: 'QR Code Generator',
    description: 'A clean and intuitive web application for generating QR codes from text input. Features include real-time QR code generation and download functionality.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    liveLink: 'https://zahid9985.github.io/Qr_Code_Generator/',
    githubLink: 'https://github.com/Zahid9985/Qr_Code_Generator.git',
  },
  {
    imageSrc: '/projects/product_preview.png',
    altText: 'product preview card',
    title: 'Product Preview card',
    description: 'A lightweight component for displaying product info in a sleek way.',
    tech: ['HTML', 'CSS'],
    liveLink: 'https://zahid9985.github.io/product-preview-card-component-main-D-/',
    githubLink: 'https://github.com/Zahid9985/product-preview-card-component-main-D-.git',
  },
  {
    imageSrc: '/projects/e-comerse-website.png',
    altText: 'Dashboard App',
    title: 'E-commerce Website Landing Page',
    description: 'Responsive e-commerce landing page built to highlight products with a clean, modern UI.',
    tech: ['HTML', 'CSS'],
    liveLink: '#',
    githubLink: '#',
  },
  {
    imageSrc: '/projects/chat app.png',
    altText: 'Chat App Illustration',
    title: 'chat-app-illustration',
    description: 'An illustration of a chat application interface created using HTML and CSS. Designed to showcase clean UI elements, message layouts, and responsive styling. with a clean, modern UI.',
    tech: ['HTML', 'CSS'],
    liveLink: 'https://zahid9985.github.io/chat-app-illustration/',
    githubLink: 'https://github.com/Zahid9985/chat-app-illustration.git',
  },
];

const NAV_ITEMS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
];

const initialContactForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const sectionRevealProps = {
  distance: 140,
  direction: 'vertical',
  duration: 0.65,
  ease: 'easeInOut',
  initialOpacity: 0,
  animateOpacity: true,
  scale: 1,
  viewportAmount: 0.05,
};

const AboutStatCard = ({ value, label, icon, cardClass, index }) => {
  const [count, setCount] = useState(0);
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: '-80px' });

  useEffect(() => {
    if (!isInView) return;

    let frameId = 0;
    let start = 0;
    const duration = 1000 + index * 120;

    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setCount(Math.floor(progress * value));

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, value, index]);

  return (
    <MotionDiv
      ref={cardRef}
      className={`stat ${cardClass}`}
      initial={{ opacity: 0, y: 24, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, delay: index * 0.1, ease: 'easeOut' }}
    >
      <div className="stat-icon-wrap" aria-hidden="true">
        <i className={icon}></i>
      </div>
      <h3>{count}+</h3>
      <p>{label}</p>
    </MotionDiv>
  );
};

function App() {
  const lenisRef = useSmoothScroll();
  const heroRef = useRef(null);
  const { scrollY } = useScroll();
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroParallaxRaw = useTransform(heroScrollProgress, [0, 1], ['0vh', '16vh']);
  const heroParallaxY = useSpring(heroParallaxRaw, { stiffness: 100, damping: 24, mass: 0.4 });
  const [hidden, setHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [flippedProjects, setFlippedProjects] = useState({});
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [contactForm, setContactForm] = useState(initialContactForm);
  const [contactStatus, setContactStatus] = useState({ type: '', message: '' });
  const [isSending, setIsSending] = useState(false);

  useMotionValueEvent(scrollY, 'change', (current) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (current > previous && current > 150) {
      setHidden(true);
      setMobileMenuOpen(false);
    } else {
      setHidden(false);
    }
  });

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 768) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!activeProject) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setActiveProject(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject]);

  const handleNavClick = (event, targetId) => {
    event.preventDefault();
    const section = document.querySelector(targetId);
    if (section) {
      if (lenisRef.current) {
        const navOffset = window.innerWidth <= 768 ? -60 : -72;
        lenisRef.current.scrollTo(section, { offset: navOffset });
      } else {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setMobileMenuOpen(false);
    }
  };

  const handleContactInputChange = (event) => {
    const { name, value } = event.target;
    setContactForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleContactSubmit = async (event) => {
    event.preventDefault();
    setIsSending(true);
    setContactStatus({ type: '', message: '' });

    const payload = {
      name: contactForm.name,
      email: contactForm.email,
      subject: contactForm.subject,
      message: `Name: ${contactForm.name}\nEmail: ${contactForm.email}\nSubject: ${contactForm.subject}\n\nMessage:\n${contactForm.message}`,
      _subject: `Portfolio Contact: ${contactForm.subject}`,
      _captcha: 'false',
      _template: 'table',
    };

    try {
      const response = await fetch('https://formsubmit.co/ajax/mondalz493@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok || result.success === 'false') {
        throw new Error(result.message || 'Unable to send message right now.');
      }

      setContactForm(initialContactForm);
      setContactStatus({
        type: 'success',
        message: 'Message sent successfully. Check your inbox for the notification email.',
      });
    } catch (error) {
      setContactStatus({
        type: 'error',
        message: error.message || 'Message could not be sent. Please try again in a moment.',
      });
    } finally {
      setIsSending(false);
    }
  };

  const visibleProjects = showAllProjects
    ? PROJECTS
    : PROJECTS.slice(0, PROJECT_PREVIEW_LIMIT);

  const hasMoreProjects = PROJECTS.length > PROJECT_PREVIEW_LIMIT;

  const toggleProjectFlip = (title) => {
    setFlippedProjects((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  const toggleProjectVisibility = () => {
    setShowAllProjects((prev) => {
      const next = !prev;
      if (!next) {
        setFlippedProjects({});
      }
      return next;
    });
  };

  return (
    <>
      <div className="site-particles-bg" aria-hidden="true">
        <Particles
          particleColors={['#ffffff', '#e2e8f0', '#fbbf24', '#22d3ee']}
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          glow={0.5}
          twinkle={0.3}
          moveParticlesOnHover
          hoverEffect="parallax"
        />
      </div>

      <MotionNav
        className="navbar"
        animate={{
          y: hidden ? -140 : 0,
          opacity: hidden ? 0 : 1,
        }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
      >
        <div className="nav-container">
          <div className="nav-logo">
            <a
              href="#home"
              className="nav-logo-link"
              aria-label="Zahid Mondal Home"
              onClick={(event) => handleNavClick(event, '#home')}
            >
              <img src="/logo_new.png" alt="ZM Logo" className="nav-logo-img" />
            </a>
          </div>
          <ul className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`}>
            {NAV_ITEMS.map((item) => (
              <li className="nav-item" key={item.href}>
                <a
                  href={item.href}
                  className="nav-link"
                  onClick={(event) => handleNavClick(event, item.href)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            className={`hamburger ${mobileMenuOpen ? 'active' : ''}`}
            aria-label="Open navigation"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </button>
        </div>
      </MotionNav>

      <section id="home" className="hero" ref={heroRef}>
        <div className="hero-background">
          <ShaderBackground />
        </div>
        <MotionDiv className="section-reveal hero-reveal" style={{ y: heroParallaxY }}>
          <div className="hero-container">
            <div className="hero-content">
              <AnimatedContent animateOnMount distance={80} duration={0.6} delay={0} ease="easeInOut">
                <h1 className="hero-title">
                  <div className="hero-heading">
                    <div className="hero-intro">Hi, I'm</div>
                    <div className="hero-name">
                      <Typewriter
                        className="highlight"
                        text={["Zahid Mondal"]}
                        speed={160}
                        startDelay={650}
                        cursor="_"
                        loop={false}
                      />
                    </div>
                  </div>
                </h1>
                <div className="hero-subtitle hero-subtitle--animated">
                  <AnimatedText text="Web Developer & AI/ML Learner" />
                </div>
              </AnimatedContent>
              <AnimatedContent animateOnMount distance={80} duration={0.6} delay={0.2} ease="easeInOut">
                <p className="hero-description">
                  CSE student at Adamas University. I build clean, user-friendly websites and I'm exploring AI/ML to combine creativity with problem solving.
                </p>
              </AnimatedContent>
              <AnimatedContent animateOnMount distance={80} duration={0.6} delay={0.4} ease="easeInOut">
                <div className="hero-buttons">
                  <HeroButton href="#projects" $variant="primary" onClick={(event) => handleNavClick(event, '#projects')}>View My Work</HeroButton>
                  <HeroButton href="#contact" $variant="success" onClick={(event) => handleNavClick(event, '#contact')}>Get In Touch</HeroButton>
                  <HeroButton href="/projects/Resume_Updated_9-11-2025.pdf" $variant="accent" target="_blank" rel="noreferrer">My Resume</HeroButton>
                </div>
              </AnimatedContent>
            </div>
            <AnimatedContent className="hero-image" animateOnMount distance={100} duration={0.8} delay={0.3} ease="easeInOut">
              <div className="profile-rings-wrapper">
                <img src="/photo/Picsart_25-12-29_01-18-55-794.png" alt="Zahid Mondal" className="profile-image"/>
              </div>
            </AnimatedContent>
          </div>
        </MotionDiv>
      </section>

      <section id="about" className="about">
        <div className="about-glow about-glow-1" aria-hidden="true"></div>
        <div className="about-glow about-glow-2" aria-hidden="true"></div>
        <AnimatedContent className="section-reveal" {...sectionRevealProps}>
          <div className="container section-container">
          <header className="section-header">
            <h2 className="section-title about-title">
              About Me
            </h2>
            <p className="section-subtitle">
              A quick look at who I am, what I build, and where I am growing.
            </p>
          </header>
          <div className="about-content">
            <div className="about-text">
              <p className="about-copy">
                I’m a B.Tech Computer Science and Engineering student at Adamas University, passionate about fullstack development and exploring AI/ML.
              </p>
              <p className="about-copy">
                I’ve built projects ranging from personal portfolio websites to tools like QR code generators and tour planning platforms. I enjoy problem solving, taking on coding challenges, and continuously learning new technologies. My long-term goal is to work on impactful projects, ideally in AI/ML or web applications, both in India and abroad.
              </p>
              <div className="about-stats">
                {ABOUT_STATS.map((item, idx) => (
                  <AboutStatCard
                    key={item.label}
                    value={item.value}
                    label={item.label}
                    icon={item.icon}
                    cardClass={item.cardClass}
                    index={idx}
                  />
                ))}
              </div>
            </div>
          </div>
          </div>
        </AnimatedContent>
      </section>

      <section id="skills" className="skills">
        <AnimatedContent className="section-reveal" {...sectionRevealProps}>
          <div className="container section-container">
            <header className="section-header">
              <h2 className="section-title">My Skills</h2>
              <p className="section-subtitle">
                Tools and technologies I use to turn ideas into working products.
              </p>
            </header>
            <SkillsSlider />
          </div>
        </AnimatedContent>
      </section>

      <section id="projects" className="projects">
        <AnimatedContent className="section-reveal" {...sectionRevealProps}>
          <div className="container section-container">
            <header className="section-header">
              <h2 className="section-title">My Projects</h2>
              <p className="section-subtitle">
                Selected builds that show my development practice and problem solving.
              </p>
            </header>
            <MotionDiv className="projects-grid" layout>
              <AnimatePresence initial={false}>
                {visibleProjects.map((project, index) => (
                  <MotionDiv
                    key={project.title}
                    layout
                    initial={{ opacity: 0, y: 18, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -16, scale: 0.98 }}
                    transition={{ duration: 0.35, ease: 'easeOut', delay: index * 0.05 }}
                  >
                    <ProjectCardWithTilt
                      imageSrc={project.imageSrc}
                      images={project.images}
                      altText={project.altText}
                      title={project.title}
                      description={project.description}
                      tech={project.tech}
                      liveLink={project.liveLink}
                      githubLink={project.githubLink}
                      liveLabel={project.liveLabel}
                      githubLabel={project.githubLabel}
                      workflow={project.workflow}
                      onViewDetails={() => setActiveProject(project)}
                      isFlipped={Boolean(flippedProjects[project.title])}
                      onFlip={() => toggleProjectFlip(project.title)}
                    />
                  </MotionDiv>
                ))}
              </AnimatePresence>
            </MotionDiv>

            {hasMoreProjects && (
              <div className="projects-toggle-wrap">
                <button
                  type="button"
                  className="btn btn-primary view-all-projects-btn"
                  onClick={toggleProjectVisibility}
                >
                  {showAllProjects ? 'Show Less' : 'View All Projects'}
                </button>
              </div>
            )}

            <AnimatedContent className="projects-cta" distance={80} duration={0.6} delay={0.1} ease="easeInOut">
              <p className="projects-cta-title">
                Focusing on backend systems engineering, developer tools, and production applications.
              </p>
              <p className="projects-cta-sub">
                Visit my GitHub to explore repositories and open-source contributions{' '}
                <a
                  href="https://github.com/Zahid9985?tab=repositories"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="projects-cta-github"
                >
                  GitHub
                </a>
              </p>
              <a
                href="#contact"
                className="projects-cta-contact"
                onClick={(event) => handleNavClick(event, '#contact')}
              >
                Get in touch
              </a>
            </AnimatedContent>
          </div>
        </AnimatedContent>
      </section>

      <section id="gallery" className="gallery">
        <AnimatedContent className="section-reveal" {...sectionRevealProps}>
          <div className="container section-container">
            <header className="section-header">
              <h2 className="section-title">Gallery</h2>
              <p className="section-subtitle">
                Explore snapshots of my work, achievements, and memorable experiences.
              </p>
            </header>
            <MasonryGallery />
          </div>
        </AnimatedContent>
      </section>

      <section id="contact" className="contact">
        <AnimatedContent className="section-reveal" {...sectionRevealProps}>
          <div className="container section-container">
          <header className="section-header">
            <h2 className="section-title">Get In Touch</h2>
            <p className="section-subtitle">
              Have an opportunity, idea, or collaboration in mind? Let's talk.
            </p>
          </header>
          <div className="contact-content">
            <div className="contact-info">
              <h3>Let's work together!</h3>
              <p>I'm always interested in new opportunities and exciting projects. Feel free to reach out!</p>
              <div className="contact-details">
                <div className="contact-item">
                  <i className="fas fa-envelope"></i>
                  <span>mondalz493@gmail.com</span>
                </div>
                <div className="contact-item">
                  <i className="fas fa-phone"></i>
                  <span>+91 8509074960</span>
                </div>
                <div className="contact-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>Kolkata, India</span>
                </div>
              </div>
              <div className="social-links">
                <a href="https://github.com/Zahid9985" className="social-link" aria-label="GitHub"><i className="fab fa-github"></i></a>
                <a href="https://www.linkedin.com/in/zahid-mondal-83a2592a7?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" className="social-link" aria-label="LinkedIn"><i className="fab fa-linkedin"></i></a>
                <a href="https://x.com/mondalz493?t=BW8YhAZjAt6qtHeVe0leBg&s=09" className="social-link" aria-label="X"><i className="fab fa-twitter"></i></a>
                <a href="https://www.instagram.com/zahid_e404?igsh=MWh0a244ZTg5dDc5aQ==" className="social-link" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
              </div>
            </div>
            <form className="contact-form" id="contactForm" onSubmit={handleContactSubmit}>
              <div className="form-control">
                <input type="text" name="name" placeholder=" " required value={contactForm.name} onChange={handleContactInputChange} />
                <label>
                  <span style={{transitionDelay: '0ms'}}>Y</span><span style={{transitionDelay: '50ms'}}>o</span><span style={{transitionDelay: '100ms'}}>u</span><span style={{transitionDelay: '150ms'}}>r</span><span style={{transitionDelay: '200ms'}}> </span><span style={{transitionDelay: '250ms'}}>N</span><span style={{transitionDelay: '300ms'}}>a</span><span style={{transitionDelay: '350ms'}}>m</span><span style={{transitionDelay: '400ms'}}>e</span>
                </label>
              </div>
              <div className="form-control">
                <input type="email" name="email" placeholder=" " required value={contactForm.email} onChange={handleContactInputChange} />
                <label>
                  <span style={{transitionDelay: '0ms'}}>Y</span><span style={{transitionDelay: '50ms'}}>o</span><span style={{transitionDelay: '100ms'}}>u</span><span style={{transitionDelay: '150ms'}}>r</span><span style={{transitionDelay: '200ms'}}> </span><span style={{transitionDelay: '250ms'}}>E</span><span style={{transitionDelay: '300ms'}}>m</span><span style={{transitionDelay: '350ms'}}>a</span><span style={{transitionDelay: '400ms'}}>i</span><span style={{transitionDelay: '450ms'}}>l</span>
                </label>
              </div>
              <div className="form-control">
                <input type="text" name="subject" placeholder=" " required value={contactForm.subject} onChange={handleContactInputChange} />
                <label>
                  <span style={{transitionDelay: '0ms'}}>S</span><span style={{transitionDelay: '50ms'}}>u</span><span style={{transitionDelay: '100ms'}}>b</span><span style={{transitionDelay: '150ms'}}>j</span><span style={{transitionDelay: '200ms'}}>e</span><span style={{transitionDelay: '250ms'}}>c</span><span style={{transitionDelay: '300ms'}}>t</span>
                </label>
              </div>
              <div className="form-control">
                <textarea name="message" placeholder=" " required value={contactForm.message} onChange={handleContactInputChange}></textarea>
                <label>
                  <span style={{transitionDelay: '0ms'}}>Y</span><span style={{transitionDelay: '50ms'}}>o</span><span style={{transitionDelay: '100ms'}}>u</span><span style={{transitionDelay: '150ms'}}>r</span><span style={{transitionDelay: '200ms'}}> </span><span style={{transitionDelay: '250ms'}}>M</span><span style={{transitionDelay: '300ms'}}>e</span><span style={{transitionDelay: '350ms'}}>s</span><span style={{transitionDelay: '400ms'}}>s</span><span style={{transitionDelay: '450ms'}}>a</span><span style={{transitionDelay: '500ms'}}>g</span><span style={{transitionDelay: '550ms'}}>e</span>
                </label>
              </div>
              {contactStatus.message && (
                <p className={`form-status form-status-${contactStatus.type}`} role="status">
                  {contactStatus.message}
                </p>
              )}
              <button type="submit" className="btn btn-primary" disabled={isSending}>
                {isSending ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
          </div>
        </AnimatedContent>
      </section>

      <footer className="footer">
        <div className="container">
          <p>© 2025 Zahid Mondal. All rights reserved.</p>
        </div>
      </footer>

      <AnimatePresence>
        {activeProject && (
          <MotionDiv
            className="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <MotionDiv
              className="project-modal"
              data-lenis-prevent
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="project-modal-close"
                aria-label="Close project details"
                onClick={() => setActiveProject(null)}
              >
                &times;
              </button>

              <div className="project-modal-cover">
                <img src={activeProject.imageSrc} alt={activeProject.altText} />
              </div>

              <div className="project-modal-body">
                <h3 id="project-modal-title">{activeProject.title}</h3>
                <p className="project-modal-desc">{activeProject.description}</p>

                <div className="project-tech">
                  {activeProject.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>

                <div className="project-links project-modal-links">
                  <ProjectAction href={activeProject.liveLink} className="btn btn-small">
                    {activeProject.liveLabel || 'Live Demo'}
                  </ProjectAction>
                  <ProjectAction href={activeProject.githubLink} className="btn btn-small btn-outline">
                    {activeProject.githubLabel || 'GitHub'}
                  </ProjectAction>
                </div>

                {activeProject.workflow?.length > 0 && (
                  <div className="project-workflow">
                    <h4>User Workflow</h4>
                    <ol className="project-workflow-list">
                      {activeProject.workflow.map((item) => (
                        <li key={item.step} className="project-workflow-step">
                          <span className="project-workflow-badge">{item.step}</span>
                          <div>
                            <h5>{item.title}</h5>
                            <p>{item.detail}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            </MotionDiv>
          </MotionDiv>
        )}
      </AnimatePresence>
    </>
  )
}

export default App
