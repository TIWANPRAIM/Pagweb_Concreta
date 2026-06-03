# Concreta Desarrollos Website — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a cinematic dark-theme website for Concreta Desarrollos with GSAP animations, a NEST-style hero, and hybrid one-pager + project detail pages.

**Architecture:** Static HTML/CSS/JS. GSAP + ScrollTrigger for all animations. Swiper for carousels. GLightbox for gallery. No build step.

**Tech Stack:** HTML5, CSS3, Vanilla JS, GSAP 3.12, Swiper 11, GLightbox, Google Fonts (Playfair Display, Inter, Bebas Neue)

---

### Task 1: main.css — variables, reset, typography, nav, footer

**Files:** Create `css/main.css`

- [ ] Create `css/main.css` with full content:

```css
/* ============ RESET + VARIABLES ============ */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg-primary: #0A0A0A;
  --bg-secondary: #141414;
  --bg-card: #1E1E1E;
  --accent-gold: #C9A84C;
  --accent-light: #E8C96B;
  --text-primary: #F5F5F5;
  --text-secondary: #A0A0A0;
  --border: #2A2A2A;
  --max-width: 1280px;
  --section-pad: 100px 5%;
  --transition: 0.35s cubic-bezier(.4,0,.2,1);
  --radius: 4px;
}

html { scroll-behavior: smooth; font-size: 16px; }
body { background: var(--bg-primary); color: var(--text-primary); font-family: 'Inter', sans-serif; overflow-x: hidden; line-height: 1.6; }
img { max-width: 100%; display: block; }
a { text-decoration: none; color: inherit; }

/* ============ TYPOGRAPHY ============ */
h1, h2, h3 { font-family: 'Playfair Display', serif; line-height: 1.1; }
h1 { font-size: clamp(3rem, 7vw, 6rem); font-weight: 900; }
h2 { font-size: clamp(2rem, 4vw, 3.5rem); font-weight: 700; }
h3 { font-size: clamp(1.25rem, 2vw, 1.75rem); }
.label { font-family: 'Bebas Neue', cursive; letter-spacing: 0.15em; font-size: 0.85rem; color: var(--accent-gold); }
.section-title { margin-bottom: 1rem; }
.section-subtitle { color: var(--text-secondary); font-size: 1.1rem; max-width: 600px; }

/* ============ UTILITIES ============ */
.container { max-width: var(--max-width); margin: 0 auto; padding: 0 5%; }
.gold-line { width: 60px; height: 2px; background: var(--accent-gold); margin: 1.5rem 0; }
.btn { display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.9rem 2rem; border-radius: var(--radius); font-size: 0.9rem; font-weight: 600; letter-spacing: 0.05em; cursor: pointer; transition: var(--transition); border: none; }
.btn-gold { background: var(--accent-gold); color: #0A0A0A; }
.btn-gold:hover { background: var(--accent-light); transform: translateY(-2px); }
.btn-ghost { background: transparent; color: var(--text-primary); border: 1px solid rgba(255,255,255,0.3); }
.btn-ghost:hover { border-color: var(--accent-gold); color: var(--accent-gold); transform: translateY(-2px); }

/* ============ NAV ============ */
.nav { position: fixed; top: 0; left: 0; right: 0; z-index: 1000; padding: 1.5rem 5%; display: flex; align-items: center; justify-content: space-between; transition: background 0.4s ease, padding 0.4s ease, backdrop-filter 0.4s ease; }
.nav.scrolled { background: rgba(10,10,10,0.95); backdrop-filter: blur(12px); padding: 1rem 5%; border-bottom: 1px solid var(--border); }
.nav-logo img { height: 40px; }
.nav-logo span { font-family: 'Playfair Display', serif; font-size: 1.5rem; font-weight: 700; color: var(--text-primary); }
.nav-links { display: flex; gap: 2.5rem; list-style: none; }
.nav-links a { font-size: 0.875rem; font-weight: 500; letter-spacing: 0.05em; text-transform: uppercase; color: var(--text-secondary); transition: color var(--transition); }
.nav-links a:hover { color: var(--accent-gold); }
.nav-cta { display: flex; align-items: center; gap: 1rem; }
.hamburger { display: none; flex-direction: column; gap: 5px; cursor: pointer; background: none; border: none; padding: 4px; }
.hamburger span { display: block; width: 24px; height: 2px; background: var(--text-primary); transition: var(--transition); }
.nav-mobile { display: none; position: fixed; inset: 0; background: var(--bg-primary); z-index: 999; flex-direction: column; align-items: center; justify-content: center; gap: 2.5rem; }
.nav-mobile.open { display: flex; }
.nav-mobile a { font-family: 'Playfair Display', serif; font-size: 2rem; font-weight: 700; color: var(--text-primary); transition: color var(--transition); }
.nav-mobile a:hover { color: var(--accent-gold); }

/* ============ WHATSAPP FLOAT ============ */
.whatsapp-float { position: fixed; bottom: 2rem; right: 2rem; z-index: 9999; width: 56px; height: 56px; background: #25D366; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 20px rgba(37,211,102,0.4); transition: transform var(--transition), box-shadow var(--transition); }
.whatsapp-float:hover { transform: scale(1.1) translateY(-3px); box-shadow: 0 8px 30px rgba(37,211,102,0.5); }
.whatsapp-float svg { width: 28px; height: 28px; fill: white; }

/* ============ FOOTER ============ */
footer { background: #050505; border-top: 1px solid var(--border); padding: 60px 5% 30px; }
.footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 3rem; margin-bottom: 3rem; }
.footer-brand p { color: var(--text-secondary); font-size: 0.9rem; margin-top: 1rem; max-width: 280px; line-height: 1.7; }
.footer-col h4 { font-family: 'Bebas Neue', cursive; letter-spacing: 0.1em; color: var(--accent-gold); margin-bottom: 1.25rem; font-size: 0.9rem; }
.footer-col ul { list-style: none; display: flex; flex-direction: column; gap: 0.65rem; }
.footer-col ul a { color: var(--text-secondary); font-size: 0.875rem; transition: color var(--transition); }
.footer-col ul a:hover { color: var(--accent-gold); }
.footer-social { display: flex; gap: 1rem; margin-top: 1.25rem; }
.footer-social a { width: 36px; height: 36px; border: 1px solid var(--border); border-radius: 50%; display: flex; align-items: center; justify-content: center; color: var(--text-secondary); font-size: 0.8rem; transition: var(--transition); }
.footer-social a:hover { border-color: var(--accent-gold); color: var(--accent-gold); }
.footer-bottom { border-top: 1px solid var(--border); padding-top: 1.5rem; display: flex; justify-content: space-between; align-items: center; color: var(--text-secondary); font-size: 0.8rem; }

/* ============ SECTION BASE ============ */
section { padding: var(--section-pad); }
.alt-bg { background: var(--bg-secondary); }

/* ============ RESPONSIVE ============ */
@media (max-width: 1024px) {
  .nav-links, .nav-cta .btn { display: none; }
  .hamburger { display: flex; }
  .footer-grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 768px) {
  :root { --section-pad: 70px 5%; }
  .footer-grid { grid-template-columns: 1fr; }
  .footer-bottom { flex-direction: column; gap: 0.5rem; text-align: center; }
}
```

---

### Task 2: hero.css

**Files:** Create `css/hero.css`

- [ ] Create `css/hero.css`:

```css
/* ============ HERO ============ */
.hero { position: relative; height: 100vh; min-height: 600px; display: flex; align-items: center; overflow: hidden; }
.hero-video-wrap { position: absolute; inset: 0; z-index: 0; }
.hero-video-wrap video { width: 100%; height: 100%; object-fit: cover; }
.hero-video-wrap::after { content: ''; position: absolute; inset: 0; background: linear-gradient(135deg, rgba(10,10,10,0.75) 0%, rgba(10,10,10,0.55) 50%, rgba(10,10,10,0.8) 100%); }
.hero-noise { position: absolute; inset: 0; z-index: 1; opacity: 0.04; background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E"); background-repeat: repeat; background-size: 200px; }
.hero-content { position: relative; z-index: 2; container: var(--max-width); max-width: var(--max-width); margin: 0 auto; padding: 0 5%; width: 100%; }
.hero-label { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1.5rem; opacity: 0; }
.hero-label span { font-family: 'Bebas Neue', cursive; letter-spacing: 0.2em; font-size: 0.8rem; color: var(--accent-gold); }
.hero-label-line { width: 40px; height: 1px; background: var(--accent-gold); }
.hero-title { overflow: hidden; }
.hero-title .line { display: block; overflow: hidden; }
.hero-title .char { display: inline-block; }
.hero-gold-line { width: 0; height: 2px; background: var(--accent-gold); margin: 1.75rem 0; }
.hero-subtitle { font-size: clamp(1rem, 1.5vw, 1.2rem); color: var(--text-secondary); max-width: 480px; opacity: 0; line-height: 1.7; margin-bottom: 2.5rem; }
.hero-ctas { display: flex; gap: 1rem; opacity: 0; flex-wrap: wrap; }
.hero-scroll { position: absolute; bottom: 2.5rem; left: 50%; transform: translateX(-50%); z-index: 2; display: flex; flex-direction: column; align-items: center; gap: 0.5rem; opacity: 0; }
.hero-scroll span { font-family: 'Bebas Neue', cursive; letter-spacing: 0.15em; font-size: 0.7rem; color: var(--text-secondary); }
.hero-scroll-arrow { width: 20px; height: 20px; border-right: 1px solid var(--accent-gold); border-bottom: 1px solid var(--accent-gold); transform: rotate(45deg); animation: scrollBounce 1.5s ease infinite; }
@keyframes scrollBounce { 0%,100% { transform: rotate(45deg) translateY(0); } 50% { transform: rotate(45deg) translateY(5px); } }
.hero-fallback-img { width: 100%; height: 100%; object-fit: cover; }

@media (max-width: 768px) {
  .hero-ctas { flex-direction: column; }
  .hero-ctas .btn { width: 100%; justify-content: center; }
}
```

