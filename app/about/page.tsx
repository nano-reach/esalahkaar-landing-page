import type { Metadata } from 'next';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { StatItem } from '@/components/ui/StatItem';
import { StoreButtons } from '@/components/ui/StoreButtons';
import { SITE_CONFIG } from '@/constants/siteConfig';
import { STEPS } from '@/constants/steps';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about eSalahKaar and our mission to connect MBA aspirants with verified B-school students.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen py-32">
      <div className="max-w-4xl mx-auto px-6 space-y-20">
        <ScrollReveal>
          <div className="text-center space-y-6">
            <SectionTitle as="h1">About eSalahKaar</SectionTitle>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              We&apos;re building the bridge between MBA aspirants and the students who&apos;ve already made it.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="prose prose-invert prose-lg max-w-none">
            <h2 className="text-2xl font-bold text-white mb-4">Our Story</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              eSalahKaar was born from a simple frustration: when preparing for MBA entrance exams and interviews, the best advice comes from people who&apos;ve recently done it — not from coaching centres selling generic packages.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              We built eSalahKaar to give every MBA aspirant in India access to real, verified students from IIMs, XLRI, ISB, FMS, and other top B-schools. One tap, and you&apos;re talking to someone who sat in the same exam hall last year.
            </p>
            <p className="text-gray-300 leading-relaxed">
              No generic PDFs. No crowded webinars. Just a private 1:1 conversation with someone who truly understands what you&apos;re going through.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div>
            <h2 className="text-2xl font-bold text-white mb-8 text-center">How It Works</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {STEPS.map((step) => (
                <div key={step.number} className="flex gap-4">
                  <div className="text-3xl flex-shrink-0">{step.icon}</div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-sm text-gray-400">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <div className="bg-dark-card border border-white/[0.04] rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-8 text-center">Our Numbers</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <StatItem value="500+" label="Verified Consultants" />
              </div>
              <div className="text-center">
                <StatItem value="15,000+" label="Sessions Conducted" />
              </div>
              <div className="text-center">
                <StatItem value="4.8" label="Average Rating" />
              </div>
              <div className="text-center">
                <StatItem value="50+" label="B-Schools Represented" />
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.4}>
          <div className="text-center space-y-4">
            <h3 className="text-xl font-bold text-white">Company Information</h3>
            <p className="text-gray-400">
              <strong>Company:</strong> {SITE_CONFIG.company.name}
              <br />
              <strong>Type:</strong> {SITE_CONFIG.company.type}
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.5}>
          <div className="text-center space-y-6 pt-8 border-t border-white/[0.04]">
            <h2 className="text-3xl font-bold text-white">
              Ready to talk to someone who&apos;s been there?
            </h2>
            <StoreButtons
              playStoreUrl={SITE_CONFIG.appLinks.userApp.playStore}
              appStoreUrl={SITE_CONFIG.appLinks.userApp.appStore}
              className="justify-center"
            />
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
