/* ============================================
   GYM AUTHORITY — Configuration Data
   All gym data in one place for easy customization
   ============================================ */

const gymConfig = {
  // Basic Info
  gymName: "Authority",
  gymTagline: "Where Champions Are Made",
  gymDesc: "The premier destination for those who demand excellence in their fitness journey.",

  // Contact
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  email: "info@authoritygym.com",
  instagram: "@authoritygym",
  facebook: "authoritygym",
  youtube: "authoritygym",

  // Address
  address: {
    street: "42 Fitness Avenue, Koregaon Park",
    city: "Pune",
    state: "Maharashtra",
    zip: "411001",
    country: "India"
  },

  // Google Maps Embed URL
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.265!2d73.8954!3d18.5362!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDMyJzEwLjMiTiA3M8KwNTMnNDMuNCJF!5e0!3m2!1sen!2sin!4v1234567890",

  // Working Hours
  hours: [
    { day: "Monday - Friday", time: "5:00 AM - 11:00 PM" },
    { day: "Saturday", time: "6:00 AM - 10:00 PM" },
    { day: "Sunday", time: "7:00 AM - 8:00 PM" }
  ],

  // Stats
  stats: {
    members: 500,
    trainers: 20,
    years: 10,
    transformations: 200
  },

  // Plans
  plans: {
    basic: {
      name: "Basic",
      priceMonthly: 2999,
      priceYearly: 28790,
      features: [
        { text: "Access to gym floor", included: true },
        { text: "Locker room access", included: true },
        { text: "Free WiFi", included: true },
        { text: "1 group class/week", included: true },
        { text: "Personal training sessions", included: false },
        { text: "Nutrition consultation", included: false },
        { text: "Sauna & spa access", included: false }
      ]
    },
    pro: {
      name: "Pro",
      priceMonthly: 4999,
      priceYearly: 47990,
      featured: true,
      features: [
        { text: "Full gym access", included: true },
        { text: "Locker room access", included: true },
        { text: "Free WiFi", included: true },
        { text: "Unlimited group classes", included: true },
        { text: "2 PT sessions/month", included: true },
        { text: "Basic nutrition plan", included: true },
        { text: "Sauna & spa access", included: false }
      ]
    },
    elite: {
      name: "Elite",
      priceMonthly: 7999,
      priceYearly: 76790,
      features: [
        { text: "Full gym access", included: true },
        { text: "Premium locker", included: true },
        { text: "Free WiFi", included: true },
        { text: "Unlimited group classes", included: true },
        { text: "Unlimited PT sessions", included: true },
        { text: "Custom nutrition plan", included: true },
        { text: "Sauna & spa access", included: true }
      ]
    }
  },

  // Programs
  programs: [
    {
      id: "strength",
      title: "Strength Training",
      icon: "fa-dumbbell",
      desc: "Build raw power with our comprehensive strength program designed for all levels.",
      features: ["Progressive overload system", "Olympic lifting platforms", "Specialized equipment", "Form analysis"]
    },
    {
      id: "cardio",
      title: "Fat Loss & Conditioning",
      icon: "fa-heart-pulse",
      desc: "Torch fat and improve cardiovascular endurance with science-backed protocols.",
      features: ["Heart rate zone training", "Metabolic conditioning", "Body composition tracking", "Custom cardio plans"]
    },
    {
      id: "crossfit",
      title: "CrossFit Elite",
      icon: "fa-fire",
      desc: "High-intensity functional movements for those who push beyond limits.",
      features: ["WOD programming", "Competition prep", "Community workouts", "Skill workshops"]
    },
    {
      id: "yoga",
      title: "Yoga & Mobility",
      icon: "fa-spa",
      desc: "Restore flexibility, improve mobility, and find balance in body and mind.",
      features: ["Vinyasa flow", "Restorative sessions", "Flexibility programs", "Mindfulness training"]
    },
    {
      id: "hiit",
      title: "HIIT & Cardio",
      icon: "fa-bolt",
      desc: "Maximum results in minimum time with high-intensity interval training.",
      features: ["Tabata protocols", "Circuit training", "Boot camp sessions", "Sprint intervals"]
    },
    {
      id: "personal",
      title: "Personal Coaching",
      icon: "fa-user-check",
      desc: "One-on-one attention with certified coaches for accelerated results.",
      features: ["Custom programming", "Nutrition guidance", "Weekly check-ins", "Goal-specific plans"]
    }
  ],

  // Trainers
  trainers: [
    {
      name: "Raj Malhotra",
      role: "Head Coach — Strength",
      bio: "12+ years of experience. National-level powerlifter with a passion for building champions.",
      certs: ["NSCA-CSCS", "Powerlifting Coach", "Sports Nutrition"],
      image: "trainer-1.jpg"
    },
    {
      name: "Priya Sharma",
      role: "Yoga & Wellness Lead",
      bio: "Certified yoga therapist with 8 years of teaching. Specializes in mobility and recovery.",
      certs: ["RYT-500", "Mobility Specialist", "Meditation Coach"],
      image: "trainer-2.jpg"
    },
    {
      name: "Arjun Singh",
      role: "CrossFit Coach",
      bio: "Former CrossFit Games competitor. Brings intensity and technique to every session.",
      certs: ["CF-L3", "Gymnastics Coach", "Olympic Lifting"],
      image: "trainer-3.jpg"
    },
    {
      name: "Neha Kapoor",
      role: "Nutrition & Fat Loss",
      bio: "Precision Nutrition certified. Transforms bodies through science-backed nutrition coaching.",
      certs: ["PN Level 2", "Body Composition", "Meal Planning"],
      image: "trainer-4.jpg"
    }
  ],

  // Schedule
  schedule: {
    monday: [
      { time: "6:00 AM", class: "Morning Strength", trainer: "Raj Malhotra", type: "strength", duration: "60 min" },
      { time: "8:00 AM", class: "HIIT Blast", trainer: "Arjun Singh", type: "hiit", duration: "45 min" },
      { time: "10:00 AM", class: "Yoga Flow", trainer: "Priya Sharma", type: "yoga", duration: "60 min" },
      { time: "5:00 PM", class: "CrossFit WOD", trainer: "Arjun Singh", type: "crossfit", duration: "60 min" },
      { time: "7:00 PM", class: "Fat Burn Circuit", trainer: "Neha Kapoor", type: "cardio", duration: "45 min" }
    ],
    tuesday: [
      { time: "6:00 AM", class: "Power Lifting", trainer: "Raj Malhotra", type: "strength", duration: "75 min" },
      { time: "9:00 AM", class: "Mobility Lab", trainer: "Priya Sharma", type: "yoga", duration: "45 min" },
      { time: "5:30 PM", class: "HIIT Express", trainer: "Arjun Singh", type: "hiit", duration: "30 min" },
      { time: "7:00 PM", class: "Strength Circuit", trainer: "Raj Malhotra", type: "strength", duration: "60 min" }
    ],
    wednesday: [
      { time: "6:00 AM", class: "Morning HIIT", trainer: "Arjun Singh", type: "hiit", duration: "45 min" },
      { time: "8:00 AM", class: "Yoga Restore", trainer: "Priya Sharma", type: "yoga", duration: "60 min" },
      { time: "5:00 PM", class: "CrossFit Basics", trainer: "Arjun Singh", type: "crossfit", duration: "60 min" },
      { time: "7:00 PM", class: "Full Body Strength", trainer: "Raj Malhotra", type: "strength", duration: "60 min" }
    ],
    thursday: [
      { time: "6:00 AM", class: "Cardio Burn", trainer: "Neha Kapoor", type: "cardio", duration: "45 min" },
      { time: "9:00 AM", class: "Vinyasa Flow", trainer: "Priya Sharma", type: "yoga", duration: "60 min" },
      { time: "5:30 PM", class: "Olympic Lifting", trainer: "Raj Malhotra", type: "strength", duration: "75 min" },
      { time: "7:00 PM", class: "CrossFit WOD", trainer: "Arjun Singh", type: "crossfit", duration: "60 min" }
    ],
    friday: [
      { time: "6:00 AM", class: "Strength & Power", trainer: "Raj Malhotra", type: "strength", duration: "60 min" },
      { time: "8:00 AM", class: "HIIT Friday", trainer: "Arjun Singh", type: "hiit", duration: "45 min" },
      { time: "10:00 AM", class: "Yoga Balance", trainer: "Priya Sharma", type: "yoga", duration: "60 min" },
      { time: "5:00 PM", class: "Fat Loss Friday", trainer: "Neha Kapoor", type: "cardio", duration: "45 min" },
      { time: "7:00 PM", class: "Open Gym WOD", trainer: "Arjun Singh", type: "crossfit", duration: "60 min" }
    ],
    saturday: [
      { time: "7:00 AM", class: "Weekend Warrior", trainer: "Raj Malhotra", type: "hiit", duration: "60 min" },
      { time: "9:00 AM", class: "Community WOD", trainer: "Arjun Singh", type: "crossfit", duration: "75 min" },
      { time: "11:00 AM", class: "Yoga & Meditation", trainer: "Priya Sharma", type: "yoga", duration: "75 min" }
    ],
    sunday: [
      { time: "8:00 AM", class: "Sunrise Yoga", trainer: "Priya Sharma", type: "yoga", duration: "60 min" },
      { time: "10:00 AM", class: "Open Gym", trainer: "Raj Malhotra", type: "strength", duration: "120 min" }
    ]
  },

  // Testimonials
  testimonials: [
    {
      name: "Vikram Mehta",
      text: "Authority completely changed my approach to fitness. The trainers here don't just guide — they transform you.",
      rating: 5,
      date: "2 weeks ago"
    },
    {
      name: "Sneha Patel",
      text: "Best gym in Pune, hands down. The equipment, the atmosphere, the coaching — everything is world-class.",
      rating: 5,
      date: "1 month ago"
    },
    {
      name: "Amit Deshmukh",
      text: "Lost 18 kg in 6 months with their fat loss program. The nutrition coaching was a game-changer for me.",
      rating: 5,
      date: "3 weeks ago"
    },
    {
      name: "Riya Joshi",
      text: "The yoga sessions here are incredible. Priya's teaching style is gentle yet transformative.",
      rating: 5,
      date: "1 week ago"
    },
    {
      name: "Karan Bhatt",
      text: "As a competitive athlete, I needed serious coaching. The CrossFit program here prepared me for nationals.",
      rating: 5,
      date: "2 months ago"
    },
    {
      name: "Meera Reddy",
      text: "Worth every rupee. The Elite membership pays for itself with the quality of personal training you get.",
      rating: 5,
      date: "1 month ago"
    }
  ],

  // Transformations
  transformations: [
    {
      name: "Rahul Verma",
      duration: "6 months",
      weightLost: "22 kg",
      story: "From 95kg to 73kg. The structured program and nutrition coaching made all the difference.",
      category: "weight-loss"
    },
    {
      name: "Arpita Singh",
      duration: "4 months",
      weightLost: "15 kg",
      story: "Gained confidence and strength I never knew I had. The trainers believed in me before I did.",
      category: "weight-loss"
    },
    {
      name: "Suresh Kumar",
      duration: "8 months",
      muscleGain: "12 kg lean mass",
      story: "Went from skinny to strong. Progressive overload and proper nutrition changed everything.",
      category: "muscle-gain"
    }
  ],

  // Blog Posts
  blog: [
    {
      title: "The Science Behind Progressive Overload",
      category: "Training",
      excerpt: "Why gradually increasing resistance is the key to continuous muscle growth and strength gains.",
      author: "Raj Malhotra",
      date: "May 15, 2026",
      image: "blog-1.jpg"
    },
    {
      title: "Nutrition Myths That Are Killing Your Gains",
      category: "Nutrition",
      excerpt: "Debunking the most common nutrition mistakes that hold people back from their fitness goals.",
      author: "Neha Kapoor",
      date: "May 10, 2026",
      image: "blog-2.jpg"
    },
    {
      title: "Why Mobility Work Should Be Non-Negotiable",
      category: "Recovery",
      excerpt: "How 15 minutes of daily mobility work can prevent injuries and improve your lifting performance.",
      author: "Priya Sharma",
      date: "May 5, 2026",
      image: "blog-3.jpg"
    }
  ],

  // FAQ
  faq: [
    {
      question: "What are your membership options?",
      answer: "We offer three tiers: Basic (₹2,999/mo), Pro (₹4,999/mo), and Elite (₹7,999/mo). All plans can be billed yearly for a 20% discount. Each tier includes different levels of access and personal training sessions."
    },
    {
      question: "Do you offer a free trial?",
      answer: "Yes! We offer a free 1-day trial for all new members. Just walk in with a valid ID and experience everything Authority has to offer. No commitment required."
    },
    {
      question: "What makes Authority different from other gyms?",
      answer: "We combine world-class equipment, certified coaches with 10+ years of experience, personalized nutrition coaching, and a community that pushes you to be your best. We don't just have members — we build champions."
    },
    {
      question: "Can I switch trainers or programs?",
      answer: "Absolutely. We encourage you to find the right fit. Pro and Elite members can switch trainers anytime. You can also try different group classes to find what works best for you."
    },
    {
      question: "Do you provide nutrition plans?",
      answer: "Pro members receive a basic nutrition plan, while Elite members get a fully customized plan with weekly check-ins from our certified nutrition coach. Basic members can add nutrition coaching as an add-on."
    },
    {
      question: "What are your operating hours?",
      answer: "We're open Monday-Friday from 5:00 AM to 11:00 PM, Saturday from 6:00 AM to 10:00 PM, and Sunday from 7:00 AM to 8:00 PM. Early morning and late evening — we fit your schedule."
    }
  ]
};
