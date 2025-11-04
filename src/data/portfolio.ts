import { Project, Service, CaseStudy, Testimonial } from '../types';

export const projects: Project[] = [
  {
    id: 1,
    title: 'Artisan Bakery',
    category: 'Web Development',
    image: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=800',
    url: 'https://bakery-app-theta.vercel.app/',
    description: 'Modern bakery website with online ordering system'
  },
  {
    id: 2,
    title: 'Premium Cafe',
    category: 'Web Development',
    image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=800',
    url: 'https://cafe-rosy-nine.vercel.app/',
    description: 'Elegant cafe website with menu showcase'
  },
  {
    id: 3,
    title: 'Luxury Real Estate',
    category: 'Web Development',
    image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
    url: 'https://real-estate-three-plum.vercel.app/',
    description: 'High-end real estate property showcase'
  },
  {
    id: 4,
    title: 'Elite Salon & Spa',
    category: 'Web Development',
    image: 'https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800',
    url: 'https://salon-2.vercel.app/',
    description: 'Premium salon booking platform'
  },
  {
    id: 5,
    title: 'Adventure Trekking',
    category: 'Web Development',
    image: 'https://images.pexels.com/photos/2398220/pexels-photo-2398220.jpeg?auto=compress&cs=tinysrgb&w=800',
    url: 'https://trekker-seven.vercel.app/',
    description: 'Adventure travel booking website'
  },
  {
    id: 6,
    title: 'Craft Brewery Bar',
    category: 'Web Development',
    image: 'https://images.pexels.com/photos/1267696/pexels-photo-1267696.jpeg?auto=compress&cs=tinysrgb&w=800',
    url: 'https://bar-vert.vercel.app/',
    description: 'Modern bar and restaurant website'
  },
  {
    id: 7,
    title: 'Smile Dental Care',
    category: 'Web Development',
    image: 'https://images.pexels.com/photos/3845653/pexels-photo-3845653.jpeg?auto=compress&cs=tinysrgb&w=800',
    url: 'https://dental-app-vert.vercel.app/',
    description: 'Professional dental clinic website'
  },
  {
    id: 8,
    title: 'Fashion E-Commerce',
    category: 'Web Development',
    image: 'https://images.pexels.com/photos/972887/pexels-photo-972887.jpeg?auto=compress&cs=tinysrgb&w=800',
    url: 'https://ecommerce-rho-seven-59.vercel.app/',
    description: 'Modern e-commerce shopping platform'
  },
  {
    id: 9,
    title: 'Wanderlust Travel',
    category: 'Web Development',
    image: 'https://images.pexels.com/photos/1533720/pexels-photo-1533720.jpeg?auto=compress&cs=tinysrgb&w=800',
    url: 'https://travel-app-smoky.vercel.app/',
    description: 'Travel booking and discovery platform'
  },
  {
    id: 10,
    title: 'FitPro Gym',
    category: 'Web Development',
    image: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=800',
    url: 'https://gym-app-seven-vert.vercel.app/',
    description: 'Fitness center with class booking'
  }
];

export const services: Service[] = [
  {
    id: 1,
    title: 'Website Development',
    description: 'Custom, responsive websites built with modern technologies',
    icon: 'Code',
    details: [
      'Custom website design & development',
      'Responsive & mobile-first approach',
      'E-commerce solutions',
      'CMS integration',
      'Performance optimization'
    ]
  },
  {
    id: 2,
    title: 'SEO Optimization',
    description: 'Boost your visibility and rank higher on search engines',
    icon: 'Search',
    details: [
      'On-page SEO optimization',
      'Technical SEO audits',
      'Keyword research & strategy',
      'Content optimization',
      'Local SEO services'
    ]
  },
  {
    id: 3,
    title: 'Performance Marketing',
    description: 'Data-driven Google & Meta Ads campaigns that convert',
    icon: 'TrendingUp',
    details: [
      'Google Ads campaigns',
      'Meta (Facebook & Instagram) Ads',
      'Campaign strategy & planning',
      'A/B testing & optimization',
      'ROI tracking & reporting'
    ]
  },
  {
    id: 4,
    title: 'Branding & Logo Design',
    description: 'Create a memorable brand identity that stands out',
    icon: 'Palette',
    details: [
      'Logo design & branding',
      'Brand identity development',
      'Marketing collateral design',
      'Social media graphics',
      'Brand guidelines'
    ]
  },
  {
    id: 5,
    title: 'Social Media Management',
    description: 'Engage your audience and grow your social presence',
    icon: 'Share2',
    details: [
      'Content strategy & planning',
      'Social media posting & scheduling',
      'Community management',
      'Analytics & reporting',
      'Influencer partnerships'
    ]
  }
];

export const caseStudies: CaseStudy[] = [
  {
    id: 1,
    title: 'Artisan Bakery - Digital Transformation',
    category: 'Web Development & SEO',
    problem: 'Local bakery had no online presence and was losing customers to competitors with delivery options.',
    strategy: 'Built a modern website with online ordering, implemented local SEO, and created Google My Business optimization.',
    result: 'Improved conversions by 65%, boosted SEO ranking to top 3 for local searches, increased online orders by 180%.',
    image: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=800',
    metrics: ['65% conversion increase', 'Top 3 local SEO ranking', '180% more online orders']
  },
  {
    id: 2,
    title: 'Luxury Real Estate - Lead Generation',
    category: 'Web Development & Google Ads',
    problem: 'Real estate agency struggled with low quality leads and poor website conversion rates.',
    strategy: 'Redesigned landing page with compelling CTAs, launched targeted Google Ads campaign, implemented lead scoring.',
    result: 'Generated 40+ qualified leads in 2 weeks, reduced cost per lead by 45%, improved conversion rate by 3.2x.',
    image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
    metrics: ['40+ qualified leads in 2 weeks', '45% lower cost per lead', '3.2x conversion improvement']
  },
  {
    id: 3,
    title: 'FitPro Gym - Membership Growth',
    category: 'Digital Marketing & Branding',
    problem: 'New gym location needed brand awareness and member sign-ups in competitive market.',
    strategy: 'Created complete brand identity, launched Meta Ads campaign, developed membership landing page with limited-time offers.',
    result: 'Acquired 150+ new members in first month, achieved 4.8x ROAS, established strong brand presence.',
    image: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=800',
    metrics: ['150+ new members', '4.8x return on ad spend', '92% brand recall rate']
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Rajesh Patel',
    role: 'Owner, Artisan Bakery',
    content: 'Advision Studio transformed our business! The website is beautiful and our online orders have tripled. Abhishek truly understands what small businesses need.',
    rating: 5
  },
  {
    id: 2,
    name: 'Priya Sharma',
    role: 'Marketing Director, Luxury Estates',
    content: 'Working with Abhishek was a game-changer. The Google Ads campaign generated quality leads immediately, and the website conversion rate exceeded all our expectations.',
    rating: 5
  },
  {
    id: 3,
    name: 'Vikram Singh',
    role: 'Founder, FitPro Gym',
    content: 'The branding and digital marketing strategy was spot-on. We went from zero to 150 members in just one month. Highly professional and result-oriented!',
    rating: 5
  }
];
