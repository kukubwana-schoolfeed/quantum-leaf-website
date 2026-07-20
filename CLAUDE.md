# ================================================================
# ⚠ v2 RETROFIT OVERRIDE — JULY 2026 — READ THIS BLOCK FIRST
# Supersedes anything below it that conflicts. The original master
# file follows in full and remains law where not contradicted.
# ================================================================

## O1. BRAND ACCENT IS NOW BLUE — green is retired
Replace the accent-related tokens in css/global.css with exactly:
```css
--accent:           #4088F5;
--accent-bright:    #66A3FF;
--accent-dim:       rgba(64, 136, 245, 0.15);
--accent-glow:      rgba(64, 136, 245, 0.25);
--border-accent:    rgba(64, 136, 245, 0.25);
--status-online:    #4ADE80;   /* chatbot "online" dot ONLY */

--gradient-hero:    radial-gradient(ellipse 80% 60% at 50% 0%, rgba(64,136,245,0.08) 0%, transparent 70%);
--gradient-glow:    radial-gradient(ellipse 60% 40% at 50% 50%, rgba(64,136,245,0.10) 0%, transparent 70%);
```
(--gradient-card and --gradient-section unchanged.) Derivation: hue 216° sampled from the logo's own navy (#121821), lifted for contrast against --bg-base — same family as the logo, brighter shade so the brand colour stays prominent. `#4ADE80` may appear in the codebase in exactly one place: the --status-online token definition. Any other green (hex or rgba 74,222,128) is a bug. Hover/active states may use --accent-bright.

## O2. LOGO & IDENTITY
- Nav + footer logo is now `<img src="assets/images/logo.webp" alt="Quantum Leaf Software">` (759×160, transparent) rendered ~36–40px tall in the nav. The `logoCanvas` element and all its drawing JS in js/global.js are DELETED.
- Every page `<head>`: `<link rel="icon" type="image/png" href="assets/images/favicon.png">`
- Every page: og:image → `assets/images/og-image.png` plus og:image:width 1200 / og:image:height 630.

## O3. ASSET MANIFEST — new files (already in assets/), old counterparts deleted after refs update
| New file | Replaces |
|---|---|
| images/logo.webp | logoCanvas + logo.png + "logo 2.png" |
| images/favicon.png | — (new) |
| images/og-image.png | old og:image logo ref |
| images/founder-photo.webp (900×1125) | broken ref founder-photo.jpg / file "founder photo.png" |
| images/kusambo.webp (900×900) | kusambo.jpg |
| images/pacra-certificate.webp (724×1024) | "pacra certificate.jpg" |
| images/portfolio/thecustomzm.webp (1400×933) | thecustomzm.jpg.jpg |
| images/portfolio/mila-innovations.webp (1400×933) | mila-innovations.jpg.jpg |
| images/portfolio/mwakas-cakes.webp (1400×933) | mwakas-cakes.jpg.jpg |
| images/portfolio/paul-electronics.webp (1400×2100) | paul-electronics.jpg.jpg |
| videos/hero-video.mp4 (1.9 MB, 1600w) | hero-video.mp4.mp4 (8 MB) |
| videos/hero-poster.webp | — (new) |

FILENAME LAW: no spaces, no double extensions, ever again.

## O4. PERFORMANCE LAW
- Hero video tag: `autoplay muted loop playsinline preload="none" poster="assets/videos/hero-poster.webp"`.
- Geist loads exactly `wght@400;600;800` on every page. Where CSS used 300/500/700/900, substitute the nearest kept weight.
- All below-fold images `loading="lazy"`. Animate only transform and opacity.

## O5. ANIMATION LAW — the "alive" doctrine
- Every services-page platform demo is a GSAP timeline gated by ScrollTrigger: plays on entering the viewport, PAUSES fully off-screen, loops with `repeatDelay: 2.5` or more, resets gracefully (fade, never a hard snap). Free-running infinite CSS loops and setInterval demo loops are banned.
- GSAP + ScrollTrigger CDN scripts load on services.html as well as index.html.
- Global reduced-motion: a `@media (prefers-reduced-motion: reduce)` block stops marquee / float / pulse / demo keyframes, and a JS guard skips GSAP timelines and sets finished states instead.

## O6. PORTFOLIO IS LIVE
Real client screenshots now exist in the manifest. Portfolio joins the nav (between Services and About) on all pages, desktop and mobile menus; portfolio.html uses the .webp names.

## O7. SECURITY LAW
- The git remote URL is `https://github.com/kukubwana-schoolfeed/quantum-leaf-website.git` — plain, no embedded credentials, ever.
- GEMINI_API_KEY lives only in Vercel environment variables (already correct in api/chat.js). No key, token, or secret ever enters a tracked file.

## O8. FOOTER
The three placeholder `#` social links are deleted until real profiles exist. The WhatsApp link stays.

# ================== END v2 OVERRIDE — ORIGINAL MASTER FILE FOLLOWS ==================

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

