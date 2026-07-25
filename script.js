/* =============================================
   DIGITAL IDENTITY PROJECT — script.js
   WBD-113 | Aashish | Texas College of Mgmt & IT
   Features:
     1. Typed text animation (hero)
     2. Smooth scroll (nav links)
     3. Active nav highlight on scroll
     4. Navbar style change on scroll
     5. Skills dynamic filter
     6. Scroll reveal animations
     7. Scroll-to-top button
     8. Contact form validation & feedback
     9. Hamburger mobile menu
   ============================================= */

'use strict';

/* ---- 1. TYPED TEXT ANIMATION ---- */
const roles = [
  'Cybersecurity Student',
  'Network Technology Enthusiast',
  'Web Developer',
  'Digital Marketer',
  'Ethical Hacking Learner'
];
let roleIndex   = 0;
let charIndex   = 0;
let isDeleting  = false;
const typedEl   = document.getElementById('typedText');

function typeText() {
  if (!typedEl) return;
  const current = roles[roleIndex];
  typedEl.textContent = isDeleting
    ? current.substring(0, charIndex - 1)
    : current.substring(0, charIndex + 1);
  charIndex += isDeleting ? -1 : 1;

  let speed = isDeleting ? 60 : 100;

  if (!isDeleting && charIndex === current.length) {
    speed = 1800;          // pause at end
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex  = (roleIndex + 1) % roles.length;
    speed = 400;
  }
  setTimeout(typeText, speed);
}
setTimeout(typeText, 600);


/* ---- 2 & 3. SMOOTH SCROLL + ACTIVE NAV ---- */
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');
const navLinksEl = document.getElementById('navLinks');
const hamburger  = document.getElementById('hamburger');

// Smooth scroll
navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
    // Close mobile menu
    navLinksEl.classList.remove('open');
    hamburger.classList.remove('open');
  });
});

// Active state on scroll
function setActiveNav() {
  let scrollY = window.scrollY + 100;
  sections.forEach(section => {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    const id     = section.getAttribute('id');
    const link   = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) {
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    }
  });
}


/* ---- 4. NAVBAR SCROLL STYLE ---- */
const navbar   = document.getElementById('navbar');
const scrollTopBtn = document.getElementById('scrollTop');

function onScroll() {
  const y = window.scrollY;
  // Navbar glass effect
  navbar.classList.toggle('scrolled', y > 60);
  // Scroll-to-top button
  scrollTopBtn.classList.toggle('visible', y > 400);
  // Active nav
  setActiveNav();
}
window.addEventListener('scroll', onScroll, { passive: true });


/* ---- 5. SKILLS DYNAMIC FILTER ---- */
const filterBtns  = document.querySelectorAll('.filter-btn');
const skillCards  = document.querySelectorAll('.skill-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    skillCards.forEach(card => {
      const cat = card.dataset.category;
      if (filter === 'all' || cat === filter) {
        card.classList.remove('hidden');
        // Re-trigger bar animation
        const fill = card.querySelector('.skill-fill');
        if (fill) {
          fill.style.width = '0';
          setTimeout(() => { fill.style.width = fill.style.getPropertyValue('--pct') || getComputedStyle(fill).getPropertyValue('--pct'); }, 50);
        }
      } else {
        card.classList.add('hidden');
      }
    });
  });
});


/* ---- 6. SCROLL REVEAL ANIMATIONS ---- */
const revealEls = document.querySelectorAll(
  '.skill-card, .project-card, .stat-card, .contact-item, .about-text, .about-stats'
);
revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger delay
      setTimeout(() => entry.target.classList.add('visible'), i * 60);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => revealObserver.observe(el));


/* ---- 7. SCROLL TO TOP ---- */
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ---- 8. CONTACT FORM VALIDATION ---- */
const contactForm = document.getElementById('contactForm');
const formNote    = document.getElementById('formNote');

contactForm.addEventListener('submit', e => {
  e.preventDefault();
  formNote.className = 'form-note';
  formNote.textContent = '';

  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  // Validation
  if (!name) {
    formNote.textContent = '⚠ Please enter your name.';
    formNote.className   = 'form-note error';
    document.getElementById('name').focus();
    return;
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    formNote.textContent = '⚠ Please enter a valid email address.';
    formNote.className   = 'form-note error';
    document.getElementById('email').focus();
    return;
  }
  if (!message) {
    formNote.textContent = '⚠ Please write a message.';
    formNote.className   = 'form-note error';
    document.getElementById('message').focus();
    return;
  }

  // Simulate send (no backend)
  const btn = contactForm.querySelector('button[type="submit"]');
  btn.textContent = 'Sending…';
  btn.disabled    = true;

  setTimeout(() => {
    formNote.textContent = `✅ Thanks, ${name}! Your message was sent successfully.`;
    formNote.className   = 'form-note success';
    contactForm.reset();
    btn.textContent = 'Send Message 🚀';
    btn.disabled    = false;
  }, 1200);
});


/* ---- 9. HAMBURGER MOBILE MENU ---- */
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinksEl.classList.toggle('open');
});

// Close menu when clicking outside
document.addEventListener('click', e => {
  if (!hamburger.contains(e.target) && !navLinksEl.contains(e.target)) {
    hamburger.classList.remove('open');
    navLinksEl.classList.remove('open');
  }
});
