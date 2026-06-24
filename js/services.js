/* ============================================
   QUANTUM LEAF SOFTWARE — SERVICES JS
   Platform demo animations
   ============================================ */

// Dashboard counter animation (fires once)
const dashObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.querySelectorAll('.demo-dash-stat-value[data-count]').forEach(el => {
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const duration = 1600;
      const start = performance.now();
      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased).toLocaleString();
        if (progress < 1) requestAnimationFrame(tick);
      }
      setTimeout(() => requestAnimationFrame(tick), 500);
    });
    dashObserver.unobserve(entry.target);
  });
}, { threshold: 0.3 });

const demoDashboard = document.getElementById('demo-dashboard');
if (demoDashboard) dashObserver.observe(demoDashboard);

// Chat demo loop — replay animation every 12s
const demoChatbot = document.getElementById('demo-chatbot');
if (demoChatbot) {
  const chatBody = demoChatbot.querySelector('.demo-chat-body');
  if (chatBody) {
    const msgs = chatBody.querySelectorAll('.demo-msg');
    setInterval(() => {
      msgs.forEach(msg => {
        msg.style.animation = 'none';
        msg.offsetHeight;
        msg.style.animation = '';
      });
    }, 12000);
  }
}

// Demo 5: SERP reveal (fires once via IntersectionObserver — no flicker/reset)
const serpObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const win = entry.target.querySelector('.serp-win');
      if (win) {
        win.style.opacity = '0';
        win.style.transform = 'translateY(-6px)';
        requestAnimationFrame(() => {
          win.style.transition = 'opacity .5s ease, transform .5s ease';
          win.style.opacity = '1';
          win.style.transform = 'translateY(0)';
        });
      }
      serpObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('#demo5').forEach(el => serpObserver.observe(el));

// Demo 6: Workflow nodes light up in sequence (fires once)
const flowObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const nodes = entry.target.querySelectorAll('.flow-node');
    nodes.forEach((node, i) => setTimeout(() => node.classList.add('active'), i * 700));
    flowObserver.unobserve(entry.target);
  });
}, { threshold: 0.5 });
document.querySelectorAll('#demo6').forEach(el => flowObserver.observe(el));
