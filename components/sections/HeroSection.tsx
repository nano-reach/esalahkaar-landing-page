'use client';

import { Download, PlayCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { StatItem } from '@/components/ui/StatItem';
import { PhoneMockup } from '@/components/ui/PhoneMockup';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen pt-32 pb-20 overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand/[0.08] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-action/[0.06] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <ScrollReveal delay={0}>
              <Badge variant="brand">
                <span className="w-2 h-2 rounded-full bg-success animate-pulse-dot" />
                MBA aspirants love us
              </Badge>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h1 className="font-heading font-black text-[clamp(40px,5vw,64px)] leading-[1.08] tracking-[-0.02em]">
                Get into your{' '}
                <span className="bg-gradient-to-r from-brand to-brand-light bg-clip-text text-transparent">
                  dream B-school.
                </span>{' '}
                Talk to someone who&apos;s already there.
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-lg text-gray-400 max-w-[480px] leading-relaxed">
                1:1 voice calls and chat sessions with verified students from IIMs, XLRI, ISB &
                more. Real advice. Real people. From ₹20/min.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="flex flex-wrap gap-4">
                <Button icon={<Download className="w-5 h-5" />} size="lg">
                  Download Free
                </Button>
                <Button
                  variant="secondary"
                  icon={<PlayCircle className="w-5 h-5" />}
                  href="/#how"
                  size="lg"
                >
                  See How It Works
                </Button>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <div className="flex flex-wrap gap-8 pt-4">
                <StatItem value="500+" label="Consultants" />
                <StatItem value="15k+" label="Sessions Done" />
                <StatItem value="4.8★" label="Avg Rating" />
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.3} className="flex justify-center lg:justify-end">
            <PhoneMockup />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
