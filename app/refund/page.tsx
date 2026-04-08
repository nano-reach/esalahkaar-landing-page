import type { Metadata } from 'next';
import { PolicyLayout } from '@/components/ui/PolicyLayout';
import { REFUND_CONTENT } from '@/constants/policies/refund';

export const metadata: Metadata = {
  title: 'Refund & Cancellation Policy',
  description: 'Refund and Cancellation Policy for the eSalahKaar mobile application.',
};

export default function RefundPage() {
  return (
    <PolicyLayout
      title="Refund & Cancellation Policy"
      lastUpdated="April 2026"
      content={REFUND_CONTENT}
    />
  );
}
