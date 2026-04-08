import { FEATURES } from '@/constants/features';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { FeatureCard } from '@/components/ui/FeatureCard';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 bg-dark-card/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <ScrollReveal>
            <SectionLabel>WHY ESALAHKAAR</SectionLabel>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <SectionTitle>Everything you need to crack your MBA journey.</SectionTitle>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURES.map((feature, index) => (
            <ScrollReveal
              key={feature.title}
              delay={index * 0.1}
              className={feature.featured ? 'md:col-span-2' : ''}
            >
              <FeatureCard {...feature} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