---

### Task 3: sections.css — stats, nosotros, desarrollos, proceso, amenidades

**Files:** Create `css/sections.css`

- [ ] Create `css/sections.css`:

```css
/* ============ STATS ============ */
.stats { background: var(--bg-secondary); }
.stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; background: var(--border); border: 1px solid var(--border); }
.stat-item { background: var(--bg-secondary); padding: 3rem 2rem; text-align: center; }
.stat-number { font-family: 'Bebas Neue', cursive; font-size: clamp(3rem, 5vw, 4.5rem); color: var(--accent-gold); line-height: 1; display: block; }
.stat-label { font-size: 0.8rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-secondary); margin-top: 0.5rem; }

/* ============ NOSOTROS ============ */
.nosotros-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; align-items: center; }
.nosotros-image-wrap { position: relative; overflow: hidden; aspect-ratio: 4/5; }
.nosotros-image-wrap img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s ease; }
.nosotros-image-wrap:hover img { transform: scale(1.04); }
.nosotros-image-accent { position: absolute; bottom: -1px; right: -1px; width: 60%; height: 40%; border: 2px solid var(--accent-gold); pointer-events: none; }
.nosotros-content .label { margin-bottom: 1rem; }
.nosotros-values { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-top: 2.5rem; }
.value-item { padding: 1.25rem; background: var(--bg-card); border: 1px solid var(--border); border-left: 3px solid var(--accent-gold); }
.value-item h4 { font-family: 'Inter', sans-serif; font-size: 0.9rem; font-weight: 600; margin-bottom: 0.4rem; }
.value-item p { font-size: 0.8rem; color: var(--text-secondary); line-height: 1.5; }
.nosotros-timeline { display: flex; gap: 2rem; margin-top: 2.5rem; overflow-x: auto; padding-bottom: 0.5rem; }
.timeline-item { flex-shrink: 0; text-align: center; }
.timeline-year { font-family: 'Bebas Neue', cursive; font-size: 1.5rem; color: var(--accent-gold); }
.timeline-desc { font-size: 0.75rem; color: var(--text-secondary); max-width: 100px; }

/* ============ DESARROLLOS ============ */
.desarrollos { background: var(--bg-primary); }
.desarrollos-filter { display: flex; gap: 0.75rem; margin: 2rem 0 3rem; flex-wrap: wrap; }
.filter-btn { padding: 0.5rem 1.25rem; border: 1px solid var(--border); background: transparent; color: var(--text-secondary); font-size: 0.8rem; letter-spacing: 0.05em; cursor: pointer; transition: var(--transition); border-radius: var(--radius); }
.filter-btn.active, .filter-btn:hover { border-color: var(--accent-gold); color: var(--accent-gold); background: rgba(201,168,76,0.05); }
.desarrollos-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
.project-card { position: relative; overflow: hidden; aspect-ratio: 3/4; cursor: pointer; }
.project-card-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s ease; }
.project-card:hover .project-card-img { transform: scale(1.06); }
.project-card-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.2) 60%, transparent 100%); }
.project-card-content { position: absolute; bottom: 0; left: 0; right: 0; padding: 2rem 1.75rem; }
.project-card-badge { display: inline-block; padding: 0.2rem 0.6rem; background: var(--accent-gold); color: #0A0A0A; font-size: 0.65rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 0.75rem; border-radius: 2px; }
.project-card h3 { font-size: 1.5rem; margin-bottom: 0.3rem; }
.project-card-location { font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 1rem; }
.project-card-price { font-family: 'Bebas Neue', cursive; font-size: 1.1rem; color: var(--accent-gold); letter-spacing: 0.05em; }
.project-card-cta { display: inline-flex; align-items: center; gap: 0.4rem; font-size: 0.8rem; font-weight: 600; color: var(--accent-gold); margin-top: 0.75rem; opacity: 0; transform: translateY(8px); transition: var(--transition); }
.project-card:hover .project-card-cta { opacity: 1; transform: translateY(0); }
.project-card-cta::after { content: '→'; }

/* ============ PROCESO ============ */
.proceso { background: var(--bg-secondary); }
.proceso-steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0; position: relative; margin-top: 3rem; }
.proceso-steps::before { content: ''; position: absolute; top: 32px; left: 10%; right: 10%; height: 1px; background: var(--border); z-index: 0; }
.proceso-line { position: absolute; top: 32px; left: 10%; height: 1px; width: 0; background: var(--accent-gold); z-index: 1; transition: width 1s ease; }
.paso { text-align: center; position: relative; z-index: 2; padding: 0 1rem; }
.paso-icon { width: 64px; height: 64px; border-radius: 50%; background: var(--bg-card); border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem; transition: border-color var(--transition), background var(--transition); }
.paso.active .paso-icon { border-color: var(--accent-gold); background: rgba(201,168,76,0.1); }
.paso-icon svg { width: 24px; height: 24px; stroke: var(--text-secondary); fill: none; transition: stroke var(--transition); }
.paso.active .paso-icon svg { stroke: var(--accent-gold); }
.paso h4 { font-family: 'Inter', sans-serif; font-size: 1rem; font-weight: 600; margin-bottom: 0.5rem; }
.paso p { font-size: 0.8rem; color: var(--text-secondary); line-height: 1.6; }
.paso-num { font-family: 'Bebas Neue', cursive; font-size: 0.7rem; color: var(--accent-gold); letter-spacing: 0.2em; display: block; margin-bottom: 0.75rem; }

/* ============ AMENIDADES ============ */
.amenidades { background: var(--bg-primary); }
.amenidades-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; margin-top: 3rem; }
.amenidad-item { padding: 2rem 1.5rem; background: var(--bg-card); border: 1px solid var(--border); text-align: center; transition: var(--transition); }
.amenidad-item:hover { border-color: var(--accent-gold); transform: translateY(-4px); }
.amenidad-icon { width: 48px; height: 48px; margin: 0 auto 1.25rem; }
.amenidad-icon svg { width: 100%; height: 100%; stroke: var(--accent-gold); fill: none; stroke-width: 1.5; }
.amenidad-item h4 { font-family: 'Inter', sans-serif; font-size: 0.9rem; font-weight: 600; }

/* ============ EQUIPO ============ */
.equipo { background: var(--bg-secondary); }
.equipo-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 1.5rem; margin-top: 3rem; }
.equipo-card { perspective: 1000px; aspect-ratio: 3/4; cursor: pointer; }
.equipo-card-inner { position: relative; width: 100%; height: 100%; transition: transform 0.6s cubic-bezier(.4,0,.2,1); transform-style: preserve-3d; }
.equipo-card:hover .equipo-card-inner { transform: rotateY(180deg); }
.equipo-front, .equipo-back { position: absolute; inset: 0; backface-visibility: hidden; overflow: hidden; }
.equipo-front img { width: 100%; height: 100%; object-fit: cover; }
.equipo-front-overlay { position: absolute; bottom: 0; left: 0; right: 0; padding: 1.25rem; background: linear-gradient(to top, rgba(10,10,10,0.9), transparent); }
.equipo-front-overlay h4 { font-family: 'Inter', sans-serif; font-size: 0.95rem; font-weight: 600; }
.equipo-front-overlay span { font-size: 0.75rem; color: var(--accent-gold); }
.equipo-back { background: var(--bg-card); border: 1px solid var(--accent-gold); transform: rotateY(180deg); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1rem; padding: 1.5rem; text-align: center; }
.equipo-back h4 { font-family: 'Inter', sans-serif; font-size: 1rem; font-weight: 600; }
.equipo-back span { font-size: 0.8rem; color: var(--text-secondary); }
.equipo-back .btn { font-size: 0.75rem; padding: 0.6rem 1.25rem; }

/* ============ GALERIA ============ */
.galeria { background: var(--bg-primary); }
.galeria-filter { display: flex; gap: 0.75rem; margin: 2rem 0 2.5rem; flex-wrap: wrap; }
.galeria-grid { columns: 3; gap: 1rem; }
.galeria-item { break-inside: avoid; margin-bottom: 1rem; overflow: hidden; display: block; position: relative; }
.galeria-item img { width: 100%; display: block; transition: transform 0.5s ease; }
.galeria-item:hover img { transform: scale(1.04); }
.galeria-item-overlay { position: absolute; inset: 0; background: rgba(201,168,76,0.15); opacity: 0; transition: opacity var(--transition); display: flex; align-items: center; justify-content: center; }
.galeria-item:hover .galeria-item-overlay { opacity: 1; }
.galeria-item-overlay svg { width: 32px; height: 32px; stroke: white; fill: none; }

/* ============ CALCULADORA ============ */
.calculadora { background: var(--bg-secondary); }
.calc-wrap { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: start; margin-top: 3rem; }
.calc-controls { display: flex; flex-direction: column; gap: 2rem; }
.calc-field label { display: flex; justify-content: space-between; font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 0.75rem; }
.calc-field label strong { color: var(--accent-gold); font-weight: 600; }
input[type="range"] { width: 100%; -webkit-appearance: none; height: 2px; background: var(--border); outline: none; }
input[type="range"]::-webkit-slider-thumb { -webkit-appearance: none; width: 16px; height: 16px; border-radius: 50%; background: var(--accent-gold); cursor: pointer; }
input[type="range"]::-moz-range-thumb { width: 16px; height: 16px; border-radius: 50%; background: var(--accent-gold); cursor: pointer; border: none; }
.calc-result { background: var(--bg-card); border: 1px solid var(--border); padding: 2.5rem; }
.calc-result h3 { font-family: 'Inter', sans-serif; font-size: 1rem; font-weight: 600; color: var(--text-secondary); margin-bottom: 2rem; text-transform: uppercase; letter-spacing: 0.1em; }
.calc-output-item { padding: 1.25rem 0; border-bottom: 1px solid var(--border); }
.calc-output-item:last-of-type { border-bottom: none; }
.calc-output-item .output-label { font-size: 0.78rem; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 0.3rem; }
.calc-output-item .output-value { font-family: 'Bebas Neue', cursive; font-size: 2rem; color: var(--accent-gold); line-height: 1.1; }
.calc-cta { margin-top: 1.75rem; width: 100%; text-align: center; }

/* ============ MAPA ============ */
.mapa { background: var(--bg-primary); padding: 0; }
.mapa-wrap { display: grid; grid-template-columns: 300px 1fr; min-height: 480px; }
.mapa-sidebar { background: var(--bg-card); border-right: 1px solid var(--border); padding: 2.5rem 2rem; }
.mapa-sidebar h3 { font-family: 'Inter', sans-serif; font-size: 1rem; font-weight: 600; margin-bottom: 1.75rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border); }
.mapa-location { padding: 1rem 0; border-bottom: 1px solid var(--border); cursor: pointer; transition: color var(--transition); }
.mapa-location:hover, .mapa-location.active { color: var(--accent-gold); }
.mapa-location h4 { font-family: 'Inter', sans-serif; font-size: 0.9rem; font-weight: 600; }
.mapa-location p { font-size: 0.75rem; color: var(--text-secondary); margin-top: 0.25rem; }
.mapa-iframe { width: 100%; height: 100%; min-height: 480px; border: none; filter: grayscale(100%) invert(90%) contrast(90%); }

/* ============ CONTACTO ============ */
.contacto { background: var(--bg-secondary); }
.contacto-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; align-items: start; margin-top: 3rem; }
.contacto-info h3 { font-family: 'Inter', sans-serif; font-size: 1.1rem; font-weight: 600; margin-bottom: 0.4rem; }
.contacto-info p { color: var(--text-secondary); font-size: 0.9rem; line-height: 1.7; }
.contacto-detail { display: flex; gap: 1rem; margin-top: 2rem; }
.contacto-detail-item { display: flex; align-items: flex-start; gap: 0.75rem; padding: 1rem; background: var(--bg-card); flex: 1; border: 1px solid var(--border); }
.contacto-detail-item svg { width: 18px; height: 18px; stroke: var(--accent-gold); fill: none; flex-shrink: 0; margin-top: 2px; }
.contacto-detail-item .detail-label { font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--text-secondary); margin-bottom: 0.2rem; }
.contacto-detail-item .detail-value { font-size: 0.85rem; font-weight: 500; }
.contact-form { display: flex; flex-direction: column; gap: 1.25rem; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; }
.form-group { display: flex; flex-direction: column; gap: 0.4rem; }
.form-group label { font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-secondary); }
.form-group input, .form-group select, .form-group textarea { background: var(--bg-card); border: 1px solid var(--border); color: var(--text-primary); padding: 0.85rem 1rem; font-size: 0.9rem; font-family: 'Inter', sans-serif; transition: border-color var(--transition); border-radius: var(--radius); outline: none; }
.form-group input:focus, .form-group select:focus, .form-group textarea:focus { border-color: var(--accent-gold); }
.form-group select option { background: var(--bg-card); }
.form-group textarea { resize: vertical; min-height: 100px; }
.contact-form .btn { align-self: flex-start; }

/* ============ RESPONSIVE — SECTIONS ============ */
@media (max-width: 1024px) {
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .desarrollos-grid { grid-template-columns: repeat(2, 1fr); }
  .amenidades-grid { grid-template-columns: repeat(2, 1fr); }
  .equipo-grid { grid-template-columns: repeat(3, 1fr); }
  .proceso-steps { grid-template-columns: repeat(2, 1fr); }
  .proceso-steps::before, .proceso-line { display: none; }
  .galeria-grid { columns: 2; }
  .calc-wrap { grid-template-columns: 1fr; }
  .contacto-grid { grid-template-columns: 1fr; }
  .nosotros-grid { grid-template-columns: 1fr; }
  .mapa-wrap { grid-template-columns: 1fr; }
}
@media (max-width: 768px) {
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .desarrollos-grid { grid-template-columns: 1fr; }
  .equipo-grid { grid-template-columns: repeat(2, 1fr); }
  .galeria-grid { columns: 1; }
  .form-row { grid-template-columns: 1fr; }
  .contacto-detail { flex-direction: column; }
}
```

