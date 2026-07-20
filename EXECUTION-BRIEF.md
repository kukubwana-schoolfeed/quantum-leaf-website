# EXECUTION BRIEF — Quantum Leaf Retrofit (blue brand · alive demos · fast load)
## How to run this document

Work **phase by phase, in order**. After each phase print `DONE: Phase N — <one-line summary>`. If the user said "run all", continue without stopping; otherwise wait for `next`. If a session ends mid-way, resume at the first incomplete phase. CLAUDE.md (v2 override at the top) is the rulebook — tokens, manifest, laws. This brief is the work order. Copy in quotes is final — use verbatim.

---

## Phase 0 — Preflight & safety
1. Read CLAUDE.md fully, especially the v2 override block.
2. Verify the new assets exist: `assets/images/` contains logo.webp, favicon.png, og-image.png, founder-photo.webp, kusambo.webp, pacra-certificate.webp, portfolio/*.webp (4); `assets/videos/` contains hero-video.mp4 and hero-poster.webp. Missing anything → STOP and say so.
3. `git status` — then commit everything as a rollback point: `git add -A && git commit -m "pre-retrofit baseline (v1 green)"`. **Do not push.**
4. Strip the credential from the git remote: `git remote set-url origin https://github.com/kukubwana-schoolfeed/quantum-leaf-website.git` — then `git remote -v` must show no token. (The user revokes the old token on GitHub separately; the next push will sign in through the browser.)

## Phase 1 — Brand shift to blue
1. In css/global.css replace the accent token set and the two gradients with the exact block from CLAUDE.md §O1, adding `--accent-bright` and `--status-online`.
2. Sweep the whole codebase for `#4ADE80`, `74, 222, 128`, and `74,222,128` — every hit outside the `--status-online` definition gets retokenized (`var(--accent)` / accent rgba equivalents). Point the chatbot "online" dot's color at `var(--status-online)`.
3. Give `.btn-primary:hover` and link hovers `--accent-bright` where a brighter state improves feedback.

## Phase 2 — Logo, favicon, og
1. All pages: replace the `logoCanvas` nav element with `<img src="assets/images/logo.webp" alt="Quantum Leaf Software" height="38">`; footer brand likewise (height ~44). Delete the canvas-drawing code from js/global.js.
2. All pages `<head>`: favicon link + og:image → og-image.png with width/height meta, per CLAUDE.md §O2.

## Phase 3 — Asset hygiene & load speed
1. Update every reference per the §O3 manifest: founder-photo.webp (this **fixes the missing founder photo** — the site asked for founder-photo.jpg while the disk had "founder photo.png"), kusambo.webp, pacra-certificate.webp, the four portfolio .webp names, and the hero video source → `assets/videos/hero-video.mp4`.
2. Hero video tag gains `preload="none" poster="assets/videos/hero-poster.webp"` (keep autoplay muted loop playsinline).
3. Delete the replaced files: "founder photo.png", kusambo.jpg, "pacra certificate.jpg", the four .jpg.jpg portfolio files, hero-video.mp4.mp4, logo.png, "logo 2.png".
4. Font link on every page becomes `family=Geist:wght@400;600;800`; sweep CSS for font-weight 300/500/700/900 and substitute 400/600/600/800 respectively.
5. Confirm every below-fold `<img>` has `loading="lazy"`.

## Phase 4 — Services demos rebuild (the core: alive, not looping)
Load the same GSAP + ScrollTrigger CDN scripts on services.html (before js/services.js). Delete the infinite CSS demo keyframes (buildIn etc.) and the 12s setInterval chat replay. Rebuild all six demos in js/services.js as GSAP timelines using this gating pattern for each:

```js
const tl = gsap.timeline({
  repeat: -1, repeatDelay: 3,
  scrollTrigger: { trigger: '#demo1', start: 'top 80%', toggleActions: 'play pause resume pause' }
});
```

Per-demo storyboards (keep each 5–8 seconds, reset by fading the stage, never snapping):
1. **#demo1 Business Websites** — a thin caret sweeps like a cursor, then nav → hero → section → footer blocks scaleY in one after another; finished site holds, subtle sheen passes once, fade-reset.
2. **#demo2 Landing Pages** — headline lines draw in, the CTA pulses twice, then a small toast slides up inside the phone: "✓ Lead captured" — holds, fade-reset.
3. **#demo-chatbot AI Chatbots** — before each bot message a typing-dots bubble appears for ~700ms, then the message replaces it; user messages slide from the right; the thread scrolls within the frame as it grows; hold on the confirmation line, fade-reset.
4. **#demo-dashboard Web Apps & SaaS** — sidebar items light in sequence, the chart's SVG line draws itself (stroke-dashoffset), stat counters count up (reuse existing counter logic but trigger from this timeline); hold, fade-reset.
5. **SEO & GEO demo** — a 5-row ranking list; the highlighted "your business" row climbs from bottom to #1, swapping positions row by row with a rising arrow in `var(--accent)`; hold at #1, fade-reset.
6. **Automation demo** — a pulse of light travels a connected node path; each node it reaches lights up and gains a ✓; when the last node completes, a "Done in 0.4s" chip appears; hold, fade-reset.

Rules: transform/opacity only (`will-change: transform` on moving pieces); demo frames get `aria-hidden="true"`; all six must sit fully paused when off-screen (verify by checking `tl.paused()` after scrolling past). Keep the existing glow-card cursor spotlight.

## Phase 5 — Aliveness pass (index)
1. Hero headline: word-level stagger (wrap words in spans, keep the full sentence as aria-label), rising 24px with 0.06s stagger; the closing phrase "While You Sleep." gets the gradient-text treatment in the new blue.
2. Magnetic hover on exactly two buttons — the hero "Get a Free Quote" and the nav "Get a Quote": translate up to 6px toward the cursor, spring back on leave; desktop only via `matchMedia('(pointer: fine)')` and skipped under reduced motion.
3. New strip on index between testimonials and the CTA banner — heading "What happens when you reach out", three numbered steps:
   1. **Send your idea** — "Two minutes on the quote form or WhatsApp."
   2. **We scope it with you** — "Straight questions, then a clear quote — no jargon."
   3. **We build** — "Delivered in days, not months."
   Style: numbered accent circles, reveal-staggered, consistent with existing sections.

## Phase 6 — Portfolio goes live
1. Add "Portfolio" to desktop nav and mobile menu on all pages, between Services and About.
2. portfolio.html: confirm the four .webp references, `loading="lazy"`, hover = existing card lift + glow; each card's "Visit" link only if a real URL exists in the current markup — never invent URLs.

## Phase 7 — Cleanup & reduced motion
1. Footer, all pages: delete the three placeholder `#` social anchors. WhatsApp link stays.
2. Add the global `@media (prefers-reduced-motion: reduce)` block: marquee static, float/pulse/blink animations off, demo stages shown in finished state; JS guard (`matchMedia('(prefers-reduced-motion: reduce)')`) skips GSAP timelines, magnetic buttons, and word stagger.
3. Meta/title sanity pass: og:image new file everywhere, no references to removed assets.

## Phase 8 — QA, report, stop
1. Grep sweep — each must return zero hits (one permitted exception noted): `.mp4.mp4` · `.jpg.jpg` · `founder photo` · `logo 2` · `pacra certificate` · `logoCanvas` · `wght@300` · `#4ADE80` (exactly one hit allowed: the --status-online definition) · footer `href="#"` socials · `ghp_` in `.git/config`.
2. Every href/src resolves to an existing file or anchor; portfolio images exist; hero video + poster paths valid.
3. Open index.html and services.html in the browser for the user; confirm in the report: demos play on scroll and pause off-screen, founder photo renders, logo crisp in nav, blue accent everywhere, marquee runs.
4. Report files changed/deleted, total assets size, and any deviations (deviations need user sign-off). **STOP. Do not commit or push.** On the user's `commit and push`: `git add -A && git commit -m "v2 retrofit: blue brand from logo, live portfolio, scroll-gated GSAP demos, optimized assets, founder photo fix" && git push` (first push opens a browser sign-in — that is expected after the remote fix).
