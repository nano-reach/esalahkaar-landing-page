export const NAV_LINKS = [
  { label: 'How It Works', href: '/#how' },
  { label: 'Features', href: '/#features' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'Reviews', href: '/#reviews' },
  { label: 'FAQ', href: '/faq' },
] as const;

export const FOOTER_LINKS = {
  product: [
    { label: 'How It Works', href: '/#how' },
    { label: 'Features', href: '/#features' },
    { label: 'Pricing', href: '/#pricing' },
    { label: 'Reviews', href: '/#reviews' },
    { label: 'FAQ', href: '/faq' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Become a Consultant', href: '/become-a-consultant' },
    { label: 'Blog', href: '/blog' },
    { label: 'Careers', href: '#' },
  ],
  legal: [
    { label: 'Terms & Conditions', href: '/terms' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Refund Policy', href: '/refund' },
    { label: 'Contact Us', href: '/contact' },
    { label: 'Help Centre', href: '/contact' },
  ],
} as const;
