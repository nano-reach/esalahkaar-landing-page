# eSalahKaar Landing Website

Official marketing website for eSalahKaar - Expert MBA Guidance, On Demand.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v3
- **Fonts:** Poppins (headings/body) + JetBrains Mono (prices/numbers)
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **Package Manager:** npm

## Getting Started

### Prerequisites

- Node.js 20.x or higher
- npm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Type check
npm run type-check

# Lint
npm run lint
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project Structure

```
├── app/                    # Next.js App Router pages
├── components/
│   ├── layout/            # Navbar, Footer, MobileMenu
│   ├── sections/          # Landing page sections
│   └── ui/                # Reusable UI components
├── constants/             # All data constants
│   └── policies/          # Policy content (terms, privacy, refund)
├── lib/                   # Utility functions
├── styles/                # Global CSS
└── public/                # Static assets
```

## Pages

- `/` - Landing page
- `/about` - About Us
- `/terms` - Terms & Conditions
- `/privacy` - Privacy Policy
- `/refund` - Refund & Cancellation Policy
- `/contact` - Contact / Support
- `/faq` - Frequently Asked Questions
- `/become-a-consultant` - Consultant recruitment
- `/blog` - Blog (placeholder)
- `/download` - App download links

## Deployment

The site is optimized for deployment on Vercel:

1. Push to GitHub
2. Import repository in Vercel
3. Deploy (auto-detected as Next.js)

### Environment Variables

None required - this is a static marketing site.

## Company

**Labhakarini InfoTech (P) LTD**

- Email: support@labhakariniinfotech.com
- WhatsApp: +91 9005006426

## License

All rights reserved © 2026 Labhakarini InfoTech (P) LTD
