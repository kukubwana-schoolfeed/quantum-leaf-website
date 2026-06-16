/* ============================================
   QUANTUM LEAF SOFTWARE — SERVICES JS
   Platform demo animations
   ============================================ */

// Dashboard counter animation
const dashStatValues = document.querySelectorAll('.demo-dash-stat-value[data-count]');

const dashObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.demo-dash-stat-value[data-count]').forEach(el => {
        const target = parseInt(el.dataset.count);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        const animate = () => {
          current += step;
          if (current >= target) {
            el.textContent = target.toLocaleString();
            return;
          }
          el.textContent = Math.floor(current).toLocaleString();
          requestAnimationFrame(animate);
        };
        setTimeout(() => animate(), 500);
      });
      dashObserver.unobserve(entry.target);
    }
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
        msg.offsetHeight; // reflow
        msg.style.animation = '';
      });
    }, 12000);
  }
}

// Workflow demo loop — replay every 10s
const demoWorkflow = document.getElementById('demo-workflow');
if (demoWorkflow) {
  const nodes = demoWorkflow.querySelectorAll('.demo-wf-node, .demo-wf-line');
  setInterval(() => {
    nodes.forEach(node => {
      node.style.animation = 'none';
      node.offsetHeight;
      node.style.animation = '';
    });
  }, 10000);
}

// Browser demo loop — replay every 8s
const demoWebsite = document.getElementById('demo-website');
if (demoWebsite) {
  const elements = demoWebsite.querySelectorAll('.demo-site-nav, .demo-site-hero, .demo-site-section, .demo-site-footer');
  setInterval(() => {
    elements.forEach(el => {
      el.style.animation = 'none';
      el.offsetHeight;
      el.style.animation = '';
    });
  }, 8000);
}

// Landing demo loop — replay every 7s
const demoLanding = document.getElementById('demo-landing');
if (demoLanding) {
  const elements = demoLanding.querySelectorAll('.demo-landing-hero, .demo-landing-cta, .demo-landing-features');
  setInterval(() => {
    elements.forEach(el => {
      el.style.animation = 'none';
      el.offsetHeight;
      el.style.animation = '';
    });
  }, 7000);
}

// Search demo loop — replay every 9s
const demoSearch = document.getElementById('demo-seo');
if (demoSearch) {
  const results = demoSearch.querySelectorAll('.demo-result');
  setInterval(() => {
    results.forEach(result => {
      result.style.animation = 'none';
      result.offsetHeight;
      result.style.animation = '';
    });
  }, 9000);
}
