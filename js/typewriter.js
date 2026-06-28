// Typewriter effect for terminal
const phrases = [
  'const ibrahim = new FullStackDev();',
  'ibrahim.buildWith("React", "NestJS");',
  'ibrahim.ship("Morafeq") // ✓ deployed',
  'ibrahim.status // "available for work"',
];

const typedEl = document.getElementById('typed-text');
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let isPaused = false;

function type() {
  const current = phrases[phraseIndex];

  if (isPaused) {
    setTimeout(type, 1400);
    isPaused = false;
    return;
  }

  if (!isDeleting) {
    typedEl.textContent = current.slice(0, charIndex + 1);
    charIndex++;

    if (charIndex === current.length) {
      isPaused = true;
      isDeleting = true;
      setTimeout(type, 80);
      return;
    }
    setTimeout(type, 45);
  } else {
    typedEl.textContent = current.slice(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      setTimeout(type, 400);
      return;
    }
    setTimeout(type, 22);
  }
}

// Start after a short delay
setTimeout(type, 800);