Founder: Kunsinjo Bwanausi — Title: "Founder"
Co-Founder: Kusambo Bwanausi — Title: "Co-Founder"
Founder bio (use exactly, About page):
"Kunsinjo Bwanausi is the Founder of Quantum Leaf Software, a PACRA-registered software and web development agency based in Lusaka, Zambia. A self-taught developer, he built the company from the ground up — with no family background in business to draw on — driven by a conviction that world-class technology should be built in Africa, not just consumed from it. That conviction traces back to his grandfather, Augustine Bwanausi, a Malawian freedom fighter and politician whose lifelong work for African self-determination still shapes how he approaches building: with purpose, independence, and an eye on continental impact. Beyond Quantum Leaf, he has built and deployed Quantum Nexus, a multi-tenant AI business operating system, and grown The Custom ZM into a fully indexed digital presence — proof of the same engineering discipline he brings to every project. Kunsinjo continues studying Business Administration at UNILUS, sharpening the same discipline that built the company in the first place."
Asset: founder-photo.jpg (real photo, not placeholder)
Asset: kusambo.jpg (real photo, not placeholder)
DO NOT use "Founder and CEO" anywhere — title is "Founder" only.
DO NOT show "Powered by Gemini AI" wording anywhere on the chatbot demo.

PORTFOLIO — ON HOLD. Do not render the portfolio grid or nav link until real client screenshots are supplied.
Build the page/section but wrap it in a comment block or `display:none` until told to enable it.
Clients (for when enabled): The Custom ZM, Mila Innovations, Mwakas Cakes, Paul Electronics — see Section 9.

---

## 2. PAGES TO BUILD

Build all 5 HTML files plus all 7 CSS files plus all 8 JS files plus 1 serverless function:

index.html      → Home page
services.html   → Services page
portfolio.html  → Portfolio page (build, but hidden — see Section 1)
about.html      → About page
contact.html    → Contact page

css/global.css      → Design system, nav, footer, WhatsApp bubble, modal, animations
css/home.css        → Hero, marquee, stats, services overview, chatbot demo, testimonials, CTA banner
css/services.css    → Services detail sections, platform demos
css/portfolio.css   → Portfolio grid, cards
css/about.css       → Founders, story, PACRA cert, values
css/contact.css     → Contact split layout, form

js/global.js        → Scroll reveal observer, nav scroll effect, modal open/close, mobile menu
js/gsap-enhance.js  → ADDED. Hero headline word-stagger + service card stagger-in. Purely additive, loaded after global.js.
js/home.js          → Counter animation (fires ONCE, see 7.3), client marquee, chatbot interface
js/services.js      → Platform demo animations (6 demos, see Section 8 — full code given, not prose)
js/portfolio.js     → Portfolio card hover effects
js/about.js         → PACRA section reveal, values stagger
js/contact.js       → Quote form WhatsApp redirect
js/chatbot.js       → Calls /api/chat — NEVER calls Gemini directly from the browser (see Section 12)
api/chat.js         → Vercel serverless function. Holds GEMINI_API_KEY server-side. Calls gemini-flash-lite-latest.

---

## 3. DESIGN SYSTEM

