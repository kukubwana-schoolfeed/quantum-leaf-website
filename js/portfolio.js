/* ============================================
   QUANTUM LEAF SOFTWARE — PORTFOLIO JS
   Portfolio card hover effects
   ============================================ */

// Portfolio card tilt effect on hover
const portfolioCards = document.querySelectorAll('.portfolio-card');

portfolioCards.forEach(card => {
  const image = card.querySelector('.portfolio-image img');
  if (!image) return;

  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.3s ease, border-color 0.3s ease';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});
