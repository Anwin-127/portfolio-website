// ===== CLEAN PORTFOLIO JAVASCRIPT =====

// Mobile Detection
const isMobile = () => {
    return window.innerWidth <= 768 || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
};

// IMMEDIATE VISIBILITY FIX - Ensure all sections are visible
(function() {
    const sections = ['#home', '#about', '#experience', '#projects', '#education', '#contact'];
    sections.forEach(sectionId => {
        const section = document.querySelector(sectionId);
        if (section) {
            section.style.cssText = 'opacity: 1 !important; visibility: visible !important; display: block !important;';
        }
    });
})();

// Custom Cursor (Desktop Only)
if (!isMobile()) {
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    
    if (cursor && cursorFollower) {
        let mouseX = 0, mouseY = 0, cursorX = 0, cursorY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animateCursor() {
            const speed = 0.15;
            cursorX += (mouseX - cursorX) * speed;
            cursorY += (mouseY - cursorY) * speed;
            
            cursor.style.left = mouseX + 'px';
            cursor.style.top = mouseY + 'px';
            cursorFollower.style.left = cursorX + 'px';
            cursorFollower.style.top = cursorY + 'px';
            
            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        // Cursor hover effects
        const hoverElements = document.querySelectorAll('a, button, .project-card, .skill-tag');
        hoverElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                cursor.style.transform = 'scale(1.5)';
                cursorFollower.style.transform = 'scale(0.5)';
            });
            element.addEventListener('mouseleave', () => {
                cursor.style.transform = 'scale(1)';
                cursorFollower.style.transform = 'scale(1)';
            });
        });
    }
} else {
    // Hide cursor on mobile
    const cursorElements = document.querySelectorAll('.cursor, .cursor-follower');
    cursorElements.forEach(el => {
        if (el) el.style.display = 'none';
    });
}

// Navigation and Core Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
            document.body.classList.toggle('nav-open');
            
            // Animate hamburger bars
            const bars = navToggle.querySelectorAll('.bar');
            bars.forEach((bar, index) => {
                if (navMenu.classList.contains('active')) {
                    if (index === 0) bar.style.transform = 'rotate(45deg) translate(5px, 5px)';
                    if (index === 1) bar.style.opacity = '0';
                    if (index === 2) bar.style.transform = 'rotate(-45deg) translate(7px, -6px)';
                } else {
                    bar.style.transform = 'none';
                    bar.style.opacity = '1';
                }
            });
        });

        // Close menu when clicking on links
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                document.body.classList.remove('nav-open');
                
                const bars = navToggle.querySelectorAll('.bar');
                bars.forEach(bar => {
                    bar.style.transform = 'none';
                    bar.style.opacity = '1';
                });
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                document.body.classList.remove('nav-open');
                
                const bars = navToggle.querySelectorAll('.bar');
                bars.forEach(bar => {
                    bar.style.transform = 'none';
                    bar.style.opacity = '1';
                });
            }
        });
    }

    // Smooth Scrolling
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                const offset = isMobile() ? 80 : 100;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Ensure all content is visible
    const allElements = document.querySelectorAll('section, .container, .project-card, .contact-info, .contact-form, .education-item, .cert-item, .about-text, .skills-grid, .timeline-item');
    allElements.forEach(element => {
        if (element) {
            element.style.opacity = '1';
            element.style.visibility = 'visible';
            element.style.transform = 'translateX(0) translateY(0)';
        }
    });

    // Responsive font sizing
    function adjustFontSizes() {
        const vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
        const heroTitle = document.querySelector('.hero-title');
        const sectionTitles = document.querySelectorAll('.section-title');
        
        if (vw <= 480) {
            if (heroTitle) heroTitle.style.fontSize = 'clamp(1.8rem, 8vw, 2.2rem)';
            sectionTitles.forEach(title => {
                title.style.fontSize = 'clamp(1.5rem, 6vw, 2rem)';
            });
        } else if (vw <= 768) {
            if (heroTitle) heroTitle.style.fontSize = 'clamp(2.2rem, 8vw, 2.8rem)';
            sectionTitles.forEach(title => {
                title.style.fontSize = 'clamp(1.8rem, 6vw, 2.4rem)';
            });
        }
    }

    adjustFontSizes();

    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            const mailtoLink = `mailto:anwins22@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
            
            window.location.href = mailtoLink;
            showNotification('Thank you! Your email client should open with the message ready to send.', 'success');
            contactForm.reset();
        });
    }
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    // Active navigation link highlighting
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Touch-friendly interactions
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
    
    const touchElements = document.querySelectorAll('.btn, .project-card, .skill-tag, .nav-link');
    touchElements.forEach(element => {
        element.addEventListener('touchstart', function() {
            this.classList.add('touch-active');
        });
        element.addEventListener('touchend', function() {
            setTimeout(() => {
                this.classList.remove('touch-active');
            }, 150);
        });
    });
}

// Notification system
function showNotification(message, type = 'info') {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#ffffff' : '#ffffff'};
        color: #000000;
        padding: 1.5rem 2rem;
        border: 1px solid #333333;
        z-index: 1001;
        transform: translateX(100%);
        transition: transform 0.4s ease;
        max-width: 350px;
        word-wrap: break-word;
        font-weight: 300;
        letter-spacing: 1px;
        backdrop-filter: blur(10px);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 400);
    }, 5000);
}

// Handle window resize and orientation changes
let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        const heroTitle = document.querySelector('.hero-title');
        const sectionTitles = document.querySelectorAll('.section-title');
        const vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
        
        if (vw <= 480) {
            if (heroTitle) heroTitle.style.fontSize = 'clamp(1.8rem, 8vw, 2.2rem)';
            sectionTitles.forEach(title => {
                title.style.fontSize = 'clamp(1.5rem, 6vw, 2rem)';
            });
        } else if (vw <= 768) {
            if (heroTitle) heroTitle.style.fontSize = 'clamp(2.2rem, 8vw, 2.8rem)';
            sectionTitles.forEach(title => {
                title.style.fontSize = 'clamp(1.8rem, 6vw, 2.4rem)';
            });
        }
    }, 250);
});

window.addEventListener('orientationchange', function() {
    setTimeout(() => {
        const navMenu = document.querySelector('.nav-menu');
        const navToggle = document.querySelector('.nav-toggle');
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    }, 100);
});

// Prevent zoom on double tap for iOS
let lastTouchEnd = 0;
document.addEventListener('touchend', function(event) {
    const now = (new Date()).getTime();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// Form improvements for mobile
document.addEventListener('DOMContentLoaded', function() {
    const formInputs = document.querySelectorAll('input, textarea');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            if (isMobile()) {
                const viewport = document.querySelector('meta[name=viewport]');
                if (viewport) {
                    viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=0');
                }
            }
        });
        
        input.addEventListener('blur', function() {
            if (isMobile()) {
                const viewport = document.querySelector('meta[name=viewport]');
                if (viewport) {
                    viewport.setAttribute('content', 'width=device-width, initial-scale=1.0');
                }
            }
        });
    });
});

// Parallax effect for hero section (desktop only)
if (!isMobile()) {
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const heroContent = document.querySelector('.hero-container');
        
        if (heroContent) {
            heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
}