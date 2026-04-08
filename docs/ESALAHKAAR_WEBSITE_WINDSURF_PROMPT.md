# eSalahKaar — Landing Website — Complete Windsurf Build Prompt
## Company: Labhakarini InfoTech (P) LTD

> **Read this file COMPLETELY before writing a single line of code.**
> Only change what is asked. Ask before installing any new package.
> Ask before creating any file outside the scope of this prompt.

---

## TABLE OF CONTENTS

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [Folder Structure](#3-folder-structure)
4. [Design System & Brand Tokens](#4-design-system--brand-tokens)
5. [Page Structure & Routing](#5-page-structure--routing)
6. [Landing Page — Section-by-Section Spec](#6-landing-page--section-by-section-spec)
7. [Policy Pages — Full Content](#7-policy-pages--full-content)
8. [About Us Page](#8-about-us-page)
9. [Contact / Support Page](#9-contact--support-page)
10. [Become a Consultant Page](#10-become-a-consultant-page)
11. [Blog Page (Placeholder)](#11-blog-page-placeholder)
12. [FAQ Page](#12-faq-page)
13. [Download / App Links Page](#13-download--app-links-page)
14. [Shared Components](#14-shared-components)
15. [SEO & Meta Tags](#15-seo--meta-tags)
16. [Performance & Accessibility](#16-performance--accessibility)
17. [Responsive Breakpoints](#17-responsive-breakpoints)
18. [Animation & Motion](#18-animation--motion)
19. [Deployment](#19-deployment)
20. [Done-When Checklist](#20-done-when-checklist)

---

## 1. PROJECT OVERVIEW

**What is eSalahKaar?**
eSalahKaar is a two-sided marketplace connecting MBA aspirants with verified current students from India's top B-schools (IIM Ahmedabad, IIM Bangalore, IIM Calcutta, XLRI, ISB, FMS, MDI) for paid 1:1 guidance sessions via voice call or chat. Per-minute billing model.

**The problem it solves:**
MBA aspirants spend months preparing without access to real insider guidance from people who recently cracked the same exams and interviews. Coaching institutes give generic advice. eSalahKaar gives aspirants a direct line to someone who has been through exactly what they are preparing for — on demand, by the minute.

**This prompt covers:**
The public-facing marketing website (NOT the mobile app). This website's purpose is to:
1. Explain what eSalahKaar is
2. Drive app downloads (Google Play + App Store)
3. Host legal/policy pages (Terms, Privacy, Refund)
4. Build trust and credibility with aspirants
5. Recruit new consultants (B-school students)

**Target audience:** MBA aspirants aged 20–30 in India preparing for CAT, XAT, GMAT, GD/PI, WAT.
**Tone:** Modern, bold, startup energy — confident but not corporate. Think Zerodha, CRED, Razorpay landing pages.

---

## 2. TECH STACK

| Layer | Technology | Why |
|---|---|---|
| Framework | **Next.js 14 (App Router)** | SSR, SEO, file-based routing, image optimization |
| Language | **TypeScript** | Type safety, better DX |
| Styling | **Tailwind CSS v3** | Utility-first, fast, responsive |
| Fonts | **Poppins** (headings) + **JetBrains Mono** (prices/numbers) | Matches mobile app design system |
| Icons | **Lucide React** | Clean, consistent, tree-shakeable |
| Animations | **Framer Motion** | Scroll reveals, stagger, hover effects |
| Linting | **ESLint + Prettier** | Consistent code style |
| Deployment | **Vercel** | Zero-config Next.js hosting |
| Analytics | **Google Analytics 4** | Traffic tracking |
| Package Manager | **pnpm** | Fast, disk-efficient |

**Do NOT install:**
- Any UI component library (Chakra, MUI, Ant Design, shadcn) — all components are custom
- Any CMS — all content is hardcoded in code files as constants
- Any database — this is a static marketing site

---

## 3. FOLDER STRUCTURE

```
esalahkaar-website/
├── public/
│   ├── images/
│   │   ├── logo.svg
│   │   ├── logo-dark.svg
│   │   ├── og-image.png                 ← 1200×630 Open Graph image
│   │   ├── favicon.ico
│   │   ├── apple-touch-icon.png
│   │   ├── hero-phone-mockup.png        ← phone mockup screenshot (optional, can be CSS-only)
│   │   ├── google-play-badge.svg
│   │   └── app-store-badge.svg
│   └── fonts/                            ← self-hosted Poppins + JetBrains Mono woff2
├── src/
│   ├── app/
│   │   ├── layout.tsx                    ← root layout: Navbar + Footer + fonts + GA
│   │   ├── page.tsx                      ← landing page (home)
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── terms/
│   │   │   └── page.tsx
│   │   ├── privacy/
│   │   │   └── page.tsx
│   │   ├── refund/
│   │   │   └── page.tsx
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   ├── faq/
│   │   │   └── page.tsx
│   │   ├── become-a-consultant/
│   │   │   └── page.tsx
│   │   ├── blog/
│   │   │   └── page.tsx                  ← placeholder "Coming soon"
│   │   ├── download/
│   │   │   └── page.tsx                  ← redirect page with store links
│   │   └── not-found.tsx                 ← custom 404
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── MobileMenu.tsx
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── SectionLabel.tsx
│   │   │   ├── SectionTitle.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Accordion.tsx
│   │   │   ├── PhoneMockup.tsx
│   │   │   ├── FloatingBadge.tsx
│   │   │   ├── StoreButtons.tsx
│   │   │   ├── ConsultantCardMini.tsx
│   │   │   ├── TestimonialCard.tsx
│   │   │   ├── StepCard.tsx
│   │   │   ├── FeatureCard.tsx
│   │   │   ├── StatItem.tsx
│   │   │   ├── PolicyLayout.tsx          ← shared layout for terms/privacy/refund
│   │   │   └── ScrollReveal.tsx          ← Framer Motion scroll reveal wrapper
│   │   └── sections/
│   │       ├── HeroSection.tsx
│   │       ├── CollegesBar.tsx
│   │       ├── HowItWorksSection.tsx
│   │       ├── FeaturesSection.tsx
│   │       ├── PricingSection.tsx
│   │       ├── TestimonialsSection.tsx
│   │       ├── CTASection.tsx
│   │       └── FAQSection.tsx
│   ├── constants/
│   │   ├── siteConfig.ts                 ← company info, URLs, social links
│   │   ├── navigation.ts                 ← nav links array
│   │   ├── features.ts                   ← features data
│   │   ├── steps.ts                      ← how-it-works steps data
│   │   ├── testimonials.ts               ← testimonials data
│   │   ├── faqs.ts                       ← FAQ data
│   │   ├── colleges.ts                   ← college names list
│   │   ├── pricingFeatures.ts            ← pricing checklist items
│   │   └── policies/
│   │       ├── terms.ts                  ← full terms HTML/markdown content
│   │       ├── privacy.ts                ← full privacy policy content
│   │       └── refund.ts                 ← full refund policy content
│   ├── lib/
│   │   └── utils.ts                      ← cn() classname merger utility
│   ├── hooks/
│   │   └── useScrollReveal.ts
│   └── styles/
│       └── globals.css                   ← Tailwind directives + custom CSS vars
├── tailwind.config.ts
├── next.config.js
├── tsconfig.json
├── package.json
├── .eslintrc.json
├── .prettierrc
└── README.md
```

**Rules:**
- Every reusable UI element lives in `components/ui/` — never inline a component
- Every data constant lives in `constants/` — never hardcode text in JSX
- Every landing page section lives in `components/sections/` — the home `page.tsx` only composes sections
- All policy content lives in `constants/policies/` — each exports a single string of HTML content

---

## 4. DESIGN SYSTEM & BRAND TOKENS

### Colors (Tailwind config extension)

```typescript
// tailwind.config.ts — extend theme.colors
colors: {
  brand: {
    DEFAULT: '#FFD700',    // Primary CTA, logo bg, highlights
    dark: '#E6C200',       // Hover/pressed state
    light: '#FFF3A3',      // Tints
    muted: '#FFF9D6',      // Subtle backgrounds
  },
  action: {
    DEFAULT: '#0068FF',    // Links, focus rings, secondary CTA
    dark: '#1D4ED8',       // Hover
    light: '#DBEAFE',      // Focus ring
  },
  dark: {
    DEFAULT: '#0A0A0F',    // Page background
    card: '#131318',       // Card backgrounds
    elevated: '#1A1A22',   // Elevated surfaces (search bars, tags)
  },
  success: '#16A34A',
  warning: '#D97706',
  danger: '#DC2626',
}
```

### Typography

```typescript
// tailwind.config.ts — extend theme.fontFamily
fontFamily: {
  heading: ['Poppins', 'sans-serif'],   // All headings, nav, buttons
  body: ['Poppins', 'sans-serif'],      // Body text (same family, lighter weight)
  mono: ['JetBrains Mono', 'monospace'], // Prices, stats, numbers, code
}
```

**Font loading:** Self-host `.woff2` files in `/public/fonts/`. Load via `next/font/local` in `layout.tsx`. Weights needed: 400, 500, 600, 700, 800, 900 for Poppins; 500, 700 for JetBrains Mono.

### Spacing & Radius
- Spacing scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80px (use Tailwind defaults)
- Border radius: `rounded-sm` (4px), `rounded-md` (8px), `rounded-lg` (12px), `rounded-xl` (16px), `rounded-2xl` (24px), `rounded-3xl` (32px), `rounded-full`

### Dark Theme
- The website is **dark theme only** — no light mode toggle
- Background: `#0A0A0F`
- Cards: `#131318` with `border: 1px solid rgba(255,255,255,0.04)`
- Text: `#FFFFFF` (headings), `#9CA3AF` (body/muted), `#4B5563` (subtle)
- Subtle grain overlay on `body::before` for texture

### Shadows
```css
--shadow-card: 0 20px 40px rgba(0,0,0,0.3);
--shadow-glow-brand: 0 8px 30px rgba(255, 215, 0, 0.25);
--shadow-glow-phone: 0 40px 80px rgba(0,0,0,0.5);
```

---

## 5. PAGE STRUCTURE & ROUTING

| Route | Page | Title (for SEO) |
|---|---|---|
| `/` | Landing page (home) | eSalahKaar — Expert MBA Guidance, On Demand |
| `/about` | About Us | About Us — eSalahKaar |
| `/terms` | Terms & Conditions | Terms & Conditions — eSalahKaar |
| `/privacy` | Privacy Policy | Privacy Policy — eSalahKaar |
| `/refund` | Refund Policy | Refund & Cancellation Policy — eSalahKaar |
| `/contact` | Contact / Support | Contact Us — eSalahKaar |
| `/faq` | Frequently Asked Questions | FAQ — eSalahKaar |
| `/become-a-consultant` | Consultant recruitment | Become a Consultant — eSalahKaar |
| `/blog` | Blog (placeholder) | Blog — eSalahKaar |
| `/download` | App download redirect | Download eSalahKaar |

**404 page:** Custom design matching site theme. Heading: "Page not found". Subtext: "The page you're looking for doesn't exist." CTA: "Back to Home".

---

## 6. LANDING PAGE — SECTION-BY-SECTION SPEC

The home page (`/`) is composed of these sections in order. Each section is a separate component file in `components/sections/`.

---

### 6.1 Navbar (`components/layout/Navbar.tsx`)

**Desktop:**
- Fixed at top, `backdrop-blur-xl`, semi-transparent dark background `rgba(10,10,15,0.8)`
- Bottom border: `1px solid rgba(255, 215, 0, 0.08)`
- Left: Logo (36×36 gold square with "eS" + "eSalahKaar" text)
- Right: Nav links — How It Works | Features | Pricing | Reviews | FAQ
- Far right: "Download App" button (gold bg, dark text, rounded-full, font-bold)
- On scroll past 100px: add subtle shadow

**Mobile (< 768px):**
- Hide nav links
- Show hamburger menu button (☰)
- Hamburger opens `MobileMenu.tsx` — full-screen overlay with links, X close button, slide-in animation
- Mobile menu includes all nav links + "Download App" CTA at bottom

**Logo component:**
```tsx
<Link href="/" className="flex items-center gap-2.5">
  <div className="w-9 h-9 bg-brand rounded-[10px] grid place-items-center text-dark font-black text-lg">eS</div>
  <span className="font-extrabold text-[22px] tracking-tight text-white">eSalahKaar</span>
</Link>
```

---

### 6.2 Hero Section (`components/sections/HeroSection.tsx`)

**Layout:** 2-column grid on desktop, stacked on mobile. Min-height: 100vh. Padding-top: 120px (for navbar).

**Left column (content):**

1. **Badge:** Pill shape, gold border, gold text, green dot pulse animation
   - Text: "MBA aspirants love us"
   
2. **Headline (h1):**
   ```
   Get into your
   dream B-school.
   Talk to someone
   who's already there.
   ```
   - "dream B-school." in gold gradient (`linear-gradient(135deg, #FFD700, #FFE566)` with `bg-clip-text text-transparent`)
   - Font: Poppins 900, `clamp(40px, 5vw, 64px)`, letter-spacing: -2px, line-height: 1.08

3. **Subheading (p):**
   ```
   1:1 voice calls and chat sessions with verified students from IIMs, XLRI, ISB & more. Real advice. Real people. From ₹20/min.
   ```
   - Color: gray-400, font-size: 18px, max-width: 480px

4. **CTA buttons (2):**
   - Primary: "Download Free" — gold bg, dark text, rounded-xl, 16px 32px padding, download icon (Lucide `Download`)
   - Secondary: "See How It Works" — dark-elevated bg, white text, border rgba(255,255,255,0.08), rounded-xl
   - Both: hover translateY(-2px) + shadow

5. **Stats row (3 items):**
   - `500+` Consultants | `15k+` Sessions Done | `4.8★` Avg Rating
   - Numbers: JetBrains Mono, 28px, font-800, white
   - Labels: 13px, gray-400

**Right column (phone mockup):**

Build a CSS-only phone mockup showing a mini version of the app's discovery screen:
- Phone frame: 300×600px, dark-card bg, rounded-[40px], 2px border rgba(255,255,255,0.08)
- Inside the phone: header ("Find Your Mentor"), search bar, 2 consultant cards
- Each consultant card shows: avatar (colored initials), name, college, online status badge, exam score tag, rate in ₹/min (JetBrains Mono), CTA button
- Card 1: "Arjun Khanna" — IIM Ahmedabad · PGP '25 — ● Online — CAT · 99.5%ile — ₹25/min — "Connect Now" (gold btn)
- Card 2: "Priya Sharma" — ISB Hyderabad · '24 — Busy — GMAT · 740 — ₹30/min — "Book Slot" (dark btn)

**Floating badges (desktop only, hidden on tablet/mobile):**
- Top-left of phone: 🎯 "IIM-A Admit" / "Best ₹500 I spent"
- Bottom-right of phone: ⭐ "4.9 rated session" / "Just now · XLRI mentor"
- Both: dark-card bg, border, rounded-lg, shadow, `float` animation (translateY oscillation 4s ease-in-out infinite)

**Background effects:**
- Top-right: radial gradient gold glow (800×800px, opacity 0.08)
- Bottom-left: radial gradient blue glow (600×600px, opacity 0.06)

**Animations (Framer Motion):**
- Each element: `fadeInUp` with staggered delays (0s, 0.1s, 0.2s, 0.3s, 0.4s)
- Phone mockup: 0.3s delay, 0.8s duration

---

### 6.3 Colleges Bar (`components/sections/CollegesBar.tsx`)

- Top and bottom border: `1px solid rgba(255,255,255,0.04)`
- Padding: 48px 0
- Label: "CONSULTANTS FROM INDIA'S TOP B-SCHOOLS" — 13px, uppercase, letter-spacing 3px, gray-600, centered
- College names in a flex row, centered, gap 48px, flex-wrap
- Names: `IIM-A · IIM-B · IIM-C · IIM-L · XLRI · ISB · FMS · MDI`
- Style: 20px, font-800, color `rgba(255,255,255,0.15)`, letter-spacing 2px
- Hover: color `rgba(255,255,255,0.35)`, transition 0.3s
- Scroll reveal animation

---

### 6.4 How It Works (`components/sections/HowItWorksSection.tsx`)

- Section label: "HOW IT WORKS" (gold, uppercase, 13px, letter-spacing 3px, font-700)
- Title: "From confused to confident in four simple steps."
- 4 cards in a grid (4 cols desktop, 2 cols tablet, 1 col mobile)

**Cards data:**

| # | Icon | Title | Description |
|---|---|---|---|
| 01 | 📱 | Download & Sign Up | Create your free account in under 30 seconds. Phone number + OTP. That's it. |
| 02 | 🔍 | Find Your Mentor | Browse by college, exam, or topic. Filter by rating, price, and availability. |
| 03 | 💰 | Add Wallet Balance | Top up via UPI, card, or netbanking. Sessions billed per minute — pay only for what you use. |
| 04 | 🎙️ | Start Your Session | Call instantly or book a slot. 15-minute sessions. Get real, actionable MBA guidance. |

**Card style:**
- Background: dark-card, border 1px rgba(255,255,255,0.04), rounded-2xl, padding 36px 28px
- Step number: JetBrains Mono, 48px, font-700, color rgba(255,215,0,0.1)
- Icon: 48×48 box, rgba(255,215,0,0.1) bg, rounded-[14px]
- Title: 18px, font-700, white
- Description: 14px, gray-400, line-height 1.6
- Hover: border-color rgba(255,215,0,0.15), translateY(-4px), shadow

---

### 6.5 Features Section (`components/sections/FeaturesSection.tsx`)

- Section label: "WHY ESALAHKAAR"
- Title: "Everything you need to crack your MBA journey."
- Grid: 3 cols desktop, 1 col mobile

**Cards data:**

| Icon | Title | Description | Span |
|---|---|---|---|
| 🎙️ | 1:1 Voice Calls & Chat | No group webinars, no generic advice. Have a private conversation with someone who's walked the exact path you're on — from CAT prep to campus life. | 2 cols (featured) |
| ✅ | Verified Students Only | Every consultant is a verified current student or recent graduate from a top 20 B-school. No fakes. No coaching centre sales pitches. | 1 col |
| ⚡ | Instant Connect | See who's online right now. Tap "Connect" and you're in a live session within seconds. | 1 col |
| 💸 | Pay Per Minute | No subscriptions. No packages. You pay only for the minutes you talk — starting at just ₹20/min. | 1 col |
| 📅 | Book or Call Instantly | Schedule a 15-minute session at a time that works for you, or call a consultant who's online right now. Your choice, your pace, your MBA journey. | 2 cols (featured) |

**Featured card style:** `col-span-2` on desktop, gradient bg `linear-gradient(135deg, rgba(255,215,0,0.06), dark-card)`, brighter border

---

### 6.6 Pricing Section (`components/sections/PricingSection.tsx`)

- Section label: "TRANSPARENT PRICING"
- Two-column box: dark-card bg, border, rounded-[32px], padding 64px
- Radial gold glow in top-right corner

**Left side:**
- Title: "No subscriptions. No hidden fees."
- Description: "Add money to your wallet and pay only for the minutes you use. Unused balance stays in your wallet forever."
- Price: `₹20` (JetBrains Mono, 48px, gold, font-700) + `/ min onwards` (18px, gray-400)
- CTA: "Start For Free" primary button

**Right side — checklist:**
- ✓ Free to download and sign up
- ✓ Per-minute billing — no wasted money
- ✓ Instant refunds to wallet
- ✓ UPI, cards, netbanking accepted
- ✓ Each consultant sets their own rate
- ✓ 15-minute fixed sessions
- ✓ 100% refund on no-show by consultant
- ✓ No subscription lock-in, ever

Check icon: 24×24 rounded-lg, green bg rgba(22,163,74,0.15), green text

---

### 6.7 Testimonials Section (`components/sections/TestimonialsSection.tsx`)

- Section label: "WHAT ASPIRANTS SAY"
- Title: "Real stories from real admits."
- 3-column grid desktop, 1 col mobile

**Testimonials data:**

```typescript
export const TESTIMONIALS = [
  {
    name: "Rahul K.",
    detail: "CAT 2025 Aspirant · Delhi",
    initials: "RK",
    color: "#FFD700",
    rating: 5,
    quote: "Spoke to an IIM-A student for 15 minutes and got more clarity than 3 months of Quora research. Totally worth it.",
  },
  {
    name: "Sneha M.",
    detail: "XLRI Admit · Pune",
    initials: "SM",
    color: "#0068FF",
    rating: 5,
    quote: "My mentor from XLRI helped me with my WAT-PI prep. Her tips were super specific — not generic YouTube advice. Got my call!",
  },
  {
    name: "Ankit V.",
    detail: "ISB '26 · Bangalore",
    initials: "AV",
    color: "#16A34A",
    rating: 5,
    quote: "I was confused between ISB and IIM-C. A 15-minute call with students from both helped me decide. Best ₹500 I ever spent.",
  },
];
```

**Card style:** dark-card, border, rounded-2xl, padding 32px. Stars: gold ★★★★★. Quote: 15px, gray-200, line-height 1.7. Author: avatar circle (colored initials) + name (14px bold) + detail (12px gray-400).

---

### 6.8 FAQ Section (`components/sections/FAQSection.tsx`)

(Also shown on `/faq` page standalone)

- Section label: "FREQUENTLY ASKED QUESTIONS"
- Title: "Got questions? We've got answers."
- Accordion component with expand/collapse

**FAQ data:**

```typescript
export const FAQS = [
  {
    q: "What is eSalahKaar?",
    a: "eSalahKaar is a mobile app that connects MBA aspirants with verified current students from top B-schools like IIMs, XLRI, ISB, FMS, and MDI. You can have 1:1 voice calls or chat sessions to get personalized guidance on exams, interviews, college selection, and more."
  },
  {
    q: "How much does it cost?",
    a: "There are no subscriptions or fixed packages. You add money to your in-app wallet and pay per minute of consultation. Rates start from ₹20/min — each consultant sets their own rate. You only pay for the time you actually use."
  },
  {
    q: "How do I start a session?",
    a: "You can either book a 15-minute scheduled session (call or chat) at a time that works for you, or use Instant Connect to call a consultant who's online right now. Just make sure you have enough wallet balance before starting."
  },
  {
    q: "Are the consultants really from top B-schools?",
    a: "Yes. Every consultant goes through a verification process before being listed on the platform. We verify their college enrollment, student ID, and academic credentials. Only current students or recent graduates from top 20 B-schools are approved."
  },
  {
    q: "What if a consultant doesn't show up?",
    a: "If a consultant doesn't join within 5 minutes of the session start time, the session is marked as a no-show and you receive a 100% refund to your in-app wallet instantly. No questions asked."
  },
  {
    q: "Can I get a refund?",
    a: "Yes. If you cancel a booking before the cancellation deadline (2 hours before the session), you receive a 100% refund to your wallet. If the consultant cancels or doesn't show up, you also receive a 100% refund. Refunds are always instant and go to your in-app wallet."
  },
  {
    q: "What payment methods are supported?",
    a: "We accept UPI, debit cards, credit cards, and netbanking through Razorpay. All payments are secure and processed in Indian Rupees (₹)."
  },
  {
    q: "Is the app available on both iOS and Android?",
    a: "Yes. eSalahKaar is available on both Google Play Store and Apple App Store. Download is free — you only pay when you book a session."
  },
  {
    q: "Can I become a consultant?",
    a: "If you're a current student or recent graduate from a top B-school in India, you can apply to become a consultant. Download the eSalahKaar Consultant app, complete the verification process, and start earning by sharing your knowledge and experience."
  },
  {
    q: "How do instant calls work?",
    a: "When a consultant has Instant Connect enabled and is online, you'll see a green 'Online' badge on their profile. Tap 'Connect Now' to start a call immediately. You need a minimum of 5 minutes' worth of wallet balance to start. Billing begins when the consultant picks up, and partial minutes are rounded up."
  },
];
```

**Accordion component (`components/ui/Accordion.tsx`):**
- Each item: question text (16px, font-600, white) + expand/collapse chevron icon
- Expanded: answer text (15px, gray-400, line-height 1.7) slides in with Framer Motion
- Border-bottom between items: rgba(255,255,255,0.04)
- Only one item open at a time

---

### 6.9 CTA Section (`components/sections/CTASection.tsx`)

- Full-width box, centered text
- Background: gradient `linear-gradient(135deg, rgba(255,215,0,0.08), rgba(0,104,255,0.05))`
- Border: `1px solid rgba(255,215,0,0.12)`, rounded-[32px]
- Padding: 80px 64px (desktop), 48px 24px (mobile)

**Content:**
- Title: "Your dream B-school is one call away."
- Subtitle: "Download eSalahKaar and talk to someone who's already cracked it."
- Store buttons: Google Play + App Store (white bg, dark text, store icons)

**Store button design:**
```
┌─────────────────────────┐
│ ▶  GET IT ON             │
│    Google Play           │
└─────────────────────────┘
```
- Both link to their respective store URLs (placeholder `#` until real URLs available)
- Hover: translateY(-2px) + gold shadow

---

### 6.10 Footer (`components/layout/Footer.tsx`)

**Grid: 4 columns** (2fr 1fr 1fr 1fr) desktop, 2 cols tablet, 1 col mobile

**Column 1 — Brand:**
- Logo (same as navbar)
- Tagline: "Expert MBA guidance, on demand. Talk to verified students from India's top B-schools."
- Social links (if any): Twitter/X, Instagram, LinkedIn — icon buttons

**Column 2 — Product:**
- How It Works → `/#how`
- Features → `/#features`
- Pricing → `/#pricing`
- Reviews → `/#reviews`
- FAQ → `/faq`

**Column 3 — Company:**
- About Us → `/about`
- Become a Consultant → `/become-a-consultant`
- Blog → `/blog`
- Careers → `#` (placeholder)

**Column 4 — Legal:**
- Terms & Conditions → `/terms`
- Privacy Policy → `/privacy`
- Refund Policy → `/refund`
- Contact Us → `/contact`
- Help Centre → `/contact`

**Footer bottom bar:**
- Left: "© 2026 Labhakarini InfoTech (P) LTD. All rights reserved."
- Right: "Made with 💛 in India"
- Top border: rgba(255,255,255,0.04)

---

## 7. POLICY PAGES — FULL CONTENT

All 3 policy pages use the shared `PolicyLayout.tsx` component:
- Back to home link at top
- Page title (h1)
- "Last updated: April 2026"
- Prose content with proper heading hierarchy (h2, h3), paragraphs, lists
- Max-width: 720px, centered

---

### 7.1 Terms & Conditions (`/terms`)

Store in `constants/policies/terms.ts` as a named export.

**FULL CONTENT:**

```
TERMS AND CONDITIONS

Last Updated: April 2026

Please read these Terms and Conditions ("Terms") carefully before using the eSalahKaar mobile application ("App") operated by Labhakarini InfoTech (P) LTD ("Company", "we", "us", "our"), a company incorporated under the laws of India.

By downloading, installing, or using the App, you agree to be bound by these Terms. If you do not agree, do not use the App.


1. DEFINITIONS

1.1 "App" means the eSalahKaar mobile application available on Google Play Store and Apple App Store, including all updates and modifications.

1.2 "User" or "Aspirant" means any individual who creates an account on the App to seek MBA guidance and consultation services.

1.3 "Consultant" means a verified current student or recent graduate of a recognized Indian B-school who provides guidance services through the App.

1.4 "Session" means a paid 1:1 consultation between a User and a Consultant, conducted via voice call or text chat through the App.

1.5 "Wallet" means the in-app digital wallet maintained by the Company for each User, used to pay for Sessions and receive refunds.

1.6 "Platform Fee" means the commission charged by the Company on each Session, currently set at 25% of the Consultant's base fee.

1.7 "GST" means Goods and Services Tax as applicable under Indian law, currently at 18% on consulting services (SAC Code: 998313).


2. ELIGIBILITY

2.1 You must be at least 18 years of age to use the App.

2.2 You must provide a valid Indian mobile phone number for account creation and verification.

2.3 By creating an account, you represent that all information provided is accurate, current, and complete.

2.4 The Company reserves the right to refuse service, terminate accounts, or cancel Sessions at its discretion.


3. ACCOUNT REGISTRATION

3.1 Accounts are created using phone number verification via One-Time Password (OTP).

3.2 You are responsible for maintaining the confidentiality of your account and for all activities that occur under your account.

3.3 You must notify us immediately of any unauthorized use of your account.

3.4 One account per phone number. Multiple accounts are not permitted.

3.5 Account deletion is available through the App's Settings. You must withdraw all wallet balance before deleting your account. Any active bookings will be cancelled and refunded before deletion proceeds.


4. SERVICES

4.1 eSalahKaar provides a marketplace platform connecting MBA aspirants with verified B-school student consultants.

4.2 The Company does not provide consulting services directly. Consultants are independent service providers, not employees or agents of the Company.

4.3 The Company does not guarantee the accuracy, quality, or outcome of any guidance provided by Consultants.

4.4 Sessions are available in two formats:
   (a) Scheduled Sessions — 15-minute fixed duration, booked in advance for a specific time slot (voice call or chat)
   (b) Instant Calls — on-demand calls with online Consultants, billed per minute

4.5 All session times are displayed in Indian Standard Time (IST).


5. PAYMENTS AND PRICING

5.1 Users pay for Sessions through the in-app Wallet. The Wallet can be topped up using UPI, debit cards, credit cards, or netbanking via our payment partner Razorpay.

5.2 Minimum wallet top-up amount: ₹50.

5.3 Each Consultant sets their own per-minute rate. The Company does not impose minimum or maximum rates.

5.4 The total amount charged to the User is calculated as:
   Total = Consultant Rate × Minutes × (1 + Platform Fee %) × (1 + GST %)
   
   Example (₹20/min, 15-minute session):
   Consulting fee: ₹300.00
   Platform fee (25%): ₹75.00
   GST (18%): ₹67.50
   Total: ₹442.50

5.5 For Scheduled Sessions, the full amount is pre-paid at the time of booking.

5.6 For Instant Calls, a minimum wallet balance equivalent to 5 minutes at the Consultant's rate (including Platform Fee and GST) is required to initiate the call. Billing begins when the Consultant picks up and partial minutes are rounded up.

5.7 Unused wallet balance remains in the Wallet indefinitely and does not expire.

5.8 All payments are processed in Indian Rupees (₹).


6. REFUND AND CANCELLATION

6.1 Full details of our refund and cancellation policy are available at our Refund Policy page.

6.2 Summary of key refund rules:
   (a) User cancels before deadline (2 hours before session): 100% refund to Wallet
   (b) Consultant cancels at any time: 100% refund to Wallet
   (c) Consultant rejects booking: 100% refund to Wallet
   (d) Consultant no-show (does not join within 5 minutes): 100% refund to Wallet
   (e) System auto-cancellation (consultant timeout): 100% refund to Wallet
   (f) User no-show: 0% refund — Consultant is paid

6.3 All refunds are credited to the in-app Wallet instantly.

6.4 Refunds are not available as bank transfers or to the original payment method. The Wallet balance can be used for future Sessions.


7. CONSULTANT VERIFICATION

7.1 All Consultants undergo a verification process before being listed on the App.

7.2 Verification includes but is not limited to: confirmation of enrollment or graduation from a recognized Indian B-school, identity verification, and review of academic credentials.

7.3 The Company makes reasonable efforts to verify Consultant credentials but does not guarantee absolute accuracy.

7.4 Consultants are independent service providers and the Company is not responsible for their advice, opinions, or conduct.


8. USER CONDUCT

8.1 You agree not to:
   (a) Use the App for any unlawful purpose
   (b) Harass, abuse, or threaten any Consultant or other User
   (c) Share personal contact information to bypass the platform
   (d) Record Sessions without the consent of both parties
   (e) Misrepresent your identity or qualifications
   (f) Attempt to manipulate ratings or reviews
   (g) Use automated tools, bots, or scripts to access the App
   (h) Reverse engineer, decompile, or disassemble any part of the App

8.2 Violation of these rules may result in immediate account suspension or termination without refund.


9. INTELLECTUAL PROPERTY

9.1 The App, its content, features, functionality, design, and trademarks are owned by the Company and are protected by copyright, trademark, and other intellectual property laws.

9.2 You may not copy, modify, distribute, sell, or lease any part of the App.

9.3 Content shared during Sessions (advice, strategies, tips) is for personal use only and may not be commercially redistributed.


10. LIMITATION OF LIABILITY

10.1 The App is provided on an "as is" and "as available" basis. We make no warranties, express or implied, regarding reliability, accuracy, or availability.

10.2 The Company shall not be liable for:
   (a) Any advice or guidance provided by Consultants
   (b) Admission outcomes, exam results, or career decisions made based on Sessions
   (c) Technical issues, call drops, or connectivity problems
   (d) Loss of data or unauthorized access to your account
   (e) Any indirect, incidental, or consequential damages

10.3 Our total liability for any claim shall not exceed the amount you paid for the specific Session giving rise to the claim.


11. DISPUTE RESOLUTION

11.1 Users can report issues through the App's support section within 24 hours of a Session.

11.2 For call drop disputes, the system prompts both parties. Unresolved disputes are escalated to admin review.

11.3 Any legal dispute arising from these Terms shall be governed by the laws of India and subject to the exclusive jurisdiction of the courts in [Registered Office City].


12. PRIVACY

12.1 Your use of the App is also governed by our Privacy Policy, available at the Privacy Policy page.


13. MODIFICATIONS

13.1 The Company reserves the right to modify these Terms at any time. Updated Terms will be posted within the App and on the website.

13.2 Continued use of the App after modification constitutes acceptance of the updated Terms.

13.3 Material changes will be notified via push notification or email.


14. TERMINATION

14.1 The Company may suspend or terminate your account at any time for violation of these Terms.

14.2 You may delete your account at any time through the App's Settings, subject to wallet balance withdrawal and active booking cancellation.

14.3 Upon termination, your right to use the App ceases immediately.


15. CONTACT

For questions about these Terms, contact us at:
Email: support@labhakariniinfotech.com
WhatsApp: +91 9005006426

Company: Labhakarini InfoTech (P) LTD
```

---

### 7.2 Privacy Policy (`/privacy`)

Store in `constants/policies/privacy.ts`.

**FULL CONTENT:**

```
PRIVACY POLICY

Last Updated: April 2026

Labhakarini InfoTech (P) LTD ("Company", "we", "us", "our") operates the eSalahKaar mobile application ("App"). This Privacy Policy explains how we collect, use, store, and protect your personal information when you use the App.

By using the App, you consent to the practices described in this policy. If you do not agree, please do not use the App.


1. INFORMATION WE COLLECT

1.1 Information You Provide:
   (a) Account Information: First name, last name, phone number, email address, date of birth, gender, and profile photo
   (b) Payment Information: Wallet transaction history, payment method details (processed securely through Razorpay — we do not store card numbers or UPI PINs)
   (c) Communication Data: Messages sent during chat sessions, support tickets, and feedback
   (d) Verification Data (Consultants): College enrollment proof, student ID, academic credentials

1.2 Information Collected Automatically:
   (a) Device Information: Device model, operating system, unique device identifiers, IP address
   (b) Usage Data: App features used, session duration, pages viewed, actions taken
   (c) Location Data: Approximate location based on IP address (we do not use GPS tracking)
   (d) Log Data: Error logs, crash reports, performance data

1.3 Information from Third Parties:
   (a) Payment verification data from Razorpay
   (b) Push notification tokens from Google FCM / Apple APNS


2. HOW WE USE YOUR INFORMATION

2.1 To provide and maintain the App services
2.2 To process payments and manage your Wallet
2.3 To verify Consultant credentials
2.4 To send transactional notifications (booking confirmations, reminders, refund notifications)
2.5 To provide customer support and respond to inquiries
2.6 To improve the App through usage analytics
2.7 To prevent fraud, abuse, and unauthorized access
2.8 To comply with legal obligations
2.9 To send promotional communications (only with your consent, and you can opt out at any time)


3. DATA SHARING

3.1 We do not sell your personal data to third parties.

3.2 We share data only with:
   (a) Consultants: Your first name and profile photo are visible to Consultants you book sessions with. Your phone number, email, and other personal details are never shared with Consultants.
   (b) Payment Processors: Razorpay receives payment information necessary to process transactions.
   (c) Cloud Infrastructure Providers: Our data is hosted on Supabase (PostgreSQL) and related cloud services with industry-standard security.
   (d) Analytics Providers: Aggregated, anonymized usage data may be shared with analytics services.
   (e) Law Enforcement: When required by law, court order, or government request.


4. DATA STORAGE AND SECURITY

4.1 Your data is stored on secure servers within India using Supabase infrastructure.

4.2 We implement industry-standard security measures including:
   (a) Encryption in transit (TLS/SSL)
   (b) Encryption at rest
   (c) Row-level security (RLS) on database tables
   (d) Secure authentication with session tokens
   (e) Regular security audits

4.3 Session recordings (voice calls) are encrypted and stored for a limited period for dispute resolution purposes only. Chat messages are stored in encrypted form.

4.4 No method of transmission or storage is 100% secure. While we strive to protect your data, we cannot guarantee absolute security.


5. DATA RETENTION

5.1 Account Data: Retained as long as your account is active. Upon account deletion, personal data is deleted or anonymized within 30 days, except as required for legal, financial, or audit purposes.

5.2 Transaction Data: Retained for a minimum of 8 years as required by Indian tax and financial regulations.

5.3 Session Data: Voice call recordings retained for 90 days after the session. Chat transcripts retained for 1 year.

5.4 Support Tickets: Retained for 2 years from resolution date.

5.5 Anonymized or aggregated data may be retained indefinitely for analytics and business improvement.


6. YOUR RIGHTS

6.1 Access: You can view your personal data through the App's Account section at any time.

6.2 Correction: You can update your name through the App. Phone number and email can be changed through a verification process.

6.3 Deletion: You can request account deletion through Settings. Date of birth and gender cannot be changed after initial setup but are deleted with the account.

6.4 Data Portability: You can request a copy of your data by contacting support.

6.5 Opt-out: You can disable promotional notifications through the App's Settings. Transactional notifications (booking confirmations, refunds) cannot be disabled as they are essential to the service.


7. CHILDREN'S PRIVACY

7.1 The App is not intended for individuals under the age of 18.

7.2 We do not knowingly collect personal data from children under 18. If we become aware that we have collected such data, we will delete it promptly.


8. COOKIES AND TRACKING

8.1 The mobile App does not use browser cookies.

8.2 The marketing website (esalahkaar.com) uses essential cookies and Google Analytics for traffic analysis. No personal data is collected on the website.


9. THIRD-PARTY LINKS

9.1 The App may contain links to third-party websites or services. We are not responsible for the privacy practices of these third parties.


10. CHANGES TO THIS POLICY

10.1 We may update this Privacy Policy periodically. Changes will be posted within the App and on the website with an updated "Last Updated" date.

10.2 Continued use of the App after changes constitutes acceptance of the updated policy.

10.3 Material changes will be notified via push notification.


11. GRIEVANCE OFFICER

In accordance with the Information Technology Act, 2000, and the rules made thereunder, the Grievance Officer for the purpose of this Privacy Policy is:

Name: [Grievance Officer Name]
Email: grievance@labhakariniinfotech.com
Address: [Registered Office Address]

Complaints will be acknowledged within 24 hours and resolved within 30 days.


12. CONTACT

For questions about this Privacy Policy, contact us at:
Email: support@labhakariniinfotech.com
WhatsApp: +91 9005006426

Company: Labhakarini InfoTech (P) LTD
```

---

### 7.3 Refund & Cancellation Policy (`/refund`)

Store in `constants/policies/refund.ts`.

**FULL CONTENT:**

```
REFUND AND CANCELLATION POLICY

Last Updated: April 2026

This policy applies to all paid Sessions booked through the eSalahKaar mobile application operated by Labhakarini InfoTech (P) LTD.


1. GENERAL PRINCIPLES

1.1 All refunds are credited to your in-app Wallet instantly.

1.2 Refunds are not available as bank transfers, cheque, or to the original payment method. Wallet balance can be used for future Sessions or withdrawn (subject to minimum withdrawal limits).

1.3 All refunds are 100% of the gross amount paid (including Platform Fee and GST). The Company takes 0% on refunded Sessions.

1.4 Refund processing is automatic — no manual request is needed for the scenarios described below.


2. SCHEDULED SESSION — CANCELLATION BY USER

2.1 You may cancel a scheduled Session at any time before the cancellation deadline.

2.2 Cancellation deadline: 2 hours before the session start time.

2.3 Cancellation before deadline: 100% refund to Wallet, instantly.

2.4 Cancellation after deadline: The booking is locked and cannot be cancelled by the User. If the User does not join the session, it is treated as a User no-show (see Section 5).

2.5 You can cancel even while the booking is in "Pending" status (before the Consultant has accepted). In this case, you receive a 100% refund instantly.


3. SCHEDULED SESSION — CANCELLATION BY CONSULTANT

3.1 A Consultant may cancel a confirmed booking at any time up to 30 minutes before the session start time.

3.2 If a Consultant cancels: 100% refund to User's Wallet, instantly.

3.3 If a Consultant rejects a booking request: 100% refund to User's Wallet, instantly.

3.4 If a Consultant does not respond to a booking request before the response deadline (30 minutes before session): the system auto-cancels the booking and issues a 100% refund to User's Wallet.


4. CONSULTANT NO-SHOW

4.1 If the Consultant does not join the session within 5 minutes of the scheduled start time, the session is marked as "Consultant No-Show".

4.2 The User receives a 100% refund to Wallet, instantly.

4.3 Consultants with repeated no-shows are flagged for account review.


5. USER NO-SHOW

5.1 If the User does not join the session by the session end time, the session is marked as "User No-Show".

5.2 No refund is issued. The Consultant is paid their share as if the session was completed.

5.3 The User has a 5-minute grace period from the session start time to join late. If the User joins late, the session runs for the remaining time only — no additional time is added.


6. INSTANT CALLS

6.1 Instant calls are billed per minute. Billing starts when the Consultant picks up.

6.2 If the Consultant does not pick up within 30 seconds, the call is automatically ended and no charge is applied.

6.3 There is no advance payment for instant calls — charges are deducted from the Wallet in real-time.

6.4 Partial minutes are rounded up to the next full minute.


7. CALL DROPS AND TECHNICAL ISSUES

7.1 Single call drop with reconnection within 3 minutes: Session continues, no refund.

7.2 Unable to reconnect within 3 minutes: Both parties are prompted to confirm session status.
   (a) Both confirm "Not completed": 100% refund
   (b) Both confirm "Completed": Consultant paid, no refund
   (c) Disagreement: Escalated to admin for manual review within 24 hours

7.3 System-detected repeated drops (3+ in one session): Flagged for technical review.


8. RESCHEDULING

8.1 Each party (User and Consultant) may reschedule once per booking.

8.2 Rescheduling is available until 2 hours before the session.

8.3 If the other party accepts the new time: Booking updated, no refund needed.

8.4 If the other party rejects or does not respond: Original time slot is kept.

8.5 If the Consultant proposes a reschedule and the User rejects, the User may choose to cancel for a 100% refund instead.


9. WALLET BALANCE AND WITHDRAWALS

9.1 Wallet balance does not expire.

9.2 Wallet balance can be withdrawn to a linked bank account or UPI, subject to:
   (a) Minimum withdrawal: ₹100
   (b) Processing time: within 5–7 business days

9.3 Wallet balance must be fully withdrawn before account deletion.


10. DISPUTES

10.1 Issues can be reported within 24 hours of a session through the App's support section.

10.2 After 24 hours, disputes can be raised through the Help Centre only.

10.3 All disputes are reviewed by the admin team and resolved within 24–48 hours.


11. EXCEPTIONS

11.1 Refunds are not provided for:
   (a) User no-show
   (b) Dissatisfaction with advice or guidance quality (Consultants are independent — the Company does not guarantee outcomes)
   (c) Sessions completed successfully regardless of User satisfaction
   (d) Cancellations requested after the cancellation deadline

11.2 In exceptional circumstances, the Company reserves the right to issue goodwill refunds at its sole discretion.


12. CONTACT

For refund-related queries, contact us at:
Email: support@labhakariniinfotech.com
WhatsApp: +91 9005006426

Company: Labhakarini InfoTech (P) LTD
```

---

## 8. ABOUT US PAGE (`/about`)

**Layout:** Full page with sections. Same dark theme as landing page. No sidebar.

**Sections:**

### Hero
- Title: "About eSalahKaar"
- Subtitle: "We're building the bridge between MBA aspirants and the students who've already made it."

### Our Story
```
eSalahKaar was born from a simple frustration: when preparing for MBA entrance exams and interviews, the best advice comes from people who've recently done it — not from coaching centres selling generic packages.

We built eSalahKaar to give every MBA aspirant in India access to real, verified students from IIMs, XLRI, ISB, FMS, and other top B-schools. One tap, and you're talking to someone who sat in the same exam hall last year.

No generic PDFs. No crowded webinars. Just a private 1:1 conversation with someone who truly understands what you're going through.
```

### How It Works (condensed 4-step)
Same data as landing page, but simpler layout.

### Our Numbers (stats)
- 500+ Verified Consultants
- 15,000+ Sessions Conducted
- 4.8 Average Rating
- 50+ B-Schools Represented

### Company Info
```
Company: Labhakarini InfoTech (P) LTD
Type: Private Limited Company (India)
```

### CTA
"Ready to talk to someone who's been there?" + Download buttons.

---

## 9. CONTACT / SUPPORT PAGE (`/contact`)

**Layout:** Centered content, max-width 640px.

**Content:**

### Title: "Get in Touch"
### Subtitle: "We're here to help. Reach us through any of these channels."

### Contact Cards (3 cards, stacked vertically, 16px gap):

**Card 1 — Email:**
- Icon: ✉️
- Title: "Email Support"
- Detail: "support@labhakariniinfotech.com"
- Subtitle: "We usually respond within 24 hours."
- Action: `mailto:support@labhakariniinfotech.com` link

**Card 2 — WhatsApp:**
- Icon: WhatsApp icon (green)
- Title: "WhatsApp Chat"
- Detail: "+91 9005006426"
- Subtitle: "Connect with our support team instantly."
- Action: `https://wa.me/919005006426` link (opens in new tab)

**Card 3 — In-App Support:**
- Icon: 📱
- Title: "In-App Support"
- Detail: "Raise a ticket directly from the app"
- Subtitle: "Go to Profile → Support → Raise a Ticket"
- No external link

### Support Hours
```
Monday – Friday: 10:00 AM – 6:00 PM (IST)
Saturday & Sunday: 11:00 AM – 4:00 PM (IST)
Business hours may be subject to change on holidays.
```

### Company Address
```
Labhakarini InfoTech (P) LTD
[Registered Office Address]
India
```

---

## 10. BECOME A CONSULTANT PAGE (`/become-a-consultant`)

**Target audience:** Current B-school students.

**Hero:**
- Title: "Earn by sharing what you know."
- Subtitle: "You've cracked the exams. You've got the admit. Now help the next batch — and get paid for every minute."

**Why Join Section (4 cards):**
| Icon | Title | Description |
|---|---|---|
| 💰 | Set Your Own Rate | You decide how much you charge per minute. No platform-imposed rates. |
| ⏰ | Flexible Schedule | Set your availability around your class schedule. Work when you want. |
| 📱 | Easy to Use | Dedicated Consultant app. Accept bookings, take calls, manage earnings — all in one place. |
| 🏦 | Instant Payouts | Get paid instantly when a session completes. Withdraw to your bank anytime (min ₹100). |

**Eligibility Section:**
```
Who can apply?
- Current students at a top 20 Indian B-school (IIM, XLRI, ISB, FMS, MDI, SPJIMR, IIFT, etc.)
- Recent graduates (within 2 years of graduation) from eligible institutions
- Must have a valid student ID or degree certificate for verification
```

**How It Works (3 steps):**
1. Download the eSalahKaar Consultant app
2. Complete verification (student ID, college, academic credentials)
3. Set your rate, set your availability, start earning

**Earnings Example:**
```
Your rate: ₹25/min
15-minute session: you earn ₹375
4 sessions/week: ₹6,000/month
Just from sharing your MBA experience.
```

**CTA:** "Download the Consultant App" — Google Play + App Store buttons

**Note:** "10% TDS is deducted at the time of withdrawal as per Section 194J of the Income Tax Act."

---

## 11. BLOG PAGE — PLACEHOLDER (`/blog`)

Simple page:
- Title: "Blog"
- Content: "Coming soon. We're working on articles, guides, and tips to help you on your MBA journey. Check back soon!"
- CTA: "Back to Home"

---

## 12. FAQ PAGE (`/faq`)

- Uses the same `FAQSection` component from the landing page
- Full page layout with all FAQ items expanded in an accordion
- Title: "Frequently Asked Questions"
- Subtitle: "Everything you need to know about eSalahKaar."
- Same FAQ data as Section 6.8 above

---

## 13. DOWNLOAD / APP LINKS PAGE (`/download`)

Purpose: A simple page that shows both app store links. Useful for QR codes, social media bio links, etc.

**Content:**
- Title: "Download eSalahKaar"
- Subtitle: "Get expert MBA guidance on your phone."
- Two sections:

**For Aspirants:**
- "Download the eSalahKaar app and connect with verified B-school students."
- Google Play button + App Store button (for User app)

**For Consultants:**
- "Are you a B-school student? Download the Consultant app and start earning."
- Google Play button + App Store button (for Consultant app)

**All store links:** Use `#` placeholder until real URLs are available. The component should accept a `href` prop so URLs can be updated in one place (`constants/siteConfig.ts`).

---

## 14. SHARED COMPONENTS

### `components/ui/Button.tsx`
```typescript
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'ghost' | 'outline';
  size: 'sm' | 'md' | 'lg';
  href?: string;          // renders as <Link> or <a>
  onClick?: () => void;   // renders as <button>
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  external?: boolean;     // if true, opens in new tab
}
```
- `primary`: gold bg, dark text, font-bold
- `secondary`: dark-elevated bg, white text, subtle border
- `ghost`: transparent, white text, hover bg change
- `outline`: transparent, gold border, gold text
- All: rounded-xl, transition, hover translateY(-2px)

### `components/ui/SectionLabel.tsx`
Gold uppercase label. Props: `children: string`.

### `components/ui/SectionTitle.tsx`
Large heading. Props: `children: React.ReactNode`.

### `components/ui/Card.tsx`
Wrapper with dark-card bg, border, rounded-2xl, padding, hover effects. Props: `children, className, hover?: boolean`.

### `components/ui/ScrollReveal.tsx`
Framer Motion wrapper. Props: `children, delay?: number, direction?: 'up' | 'left' | 'right'`.
```tsx
<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-50px" }}
  transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
>
  {children}
</motion.div>
```

### `components/ui/PolicyLayout.tsx`
Shared layout for `/terms`, `/privacy`, `/refund`. Props: `title: string, lastUpdated: string, content: string`.
- Renders content as HTML (use `dangerouslySetInnerHTML` or a markdown renderer)
- Prose styling: max-w-3xl mx-auto, headings bold white, paragraphs gray-300, lists with proper indentation
- Back link at top: "← Back to Home"
- Title: h1, 36px, font-800
- Last updated: gray-400, 14px

### `components/ui/StoreButtons.tsx`
Renders Google Play + App Store buttons side by side. Props: `playStoreUrl: string, appStoreUrl: string, className?: string`.

### `components/ui/Accordion.tsx`
FAQ accordion. Props: `items: { question: string, answer: string }[]`. Only one item open at a time. Framer Motion `AnimatePresence` for smooth expand/collapse.

### `components/ui/ConsultantCardMini.tsx`
Mini consultant card used inside the phone mockup. Props: `name, college, initials, color, status, exam, rate, ctaLabel, ctaVariant`.

### `components/ui/PhoneMockup.tsx`
The CSS phone frame with consultant cards inside. Used in hero section.

### `components/ui/FloatingBadge.tsx`
Floating badge with icon, title, subtitle, float animation. Props: `icon, title, subtitle, position: 'top-left' | 'bottom-right'`.

### `components/ui/TestimonialCard.tsx`
Testimonial card with stars, quote, author info. Props: `name, detail, initials, color, rating, quote`.

### `components/ui/StepCard.tsx`
How-it-works step card. Props: `number, icon, title, description`.

### `components/ui/FeatureCard.tsx`
Feature card with optional `featured` prop for 2-col span. Props: `icon, title, description, featured?: boolean, iconBg: string`.

### `components/ui/StatItem.tsx`
Stat display with number + label. Props: `value: string, label: string`.

### `components/ui/Badge.tsx`
Small pill badge. Props: `children, variant: 'brand' | 'success' | 'default'`.

---

## 15. SEO & META TAGS

### Root layout metadata (`app/layout.tsx`)

```typescript
export const metadata: Metadata = {
  metadataBase: new URL('https://esalahkaar.com'),
  title: {
    default: 'eSalahKaar — Expert MBA Guidance, On Demand',
    template: '%s — eSalahKaar',
  },
  description: 'Connect with verified students from IIMs, XLRI, ISB & top B-schools for 1:1 MBA guidance sessions via voice call or chat. Pay per minute. No subscriptions.',
  keywords: [
    'MBA guidance', 'CAT preparation', 'IIM admission', 'MBA mentor',
    'B-school consultation', 'CAT mentor', 'XAT preparation', 'GMAT preparation',
    'MBA interview prep', 'GD PI preparation', 'WAT preparation',
    'IIM Ahmedabad', 'IIM Bangalore', 'XLRI', 'ISB', 'FMS',
    'MBA aspirant', 'MBA counselling', 'MBA consultation app',
    'eSalahKaar', 'e-SalahKaar',
  ],
  authors: [{ name: 'Labhakarini InfoTech (P) LTD' }],
  openGraph: {
    title: 'eSalahKaar — Expert MBA Guidance, On Demand',
    description: '1:1 voice calls and chat with verified B-school students. From ₹20/min.',
    url: 'https://esalahkaar.com',
    siteName: 'eSalahKaar',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630 }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'eSalahKaar — Expert MBA Guidance, On Demand',
    description: '1:1 voice calls and chat with verified B-school students. From ₹20/min.',
    images: ['/images/og-image.png'],
  },
  robots: { index: true, follow: true },
};
```

### Per-page metadata
Each page exports its own `metadata` object with page-specific title and description.

### Structured Data (JSON-LD)
Add to home page:
```json
{
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  "name": "eSalahKaar",
  "operatingSystem": "Android, iOS",
  "applicationCategory": "EducationalApplication",
  "description": "Connect with verified B-school students for 1:1 MBA guidance via voice call or chat.",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "INR",
    "description": "Free to download. Pay per minute for consultations."
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "1500"
  },
  "author": {
    "@type": "Organization",
    "name": "Labhakarini InfoTech (P) LTD"
  }
}
```

### sitemap.xml
Generate automatically using `next-sitemap` package. All public pages included.

### robots.txt
```
User-agent: *
Allow: /
Sitemap: https://esalahkaar.com/sitemap.xml
```

---

## 16. PERFORMANCE & ACCESSIBILITY

### Performance
- All images: use `next/image` with `priority` on hero images, lazy loading elsewhere
- Fonts: self-hosted woff2, `font-display: swap`, preload critical weights
- No external CSS libraries — Tailwind only
- Code splitting: Next.js automatic per-page splitting
- No client-side JS on policy pages (static rendering)
- Target: Lighthouse score 90+ on all pages

### Accessibility
- All images: meaningful `alt` text
- All interactive elements: keyboard accessible
- All buttons: `aria-label` where text is not sufficient
- Focus rings: visible on all interactive elements (action blue)
- Color contrast: WCAG AA compliant (test all text/background combos)
- Semantic HTML: proper heading hierarchy (h1 > h2 > h3), `nav`, `main`, `footer`, `section`
- Mobile menu: trap focus when open, close on Escape key
- Accordion: `aria-expanded`, `aria-controls`, keyboard Enter/Space toggle
- Skip to content link (hidden, visible on focus)
- `lang="en"` on html tag

---

## 17. RESPONSIVE BREAKPOINTS

Use Tailwind defaults:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

**Key breakpoints:**
| Element | Desktop (lg+) | Tablet (md) | Mobile (< md) |
|---|---|---|---|
| Hero | 2-col grid | 1 col, centered | 1 col, centered |
| Nav links | visible | visible | hidden (hamburger) |
| Floating badges | visible | hidden | hidden |
| Steps grid | 4 cols | 2 cols | 1 col |
| Features grid | 3 cols (featured = span 2) | 1 col (all span 1) | 1 col |
| Pricing box | 2 cols | 1 col | 1 col |
| Testimonials | 3 cols | 1 col | 1 col |
| Footer | 4 cols | 2 cols | 1 col |
| Phone mockup | visible | visible (smaller) | visible (smaller) |

---

## 18. ANIMATION & MOTION

Use **Framer Motion** for all animations. Keep them subtle and purposeful.

### Scroll reveals
- Default: `fadeInUp` (opacity 0→1, y 30→0)
- Duration: 0.6s
- Easing: `[0.22, 1, 0.36, 1]` (custom cubic bezier)
- Trigger: `whileInView`, `viewport={{ once: true }}`
- Stagger children: 0.1s delay between items in grids

### Hover effects
- Cards: `translateY(-4px)` + border color change
- Buttons: `translateY(-2px)` + shadow
- Nav links: color change
- Duration: 0.2–0.3s

### Special animations
- Hero badge green dot: CSS `pulse` animation (opacity 1→0.4→1, 2s infinite)
- Floating badges: CSS `float` animation (translateY 0→-10px→0, 4s ease-in-out infinite)
- Mobile menu: Framer Motion slide in from right
- Accordion: Framer Motion `AnimatePresence` for expand/collapse

### NO animations on:
- Policy pages (static content)
- Contact page
- 404 page
- Reduced motion: respect `prefers-reduced-motion` media query — disable all animations

---

## 19. DEPLOYMENT

### Vercel
- Framework: Next.js (auto-detected)
- Build command: `pnpm build`
- Output: `.next/`
- Node version: 20.x
- Environment variables: none needed (static site, no backend)
- Domain: `esalahkaar.com` (configure in Vercel dashboard)

### Pre-deployment checklist
- [ ] All links work (no broken links)
- [ ] All store links point to correct URLs (or `#` placeholder)
- [ ] Meta tags render correctly (test with https://metatags.io)
- [ ] OG image displays correctly on social share
- [ ] Mobile menu works on all screen sizes
- [ ] Policy pages render complete content
- [ ] Favicon and apple-touch-icon are present
- [ ] `robots.txt` and `sitemap.xml` generate correctly
- [ ] Google Analytics tracking code is installed
- [ ] Lighthouse score 90+ on desktop and mobile
- [ ] No console errors or warnings
- [ ] All TypeScript types pass (`tsc --noEmit`)
- [ ] ESLint passes with 0 errors

---

## 20. DONE-WHEN CHECKLIST

### Pages
- [ ] Home page renders all 8 sections correctly
- [ ] About page renders complete content
- [ ] Terms page renders full Terms & Conditions
- [ ] Privacy page renders full Privacy Policy
- [ ] Refund page renders full Refund & Cancellation Policy
- [ ] Contact page renders 3 contact cards + support hours
- [ ] FAQ page renders all 10 FAQ items in accordion
- [ ] Become a Consultant page renders all sections
- [ ] Blog page shows "Coming Soon" placeholder
- [ ] Download page shows store links for both apps
- [ ] 404 page renders custom design

### Components
- [ ] Navbar fixed, backdrop-blur, responsive (hamburger on mobile)
- [ ] Mobile menu opens/closes with animation, all links work
- [ ] Footer 4-column layout, all links work
- [ ] All section components are separate files in `components/sections/`
- [ ] All UI components are separate files in `components/ui/`
- [ ] All data constants are separate files in `constants/`
- [ ] `PolicyLayout` shared by all 3 policy pages
- [ ] `StoreButtons` reused across all pages with store links
- [ ] `ScrollReveal` wraps all animatable sections

### Design
- [ ] Dark theme only, no light mode
- [ ] Brand gold (#FFD700) used for CTAs, highlights, accents
- [ ] Poppins font loaded and used for all text
- [ ] JetBrains Mono used for prices, stats, numbers
- [ ] Grain overlay on body
- [ ] All hover effects working (cards, buttons, links)
- [ ] Phone mockup renders correctly in hero

### Responsive
- [ ] Desktop (1280px+): all layouts correct
- [ ] Tablet (768px–1024px): all layouts collapse correctly
- [ ] Mobile (< 768px): all layouts stack, hamburger menu works

### Performance
- [ ] Lighthouse Performance: 90+
- [ ] Lighthouse Accessibility: 90+
- [ ] Lighthouse SEO: 90+
- [ ] No layout shift (CLS < 0.1)
- [ ] First contentful paint < 1.5s

### Code Quality
- [ ] `tsc --noEmit` → 0 errors
- [ ] ESLint → 0 errors
- [ ] No `any` types
- [ ] No inline styles (all Tailwind)
- [ ] No hardcoded strings in JSX (all in constants)
- [ ] No component duplication
- [ ] All files under 300 lines (split if longer)

---

## CONSTANTS FILE — `constants/siteConfig.ts`

```typescript
export const SITE_CONFIG = {
  name: 'eSalahKaar',
  tagline: 'Expert MBA Guidance, On Demand',
  description: 'Connect with verified students from IIMs, XLRI, ISB & top B-schools for 1:1 MBA guidance sessions via voice call or chat.',
  url: 'https://esalahkaar.com',
  company: {
    name: 'Labhakarini InfoTech (P) LTD',
    type: 'Private Limited Company',
    country: 'India',
    email: 'support@labhakariniinfotech.com',
    whatsapp: '+919005006426',
    whatsappLink: 'https://wa.me/919005006426',
  },
  appLinks: {
    userApp: {
      playStore: '#',   // Replace with real URL
      appStore: '#',    // Replace with real URL
    },
    consultantApp: {
      playStore: '#',   // Replace with real URL
      appStore: '#',    // Replace with real URL
    },
  },
  social: {
    twitter: '#',
    instagram: '#',
    linkedin: '#',
  },
} as const;
```

---

**END OF PROMPT — This file contains everything needed to build the complete eSalahKaar landing website. Read it fully before starting. Build section by section. Test on real devices. Ship it.**
