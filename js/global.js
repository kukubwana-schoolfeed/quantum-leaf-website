/* ============================================
   QUANTUM LEAF SOFTWARE — GLOBAL JS
   Scroll reveal, nav scroll, modal, mobile menu
   ============================================ */

// Scroll reveal observer
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

// Nav scroll effect
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// Set active nav link based on current page
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});
document.querySelectorAll('.nav-mobile a').forEach(link => {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});

// Mobile menu toggle
const hamburger = document.querySelector('.nav-hamburger');
const mobileNav = document.querySelector('.nav-mobile');
const mobileClose = document.querySelector('.nav-mobile-close');
if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => mobileNav.classList.add('open'));
  if (mobileClose) mobileClose.addEventListener('click', () => mobileNav.classList.remove('open'));
}

// Quote modal
const modalOverlay = document.querySelector('.modal-overlay');
const modalClose = document.querySelector('.modal-close');
document.querySelectorAll('[data-modal="quote"]').forEach(btn => {
  btn.addEventListener('click', () => {
    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});
if (modalClose) {
  modalClose.addEventListener('click', () => {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
  });
}
if (modalOverlay) {
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

// Quote form WhatsApp redirect
const quoteForm = document.getElementById('quote-form');
if (quoteForm) {
  quoteForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const d = new FormData(e.target);
    const msg = `Hi Quantum Leaf, my name is ${d.get('name')} from ${d.get('business')} in ${d.get('country')}. I am interested in ${d.get('service')} with a budget of ${d.get('budget')}. Here are my project details: ${d.get('details')}`;
    window.open(`https://wa.me/260978778123?text=${encodeURIComponent(msg)}`, '_blank');
  });
}

// Logo particle dissolve/reform on hover
function initLogoParticles() {
  const canvas = document.getElementById('logoCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const text = 'Quantum Leaf';
  const dpr = window.devicePixelRatio || 1;
  const w = 140, h = 24;
  canvas.width = w * dpr; canvas.height = h * dpr;
  canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
  ctx.scale(dpr, dpr);
  ctx.font = '700 15px Geist, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#E8EAF0';
  ctx.fillText(text, 0, h / 2);
  const data = ctx.getImageData(0, 0, w * dpr, h * dpr).data;
  const particles = [];
  for (let y = 0; y < h * dpr; y += 2) {
    for (let x = 0; x < w * dpr; x += 2) {
      if (data[(y * w * dpr + x) * 4 + 3] > 100) {
        particles.push({ ox: x / dpr, oy: y / dpr, x: x / dpr, y: y / dpr, vx: 0, vy: 0 });
      }
    }
  }
  let hovered = false;
  let raf = null;
  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#4ADE80';
    particles.forEach(p => {
      const tx = hovered ? p.ox + (Math.random() - 0.5) * 14 : p.ox;
      const ty = hovered ? p.oy + (Math.random() - 0.5) * 6 : p.oy;
      p.x += (tx - p.x) * 0.12;
      p.y += (ty - p.y) * 0.12;
      ctx.fillRect(p.x, p.y, 1.4, 1.4);
    });
    raf = requestAnimationFrame(draw);
  }
  canvas.closest('.nav-logo').addEventListener('mouseenter', () => { hovered = true; if (!raf) draw(); });
  canvas.closest('.nav-logo').addEventListener('mouseleave', () => {
    hovered = false;
    setTimeout(() => { if (raf) { cancelAnimationFrame(raf); raf = null; } ctx.clearRect(0,0,w,h); particles.forEach(p=>{p.x=p.ox;p.y=p.oy;}); draw(); setTimeout(()=>{if(raf){cancelAnimationFrame(raf);raf=null;}}, 600); }, 600);
  });
  draw();
  setTimeout(() => { if (raf) { cancelAnimationFrame(raf); raf = null; } }, 50);
}
document.addEventListener('DOMContentLoaded', initLogoParticles);

// Glow-card mousemove tracking
document.querySelectorAll('.glow-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--gx', ((e.clientX - r.left) / r.width * 100) + '%');
    card.style.setProperty('--gy', ((e.clientY - r.top) / r.height * 100) + '%');
  });
});
