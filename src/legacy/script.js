// Smooth Scroll with GSAP ScrollSmoother (safe fallback)
let smoother = null;

if (typeof gsap !== 'undefined' && typeof ScrollSmoother !== 'undefined') {
    try {
        gsap.registerPlugin(ScrollSmoother);
        smoother = ScrollSmoother.create({
            smooth: 1,
            effects: true
        });
    } catch (e) {
        console.warn('ScrollSmoother initialization failed, using standard scroll');
    }
}

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Scroll Spy - Active Section Highlighting
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    // Use smoother if available, otherwise use standard window.scrollY
    const scrollPos = smoother ? smoother.scrollTop() : (window.scrollY || document.documentElement.scrollTop);
    let current = '';

    sections.forEach(section => {
        const top = section.offsetTop - 120;
        const height = section.offsetHeight;

        if (scrollPos >= top && scrollPos < top + height) {
            current = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Update active link on scroll
window.addEventListener('scroll', updateActiveNavLink);

// Update active link on page load
document.addEventListener('DOMContentLoaded', updateActiveNavLink);

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.section-title, .about-content, .skill-category, .project-card, .contact-info, .contact-form');
    
    animateElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
});

// Skills animation on scroll
const skillBars = document.querySelectorAll('.skill-progress');
const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.width = entry.target.style.width;
        }
    });
}, { threshold: 0.5 });

skillBars.forEach(bar => {
    skillsObserver.observe(bar);
});

