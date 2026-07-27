/* ============================================
   QUANTUM LEAF SOFTWARE — PORTFOLIO JS
   Screenshot load-in fade. Hover-pan on the
   browser-mockup frames is handled in CSS.
   ============================================ */

document.querySelectorAll('.browser-viewport img').forEach(img => {
  if (img.complete) { img.classList.add('loaded'); }
  else { img.addEventListener('load', () => img.classList.add('loaded')); }
});
