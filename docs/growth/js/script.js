document.addEventListener('DOMContentLoaded', function () {

  // 1. LOADING SCREEN
  const loader = document.querySelector('.loader');
  if (loader) {
    window.addEventListener('load', function () {
      setTimeout(() => loader.classList.add('hidden'), 800);
    });
    setTimeout(() => loader.classList.add('hidden'), 3000);
  }

  // 2. SCROLL PROGRESS BAR
  const scrollProgress = document.querySelector('.scroll-progress');
  if (scrollProgress) {
    window.addEventListener('scroll', function () {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      scrollProgress.style.width = progress + '%';
    });
  }

  // 3. NAVBAR SCROLL
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      navbar.classList.toggle('scrolled', window.scrollY > 80);
    });
  }

  // 4. ACTIVE NAV LINK
  const navLinks = document.querySelectorAll('.nav-links a');
  const currentPath = window.location.pathname;
  navLinks.forEach(link => {
    if (link.getAttribute('href') === currentPath) {
      link.classList.add('active');
    }
  });

  // 5. HAMBURGER MENU
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('active');
      mobileNav.classList.toggle('active');
      document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
    });
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', function () {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // 6. BACK TO TOP
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      backToTop.classList.toggle('visible', window.scrollY > 500);
    });
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 7. SCROLL REVEAL
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, index) {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('active'), index * 80);
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealElements.forEach(el => revealObserver.observe(el));
  }

  // 8. STATS COUNTER
  const statNumbers = document.querySelectorAll('.stat-number');
  if (statNumbers.length > 0) {
    const statsObserver = new IntersectionObserver(function (entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-count'));
          const suffix = el.getAttribute('data-suffix') || '';
          const duration = 2000;
          const startTime = performance.now();

          function animate(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * target);
            el.textContent = current.toLocaleString('en-IN') + suffix;
            if (progress < 1) requestAnimationFrame(animate);
          }

          requestAnimationFrame(animate);
          statsObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    statNumbers.forEach(el => statsObserver.observe(el));
  }

  // 9. FAQ ACCORDION
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(btn => {
    btn.addEventListener('click', function () {
      const item = this.parentElement;
      const answer = item.querySelector('.faq-answer');
      const isActive = item.classList.contains('active');

      document.querySelectorAll('.faq-item').forEach(faq => {
        faq.classList.remove('active');
        faq.querySelector('.faq-answer').style.maxHeight = null;
      });

      if (!isActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // 10. PRICING TOGGLE
  const pricingSwitch = document.querySelector('.pricing-switch');
  if (pricingSwitch) {
    const labels = document.querySelectorAll('.pricing-toggle-label');
    let isYearly = false;

    pricingSwitch.addEventListener('click', function () {
      isYearly = !isYearly;
      this.classList.toggle('active', isYearly);
      labels[0]?.classList.toggle('active', !isYearly);
      labels[1]?.classList.toggle('active', isYearly);

      document.querySelectorAll('.pricing-price').forEach(el => {
        const monthly = el.getAttribute('data-monthly');
        const yearly = el.getAttribute('data-yearly');
        const price = isYearly ? yearly : monthly;
        el.innerHTML = '<span class="currency">₹</span>' + parseInt(price).toLocaleString('en-IN');
      });

      document.querySelectorAll('.pricing-period').forEach(el => {
        el.textContent = isYearly ? '/year' : '/month';
      });
    });
  }

  // 11. BEFORE/AFTER SLIDER
  document.querySelectorAll('.ba-slider').forEach(slider => {
    const handle = slider.querySelector('.ba-handle');
    const afterImage = slider.querySelector('.ba-image.after');
    if (!handle || !afterImage) return;

    let isDragging = false;

    function updatePosition(clientX) {
      const rect = slider.getBoundingClientRect();
      let percent = ((clientX - rect.left) / rect.width) * 100;
      percent = Math.max(0, Math.min(100, percent));
      handle.style.left = percent + '%';
      afterImage.style.clipPath = `inset(0 ${100 - percent}% 0 0)`;
    }

    slider.addEventListener('mousedown', e => { isDragging = true; updatePosition(e.clientX); });
    document.addEventListener('mousemove', e => { if (isDragging) updatePosition(e.clientX); });
    document.addEventListener('mouseup', () => { isDragging = false; });

    slider.addEventListener('touchstart', e => { isDragging = true; updatePosition(e.touches[0].clientX); }, { passive: true });
    document.addEventListener('touchmove', e => { if (isDragging) updatePosition(e.touches[0].clientX); }, { passive: true });
    document.addEventListener('touchend', () => { isDragging = false; });
  });

  // 12. GALLERY FILTER
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', function () {
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        const category = this.textContent.trim();

        galleryItems.forEach(item => {
          if (category === 'All' || item.getAttribute('data-category') === category) {
            item.style.display = '';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  // 13. LIGHTBOX
  const lightbox = document.querySelector('.lightbox');
  if (lightbox && galleryItems.length > 0) {
    const lightboxContent = lightbox.querySelector('.lightbox-content');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');
    let currentIndex = 0;

    function getVisibleItems() {
      return Array.from(galleryItems).filter(item => item.style.display !== 'none');
    }

    function openLightbox(index) {
      const visible = getVisibleItems();
      currentIndex = index;
      const item = visible[currentIndex];
      lightboxContent.innerHTML = '';
      lightboxContent.appendChild(item.cloneNode(true));
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }

    function navigateLightbox(dir) {
      const visible = getVisibleItems();
      currentIndex = (currentIndex + dir + visible.length) % visible.length;
      const item = visible[currentIndex];
      lightboxContent.innerHTML = '';
      lightboxContent.appendChild(item.cloneNode(true));
    }

    galleryItems.forEach((item, i) => {
      item.addEventListener('click', function () {
        const visible = getVisibleItems();
        const idx = visible.indexOf(this);
        openLightbox(idx >= 0 ? idx : 0);
      });
    });

    closeBtn?.addEventListener('click', closeLightbox);
    prevBtn?.addEventListener('click', () => navigateLightbox(-1));
    nextBtn?.addEventListener('click', () => navigateLightbox(1));

    lightbox.addEventListener('click', function (e) {
      if (e.target === this) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') navigateLightbox(-1);
      if (e.key === 'ArrowRight') navigateLightbox(1);
    });
  }

  // 14. TESTIMONIAL CAROUSEL
  const carousel = document.querySelector('.testimonials-carousel');
  if (carousel) {
    const track = carousel.querySelector('.testimonials-track');
    const dots = carousel.querySelectorAll('.testimonial-dot');
    const cards = carousel.querySelectorAll('.testimonial-card');
    let currentSlide = 0;
    let autoPlay;

    function goToSlide(index) {
      currentSlide = index;
      track.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === index));
    }

    function nextSlide() {
      goToSlide((currentSlide + 1) % cards.length);
    }

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        goToSlide(i);
        clearInterval(autoPlay);
        autoPlay = setInterval(nextSlide, 5000);
      });
    });

    autoPlay = setInterval(nextSlide, 5000);
  }

  // 15. CONTACT FORM VALIDATION
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
      e.preventDefault();

      let isValid = true;
      const fields = this.querySelectorAll('[required]');
      fields.forEach(field => {
        const group = field.closest('.form-group');
        if (!group) return;

        let valid = field.checkValidity();
        if (field.type === 'tel' && field.value) {
          valid = /^[0-9]{10}$/.test(field.value);
        }
        if (field.type === 'email' && field.value) {
          valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value);
        }

        group.classList.toggle('error', !valid);
        if (!valid) isValid = false;
      });

      if (!isValid) return;

      const formData = new FormData(this);
      const data = Object.fromEntries(formData.entries());
      const api = this.getAttribute('data-api') || '/api/contact';

      try {
        const res = await fetch(api, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });
        const result = await res.json();
        if (result.success) {
          this.querySelector('.form-success').style.display = 'block';
          this.reset();
          setTimeout(() => {
            this.querySelector('.form-success').style.display = 'none';
          }, 5000);
        }
      } catch (err) {
        console.error('Form error:', err);
      }
    });
  }

  // 16. NEWSLETTER FORM
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      const emailInput = this.querySelector('input[type="email"]');
      const btn = this.querySelector('button');
      if (!emailInput || !btn) return;

      try {
        await fetch('/api/newsletter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: emailInput.value })
        });
        btn.textContent = 'SUBSCRIBED!';
        btn.style.background = 'var(--red)';
        btn.style.borderColor = 'var(--red)';
        emailInput.value = '';
        setTimeout(() => {
          btn.textContent = 'Subscribe';
          btn.style.background = '';
          btn.style.borderColor = '';
        }, 3000);
      } catch (err) {
        console.error('Newsletter error:', err);
      }
    });
  }

  // 17. SMOOTH SCROLL FOR ANCHOR LINKS
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const navHeight = navbar ? navbar.offsetHeight : 0;
      const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    });
  });

});
