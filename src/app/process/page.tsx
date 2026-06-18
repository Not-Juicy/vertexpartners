import type { Metadata } from 'next';
import { process as processData, cta, site } from '@/lib/content';
import { Process } from '@/components/sections/Process';
import { CTA } from '@/components/sections/CTA';
import { Testimonials } from '@/components/sections/Testimonials';

export const metadata: Metadata = {
  title: 'Process',
  description:
    'Our four-phase methodology: Discover, Source, Assess, Place & Support. A discipline calibrated to the question in front of us.',
};

export default function ProcessPage() {
  return (
    <>
      <section className="bg-ivory pt-32 pb-12 lg:pt-40 lg:pb-16">
        <div className="container-editorial">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-7">
              <span className="block w-[60px] h-px bg-gold-500" />
              <span className="eyebrow">{processData.eyebrow}</span>
            </div>
            <h1
              className="font-display font-medium text-navy-900 leading-[1.05] tracking-[-0.04em] text-balance"
              style={{ fontSize: 'clamp(40px, 5.5vw, 76px)' }}
            >
              {processData.headline.pre}{' '}
              <em className="italic font-medium text-gold-700 not-italic">
                {processData.headline.italic}
              </em>{' '}
              {processData.headline.post}
            </h1>
            <p className="mt-7 text-[17px] leading-[1.75] text-slate-soft max-w-2xl text-pretty">
              {processData.intro}
            </p>
          </div>
        </div>
      </section>

      <Process />
      <Testimonials />
      <CTA />
    </>
  );
}
