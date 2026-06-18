/* ==========================================================================
   Sai Sakthi R K - Premium Developer Portfolio JS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize functions
    initTheme();
    initMobileNav();
    initTypingEffect();
    initScrollReveal();
    initCardTilt();
    initActiveNavHighlight();
    initContactForm();
    initBackToTop();
});

/* --------------------------------------------------------------------------
   1. Light/Dark Theme Controller
   -------------------------------------------------------------------------- */
function initTheme() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    
    // Check local storage or system preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Set default theme (prefers dark for premium developer sites)
    let currentTheme = savedTheme || 'dark';
    
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    themeToggleBtn.addEventListener('click', () => {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', currentTheme);
        localStorage.setItem('theme', currentTheme);
    });
}

/* --------------------------------------------------------------------------
   2. Mobile Drawer Navigation Menu
   -------------------------------------------------------------------------- */
function initMobileNav() {
    const mobileToggleBtn = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        mobileToggleBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    };

    mobileToggleBtn.addEventListener('click', toggleMenu);

    // Close mobile menu when a navigation link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    });
}

/* --------------------------------------------------------------------------
   3. Custom Typing Effect in Hero
   -------------------------------------------------------------------------- */
function initTypingEffect() {
    const typedTextSpan = document.getElementById('typed-text');
    const textArray = ["Full-Stack Solutions", "AI App Integrations", "Optimized Web Apps", "Robust SQL Databases"];
    const typingSpeed = 100;
    const erasingSpeed = 50;
    const newTextDelay = 2000; // Delay between typing cycles
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < textArray[textArrayIndex].length) {
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingSpeed);
        } else {
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingSpeed);
        } else {
            textArrayIndex++;
            if (textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingSpeed + 500);
        }
    }

    // Start typewriter loop
    if (textArray.length) setTimeout(type, 1000);
}

/* --------------------------------------------------------------------------
   4. Intersection Observer for Scroll Reveals
   -------------------------------------------------------------------------- */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                // If it's a skill category card, trigger child skill bars fill
                if (entry.target.classList.contains('skills-category-card')) {
                    entry.target.classList.add('revealed');
                }
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });
}

/* --------------------------------------------------------------------------
   5. 3D Tilt Effect on Spotlight Cards
   -------------------------------------------------------------------------- */
function initCardTilt() {
    const card = document.getElementById('project-card');
    
    if (!card) return;

    // Detect mobile touch devices to disable tilt effect (gives cleaner UX)
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        
        // Calculate coordinates relative to card center
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        // Tilt bounds (10deg max tilt)
        const tiltX = (y / (rect.height / 2)) * -10;
        const tiltY = (x / (rect.width / 2)) * 10;
        
        // Apply dynamic transformations
        card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-5px)`;
        card.style.boxShadow = `0 20px 40px rgba(99, 102, 241, 0.15), 0 0 25px rgba(99, 102, 241, 0.1)`;
    });

    card.addEventListener('mouseleave', () => {
        // Reset card to original state
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
        card.style.boxShadow = '';
    });
}

/* --------------------------------------------------------------------------
   6. Active Nav Link Highlighter on Scroll
   -------------------------------------------------------------------------- */
function initActiveNavHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const highlightObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '-20% 0px -60% 0px'
    });

    sections.forEach(section => {
        highlightObserver.observe(section);
    });
}

/* --------------------------------------------------------------------------
   7. Contact Form Simulation & Response Validation
   -------------------------------------------------------------------------- */
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    const formSuccessMessage = document.getElementById('form-success');
    
    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = contactForm.querySelector('.form-submit-btn');
        const originalBtnHTML = submitBtn.innerHTML;
        
        // Visual sending state loading indicator
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            <span>Sending...</span>
            <svg class="btn-icon spinner" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="12" y1="2" x2="12" y2="6"></line>
                <line x1="12" y1="18" x2="12" y2="22"></line>
                <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line>
                <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line>
                <line x1="2" y1="12" x2="6" y2="12"></line>
                <line x1="18" y1="12" x2="22" y2="12"></line>
                <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line>
                <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line>
            </svg>
        `;

        // Inject simple inline loader styling
        const spinner = submitBtn.querySelector('.spinner');
        if (spinner) {
            spinner.style.animation = 'spin 1s linear infinite';
        }
        
        // Simulate API network latency (1.5 seconds)
        setTimeout(() => {
            // Show custom success screen overlay
            formSuccessMessage.style.display = 'flex';
            
            // Reset button and clear form inputs
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHTML;
            contactForm.reset();
            
            // Fade out success message after 5 seconds
            setTimeout(() => {
                formSuccessMessage.style.opacity = '0';
                formSuccessMessage.style.transition = 'opacity 0.5s ease';
                setTimeout(() => {
                    formSuccessMessage.style.display = 'none';
                    formSuccessMessage.style.opacity = '1';
                }, 500);
            }, 5000);
            
        }, 1500);
    });
}

// Inject standard keyframe animation for JS loader spinner
const loaderStyle = document.createElement('style');
loaderStyle.innerHTML = `
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;
document.head.appendChild(loaderStyle);

/* --------------------------------------------------------------------------
   8. Back To Top Button logic
   -------------------------------------------------------------------------- */
function initBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top');
    
    if (!backToTopBtn) return;

    window.addEventListener('scroll', () => {
        // Toggle visibility when scrolled down more than 400px
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}
