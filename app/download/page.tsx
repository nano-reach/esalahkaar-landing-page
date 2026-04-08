import type { Metadata } from 'next';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { StoreButtons } from '@/components/ui/StoreButtons';
import { SITE_CONFIG } from '@/constants/siteConfig';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export const metadata: Metadata = {
  title: 'Download eSalahKaar',
  description: 'Download the eSalahKaar app for MBA aspirants and consultants.',
};

export default function DownloadPage() {
  return (
    <div className="min-h-screen py-32">
      <div className="max-w-4xl mx-auto px-6 space-y-16">
        <ScrollReveal>
          <div className="text-center space-y-6">
            <SectionTitle as="h1">Download eSalahKaar</SectionTitle>
            <p className="text-xl text-gray-400">Get expert MBA guidance on your phone.</p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="bg-dark-card border border-white/[0.04] rounded-2xl p-8 md:p-12">
            <h2 className="text-2xl font-bold text-white mb-4">For Aspirants</h2>
            <p className="text-gray-400 mb-6">
              Download the eSalahKaar app and connect with verified B-school students.
            </p>
            <StoreButtons
              playStoreUrl={SITE_CONFIG.appLinks.userApp.playStore}
              appStoreUrl={SITE_CONFIG.appLinks.userApp.appStore}
            />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="bg-dark-card border border-white/[0.04] rounded-2xl p-8 md:p-12">
            <h2 className="text-2xl font-bold text-white mb-4">For Consultants</h2>
            <p className="text-gray-400 mb-6">
              Are you a B-school student? Download the Consultant app and start earning.
            </p>
            <StoreButtons
              playStoreUrl={SITE_CONFIG.appLinks.consultantApp.playStore}
              appStoreUrl={SITE_CONFIG.appLinks.consultantApp.appStore}
            />
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
