/* ============================================
   GYM AUTHORITY — Phase 2: Scroll Animations
   Page transitions and GSAP animations only
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // =====================
  // PAGE TRANSITIONS
  // =====================
  const pageTransition = document.querySelector('.page-transition');

  if (pageTransition) {
    // Fade in on page load
    pageTransition.classList.add('active');
    setTimeout(() => pageTransition.classList.remove('active'), 100);

    // Intercept internal link clicks for fade-out transition
    document.querySelectorAll('a[href$=".html"]').forEach(link => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('http') || href.startsWith('#') || href.startsWith('wa.me')) return;

      link.addEventListener('click', (e) => {
        e.preventDefault();
        pageTransition.classList.add('active');
        setTimeout(() => {
          window.location.href = href;
        }, 400);
      });
    });
  }

  // =====================
  // GSAP SCROLL ANIMATIONS
  // =====================
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Hero entrance animation
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
      gsap.from('.hero-label', { opacity: 0, y: 30, duration: 0.8, delay: 0.5 });
      gsap.from('.hero-title', { opacity: 0, y: 50, duration: 1, delay: 0.7 });
      gsap.from('.hero-subtitle', { opacity: 0, y: 30, duration: 0.8, delay: 1 });
      gsap.from('.hero-buttons', { opacity: 0, y: 30, duration: 0.8, delay: 1.2 });
    }

    // Animate section headers
    gsap.utils.toArray('.section-header').forEach(header => {
      gsap.from(header, {
        scrollTrigger: {
          trigger: header,
          start: 'top 85%',
          toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: 'power2.out'
      });
    });

    // Program blocks slide in
    gsap.utils.toArray('.program-block').forEach((block, i) => {
      const direction = i % 2 === 0 ? -60 : 60;
      gsap.from(block.querySelector('.program-block-image, .reveal-left'), {
        scrollTrigger: { trigger: block, start: 'top 80%' },
        opacity: 0, x: direction, duration: 0.8, ease: 'power2.out'
      });
      gsap.from(block.querySelector('.program-block-title, .reveal-right'), {
        scrollTrigger: { trigger: block, start: 'top 80%' },
        opacity: 0, x: -direction, duration: 0.8, delay: 0.2, ease: 'power2.out'
      });
    });

    // Stats counter with GSAP
    gsap.utils.toArray('.stat-number').forEach(stat => {
      const target = parseInt(stat.getAttribute('data-count'));
      const suffix = stat.getAttribute('data-suffix') || '';
      gsap.fromTo(stat,
        { textContent: 0 },
        {
          scrollTrigger: {
            trigger: stat,
            start: 'top 85%',
            toggleActions: 'play none none none'
          },
          textContent: target,
          duration: 2,
          ease: 'power1.out',
          snap: { textContent: 1 },
          onUpdate: function() {
            stat.textContent = Math.floor(this.targets()[0].textContent) + suffix;
          }
        }
      );
    });

    // Timeline items
    gsap.utils.toArray('.timeline-item').forEach((item, i) => {
      gsap.from(item, {
        scrollTrigger: { trigger: item, start: 'top 85%' },
        opacity: 0, x: -30, duration: 0.6, delay: i * 0.15, ease: 'power2.out'
      });
    });

    // CTA sections
    gsap.utils.toArray('.cta-section').forEach(cta => {
      gsap.from(cta.children, {
        scrollTrigger: { trigger: cta, start: 'top 80%' },
        opacity: 0, y: 30, duration: 0.6, stagger: 0.1, ease: 'power2.out'
      });
    });

    // Parallax on page hero backgrounds
    gsap.utils.toArray('.hero-bg, .page-hero .hero-bg').forEach(bg => {
      gsap.to(bg, {
        scrollTrigger: {
          trigger: bg.parentElement,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        },
        y: 100,
        ease: 'none'
      });
    });
  }

  // Add page transition style
  const style = document.createElement('style');
  style.textContent = `
    .page-transition {
      position: fixed;
      inset: 0;
      background: #0a0808;
      z-index: 99999;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.4s ease;
    }
    .page-transition.active {
      opacity: 1;
      pointer-events: all;
    }
  `;
  document.head.appendChild(style);

});