---

### Task 4: animations.css

**Files:** Create `css/animations.css`

- [ ] Create `css/animations.css`:

```css
/* ============ REVEAL DEFAULTS ============ */
.reveal { opacity: 0; transform: translateY(40px); }
.reveal.visible { opacity: 1; transform: translateY(0); transition: opacity 0.7s ease, transform 0.7s ease; }
.reveal-left { opacity: 0; transform: translateX(-40px); }
.reveal-left.visible { opacity: 1; transform: translateX(0); transition: opacity 0.7s ease, transform 0.7s ease; }
.reveal-right { opacity: 0; transform: translateX(40px); }
.reveal-right.visible { opacity: 1; transform: translateX(0); transition: opacity 0.7s ease, transform 0.7s ease; }
.stagger-children > * { opacity: 0; transform: translateY(30px); }
.stagger-children.visible > *:nth-child(1) { animation: fadeUp 0.6s ease 0.0s forwards; }
.stagger-children.visible > *:nth-child(2) { animation: fadeUp 0.6s ease 0.1s forwards; }
.stagger-children.visible > *:nth-child(3) { animation: fadeUp 0.6s ease 0.2s forwards; }
.stagger-children.visible > *:nth-child(4) { animation: fadeUp 0.6s ease 0.3s forwards; }
.stagger-children.visible > *:nth-child(5) { animation: fadeUp 0.6s ease 0.4s forwards; }
.stagger-children.visible > *:nth-child(6) { animation: fadeUp 0.6s ease 0.5s forwards; }
.stagger-children.visible > *:nth-child(7) { animation: fadeUp 0.6s ease 0.6s forwards; }
.stagger-children.visible > *:nth-child(8) { animation: fadeUp 0.6s ease 0.7s forwards; }
@keyframes fadeUp { to { opacity: 1; transform: translateY(0); } }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }

/* prefers-reduced-motion */
@media (prefers-reduced-motion: reduce) {
  .reveal, .reveal-left, .reveal-right, .stagger-children > * { opacity: 1; transform: none; animation: none; transition: none; }
  .hero-title .char { animation: none !important; }
}
```

---

### Task 5: index.html — head + nav + hero

**Files:** Create `index.html`

