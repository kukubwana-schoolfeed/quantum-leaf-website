# QUANTUM LEAF SOFTWARE — MASTER BUILD FILE
# READ THIS ENTIRE FILE BEFORE WRITING A SINGLE LINE OF CODE.
# BUILD ORDER IS AT THE BOTTOM. FOLLOW IT EXACTLY.
# DO NOT ASK QUESTIONS. DO NOT SKIP SECTIONS. BUILD EVERYTHING.

---

## 1. PROJECT IDENTITY

Company: Quantum Leaf Software
Domain: quantumleafsoftwarezm.com
Headline: "We Build Digital Systems That Work While You Sleep."
Subheading: "AI-powered websites, intelligent chatbots, and custom software — delivered in days, not months."
CTA Text: "Get a Free Quote"
WhatsApp: +260978778123
WhatsApp Link: https://wa.me/260978778123
WhatsApp Pre-fill (bubble): https://wa.me/260978778123?text=Hi%20Quantum%20Leaf%2C%20I%20would%20like%20to%20discuss%20a%20project.
Address: Chester House, 5th Floor, Room 59B, Cairo Road, Lusaka, Zambia
PACRA No: 320261062100
Registered: 19th January 2026
Footer legal: "Quantum Leaf Software © 2026. Registered in Zambia — PACRA No. 320261062100. All rights reserved."
DO NOT mention Nexus anywhere on this site.
DO NOT show any prices anywhere on this site.

---

## 2. PAGES TO BUILD

Build all 5 HTML files plus all 7 CSS files plus all 7 JS files:

index.html      → Home page
services.html   → Services page
portfolio.html  → Portfolio page
about.html      → About page
contact.html    → Contact page

css/global.css      → Design system, nav, footer, WhatsApp bubble, modal, animations
css/home.css        → Hero, marquee, stats, services overview, chatbot demo, testimonials, CTA banner
css/services.css    → Services detail sections, platform demos
css/portfolio.css   → Portfolio grid, cards
css/about.css       → Founders, story, PACRA cert, values
css/contact.css     → Contact split layout, form

js/global.js        → Scroll reveal observer, nav scroll effect, modal open/close, mobile menu
js/home.js          → Counter animation, client marquee, chatbot interface
js/services.js      → Platform demo animations (6 demos)
js/portfolio.js     → Portfolio card hover effects
js/about.js         → PACRA section reveal, values stagger
js/contact.js       → Quote form WhatsApp redirect
js/chatbot.js       → Gemini Flash API call

---

## 3. DESIGN SYSTEM

### 3.1 Colors — TWO BRAND COLORS ONLY. NO OTHERS.

```css
:root {
  --bg-base:        #0D1520;
  --bg-surface:     #1B2333;
  --bg-elevated:    #232D3F;
  --bg-border:      rgba(232, 234, 240, 0.08);
  --bg-border-bright: rgba(232, 234, 240, 0.18);
  --text-primary:   #E8EAF0;
  --text-secondary: rgba(232, 234, 240, 0.65);
  --text-muted:     rgba(232, 234, 240, 0.35);
  --text-faint:     rgba(232, 234, 240, 0.12);
  --glow-soft:      rgba(232, 234, 240, 0.04);
  --glow-mid:       rgba(232, 234, 240, 0.08);
}
```

Gradients stay within these two colors only:
```css
--gradient-hero:    radial-gradient(ellipse 80% 60% at 50% 0%, rgba(232,234,240,0.06) 0%, transparent 70%);
--gradient-card:    linear-gradient(145deg, #1B2333 0%, #0D1520 100%);
--gradient-glow:    radial-gradient(ellipse 60% 40% at 50% 50%, rgba(232,234,240,0.05) 0%, transparent 70%);
--gradient-section: linear-gradient(180deg, #0D1520 0%, #1B2333 50%, #0D1520 100%);
```

### 3.2 Typography

