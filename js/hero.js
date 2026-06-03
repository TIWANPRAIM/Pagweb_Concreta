function splitTextToChars(el) {
  const lines = el.querySelectorAll('.line');
  lines.forEach(line => {
    const text = line.textContent;
    line.innerHTML = '';
    [...text].forEach(char => {
      const span = document.createElement('span');
      span.className = 'char';
      span.textContent = char;
      span.style.display = 'inline-block';
      line.appendChild(span);
    });
  });
  return el.querySelectorAll('.char');
}

function initHero() {
  if (typeof gsap === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  const title = document.querySelector('.hero-title');
  if (!title) return;

  const chars     = splitTextToChars(title);
  const label     = document.querySelector('.hero-label');
  const goldLine  = document.querySelector('.hero-gold-line');
  const subtitle  = document.querySelector('.hero-subtitle');
  const ctas      = document.querySelector('.hero-ctas');
  const scrollInd = document.querySelector('.hero-scroll');

  // Set initial states
  gsap.set(chars,    { y: 80, opacity: 0 });
  gsap.set(label,    { opacity: 0, y: -10 });
  gsap.set(subtitle, { opacity: 0, y: 20 });
  gsap.set(ctas,     { opacity: 0, y: 20 });
  gsap.set(scrollInd, { opacity: 0 });

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.to(label,    { opacity: 1, y: 0, duration: 0.7 }, 0.4)
    .to(chars,    { y: 0, opacity: 1, duration: 0.9, stagger: 0.04 }, 0.9)
    .to(goldLine, { width: 80, duration: 0.7, ease: 'power2.inOut' }, 1.85)
    .to(subtitle, { opacity: 1, y: 0, duration: 0.7 }, 2.05)
    .to(ctas,     { opacity: 1, y: 0, duration: 0.6 }, 2.35)
    .to(scrollInd, { opacity: 1, duration: 0.5 }, 2.65);

  // Parallax video on scroll
  const video = document.querySelector('.hero-video-wrap video');
  const fallback = document.querySelector('.hero-video-wrap .hero-fallback');
  const target = video || fallback;
  if (target) {
    gsap.to(target, {
      yPercent: 25,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1.2
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', initHero);
