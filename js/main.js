// ===================================
// Nick Turner Portfolio - Main JavaScript
// ===================================

// ===================================
// Carousel Functionality
// ===================================
let currentSlide = 0;
const totalSlides = 3;

function initCarousel() {
    const prevBtn = document.getElementById('prevSection');
    const nextBtn = document.getElementById('nextSection');
    const indicators = document.querySelectorAll('.indicator');

    if (!prevBtn || !nextBtn) return; // Only run on pages with carousel

    // Arrow navigation
    prevBtn.addEventListener('click', () => navigateCarousel(-1));
    nextBtn.addEventListener('click', () => navigateCarousel(1));

    // Indicator navigation
    indicators.forEach(indicator => {
        indicator.addEventListener('click', () => {
            const slideIndex = parseInt(indicator.getAttribute('data-slide'));
            goToSlide(slideIndex);
        });
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            navigateCarousel(-1);
        } else if (e.key === 'ArrowRight') {
            navigateCarousel(1);
        }
    });

    // Touch swipe navigation
    let touchStartX = 0;
    const carousel = document.querySelector('.carousel-wrapper');
    
    if (carousel) {
        carousel.addEventListener('touchstart', (e) => {
            touchStartX = e.touches[0].clientX;
        });

        carousel.addEventListener('touchend', (e) => {
            const touchEndX = e.changedTouches[0].clientX;
            const diff = touchStartX - touchEndX;
            
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    navigateCarousel(1);
                } else {
                    navigateCarousel(-1);
                }
            }
        });
    }

    updateNavButtons();
}

let isAnimating = false;

function navigateCarousel(direction) {
    if (isAnimating) return;
    
    const container = document.getElementById('carouselContainer');
    const indicators = document.querySelectorAll('.indicator');
    if (!container) return;

    isAnimating = true;
    let newSlide = currentSlide + direction;
    let needsLoop = false;
    let loopTarget = 0;
    
    // Check if we need to loop
    if (newSlide >= totalSlides) {
        needsLoop = true;
        loopTarget = 0;
        newSlide = totalSlides; // Animate one slide past the end
    } else if (newSlide < 0) {
        needsLoop = true;
        loopTarget = totalSlides - 1;
        newSlide = -1; // Animate one slide before the beginning
    }

    // Update indicator
    indicators[currentSlide].classList.remove('active');
    indicators[loopTarget >= 0 && needsLoop ? loopTarget : newSlide].classList.add('active');

    // Animate to the new position
    container.style.transition = 'transform 0.8s cubic-bezier(0.645, 0.045, 0.355, 1)';
    container.style.transform = `translateX(${newSlide * -100}%)`;

    setTimeout(() => {
        if (needsLoop) {
            // Instantly jump to the loop target without animation
            container.style.transition = 'none';
            container.style.transform = `translateX(${loopTarget * -100}%)`;
            currentSlide = loopTarget;
            
            // Re-enable transitions
            setTimeout(() => {
                container.style.transition = 'transform 0.8s cubic-bezier(0.645, 0.045, 0.355, 1)';
                isAnimating = false;
            }, 50);
        } else {
            currentSlide = newSlide;
            isAnimating = false;
        }
    }, 800);
}

function goToSlide(slideIndex) {
    if (isAnimating) return;
    
    const container = document.getElementById('carouselContainer');
    const indicators = document.querySelectorAll('.indicator');

    if (!container) return;

    // Remove active class from current indicator
    indicators[currentSlide].classList.remove('active');

    // Update current slide
    currentSlide = slideIndex;

    // Transform container to show current slide
    const offset = currentSlide * -100;
    container.style.transform = `translateX(${offset}%)`;

    // Add active class to new indicator
    indicators[currentSlide].classList.add('active');

    updateNavButtons();
}

function updateNavButtons() {
    // No buttons are disabled in infinite loop mode
    // Both arrows are always active
}

// Sidebar Toggle Functionality
function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const sidebarToggle = document.querySelector('.sidebar-toggle');

    if (!sidebar || !sidebarToggle) return;

    if (sidebar.classList.contains('active')) {
        sidebar.classList.remove('active');
        sidebarToggle.innerHTML = '<i class="fas fa-bars"></i>';
    } else {
        sidebar.classList.add('active');
        sidebarToggle.innerHTML = '<i class="fas fa-times"></i>';
    }
}

// Smooth Scrolling for Internal Links
function initSmoothScroll() {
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
}

// Intersection Observer for Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements with animation classes
    document.querySelectorAll('.project, .webpage, .experience-item, .skill-card').forEach(el => {
        el.classList.add('fade-up');
        observer.observe(el);
    });
}

// Lazy Loading Images
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Project Filtering Functionality
function initProjectFiltering() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projects = document.querySelectorAll('.project, .webpage');

    if (filterButtons.length === 0) return;

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;

            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // Filter projects
            projects.forEach(project => {
                if (filter === 'all' || project.dataset.category === filter) {
                    project.style.display = 'block';
                    setTimeout(() => project.classList.add('visible'), 10);
                } else {
                    project.classList.remove('visible');
                    setTimeout(() => project.style.display = 'none', 300);
                }
            });
        });
    });
}

// Add hover effects to project cards
function initCardHoverEffects() {
    const cards = document.querySelectorAll('.project, .webpage, .experience-item');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Back to Top Button
function initBackToTop() {
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '↑';
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.setAttribute('aria-label', 'Back to top');
    document.body.appendChild(backToTopBtn);

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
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

// Active Navigation Link Highlighting
function highlightActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav a, .header-links a');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href').split('/').pop();
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });
}

// Loading Animation
function showLoadingComplete() {
    document.body.classList.add('loaded');
}

// Initialize all functions when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Carousel functionality (only on main page)
    initCarousel();

    // Core functionality
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', toggleSidebar);
    }

    // Enhanced features
    initSmoothScroll();
    initScrollAnimations();
    initLazyLoading();
    initProjectFiltering();
    initCardHoverEffects();
    initBackToTop();
    highlightActiveNav();

    // Show page as loaded
    setTimeout(showLoadingComplete, 100);
});

// Page Transition Effect
window.addEventListener('beforeunload', () => {
    document.body.classList.add('page-transition');
});