Load in every HTML file <head>:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
```

```css
:root {
  --font: 'Geist', -apple-system, sans-serif;
  --text-xs:   0.75rem;
  --text-sm:   0.875rem;
  --text-base: 1rem;
  --text-lg:   1.125rem;
  --text-xl:   1.25rem;
  --text-2xl:  1.5rem;
  --text-3xl:  2rem;
  --text-4xl:  2.75rem;
  --text-5xl:  3.5rem;
  --text-6xl:  4.5rem;
  --text-hero: clamp(2.8rem, 6vw, 5.5rem);
}
```

### 3.3 Spacing
```css
:root {
  --sp-2:  0.5rem;   --sp-3:  0.75rem;
  --sp-4:  1rem;     --sp-6:  1.5rem;
  --sp-8:  2rem;     --sp-10: 2.5rem;
  --sp-12: 3rem;     --sp-16: 4rem;
  --sp-20: 5rem;     --sp-24: 6rem;
  --sp-32: 8rem;
}
```

### 3.4 Radii & Shadows
```css
:root {
  --r-sm:   6px;
  --r-md:   10px;
  --r-lg:   16px;
  --r-xl:   24px;
  --r-full: 9999px;
  --shadow-card: 0 4px 24px rgba(0,0,0,0.4);
  --shadow-modal: 0 24px 80px rgba(0,0,0,0.6);
}
```

---

## 4. GLOBAL CSS (css/global.css)

### 4.1 Reset and Base
```css
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; font-size: 16px; }
body {
  font-family: var(--font);
  background: var(--bg-base);
  color: var(--text-primary);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}
img { max-width: 100%; display: block; }
a { text-decoration: none; color: inherit; }

/* Custom scrollbar */
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: var(--bg-base); }
::-webkit-scrollbar-thumb { background: var(--bg-elevated); border-radius: 3px; }
```

### 4.2 Utility Classes
```css
.container { max-width: 1200px; margin: 0 auto; padding: 0 var(--sp-6); }
.section { padding: var(--sp-24) 0; }
.section-sm { padding: var(--sp-16) 0; }
.text-muted { color: var(--text-muted); }
.text-secondary { color: var(--text-secondary); }
.eyebrow {
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin-bottom: var(--sp-3);
  display: block;
}
.section-title {
  font-size: clamp(1.8rem, 4vw, 3rem);
  font-weight: 800;
  line-height: 1.15;
  color: var(--text-primary);
  margin-bottom: var(--sp-4);
}
.section-body {
  font-size: var(--text-lg);
  color: var(--text-secondary);
  max-width: 560px;
}
.divider {
  height: 1px;
  background: var(--bg-border);
  border: none;
  margin: var(--sp-16) 0;
}
```

### 4.3 Buttons
```css
.btn {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-2);
  padding: 12px 28px;
  border-radius: var(--r-md);
  font-family: var(--font);
  font-size: var(--text-base);
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
  white-space: nowrap;
}
.btn-primary {
  background: var(--text-primary);
  color: var(--bg-base);
}
.btn-primary:hover {
  opacity: 0.88;
  transform: translateY(-2px);
}
.btn-outline {
  background: transparent;
  color: var(--text-primary);
  border: 1px solid var(--bg-border-bright);
}
.btn-outline:hover {
  background: var(--bg-elevated);
  border-color: rgba(232,234,240,0.3);
}
.btn-sm {
  padding: 8px 18px;
  font-size: var(--text-sm);
}
.btn-lg {
  padding: 16px 40px;
  font-size: var(--text-lg);
}
```

### 4.4 Scroll Reveal Animations
```css
.reveal {
  opacity: 0;
  transform: translateY(28px);
  transition: opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1),
              transform 0.75s cubic-bezier(0.16, 1, 0.3, 1);
}
.reveal.visible { opacity: 1; transform: translateY(0); }
.reveal-left { opacity: 0; transform: translateX(-28px); transition: opacity 0.75s cubic-bezier(0.16,1,0.3,1), transform 0.75s cubic-bezier(0.16,1,0.3,1); }
.reveal-left.visible { opacity: 1; transform: translateX(0); }
.reveal-right { opacity: 0; transform: translateX(28px); transition: opacity 0.75s cubic-bezier(0.16,1,0.3,1), transform 0.75s cubic-bezier(0.16,1,0.3,1); }
.reveal-right.visible { opacity: 1; transform: translateX(0); }