### 3.1 Colors — DARK BASE + OFF-WHITE TEXT + ONE LEAF-GREEN ACCENT. NO OTHER COLORS.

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

  /* ONE supporting accent — leaf-green. This is the ONLY hue in the palette.
     Use ONLY for: primary CTA buttons, link/nav hover + active state,
     the leaf mark, card hover-glow (spotlight effect), dividers between
     major sections, and form focus states.
     NEVER use for body text, large fills, or more than one element type
     per screen at a time. Restraint is the point — one color, used with
     intent, not decoration spread everywhere. */
  --accent:        #4ADE80;
  --accent-dim:     rgba(74, 222, 128, 0.15);
  --accent-glow:    rgba(74, 222, 128, 0.25);
  --border-accent:  rgba(74, 222, 128, 0.25);
}
```

Gradients — accent-tinted, not flat monochrome (this is why it read flat before — two non-hue colors have no actual color to gradient toward):
```css
--gradient-hero:    radial-gradient(ellipse 80% 60% at 50% 0%, rgba(74,222,128,0.08) 0%, transparent 70%);
--gradient-card:    linear-gradient(145deg, #1B2333 0%, #0D1520 100%);
--gradient-glow:    radial-gradient(ellipse 60% 40% at 50% 50%, rgba(74,222,128,0.10) 0%, transparent 70%);
--gradient-section: linear-gradient(180deg, #0D1520 0%, #1B2333 50%, #0D1520 100%);
```

### 3.2 Typography — UNCHANGED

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

### 3.3 Spacing — UNCHANGED scale. About page must NOT use --sp-32 between every block — see Section 10.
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

### 3.4 Radii & Shadows — UNCHANGED (note: --r-full already existed, .btn just wasn't using it — fixed in 4.3)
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

### 4.1 Reset and Base — UNCHANGED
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

::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: var(--bg-base); }
::-webkit-scrollbar-thumb { background: var(--bg-elevated); border-radius: 3px; }
```

### 4.2 Utility Classes — CHANGED: divider now accent-tinted, alternating section background added
```css
.container { max-width: 1200px; margin: 0 auto; padding: 0 var(--sp-6); }
.section { padding: var(--sp-24) 0; background: var(--bg-base); }
.section-alt { background: var(--bg-surface); }
/* Apply .section-alt to every other major section on a page (2nd, 4th, 6th...)
   so the page isn't one flat slab of --bg-base top to bottom. */
.section-sm { padding: var(--sp-16) 0; }
.text-muted { color: var(--text-muted); }
.text-secondary { color: var(--text-secondary); }
.eyebrow {
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--accent);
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
  background: var(--border-accent);
  border: none;
  margin: var(--sp-16) 0;
}
```

### 4.3 Buttons — CHANGED: pill shape, primary CTA uses the accent color
```css
.btn {
  display: inline-flex;
  align-items: center;
  gap: var(--sp-2);
  padding: 12px 28px;
  border-radius: var(--r-full);
  font-family: var(--font);
  font-size: var(--text-base);
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
  white-space: nowrap;
}
.btn-primary {
  background: var(--accent);
  color: var(--bg-base);
}
.btn-primary:hover {
  opacity: 0.88;
  transform: translateY(-2px);
  box-shadow: 0 8px 24px var(--accent-glow);
}
.btn-outline {
  background: transparent;
  color: var(--text-primary);
  border: 1px solid var(--bg-border-bright);
}
.btn-outline:hover {
  background: var(--bg-elevated);
  border-color: var(--border-accent);
}
.btn-sm {
  padding: 8px 18px;
  font-size: var(--text-sm);
}
.btn-lg {
  padding: 16px 40px;
  font-size: var(--text-lg);
}

/* ADDED — shimmer sweep, applied to EVERY button on the site, same effect
   everywhere, never a different effect per location. Converted from a
   21st.dev React/Tailwind component into plain CSS since this site has
   no build step. */
.btn-primary, .btn-outline {
  position: relative;
  overflow: hidden;
}
.btn-primary::after, .btn-outline::after {
  content: '';
  position: absolute;
  top: 0; left: -150%;
  width: 50%; height: 100%;
  background: linear-gradient(110deg, transparent, rgba(255,255,255,0.35), transparent);
  animation: shimmerSweep 2.8s infinite linear;
  pointer-events: none;
}
.btn-outline::after {
  background: linear-gradient(110deg, transparent, var(--accent-glow), transparent);
}
@keyframes shimmerSweep {
  to { left: 150%; }
}
```

### 4.4 Scroll Reveal Animations — UNCHANGED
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

@keyframes revealUp { to { opacity: 1; transform: translateY(0); } }
@keyframes fadeIn { to { opacity: 1; } }
```

### 4.5 Navigation — CHANGED: mobile menu inactive-text fix
```css
.nav {
  position: fixed;
  top: 0; left: 0; right: 0;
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
.nav-logo img { height: 34px; width: auto; background: transparent; }
.nav-links { display: flex; align-items: center; gap: var(--sp-8); list-style: none; }
.nav-links a { font-size: var(--text-sm); font-weight: 500; color: var(--text-secondary); transition: color 0.2s ease; }
.nav-links a:hover, .nav-links a.active { color: var(--accent); }
.nav-cta { margin-left: var(--sp-4); }

.nav-hamburger { display: none; flex-direction: column; gap: 5px; cursor: pointer; padding: var(--sp-2); }
.nav-hamburger span { display: block; width: 22px; height: 2px; background: var(--text-primary); border-radius: 2px; transition: all 0.3s ease; }

/* FIX: mobile menu links were unreadable (dimmed to text-secondary by default).
   Default is now full-brightness text-primary; ONLY the active/current page
   uses the accent color. Nothing is dimmed just for being "inactive." */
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
  color: var(--text-primary);
  transition: color 0.2s;
}
.nav-mobile a:hover, .nav-mobile a.active { color: var(--accent); }

@media (max-width: 768px) {
  .nav-links, .nav-cta { display: none; }
  .nav-hamburger { display: flex; }
}
```

### 4.5.1 Logo — CHANGED: removes the image-based logo entirely, fixes the dark-box bug at the root
```css
/* FIX for "logo dark box": stop depending on logo-dark.png for the nav/footer
   wordmark. CSS cannot fix a flattened PNG; this sidesteps the problem by
   not using that image at all for the text logo. The leaf SVG mark (already
   defined in Section 6) + plain text replace it. */
.nav-logo { display: flex; align-items: center; gap: 9px; font-family: 'Geist'; font-weight: 700; font-size: 1.05rem; color: var(--text-primary); }
.nav-logo .leaf-mark-sm { width: 20px; height: 24px; }
#logoCanvas { height: 24px; }
.footer-brand .wordmark { display: flex; align-items: center; gap: 9px; font-family: 'Geist'; font-weight: 700; font-size: 1.1rem; color: var(--text-primary); margin-bottom: var(--sp-4); }
.footer-brand .wordmark svg { width: 18px; height: 22px; }
```

Nav logo gets ONE hover detail — particle dissolve/reform on "Quantum Leaf" text, adapted from a 21st.dev canvas component into plain JS (the original was React; this site has no build step):
```javascript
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
```
Footer logo stays plain text + SVG, no canvas, no hover effect — one signature interaction lives in the nav only, not duplicated.

### 4.6 Footer — CHANGED: defensive transparent logo background, accent hover
```css
.footer {
  background: var(--bg-base);
  border-top: 1px solid var(--bg-border);
  padding: var(--sp-16) 0 0;
}
.footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: var(--sp-12); padding-bottom: var(--sp-12); }
.footer-brand p { font-size: var(--text-sm); color: var(--text-muted); max-width: 280px; line-height: 1.7; }
.footer-social { display: flex; gap: var(--sp-3); margin-top: var(--sp-6); }
.footer-social a {
  width: 36px; height: 36px;
  border: 1px solid var(--bg-border);
  border-radius: var(--r-md);
  display: flex; align-items: center; justify-content: center;
  transition: all 0.2s ease;
}
.footer-social a:hover { border-color: var(--border-accent); background: var(--accent-dim); }
.footer-social svg { width: 16px; height: 16px; color: var(--text-secondary); }
.footer-col h4 { font-size: var(--text-sm); font-weight: 600; color: var(--text-primary); margin-bottom: var(--sp-4); letter-spacing: 0.05em; }
.footer-col ul { list-style: none; display: flex; flex-direction: column; gap: var(--sp-3); }
.footer-col ul a { font-size: var(--text-sm); color: var(--text-muted); transition: color 0.2s; }
.footer-col ul a:hover { color: var(--accent); }
.footer-bottom { border-top: 1px solid var(--bg-border); padding: var(--sp-6) 0; display: flex; justify-content: space-between; align-items: center; }
.footer-bottom p { font-size: var(--text-xs); color: var(--text-muted); }

@media (max-width: 768px) {
  .footer-grid { grid-template-columns: 1fr; gap: var(--sp-10); }
  .footer-bottom { flex-direction: column; gap: var(--sp-3); text-align: center; }
}
```

### 4.7 WhatsApp Floating Bubble — UNCHANGED
```css
.wa-bubble {
  position: fixed; bottom: 32px; right: 32px; z-index: 998;
  width: 56px; height: 56px;
  background: var(--bg-elevated);
  border: 1px solid rgba(232,234,240,0.12);
  border-radius: var(--r-full);
  display: flex; align-items: center; justify-content: center;
  cursor: pointer;
  animation: floatBubble 3s ease-in-out infinite;
  transition: transform 0.2s ease, border-color 0.2s ease;
}
.wa-bubble:hover { transform: scale(1.1); border-color: var(--border-accent); animation-play-state: paused; }
.wa-bubble::after {
  content: ''; position: absolute; inset: -6px;
  border: 1px solid rgba(232,234,240,0.08);
  border-radius: var(--r-full);
  animation: bubblePulse 3s ease-out infinite;
}
.wa-bubble svg { width: 24px; height: 24px; fill: var(--text-primary); }

@keyframes floatBubble { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
@keyframes bubblePulse { 0% { opacity: 0.5; transform: scale(1); } 100% { opacity: 0; transform: scale(1.5); } }
```

### 4.8 Quote Modal — CHANGED: focus state uses accent
```css
.modal-overlay {
  position: fixed; inset: 0;
  background: rgba(13,21,32,0.85);
  backdrop-filter: blur(12px);
  z-index: 2000;
  display: flex; align-items: center; justify-content: center;
  padding: var(--sp-4);
  opacity: 0; pointer-events: none;
  transition: opacity 0.3s ease;
}
.modal-overlay.open { opacity: 1; pointer-events: all; }
.modal {
  background: var(--bg-surface);
  border: 1px solid var(--bg-border);
  border-radius: var(--r-xl);
  padding: var(--sp-10);
  width: 100%; max-width: 520px; max-height: 90vh; overflow-y: auto;
  transform: translateY(20px);
  transition: transform 0.3s cubic-bezier(0.16,1,0.3,1);
  box-shadow: var(--shadow-modal);
}
.modal-overlay.open .modal { transform: translateY(0); }
.modal-close {
  position: absolute; top: var(--sp-4); right: var(--sp-4);
  background: var(--bg-elevated);
  border: 1px solid var(--bg-border);
  border-radius: var(--r-full);
  width: 32px; height: 32px;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer; color: var(--text-secondary); font-size: 1.2rem;
  transition: all 0.2s;
}
.modal-close:hover { background: var(--bg-border-bright); color: var(--text-primary); }
.modal h2 { font-size: var(--text-2xl); font-weight: 700; margin-bottom: var(--sp-2); }
.modal > p { color: var(--text-secondary); font-size: var(--text-sm); margin-bottom: var(--sp-8); }
.form-group { margin-bottom: var(--sp-4); }
.form-group input, .form-group select, .form-group textarea {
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
.form-group input:focus, .form-group select:focus, .form-group textarea:focus { border-color: var(--border-accent); }
.form-group select { appearance: none; cursor: pointer; }
.form-group textarea { resize: vertical; min-height: 100px; }
.form-group input::placeholder, .form-group textarea::placeholder { color: var(--text-muted); }
.form-group select option { background: var(--bg-elevated); }
.form-submit { width: 100%; padding: 14px; font-size: var(--text-base); font-weight: 600; margin-top: var(--sp-4); }
```

---

## 5. GLOBAL JS (js/global.js) — UNCHANGED

```javascript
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

const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) { nav.classList.add('scrolled'); }
  else { nav.classList.remove('scrolled'); }
});

