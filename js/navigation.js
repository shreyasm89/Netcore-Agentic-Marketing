// Navigation Handler - Optimized for Performance
(function() {
  'use strict';

  // Cache DOM elements
  let navbar, navbarToggle, navbarMenu, navbarItems;

  function initNavigation() {
    navbar = document.querySelector('.navbar');
    navbarToggle = document.querySelector('.navbar-toggle');
    navbarMenu = document.querySelector('.navbar-menu');
    navbarItems = document.querySelectorAll('.navbar-item');

    if (!navbar) return;

    // Mobile menu toggle
    if (navbarToggle && navbarMenu) {
      navbarToggle.addEventListener('click', toggleMobileMenu);
    }

    // Dropdown toggles for mobile
    navbarItems.forEach(item => {
      const link = item.querySelector('.navbar-link');
      const dropdown = item.querySelector('.navbar-dropdown');

      if (dropdown && window.innerWidth <= 768) {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          item.classList.toggle('active');
        });
      }
    });

    // Sticky navbar with scroll effect
    let lastScroll = 0;
    let ticking = false;

    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (navbarMenu.classList.contains('active') &&
          !navbar.contains(e.target)) {
        closeMobileMenu();
      }
    });

    // Handle resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        if (window.innerWidth > 768) {
          closeMobileMenu();
        }
      }, 150);
    });
  }

  function toggleMobileMenu() {
    navbarToggle.classList.toggle('active');
    navbarMenu.classList.toggle('active');

    // Prevent body scroll when menu is open
    if (navbarMenu.classList.contains('active')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }

  function closeMobileMenu() {
    navbarToggle?.classList.remove('active');
    navbarMenu?.classList.remove('active');
    document.body.style.overflow = '';
  }

  function handleScroll() {
    const currentScroll = window.pageYOffset;

    // Hide navbar on scroll down, show on scroll up
    if (currentScroll > lastScroll && currentScroll > 100) {
      navbar.style.transform = 'translateY(-100%)';
    } else {
      navbar.style.transform = 'translateY(0)';
    }

    lastScroll = currentScroll;
  }

  // Smooth scroll for anchor links
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          closeMobileMenu();

          const offsetTop = target.offsetTop - (navbar?.offsetHeight || 0);
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initNavigation();
      initSmoothScroll();
    });
  } else {
    initNavigation();
    initSmoothScroll();
  }
})();