@keyframes revealUp {
  to { opacity: 1; transform: translateY(0); }
}
@keyframes fadeIn {
  to { opacity: 1; }
}
```

### 4.5 Navigation
```css
/* Navbar */
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 0 var(--sp-6);
  height: 68px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: background 0.3s ease, border-color 0.3s ease;
  border-bottom: 1px solid transparent;
}
.nav.scrolled {
  background: rgba(13, 21, 32, 0.95);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom-color: var(--bg-border);
}
.nav-logo img { height: 34px; width: auto; }
.nav-links {
  display: flex;
  align-items: center;
  gap: var(--sp-8);
  list-style: none;
}
.nav-links a {
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--text-secondary);
  transition: color 0.2s ease;
}
.nav-links a:hover,
.nav-links a.active { color: var(--text-primary); }
.nav-cta { margin-left: var(--sp-4); }

/* Mobile hamburger */
.nav-hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  cursor: pointer;
  padding: var(--sp-2);
}
.nav-hamburger span {
  display: block;
  width: 22px;
  height: 2px;
  background: var(--text-primary);
  border-radius: 2px;
  transition: all 0.3s ease;
}

/* Mobile menu overlay */
.nav-mobile {
  display: none;
  position: fixed;
  inset: 0;
  background: var(--bg-base);
  z-index: 999;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--sp-8);
}
.nav-mobile.open { display: flex; }
.nav-mobile a {
  font-size: var(--text-3xl);
  font-weight: 700;
  color: var(--text-secondary);
  transition: color 0.2s;
}
.nav-mobile a:hover { color: var(--text-primary); }

@media (max-width: 768px) {
  .nav-links, .nav-cta { display: none; }
  .nav-hamburger { display: flex; }
}
```

### 4.6 Footer
```css
.footer {
  background: var(--bg-base);
  border-top: 1px solid var(--bg-border);
  padding: var(--sp-16) 0 0;
}
.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: var(--sp-12);
  padding-bottom: var(--sp-12);
}
.footer-brand img { height: 30px; margin-bottom: var(--sp-4); }
.footer-brand p {
  font-size: var(--text-sm);
  color: var(--text-muted);
  max-width: 280px;
  line-height: 1.7;
}
.footer-social {
  display: flex;
  gap: var(--sp-3);
  margin-top: var(--sp-6);
}
.footer-social a {
  width: 36px;
  height: 36px;
  border: 1px solid var(--bg-border);
  border-radius: var(--r-md);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}
