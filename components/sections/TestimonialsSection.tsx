import { TESTIMONIALS } from '@/constants/testimonials';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { TestimonialCard } from '@/components/ui/TestimonialCard';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export function TestimonialsSection() {
  return (
    <section id="reviews" className="py-24 bg-dark-card/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <ScrollReveal>
            <SectionLabel>WHAT ASPIRANTS SAY</SectionLabel>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <SectionTitle>Real stories from real admits.</SectionTitle>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((testimonial, index) => (
            <ScrollReveal key={testimonial.name} delay={index * 0.1}>
              <TestimonialCard {...testimonial} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
