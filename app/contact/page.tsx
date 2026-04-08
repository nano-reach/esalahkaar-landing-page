import type { Metadata } from 'next';
import { Mail, MessageCircle, Smartphone } from 'lucide-react';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Card } from '@/components/ui/Card';
import { SITE_CONFIG } from '@/constants/siteConfig';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with the eSalahKaar team.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen py-32">
      <div className="max-w-3xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <SectionTitle as="h1">Get in Touch</SectionTitle>
            <p className="text-lg text-gray-400 mt-4">
              We&apos;re here to help. Reach us through any of these channels.
            </p>
          </div>
        </ScrollReveal>

        <div className="space-y-4">
          <ScrollReveal delay={0.1}>
            <Card hover={false}>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-brand/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-brand" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white mb-1">Email Support</h3>
                  <a
                    href={`mailto:${SITE_CONFIG.company.email}`}
                    className="text-brand hover:text-brand-dark transition-colors"
                  >
                    {SITE_CONFIG.company.email}
                  </a>
                  <p className="text-sm text-gray-400 mt-2">We usually respond within 24 hours.</p>
                </div>
              </div>
            </Card>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <Card hover={false}>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-6 h-6 text-success" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white mb-1">WhatsApp Chat</h3>
                  <a
                    href={SITE_CONFIG.company.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand hover:text-brand-dark transition-colors"
                  >
                    {SITE_CONFIG.company.whatsapp}
                  </a>
                  <p className="text-sm text-gray-400 mt-2">
                    Connect with our support team instantly.
                  </p>
                </div>
              </div>
            </Card>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <Card hover={false}>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-action/10 flex items-center justify-center flex-shrink-0">
                  <Smartphone className="w-6 h-6 text-action" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white mb-1">In-App Support</h3>
                  <p className="text-gray-300">Raise a ticket directly from the app</p>
                  <p className="text-sm text-gray-400 mt-2">
                    Go to Profile → Support → Raise a Ticket
                  </p>
                </div>
              </div>
            </Card>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.4}>
          <div className="mt-16 bg-dark-card border border-white/[0.04] rounded-2xl p-8">
            <h3 className="text-xl font-bold text-white mb-4">Support Hours</h3>
            <div className="space-y-2 text-gray-300">
              <p>
                <strong>Monday – Friday:</strong> 10:00 AM – 6:00 PM (IST)
              </p>
              <p>
                <strong>Saturday & Sunday:</strong> 11:00 AM – 4:00 PM (IST)
              </p>
              <p className="text-sm text-gray-400 mt-4">
                Business hours may be subject to change on holidays.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.5}>
          <div className="mt-8 text-center text-sm text-gray-400">
            <p className="font-bold text-white mb-2">Company Address</p>
            <p>
              {SITE_CONFIG.company.name}
              <br />
              [Registered Office Address]
              <br />
              {SITE_CONFIG.company.country}
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