const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(link => {
  if (link.getAttribute('href') === currentPage) { link.classList.add('active'); }
});

const hamburger = document.querySelector('.nav-hamburger');
const mobileNav = document.querySelector('.nav-mobile');
const mobileClose = document.querySelector('.nav-mobile-close');
if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => mobileNav.classList.add('open'));
  if (mobileClose) mobileClose.addEventListener('click', () => mobileNav.classList.remove('open'));
}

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

### 5.1 GSAP enhancements (js/gsap-enhance.js) — ADDED, purely additive

NEW FILE. Does not modify global.js, home.js, or services.js. Only touches two
elements: the hero headline (remove the "reveal" class from `.hero-headline`
specifically so it isn't double-animated — leave "reveal" on the eyebrow,
sub-text, and CTA buttons exactly as they are, no GSAP needed there) and the
service cards (which had no animation defined before, so this is new
behavior, not a replacement of anything).

Service cards in Section 7.4 need these two class names added when built:
wrap the 6 cards in `<div class="services-grid">`, each card gets class
`service-card` (in addition to whatever else it already has).

```javascript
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
```

```css
.hero-headline .word { display: inline-block; }
```

---

## 6. HTML TEMPLATE — ALL PAGES USE THIS SHELL — UNCHANGED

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

  <nav class="nav">
    <div class="container" style="display:flex;align-items:center;justify-content:space-between;width:100%;">
      <a href="index.html" class="nav-logo" id="navLogo">
        <svg viewBox="0 0 200 240" class="leaf-mark-sm"><path fill="none" stroke="var(--accent)" stroke-width="6" d="M100,20 C150,40 180,100 150,160 C130,200 100,220 100,220 C100,220 70,200 50,160 C20,100 50,40 100,20 Z"/></svg>
        <canvas id="logoCanvas"></canvas>
      </a>
      <ul class="nav-links">
        <li><a href="index.html">Home</a></li>
        <li><a href="services.html">Services</a></li>
        <!-- Portfolio link stays OUT of nav until Section 1 hold is lifted -->
        <li><a href="about.html">About</a></li>
        <li><a href="contact.html">Contact</a></li>
      </ul>
      <button class="btn btn-outline btn-sm nav-cta" data-modal="quote">Get a Quote</button>
      <div class="nav-hamburger"><span></span><span></span><span></span></div>
    </div>
  </nav>

  <div class="nav-mobile">
    <button class="nav-mobile-close btn btn-outline btn-sm" style="position:absolute;top:24px;right:24px;">✕</button>
    <a href="index.html">Home</a>
    <a href="services.html">Services</a>
    <a href="about.html">About</a>
    <a href="contact.html">Contact</a>
    <button class="btn btn-primary" data-modal="quote">Get a Free Quote</button>
  </div>

  <main>
    <!-- [page-specific sections] -->
  </main>

  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="wordmark"><svg viewBox="0 0 200 240"><path fill="none" stroke="var(--accent)" stroke-width="6" d="M100,20 C150,40 180,100 150,160 C130,200 100,220 100,220 C100,220 70,200 50,160 C20,100 50,40 100,20 Z"/></svg>Quantum Leaf</div>
          <p>AI-powered software agency building digital systems that generate results for businesses across Africa and the Gulf.</p>
          <div class="footer-social">
            <a href="https://wa.me/260978778123" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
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

  <a href="https://wa.me/260978778123?text=Hi%20Quantum%20Leaf%2C%20I%20would%20like%20to%20discuss%20a%20project."
     target="_blank" rel="noopener noreferrer" class="wa-bubble" aria-label="Chat on WhatsApp">
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
  </a>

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
            <option>Business Website</option><option>Landing Page</option><option>AI Chatbot</option>
            <option>Web Application</option><option>SEO Setup</option><option>Business Automation</option>
          </select>
        </div>
        <div class="form-group">
          <select name="budget" required>
            <option value="">Estimated Budget</option>
            <option>Under $500</option><option>$500–$1,500</option><option>$1,500–$3,000</option><option>$3,000+</option>
          </select>
        </div>
        <div class="form-group"><textarea name="details" placeholder="Tell us about your project" rows="4" required></textarea></div>
        <button type="submit" class="btn btn-primary form-submit">Send via WhatsApp →</button>
      </form>
    </div>
  </div>

  <!-- ADDED — GSAP, purely additive, does not replace the existing .reveal
       system used everywhere else. Loaded before global.js so gsap-enhance.js
       can use it. -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
  <script src="js/global.js"></script>
  <script src="js/gsap-enhance.js"></script>
  <script src="js/[page].js"></script>