- [ ] Create `index.html` with head, nav, hero sections:

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Concreta Desarrollos — Constructora en San Nicolás de los Garza, N.L.</title>
  <meta name="description" content="Más de 10 años construyendo el hogar de tu vida en Nuevo León. Fraccionamientos privados con amenidades premium." />
  <meta property="og:title" content="Concreta Desarrollos" />
  <meta property="og:description" content="Construimos tu futuro en Nuevo León." />
  <meta property="og:image" content="assets/images/og-image.jpg" />

  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Inter:wght@300;400;500;600&family=Bebas+Neue&display=swap" rel="stylesheet" />

  <!-- Swiper -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css" />
  <!-- GLightbox -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/glightbox/dist/css/glightbox.min.css" />

  <!-- CSS -->
  <link rel="stylesheet" href="css/main.css" />
  <link rel="stylesheet" href="css/hero.css" />
  <link rel="stylesheet" href="css/sections.css" />
  <link rel="stylesheet" href="css/animations.css" />
</head>
<body>

<!-- NAV -->
<nav class="nav" id="nav">
  <a href="/" class="nav-logo">
    <span>CONCRETA</span>
  </a>
  <ul class="nav-links">
    <li><a href="#nosotros">Nosotros</a></li>
    <li><a href="#desarrollos">Desarrollos</a></li>
    <li><a href="#proceso">Proceso</a></li>
    <li><a href="#equipo">Equipo</a></li>
    <li><a href="#galeria">Galería</a></li>
    <li><a href="#contacto">Contacto</a></li>
  </ul>
  <div class="nav-cta">
    <a href="https://wa.me/528128740060" class="btn btn-gold" target="_blank">WhatsApp</a>
  </div>
  <button class="hamburger" id="hamburger" aria-label="Menú">
    <span></span><span></span><span></span>
  </button>
</nav>

<!-- MOBILE NAV -->
<div class="nav-mobile" id="nav-mobile">
  <button id="close-mobile" style="position:absolute;top:2rem;right:2rem;background:none;border:none;color:var(--text-primary);font-size:1.5rem;cursor:pointer;">✕</button>
  <a href="#nosotros" class="mobile-link">Nosotros</a>
  <a href="#desarrollos" class="mobile-link">Desarrollos</a>
  <a href="#proceso" class="mobile-link">Proceso</a>
  <a href="#equipo" class="mobile-link">Equipo</a>
  <a href="#galeria" class="mobile-link">Galería</a>
  <a href="#contacto" class="mobile-link">Contacto</a>
  <a href="https://wa.me/528128740060" class="btn btn-gold" target="_blank">WhatsApp</a>
</div>

<!-- HERO -->
<section class="hero" id="hero">
  <div class="hero-video-wrap">
    <video autoplay muted loop playsinline poster="assets/images/hero-poster.jpg">
      <source src="assets/video/hero-bg.mp4" type="video/mp4" />
    </video>
  </div>
  <div class="hero-noise"></div>
  <div class="hero-content container">
    <div class="hero-label">
      <div class="hero-label-line"></div>
      <span>San Nicolás de los Garza, N.L.</span>
    </div>
    <h1 class="hero-title">
      <span class="line">CONSTRUIMOS</span>
      <span class="line">TU FUTURO.</span>
    </h1>
    <div class="hero-gold-line"></div>
    <p class="hero-subtitle">
      Más de 10 años transformando familias en propietarios.<br>
      Fraccionamientos privados con diseño y comunidad.
    </p>
    <div class="hero-ctas">
      <a href="#desarrollos" class="btn btn-gold">Ver Desarrollos</a>
      <a href="#contacto" class="btn btn-ghost">Contáctanos</a>
    </div>
  </div>
  <div class="hero-scroll">
    <span>Scroll</span>
    <div class="hero-scroll-arrow"></div>
  </div>
</section>
```

---

### Task 6: index.html — stats + nosotros + desarrollos

- [ ] Continue `index.html` — append after hero closing `</section>`:

```html
<!-- STATS -->
<section class="stats" id="stats">
  <div class="container">
    <div class="stats-grid stagger-children">
      <div class="stat-item">
        <span class="stat-number" data-count="10">0</span>
        <span class="stat-label">Años de experiencia</span>
      </div>
      <div class="stat-item">
        <span class="stat-number" data-count="4000" data-suffix="+">0</span>
        <span class="stat-label">Viviendas construidas</span>
      </div>
      <div class="stat-item">
        <span class="stat-number" data-count="3">0</span>
        <span class="stat-label">Desarrollos activos</span>
      </div>
      <div class="stat-item">
        <span class="stat-number" data-count="5">0</span>
        <span class="stat-label">Asesoras especializadas</span>
      </div>
    </div>
  </div>
</section>

<!-- NOSOTROS -->
<section class="nosotros" id="nosotros">
  <div class="container">
    <div class="nosotros-grid">
      <div class="nosotros-image-wrap reveal-left">
        <img src="https://concretadesarrollos.com/wp-content/uploads/2023/01/concreta-nosotros.jpg"
             onerror="this.src='https://placehold.co/600x750/1E1E1E/C9A84C?text=Concreta'" alt="Concreta Desarrollos equipo" loading="lazy" />
        <div class="nosotros-image-accent"></div>
      </div>
      <div class="nosotros-content reveal-right">
        <span class="label">Quiénes somos</span>
        <h2 class="section-title">Construimos hogares,<br>creamos comunidades.</h2>
        <div class="gold-line"></div>
        <p class="section-subtitle">
          En Concreta Desarrollos creemos que cada hogar es el reflejo de los sueños de una familia.
          Desde San Nicolás de los Garza, hemos construido más de 4,000 viviendas en Nuevo León,
          con el compromiso de ofrecer espacios modernos, seguros y llenos de vida.
        </p>
        <div class="nosotros-values stagger-children">
          <div class="value-item">
            <h4>Innovación</h4>
            <p>Diseños modernos que superan expectativas y tendencias del mercado.</p>
          </div>
          <div class="value-item">
            <h4>Seguridad</h4>
            <p>Fraccionamientos privados con control de acceso 24/7.</p>
          </div>
          <div class="value-item">
            <h4>Comunidad</h4>
            <p>Amenidades que fomentan el bienestar y la convivencia familiar.</p>
          </div>
          <div class="value-item">
            <h4>Acompañamiento</h4>
            <p>Asesoría personalizada desde el primer contacto hasta la entrega.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- DESARROLLOS -->
<section class="desarrollos" id="desarrollos">
  <div class="container">
    <span class="label reveal">Nuestros Proyectos</span>
    <h2 class="section-title reveal">Desarrollos en venta</h2>
    <div class="gold-line reveal"></div>
    <div class="desarrollos-filter reveal">
      <button class="filter-btn active" data-filter="all">Todos</button>
      <button class="filter-btn" data-filter="disponible">Disponible</button>
      <button class="filter-btn" data-filter="preventa">Preventa</button>
    </div>
    <div class="desarrollos-grid stagger-children">

      <div class="project-card" data-status="disponible">
        <img class="project-card-img" loading="lazy"
          src="https://concretadesarrollos.com/wp-content/uploads/2023/01/cerradas-rinconada.jpg"
          onerror="this.src='https://placehold.co/600x800/1E1E1E/C9A84C?text=Cerradas+de+Rinconada'"
          alt="Cerradas de Rinconada" />
        <div class="project-card-overlay"></div>
        <div class="project-card-content">
          <span class="project-card-badge">Disponible</span>
          <h3>Cerradas de Rinconada</h3>
          <p class="project-card-location">📍 Apodaca, N.L.</p>
          <p class="project-card-price">Desde $3,500,000 MXN</p>
          <a href="desarrollos/cerradas-de-rinconada.html" class="project-card-cta">Ver desarrollo</a>
        </div>
      </div>

      <div class="project-card" data-status="disponible">
        <img class="project-card-img" loading="lazy"
          src="https://concretadesarrollos.com/wp-content/uploads/2023/01/vistas-mitras.jpg"
          onerror="this.src='https://placehold.co/600x800/1E1E1E/C9A84C?text=Vistas+de+las+Mitras'"
          alt="Vistas de las Mitras" />
        <div class="project-card-overlay"></div>
        <div class="project-card-content">
          <span class="project-card-badge">Disponible</span>
          <h3>Vistas de las Mitras</h3>
          <p class="project-card-location">📍 García, N.L.</p>
          <p class="project-card-price">Desde $720,000 MXN</p>
          <a href="desarrollos/vistas-de-las-mitras.html" class="project-card-cta">Ver desarrollo</a>
        </div>
      </div>

      <div class="project-card" data-status="preventa">
        <img class="project-card-img" loading="lazy"
          src="https://concretadesarrollos.com/wp-content/uploads/2023/01/villas-alcala.jpg"
          onerror="this.src='https://placehold.co/600x800/1E1E1E/C9A84C?text=Villas+de+Alca%C3%A1'"
          alt="Villas de Alcalá" />
        <div class="project-card-overlay"></div>
        <div class="project-card-content">
          <span class="project-card-badge" style="background:var(--accent-light);color:#0A0A0A;">Preventa</span>
          <h3>Villas de Alcalá</h3>
          <p class="project-card-location">📍 Ciénega de Flores, N.L.</p>
          <p class="project-card-price">Precio en preventa</p>
          <a href="desarrollos/villas-de-alcala.html" class="project-card-cta">Ver desarrollo</a>
        </div>
      </div>

    </div>
  </div>