.footer-social a:hover {
  border-color: var(--bg-border-bright);
  background: var(--bg-elevated);
}
.footer-social svg { width: 16px; height: 16px; color: var(--text-secondary); }
.footer-col h4 {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--sp-4);
  letter-spacing: 0.05em;
}
.footer-col ul { list-style: none; display: flex; flex-direction: column; gap: var(--sp-3); }
.footer-col ul a {
  font-size: var(--text-sm);
  color: var(--text-muted);
  transition: color 0.2s;
}
.footer-col ul a:hover { color: var(--text-secondary); }
.footer-bottom {
  border-top: 1px solid var(--bg-border);
  padding: var(--sp-6) 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.footer-bottom p { font-size: var(--text-xs); color: var(--text-muted); }

@media (max-width: 768px) {
  .footer-grid { grid-template-columns: 1fr; gap: var(--sp-10); }
  .footer-bottom { flex-direction: column; gap: var(--sp-3); text-align: center; }
}
```

### 4.7 WhatsApp Floating Bubble
```css
.wa-bubble {
  position: fixed;
  bottom: 32px;
  right: 32px;
  z-index: 998;
  width: 56px;
  height: 56px;
  background: var(--bg-elevated);
  border: 1px solid rgba(232,234,240,0.12);
  border-radius: var(--r-full);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  animation: floatBubble 3s ease-in-out infinite;
  transition: transform 0.2s ease, border-color 0.2s ease;
}
.wa-bubble:hover {
  transform: scale(1.1);
  border-color: rgba(232,234,240,0.25);
  animation-play-state: paused;
}
.wa-bubble::after {
  content: '';
  position: absolute;
  inset: -6px;
  border: 1px solid rgba(232,234,240,0.08);
  border-radius: var(--r-full);
  animation: bubblePulse 3s ease-out infinite;
}
.wa-bubble svg { width: 24px; height: 24px; fill: var(--text-primary); }

@keyframes floatBubble {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-8px); }
}
@keyframes bubblePulse {
  0%   { opacity: 0.5; transform: scale(1); }
  100% { opacity: 0; transform: scale(1.5); }
}
```

### 4.8 Quote Modal
```css
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(13,21,32,0.85);
  backdrop-filter: blur(12px);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--sp-4);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
}
.modal-overlay.open {
  opacity: 1;
  pointer-events: all;
}
.modal {
  background: var(--bg-surface);
  border: 1px solid var(--bg-border);
  border-radius: var(--r-xl);
  padding: var(--sp-10);
  width: 100%;
  max-width: 520px;
  max-height: 90vh;
  overflow-y: auto;
  transform: translateY(20px);
  transition: transform 0.3s cubic-bezier(0.16,1,0.3,1);
  box-shadow: var(--shadow-modal);
}
.modal-overlay.open .modal { transform: translateY(0); }
.modal-close {
  position: absolute;
  top: var(--sp-4);
  right: var(--sp-4);
  background: var(--bg-elevated);
  border: 1px solid var(--bg-border);
  border-radius: var(--r-full);
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--text-secondary);
  font-size: 1.2rem;
  transition: all 0.2s;
}
.modal-close:hover { background: var(--bg-border-bright); color: var(--text-primary); }
.modal h2 { font-size: var(--text-2xl); font-weight: 700; margin-bottom: var(--sp-2); }
.modal > p { color: var(--text-secondary); font-size: var(--text-sm); margin-bottom: var(--sp-8); }
.form-group { margin-bottom: var(--sp-4); }
.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  background: var(--bg-elevated);
  border: 1px solid var(--bg-border);
  border-radius: var(--r-md);
  padding: 12px 16px;
  color: var(--text-primary);
  font-family: var(--font);
  font-size: var(--text-base);
  transition: border-color 0.2s;
  outline: none;
}
.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: rgba(232,234,240,0.3);
}
.form-group select { appearance: none; cursor: pointer; }
.form-group textarea { resize: vertical; min-height: 100px; }
.form-group input::placeholder,
.form-group textarea::placeholder { color: var(--text-muted); }
.form-group select option { background: var(--bg-elevated); }
.form-submit {
  width: 100%;
  padding: 14px;
  font-size: var(--text-base);
  font-weight: 600;
  margin-top: var(--sp-4);
}
```

---

## 5. GLOBAL JS (js/global.js)

```javascript
// Scroll reveal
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
```

---

## 6. HTML TEMPLATE — ALL PAGES USE THIS SHELL

Every HTML file follows this exact structure. Change title, body class, page-specific CSS/JS links, and content only:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Quantum Leaf Software — [Page Name]</title>
  <meta name="description" content="Quantum Leaf Software — AI-powered websites, intelligent chatbots, and custom software for businesses across Africa and the Gulf. Delivered in days, not months.">
  <meta name="keywords" content="web design Zambia, AI chatbot Dubai, business website UAE, software development Africa, web development Lusaka, chatbot Saudi Arabia">
  <meta property="og:title" content="Quantum Leaf Software">
  <meta property="og:description" content="We Build Digital Systems That Work While You Sleep.">
  <meta property="og:image" content="assets/images/logo-dark.png">
  <meta property="og:url" content="https://quantumleafsoftwarezm.com">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="canonical" href="https://quantumleafsoftwarezm.com">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/global.css">
  <link rel="stylesheet" href="css/[page].css">
  <!-- GA4 ID goes here -->
</head>
<body class="page-[name]">

  <!-- Navigation -->
  <nav class="nav">
    <div class="container" style="display:flex;align-items:center;justify-content:space-between;width:100%;">
      <a href="index.html" class="nav-logo">
        <img src="assets/images/logo-dark.png" alt="Quantum Leaf Software">
      </a>
      <ul class="nav-links">
        <li><a href="index.html">Home</a></li>
        <li><a href="services.html">Services</a></li>
        <li><a href="portfolio.html">Portfolio</a></li>
        <li><a href="about.html">About</a></li>
        <li><a href="contact.html">Contact</a></li>
      </ul>
      <button class="btn btn-outline btn-sm nav-cta" data-modal="quote">Get a Quote</button>
      <div class="nav-hamburger">
        <span></span><span></span><span></span>
      </div>
    </div>
  </nav>

  <!-- Mobile Nav -->
  <div class="nav-mobile">
    <button class="nav-mobile-close btn btn-outline btn-sm" style="position:absolute;top:24px;right:24px;">✕</button>
    <a href="index.html">Home</a>
    <a href="services.html">Services</a>
    <a href="portfolio.html">Portfolio</a>
    <a href="about.html">About</a>
    <a href="contact.html">Contact</a>
    <button class="btn btn-primary" data-modal="quote">Get a Free Quote</button>
  </div>

  <!-- PAGE CONTENT GOES HERE -->
  <main>
    <!-- [page-specific sections] -->
  </main>

  <!-- Footer -->
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <img src="assets/images/logo-dark.png" alt="Quantum Leaf Software">
          <p>AI-powered software agency building digital systems that generate results for businesses across Africa and the Gulf.</p>
          <div class="footer-social">
            <!-- WhatsApp -->
            <a href="https://wa.me/260978778123" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            </a>
            <!-- Instagram -->
            <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
            <!-- LinkedIn -->
            <a href="#" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <!-- TikTok -->
            <a href="#" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>
            </a>
          </div>
        </div>
        <div class="footer-col">
          <h4>Pages</h4>
          <ul>
            <li><a href="index.html">Home</a></li>
            <li><a href="services.html">Services</a></li>
            <li><a href="portfolio.html">Portfolio</a></li>
            <li><a href="about.html">About</a></li>
            <li><a href="contact.html">Contact</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Contact</h4>
          <ul>
            <li><a href="https://wa.me/260978778123" target="_blank">WhatsApp Us</a></li>
            <li><a href="contact.html">Get a Quote</a></li>
            <li><a href="#">Chester House, 5th Floor</a></li>
            <li><a href="#">Cairo Road, Lusaka</a></li>
            <li><a href="#">Zambia</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>Quantum Leaf Software © 2026. Registered in Zambia — PACRA No. 320261062100. All rights reserved.</p>
        <p>Built with precision. Delivered with purpose.</p>
      </div>
    </div>
  </footer>

  <!-- WhatsApp Floating Bubble -->
  <a href="https://wa.me/260978778123?text=Hi%20Quantum%20Leaf%2C%20I%20would%20like%20to%20discuss%20a%20project." 
     target="_blank" rel="noopener noreferrer" class="wa-bubble" aria-label="Chat on WhatsApp">
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  </a>

  <!-- Quote Modal -->
  <div class="modal-overlay">
    <div class="modal" style="position:relative;">
      <button class="modal-close">✕</button>
      <h2>Get a Free Quote</h2>
      <p>Tell us about your project and we'll respond on WhatsApp within 2 hours.</p>
      <form id="quote-form">
        <div class="form-group"><input type="text" name="name" placeholder="Full Name" required></div>
        <div class="form-group"><input type="text" name="business" placeholder="Business Name" required></div>
        <div class="form-group"><input type="text" name="country" placeholder="Country" required></div>
        <div class="form-group">
          <select name="service" required>
            <option value="">Service Required</option>
            <option>Business Website</option>
            <option>Landing Page</option>
            <option>AI Chatbot</option>
            <option>Web Application</option>
            <option>SEO Setup</option>
            <option>Business Automation</option>
          </select>
        </div>
        <div class="form-group">
          <select name="budget" required>
            <option value="">Estimated Budget</option>
            <option>Under $500</option>
            <option>$500–$1,500</option>
            <option>$1,500–$3,000</option>
            <option>$3,000+</option>
          </select>
        </div>
        <div class="form-group"><textarea name="details" placeholder="Tell us about your project" rows="4" required></textarea></div>
        <button type="submit" class="btn btn-primary form-submit">Send via WhatsApp →</button>
      </form>
    </div>
  </div>

  <script src="js/global.js"></script>
  <script src="js/[page].js"></script>
</body>
</html>
```

