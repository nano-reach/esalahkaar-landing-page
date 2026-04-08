import { Check } from 'lucide-react';
import { PRICING_FEATURES } from '@/constants/pricingFeatures';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { Button } from '@/components/ui/Button';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export function PricingSection() {
  return (
    <section id="pricing" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <ScrollReveal>
            <SectionLabel>TRANSPARENT PRICING</SectionLabel>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.1}>
          <div className="relative max-w-5xl mx-auto bg-dark-card border border-white/[0.04] rounded-[32px] p-8 md:p-16 overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand/[0.08] rounded-full blur-[100px] pointer-events-none" />

            <div className="relative grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-black text-white">
                  No subscriptions. No hidden fees.
                </h2>
                <p className="text-gray-400 leading-relaxed">
                  Add money to your wallet and pay only for the minutes you use. Unused balance
                  stays in your wallet forever.
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-5xl font-bold text-brand">₹20</span>
                  <span className="text-lg text-gray-400">/ min onwards</span>
                </div>
                <Button size="lg">Start For Free</Button>
              </div>

              <div className="space-y-4">
                {PRICING_FEATURES.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-lg bg-success/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-4 h-4 text-success" />
                    </div>
                    <span className="text-sm text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
