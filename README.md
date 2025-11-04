# Advision Studio - Portfolio & Service Website

A modern, premium, animated portfolio and service website for **Advision Studio**, a Website Development & Digital Marketing Agency founded by Abhishek Joseph.

## Features

### Design & UI/UX
- **Premium Design**: Blue-white-gray gradient theme with glassmorphism effects
- **Smooth Animations**: Framer Motion powered page transitions and micro-interactions
- **Responsive Design**: Mobile-first approach with optimized layouts for all screen sizes
- **Dark/Light Mode**: Seamless theme switching with animated transitions
- **Interactive Elements**: Hover effects, parallax scrolling, and animated gradients

### Pages & Sections

#### 1. Home Page
- Animated hero section with rotating headlines
- About snippet with profile image
- Services preview cards (3D hover effects)
- Featured portfolio projects grid
- Client testimonials slider
- CTA sections with conversion focus

#### 2. About Page
- Personal introduction and story
- Skills progress bars with animations
- Expertise showcase cards
- Years of experience and project count highlights

#### 3. Services Page
- Comprehensive service cards with expandable details
- Service categories:
  - Website Development
  - SEO Optimization
  - Performance Marketing (Google & Meta Ads)
  - Branding & Logo Design
  - Social Media Management
- Limited availability FOMO banner
- Why Choose Advision Studio section

#### 4. Portfolio Page
- Filterable project grid (All, Web Development, Branding, Marketing)
- 10 live project showcases with hover effects
- Project preview modals with live site links
- Smooth animations on scroll and interaction

#### 5. Case Studies Page
- Detailed success stories with:
  - Problem statement
  - Strategy implementation
  - Results and metrics
- Alternating layout design for visual interest
- Key metrics highlighted for each case study

#### 6. Contact Page
- Clean, animated contact form with floating labels
- Contact information cards
- Social media links (LinkedIn, Instagram, WhatsApp)
- Business hours display
- Success confirmation with confetti effect

### Key Features
- **Floating WhatsApp Button**: Always accessible for quick contact
- **Smooth Page Transitions**: Framer Motion powered navigation
- **Loading Animation**: Branded loading screen with logo animation
- **SEO Optimized**: Dynamic page titles for each section
- **Conversion Focused**: Multiple CTAs throughout the site
- **Social Proof**: Testimonials and case studies
- **Progress Indicator**: Scroll progress bar in navbar

## Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Development**: Hot Module Replacement (HMR)

## Project Structure

```
src/
├── components/
│   ├── Navbar.tsx           # Navigation with scroll progress
│   ├── Footer.tsx           # Footer with contact info
│   └── WhatsAppButton.tsx   # Floating WhatsApp CTA
├── pages/
│   ├── Home.tsx            # Home page
│   ├── About.tsx           # About page
│   ├── Services.tsx        # Services page
│   ├── Portfolio.tsx       # Portfolio page
│   ├── CaseStudies.tsx    # Case studies page
│   └── Contact.tsx         # Contact page
├── data/
│   └── portfolio.ts        # Projects, services, testimonials data
├── types/
│   └── index.ts           # TypeScript type definitions
├── App.tsx                # Main app component with routing
└── main.tsx              # App entry point
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Type Checking

```bash
npm run typecheck
```

### Linting

```bash
npm run lint
```

## Portfolio Projects

The website showcases 10 live projects:

1. Artisan Bakery - https://bakery-app-theta.vercel.app/
2. Premium Cafe - https://cafe-rosy-nine.vercel.app/
3. Luxury Real Estate - https://real-estate-three-plum.vercel.app/
4. Elite Salon & Spa - https://salon-2.vercel.app/
5. Adventure Trekking - https://trekker-seven.vercel.app/
6. Craft Brewery Bar - https://bar-vert.vercel.app/
7. Smile Dental Care - https://dental-app-vert.vercel.app/
8. Fashion E-Commerce - https://ecommerce-rho-seven-59.vercel.app/
9. Wanderlust Travel - https://travel-app-smoky.vercel.app/
10. FitPro Gym - https://gym-app-seven-vert.vercel.app/

## Contact Information

- **Email**: contact@advisionstudio.com
- **Phone**: +91 77420 74108
- **WhatsApp**: https://wa.me/917742074108
- **Location**: Shyamal Cross Road, Ahmedabad
- **LinkedIn**: https://www.linkedin.com/in/abhishek-joseph
- **Instagram**: https://www.instagram.com/advisionstudio

## Conversion Optimization

The website is designed with conversion in mind:
- Multiple CTAs strategically placed throughout
- FOMO elements (limited availability messaging)
- Social proof (testimonials and case studies)
- Clear value propositions
- Easy contact methods (form, WhatsApp, phone)
- Trust indicators (years of experience, project count)

## Performance

- Fast loading times with Vite optimization
- Image optimization with lazy loading
- Code splitting for better performance
- Smooth 60fps animations
- Mobile-optimized for all devices

## License

© 2024 Advision Studio. All rights reserved. Crafted by Abhishek Joseph.
