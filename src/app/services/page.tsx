import type { Metadata } from 'next';
import { services, cta, site } from '@/lib/content';
import { Services } from '@/components/sections/Services';
import { Process } from '@/components/sections/Process';
import { CTA } from '@/components/sections/CTA';

export const metadata: Metadata = {
  title: 'Services',
  description: site.description,
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-ivory pt-32 pb-12 lg:pt-40 lg:pb-16">
        <div className="container-editorial">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-7">
              <span className="block w-[60px] h-px bg-gold-500" />
              <span className="eyebrow">{services.eyebrow}</span>
            </div>
            <h1
              className="font-display font-medium text-navy-900 leading-[1.05] tracking-[-0.04em] text-balance"
              style={{ fontSize: 'clamp(40px, 5.5vw, 76px)' }}
            >
              {services.headline.pre}{' '}
              <em className="italic font-medium text-gold-700 not-italic">
                {services.headline.italic}
              </em>{' '}
              {services.headline.post}
            </h1>
            <p className="mt-7 text-[17px] leading-[1.75] text-slate-soft max-w-2xl text-pretty">
              {services.intro}
            </p>
          </div>
        </div>
      </section>

      <Services />
      <Process />
      <CTA />
    </>
  );
}
