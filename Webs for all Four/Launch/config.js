// =====================================================
// GYM WEBSITE CONFIGURATION
// Edit these values to customize your gym's website
// =====================================================

const gymConfig = {
    // BASIC INFO
    gymName: "IRON GYM",
    gymTagline: "Lift Heavy. Get Strong.",

    // CONTACT INFO
    phone: "+919XXXXXXXXX",
    whatsapp: "+919XXXXXXXXX",
    instagram: "irongym",
    address: "Madhapur, Hyderabad, Telangana, India",

    // MAP LOCATION (Google Maps embed link)
    // Get your embed link from Google Maps: Share > Embed a map
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15228.43572837424!2d78.38407985!3d17.44754895!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3 Hyderabad%2C+Telangana%2C+India!5e0!3m2!1sen!2sin!4v1678888888888!5m2!1sen!2sin",

    // MEMBERSHIP PLANS
    plans: {
        basic: {
            name: "Basic Plan",
            price: 1500,
            features: ["Access to Gym Floor", "Basic Equipment Usage", "Locker Facilities"]
        },
        standard: {
            name: "Standard Plan",
            price: 2500,
            features: ["All Basic Plan Features", "Access to Group Classes", "Personalized Diet Tips", "Fitness Assessment"]
        },
        premium: {
            name: "Premium Plan",
            price: 3500,
            features: ["All Standard Plan Features", "2 Personal Training Sessions/Month", "Advanced Equipment Access", "Priority Booking for Classes"]
        }
    },

    // CLASS SCHEDULE
    schedule: [
        { day: "Monday", class: "Strength Training", time: "6:00 AM - 7:00 AM", trainer: "Rahul" },
        { day: "Tuesday", class: "HIIT", time: "7:30 PM - 8:30 PM", trainer: "Deepika" },
        { day: "Wednesday", class: "Yoga & Meditation", time: "6:30 AM - 7:30 AM", trainer: "Priya" },
        { day: "Thursday", class: "Cardio Blast", time: "6:00 PM - 7:00 PM", trainer: "Amit" },
        { day: "Friday", class: "Cross Training", time: "7:00 AM - 8:00 AM", trainer: "Rahul" },
        { day: "Saturday", class: "Zumba Dance Fitness", time: "9:00 AM - 10:00 AM", trainer: "Deepika" }
    ],

    // TRAINERS
    trainers: [
        { name: "Rahul Sharma", role: "Strength & Conditioning Coach" },
        { name: "Priya Reddy", role: "Yoga & Pilates Instructor" },
        { name: "Amit Singh", role: "Weight Loss Specialist" },
        { name: "Deepika Gupta", role: "Group Fitness & Zumba Trainer" }
    ],

    // TESTIMONIALS
    testimonials: [
        { name: "Rohan Patel", text: "ABC Gym has transformed my fitness journey! The trainers are incredibly supportive." },
        { name: "Sanjana Rao", text: "I love the variety of classes and the state-of-the-art equipment." },
        { name: "Vikram Singh", text: "Great trainers and an amazing environment. Best gym in Hyderabad!" }
    ],

    // FREE TRIAL OFFER
    freeTrial: {
        heading: "Get Your FREE Trial Day!",
        subheading: "Experience our world-class facilities absolutely FREE for 1 day",
        buttonText: "Claim Free Trial",
        days: 1
    },

    // LEAD CAPTURE SETTINGS
    leadCapture: {
        showAfterSeconds: 15,
        title: "Start Your Transformation Today!",
        subtitle: "Get a FREE fitness consultation worth ₹500 - Completely FREE",
        buttonText: "Book FREE Consultation"
    },

    // QUICK QUOTE SETTINGS
    quickQuote: {
        title: "Get Customized Pricing",
        subtitle: "We'll help you find the perfect plan for your goals",
        buttonText: "Request Quote"
    },

    // COLORS (for future use - will be in CSS)
    colors: {
        primary: "#e74c3c",
        accent: "#ff6b6b",
        background: "#0a0a0a"
    },

    // IMAGE PATHS
    images: {
        hero: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070",
        interior: "./images/gym-interior.jpg",
        equipment: "./images/gym-equipment.jpg",
        treadmill: "./images/gym-treadmill.jpg",
        training: "images/gym-training.jpg"
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = gymConfig;
}