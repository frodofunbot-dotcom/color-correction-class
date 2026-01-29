/* ============================================
   COLOR CORRECTION CLASS — MAIN JS
   Scroll reveals, nav, parallax, accordion
   ============================================ */

(function () {
  'use strict';

  // --- DOM refs ---
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const hero = document.getElementById('hero');
  const sections = document.querySelectorAll('.section');
  const navAnchors = document.querySelectorAll('.nav-links a');
  const revealElements = document.querySelectorAll('.reveal');
  const parallaxNumbers = document.querySelectorAll('[data-parallax]');
  const accordionItems = document.querySelectorAll('.accordion-item');

  // --- Sticky Nav (appears after hero) ---
  const heroObserver = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        nav.classList.remove('visible');
      } else {
        nav.classList.add('visible');
      }
    },
    { threshold: 0.15 }
  );
  heroObserver.observe(hero);

  // --- Active Nav Highlighting ---
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navAnchors.forEach((a) => {
            a.classList.toggle('active', a.getAttribute('data-section') === id);
          });
        }
      });
    },
    { rootMargin: '-30% 0px -60% 0px' }
  );
  sections.forEach((s) => sectionObserver.observe(s));

  // Also observe videos and resources which aren't .section but have IDs
  const extraSections = document.querySelectorAll('#videos, #resources');
  extraSections.forEach((s) => sectionObserver.observe(s));

  // --- Scroll Reveal ---
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
  );
  revealElements.forEach((el) => revealObserver.observe(el));

  // --- Parallax on Section Numbers ---
  let ticking = false;

  function updateParallax() {
    const scrollY = window.scrollY;
    parallaxNumbers.forEach((el) => {
      const parent = el.closest('.section');
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const offset = rect.top * -0.08;
      el.style.transform = `translateY(${offset}px)`;
    });
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  });

  // --- Mobile Nav Toggle ---
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-open');
  });

  // Close mobile nav on link click
  navAnchors.forEach((a) => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('mobile-open');
    });
  });

  // --- Smooth Scroll for Nav Links ---
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navHeight = nav.offsetHeight + 20;
        const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
    });
  });

  // --- Accordion ---
  accordionItems.forEach((item) => {
    const trigger = item.querySelector('.accordion-trigger');
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all
      accordionItems.forEach((i) => {
        i.classList.remove('open');
        i.querySelector('.accordion-trigger').setAttribute('aria-expanded', 'false');
      });

      // Open clicked (if it wasn't already open)
      if (!isOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // --- Hero CTA smooth scroll ---
  const heroCta = document.querySelector('.hero-cta');
  if (heroCta) {
    heroCta.addEventListener('click', (e) => {
      const target = document.querySelector(heroCta.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

})();