---

## 7. INDEX.HTML SECTIONS (HOME PAGE)

### Hero Section
```html
<section class="hero">
  <video class="hero-video" autoplay muted loop playsinline>
    <source src="assets/videos/hero-video.mp4" type="video/mp4">
  </video>
  <div class="hero-overlay"></div>
  <div class="hero-bg-gradient"></div>
  <!-- Floating geometric shapes -->
  <div class="hero-shapes">
    <div class="shape shape-1"></div>
    <div class="shape shape-2"></div>
    <div class="shape shape-3"></div>
  </div>
  <div class="container hero-content">
    <span class="eyebrow reveal">AI-Powered Software Agency</span>
    <h1 class="hero-headline reveal">We Build Digital Systems<br>That Work While You Sleep.</h1>
    <p class="hero-sub reveal">AI-powered websites, intelligent chatbots, and custom software —<br>delivered in days, not months.</p>
    <div class="hero-cta reveal">
      <button class="btn btn-primary btn-lg" data-modal="quote">Get a Free Quote</button>
      <a href="portfolio.html" class="btn btn-outline btn-lg">View Our Work →</a>
    </div>
  </div>
  <div class="hero-scroll-indicator">
    <div class="scroll-arrow"></div>
  </div>
</section>
```

CSS for hero:
```css
.hero {
  position: relative;
  height: 100vh;
  min-height: 700px;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: var(--bg-base);
}
.hero-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.12;
  z-index: 0;
}
.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(13,21,32,0.3) 0%, rgba(13,21,32,0.85) 100%);
  z-index: 1;
}
.hero-bg-gradient {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse 80% 60% at 50% 0%, rgba(232,234,240,0.06) 0%, transparent 70%);
  z-index: 2;
  animation: morphGradient 12s ease-in-out infinite;
}
@keyframes morphGradient {
  0%,100% { opacity: 0.6; transform: scale(1); }
  50%      { opacity: 1; transform: scale(1.05); }
}
.hero-shapes { position: absolute; inset: 0; z-index: 2; pointer-events: none; }
.shape {
  position: absolute;
  border: 1px solid rgba(232,234,240,0.04);
  border-radius: var(--r-xl);
}
.shape-1 { width: 400px; height: 400px; top: 10%; right: 5%; transform: rotate(15deg); animation: rotateShape 30s linear infinite; }
.shape-2 { width: 200px; height: 200px; bottom: 20%; left: 8%; transform: rotate(-10deg); animation: rotateShape 25s linear infinite reverse; }
.shape-3 { width: 120px; height: 120px; top: 30%; left: 15%; animation: rotateShape 20s linear infinite; }
@keyframes rotateShape { to { transform: rotate(360deg); } }
.hero-content {
  position: relative;
  z-index: 3;
  text-align: center;
  padding-top: 68px;
}
.hero-headline {
  font-size: var(--text-hero);
  font-weight: 800;
  line-height: 1.08;
  color: var(--text-primary);
  margin: var(--sp-4) 0;
}
.hero-sub {
  font-size: clamp(1rem, 2vw, 1.2rem);
  color: var(--text-secondary);
  margin-bottom: var(--sp-10);
  line-height: 1.7;
}
.hero-cta {
  display: flex;
  gap: var(--sp-4);
  justify-content: center;
  flex-wrap: wrap;
}
.hero-scroll-indicator {
  position: absolute;
  bottom: var(--sp-8);
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
}
.scroll-arrow {
  width: 20px;
  height: 20px;
  border-right: 2px solid var(--text-muted);
  border-bottom: 2px solid var(--text-muted);
  transform: rotate(45deg);
  animation: bounceDown 2s ease-in-out infinite;
}
@keyframes bounceDown {
  0%,100% { transform: rotate(45deg) translateY(0); }
  50%      { transform: rotate(45deg) translateY(6px); }
}
```

