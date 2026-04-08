import type { Metadata } from 'next';
import { PolicyLayout } from '@/components/ui/PolicyLayout';
import { TERMS_CONTENT } from '@/constants/policies/terms';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms and Conditions for using the eSalahKaar mobile application.',
};

export default function TermsPage() {
  return <PolicyLayout title="Terms & Conditions" lastUpdated="April 2026" content={TERMS_CONTENT} />;
}
