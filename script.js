/* ============================================================
   Paula Ables Interiors — JavaScript
============================================================ */

// ── Sticky Nav ─────────────────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}, { passive: true });

// ── Mobile Nav ─────────────────────────────────────────
const hamburger    = document.getElementById('hamburger');
const mobileNav    = document.getElementById('mobileNav');
const mobileClose  = document.getElementById('mobileClose');
const mobileLinks  = mobileNav.querySelectorAll('.mobile-nav__link');

hamburger.addEventListener('click', () => {
  mobileNav.classList.add('open');
  document.body.style.overflow = 'hidden';
});

function closeMobileNav() {
  mobileNav.classList.remove('open');
  document.body.style.overflow = '';
}

mobileClose.addEventListener('click', closeMobileNav);
mobileLinks.forEach(link => link.addEventListener('click', closeMobileNav));

// ── Hero Image Ken Burns ────────────────────────────────
const heroImg = document.querySelector('.hero__img');
if (heroImg) {
  if (heroImg.complete) {
    heroImg.classList.add('loaded');
  } else {
    heroImg.addEventListener('load', () => heroImg.classList.add('loaded'));
  }
}

// ── Scroll Reveal ──────────────────────────────────────
const revealTargets = document.querySelectorAll(
  '.grid__item, .testimonial, .process__step, .trust__item, .about__content, .about__image'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'fadeUp 0.7s cubic-bezier(0.4, 0, 0.2, 1) both';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

revealTargets.forEach((el, i) => {
  el.style.opacity = '0';
  el.style.animationDelay = `${(i % 4) * 0.1}s`;
  revealObserver.observe(el);
});

// ── Form Submission (demo handler) ─────────────────────
const form = document.querySelector('.contact__form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.textContent = 'Message Sent — We\'ll Be in Touch!';
    btn.disabled = true;
    btn.style.background = '#B8A898';
    btn.style.borderColor = '#B8A898';
    setTimeout(() => {
      btn.textContent = original;
      btn.disabled = false;
      btn.style.background = '';
      btn.style.borderColor = '';
      form.reset();
    }, 4000);
  });
}

// ── Tubes 3D Interactive Hero Background ──────────────
(async () => {
  const canvas = document.getElementById('tubesCanvas');
  if (!canvas) return;

  try {
    const { default: TubesCursor } = await import(
      'https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js'
    );

    // Warm, interior-design-appropriate palette matching brand accent tones
    const palettes = [
      {
        tubes: ['#C9A96E', '#DDB89C', '#9A7850'],
        lights: ['#E8A84A', '#F0E0C0', '#D4A880', '#B8906A']
      },
      {
        tubes: ['#B8A898', '#D4C4B4', '#8C7B6C'],
        lights: ['#DDD0C4', '#C8B4A0', '#B09080', '#E8DCD0']
      },
      {
        tubes: ['#D4956A', '#E8C49A', '#A07048'],
        lights: ['#FFD4A0', '#F0C090', '#E0A870', '#FFE8C0']
      }
    ];

    const app = TubesCursor(canvas, {
      tubes: {
        colors: palettes[0].tubes,
        lights: {
          intensity: 180,
          colors: palettes[0].lights
        }
      }
    });

    // Fade in canvas once tubes are running
    requestAnimationFrame(() => canvas.classList.add('active'));

    let paletteIdx = 0;
    document.getElementById('heroSection').addEventListener('click', (e) => {
      if (e.target.closest('a, button')) return;
      paletteIdx = (paletteIdx + 1) % palettes.length;
      const { tubes, lights } = palettes[paletteIdx];
      if (app && app.tubes) {
        app.tubes.setColors(tubes);
        app.tubes.setLightsColors(lights);
      }
    });

  } catch (err) {
    console.warn('Tubes background unavailable:', err);
  }
})();

// ── Smooth scroll for anchor links ────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
