gsap.registerPlugin(ScrollTrigger);

// Hero headline restructuring — applied unconditionally. The gradient-text
// treatment on the closing phrase is static styling, not motion, so it
// should render the same under reduced motion; only the word-stagger
// reveal below is gated. aria-label preserves the full sentence for screen
// readers since the visible markup is decorative.
const heroHeadline = document.querySelector('.hero-headline');
if (heroHeadline) {
  heroHeadline.setAttribute('aria-label', 'We Build Digital Systems That Work While You Sleep.');
  heroHeadline.innerHTML =
    '<span aria-hidden="true">' +
    '<span class="word">We</span> <span class="word">Build</span> <span class="word">Digital</span> <span class="word">Systems</span><br>' +
    '<span class="word">That</span> <span class="word">Work</span> <span class="word word-gradient">While You Sleep.</span>' +
    '</span>';
}

gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {

  // Hero headline — staggered word-by-word reveal, runs once on page load.
  if (heroHeadline) {
    gsap.from('.hero-headline .word', {
      opacity: 0, y: 24, duration: 0.6, stagger: 0.08, ease: 'power2.out', delay: 0.2
    });
  }

  // Service cards — staggered scroll-in, one after another.
  if (document.querySelector('.services-grid')) {
    gsap.from('.service-card', {
      opacity: 0, y: 30, duration: 0.6, stagger: 0.12, ease: 'power2.out',
      scrollTrigger: { trigger: '.services-grid', start: 'top 80%' }
    });
  }

  // Magnetic hover — hero "Get a Free Quote" + nav "Get a Quote" only,
  // desktop pointer devices only.
  if (window.matchMedia('(pointer: fine)').matches) {
    const magneticSelectors = ['.hero-cta .btn-primary', '.nav-cta'];
    magneticSelectors.forEach(sel => {
      const btn = document.querySelector(sel);
      if (!btn) return;
      const strength = 6;
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const relX = (e.clientX - r.left - r.width / 2) / (r.width / 2);
        const relY = (e.clientY - r.top - r.height / 2) / (r.height / 2);
        gsap.to(btn, { x: relX * strength, y: relY * strength, duration: 0.3, ease: 'power2.out' });
      });
      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' });
      });
    });
  }
});