// Contact form handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const name = this.querySelector('input[name="name"]').value;
        const email = this.querySelector('input[name="email"]').value;
        const subject = this.querySelector('input[name="subject"]').value;
        const message = this.querySelector('textarea[name="message"]').value;
        
        // Basic validation
        if (!name || !email || !subject || !message) {
            alert('Please fill in all fields');
            return;
        }
        
        if (!isValidEmail(email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        // Show loading state
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        // Open Gmail compose in a new tab (if logged in)
        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent('mondalz493@gmail.com')}&su=${encodeURIComponent('Portfolio Contact: ' + subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`)}`;
        const win = window.open(gmailUrl, '_blank');
        if (!win) {
            // Fallback to mailto if popup blocked
            const mailtoLink = `mailto:mondalz493@gmail.com?subject=${encodeURIComponent('Portfolio Contact: ' + subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`)}`;
            window.location.href = mailtoLink;
        }
        
        // Show success message
        setTimeout(() => {
            alert('Thank you for your message! Your email client should open automatically. If it doesn\'t, please email me directly at mondalz493@gmail.com');
            contactForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1000);
    });
}

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Typing animation for hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Initialize typing animation when page loads
document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        typeWriter(heroTitle, originalText, 50);
    }
});

// Parallax effect for hero section background with 3D blobs
let animationFrame = null;
let startTime = Date.now();

function updateParallax() {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');
    const hero = document.querySelector('.hero');
    const blobs = document.querySelectorAll('.blob');
    
    if (heroBackground && hero) {
        // Only apply parallax when hero section is visible
        const heroTop = hero.offsetTop;
        const heroHeight = hero.offsetHeight;
        
        if (scrolled < heroTop + heroHeight) {
            // Move background container slower than scroll speed
            const parallaxSpeed = 0.3;
            const yPos = -(scrolled * parallaxSpeed);
            heroBackground.style.transform = `translateY(${yPos}px)`;
            
            // Get time for continuous animation
            const time = (Date.now() - startTime) * 0.0005;
            
            // Move each blob at different speeds for 3D depth effect
            blobs.forEach((blob, index) => {
                // Different speeds for each blob (0.15 to 0.5) to create depth
                const blobSpeed = 0.15 + (index * 0.06);
                const blobYPos = -(scrolled * blobSpeed);
                
                // Animated horizontal movement with sine wave for smooth continuous motion
                const blobXPos = Math.sin(time + index) * 25 + Math.cos(time * 0.7 + index) * 20;
                
                // Additional scroll-based horizontal movement
                const scrollXOffset = Math.sin(scrolled * 0.0008 + index) * 10;
                
                // Scale effect based on scroll
                const scale = 1 + (scrolled * 0.00005);
                
                // Apply 3D transform with perspective and rotation
                blob.style.transform = `translate3d(${blobXPos + scrollXOffset}px, ${blobYPos}px, 0) scale(${scale}) rotate(${time * 5 + index * 10}deg)`;
                blob.style.opacity = Math.min(0.7, 0.5 + (scrolled * 0.0001));
            });
        }
    }
    
    animationFrame = null;
}

window.addEventListener('scroll', () => {
    if (!animationFrame) {
        animationFrame = requestAnimationFrame(updateParallax);
    }
});

// Continuous animation for smooth blob movement
setInterval(() => {
    const hero = document.querySelector('.hero');
    if (hero && window.pageYOffset < hero.offsetHeight) {
        if (!animationFrame) {
            animationFrame = requestAnimationFrame(updateParallax);
        }
    }
}, 16); // ~60fps

// Initial call
updateParallax();

// Active navigation link highlighting
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});


// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Counter animation for stats
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }
    updateCounter();
}

// Trigger counter animation when stats section is visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const stats = entry.target.querySelectorAll('.stat h3');
            stats.forEach(stat => {
                const target = parseInt(stat.textContent);
                animateCounter(stat, target);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.about-stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// ============================================
// Photo Gallery - Infinite Loop + Full Controls
// ============================================
class PhotoGallery {
    constructor() {
        // DOM elements
        this.slides = document.querySelectorAll('.gallery-slide');
        this.dots = document.querySelectorAll('.dot');
        this.prevBtn = document.querySelector('.prev-btn');
        this.nextBtn = document.querySelector('.next-btn');
        this.playBtn = document.querySelector('.play-btn');
        this.stopBtn = document.querySelector('.stop-btn');
        this.gallerySlider = document.querySelector('.gallery-slider');

        // Guard: don't init if no slides
        if (!this.slides || this.slides.length === 0) {
            console.warn('Gallery: No slides found');
            return;
        }

        // State
        this.currentIndex = 0;
        this.isPlaying = false;
        this.autoPlayInterval = null;
        this.autoPlayDuration = 3000; // 3 seconds

        // Touch
        this.touchStartX = 0;
        this.touchEndX = 0;
        this.SWIPE_THRESHOLD = 50;

        this.init();
    }

    init() {
        // Set first slide active
        this.setActiveSlide(0);

        // Bind all listeners
        this.attachEventListeners();

        // Start auto-play
        this.startAutoPlay();
    }

    attachEventListeners() {
        // Navigation buttons
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.goToPrevious());
        }
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.goToNext());
        }

        // Dots
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => this.goToSlide(index));
        });

        // Play/Stop buttons
        if (this.playBtn) {
            this.playBtn.addEventListener('click', () => this.togglePlayPause());
        }
        if (this.stopBtn) {
            this.stopBtn.addEventListener('click', () => this.stopAutoPlay());
        }

        // Keyboard
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') this.goToPrevious();
            if (e.key === 'ArrowRight') this.goToNext();
            if (e.key === ' ') {
                e.preventDefault();
                this.togglePlayPause();
            }
        });

        // Touch/swipe
        if (this.gallerySlider) {
            this.gallerySlider.addEventListener('touchstart', (e) => {
                this.touchStartX = e.touches[0].clientX;
            });

            this.gallerySlider.addEventListener('touchend', (e) => {
                this.touchEndX = e.changedTouches[0].clientX;
                this.handleSwipe();
            });
        }
    }

    // ============================================
    // NAVIGATION - Infinite Loop
    // ============================================
    goToNext() {
        this.currentIndex = (this.currentIndex + 1) % this.slides.length;
        this.setActiveSlide(this.currentIndex);
        this.resetAutoPlayTimer();
    }

    goToPrevious() {
        this.currentIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
        this.setActiveSlide(this.currentIndex);
        this.resetAutoPlayTimer();
    }

    goToSlide(index) {
        if (index < 0 || index >= this.slides.length) return;
        this.currentIndex = index;
        this.setActiveSlide(this.currentIndex);
        this.resetAutoPlayTimer();
    }

    handleSwipe() {
        const delta = this.touchStartX - this.touchEndX;
        if (Math.abs(delta) > this.SWIPE_THRESHOLD) {
            if (delta > 0) {
                this.goToNext();
            } else {
                this.goToPrevious();
            }
        }
    }

    // ============================================
    // SLIDE STATE - Single Source of Truth
    // ============================================
    setActiveSlide(index) {
        // Remove all active classes
        this.slides.forEach((slide) => slide.classList.remove('active'));
        this.dots.forEach((dot) => dot.classList.remove('active'));

        // Add active to target
        if (this.slides[index]) {
            this.slides[index].classList.add('active');
        }
        if (this.dots[index]) {
            this.dots[index].classList.add('active');
        }

        this.currentIndex = index;
    }

    // ============================================
    // AUTO-PLAY CONTROL
    // ============================================
    startAutoPlay() {
        // Clear any existing interval
        this.stopAutoPlayInterval();

        // Set new interval
        this.autoPlayInterval = setInterval(() => {
            this.currentIndex = (this.currentIndex + 1) % this.slides.length;
            this.setActiveSlide(this.currentIndex);
        }, this.autoPlayDuration);

        this.isPlaying = true;
        this.updatePlayButton();
    }

    stopAutoPlay() {
        this.stopAutoPlayInterval();
        this.isPlaying = false;
        this.updatePlayButton();
    }

    stopAutoPlayInterval() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }

    togglePlayPause() {
        if (this.isPlaying) {
            this.stopAutoPlay();
        } else {
            this.startAutoPlay();
        }
    }

    resetAutoPlayTimer() {
        // If autoplay was running, restart the interval so manual navigation
        // resets the timer without pausing playback.
        if (this.isPlaying) {
            this.stopAutoPlayInterval();
            this.startAutoPlay();
        }
    }

    // ============================================
    // UI STATE
    // ============================================
    updatePlayButton() {
        if (!this.playBtn) return;

        if (this.isPlaying) {
            this.playBtn.classList.add('active');
            const icon = this.playBtn.querySelector('i');
            if (icon) {
                icon.className = 'fas fa-pause';
            }
        } else {
            this.playBtn.classList.remove('active');
            const icon = this.playBtn.querySelector('i');
            if (icon) {
                icon.className = 'fas fa-play';
            }
        }
    }
}

// ============================================
// INITIALIZE GALLERY
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    new PhotoGallery();
});

// Add CSS for active navigation link
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: #2563eb !important;
    }
    .nav-link.active::after {
        width: 100% !important;
    }
    body.loaded {
        opacity: 1;
    }
    body {
        opacity: 0;
        transition: opacity 0.5s ease;
    }
`;
document.head.appendChild(style);

// Global background parallax effect (two layers, smooth, eased)
let globalRaf = null;
let globalTargetY1 = 0, globalCurrentY1 = 0; // top layer
let globalTargetY2 = 0, globalCurrentY2 = 0; // mid layer
let globalTargetY3 = 0, globalCurrentY3 = 0; // bottom safety layer
const globalEase = 0.08; // smaller = smoother
const speed1 = 0.25; // closer layer
const speed2 = 0.10; // mid layer
const speed3 = 0.05; // farthest layer

function updateGlobalBackground() {
    const bg1 = document.querySelector('.global-background');
    const bg2 = document.querySelector('.global-background-2');
    const bg3 = document.querySelector('.global-background-bottom');
    if (!bg1 && !bg2 && !bg3) return;

    // Ease current positions toward targets
    globalCurrentY1 += (globalTargetY1 - globalCurrentY1) * globalEase;
    globalCurrentY2 += (globalTargetY2 - globalCurrentY2) * globalEase;
    globalCurrentY3 += (globalTargetY3 - globalCurrentY3) * globalEase;

    // Apply transforms
    if (bg1) bg1.style.transform = `translateY(${globalCurrentY1}px) scale(1.05)`;
    if (bg2) bg2.style.transform = `translateY(${globalCurrentY2}px) scale(1.03)`;
    if (bg3) bg3.style.transform = `translateY(${globalCurrentY3}px) scale(1.06)`;

    globalRaf = requestAnimationFrame(updateGlobalBackground);
}

function onScrollGlobalParallax() {
    const scrolled = window.pageYOffset || document.documentElement.scrollTop;
    globalTargetY1 = -(scrolled * speed1);
    globalTargetY2 = -(scrolled * speed2);
    globalTargetY3 = -(scrolled * speed3);
    if (!globalRaf) {
        globalRaf = requestAnimationFrame(updateGlobalBackground);
    }
}

window.addEventListener('scroll', onScrollGlobalParallax, { passive: true });
// Kick things off
onScrollGlobalParallax();
// Photo gallery is handled by the `PhotoGallery` class above.
// Removed older duplicate controller to avoid selector conflicts and multiple timers.