</body>
</html>
```

---

## 7. INDEX.HTML SECTIONS (HOME PAGE)

### 7.1 Hero Section — UNCHANGED
```html
<section class="hero">
  <video class="hero-video" autoplay muted loop playsinline>
    <source src="assets/videos/hero-video.mp4" type="video/mp4">
  </video>
  <div class="hero-overlay"></div>
  <div class="hero-bg-gradient"></div>
  <div class="hero-shapes">
    <div class="shape shape-1"></div><div class="shape shape-2"></div><div class="shape shape-3"></div>
  </div>
  <div class="container hero-content">
    <span class="eyebrow reveal">AI-Powered Software Agency</span>
    <h1 class="hero-headline">We Build Digital Systems<br>That Work While You Sleep.</h1>
    <p class="hero-sub reveal">AI-powered websites, intelligent chatbots, and custom software —<br>delivered in days, not months.</p>
    <div class="hero-cta reveal">
      <button class="btn btn-primary btn-lg" data-modal="quote">Get a Free Quote</button>
      <a href="services.html" class="btn btn-outline btn-lg">View Our Work →</a>
    </div>
  </div>
  <div class="hero-scroll-indicator"><div class="scroll-arrow"></div></div>
</section>
```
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

> NOTE: "View Our Work →" now points to services.html instead of portfolio.html, since portfolio is on hold (Section 1).

### 7.2 Client Marquee Strip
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

### 7.3 Stats Section — CHANGED: fixes the "counter re-triggers every scroll-past" bug
```html
<section class="stats section section-alt">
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
`.stat-divider` uses `background: var(--border-accent);` (1px, full height of row).

js/home.js counter logic — fires exactly ONCE per number, never resets on scroll-out/scroll-back-in:
```javascript
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const duration = 1600;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    counterObserver.unobserve(el); // <-- this line is the fix. Without it, the
                                    //     observer fires again every time the
                                    //     element re-enters the viewport.
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number').forEach(el => counterObserver.observe(el));
```

### 7.4 Services Overview (6 cards) — UNCHANGED list/description. Card hover now uses the .glow-card spotlight pattern from Section 8.1.

