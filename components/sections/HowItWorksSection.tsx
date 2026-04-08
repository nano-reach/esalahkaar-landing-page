import { STEPS } from '@/constants/steps';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { StepCard } from '@/components/ui/StepCard';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export function HowItWorksSection() {
  return (
    <section id="how" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <ScrollReveal>
            <SectionLabel>HOW IT WORKS</SectionLabel>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <SectionTitle>From confused to confident in four simple steps.</SectionTitle>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((step, index) => (
            <ScrollReveal key={step.number} delay={index * 0.1}>
              <StepCard {...step} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
