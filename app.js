// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking on a nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInsideNav = navMenu.contains(event.target);
            const isClickOnHamburger = hamburger.contains(event.target);
            
            if (!isClickInsideNav && !isClickOnHamburger && navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    // Enhanced smooth scrolling for all anchor links
    function smoothScrollToTarget(targetId) {
        const target = document.querySelector(targetId);
        if (target) {
            const navbar = document.querySelector('.navbar');
            const navbarHeight = navbar ? navbar.offsetHeight : 80;
            const offsetTop = target.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            return true;
        }
        return false;
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            
            const href = this.getAttribute('href');
            if (href && href.length > 1) {
                smoothScrollToTarget(href);
            }
        });
    });

    // Specific handling for hero buttons
    const viewProjectsBtn = document.querySelector('a[href="#projects"]');
    const contactBtn = document.querySelector('a[href="#contact"]');
    
    if (viewProjectsBtn) {
        viewProjectsBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            smoothScrollToTarget('#projects');
        });
    }
    
    if (contactBtn) {
        contactBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            smoothScrollToTarget('#contact');
        });
    }

    // Active navigation highlighting
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function setActiveNavLink() {
        let current = '';
        const scrollY = window.pageYOffset;
        const windowHeight = window.innerHeight;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 120; // Offset for navbar
            const sectionId = section.getAttribute('id');

            // Check if section is in viewport
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                current = sectionId;
            }
            
            // Special case for the first section when at top
            if (scrollY < 100 && sectionId === 'home') {
                current = 'home';
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            const linkHref = link.getAttribute('href');
            if (linkHref === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    // Optimized scroll handler - REMOVED navbar background changes
    let ticking = false;
    function updateOnScroll() {
        if (!ticking) {
            requestAnimationFrame(() => {
                setActiveNavLink();
                handleNavbarShadow(); // Only handle shadow, not background
                ticking = false;
            });
            ticking = true;
        }
    }

    // Add passive scroll listener for better performance
    window.addEventListener('scroll', updateOnScroll, { passive: true });

    // Navbar shadow on scroll - FIXED: Only change shadow, keep background black
    const navbar = document.querySelector('.navbar');
    
    function handleNavbarShadow() {
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.style.boxShadow = 'var(--shadow-lg)';
            } else {
                navbar.style.boxShadow = 'none';
            }
            // Background color remains constant - no changes here
        }
    }

    // Intersection Observer for smooth element appearance
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for smooth appearance with stagger
    const animateElements = document.querySelectorAll('.skill-category, .experience-item, .project-card, .education-item');
    animateElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.1}s`;
        observer.observe(element);
    });

    // Enhanced hover effects for skill tags
    const skillTags = document.querySelectorAll('.skill-tag');
    skillTags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.2s ease';
            this.style.cursor = 'default';
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Enhanced hover effects for tech tags
    const techTags = document.querySelectorAll('.tech-tag');
    techTags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.2s ease';
            this.style.cursor = 'default';
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Ensure GitHub links open in new tabs
    const githubLinks = document.querySelectorAll('a[href*="github.com"]');
    githubLinks.forEach(link => {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
    });

    // Enhanced copy to clipboard functionality
    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach(item => {
        const link = item.querySelector('a');
        if (link && (link.href.startsWith('mailto:') || link.href.startsWith('tel:'))) {
            // Add cursor pointer for copyable items
            item.style.cursor = 'pointer';
            item.title = 'Click to copy';
            
            item.addEventListener('click', async function(e) {
                // Only trigger copy if clicking on the item itself, not the link
                if (e.target === item || e.target === item.querySelector('i') || e.target === item.querySelector('span')) {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    const text = link.textContent.trim();
                    
                    try {
                        await navigator.clipboard.writeText(text);
                        showCopyFeedback(item);
                    } catch (err) {
                        // Fallback for browsers that don't support clipboard API
                        fallbackCopyTextToClipboard(text);
                        showCopyFeedback(item);
                    }
                }
            });
        }
    });

    function showCopyFeedback(element) {
        const originalHTML = element.innerHTML;
        element.innerHTML = '<i class="fas fa-check"></i> <span>Copied!</span>';
        element.style.backgroundColor = 'var(--color-success)';
        element.style.color = 'white';
        
        setTimeout(() => {
            element.innerHTML = originalHTML;
            element.style.backgroundColor = '';
            element.style.color = '';
        }, 2000);
    }

    function fallbackCopyTextToClipboard(text) {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        textArea.style.top = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        try {
            document.execCommand('copy');
        } catch (err) {
            console.log('Fallback copy failed');
        }
        
        document.body.removeChild(textArea);
    }

    // Initialize on page load
    setActiveNavLink();
    handleNavbarShadow();

    // Enhanced keyboard navigation
    document.addEventListener('keydown', function(e) {
        // Escape key closes mobile menu
        if (e.key === 'Escape' && navMenu && navMenu.classList.contains('active')) {
            if (hamburger) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        }
        
        // Arrow keys for section navigation (optional enhancement)
        if (e.altKey) {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                navigateToNextSection();
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                navigateToPrevSection();
            }
        }
    });

    function navigateToNextSection() {
        const currentSection = getCurrentSection();
        const sectionIds = ['home', 'about', 'skills', 'experience', 'projects', 'education', 'contact'];
        const currentIndex = sectionIds.indexOf(currentSection);
        
        if (currentIndex < sectionIds.length - 1) {
            smoothScrollToTarget(`#${sectionIds[currentIndex + 1]}`);
        }
    }

    function navigateToPrevSection() {
        const currentSection = getCurrentSection();
        const sectionIds = ['home', 'about', 'skills', 'experience', 'projects', 'education', 'contact'];
        const currentIndex = sectionIds.indexOf(currentSection);
        
        if (currentIndex > 0) {
            smoothScrollToTarget(`#${sectionIds[currentIndex - 1]}`);
        }
    }

    function getCurrentSection() {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.pageYOffset;
        
        for (let section of sections) {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                return section.getAttribute('id');
            }
        }
        return 'home'; // Default to home
    }

    // Focus management for accessibility
    navLinks.forEach(link => {
        link.addEventListener('focus', function() {
            if (navMenu && navMenu.classList.contains('active')) {
                this.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        });
    });

    // Performance optimization: debounce resize events
    let resizeTimeout;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            setActiveNavLink();
        }, 250);
    });

    // Add loading state management
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
        // Trigger any load-complete animations here
    });

    // Lazy load optimization for future images
    if ('IntersectionObserver' in window) {
        const lazyImageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    lazyImageObserver.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            lazyImageObserver.observe(img);
        });
    }

    console.log('Portfolio website initialized successfully with fixed navbar colors!');
});

// Global utility functions
window.portfolioUtils = {
    scrollToElement: function(elementId) {
        const element = document.getElementById(elementId.replace('#', ''));
        if (element) {
            const navbar = document.querySelector('.navbar');
            const navbarHeight = navbar ? navbar.offsetHeight : 80;
            const offsetTop = element.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            return true;
        }
        return false;
    },

    toggleMobileMenu: function() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        if (hamburger && navMenu) {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        }
    },

    getCurrentSection: function() {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.pageYOffset;
        
        for (let section of sections) {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                return section.getAttribute('id');
            }
        }
        return 'home';
    }
};