// Scroll Animations - Intersection Observer Based
(function() {
  'use strict';

  // Configuration
  const config = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  let observer;

  function initAnimations() {
    // Check for Intersection Observer support
    if (!('IntersectionObserver' in window)) {
      // Fallback: show all elements immediately
      document.querySelectorAll('[data-animate]').forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }

    // Create observer
    observer = new IntersectionObserver(handleIntersection, config);

    // Observe all elements with data-animate attribute
    const animatedElements = document.querySelectorAll('[data-animate]');
    animatedElements.forEach(el => {
      el.style.opacity = '0';
      observer.observe(el);
    });
  }

  function handleIntersection(entries) {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;

        setTimeout(() => {
          entry.target.classList.add('animate-in');
          entry.target.style.opacity = '1';
        }, delay);

        // Unobserve after animation
        observer.unobserve(entry.target);
      }
    });
  }

  // Add CSS for animations dynamically
  function injectAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
      [data-animate] {
        transition: opacity 0.6s ease-out, transform 0.6s ease-out;
      }

      [data-animate="fade"] {
        opacity: 0;
      }

      [data-animate="fade"].animate-in {
        opacity: 1;
      }

      [data-animate="slide-up"] {
        opacity: 0;
        transform: translateY(30px);
      }

      [data-animate="slide-up"].animate-in {
        opacity: 1;
        transform: translateY(0);
      }

      [data-animate="slide-left"] {
        opacity: 0;
        transform: translateX(30px);
      }

      [data-animate="slide-left"].animate-in {
        opacity: 1;
        transform: translateX(0);
      }

      [data-animate="slide-right"] {
        opacity: 0;
        transform: translateX(-30px);
      }

      [data-animate="slide-right"].animate-in {
        opacity: 1;
        transform: translateX(0);
      }

      [data-animate="scale"] {
        opacity: 0;
        transform: scale(0.9);
      }

      [data-animate="scale"].animate-in {
        opacity: 1;
        transform: scale(1);
      }

      @media (prefers-reduced-motion: reduce) {
        [data-animate] {
          transition: none !important;
          opacity: 1 !important;
          transform: none !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  // Parallax effect for hero sections (optional, lightweight)
  function initParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    if (parallaxElements.length === 0) return;

    let ticking = false;

    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          parallaxElements.forEach(el => {
            const speed = el.dataset.parallax || 0.5;
            const yPos = -(window.pageYOffset * speed);
            el.style.transform = `translateY(${yPos}px)`;
          });
          ticking = false;
        });
        ticking = true;
      }
    });
  }

  // Lazy load images
  function initLazyLoad() {
    if ('loading' in HTMLImageElement.prototype) {
      // Browser supports native lazy loading
      const images = document.querySelectorAll('img[loading="lazy"]');
      images.forEach(img => {
        if (img.dataset.src) {
          img.src = img.dataset.src;
        }
      });
    } else {
      // Fallback to Intersection Observer
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.removeAttribute('data-src');
            }
            imageObserver.unobserve(img);
          }
        });
      });

      document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
      });
    }
  }

  // Counter animation for numbers
  function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        element.textContent = target.toLocaleString();
        clearInterval(timer);
      } else {
        element.textContent = Math.floor(current).toLocaleString();
      }
    }, 16);
  }

  function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (counters.length === 0) return;

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = parseInt(entry.target.dataset.counter);
          animateCounter(entry.target, target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));
  }

  // Initialize all animations
  function init() {
    injectAnimationStyles();
    initAnimations();
    initParallax();
    initLazyLoad();
    initCounters();
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
