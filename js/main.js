document.addEventListener('DOMContentLoaded', () => {

  // ---- Hero video: always start from beginning on page load ----
  const heroVideo = document.querySelector('.hero-video-wrap video');
  if (heroVideo) {
    heroVideo.currentTime = 0;
    heroVideo.play().catch(() => {});
  }

  // ---- Nav scroll state ----
  const nav = document.getElementById('nav');
  if (nav) {
    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 80);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ---- Mobile menu ----
  const hamburger  = document.getElementById('hamburger');
  const mobileNav  = document.getElementById('nav-mobile');
  const closeMobileBtn = document.getElementById('close-mobile');

  function openMobile() {
    if (!mobileNav) return;
    mobileNav.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeMobile() {
    if (!mobileNav) return;
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger?.addEventListener('click', openMobile);
  closeMobileBtn?.addEventListener('click', closeMobile);
  mobileNav?.querySelectorAll('.mobile-link').forEach(link => link.addEventListener('click', closeMobile));

  // ---- Desarrollos filter ----
  const devFilterBtns = document.querySelectorAll('.desarrollos-filter .filter-btn');
  const projectCards  = document.querySelectorAll('.project-card');
  devFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      devFilterBtns.forEach(b => b.classList.remove('active'));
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
  const galItems      = document.querySelectorAll('.galeria-item');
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
    GLightbox({
      selector: '.glightbox',
      touchNavigation: true,
      loop: true,
      autoplayVideos: false,
      skin: 'clean'
    });
  }

  // ---- Contact form → WhatsApp ----
  document.getElementById('contact-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const nombre    = document.getElementById('cf-nombre')?.value || '';
    const telefono  = document.getElementById('cf-telefono')?.value || '';
    const desarrollo = document.getElementById('cf-desarrollo')?.value || 'información general';
    const mensaje   = document.getElementById('cf-mensaje')?.value || '';
    const text = encodeURIComponent(
      `Hola, soy ${nombre} (${telefono}). Me interesa: ${desarrollo}. ${mensaje}`
    );
    window.open(`https://wa.me/528128740060?text=${text}`, '_blank', 'noopener');
  });

  // ---- Smooth anchor scroll (for nav links) ----
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        closeMobile();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

});

// ---- Map switcher (global, called via onclick) ----
const mapSources = {
  rinconada: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3592.867!2d-100.18!3d25.78!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86629fc6b5d1d1a9%3A0x0!2zQXBvZGFjYQ!5e0!3m2!1ses!2smx!4v1',
  mitras:    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3594.5!2d-100.59!3d25.79!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zR2FyY8OtYSwgTi5MLg!5e0!3m2!1ses!2smx!4v1',
  alcala:    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3589.5!2d-100.19!3d25.95!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zQ2nDqW5lZ2EgZGUgRmxvcmVz!5e0!3m2!1ses!2smx!4v1'
};

function setMap(el, key) {
  const frame = document.getElementById('mapa-frame');
  if (frame && mapSources[key]) {
    frame.src = mapSources[key];
    frame.title = 'Mapa ' + key;
  }
  document.querySelectorAll('.mapa-location').forEach(loc => loc.classList.remove('active'));
  el.classList.add('active');
}