### 7.5 Live AI Chatbot Demo — UNCHANGED markup, "Powered by Gemini AI" line REMOVED
```html
<section class="chatbot-section section">
  <div class="container">
    <div class="chatbot-grid">
      <div class="chatbot-text reveal-left">
        <span class="eyebrow">Live Demo</span>
        <h2 class="section-title">Try Our AI Right Now</h2>
        <p class="section-body">This is the same intelligent AI we build into your business. Type anything in English or Arabic and see it respond instantly.</p>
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

### 7.6 Testimonials — UNCHANGED
### 7.7 CTA Banner — UNCHANGED

---

## 8. SERVICES PAGE — services.html

Mini hero (50vh) then 6 service sections alternating layout, alternating `.section` / `.section-alt` backgrounds.
Each service section: text side + animated platform demo side, demo side wrapped in `.glow-card` (spotlight-on-hover, cursor-tracked):

### 8.1 Spotlight/glow-card pattern — used by every demo frame below
```css
.glow-card { position: relative; overflow: hidden; isolation: isolate; }
.glow-card::before {
  content: ''; position: absolute; inset: 0; z-index: 0;
  background: radial-gradient(480px circle at var(--gx,50%) var(--gy,-20%), var(--accent-glow), transparent 65%);
  opacity: 0; transition: opacity .35s ease; pointer-events: none;
}
.glow-card:hover::before { opacity: 1; }
.glow-card > * { position: relative; z-index: 1; }
```
```javascript
document.querySelectorAll('.glow-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--gx', ((e.clientX - r.left) / r.width * 100) + '%');
    card.style.setProperty('--gy', ((e.clientY - r.top) / r.height * 100) + '%');
  });
});
```

### 8.2 Demo 1 — Business Websites: browser frame building itself (FIX: was empty — full code below)
```html
<div class="device-frame glow-card" id="demo1">
  <div class="device-bar"><span></span><span></span><span></span></div>
  <div class="build-stage">
    <div class="build-block build-nav"></div>
    <div class="build-block build-hero"></div>
    <div class="build-block build-section"></div>
    <div class="build-block build-footer"></div>
  </div>
</div>
```
```css
.device-frame { background: var(--bg-elevated); border: 1px solid var(--bg-border); border-radius: var(--r-lg); padding: var(--sp-4); min-height: 280px; }
.device-bar { display: flex; gap: 6px; padding-bottom: var(--sp-3); }
.device-bar span { width: 8px; height: 8px; border-radius: 50%; background: var(--bg-border-bright); }
.build-stage { display: flex; flex-direction: column; gap: 8px; }
.build-block { height: 0; background: var(--accent-dim); border: 1px solid var(--border-accent); border-radius: var(--r-sm); opacity: 0; animation: buildIn 8s ease-in-out infinite; }
.build-nav     { animation-delay: 0s;   height: 24px; }
.build-hero    { animation-delay: 1.5s; height: 70px; }
.build-section { animation-delay: 3s;   height: 50px; }
.build-footer  { animation-delay: 4.5s; height: 30px; }
@keyframes buildIn {
  0%   { opacity: 0; transform: scaleY(0); }
  8%   { opacity: 1; transform: scaleY(1); }
  85%  { opacity: 1; transform: scaleY(1); }
  92%  { opacity: 0; transform: scaleY(0); }
  100% { opacity: 0; }
}
```

### 8.3 Demo 2 — Landing Pages: phone frame, pulsing CTA (FIX: was empty — full code below)
```html
<div class="phone-frame glow-card" id="demo2">
  <div class="phone-notch"></div>
  <div class="phone-screen">
    <div class="phone-line phone-line-lg"></div>
    <div class="phone-line phone-line-sm"></div>
    <div class="phone-cta-pulse">Get Started</div>
  </div>
</div>
```
```css
.phone-frame { background: var(--bg-elevated); border: 1px solid var(--bg-border); border-radius: 28px; padding: var(--sp-6) var(--sp-4); max-width: 220px; margin: 0 auto; min-height: 320px; }
.phone-notch { width: 50px; height: 6px; background: var(--bg-border-bright); border-radius: var(--r-full); margin: 0 auto var(--sp-6); }
.phone-screen { display: flex; flex-direction: column; gap: var(--sp-4); align-items: center; }
.phone-line { width: 100%; height: 10px; background: var(--bg-border-bright); border-radius: var(--r-sm); }
.phone-line-lg { width: 90%; height: 14px; }
.phone-line-sm { width: 60%; }
.phone-cta-pulse {
  margin-top: var(--sp-6);
  background: var(--accent); color: var(--bg-base);
  font-size: var(--text-sm); font-weight: 600;
  padding: 10px 24px; border-radius: var(--r-full);
  animation: ctaPulse 7s ease-in-out infinite;
}
@keyframes ctaPulse {
  0%, 100% { box-shadow: 0 0 0 0 var(--accent-glow); }
  50%      { box-shadow: 0 0 0 10px transparent; }
}
```

### 8.4 Demo 3 — AI Chatbots: scripted conversation loop — UNCHANGED (not reported broken)

### 8.5 Demo 4 — Web Applications & SaaS: dashboard with counting stats — UNCHANGED (not reported broken). Use the SAME counter-fires-once pattern from 7.3 — replace any other counter implementation on this page with that one.

### 8.6 Demo 5 — SEO and GEO: search-results mockup (FIX: must look like a real Google result, and fix flicker/reset bug)
```html
<div class="serp-frame glow-card" id="demo5">
  <div class="serp-bar">
    <span class="serp-dot"></span>
    <div class="serp-search">business website zambia</div>
  </div>
  <div class="serp-list">
    <div class="serp-result serp-win">
      <div class="serp-url">quantumleafsoftwarezm.com</div>
      <div class="serp-title">Business Website Design — Quantum Leaf Software</div>
      <div class="serp-desc">AI-powered websites delivered in days. Professional, fast, and optimized for search engines.</div>
    </div>
    <div class="serp-result">
      <div class="serp-url">example-competitor.com</div>
      <div class="serp-title serp-title-generic">Web Design Services</div>
      <div class="serp-desc">Basic website templates and hosting packages.</div>
    </div>
    <div class="serp-result">
      <div class="serp-url">another-site.com</div>
      <div class="serp-title serp-title-generic">Website Builder Tool</div>
      <div class="serp-desc">Build your own website with drag and drop tools.</div>
    </div>
  </div>
