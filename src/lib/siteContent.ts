export const siteContent = {
  meta: {
    title: 'Raw Power — Calgary\'s No-Nonsense Gym',
    description: 'Real equipment. Real coaching. Real results. Get stronger at Calgary\'s premier strength training facility. Start your free week today.',
  },
  
  hero: {
    badge: 'CALGARY\'S NO-NONSENSE GYM',
    headline: {
      line1: 'Get Stronger.',
      line2: 'Stay Stronger.',
    },
    subtext: 'Real equipment. Real coaching. Real results. No gimmicks, no Instagram walls — just a place where you show up, work hard, and leave stronger than you came.',
    cta: 'START YOUR FREE WEEK',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Athlete training with barbells at Raw Power gym',
  },
  
  why: {
    heading: 'WHY RAW POWER',
    cards: [
      {
        icon: 'Dumbbell',
        headline: 'Elite Equipment',
        body: 'Olympic platforms, competition-grade bars, full dumbbell racks to 150lbs. The tools serious lifters need.',
      },
      {
        icon: 'Award',
        headline: 'Certified Coaches',
        body: 'CSCS, NASM-CPT, CrossFit L2 certified. Every trainer has 5+ years coaching experience and active competition background.',
      },
      {
        icon: 'TrendingUp',
        headline: 'Proven Results',
        body: 'Members average 15% strength gains in 12 weeks. Track every lift, every session. Progress you can measure.',
      },
    ],
  },
  
  offerings: {
    heading: 'WHAT WE OFFER',
    cards: [
      {
        id: 'memberships',
        badge: 'MOST POPULAR',
        icon: 'Key',
        headline: 'Full Gym Memberships',
        body: 'Open-access strength and cardio equipment. No contracts, no hidden fees. Cancel anytime.',
        pricing: 'FROM $49/MONTH',
        link: 'View Pricing →',
        featured: true,
      },
      {
        id: 'classes',
        icon: 'Users',
        headline: 'Group Fitness Classes',
        body: 'HIIT, strength circuits, functional training. Led by certified coaches. 6am–8pm daily.',
        link: 'See Schedule →',
      },
      {
        id: 'personal-training',
        icon: 'Target',
        headline: '1-on-1 Personal Training',
        body: 'Custom programming tailored to your goals. Tracked and adjusted weekly. Accountability that works.',
        link: 'Book Consultation →',
      },
      {
        id: 'nutrition',
        icon: 'Apple',
        headline: 'Nutrition Guidance',
        body: 'Macro-based meal plans. Weekly check-ins. Sustainable habits, not crash diets.',
        link: 'Learn More →',
      },
    ],
  },
  
  coaches: {
    heading: 'MEET YOUR COACHES',
    subheading: 'Every coach has walked the walk. They compete, they lift, they know what real progress looks like.',
    profiles: [
      {
        name: 'Marcus Chen',
        title: 'Head Strength Coach',
        credentials: 'CSCS, USAW L2',
        image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=800&q=80',
        bio: '12 years coaching experience. Former national-level powerlifter (615lb squat, 405lb bench, 700lb deadlift). Specialized in strength programming for intermediate to advanced lifters.',
      },
      {
        name: 'Sarah Rodriguez',
        title: 'Performance Coach',
        credentials: 'NASM-CPT, CrossFit L2',
        image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=800&q=80',
        bio: '8 years coaching athletes from recreational to competitive. Former D1 track athlete. Expert in Olympic lifting technique and metabolic conditioning.',
      },
      {
        name: 'David Park',
        title: 'Sports Performance',
        credentials: 'CSCS, FMS L2',
        image: 'https://images.unsplash.com/photo-1566753323558-f4e0952af115?auto=format&fit=crop&w=800&q=80',
        bio: 'Former college football player turned strength coach. Specialized in injury prevention and return-to-sport protocols. 10 years working with athletes.',
      },
    ],
  },
  
  pricing: {
    heading: 'TRANSPARENT PRICING',
    subheading: 'No contracts. No initiation fees. No surprises. Just straightforward pricing for serious training.',
    tiers: [
      {
        name: 'Basic Access',
        price: '$49',
        period: 'per month',
        description: 'Perfect for self-directed lifters',
        features: [
          '24/7 gym access',
          'All strength equipment',
          'Cardio equipment',
          'Locker rental',
          'Member app access',
        ],
        cta: 'Get Started',
        featured: false,
      },
      {
        name: 'Unlimited',
        price: '$89',
        period: 'per month',
        description: 'Most popular — full access',
        features: [
          'Everything in Basic',
          'Unlimited group classes',
          'Priority equipment access',
          'Guest passes (2/month)',
          'Nutrition guides',
          'Form check videos',
        ],
        cta: 'Start Free Week',
        featured: true,
      },
      {
        name: 'Elite Coaching',
        price: '$199',
        period: 'per month',
        description: 'For athletes who demand more',
        features: [
          'Everything in Unlimited',
          '4 personal training sessions',
          'Custom program design',
          'Weekly progress reviews',
          'Nutrition coaching',
          'Priority scheduling',
        ],
        cta: 'Book Consultation',
        featured: false,
      },
    ],
    note: 'All memberships include free week trial. Cancel anytime with 30 days notice.',
  },
  
  contact: {
    heading: 'READY TO GET STARTED?',
    subheading: 'Visit us for a tour, or start your free week today. No pressure, no hard sells — just come see if Raw Power is right for you.',
    info: {
      address: '1234 Industrial Ave SE, Calgary, AB T2G 4X8',
      phone: '(403) 555-LIFT',
      email: 'info@rawpowercalgary.com',
    },
    hours: [
      { day: 'Monday – Friday', time: '5:00 AM – 11:00 PM' },
      { day: 'Saturday – Sunday', time: '6:00 AM – 9:00 PM' },
      { day: 'Holidays', time: '7:00 AM – 7:00 PM' },
    ],
    whatsapp: '+14035551234',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2508.123!2d-114.062!3d51.044!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTHCsDAyJzM4LjQiTiAxMTTCsDAzJzQzLjIiVw!5e0!3m2!1sen!2sca!4v1234567890',
    cta: 'CLAIM YOUR FREE WEEK',
  },
  
  footer: {
    tagline: 'Raw Power — Where Strength Is Built',
    social: [
      { platform: 'Instagram', icon: 'Instagram', url: '#' },
      { platform: 'Facebook', icon: 'Facebook', url: '#' },
      { platform: 'Youtube', icon: 'Youtube', url: '#' },
    ],
    legal: [
      { label: 'Privacy Policy', url: '#' },
      { label: 'Terms of Service', url: '#' },
      { label: 'Waiver', url: '#' },
    ],
    copyright: '© 2024 Raw Power. All rights reserved.',
  },
} as const;

export type SiteContent = typeof siteContent;
