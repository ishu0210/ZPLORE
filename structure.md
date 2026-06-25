# Zplore & Zeus Website - Project Structure

## Project Description
Next-generation premium company website for Zplore innovation community and Zeus product company. Ultra-premium dark futuristic design with glassmorphism, 3D elements, and enterprise-grade polish. Features React Three Fiber 3D hero, particle systems, smooth animations, and comprehensive product/service showcases.

## Key Features
- 3D Hero with interactive React Three Fiber universe (particles, network nodes, orbital controls)
- Background 3D particle system across all pages
- Premium glassmorphism UI design with depth
- Smooth animations with Framer Motion
- Comprehensive product ecosystem showcase (DEVSEC, ZIP, JARVIS, College RAG, Audio Transfer)
- Service offerings with detailed workflow/deliverables pages
- Enterprise solutions section with ROI metrics
- Careers page with open positions
- Blog with search and category filtering
- Contact page with form, social links, and FAQ
- Fully responsive design for all devices
- Premium black & white theme with Inter font

## Data Storage
Local: None (static content website)

## Devv SDK Integration
Built-in: None
External: None

## Special Requirements
- Black & white premium theme only
- "Zplore" branding in navigation (not Zplore & Zeus)
- No emojis anywhere
- Premium Inter font family with JetBrains Mono for code
- Real 3D animations with Three.js/React Three Fiber
- Glass morphism with backdrop blur throughout
- Futuristic AI/cybersecurity aesthetics
- Hover effects and micro-interactions
- Enterprise-grade professional design

## File Structure

/src
├── components/
│   ├── ui/              # Pre-installed shadcn/ui components
│   ├── Navbar.tsx       # Glass navigation with smooth scroll effects
│   ├── Footer.tsx       # Footer with social links and sitemap
│   ├── Hero3D.tsx       # 3D hero universe with React Three Fiber (particles, nodes, orbital controls)
│   └── Background3D.tsx # Floating background particles for ambiance
│
├── pages/
│   ├── HomePage.tsx              # Hero, stats, products, community, FAQ, CTA
│   ├── AboutCommunityPage.tsx    # Mission, vision, journey, values, programs
│   ├── ZeusPage.tsx              # Company overview, products showcase, process
│   ├── ProductsPage.tsx          # All products grid with categories
│   ├── ProductDetailPage.tsx     # Features, use cases, tech stack per product
│   ├── ServicesPage.tsx          # Service offerings grid
│   ├── ServiceDetailPage.tsx     # Workflow, deliverables, tech stack per service
│   ├── EnterprisePage.tsx        # Enterprise solutions, industries, ROI metrics
│   ├── CareersPage.tsx           # Culture, open positions, benefits
│   ├── BlogPage.tsx              # Blog posts with search and category filter
│   ├── ContactPage.tsx           # Contact form, info, social links, FAQ
│   └── NotFoundPage.tsx          # 404 error page
│
├── App.tsx          # React Router configuration with all routes
├── main.tsx         # Entry point
└── index.css        # Complete design system with glassmorphism utilities