</section>
```

---

### Task 7: index.html — proceso + amenidades + equipo + galería

- [ ] Continue `index.html` — append:

```html
<!-- PROCESO -->
<section class="proceso" id="proceso">
  <div class="container">
    <span class="label reveal">Cómo trabajamos</span>
    <h2 class="section-title reveal">Tu camino a casa,<br>paso a paso.</h2>
    <div class="gold-line reveal"></div>
    <div class="proceso-steps stagger-children">
      <div class="proceso-line" id="proceso-line"></div>
      <div class="paso active">
        <span class="paso-num">01</span>
        <div class="paso-icon">
          <svg viewBox="0 0 24 24" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" /></svg>
        </div>
        <h4>Asesoría</h4>
        <p>Conocemos tus necesidades y te presentamos el desarrollo ideal.</p>
      </div>
      <div class="paso">
        <span class="paso-num">02</span>
        <div class="paso-icon">
          <svg viewBox="0 0 24 24" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" /></svg>
        </div>
        <h4>Proyecto</h4>
        <p>Seleccionas el modelo de vivienda y gestionamos el financiamiento.</p>
      </div>
      <div class="paso">
        <span class="paso-num">03</span>
        <div class="paso-icon">
          <svg viewBox="0 0 24 24" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" /></svg>
        </div>
        <h4>Construcción</h4>
        <p>Seguimiento puntual de obra con estándares de calidad garantizados.</p>
      </div>
      <div class="paso">
        <span class="paso-num">04</span>
        <div class="paso-icon">
          <svg viewBox="0 0 24 24" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" /></svg>
        </div>
        <h4>Entrega</h4>
        <p>Recibe las llaves de tu hogar y el respaldo postventa de Concreta.</p>
      </div>
    </div>
  </div>
</section>

<!-- AMENIDADES -->
<section class="amenidades" id="amenidades">
  <div class="container">
    <span class="label reveal">Lo que incluye tu comunidad</span>
    <h2 class="section-title reveal">Amenidades que<br>hacen la diferencia.</h2>
    <div class="gold-line reveal"></div>
    <div class="amenidades-grid stagger-children">
      <div class="amenidad-item">
        <div class="amenidad-icon"><svg viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" /></svg></div>
        <h4>Palapa</h4>
      </div>
      <div class="amenidad-item">
        <div class="amenidad-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke-linecap="round" /><path stroke-linecap="round" d="M12 2a10 10 0 100 20A10 10 0 0012 2zm0 0v20M2 12h20" /></svg></div>
        <h4>Cancha de Fútbol</h4>
      </div>
      <div class="amenidad-item">
        <div class="amenidad-icon"><svg viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" /></svg></div>
        <h4>Área de Juegos</h4>
      </div>
      <div class="amenidad-item">
        <div class="amenidad-icon"><svg viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg></div>
        <h4>Fraccionamiento Privado</h4>
      </div>
      <div class="amenidad-item">
        <div class="amenidad-icon"><svg viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg></div>
        <h4>Seguridad 24h</h4>
      </div>
      <div class="amenidad-item">
        <div class="amenidad-icon"><svg viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" /></svg></div>
        <h4>Áreas Verdes</h4>
      </div>
      <div class="amenidad-item">
        <div class="amenidad-icon"><svg viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" /></svg></div>
        <h4>Estacionamiento</h4>
      </div>
      <div class="amenidad-item">
        <div class="amenidad-icon"><svg viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" /></svg></div>
        <h4>Iluminación LED</h4>
      </div>
    </div>
  </div>
</section>

<!-- EQUIPO -->
<section class="equipo" id="equipo">
  <div class="container">
    <span class="label reveal">Nuestro equipo</span>
    <h2 class="section-title reveal">Asesoras que te<br>acompañan siempre.</h2>
    <div class="gold-line reveal"></div>
    <div class="equipo-grid stagger-children">
      <div class="equipo-card">
        <div class="equipo-card-inner">
          <div class="equipo-front">
            <img src="https://placehold.co/300x400/1E1E1E/C9A84C?text=Rosario+O." alt="Rosario Otero" loading="lazy" />
            <div class="equipo-front-overlay"><h4>Rosario Otero</h4><span>Asesora Inmobiliaria</span></div>
          </div>
          <div class="equipo-back">
            <h4>Rosario Otero</h4>
            <span>Asesora Inmobiliaria</span>
            <a href="https://wa.me/528128740060?text=Hola%20Rosario,%20me%20interesa%20un%20desarrollo" class="btn btn-gold" target="_blank">Contactar</a>
          </div>
        </div>
      </div>
      <div class="equipo-card">
        <div class="equipo-card-inner">
          <div class="equipo-front">
            <img src="https://placehold.co/300x400/1E1E1E/C9A84C?text=Anabel+G." alt="Anabel González" loading="lazy" />
            <div class="equipo-front-overlay"><h4>Anabel González</h4><span>Asesora Inmobiliaria</span></div>
          </div>
          <div class="equipo-back">
            <h4>Anabel González</h4>
            <span>Asesora Inmobiliaria</span>
            <a href="https://wa.me/528128740060" class="btn btn-gold" target="_blank">Contactar</a>
          </div>
        </div>
      </div>
      <div class="equipo-card">
        <div class="equipo-card-inner">
          <div class="equipo-front">
            <img src="https://placehold.co/300x400/1E1E1E/C9A84C?text=Karla+I." alt="Karla Infante" loading="lazy" />
            <div class="equipo-front-overlay"><h4>Karla Infante</h4><span>Asesora Inmobiliaria</span></div>
          </div>
          <div class="equipo-back">
            <h4>Karla Infante</h4>
            <span>Asesora Inmobiliaria</span>
            <a href="https://wa.me/528128740060" class="btn btn-gold" target="_blank">Contactar</a>
          </div>
        </div>
      </div>
      <div class="equipo-card">
        <div class="equipo-card-inner">
          <div class="equipo-front">
            <img src="https://placehold.co/300x400/1E1E1E/C9A84C?text=Adriana+S." alt="Adriana Sánchez" loading="lazy" />
            <div class="equipo-front-overlay"><h4>Adriana Sánchez</h4><span>Asesora Inmobiliaria</span></div>
          </div>
          <div class="equipo-back">
            <h4>Adriana Sánchez</h4>
            <span>Asesora Inmobiliaria</span>
            <a href="https://wa.me/528128740060" class="btn btn-gold" target="_blank">Contactar</a>
          </div>
        </div>
      </div>
      <div class="equipo-card">
        <div class="equipo-card-inner">
          <div class="equipo-front">
            <img src="https://placehold.co/300x400/1E1E1E/C9A84C?text=Ilda+E." alt="Ilda Elizalde" loading="lazy" />
            <div class="equipo-front-overlay"><h4>Ilda Elizalde</h4><span>Asesora Inmobiliaria</span></div>
          </div>
          <div class="equipo-back">
            <h4>Ilda Elizalde</h4>
            <span>Asesora Inmobiliaria</span>
            <a href="https://wa.me/528128740060" class="btn btn-gold" target="_blank">Contactar</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- GALERIA -->