</div>
```
```css
.serp-frame { background: var(--bg-elevated); border: 1px solid var(--bg-border); border-radius: var(--r-lg); padding: var(--sp-4); min-height: 280px; }
.serp-bar { display: flex; align-items: center; gap: 8px; background: var(--bg-base); border: 1px solid var(--bg-border); border-radius: var(--r-full); padding: 6px 14px; margin-bottom: var(--sp-4); }
.serp-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--text-muted); }
.serp-search { font-size: var(--text-sm); color: var(--text-secondary); }
.serp-list { display: flex; flex-direction: column; gap: var(--sp-4); }
.serp-result { padding-bottom: var(--sp-3); border-bottom: 1px solid var(--bg-border); }
.serp-url { font-size: var(--text-xs); color: var(--text-muted); margin-bottom: 2px; }
/* Google-like title color: blue link convention, but kept in palette —
   winner uses the accent, generic results use plain text-secondary, NOT blue,
   to stay inside the 2-color-plus-one-accent rule. */
.serp-title { font-size: var(--text-base); color: var(--accent); margin-bottom: 4px; }
.serp-title-generic { color: var(--text-secondary); }
.serp-desc { font-size: var(--text-sm); color: var(--text-muted); }
.serp-win { background: var(--accent-dim); border-radius: var(--r-md); padding: var(--sp-3); border-bottom: none; }
```
```javascript
// FIX for hard flicker/reset bug: animate with a CSS class transition
// triggered ONCE via IntersectionObserver — never on a setInterval loop,
// which is what was causing the reset/flicker.
const serpObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelector('.serp-win').style.opacity = '0';
      entry.target.querySelector('.serp-win').style.transform = 'translateY(-6px)';
      requestAnimationFrame(() => {
        entry.target.querySelector('.serp-win').style.transition = 'opacity .5s ease, transform .5s ease';
        entry.target.querySelector('.serp-win').style.opacity = '1';
        entry.target.querySelector('.serp-win').style.transform = 'translateY(0)';
      });
      serpObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('#demo5').forEach(el => serpObserver.observe(el));
```

### 8.7 Demo 6 — Business Automation: workflow nodes lighting up in sequence (FIX: was incomplete — full code below)
```html
<div class="flow-frame glow-card" id="demo6">
  <div class="flow-row">
    <div class="flow-node"><div class="flow-icon">⚡</div><span>New Order</span></div>
    <div class="flow-arrow">→</div>
    <div class="flow-node"><div class="flow-icon">✉</div><span>Send Email</span></div>
    <div class="flow-arrow">→</div>
    <div class="flow-node"><div class="flow-icon">📋</div><span>Create Invoice</span></div>
    <div class="flow-arrow">→</div>
    <div class="flow-node"><div class="flow-icon">📊</div><span>Update CRM</span></div>
    <div class="flow-arrow">→</div>
    <div class="flow-node"><div class="flow-icon">✓</div><span>Complete</span></div>
  </div>
