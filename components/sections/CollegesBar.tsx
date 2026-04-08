import { COLLEGES } from '@/constants/colleges';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export function CollegesBar() {
  return (
    <section className="border-y border-white/[0.04] py-12">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <p className="text-[13px] uppercase tracking-[3px] text-gray-600 text-center mb-8 font-bold">
            CONSULTANTS FROM INDIA&apos;S TOP B-SCHOOLS
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {COLLEGES.map((college) => (
              <span
                key={college}
                className="text-xl font-extrabold text-white/15 hover:text-white/35 transition-colors tracking-[2px]"
              >
                {college}
              </span>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
