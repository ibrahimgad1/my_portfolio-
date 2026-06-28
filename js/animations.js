// Fade-in on scroll using IntersectionObserver
const fadeEls = document.querySelectorAll('.fade-in');

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger delay based on index within parent
      const siblings = Array.from(entry.target.parentElement.children);
      const idx = siblings.indexOf(entry.target);
      entry.target.style.transitionDelay = `${idx * 80}ms`;
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
});

fadeEls.forEach(el => fadeObserver.observe(el));

// Add fade-in class to key elements after DOM ready
document.addEventListener('DOMContentLoaded', () => {
  const targets = [
    '.about__grid',
    '.skills-group',
    '.project-card',
    '.contact__inner',
  ];

  targets.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      el.classList.add('fade-in');
    });
  });

  // Re-observe newly classed elements
  document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));
});