### Client Marquee Strip
```html
<section class="marquee-strip">
  <div class="marquee-label">TRUSTED BY</div>
  <div class="marquee-track">
    <div class="marquee-content">
      <span>The Custom ZM</span>
      <span class="dot">·</span>
      <span>Mila Innovations</span>
      <span class="dot">·</span>
      <span>Mwakas Cakes</span>
      <span class="dot">·</span>
      <span>Paul Electronics</span>
      <span class="dot">·</span>
      <span>The Custom ZM</span>
      <span class="dot">·</span>
      <span>Mila Innovations</span>
      <span class="dot">·</span>
      <span>Mwakas Cakes</span>
      <span class="dot">·</span>
      <span>Paul Electronics</span>
      <span class="dot">·</span>
    </div>
  </div>
</section>
```

CSS:
```css
.marquee-strip {
  background: var(--bg-surface);
  border-top: 1px solid var(--bg-border);
  border-bottom: 1px solid var(--bg-border);
  padding: 18px 0;
  display: flex;
  align-items: center;
  gap: var(--sp-8);
  overflow: hidden;
}
.marquee-label {
  font-size: var(--text-xs);
  color: var(--text-muted);
  letter-spacing: 0.15em;
  white-space: nowrap;
  padding-left: var(--sp-6);
  flex-shrink: 0;
}
.marquee-track { flex: 1; overflow: hidden; }
.marquee-content {
  display: flex;
  align-items: center;
  gap: var(--sp-6);
  animation: marqueeScroll 20s linear infinite;
  width: max-content;
}
.marquee-content span {
  font-size: var(--text-sm);
  color: var(--text-muted);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
}
.marquee-content .dot { color: var(--text-faint); }
.marquee-track:hover .marquee-content { animation-play-state: paused; }
@keyframes marqueeScroll {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
```

