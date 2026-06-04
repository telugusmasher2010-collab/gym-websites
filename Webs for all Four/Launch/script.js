
const programData = {
  strength: {
    title: "Strength Training",
    description: "Our strength program is designed to increase raw power and lean muscle mass. Whether you are a beginner or a pro, we provide a structured environment to push your limits.",
    features: [
      "Full range of Olympic barbells & dumbbells",
      "Customized progressive overload plans",
      "Certified strength coaches",
      "Recovery zone with foam rollers",
      "Form correction analysis"
    ],
    cta: "Start Your Bulk"
  },
  cardio: {
    title: "Cardio Blast",
    description: "Burn maximum calories and improve your heart health with our high-energy cardio zone. We combine the latest tech with expert pacing strategies.",
    features: [
      "Latest treadmill & elliptical fleet",
      "Heart rate monitoring zones",
      "Endurance coaching",
      "Interval training programs",
      "Air-conditioned cardio floor"
    ],
    cta: "Get Lean Now"
  },
  yoga: {
    title: "Yoga & Flexibility",
    description: "Balance your intense workouts with mindful movement. Our yoga sessions focus on core stability, flexibility, and mental well-being.",
    features: [
      "Hatha & Vinyasa flows",
      "Guided meditation sessions",
      "Flexibility assessments",
      "Quiet, serene studio space",
      "Breathwork synchronization"
    ],
    cta: "Find Your Balance"
  },
  hiit: {
    title: "HIIT Classes",
    description: "Maximum intensity in minimum time. Our HIIT classes are engineered to trigger the 'afterburn effect', keeping you burning calories for hours.",
    features: [
      "High-energy group environment",
      "Circuit training protocols",
      "Expert pacing & motivation",
      "Caloric burn tracking",
      "Dynamic agility drills"
    ],
    cta: "Join the Blast"
  },
  personal: {
    title: "Personal Training",
    description: "The fastest way to reach your goal. Get 100% accountability and a plan tailored specifically to your body type and lifestyle.",
    features: [
      "1-on-1 dedicated coaching",
      "Weekly progress tracking",
      "Custom nutrient mapping",
      "Behavioral modification support",
      "Priority gym floor access"
    ],
    cta: "Book Your Coach"
  },
  zumba: {
    title: "Zumba & Dance",
    description: "Ditch the workout and join the party! Zumba combines Latin and international music with dance moves for a full-body workout.",
    features: [
      "High-calorie dance cardio",
      "Rhythmic coordination training",
      "Positive social community",
      "All-skill levels welcome",
      "Energetic instructors"
    ],
    cta: "Start Dancing"
  }
};

function openProgramModal(id) {
  const modal = document.getElementById('program-modal');
  const content = document.getElementById('program-detail-content');
  const data = programData[id];

  if (!data) return;

  content.innerHTML = `
    <h2>${data.title}</h2>
    <p>${data.description}</p>
    <ul class="feature-list">
      ${data.features.map(f => `<li>${f}</li>`).join('')}
    </ul>
    <a href="#membership" class="modal-cta" onclick="closeProgramModal()">${data.cta}</a>
  `;

  modal.classList.remove('hidden');
  setTimeout(() => modal.classList.add('active'), 10);
}

function closeProgramModal() {
  const modal = document.getElementById('program-modal');
  modal.classList.remove('active');
  setTimeout(() => modal.classList.add('hidden'), 300);
}

// Close modal on outside click
window.onclick = function(event) {
  const modal = document.getElementById('program-modal');
  if (event.target == modal) {
    closeProgramModal();
  }
};

/**
 * GSAP Storytelling Animations
 * Adding high-end cinematic reveals and smooth scrolling interactions
 */
