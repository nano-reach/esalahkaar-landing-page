import { StoreButtons } from '@/components/ui/StoreButtons';
import { SITE_CONFIG } from '@/constants/siteConfig';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export function CTASection() {
  return (
    <section className="py-24">
      <div className="max-w-5xl mx-auto px-6">
        <ScrollReveal>
          <div className="relative bg-gradient-to-br from-brand/[0.08] to-action/[0.05] border border-brand/12 rounded-[32px] p-12 md:p-20 text-center overflow-hidden">
            <div className="relative z-10 space-y-6">
              <h2 className="text-3xl md:text-5xl font-black text-white max-w-2xl mx-auto">
                Your dream B-school is one call away.
              </h2>
              <p className="text-lg text-gray-300 max-w-xl mx-auto">
                Download eSalahKaar and talk to someone who&apos;s already cracked it.
              </p>
              <StoreButtons
                playStoreUrl={SITE_CONFIG.appLinks.userApp.playStore}
                appStoreUrl={SITE_CONFIG.appLinks.userApp.appStore}
                className="justify-center pt-4"
              />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
