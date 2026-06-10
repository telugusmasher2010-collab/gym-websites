/* ============================================
   GYM AUTHORITY — Shared JavaScript
   All interactions and animations
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // --- Loading Screen ---
  const loader = document.querySelector('.loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('hidden'), 600);
    });
    // Fallback: hide after 3s even if load event already fired
    setTimeout(() => loader.classList.add('hidden'), 3000);
  }

  // --- Scroll Progress Bar ---
  const scrollProgress = document.querySelector('.scroll-progress');
  if (scrollProgress) {
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      scrollProgress.style.width = progress + '%';
    });
  }

  // --- Navbar Scroll Behavior ---
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 80) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // --- Active Nav Link ---
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // --- Hamburger Menu ---
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileNav.classList.toggle('active');
      document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
    });
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // --- Back to Top ---
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 500) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --- Scroll Reveal (IntersectionObserver) ---
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('active'), index * 80);
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealElements.forEach(el => revealObserver.observe(el));
  }

  // --- Stats Counter Animation ---
  const statNumbers = document.querySelectorAll('.stat-number');
  if (statNumbers.length > 0) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    statNumbers.forEach(el => statsObserver.observe(el));
  }

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'));
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    function update() {
      current += step;
      if (current >= target) {
        el.textContent = target + suffix;
      } else {
        el.textContent = Math.floor(current) + suffix;
        requestAnimationFrame(update);
      }
    }
    update();
  }

  // --- FAQ Accordion ---
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const answer = item.querySelector('.faq-answer');
      const isActive = item.classList.contains('active');

      // Close all
      document.querySelectorAll('.faq-item').forEach(faq => {
        faq.classList.remove('active');
        faq.querySelector('.faq-answer').style.maxHeight = '0';
      });

      // Open clicked (if wasn't active)
      if (!isActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // --- Pricing Toggle (Monthly/Yearly) ---
  const pricingSwitch = document.querySelector('.pricing-switch');
  if (pricingSwitch) {
    pricingSwitch.addEventListener('click', () => {
      pricingSwitch.classList.toggle('active');
      const isYearly = pricingSwitch.classList.contains('active');

      document.querySelectorAll('.pricing-price').forEach(el => {
        const monthly = el.getAttribute('data-monthly');
        const yearly = el.getAttribute('data-yearly');
        if (monthly && yearly) {
          el.querySelector('.amount').textContent = isYearly ? yearly : monthly;
        }
      });

      document.querySelectorAll('.pricing-period').forEach(el => {
        el.textContent = isYearly ? '/year' : '/month';
      });

      // Toggle labels
      document.querySelectorAll('.pricing-toggle-label').forEach(label => {
        label.classList.toggle('active');
      });
    });
  }

  // --- Before/After Slider ---
  document.querySelectorAll('.ba-slider').forEach(slider => {
    const handle = slider.querySelector('.ba-handle');
    const afterImg = slider.querySelector('.ba-image.after');
    let isDragging = false;

    function updateSlider(x) {
      const rect = slider.getBoundingClientRect();
      let pos = ((x - rect.left) / rect.width) * 100;
      pos = Math.max(5, Math.min(95, pos));
      handle.style.left = pos + '%';
      afterImg.style.clipPath = `inset(0 0 0 ${pos}%)`;
    }

    slider.addEventListener('mousedown', (e) => {
      isDragging = true;
      updateSlider(e.clientX);
    });

    document.addEventListener('mousemove', (e) => {
      if (isDragging) updateSlider(e.clientX);
    });

    document.addEventListener('mouseup', () => isDragging = false);

    // Touch support
    slider.addEventListener('touchstart', (e) => {
      isDragging = true;
      updateSlider(e.touches[0].clientX);
    });

    document.addEventListener('touchmove', (e) => {
      if (isDragging) updateSlider(e.touches[0].clientX);
    });

    document.addEventListener('touchend', () => isDragging = false);
  });

  // --- Gallery Filter ---
  const galleryFilters = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  if (galleryFilters.length > 0) {
    galleryFilters.forEach(btn => {
      btn.addEventListener('click', () => {
        galleryFilters.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');

        galleryItems.forEach(item => {
          if (filter === 'all' || item.getAttribute('data-category') === filter) {
            item.style.display = '';
            setTimeout(() => item.style.opacity = '1', 50);
          } else {
            item.style.opacity = '0';
            setTimeout(() => item.style.display = 'none', 300);
          }
        });
      });
    });
  }

  // --- Lightbox ---
  const lightbox = document.querySelector('.lightbox');
  if (lightbox) {
    const lightboxImg = lightbox.querySelector('.lightbox-img');
    const lightboxClose = lightbox.querySelector('.lightbox-close');
    const lightboxPrev = lightbox.querySelector('.lightbox-prev');
    const lightboxNext = lightbox.querySelector('.lightbox-next');
    let currentIndex = 0;
    let lightboxImages = [];

    document.querySelectorAll('.gallery-item').forEach((item, i) => {
      const img = item.querySelector('img');
      if (img) {
        lightboxImages.push(img.src);
        item.addEventListener('click', () => {
          currentIndex = i;
          openLightbox();
        });
      }
    });

    function openLightbox() {
      lightboxImg.src = lightboxImages[currentIndex];
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + lightboxImages.length) % lightboxImages.length;
      lightboxImg.src = lightboxImages[currentIndex];
    });
    if (lightboxNext) lightboxNext.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % lightboxImages.length;
      lightboxImg.src = lightboxImages[currentIndex];
    });

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') { lightboxPrev?.click(); }
      if (e.key === 'ArrowRight') { lightboxNext?.click(); }
    });
  }

  // --- Blog Category Filter ---
  const blogCatBtns = document.querySelectorAll('.blog-cat-btn');
  const blogCards = document.querySelectorAll('.blog-card[data-category]');
  if (blogCatBtns.length > 0) {
    blogCatBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        blogCatBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.getAttribute('data-category');

        blogCards.forEach(card => {
          if (cat === 'all' || card.getAttribute('data-category') === cat) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // --- Schedule Day Tabs ---
  const scheduleDayBtns = document.querySelectorAll('.schedule-day-btn');
  const schedulePanels = document.querySelectorAll('.schedule-panel');
  if (scheduleDayBtns.length > 0) {
    scheduleDayBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        scheduleDayBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const day = btn.getAttribute('data-day');

        schedulePanels.forEach(panel => {
          if (panel.getAttribute('data-day') === day) {
            panel.style.display = '';
          } else {
            panel.style.display = 'none';
          }
        });
      });
    });
  }

  // --- Contact Form Validation ---
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      contactForm.querySelectorAll('[required]').forEach(input => {
        const errorEl = input.parentElement.querySelector('.form-error');
        if (errorEl) errorEl.remove();

        if (!input.value.trim()) {
          valid = false;
          input.style.borderColor = '#E74C3C';
          const error = document.createElement('span');
          error.className = 'form-error';
          error.style.cssText = 'color:#E74C3C;font-size:0.8rem;margin-top:5px;display:block;';
          error.textContent = 'This field is required';
          input.parentElement.appendChild(error);
        } else {
          input.style.borderColor = '';
        }

        // Email validation
        if (input.type === 'email' && input.value) {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(input.value)) {
            valid = false;
            input.style.borderColor = '#E74C3C';
          }
        }
      });

      if (valid) {
        const formData = {
          name: contactForm.querySelector('[name="name"]').value,
          email: contactForm.querySelector('[name="email"]').value,
          phone: contactForm.querySelector('[name="phone"]').value,
          interest: contactForm.querySelector('[name="interest"]').value,
          message: contactForm.querySelector('[name="message"]').value
        };

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        submitBtn.textContent = 'SENDING...';
        submitBtn.disabled = true;

        fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        })
        .then(r => r.json())
        .then(data => {
          const successMsg = document.createElement('div');
          successMsg.style.cssText = 'background:rgba(198,40,40,0.15);border:2px solid rgba(198,40,40,0.3);padding:15px;margin-top:15px;color:#E53935;text-align:center;font-family:Oswald,sans-serif;letter-spacing:2px;text-transform:uppercase;';
          successMsg.textContent = data.message || 'Message sent successfully!';
          contactForm.appendChild(successMsg);
          contactForm.reset();
          setTimeout(() => successMsg.remove(), 5000);
        })
        .catch(() => {
          const errorMsg = document.createElement('div');
          errorMsg.style.cssText = 'background:rgba(231,76,60,0.15);border:2px solid rgba(231,76,60,0.3);padding:15px;margin-top:15px;color:#E74C3C;text-align:center;font-family:Oswald,sans-serif;letter-spacing:2px;text-transform:uppercase;';
          errorMsg.textContent = 'Something went wrong. Please try again.';
          contactForm.appendChild(errorMsg);
          setTimeout(() => errorMsg.remove(), 5000);
        })
        .finally(() => {
          submitBtn.textContent = 'SEND MESSAGE';
          submitBtn.disabled = false;
        });
      }
    });
  }

  // --- Testimonial Carousel ---
  const carousel = document.querySelector('.testimonial-carousel');
  if (carousel) {
    const track = carousel.querySelector('.testimonial-track');
    const slides = carousel.querySelectorAll('.testimonial-slide');
    const dots = carousel.querySelectorAll('.carousel-dot');
    let currentSlide = 0;
    let autoSlideInterval;

    function goToSlide(index) {
      currentSlide = index;
      track.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
    }

    function nextSlide() {
      goToSlide((currentSlide + 1) % slides.length);
    }

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        goToSlide(i);
        clearInterval(autoSlideInterval);
        autoSlideInterval = setInterval(nextSlide, 5000);
      });
    });

    autoSlideInterval = setInterval(nextSlide, 5000);
  }

  // --- Program Detail Modal ---
  document.querySelectorAll('[data-program]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const programId = btn.getAttribute('data-program');
      const modal = document.querySelector(`.program-modal[data-modal="${programId}"]`);
      if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  document.querySelectorAll('.modal-close, .program-modal').forEach(el => {
    el.addEventListener('click', (e) => {
      if (e.target.classList.contains('program-modal') || e.target.classList.contains('modal-close')) {
        document.querySelectorAll('.program-modal').forEach(m => m.classList.remove('active'));
        document.body.style.overflow = '';
      }
    });
  });

  // --- Newsletter Form ---
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      if (input.value.trim()) {
        const btn = newsletterForm.querySelector('button');
        btn.textContent = 'SUBSCRIBING...';
        btn.disabled = true;

        fetch('/api/newsletter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: input.value.trim() })
        })
        .then(r => r.json())
        .then(data => {
          btn.textContent = 'SUBSCRIBED!';
          btn.style.background = 'var(--red)';
          input.value = '';
          setTimeout(() => {
            btn.textContent = 'SUBSCRIBE';
            btn.style.background = '';
            btn.disabled = false;
          }, 3000);
        })
        .catch(() => {
          btn.textContent = 'SUBSCRIBE';
          btn.disabled = false;
        });
      }
    });
  }

  // --- Smooth Scroll for Anchor Links ---
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = navbar ? navbar.offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

});
