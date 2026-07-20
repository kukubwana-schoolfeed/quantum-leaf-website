/* ============================================
   QUANTUM LEAF SOFTWARE — SERVICES JS
   Platform demo animations — GSAP timelines gated
   by ScrollTrigger. Each demo plays on entering the
   viewport, pauses fully off-screen, and loops with
   a repeatDelay, fading out and back in on reset.
   ============================================ */

gsap.registerPlugin(ScrollTrigger);

gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {

  function countUp(el, target, duration) {
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased).toLocaleString();
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* --- Demo 1: Business Websites — cursor sweep + block build --- */
  const demo1 = document.getElementById('demo1');
  if (demo1) {
    const caret = demo1.querySelector('.build-caret');
    const blocks = demo1.querySelectorAll('.build-block');
    const sheen = demo1.querySelector('.build-sheen');
    const offsets = [0, 32, 110, 168];

    const tl1 = gsap.timeline({
      repeat: -1, repeatDelay: 2.5,
      scrollTrigger: { trigger: '#demo1', start: 'top 80%', toggleActions: 'play pause resume pause' }
    });
    tl1.set([blocks, sheen], { opacity: 0, scaleY: 0 })
       .set(sheen, { scaleY: 1, x: '-100%' })
       .set(caret, { opacity: 0, y: 0 });

    blocks.forEach((block, i) => {
      tl1.to(caret, { opacity: 1, y: offsets[i], duration: 0.2 }, i === 0 ? '+=0.2' : '+=0.1')
         .to(block, { opacity: 1, scaleY: 1, duration: 0.4, ease: 'power2.out' }, '<0.1');
    });

    tl1.to(caret, { opacity: 0, duration: 0.2 })
       .to(sheen, { x: '100%', opacity: 1, duration: 0.9, ease: 'power2.inOut' }, '+=0.2')
       .to(sheen, { opacity: 0, duration: 0.3 }, '-=0.1')
       .to({}, { duration: 1.2 })
       .to(blocks, { opacity: 0, duration: 0.6, stagger: 0.05 }, '+=0.2');
  }

  /* --- Demo 2: Landing Pages — headline draw, CTA pulse, toast --- */
  const demo2 = document.getElementById('demo2');
  if (demo2) {
    const lines = demo2.querySelectorAll('.phone-line');
    const cta = demo2.querySelector('.phone-cta-pulse');
    const toast = demo2.querySelector('.phone-toast');

    const tl2 = gsap.timeline({
      repeat: -1, repeatDelay: 2.5,
      scrollTrigger: { trigger: '#demo2', start: 'top 80%', toggleActions: 'play pause resume pause' }
    });
    tl2.set(lines, { scaleX: 0, opacity: 1 })
       .set(cta, { opacity: 0, boxShadow: '0 0 0 0 rgba(64,136,245,0)' })
       .set(toast, { opacity: 0, y: 20 })
       .to(lines, { scaleX: 1, duration: 0.5, stagger: 0.2, ease: 'power2.out' }, '+=0.2')
       .to(cta, { opacity: 1, duration: 0.3 }, '+=0.1')
       .to(cta, { boxShadow: '0 0 0 8px rgba(64,136,245,0.25)', duration: 0.5, yoyo: true, repeat: 3, ease: 'sine.inOut' })
       .to(toast, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, '+=0.1')
       .to(toast, { opacity: 1, y: 0, duration: 1.2 })
       .to([lines, cta, toast], { opacity: 0, duration: 0.5 }, '+=0.3');
  }

  /* --- Demo 3: AI Chatbots — typing dots, message reveal, autoscroll --- */
  const demoChatbot = document.getElementById('demo-chatbot');
  if (demoChatbot) {
    const chatBody = document.getElementById('demoChatBody');
    const typings = demoChatbot.querySelectorAll('.demo-typing');
    const botMsgs = demoChatbot.querySelectorAll('.demo-msg-bot');
    const userMsgs = demoChatbot.querySelectorAll('.demo-msg-user');
    const allMsgs = demoChatbot.querySelectorAll('.demo-msg');

    const scrollToBottom = () => { chatBody.scrollTop = chatBody.scrollHeight; };

    const tl3 = gsap.timeline({
      repeat: -1, repeatDelay: 2.5,
      scrollTrigger: { trigger: '#demo-chatbot', start: 'top 80%', toggleActions: 'play pause resume pause' }
    });
    tl3.set(typings, { opacity: 0, height: 0 })
       .set(allMsgs, { opacity: 0 })
       .set(botMsgs, { y: 8 })
       .set(userMsgs, { x: 16 });

    typings.forEach((typing, i) => {
      const bot = botMsgs[i];
      const dots = typing.querySelectorAll('span');
      tl3.to(typing, { opacity: 1, height: 26, duration: 0.2 }, '+=0.4')
         .call(scrollToBottom)
         .to(dots, { y: -3, duration: 0.25, stagger: 0.1, yoyo: true, repeat: 3 })
         .to(typing, { opacity: 0, height: 0, duration: 0.2 })
         .to(bot, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, '<')
         .call(scrollToBottom);

      const user = userMsgs[i];
      if (user) {
        tl3.to(user, { opacity: 1, x: 0, duration: 0.35, ease: 'power2.out' }, '+=0.5')
           .call(scrollToBottom);
      }
    });

    tl3.to({}, { duration: 1.2 })
       .to(allMsgs, { opacity: 0, duration: 0.5 }, '+=0.3')
       .call(scrollToBottom);
  }

  /* --- Demo 4: Web Apps & SaaS — sidebar stagger, chart draw, counters --- */
  const demoDashboard = document.getElementById('demo-dashboard');
  if (demoDashboard) {
    const navItems = demoDashboard.querySelectorAll('.demo-dash-nav-item');
    const chartLine = demoDashboard.querySelector('.demo-dash-chart polyline');
    const statValues = demoDashboard.querySelectorAll('.demo-dash-stat-value[data-count]');
    const rows = demoDashboard.querySelectorAll('.demo-dash-row:not(.demo-dash-row-head)');

    let chartLength = 0;
    if (chartLine) {
      chartLength = chartLine.getTotalLength();
      chartLine.style.strokeDasharray = chartLength;
    }

    const tl4 = gsap.timeline({
      repeat: -1, repeatDelay: 2.5,
      scrollTrigger: { trigger: '#demo-dashboard', start: 'top 80%', toggleActions: 'play pause resume pause' }
    });
    tl4.set(navItems, { opacity: 0.3 })
       .set(chartLine, { strokeDashoffset: chartLength, opacity: 1 })
       .set(statValues, { textContent: '0', opacity: 1 })
       .set(rows, { opacity: 0, x: -8 })
       .to(navItems, { opacity: 1, duration: 0.2, stagger: 0.12 }, '+=0.2')
       .to(chartLine, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' }, '-=0.2')
       .call(() => {
         statValues.forEach(el => countUp(el, parseFloat(el.dataset.count), 1200));
       }, null, '-=0.6')
       .to(rows, { opacity: 1, x: 0, duration: 0.3, stagger: 0.12 }, '-=0.4')
       .to({}, { duration: 1.4 })
       .to([navItems, chartLine, statValues, rows], { opacity: 0, duration: 0.5 }, '+=0.2');
  }

  /* --- Demo 5: SEO & GEO — rank list climbs to #1 --- */
  const demo5 = document.getElementById('demo5');
  if (demo5) {
    const youRow = document.getElementById('serpYouRow');
    const arrow = youRow.querySelector('.serp-rank-arrow');
    const pos = youRow.querySelector('.serp-rank-pos');
    const rowHeight = 44;

    const tl5 = gsap.timeline({
      repeat: -1, repeatDelay: 2.5,
      scrollTrigger: { trigger: '#demo5', start: 'top 80%', toggleActions: 'play pause resume pause' }
    });
    tl5.set(youRow, { y: 0 })
       .set(arrow, { opacity: 0 })
       .set(pos, { textContent: '5' })
       .to(arrow, { opacity: 1, duration: 0.3 }, '+=0.3');

    for (let step = 4; step >= 1; step--) {
      tl5.to(youRow, { y: `-=${rowHeight}`, duration: 0.45, ease: 'power2.inOut' }, '+=0.35')
         .set(pos, { textContent: String(step) });
    }

    tl5.to(youRow, { duration: 0.1 }, '+=0.1')
       .call(() => youRow.classList.add('serp-rank-win'))
       .to({}, { duration: 1.3 })
       .call(() => youRow.classList.remove('serp-rank-win'))
       .to([youRow, arrow], { opacity: 0, duration: 0.4 })
       .set(youRow, { y: 0 })
       .set(pos, { textContent: '5' })
       .to(youRow, { opacity: 1, duration: 0.4 });
  }

  /* --- Demo 6: Business Automation — light travels node path --- */
  const demo6 = document.getElementById('demo6');
  if (demo6) {
    const nodes = demo6.querySelectorAll('.flow-node');
    const checks = demo6.querySelectorAll('.flow-check');
    const chip = demo6.querySelector('.flow-done-chip');

    const tl6 = gsap.timeline({
      repeat: -1, repeatDelay: 2.5,
      scrollTrigger: { trigger: '#demo6', start: 'top 80%', toggleActions: 'play pause resume pause' }
    });
    tl6.call(() => nodes.forEach(n => n.classList.remove('active')))
       .set(nodes, { opacity: 0.3 })
       .set(checks, { opacity: 0, scale: 0.5 })
       .set(chip, { opacity: 0, y: 8 });

    nodes.forEach((node) => {
      const check = node.querySelector('.flow-check');
      tl6.to(node, { opacity: 1, duration: 0.3 }, '+=0.5')
         .call(() => node.classList.add('active'), null, '<');
      if (check) {
        tl6.to(check, { opacity: 1, scale: 1, duration: 0.25, ease: 'back.out(2)' }, '<');
      }
    });

    tl6.to(chip, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, '+=0.4')
       .to({}, { duration: 1.3 })
       .to(chip, { opacity: 0, y: 8, duration: 0.4 }, '+=0.2')
       .to(nodes, { opacity: 0.3, duration: 0.5 }, '<')
       .call(() => nodes.forEach(n => n.classList.remove('active')))
       .set(checks, { opacity: 0, scale: 0.5 });
  }

});

// Reduced motion fallback — the dashboard stat counters are only ever set by
// the GSAP timeline above, which never runs under reduced motion. Paint the
// finished numbers directly so the demo doesn't sit stuck at "0".
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.demo-dash-stat-value[data-count]').forEach(el => {
    el.textContent = parseFloat(el.dataset.count).toLocaleString();
  });
}
