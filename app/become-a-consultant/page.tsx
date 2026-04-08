import type { Metadata } from 'next';
import { DollarSign, Clock, Smartphone, Banknote } from 'lucide-react';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Card } from '@/components/ui/Card';
import { StoreButtons } from '@/components/ui/StoreButtons';
import { SITE_CONFIG } from '@/constants/siteConfig';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export const metadata: Metadata = {
  title: 'Become a Consultant',
  description: 'Earn by sharing your MBA journey. Join eSalahKaar as a consultant.',
};

const WHY_JOIN = [
  {
    icon: DollarSign,
    title: 'Set Your Own Rate',
    description: 'You decide how much you charge per minute. No platform-imposed rates.',
  },
  {
    icon: Clock,
    title: 'Flexible Schedule',
    description: 'Set your availability around your class schedule. Work when you want.',
  },
  {
    icon: Smartphone,
    title: 'Easy to Use',
    description:
      'Dedicated Consultant app. Accept bookings, take calls, manage earnings — all in one place.',
  },
  {
    icon: Banknote,
    title: 'Instant Payouts',
    description:
      'Get paid instantly when a session completes. Withdraw to your bank anytime (min ₹100).',
  },
];

export default function BecomeConsultantPage() {
  return (
    <div className="min-h-screen py-32">
      <div className="max-w-5xl mx-auto px-6 space-y-20">
        <ScrollReveal>
          <div className="text-center space-y-6">
            <SectionTitle as="h1">Earn by sharing what you know.</SectionTitle>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              You&apos;ve cracked the exams. You&apos;ve got the admit. Now help the next batch — and get
              paid for every minute.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div>
            <h2 className="text-2xl font-bold text-white mb-8 text-center">Why Join?</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {WHY_JOIN.map((item, index) => (
                <Card key={item.title}>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-lg bg-brand/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-brand" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                      <p className="text-sm text-gray-400">{item.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="bg-dark-card border border-white/[0.04] rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Who can apply?</h2>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-3">
                <span className="text-brand mt-1">•</span>
                <span>
                  Current students at a top 20 Indian B-school (IIM, XLRI, ISB, FMS, MDI, SPJIMR,
                  IIFT, etc.)
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-brand mt-1">•</span>
                <span>
                  Recent graduates (within 2 years of graduation) from eligible institutions
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-brand mt-1">•</span>
                <span>Must have a valid student ID or degree certificate for verification</span>
              </li>
            </ul>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <div>
            <h2 className="text-2xl font-bold text-white mb-8 text-center">How It Works</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-brand/10 text-brand font-mono text-xl font-bold flex items-center justify-center mx-auto mb-4">
                    1
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    Download the Consultant App
                  </h3>
                  <p className="text-sm text-gray-400">Available on Play Store and App Store</p>
                </div>
              </Card>
              <Card>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-brand/10 text-brand font-mono text-xl font-bold flex items-center justify-center mx-auto mb-4">
                    2
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">Complete Verification</h3>
                  <p className="text-sm text-gray-400">
                    Submit student ID, college, academic credentials
                  </p>
                </div>
              </Card>
              <Card>
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-brand/10 text-brand font-mono text-xl font-bold flex items-center justify-center mx-auto mb-4">
                    3
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">Start Earning</h3>
                  <p className="text-sm text-gray-400">
                    Set your rate, set availability, accept bookings
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.4}>
          <div className="bg-gradient-to-br from-brand/[0.08] to-action/[0.05] border border-brand/12 rounded-2xl p-8">
            <h3 className="text-xl font-bold text-white mb-4 text-center">Earnings Example</h3>
            <div className="space-y-2 text-center">
              <p className="text-gray-300">
                <strong>Your rate:</strong> ₹25/min
              </p>
              <p className="text-gray-300">
                <strong>15-minute session:</strong> you earn ₹375
              </p>
              <p className="text-gray-300">
                <strong>4 sessions/week:</strong> ₹6,000/month
              </p>
              <p className="text-sm text-gray-400 mt-4">
                Just from sharing your MBA experience.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.5}>
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold text-white">Download the Consultant App</h2>
            <StoreButtons
              playStoreUrl={SITE_CONFIG.appLinks.consultantApp.playStore}
              appStoreUrl={SITE_CONFIG.appLinks.consultantApp.appStore}
              className="justify-center"
            />
            <p className="text-sm text-gray-400 pt-4">
              <strong>Note:</strong> 10% TDS is deducted at the time of withdrawal as per Section
              194J of the Income Tax Act.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
