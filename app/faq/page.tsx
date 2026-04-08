import type { Metadata } from 'next';
import { FAQSection } from '@/components/sections/FAQSection';

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Frequently asked questions about eSalahKaar.',
};

export default function FAQPage() {
  return (
    <div className="min-h-screen py-32">
      <FAQSection />
    </div>
  );
}