<section class="galeria" id="galeria">
  <div class="container">
    <span class="label reveal">Galería</span>
    <h2 class="section-title reveal">Nuestros desarrollos<br>en imágenes.</h2>
    <div class="gold-line reveal"></div>
    <div class="galeria-filter reveal">
      <button class="filter-btn active" data-gal="all">Todos</button>
      <button class="filter-btn" data-gal="exteriores">Exteriores</button>
      <button class="filter-btn" data-gal="interiores">Interiores</button>
      <button class="filter-btn" data-gal="amenidades">Amenidades</button>
    </div>
    <div class="galeria-grid">
      <a href="https://placehold.co/800x600/1E1E1E/C9A84C?text=Exterior+1" class="galeria-item glightbox" data-gal="exteriores" data-gallery="concreta-gallery" data-description="Cerradas de Rinconada — Fachada">
        <img src="https://placehold.co/400x300/1E1E1E/C9A84C?text=Exterior+1" alt="Exterior" loading="lazy" />
        <div class="galeria-item-overlay"><svg viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6" /></svg></div>
      </a>
      <a href="https://placehold.co/800x1000/141414/C9A84C?text=Interior+1" class="galeria-item glightbox" data-gal="interiores" data-gallery="concreta-gallery" data-description="Cocina — Vistas de las Mitras">
        <img src="https://placehold.co/400x500/141414/C9A84C?text=Interior+1" alt="Interior" loading="lazy" />
        <div class="galeria-item-overlay"><svg viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6" /></svg></div>
      </a>
      <a href="https://placehold.co/800x600/1E1E1E/C9A84C?text=Amenidad+1" class="galeria-item glightbox" data-gal="amenidades" data-gallery="concreta-gallery" data-description="Palapa — Cerradas de Rinconada">
        <img src="https://placehold.co/400x300/1E1E1E/C9A84C?text=Amenidad+1" alt="Amenidad" loading="lazy" />
        <div class="galeria-item-overlay"><svg viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6" /></svg></div>
      </a>
      <a href="https://placehold.co/800x600/141414/C9A84C?text=Exterior+2" class="galeria-item glightbox" data-gal="exteriores" data-gallery="concreta-gallery" data-description="Villas de Alcalá — Vista aérea">
        <img src="https://placehold.co/400x300/141414/C9A84C?text=Exterior+2" alt="Exterior 2" loading="lazy" />
        <div class="galeria-item-overlay"><svg viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6" /></svg></div>
      </a>
      <a href="https://placehold.co/800x1000/1E1E1E/C9A84C?text=Interior+2" class="galeria-item glightbox" data-gal="interiores" data-gallery="concreta-gallery" data-description="Sala — Cerradas de Rinconada">
        <img src="https://placehold.co/400x500/1E1E1E/C9A84C?text=Interior+2" alt="Interior 2" loading="lazy" />
        <div class="galeria-item-overlay"><svg viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6" /></svg></div>
      </a>
      <a href="https://placehold.co/800x600/141414/C9A84C?text=Amenidad+2" class="galeria-item glightbox" data-gal="amenidades" data-gallery="concreta-gallery" data-description="Cancha de Fútbol">
        <img src="https://placehold.co/400x300/141414/C9A84C?text=Amenidad+2" alt="Amenidad 2" loading="lazy" />
        <div class="galeria-item-overlay"><svg viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6" /></svg></div>
      </a>
    </div>
  </div>
</section>
```

---

### Task 8: index.html — calculadora + mapa + contacto + footer + scripts

- [ ] Continue `index.html` — append:

```html
<!-- CALCULADORA -->
<section class="calculadora" id="calculadora">
  <div class="container">
    <span class="label reveal">Herramienta financiera</span>
    <h2 class="section-title reveal">Calcula tu<br>inversión hoy.</h2>
    <div class="gold-line reveal"></div>
    <div class="calc-wrap reveal">
      <div class="calc-controls">
        <div class="calc-field">
          <label>Precio del inmueble <strong id="lbl-precio">$1,500,000</strong></label>
          <input type="range" id="calc-precio" min="500000" max="5000000" step="50000" value="1500000" />
        </div>
        <div class="calc-field">
          <label>Enganche <strong id="lbl-enganche">20%</strong></label>
          <input type="range" id="calc-enganche" min="10" max="50" step="1" value="20" />
        </div>
        <div class="calc-field">
          <label>Plazo del crédito <strong id="lbl-plazo">20 años</strong></label>
          <input type="range" id="calc-plazo" min="5" max="30" step="1" value="20" />
        </div>
        <div class="calc-field">
          <label>Tasa de interés anual <strong id="lbl-tasa">10%</strong></label>
          <input type="range" id="calc-tasa" min="8" max="18" step="0.5" value="10" />
        </div>
      </div>
      <div class="calc-result">
        <h3>Estimación de pago</h3>
        <div class="calc-output-item">
          <div class="output-label">Enganche total</div>
          <div class="output-value" id="out-enganche">$300,000</div>
        </div>
        <div class="calc-output-item">
          <div class="output-label">Monto del crédito</div>
          <div class="output-value" id="out-credito">$1,200,000</div>
        </div>
        <div class="calc-output-item">
          <div class="output-label">Mensualidad estimada</div>
          <div class="output-value" id="out-mensualidad">$11,580</div>
        </div>
        <div class="calc-output-item">
          <div class="output-label">Total a pagar</div>
          <div class="output-value" id="out-total">$2,779,200</div>
        </div>
        <a href="https://wa.me/528128740060?text=Hola,%20quiero%20hablar%20con%20un%20asesor%20sobre%20financiamiento" class="btn btn-gold calc-cta" target="_blank">Hablar con un asesor</a>
      </div>
    </div>
  </div>
</section>

<!-- MAPA -->
<section class="mapa" id="mapa">
  <div class="mapa-wrap">
    <div class="mapa-sidebar">
      <h3>Nuestros desarrollos</h3>
      <div class="mapa-location active" onclick="setMap('rinconada')">
        <h4>Cerradas de Rinconada</h4>
        <p>Apodaca, Nuevo León</p>
      </div>
      <div class="mapa-location" onclick="setMap('mitras')">
        <h4>Vistas de las Mitras</h4>
        <p>García, Nuevo León</p>
      </div>
      <div class="mapa-location" onclick="setMap('alcala')">
        <h4>Villas de Alcalá</h4>
        <p>Ciénega de Flores, N.L.</p>
      </div>
    </div>
    <iframe id="mapa-frame" class="mapa-iframe" loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade"
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3594.5!2d-100.19!3d25.68!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDQwJzQ4LjAiTiAxMDDCsDExJzI0LjAiVw!5e0!3m2!1ses!2smx!4v1">
    </iframe>
  </div>
</section>

<!-- CONTACTO -->
<section class="contacto" id="contacto">
  <div class="container">
    <span class="label reveal">Hablemos</span>
    <h2 class="section-title reveal">Comienza tu camino<br>a casa hoy.</h2>
    <div class="gold-line reveal"></div>
    <div class="contacto-grid reveal">
      <div class="contacto-info">
        <h3>Estamos para ayudarte</h3>
        <p>Nuestras asesoras especializadas están listas para guiarte en cada paso del proceso. Desde elegir el desarrollo ideal hasta gestionar tu financiamiento.</p>
        <div class="contacto-detail">
          <div class="contacto-detail-item">
            <svg viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>
            <div>
              <div class="detail-label">Dirección</div>
              <div class="detail-value">López Rayón 202 Norte, Centro, San Nicolás de los Garza</div>
            </div>
          </div>
          <div class="contacto-detail-item">
            <svg viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>
            <div>
              <div class="detail-label">WhatsApp</div>
              <div class="detail-value">(81) 2874-0060</div>
            </div>
          </div>
        </div>
      </div>
      <form class="contact-form" id="contact-form">
        <div class="form-row">
          <div class="form-group">
            <label for="cf-nombre">Nombre</label>
            <input type="text" id="cf-nombre" name="nombre" placeholder="Tu nombre completo" required />
          </div>
          <div class="form-group">
            <label for="cf-telefono">Teléfono</label>
            <input type="tel" id="cf-telefono" name="telefono" placeholder="(81) 0000-0000" required />
          </div>
        </div>
        <div class="form-group">
          <label for="cf-email">Correo electrónico</label>
          <input type="email" id="cf-email" name="email" placeholder="tucorreo@email.com" />
        </div>
        <div class="form-group">
          <label for="cf-desarrollo">Desarrollo de interés</label>
          <select id="cf-desarrollo" name="desarrollo">
            <option value="">Selecciona un desarrollo</option>
            <option>Cerradas de Rinconada</option>
            <option>Vistas de las Mitras</option>
            <option>Villas de Alcalá</option>
            <option>Información general</option>
          </select>
        </div>
        <div class="form-group">
          <label for="cf-mensaje">Mensaje</label>
          <textarea id="cf-mensaje" name="mensaje" placeholder="¿En qué te podemos ayudar?"></textarea>
        </div>
        <button type="submit" class="btn btn-gold">Enviar mensaje →</button>
      </form>
    </div>
  </div>
</section>

<!-- FOOTER -->
<footer>
  <div class="footer-grid">
    <div class="footer-brand">
      <span style="font-family:'Playfair Display',serif;font-size:1.75rem;font-weight:900;">CONCRETA</span>
      <p>Construimos el hogar de tu vida en Nuevo León. Más de 10 años de experiencia, más de 4,000 familias satisfechas.</p>
      <div class="footer-social">
        <a href="https://facebook.com/concretadesarrollos" target="_blank" aria-label="Facebook">f</a>
        <a href="#" aria-label="Instagram">ig</a>
        <a href="#" aria-label="WhatsApp">wa</a>
      </div>
    </div>
    <div class="footer-col">
      <h4>Desarrollos</h4>
      <ul>
        <li><a href="desarrollos/cerradas-de-rinconada.html">Cerradas de Rinconada</a></li>
        <li><a href="desarrollos/vistas-de-las-mitras.html">Vistas de las Mitras</a></li>
        <li><a href="desarrollos/villas-de-alcala.html">Villas de Alcalá</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Empresa</h4>
      <ul>
        <li><a href="#nosotros">Nosotros</a></li>
        <li><a href="#proceso">Proceso</a></li>
        <li><a href="#equipo">Equipo</a></li>
        <li><a href="#galeria">Galería</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Contacto</h4>
      <ul>
        <li><a href="tel:+528128740060">(81) 2874-0060</a></li>
        <li><a href="https://wa.me/528128740060" target="_blank">WhatsApp</a></li>
        <li><a href="#contacto">Formulario</a></li>
        <li><a href="#mapa">Ubicación</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <span>© 2024 Concreta Desarrollos. Todos los derechos reservados.</span>
    <span>San Nicolás de los Garza, Nuevo León, México</span>
  </div>
