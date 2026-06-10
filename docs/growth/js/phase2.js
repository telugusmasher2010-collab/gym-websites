document.addEventListener('DOMContentLoaded', function () {

  // 1. PAGE TRANSITIONS
  const pageTransition = document.querySelector('.page-transition');
  if (pageTransition) {
    setTimeout(() => pageTransition.classList.add('fade-out'), 100);

    document.querySelectorAll('a[href]').forEach(link => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('http') || href.includes('wa.me') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
      if (!href.endsWith('.html') && !href.startsWith('/')) return;

      link.addEventListener('click', function (e) {
        e.preventDefault();
        pageTransition.classList.remove('fade-out');
        setTimeout(() => {
          window.location.href = href.startsWith('/') ? href : '/' + href;
        }, 400);
      });
    });
  }

  // 2. GSAP SCROLL ANIMATIONS
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Hero entrance
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
      const heroElements = heroContent.children;
      gsap.fromTo(heroElements[0], { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.5 });
      gsap.fromTo(heroElements[1], { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.7 });
      gsap.fromTo(heroElements[2], { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.9 });
      if (heroElements[3]) {
        gsap.fromTo(heroElements[3], { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, delay: 1.1 });
      }
    }

    // Section headers
    gsap.utils.toArray('.section-header').forEach(header => {
      gsap.fromTo(header, { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.8,
        scrollTrigger: { trigger: header, start: 'top 85%', toggleActions: 'play none none none' }
      });
    });

    // Program blocks
    gsap.utils.toArray('.program-block').forEach(block => {
      const image = block.querySelector('.program-block-image');
      const content = block.querySelector('.program-block-content');
      const isReverse = block.classList.contains('reverse');

      if (image) {
        gsap.fromTo(image, { opacity: 0, x: isReverse ? 60 : -60 }, {
          opacity: 1, x: 0, duration: 0.8,
          scrollTrigger: { trigger: block, start: 'top 80%', toggleActions: 'play none none none' }
        });
      }
      if (content) {
        gsap.fromTo(content, { opacity: 0, x: isReverse ? -60 : 60 }, {
          opacity: 1, x: 0, duration: 0.8, delay: 0.2,
          scrollTrigger: { trigger: block, start: 'top 80%', toggleActions: 'play none none none' }
        });
      }
    });

    // CTA sections
    gsap.utils.toArray('.cta-section').forEach(cta => {
      gsap.fromTo(cta.children, { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.6, stagger: 0.1,
        scrollTrigger: { trigger: cta, start: 'top 85%', toggleActions: 'play none none none' }
      });
    });

    // Timeline items
    gsap.utils.toArray('.timeline-item').forEach((item, i) => {
      gsap.fromTo(item, { opacity: 0, x: -60 }, {
        opacity: 1, x: 0, duration: 0.6, delay: i * 0.15,
        scrollTrigger: { trigger: item, start: 'top 85%', toggleActions: 'play none none none' }
      });
    });

    // Hero parallax
    const heroBg = document.querySelector('.page-hero-bg');
    if (heroBg) {
      gsap.to(heroBg, {
        y: 100,
        scrollTrigger: { trigger: '.page-hero', start: 'top top', end: 'bottom top', scrub: true }
      });
    }
  }

});
