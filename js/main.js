// Set footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Project card hover glow color per card
const cardColors = {
  morafeq:           'rgba(0, 212, 255, 0.15)',
  qualitronix:       'rgba(0, 255, 148, 0.12)',
  ecommerce:         'rgba(124, 92, 252, 0.15)',
  'freelance-inventory': 'rgba(255, 165, 0, 0.12)',
  'student-affairs': 'rgba(255, 107, 157, 0.12)',
};

document.querySelectorAll('.project-card[data-project]').forEach(card => {
  const key = card.dataset.project;
  const color = cardColors[key];
  if (!color) return;

  card.addEventListener('mouseenter', () => {
    card.style.boxShadow = `0 8px 40px ${color}`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.boxShadow = '';
  });
});