</footer>

<!-- WHATSAPP FLOAT -->
<a href="https://wa.me/528128740060" class="whatsapp-float" target="_blank" aria-label="WhatsApp">
  <svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
</a>

<!-- SCRIPTS -->
<script src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/glightbox/dist/js/glightbox.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script src="js/calculator.js"></script>
<script src="js/hero.js"></script>
<script src="js/scroll.js"></script>
<script src="js/main.js"></script>
</body>
</html>
```

---

### Task 9: hero.js — GSAP hero animation

**Files:** Create `js/hero.js`

- [ ] Create `js/hero.js`:

```js
function splitTextToChars(el) {
  const lines = el.querySelectorAll('.line');
  lines.forEach(line => {
    const text = line.textContent;
    line.textContent = '';
    [...text].forEach(char => {
      const span = document.createElement('span');
      span.className = 'char';
      span.textContent = char === ' ' ? ' ' : char;
      line.appendChild(span);
    });
  });
  return el.querySelectorAll('.char');
}

function initHero() {
  const title = document.querySelector('.hero-title');
  if (!title) return;

  const chars = splitTextToChars(title);
  const label = document.querySelector('.hero-label');
  const goldLine = document.querySelector('.hero-gold-line');
  const subtitle = document.querySelector('.hero-subtitle');
  const ctas = document.querySelector('.hero-ctas');
  const scrollInd = document.querySelector('.hero-scroll');

  gsap.set(chars, { y: 80, opacity: 0 });

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.to(label, { opacity: 1, y: 0, duration: 0.6 }, 0.4)
    .to(chars, { y: 0, opacity: 1, duration: 0.8, stagger: 0.04 }, 0.9)
    .to(goldLine, { width: 80, duration: 0.6, ease: 'power2.inOut' }, 1.8)
    .to(subtitle, { opacity: 1, y: 0, duration: 0.7 }, 2.0)
    .to(ctas, { opacity: 1, y: 0, duration: 0.6 }, 2.3)
    .to(scrollInd, { opacity: 1, duration: 0.5 }, 2.6);

  // Parallax on scroll
  gsap.to('.hero-video-wrap video', {
    yPercent: 30,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 }
  });
}

document.addEventListener('DOMContentLoaded', initHero);
```

---

### Task 10: scroll.js — ScrollTrigger reveals + counters

**Files:** Create `js/scroll.js`

- [ ] Create `js/scroll.js`:

```js
function initScrollAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  // Generic reveal classes
  document.querySelectorAll('.reveal').forEach(el => {
    gsap.fromTo(el,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true } }
    );
  });

  document.querySelectorAll('.reveal-left').forEach(el => {
    gsap.fromTo(el,
      { x: -60, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 80%', once: true } }
    );
  });

  document.querySelectorAll('.reveal-right').forEach(el => {
    gsap.fromTo(el,
      { x: 60, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 80%', once: true } }
    );
  });

  document.querySelectorAll('.stagger-children').forEach(parent => {
    const children = parent.children;
    gsap.fromTo(children,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', stagger: 0.1,
        scrollTrigger: { trigger: parent, start: 'top 80%', once: true } }
    );
  });

  // Animated counters
  document.querySelectorAll('.stat-number[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to({ val: 0 }, {
          val: target,
          duration: 2,
          ease: 'power2.out',
          onUpdate: function () {
            el.textContent = Math.round(this.targets()[0].val).toLocaleString('es-MX') + suffix;
          }
        });
      }
    });
  });

  // Process line draw
  const procesoLine = document.getElementById('proceso-line');
  if (procesoLine) {
    gsap.to(procesoLine, {
      width: '80%',
      duration: 1.2,
      ease: 'power2.inOut',
      scrollTrigger: { trigger: '.proceso-steps', start: 'top 70%', once: true }
    });
  }

  // Nosotros parallax image
  gsap.to('.nosotros-image-wrap img', {
    yPercent: -15,
    ease: 'none',
    scrollTrigger: { trigger: '.nosotros', start: 'top bottom', end: 'bottom top', scrub: 1 }
  });
}

document.addEventListener('DOMContentLoaded', initScrollAnimations);
```

---

### Task 11: main.js — nav, mobile menu, filters, gallery, form, map

**Files:** Create `js/main.js`

- [ ] Create `js/main.js`:

```js
document.addEventListener('DOMContentLoaded', () => {

  // ---- Nav scroll state ----
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 80);
  }, { passive: true });

  // ---- Mobile menu ----
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('nav-mobile');
  const closeMobile = document.getElementById('close-mobile');

  hamburger?.addEventListener('click', () => {
    mobileNav.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
  closeMobile?.addEventListener('click', closeMobileMenu);
  mobileNav?.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });
  function closeMobileMenu() {
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
  }

  // ---- Desarrollos filter ----
  const filterBtns = document.querySelectorAll('.desarrollos-filter .filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      projectCards.forEach(card => {
        const show = f === 'all' || card.dataset.status === f;
        card.style.display = show ? 'block' : 'none';
      });
    });
  });

  // ---- Galería filter ----
  const galFilterBtns = document.querySelectorAll('.galeria-filter .filter-btn');
  const galItems = document.querySelectorAll('.galeria-item');
  galFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      galFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const g = btn.dataset.gal;
      galItems.forEach(item => {
        item.style.display = (g === 'all' || item.dataset.gal === g) ? 'block' : 'none';
      });
    });
  });

  // ---- GLightbox ----
  if (typeof GLightbox !== 'undefined') {
    GLightbox({ selector: '.glightbox', touchNavigation: true, loop: true, autoplayVideos: false });
  }

  // ---- Contact form → WhatsApp redirect ----
  document.getElementById('contact-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const nombre = document.getElementById('cf-nombre').value;
    const telefono = document.getElementById('cf-telefono').value;
    const desarrollo = document.getElementById('cf-desarrollo').value;
    const mensaje = document.getElementById('cf-mensaje').value;
    const text = encodeURIComponent(
      `Hola, soy ${nombre} (${telefono}). Me interesa: ${desarrollo || 'información general'}. ${mensaje}`
    );
    window.open(`https://wa.me/528128740060?text=${text}`, '_blank');
  });

  // ---- Smooth anchor scroll ----
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});

// ---- Map switcher ----
const mapSources = {
  rinconada: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3592!2d-100.18!3d25.78!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zQXBvZGFjYQ!5e0!3m2!1ses!2smx!4v1',
  mitras:    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3594!2d-100.59!3d25.79!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zR2FyY8OtYQ!5e0!3m2!1ses!2smx!4v1',
  alcala:    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3589!2d-100.19!3d25.95!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zQ2nDqW5lZ2E!5e0!3m2!1ses!2smx!4v1'
};
function setMap(key) {
  const frame = document.getElementById('mapa-frame');
  if (frame && mapSources[key]) frame.src = mapSources[key];
  document.querySelectorAll('.mapa-location').forEach(el => el.classList.remove('active'));
  event.currentTarget.classList.add('active');
}
```

---

### Task 12: calculator.js

**Files:** Create `js/calculator.js`

- [ ] Create `js/calculator.js`:

```js
function formatMXN(n) {
  return '$' + Math.round(n).toLocaleString('es-MX');
}

function calcular() {
  const precio     = parseFloat(document.getElementById('calc-precio').value);
  const pctEnganche = parseFloat(document.getElementById('calc-enganche').value) / 100;
  const anos       = parseFloat(document.getElementById('calc-plazo').value);
  const tasaAnual  = parseFloat(document.getElementById('calc-tasa').value) / 100;

  const enganche   = precio * pctEnganche;
  const credito    = precio - enganche;
  const meses      = anos * 12;
  const r          = tasaAnual / 12;
  const mensualidad = credito * (r * Math.pow(1 + r, meses)) / (Math.pow(1 + r, meses) - 1);
  const totalPago  = mensualidad * meses + enganche;

  document.getElementById('lbl-precio').textContent   = formatMXN(precio);
  document.getElementById('lbl-enganche').textContent  = Math.round(pctEnganche * 100) + '%';
  document.getElementById('lbl-plazo').textContent     = anos + ' años';
  document.getElementById('lbl-tasa').textContent      = (tasaAnual * 100).toFixed(1) + '%';

  document.getElementById('out-enganche').textContent   = formatMXN(enganche);
  document.getElementById('out-credito').textContent    = formatMXN(credito);
  document.getElementById('out-mensualidad').textContent = formatMXN(mensualidad);
  document.getElementById('out-total').textContent      = formatMXN(totalPago);
}

