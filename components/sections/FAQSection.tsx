import { FAQS } from '@/constants/faqs';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Accordion } from '@/components/ui/Accordion';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export function FAQSection() {
  return (
    <section id="faq" className="py-24">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <ScrollReveal>
            <SectionLabel>FREQUENTLY ASKED QUESTIONS</SectionLabel>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <SectionTitle>Got questions? We&apos;ve got answers.</SectionTitle>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.2}>
          <Accordion items={FAQS} />
        </ScrollReveal>
      </div>
    </section>
  );
}
