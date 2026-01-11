// Scroll Animation Script
(function() {
    'use strict';
    
    // Wait for DOM to be ready
    function init() {
        const animateElements = document.querySelectorAll('.animate-on-scroll');
        
        if (animateElements.length === 0) {
            console.log('No elements with animate-on-scroll class found');
            return;
        }
        
        // Function to check if element is in viewport
        function isInViewport(element) {
            const rect = element.getBoundingClientRect();
            const windowHeight = window.innerHeight || document.documentElement.clientHeight;
            
            // Trigger when element is 80% visible from top
            return (
                rect.top < windowHeight * 0.8 &&
                rect.bottom > 0
            );
        }
        
        // Function to animate elements with stagger effect
        function animateOnScroll() {
            animateElements.forEach((element, index) => {
                if (isInViewport(element) && !element.classList.contains('animated')) {
                    // Add staggered delay for smoother cascade effect
                    const delay = (index % 3) * 100; // Stagger by 100ms for every 3 elements
                    setTimeout(() => {
                        element.style.transitionDelay = '0s';
                        element.classList.add('animated');
                    }, delay);
                }
            });
        }
        
        // Initial check
        animateOnScroll();
        
        // Listen to scroll events
        let ticking = false;
        window.addEventListener('scroll', function() {
            if (!ticking) {
                window.requestAnimationFrame(function() {
                    animateOnScroll();
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });
        
        // Also check on resize
        window.addEventListener('resize', animateOnScroll, { passive: true });
        
        console.log('Scroll animation initialized with', animateElements.length, 'elements');
    }
    
    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
    // Smooth scroll for anchor links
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
    
    // Scroll button functionality
    const scrollBtn = document.querySelector('.scroll-btn');
    if (scrollBtn) {
        scrollBtn.addEventListener('click', function() {
            window.scrollTo({
                top: window.innerHeight,
                behavior: 'smooth'
            });
        });
    }
})();
