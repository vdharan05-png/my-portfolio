// =========================================================
// Footer year
// =========================================================
document.getElementById('year').textContent = new Date().getFullYear();

// =========================================================
// Navbar: scrolled state + mobile toggle + active link
// =========================================================
const navbar = document.getElementById('navbar');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const navLinkEls = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
  toggleBackToTop();
  updateActiveLink();
});

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinkEls.forEach(link => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

function updateActiveLink(){
  const sections = document.querySelectorAll('.section, .hero');
  let currentId = 'home';
  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 120 && rect.bottom >= 120) {
      currentId = section.id;
    }
  });
  navLinkEls.forEach(link => {
    link.classList.toggle('active-link', link.getAttribute('href') === `#${currentId}`);
  });
}

// =========================================================
// Terminal typing effect
// =========================================================
const typedOutputEl = document.getElementById('typedOutput');
const typedText = "Vidhyadharan S — BSc IT student @ The American College";
let charIndex = 0;

function typeWriter(){
  if (charIndex < typedText.length) {
    typedOutputEl.textContent += typedText.charAt(charIndex);
    charIndex++;
    setTimeout(typeWriter, 45);
  }
}
window.addEventListener('DOMContentLoaded', () => setTimeout(typeWriter, 500));

// =========================================================
// Scroll reveal for cards / sections
// =========================================================
const revealTargets = document.querySelectorAll(
  '.about-card, .info-card, .timeline-item, .skill-card, .project-card, .contact-form, .contact-info'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');

      // trigger score bar animation when education timeline appears
      const bar = entry.target.querySelector('.score-bar-fill');
      if (bar) {
        const score = bar.getAttribute('data-score');
        bar.style.width = score + '%';
      }
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealTargets.forEach(el => revealObserver.observe(el));

// =========================================================
// Back to top button
// =========================================================
const backToTop = document.getElementById('backToTop');
function toggleBackToTop(){
  backToTop.classList.toggle('visible', window.scrollY > 500);
}
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// =========================================================
// Contact form (front-end only demo — no backend attached)
// =========================================================
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();

  formStatus.textContent = `Thanks, ${name || 'there'}! This is a demo form — connect it to a backend or a service like Formspree to receive real messages.`;

  contactForm.reset();

  setTimeout(() => { formStatus.textContent = ''; }, 6000);
});