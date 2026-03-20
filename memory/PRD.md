# FOSCC Capital & Research Pvt Ltd - Website PRD

## Original Problem Statement
Create a modern, professional, and high-performance website for FOSCC Capital & Research Pvt Ltd - an algorithmic trading company specializing in quantitative trading, strategy development, and financial research.

## User Personas
1. **Institutional Investors** - Looking for systematic trading partnerships
2. **High-Net-Worth Individuals** - Seeking quantitative investment approaches
3. **Professional Traders** - Interested in algorithmic trading methodologies
4. **Potential Business Partners** - Exploring collaboration opportunities

## Core Requirements (Static)
- Dark theme with premium fintech aesthetic
- Smooth animations and micro-interactions
- Data visualization elements (charts, graphs)
- High-end institutional look
- Mobile responsive design
- SEO optimized
- Compliance-friendly language (no guaranteed returns)

## What's Been Implemented (January 2026)

### Frontend Components
- **MarketTicker** - Animated ticker with mock market data (NIFTY, SENSEX, BTC, etc.)
- **Navbar** - Responsive navigation with scroll-to-section functionality
- **HeroSection** - Full-screen hero with animated stats and CTA buttons
- **AboutSection** - Company mission, vision, and key metrics
- **ExpertiseSection** - Bento grid showcasing trading capabilities
- **ProcessSection** - 5-step visual flow from research to deployment
- **StrategySection** - Interactive charts (Recharts) with performance visualization
- **RiskSection** - Risk management principles with metrics
- **TechnologySection** - Tech stack showcase with Python, APIs, AI
- **WhyUsSection** - Value propositions with checklist
- **CTASection** - Call-to-action for partnerships
- **ContactSection** - Form with newsletter subscription
- **Footer** - Social links, legal disclaimer, navigation

### Backend Endpoints
- `GET /api/` - API health check
- `POST /api/contact` - Contact form submissions
- `GET /api/contact` - Retrieve submissions
- `POST /api/newsletter` - Newsletter subscriptions
- `GET /api/newsletter` - Retrieve subscriptions

### Design System
- Colors: #050505 (background), #00E599 (primary), #3B82F6 (secondary)
- Fonts: Outfit (headings), Plus Jakarta Sans (body), JetBrains Mono (code)
- Glassmorphism cards with neon glow effects
- Framer Motion animations

## Prioritized Backlog

### P0 (Critical) - COMPLETED
- [x] Core website structure
- [x] All 10+ sections implemented
- [x] Contact form functionality
- [x] Mobile responsiveness

### P1 (High Priority)
- [ ] Real contact info when provided by client
- [ ] Email notification on form submission (SendGrid/Resend)
- [ ] Google Analytics integration
- [ ] SEO meta tags optimization

### P2 (Medium Priority)
- [ ] Blog/Insights section
- [ ] Team/Leadership section
- [ ] Case studies/performance reports
- [ ] Careers page

### P3 (Nice to Have)
- [ ] Live market data integration (real APIs)
- [ ] Interactive strategy simulator
- [ ] Client portal login
- [ ] Multi-language support

## Next Action Items
1. Collect real contact information (email, phone, address)
2. Add real social media links
3. Consider email integration for contact form notifications
4. Add Google Analytics for traffic tracking