</div>
```
```css
.flow-frame { background: var(--bg-elevated); border: 1px solid var(--bg-border); border-radius: var(--r-lg); padding: var(--sp-6); min-height: 280px; display: flex; align-items: center; }
.flow-row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.flow-node { display: flex; flex-direction: column; align-items: center; gap: 6px; opacity: 0.3; transition: opacity .3s ease; }
.flow-node.active { opacity: 1; }
.flow-icon { width: 38px; height: 38px; border-radius: var(--r-md); background: var(--bg-surface); display: flex; align-items: center; justify-content: center; font-size: 1rem; }
.flow-node.active .flow-icon { background: var(--accent-dim); border: 1px solid var(--border-accent); }
.flow-node span { font-size: var(--text-xs); color: var(--text-muted); }
.flow-arrow { color: var(--text-muted); font-size: 0.85rem; }
```
```javascript
const flowObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const nodes = entry.target.querySelectorAll('.flow-node');
    nodes.forEach((node, i) => setTimeout(() => node.classList.add('active'), i * 700));
    flowObserver.unobserve(entry.target);
  });
}, { threshold: 0.5 });
document.querySelectorAll('#demo6').forEach(el => flowObserver.observe(el));
```

All demos: dark background, off-white elements, ONE accent color (already enforced above). No other colors.

---

## 9. PORTFOLIO PAGE — portfolio.html

BUILD THIS PAGE, but it stays unlinked from nav and unreferenced until told otherwise — see Section 1.
Mini hero then 2x2 grid of portfolio cards.
Each card:
- Top: image area with placeholder dark frame + client initials (real screenshot replaces with zero layout change)
- Bottom: client name, owner, service tag, "View Live Site →" button
- Image tag uses exact filename from assets/images/portfolio/ folder

Clients:
1. The Custom ZM — Kusambo Bwanausi — Business Website — thecustomzm.jpg
2. Mila Innovations — Joe Mulenga — Web Application — mila-innovations.jpg
3. Mwakas Cakes — Mwaka Namukoonda — Business Website + Landing Page — mwakas-cakes.jpg
4. Paul Electronics — Paul Sichamba — Business Website — paul-electronics.jpg

FIX for "images slow glitchy load-in": this is a code bug, fixable now even
before real images are uploaded — reserve the image's space up front so
nothing jumps around, and fade the image in smoothly instead of letting it
pop in abruptly once downloaded.
```css
.portfolio-image { aspect-ratio: 16/10; background: var(--bg-surface); overflow: hidden; position: relative; border-radius: var(--r-lg) var(--r-lg) 0 0; }
.portfolio-image img {
  width: 100%; height: 100%; object-fit: cover;
  opacity: 0;
  transition: opacity 0.5s ease;
}
.portfolio-image img.loaded { opacity: 1; }
.portfolio-initials { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-family: 'Geist'; font-size: var(--text-2xl); font-weight: 700; color: var(--text-muted); }
```
```javascript
document.querySelectorAll('.portfolio-image img').forEach(img => {
  if (img.complete) { img.classList.add('loaded'); }
  else { img.addEventListener('load', () => img.classList.add('loaded')); }
});
```

---

## 10. ABOUT PAGE — about.html

Mini hero, THEN — FIX: do not stack --sp-32 between every block, that's the "oversized empty padding" bug. Use --sp-16 between sections on this page, --sp-24 max once for the single biggest visual break (between story and founders).

- Company story (3 sentences from spec exactly)
- Founders section: Kunsinjo Bwanausi ("Founder", founder-photo.jpg, bio in Section 1) + Kusambo Bwanausi ("Co-Founder", kusambo.jpg) — REAL photos, not placeholder circles
- PACRA certificate section (image: assets/images/pacra-certificate.jpg, max-width 400px)
- Registration details: PACRA No. 320261062100, Chester House address
- Values section (3 cards: Speed, Precision, Partnership)

---

## 11. CONTACT PAGE — contact.html

Mini hero then two column contact layout:
Left: **prominent WhatsApp button** (FIX — this was missing/not prominent):
```html
<a href="https://wa.me/260978778123?text=Hi%20Quantum%20Leaf%2C%20I%20would%20like%20to%20discuss%20a%20project."
   target="_blank" class="btn btn-primary btn-lg" style="width:100%; justify-content:center; margin-bottom: var(--sp-6);">
  Chat on WhatsApp Now →
</a>
```
This sits above the address/response-time note, full width, same accent-green pill button as the rest of the site — not the small floating bubble, which stays as a separate persistent element.
Right: Inline quote form (same fields as modal, inline instead of popup)

---

## 12. CHATBOT JS — SECURE VERSION (js/chatbot.js)

The key NEVER appears in this file or in any HTML/JS shipped to the browser. It lives only in the Vercel environment variable `GEMINI_API_KEY`, read by `api/chat.js`.

```javascript
async function sendChatMessage(userMessage) {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: userMessage })
    });
    const data = await response.json();
    return data.reply;
  } catch {
    return 'Sorry, I encountered an error. Please reach out to us on WhatsApp directly.';
  }
}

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

### api/chat.js — NEW serverless function, holds the key server-side
```javascript
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { message } = req.body;
  if (!message) return res.status(400).json({ error: 'Missing message' });

  const SYSTEM_PROMPT = 'You are a helpful AI assistant for Quantum Leaf Software, a web development and AI automation agency based in Zambia serving businesses in Africa and the Gulf. Answer questions about our services: Business Websites, Landing Pages, AI Chatbots, Web Applications, SEO & GEO Optimization, and Business Automation. Be concise, professional, and helpful. If asked about pricing, say "We offer competitive pricing tailored to your project. Use the Get a Quote button to send us your requirements and we will respond within 2 hours on WhatsApp." Never mention competitors.';

  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent?key=${process.env.GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: message }] }],
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        generationConfig: { maxOutputTokens: 300, temperature: 0.7 }
      })
    });
    const data = await r.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, please reach us on WhatsApp directly.';
    res.status(200).json({ reply });
  } catch {
    res.status(500).json({ reply: 'Sorry, I encountered an error. Please reach out on WhatsApp directly.' });
  }
}
```

---

## 13. BUILD ORDER — FOLLOW EXACTLY

1.  css/global.css
2.  js/global.js
3.  js/gsap-enhance.js        ← ADDED, after global.js, before page-specific JS
4.  index.html
5.  css/home.css
6.  js/home.js              ← includes the fires-once counter logic (7.3)
7.  api/chat.js              ← NEW — create before chatbot.js so the endpoint exists
8.  js/chatbot.js            ← secure version (Section 12), no key in this file
9.  services.html
10. css/services.css
11. js/services.js           ← all 6 demos — demos 1, 2, 5, 6 use the FULL code in Section 8, not prose
12. portfolio.html           ← build, leave unlinked/hidden (Section 1)
13. css/portfolio.css
14. js/portfolio.js
15. about.html                ← real founder content + photos, reduced padding (Section 10)
16. css/about.css
17. js/about.js
18. contact.html               ← prominent WhatsApp button (Section 11)
19. css/contact.css
20. js/contact.js
21. vercel.json                ← confirm GEMINI_API_KEY env var is referenced, not hardcoded anywhere

BUILD ALL FILES. DO NOT STOP. DO NOT ASK QUESTIONS.
EVERY PLACEHOLDER IS DESIGNED SO REAL CONTENT REPLACES IT WITH ZERO REDESIGN.
