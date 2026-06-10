document.addEventListener('DOMContentLoaded', () => {
    console.log('Scale Gym Website Loaded');

    // ─────────────────────────────────────────────────────────
    // NAVBAR SCROLL EFFECT
    // ─────────────────────────────────────────────────────────
    const navbar = document.querySelector('.navbar');
    const navContainer = document.querySelector('.nav-container');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            navbar.style.padding = '0.8rem 0';
            navbar.style.background = 'rgba(18, 16, 16, 0.98)';
        } else {
            navbar.style.padding = '1.2rem 0';
            navbar.style.background = 'rgba(18, 16, 16, 0.95)';
        }
    });

    // ─────────────────────────────────────────────────────────
    // MOBILE HAMBURGER MENU
    // ─────────────────────────────────────────────────────────
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // ─────────────────────────────────────────────────────────
    // PAGE TRANSITIONS
    // ─────────────────────────────────────────────────────────
    const transitionOverlay = document.createElement('div');
    transitionOverlay.className = 'page-transition';
    document.body.appendChild(transitionOverlay);

    document.querySelectorAll('a[href$=".html"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#') || href.includes('mailto:') || href.includes('tel:')) return;

            e.preventDefault();
            transitionOverlay.classList.add('active');

            setTimeout(() => {
                window.location.href = href;
            }, 400);
        });
    });

    window.addEventListener('pageshow', () => {
        transitionOverlay.classList.remove('active');
    });

    setTimeout(() => {
        transitionOverlay.classList.remove('active');
    }, 500);

    // ─────────────────────────────────────────────────────────
    // INTERACTIVE PRICING TOGGLE
    // ─────────────────────────────────────────────────────────
    const pricingToggle = document.querySelector('.toggle-switch');
    const pricingCards = document.querySelectorAll('.pricing-card .price');
    const saveBadge = document.querySelector('.save-badge');
    const monthlyLabel = document.querySelector('.toggle-label:nth-child(1)');
    const yearlyLabel = document.querySelector('.toggle-label:nth-child(3)');

    if (pricingToggle) {
        const monthlyPrices = ['2,499', '4,999', '8,999'];
        const yearlyPrices = ['24,990', '49,990', '89,990'];

        pricingToggle.addEventListener('click', () => {
            pricingToggle.classList.toggle('yearly');
            monthlyLabel.classList.toggle('active');
            yearlyLabel.classList.toggle('active');
            saveBadge.classList.toggle('show');

            pricingCards.forEach((priceEl, index) => {
                priceEl.classList.add('changing');

                setTimeout(() => {
                    const isYearly = pricingToggle.classList.contains('yearly');
                    const basePrice = isYearly ? yearlyPrices[index] : monthlyPrices[index];
                    const period = isYearly ? '/yr' : '/mo';

                    priceEl.innerHTML = `₹${basePrice}<span>${period}</span>`;
                    priceEl.classList.remove('changing');
                }, 200);
            });
        });
    }

    // ─────────────────────────────────────────────────────────
    // LIGHTBOX GALLERY
    // ─────────────────────────────────────────────────────────
    const galleryItems = document.querySelectorAll('.gallery-item');
    let currentImageIndex = 0;
    const galleryImages = [];

    galleryItems.forEach((item, index) => {
        const bgImage = item.style.backgroundImage;
        const match = bgImage.match(/url\(['"]?(.+?)['"]?\)/);
        if (match) {
            galleryImages.push(match[1]);
        }

        item.addEventListener('click', () => {
            currentImageIndex = index;
            openLightbox(galleryImages[currentImageIndex]);
        });
    });

    function openLightbox(imageSrc) {
        let lightbox = document.querySelector('.lightbox');

        if (!lightbox) {
            lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            lightbox.innerHTML = `
                <button class="lightbox-close">&times;</button>
                <button class="lightbox-nav lightbox-prev">&#8249;</button>
                <button class="lightbox-nav lightbox-next">&#8250;</button>
                <div class="lightbox-content">
                    <img src="" alt="Gallery Image">
                </div>
            `;
            document.body.appendChild(lightbox);

            lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
            lightbox.querySelector('.lightbox-prev').addEventListener('click', () => navigateLightbox(-1));
            lightbox.querySelector('.lightbox-next').addEventListener('click', () => navigateLightbox(1));
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox) closeLightbox();
            });
        }

        lightbox.querySelector('.lightbox-content img').src = imageSrc;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        const lightbox = document.querySelector('.lightbox');
        if (lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    function navigateLightbox(direction) {
        currentImageIndex += direction;
        if (currentImageIndex < 0) currentImageIndex = galleryImages.length - 1;
        if (currentImageIndex >= galleryImages.length) currentImageIndex = 0;

        const lightbox = document.querySelector('.lightbox');
        if (lightbox) {
            lightbox.querySelector('.lightbox-content img').src = galleryImages[currentImageIndex];
        }
    }

    document.addEventListener('keydown', (e) => {
        const lightbox = document.querySelector('.lightbox');
        if (lightbox && lightbox.classList.contains('active')) {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') navigateLightbox(-1);
            if (e.key === 'ArrowRight') navigateLightbox(1);
        }
    });

    // ─────────────────────────────────────────────────────────
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ─────────────────────────────────────────────────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ─────────────────────────────────────────────────────────
    // CONTACT FORM — VALIDATE + SUBMIT TO API
    // ─────────────────────────────────────────────────────────
    const contactForm = document.querySelector('.contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();

            const name = this.querySelector('input[name="name"]');
            const email = this.querySelector('input[name="email"]');
            const phone = this.querySelector('input[name="phone"]');
            const interest = this.querySelector('select[name="interest"]');
            const message = this.querySelector('textarea[name="message"]');

            const existingMsg = this.querySelector('.form-success') || this.querySelector('.form-error');
            if (existingMsg) existingMsg.remove();

            let errors = [];

            [name, email, phone, message].forEach(f => f.style.borderColor = 'rgba(255,255,255,0.1)');

            if (!name.value.trim()) { errors.push('name'); name.style.borderColor = '#ff4444'; }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) { errors.push('email'); email.style.borderColor = '#ff4444'; }
            if (!/^[0-9]{10}$/.test(phone.value.replace(/\D/g, ''))) { errors.push('phone'); phone.style.borderColor = '#ff4444'; }
            if (!message.value.trim() || message.value.length < 10) { errors.push('message'); message.style.borderColor = '#ff4444'; }

            if (errors.length > 0) {
                const errDiv = document.createElement('div');
                errDiv.className = 'form-error';
                errDiv.innerHTML = '<p>Please fill in all fields correctly.</p>';
                errDiv.style.cssText = 'background: #5f1a1a; color: #fff; padding: 1rem; border-radius: 4px; margin-top: 1rem; text-align: center;';
                this.appendChild(errDiv);
                setTimeout(() => errDiv.remove(), 3000);
                return;
            }

            const btn = this.querySelector('button[type="submit"]');
            const orig = btn.textContent;
            btn.textContent = 'Sending...';
            btn.disabled = true;

            try {
                const res = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        name: name.value,
                        email: email.value,
                        phone: phone.value,
                        interest: interest ? interest.value : null,
                        message: message.value
                    })
                });
                const data = await res.json();
                if (data.success) {
                    this.reset();
                    const successDiv = document.createElement('div');
                    successDiv.className = 'form-success';
                    successDiv.innerHTML = `<p>${data.message}</p>`;
                    successDiv.style.cssText = 'background: #1a5f2a; color: #fff; padding: 1rem; border-radius: 4px; margin-top: 1rem; text-align: center;';
                    this.appendChild(successDiv);
                    setTimeout(() => successDiv.remove(), 5000);
                } else {
                    alert(data.message);
                }
            } catch (err) {
                alert('Connection error. Please try again.');
            } finally {
                btn.textContent = orig;
                btn.disabled = false;
            }
        });
    }

    // ─────────────────────────────────────────────────────────
    // FAQ ACCORDION
    // ─────────────────────────────────────────────────────────
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('h4');
        const answer = item.querySelector('p');

        if (question && answer) {
            answer.style.maxHeight = '0';
            answer.style.overflow = 'hidden';
            answer.style.transition = 'max-height 0.3s ease';

            question.style.cursor = 'pointer';
            question.addEventListener('click', () => {
                faqItems.forEach(other => {
                    if (other !== item) {
                        const otherAnswer = other.querySelector('p');
                        if (otherAnswer) otherAnswer.style.maxHeight = '0';
                    }
                });

                if (answer.style.maxHeight === '0px' || answer.style.maxHeight === '') {
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                    item.style.borderColor = 'var(--primary-gold)';
                } else {
                    answer.style.maxHeight = '0';
                    item.style.borderColor = 'rgba(255,255,255,0.05)';
                }
            });
        }
    });

    // ─────────────────────────────────────────────────────────
    // STATS COUNTER ANIMATION
    // ─────────────────────────────────────────────────────────
    const statItems = document.querySelectorAll('.stat-item h2');

    const animateCounter = (element, target) => {
        let current = 0;
        const increment = target / 60;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current) + (target > 100 ? '' : '%');
        }, 16);
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const h2 = entry.target;
                const text = h2.textContent;
                const target = parseInt(text.replace(/\D/g, ''));
                animateCounter(h2, target);
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statItems.forEach(stat => statsObserver.observe(stat));

    // ─────────────────────────────────────────────────────────
    // SCROLL ANIMATIONS
    // ─────────────────────────────────────────────────────────
    const scrollAnimateElements = document.querySelectorAll('.program-card, .trainer-card, .pricing-card, .testimonial-card, .why-card, .info-item, .cat-item, .trans-card, .faq-item, .section-header, .cat-content, .story-text, .env-text, .trans-info');

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                scrollObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    scrollAnimateElements.forEach((el, index) => {
        el.classList.add('scroll-animate');
        el.style.transitionDelay = `${index * 0.05}s`;
        scrollObserver.observe(el);
    });

    // ─────────────────────────────────────────────────────────
    // ACTIVE NAV LINK HIGHLIGHTING
    // ─────────────────────────────────────────────────────────
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    // ─────────────────────────────────────────────────────────
    // LOADING SCREEN
    // ─────────────────────────────────────────────────────────
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
            }, 800);
        });
        // Fallback: hide after 3s even if load event is slow
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
        }, 3000);
    }

    // ─────────────────────────────────────────────────────────
    // BMI CALCULATOR
    // ─────────────────────────────────────────────────────────
    const bmiCalculate = document.getElementById('bmi-calculate');
    const bmiHeight = document.getElementById('bmi-height');
    const bmiWeight = document.getElementById('bmi-weight');
    const bmiNumber = document.getElementById('bmi-number');
    const bmiLabel = document.getElementById('bmi-label');
    const bmiBarFill = document.getElementById('bmi-bar-fill');
    const bmiBarMarker = document.getElementById('bmi-bar-marker');

    if (bmiCalculate) {
        bmiCalculate.addEventListener('click', () => {
            const h = parseFloat(bmiHeight.value);
            const w = parseFloat(bmiWeight.value);

            if (!h || !w || h < 100 || w < 30) {
                bmiLabel.textContent = 'Please enter valid values';
                return;
            }

            const bmi = (w / ((h / 100) ** 2)).toFixed(1);
            bmiNumber.textContent = bmi;

            let category, color;
            if (bmi < 18.5) {
                category = 'Underweight';
                color = '#3498db';
            } else if (bmi < 25) {
                category = 'Normal — Great shape!';
                color = '#2ecc71';
            } else if (bmi < 30) {
                category = 'Overweight';
                color = '#f1c40f';
            } else {
                category = 'Obese';
                color = '#e74c3c';
            }

            bmiLabel.textContent = category;
            bmiNumber.style.color = color;

            // Position marker on bar (map BMI 15-40 to 0-100%)
            const pct = Math.min(Math.max(((bmi - 15) / 25) * 100, 0), 100);
            bmiBarMarker.style.left = `calc(${pct}% - 8px)`;
        });
    }

    // ─────────────────────────────────────────────────────────
    // BACK TO TOP BUTTON
    // ─────────────────────────────────────────────────────────
    const backToTop = document.getElementById('back-to-top');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });

        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    console.log('All interactive features initialized');
});
