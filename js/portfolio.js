/* ============================================
   QUANTUM LEAF SOFTWARE — PORTFOLIO JS
   Portfolio card hover effects, image load-in
   ============================================ */

// Image load-in — fade images smoothly once loaded
document.querySelectorAll('.portfolio-image img').forEach(img => {
  if (img.complete) { img.classList.add('loaded'); }
  else { img.addEventListener('load', () => img.classList.add('loaded')); }
});

// Portfolio card hover effect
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
