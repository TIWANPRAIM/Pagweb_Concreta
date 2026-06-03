function initScrollAnimations() {
  if (typeof gsap === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  // ---- Generic reveal: .label, .section-title, .gold-line, .section-subtitle ----
  const revealSelectors = [
    '.label', '.section-title', '.gold-line', '.section-subtitle',
    '.desarrollos-filter', '.galeria-filter'
  ];
  revealSelectors.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      if (el.closest('.hero')) return; // skip hero elements
      gsap.fromTo(el,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true } }
      );
    });
  });

  // ---- Nosotros image (parallax + fade) ----
  gsap.fromTo('.nosotros-image-wrap',
    { x: -60, opacity: 0 },
    { x: 0, opacity: 1, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: '.nosotros-image-wrap', start: 'top 80%', once: true } }
  );
  gsap.fromTo('.nosotros-content',
    { x: 60, opacity: 0 },
    { x: 0, opacity: 1, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: '.nosotros-content', start: 'top 80%', once: true } }
  );
  // Subtle parallax on nosotros image
  gsap.to('.nosotros-image-wrap img', {
    yPercent: -12,
    ease: 'none',
    scrollTrigger: { trigger: '.nosotros', start: 'top bottom', end: 'bottom top', scrub: 1.5 }
  });

  // ---- Stats grid ----
  gsap.fromTo('.stat-item',
    { y: 50, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', stagger: 0.12,
      scrollTrigger: { trigger: '.stats-grid', start: 'top 85%', once: true } }
  );

  // ---- Animated counters ----
  document.querySelectorAll('.stat-number[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 2.2,
          ease: 'power2.out',
          onUpdate: function() {
            el.textContent = Math.round(obj.val).toLocaleString('es-MX') + suffix;
          }
        });
      }
    });
  });

  // ---- Nosotros values grid ----
  gsap.fromTo('.value-item',
    { y: 30, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.1,
      scrollTrigger: { trigger: '.nosotros-values', start: 'top 85%', once: true } }
  );

  // ---- Project cards ----
  gsap.fromTo('.project-card',
    { y: 60, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.15,
      scrollTrigger: { trigger: '.desarrollos-grid', start: 'top 80%', once: true } }
  );

  // ---- Proceso steps ----
  gsap.fromTo('.paso',
    { y: 40, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', stagger: 0.18,
      scrollTrigger: { trigger: '.proceso-steps', start: 'top 80%', once: true } }
  );
  const lineEl = document.getElementById('proceso-line-fill');
  if (lineEl) {
    gsap.to(lineEl, {
      width: '76%',
      duration: 1.4,
      ease: 'power2.inOut',
      scrollTrigger: { trigger: '.proceso-steps', start: 'top 75%', once: true }
    });
  }

  // ---- Amenidades ----
  gsap.fromTo('.amenidad-item',
    { y: 40, opacity: 0, scale: 0.95 },
    { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'power3.out', stagger: 0.08,
      scrollTrigger: { trigger: '.amenidades-grid', start: 'top 80%', once: true } }
  );

  // ---- Equipo cards ----
  gsap.fromTo('.equipo-card',
    { y: 50, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', stagger: 0.1,
      scrollTrigger: { trigger: '.equipo-grid', start: 'top 80%', once: true } }
  );

  // ---- Galería items ----
  gsap.fromTo('.galeria-item',
    { scale: 0.95, opacity: 0 },
    { scale: 1, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.08,
      scrollTrigger: { trigger: '.galeria-grid', start: 'top 80%', once: true } }
  );

  // ---- Calculadora ----
  gsap.fromTo('.calc-wrap',
    { y: 40, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: '.calc-wrap', start: 'top 80%', once: true } }
  );

  // ---- Contacto ----
  gsap.fromTo('.contacto-info',
    { x: -50, opacity: 0 },
    { x: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: '.contacto-grid', start: 'top 80%', once: true } }
  );
  gsap.fromTo('.contact-form',
    { x: 50, opacity: 0 },
    { x: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: '.contacto-grid', start: 'top 80%', once: true } }
  );
}

document.addEventListener('DOMContentLoaded', initScrollAnimations);
