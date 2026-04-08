import type { Metadata } from 'next';
import { PolicyLayout } from '@/components/ui/PolicyLayout';
import { PRIVACY_CONTENT } from '@/constants/policies/privacy';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for the eSalahKaar mobile application.',
};

export default function PrivacyPage() {
  return <PolicyLayout title="Privacy Policy" lastUpdated="April 2026" content={PRIVACY_CONTENT} />;
}
