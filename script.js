// DOM Elements
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mobileMenu = document.querySelector('.mobile-menu');
const navLinks = document.querySelectorAll('.nav-link');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
const sections = ['home', 'about', 'skills', 'education', 'projects', 'contact'];

// Mobile Menu Toggle
function toggleMobileMenu() {
    const isOpen = mobileMenu.classList.contains('active');
    
    if (isOpen) {
        mobileMenu.classList.remove('active');
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    } else {
        mobileMenu.classList.add('active');
        mobileMenuBtn.innerHTML = '<i class="fas fa-times"></i>';
    }
}

// Scroll to Section
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
    
    // Close mobile menu if open
    if (mobileMenu.classList.contains('active')) {
        toggleMobileMenu();
    }
}

// Update Active Navigation Link
function updateActiveNavLink(activeSection) {
    // Update desktop nav links
    navLinks.forEach(link => {
        const section = link.getAttribute('data-section');
        link.classList.toggle('active', section === activeSection);
    });
    
    // Update mobile nav links
    mobileNavLinks.forEach(link => {
        const section = link.getAttribute('data-section');
        link.classList.toggle('active', section === activeSection);
    });
}

// Handle Scroll for Active Section Detection
function handleScroll() {
    const scrollPosition = window.scrollY + 120; // adjusted offset
    
    for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
            const offsetTop = element.offsetTop;
            const offsetBottom = offsetTop + element.offsetHeight;
            
            if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
                updateActiveNavLink(sectionId);
                return; // stop once matched
            }
        }
    }
}

// Contact Form Submission
function handleContactForm(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const firstName = formData.get('firstName') || document.getElementById('firstName').value;
    const lastName = formData.get('lastName') || document.getElementById('lastName').value;
    const email = formData.get('email') || document.getElementById('email').value;
    const subject = formData.get('subject') || document.getElementById('subject').value;
    const message = formData.get('message') || document.getElementById('message').value;
    
    if (!firstName || !lastName || !email || !subject || !message) {
        alert('Please fill in all fields.');
        return;
    }
    
    if (!isValidEmail(email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    alert(`Thank you, ${firstName}! Your message has been sent. I'll get back to you soon.`);
    event.target.reset();
}

// Email Validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Animate Progress Bars on Scroll
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    
    progressBars.forEach(bar => {
        const rect = bar.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isVisible && !bar.classList.contains('animated')) {
            bar.classList.add('animated');
            const width = bar.style.width;
            bar.style.width = '0%';
            
            setTimeout(() => {
                bar.style.width = width;
            }, 100);
        }
    });
}

// Smooth Scroll for Anchor Links
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
}

// Initialize Intersection Observer for Animations
function initIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.card, .cert-card, .project-card').forEach(el => {
        observer.observe(el);
    });
}

// Add CSS for fade-in animation
function addFadeInStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .fade-in {
            animation: fadeInUp 0.6s ease-out forwards;
        }
        
        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
        }
        
        .card, .cert-card, .project-card {
            opacity: 0;
            transform: translateY(30px);
        }
        
        .progress-fill {
            transition: width 1s ease-out;
        }
    `;
    document.head.appendChild(style);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    
    // Navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            scrollToSection(section);
        });
    });
    
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            scrollToSection(section);
        });
    });
    
    // Contact form
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    // Scroll events
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            handleScroll();
            animateProgressBars();
        }, 10);
    });
    
    // Smooth scrolling
    setupSmoothScroll();
    
    // Animations
    addFadeInStyles();
    initIntersectionObserver();
    
    // Initial state
    updateActiveNavLink('home');
    setTimeout(animateProgressBars, 500);
});

// Resume Download (mock functionality)
function downloadResume() {
    alert('Resume download would start here. Please add your actual resume file.');
}

// Attach resume download functionality
document.addEventListener('DOMContentLoaded', function() {
    const allButtons = document.querySelectorAll('button');
    allButtons.forEach(button => {
        if (button.textContent.includes('Resume') || button.textContent.includes('Download')) {
            button.addEventListener('click', downloadResume);
        }
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', function(e) {
    const isClickInsideNav = e.target.closest('.navbar');
    const isMobileMenuOpen = mobileMenu.classList.contains('active');
    if (!isClickInsideNav && isMobileMenuOpen) {
        toggleMobileMenu();
    }
});

// Handle window resize
window.addEventListener('resize', function() {
    if (window.innerWidth >= 768 && mobileMenu.classList.contains('active')) {
        toggleMobileMenu();
    }
});

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
        toggleMobileMenu();
    }
});

// Performance optimization: Preload images
function preloadImages() {
    const images = [
        'https://images.unsplash.com/photo-1576558656222-ba66febe3dec',
        'https://images.unsplash.com/photo-1719400471588-575b23e27bd7',
        'https://images.unsplash.com/photo-1554306274-f23873d9a26c'
    ];
    
    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}
document.addEventListener('DOMContentLoaded', preloadImages);
