/* ============================================
   QUANTUM LEAF SOFTWARE — CONTACT JS
   Contact form WhatsApp redirect
   ============================================ */

// Inline contact form WhatsApp redirect
const contactForm = document.getElementById('contact-quote-form');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const d = new FormData(e.target);
    const msg = `Hi Quantum Leaf, my name is ${d.get('name')} from ${d.get('business')} in ${d.get('country')}. I am interested in ${d.get('service')} with a budget of ${d.get('budget')}. Here are my project details: ${d.get('details')}`;
    window.open(`https://wa.me/260978778123?text=${encodeURIComponent(msg)}`, '_blank');
  });
}