### Stats Section
```html
<section class="stats section">
  <div class="container">
    <div class="stats-grid">
      <div class="stat-item reveal">
        <span class="stat-number" data-target="6" data-suffix="+">0+</span>
        <span class="stat-label">Projects Delivered</span>
      </div>
      <div class="stat-divider"></div>
      <div class="stat-item reveal">
        <span class="stat-number" data-target="4" data-suffix="+">0+</span>
        <span class="stat-label">Happy Clients</span>
      </div>
      <div class="stat-divider"></div>
      <div class="stat-item reveal">
        <span class="stat-number" data-target="100" data-suffix="%">0%</span>
        <span class="stat-label">Delivery Rate</span>
      </div>
    </div>
  </div>
</section>
```

### Services Overview (6 cards)
Build all 6 service cards with these exact services and descriptions from spec:
1. Business Websites
2. Landing Pages
3. AI Chatbots
4. Web Applications & SaaS
5. SEO and GEO Optimization
6. Business Automation

Each card has: icon SVG, title, 2-line description, "Learn More →" link to services.html

### Live AI Chatbot Demo
```html
<section class="chatbot-section section">
  <div class="container">
    <div class="chatbot-grid">
      <div class="chatbot-text reveal-left">
        <span class="eyebrow">Live Demo</span>
        <h2 class="section-title">Try Our AI Right Now</h2>
        <p class="section-body">This is the same intelligent AI we build into your business. Type anything in English or Arabic and see it respond instantly.</p>
        <p class="chatbot-note">Powered by Gemini AI · Responds in seconds</p>
      </div>
      <div class="chatbot-widget reveal-right">
        <div class="chat-window">
          <div class="chat-header">
            <div class="chat-status-dot"></div>
            <span>Quantum Leaf AI</span>
            <span class="chat-online">Online</span>
          </div>
          <div class="chat-messages" id="chat-messages">
            <div class="message bot">
              <div class="message-bubble">مرحباً! Hello! I'm the Quantum Leaf AI assistant. How can I help your business today?</div>
            </div>
          </div>
          <div class="chat-input-bar">
            <input type="text" id="chat-input" placeholder="Ask anything about our services...">
            <button id="chat-send" class="btn btn-primary btn-sm">Send</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
```

### Testimonials (4 cards in 2x2 grid)
Build all 4 testimonials from spec with placeholder avatar circles.

### CTA Banner
Full width CTA section before footer.

---

## 8. SERVICES PAGE — services.html

Mini hero (50vh) then 6 service sections alternating layout.
Each service section: text side + animated platform demo side.
Build all 6 platform demos as pure HTML/CSS/JS animated interfaces:

Demo 1 — Browser frame showing a website building itself (navbar → hero → sections → footer, loops 8s)
Demo 2 — Phone frame showing landing page with pulsing CTA (loops 7s)
Demo 3 — Chat window with scripted conversation looping (AI books appointment, loops 12s)
Demo 4 — Dashboard frame with counting stats and updating table (loops 10s)
Demo 5 — Search results mockup showing client appearing at position 1 (loops 9s)
Demo 6 — Workflow automation diagram with nodes lighting up sequentially (loops 10s)

All demos: dark background, off-white elements, no external colors.

---

## 9. PORTFOLIO PAGE — portfolio.html

Mini hero then 2x2 grid of portfolio cards.
Each card:
- Top: image area with placeholder dark frame + client initials
- Bottom: client name, owner, service tag, "View Live Site →" button
- Image tag uses exact filename from assets/images/portfolio/ folder
- Design allows real screenshot to replace placeholder with zero layout change

Clients:
1. The Custom ZM — Kusambo Bwanausi — Business Website — thecustomzm.jpg
2. Mila Innovations — Joe Mulenga — Web Application — mila-innovations.jpg
3. Mwakas Cakes — Mwaka Namukoonda — Business Website + Landing Page — mwakas-cakes.jpg
4. Paul Electronics — Paul Sichamba — Business Website — paul-electronics.jpg