document.addEventListener('DOMContentLoaded', () => {
  // 0. REMOVE PAGE LOADER (CRITICAL FIX)
  const loader = document.querySelector('.page-loader');
  if (loader) {
    // Smooth fade out of loader
    gsap.to(loader, {
      opacity: 0,
      duration: 0.5,
      onComplete: () => {
        loader.style.pointerEvents = 'none';
        loader.classList.add('hidden');
      }
    });
  }

  // Initialize ScrollTrigger
  gsap.registerPlugin(ScrollTrigger);

  // 1. Hero Section Entrance (Cinematic)
  const tl = gsap.timeline();
  tl.from('.hero-content h1', { 
    y: 50, 
    opacity: 0, 
    duration: 1, 
    ease: 'power4.out' 
  })
  .from('.hero-content p', { 
    y: 30, 
    opacity: 0, 
    duration: 0.8, 
    ease: 'power3.out' 
  }, '-=0.5')
  .from('.hero-buttons', { 
    y: 20, 
    opacity: 0, 
    duration: 0.8, 
    ease: 'power3.out' 
  }, '-=0.5');

  // 2. Global Scroll Reveal for all ".scroll-reveal" elements
  const revealElements = document.querySelectorAll('.scroll-reveal');
  revealElements.forEach((el) => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      y: 60,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    });
  });

  // 3. Floating Elements Parallax (Morph shapes)
  gsap.to('.morph-shape', {
    y: 'random(-50, 50)',
    x: 'random(-50, 50)',
    duration: 5,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
    stagger: 0.5
  });

  // 4. Stats Counter Animation
  const stats = document.querySelectorAll('.stat-number');
  stats.forEach(stat => {
    const target = parseInt(stat.getAttribute('data-target'));
    
    gsap.to(stat, {
      scrollTrigger: {
        trigger: stat,
        start: 'top 90%',
        toggleActions: 'play none none none'
      },
      innerText: target,
      duration: 2,
      snap: { innerText: 1 },
      ease: 'power2.out'
    });
  });

  // 5. Pricing Section - Highlight Featured Card
  gsap.from('.pricing-card.featured', {
    scrollTrigger: {
      trigger: '.pricing-cards-grid',
      start: 'top 70%',
    },
    scale: 0.9,
    opacity: 0,
    duration: 0.8,
    ease: 'back.out(1.7)'
  });
});

// Fail-safe for loader (Force remove after 5 seconds if DOMContentLoaded fails)
setTimeout(() => {
  const loader = document.querySelector('.page-loader');
  if (loader) loader.classList.add('hidden');
}, 5000);

/**
 * GSAP Storytelling Animations
 * Adding high-end cinematic reveals and smooth scrolling interactions
 */
document.addEventListener('DOMContentLoaded', () => {
  // Initialize ScrollTrigger
  gsap.registerPlugin(ScrollTrigger);

  // 1. Hero Section Entrance (Cinematic)
  const tl = gsap.timeline();
  tl.from('.hero-content h1', { 
    y: 50, 
    opacity: 0, 
    duration: 1, 
    ease: 'power4.out' 
  })
  .from('.hero-content p', { 
    y: 30, 
    opacity: 0, 
    duration: 0.8, 
    ease: 'power3.out' 
  }, '-=0.5')
  .from('.hero-buttons', { 
    y: 20, 
    opacity: 0, 
    duration: 0.8, 
    ease: 'power3.out' 
  }, '-=0.5');

  // 2. Global Scroll Reveal for all ".scroll-reveal" elements
  const revealElements = document.querySelectorAll('.scroll-reveal');
  revealElements.forEach((el) => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      y: 60,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    });
  });

  // 3. Floating Elements Parallax (Morph shapes)
  gsap.to('.morph-shape', {
    y: 'random(-50, 50)',
    x: 'random(-50, 50)',
    duration: 5,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
    stagger: 0.5
  });

  // 4. Stats Counter Animation
  const stats = document.querySelectorAll('.stat-number');
  stats.forEach(stat => {
    const target = parseInt(stat.getAttribute('data-target'));
    
    gsap.to(stat, {
      scrollTrigger: {
        trigger: stat,
        start: 'top 90%',
        toggleActions: 'play none none none'
      },
      innerText: target,
      duration: 2,
      snap: { innerText: 1 },
      ease: 'power2.out'
    });
  });

  // 5. Pricing Section - Highlight Featured Card
  gsap.from('.pricing-card.featured', {
    scrollTrigger: {
      trigger: '.pricing-cards-grid',
      start: 'top 70%',
    },
    scale: 0.9,
    opacity: 0,
    duration: 0.8,
    ease: 'back.out(1.7)'
  });
});
