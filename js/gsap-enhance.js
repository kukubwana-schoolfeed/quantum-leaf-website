gsap.registerPlugin(ScrollTrigger);

gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {

  // Hero headline — staggered word-by-word reveal, runs once on page load.
  const heroHeadline = document.querySelector('.hero-headline');
  if (heroHeadline) {
    const words = heroHeadline.textContent.trim().split(' ');
    heroHeadline.innerHTML = words.map(w => `<span class="word">${w}</span>`).join(' ');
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
});