document.addEventListener('DOMContentLoaded', () => {
  ['calc-precio','calc-enganche','calc-plazo','calc-tasa'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', calcular);
  });
  calcular();
});
```

---

### Task 13: desarrollos/cerradas-de-rinconada.html

**Files:** Create `desarrollos/cerradas-de-rinconada.html`

- [ ] Create the file:

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Cerradas de Rinconada — Concreta Desarrollos</title>
  <meta name="description" content="Fraccionamiento privado en Apodaca, N.L. Desde $3,500,000 MXN. 2-3 niveles, palapa, cancha de fútbol y más." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Inter:wght@300;400;500;600&family=Bebas+Neue&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css" />
  <link rel="stylesheet" href="../css/main.css" />
  <link rel="stylesheet" href="../css/sections.css" />
  <link rel="stylesheet" href="../css/animations.css" />
  <style>
    .dev-hero { height: 70vh; position: relative; display: flex; align-items: flex-end; overflow: hidden; }
    .dev-hero-bg { position: absolute; inset: 0; }
    .dev-hero-bg img { width: 100%; height: 100%; object-fit: cover; }
    .dev-hero-bg::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to top, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.3) 60%); }
    .dev-hero-content { position: relative; z-index: 1; padding: 3rem 5%; width: 100%; }
    .dev-hero-content .label { display: block; margin-bottom: 0.75rem; }
    .dev-hero-content h1 { font-size: clamp(2.5rem, 5vw, 4.5rem); }
    .dev-info { padding: 80px 5%; }
    .dev-info-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 4rem; }
    .dev-specs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin: 2rem 0; }
    .spec-item { padding: 1.25rem; background: var(--bg-card); border: 1px solid var(--border); text-align: center; }
    .spec-item .spec-val { font-family: 'Bebas Neue', cursive; font-size: 1.8rem; color: var(--accent-gold); }
    .spec-item .spec-label { font-size: 0.75rem; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.08em; }
    .dev-swiper { width: 100%; height: 500px; margin: 3rem 0; }
    .dev-swiper .swiper-slide img { width: 100%; height: 100%; object-fit: cover; }
    .dev-cta-box { background: var(--bg-card); border: 1px solid var(--accent-gold); padding: 2.5rem; position: sticky; top: 120px; }
    .dev-cta-box h3 { font-family: 'Inter', sans-serif; font-size: 1.1rem; font-weight: 600; margin-bottom: 0.25rem; }
    .dev-cta-price { font-family: 'Bebas Neue', cursive; font-size: 2.5rem; color: var(--accent-gold); line-height: 1; margin: 0.75rem 0; }
    .dev-cta-box .btn { width: 100%; text-align: center; justify-content: center; margin-top: 1rem; }
    @media(max-width:768px){ .dev-info-grid{grid-template-columns:1fr;} .dev-specs{grid-template-columns:repeat(2,1fr);} .dev-swiper{height:300px;} }
  </style>
</head>
<body>
<nav class="nav scrolled" id="nav">
  <a href="/" class="nav-logo"><span>CONCRETA</span></a>
  <ul class="nav-links">
    <li><a href="/#nosotros">Nosotros</a></li>
    <li><a href="/#desarrollos">Desarrollos</a></li>
    <li><a href="/#proceso">Proceso</a></li>
    <li><a href="/#contacto">Contacto</a></li>
  </ul>
  <div class="nav-cta"><a href="https://wa.me/528128740060" class="btn btn-gold" target="_blank">WhatsApp</a></div>
</nav>

<section class="dev-hero">
  <div class="dev-hero-bg">
    <img src="https://placehold.co/1600x900/1E1E1E/C9A84C?text=Cerradas+de+Rinconada" alt="Cerradas de Rinconada" />
  </div>
  <div class="dev-hero-content container">
    <span class="label">Apodaca, Nuevo León</span>
    <h1>Cerradas de Rinconada</h1>
    <div class="gold-line"></div>
  </div>
</section>

<section class="dev-info">
  <div class="container">
    <div class="dev-info-grid">
      <div>
        <span class="label">El desarrollo</span>
        <h2 class="section-title reveal">Tu hogar ideal<br>en Apodaca.</h2>
        <div class="gold-line"></div>
        <p class="section-subtitle" style="margin-bottom:2rem;">Cerradas de Rinconada es un fraccionamiento privado con diseño moderno y amenidades de lujo en Apodaca, N.L. Disponibles modelos de 2 y 3 niveles con acabados premium.</p>
        <div class="dev-specs stagger-children">
          <div class="spec-item"><div class="spec-val">2-3</div><div class="spec-label">Niveles</div></div>
          <div class="spec-item"><div class="spec-val">3</div><div class="spec-label">Recámaras</div></div>
          <div class="spec-item"><div class="spec-val">2+</div><div class="spec-label">Baños</div></div>
          <div class="spec-item"><div class="spec-val">120+</div><div class="spec-label">m² construcción</div></div>
          <div class="spec-item"><div class="spec-val">2</div><div class="spec-label">Cajones garaje</div></div>
          <div class="spec-item"><div class="spec-val">24/7</div><div class="spec-label">Seguridad</div></div>
        </div>
        <h3 class="reveal" style="margin-top:3rem;margin-bottom:1.5rem;">Amenidades</h3>
        <ul style="list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:0.75rem;" class="stagger-children">
          <li style="color:var(--text-secondary);font-size:0.9rem;">✦ Palapa</li>
          <li style="color:var(--text-secondary);font-size:0.9rem;">✦ Cancha de Fútbol</li>
          <li style="color:var(--text-secondary);font-size:0.9rem;">✦ Área de Juegos</li>
          <li style="color:var(--text-secondary);font-size:0.9rem;">✦ Caseta de Vigilancia</li>
          <li style="color:var(--text-secondary);font-size:0.9rem;">✦ Áreas Verdes</li>
          <li style="color:var(--text-secondary);font-size:0.9rem;">✦ Iluminación LED</li>
        </ul>
      </div>
      <div>
        <div class="dev-cta-box">
          <h3>Disponible</h3>
          <div class="dev-cta-price">$3,500,000</div>
          <p style="font-size:0.8rem;color:var(--text-secondary);">Precio desde. Sujeto a disponibilidad.</p>
          <a href="https://wa.me/528128740060?text=Hola,%20me%20interesa%20Cerradas%20de%20Rinconada" class="btn btn-gold" target="_blank">Solicitar información</a>
          <a href="/#contacto" class="btn btn-ghost" style="margin-top:0.5rem;">Agendar visita</a>
        </div>
      </div>
    </div>

    <!-- Swiper gallery -->
    <div class="swiper dev-swiper reveal">
      <div class="swiper-wrapper">
        <div class="swiper-slide"><img src="https://placehold.co/1200x500/1E1E1E/C9A84C?text=Fachada" alt="Fachada" /></div>
        <div class="swiper-slide"><img src="https://placehold.co/1200x500/141414/C9A84C?text=Sala" alt="Sala" /></div>
        <div class="swiper-slide"><img src="https://placehold.co/1200x500/1E1E1E/C9A84C?text=Cocina" alt="Cocina" /></div>
        <div class="swiper-slide"><img src="https://placehold.co/1200x500/141414/C9A84C?text=Palapa" alt="Palapa" /></div>
      </div>
      <div class="swiper-pagination"></div>
      <div class="swiper-button-prev"></div>
      <div class="swiper-button-next"></div>
    </div>
  </div>
</section>

<a href="https://wa.me/528128740060" class="whatsapp-float" target="_blank" aria-label="WhatsApp">
  <svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
</a>

<script src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script src="../js/scroll.js"></script>
<script src="../js/main.js"></script>
<script>
  new Swiper('.dev-swiper', { loop: true, pagination: { el: '.swiper-pagination', clickable: true }, navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' } });
</script>
</body>
</html>
```

---

### Task 14: remaining project pages

**Files:** Create `desarrollos/vistas-de-las-mitras.html` and `desarrollos/villas-de-alcala.html`

- [ ] Create `desarrollos/vistas-de-las-mitras.html` — same structure as cerradas, with these differences:
  - title: "Vistas de las Mitras"
  - label: "García, Nuevo León"
  - price: "$720,000"
  - description: "Fraccionamiento privado en García, N.L. con modelos de 2 y 3 recámaras accesibles para tu familia."
  - WhatsApp text: `me%20interesa%20Vistas%20de%20las%20Mitras`

- [ ] Create `desarrollos/villas-de-alcala.html` — same structure, with:
  - title: "Villas de Alcalá"
  - label: "Ciénega de Flores, Nuevo León"
  - badge: "Preventa"
  - price: "Precio en Preventa"
  - description: "Nuevo desarrollo en Ciénega de Flores. Ubicación estratégica y preventa exclusiva con precios especiales."
  - WhatsApp text: `me%20interesa%20Villas%20de%20Alca%C3%A1`
