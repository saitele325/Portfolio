(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {

    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mm');
    const hamburgerOpenIcon = hamburger ? hamburger.querySelector('.ho') : null;
    const hamburgerCloseIcon = hamburger ? hamburger.querySelector('.hc') : null;

    if (!navbar || !hamburger || !mobileMenu) {
      console.warn('Navbar elements not found in the DOM.');
      return;
    }

    function handleNavbarScroll() {
      if (window.scrollY > 40) {
        navbar.classList.add('shadow-xl', 'bg-[#0d1117]/95', 'py-3');
      } else {
        navbar.classList.remove('shadow-xl', 'bg-[#0d1117]/95', 'py-3');
      }
    }

    window.addEventListener('scroll', handleNavbarScroll);
    handleNavbarScroll();

    function toggleMobileMenu() {
      mobileMenu.classList.toggle('hidden');

      if (hamburgerOpenIcon && hamburgerCloseIcon) {
        hamburgerOpenIcon.classList.toggle('hidden');
        hamburgerCloseIcon.classList.toggle('hidden');
      }
    }

    hamburger.addEventListener('click', toggleMobileMenu);

    const allNavLinks = document.querySelectorAll(
      '.nl, .nml'
    );

    allNavLinks.forEach(function (link) {
      link.addEventListener('click', function (event) {
        const href = this.getAttribute('href');

        if (!href || href === '#' || !href.startsWith('#')) return;
        event.preventDefault();

        const targetSection = document.querySelector(href);

        if (targetSection) {
          const navHeight = navbar.offsetHeight || 80;
          const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - navHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }

        if (!mobileMenu.classList.contains('hidden')) {
          toggleMobileMenu();
        }
      });
    });

    document.addEventListener('click', function (event) {
      const isClickInsideNavbar = navbar.contains(event.target);

      if (!isClickInsideNavbar && !mobileMenu.classList.contains('hidden')) {
        toggleMobileMenu();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
        toggleMobileMenu();
        hamburger.focus();
      }
    });

  });

})();
