/* ============================================
   QUANTUM LEAF SOFTWARE — ABOUT JS
   PACRA section reveal, values stagger
   ============================================ */

// Stagger reveal for value cards
const valueCards = document.querySelectorAll('.value-card');
valueCards.forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.1}s`;
});

// Stagger reveal for founder cards
const founderCards = document.querySelectorAll('.founder-card');
founderCards.forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.15}s`;
});

// PACRA section subtle glow on scroll
const pacraSection = document.getElementById('pacra');
if (pacraSection) {
  const pacraObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        pacraSection.style.background = 'radial-gradient(ellipse 60% 40% at 70% 50%, rgba(232,234,240,0.03) 0%, transparent 70%)';
      }
    });
  }, { threshold: 0.3 });
  pacraObserver.observe(pacraSection);
}