---

## 10. ABOUT PAGE — about.html

Mini hero then:
- Company story (3 sentences from spec exactly)
- Founders section (Kunsinjo + Kusambo, placeholder circular photos)
- PACRA certificate section (image: assets/images/pacra-certificate.jpg, max-width 400px)
- Registration details: PACRA No. 320261062100, Chester House address
- Values section (3 cards: Speed, Precision, Partnership)

---

## 11. CONTACT PAGE — contact.html

Mini hero then two column contact layout:
Left: WhatsApp button (primary CTA), address, response time note
Right: Inline quote form (same as modal but inline)

---

## 12. CHATBOT JS (js/chatbot.js)

```javascript
const GEMINI_API_KEY = 'REPLACE_WITH_YOUR_GEMINI_API_KEY';
const SYSTEM_PROMPT = 'You are a helpful AI assistant for Quantum Leaf Software, a web development and AI automation agency based in Zambia serving businesses in Africa and the Gulf. Answer questions about our services: Business Websites, Landing Pages, AI Chatbots, Web Applications, SEO & GEO Optimization, and Business Automation. Be concise, professional, and helpful. If asked about pricing, say "We offer competitive pricing tailored to your project. Use the Get a Quote button to send us your requirements and we will respond within 2 hours on WhatsApp." Never mention competitors.';

async function sendChatMessage(userMessage) {
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            { role: 'user', parts: [{ text: userMessage }] }
          ],
          systemInstruction: {
            parts: [{ text: SYSTEM_PROMPT }]
          },
          generationConfig: {
            maxOutputTokens: 300,
            temperature: 0.7
          }
        })
      }
    );
    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    return 'Sorry, I encountered an error. Please reach out to us on WhatsApp directly.';
  }
}

// Chat interface logic
const chatInput = document.getElementById('chat-input');
const chatSend = document.getElementById('chat-send');
const chatMessages = document.getElementById('chat-messages');

function addMessage(text, type) {
  const div = document.createElement('div');
  div.className = `message ${type}`;
  div.innerHTML = `<div class="message-bubble">${text}</div>`;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function addTypingIndicator() {
  const div = document.createElement('div');
  div.className = 'message bot typing';
  div.id = 'typing-indicator';
  div.innerHTML = '<div class="message-bubble"><span class="dot"></span><span class="dot"></span><span class="dot"></span></div>';
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTypingIndicator() {
  const indicator = document.getElementById('typing-indicator');
  if (indicator) indicator.remove();
}

async function handleSend() {
  const msg = chatInput.value.trim();
  if (!msg) return;
  chatInput.value = '';
  chatSend.disabled = true;
  addMessage(msg, 'user');
  addTypingIndicator();
  const reply = await sendChatMessage(msg);
  removeTypingIndicator();
  addMessage(reply, 'bot');
  chatSend.disabled = false;
  chatInput.focus();
}

if (chatSend) chatSend.addEventListener('click', handleSend);
if (chatInput) {
  chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  });
}
```

---

## 13. BUILD ORDER — FOLLOW EXACTLY

Build these files in this exact order. Complete each file fully before moving to the next.

1.  css/global.css          ← Full design system, all components
2.  js/global.js            ← All global JS
3.  index.html              ← Complete home page
4.  css/home.css            ← All home page styles
5.  js/home.js              ← Stats counter, marquee animation
6.  js/chatbot.js           ← Gemini chatbot
7.  services.html           ← Complete services page
8.  css/services.css        ← All services styles
9.  js/services.js          ← All 6 platform demo animations
10. portfolio.html          ← Complete portfolio page
11. css/portfolio.css       ← Portfolio styles
12. js/portfolio.js         ← Portfolio effects
13. about.html              ← Complete about page
14. css/about.css           ← About styles
15. js/about.js             ← About animations
16. contact.html            ← Complete contact page
17. css/contact.css         ← Contact styles
18. js/contact.js           ← Contact form redirect
19. vercel.json             ← Already exists, confirm it is correct

BUILD ALL 19 FILES. DO NOT STOP. DO NOT ASK QUESTIONS.
EVERY PLACEHOLDER IS DESIGNED SO REAL CONTENT REPLACES IT WITH ZERO REDESIGN.
