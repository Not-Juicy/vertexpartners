import type { Metadata } from 'next';
import { caseStudies, cta, site } from '@/lib/content';
import { CTA } from '@/components/sections/CTA';
import { Reveal, staggerContainer, staggerItem } from '@/components/motion/Reveal';
import { EditorialRule } from '@/components/ui/EditorialRule';

export const metadata: Metadata = {
  title: 'Case Studies',
  description: 'Selected work — cases that speak for themselves.',
};

export default function CaseStudiesPage() {
  return (
    <>
      <section className="bg-ivory pt-32 pb-12 lg:pt-40 lg:pb-16">
        <div className="container-editorial">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-7">
              <span className="block w-[60px] h-px bg-gold-500" />
              <span className="eyebrow">{caseStudies.eyebrow}</span>
            </div>
            <h1
              className="font-display font-medium text-navy-900 leading-[1.05] tracking-[-0.04em] text-balance"
              style={{ fontSize: 'clamp(40px, 5.5vw, 76px)' }}
            >
              {caseStudies.headline.pre}{' '}
              <em className="italic font-medium text-gold-700 not-italic">
                {caseStudies.headline.italic}
              </em>{' '}
              {caseStudies.headline.post}
            </h1>
          </div>
        </div>
      </section>

      <section className="section bg-ivory pt-8">
        <div className="container-editorial">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {caseStudies.items.map((cs, i) => (
              <Reveal
                key={cs.title}
                delay={i * 0.05}
                className="group block h-full"
              >
                <article className="relative h-full bg-white border border-gold-500/10 rounded-2xl p-8 lg:p-10 transition-all duration-300 ease-editorial hover:border-gold-500/25 hover:shadow-lg hover:-translate-y-1 cursor-pointer overflow-hidden">
                  <span
                    aria-hidden
                    className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-gold-600 to-gold-400 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-editorial"
                  />

                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[11px] font-semibold uppercase tracking-[2px] text-gold-700">
                      {cs.industry}
                    </span>
                    <span className="text-[12px] text-slate-soft">
                      {cs.client}
                    </span>
                  </div>

                  <h2 className="font-display font-medium text-[24px] lg:text-[28px] text-navy-900 leading-[1.15] tracking-tight text-balance mb-5 group-hover:text-gold-700 transition-colors duration-300">
                    {cs.title}
                  </h2>

                  <p className="text-[15px] leading-[1.7] text-slate-soft mb-6">
                    {cs.summary}
                  </p>

                  <div className="pt-5 mt-auto border-t border-gold-500/10 flex items-center justify-between">
                    <div>
                      <div className="text-[11px] uppercase tracking-[1.5px] text-slate-soft mb-1">
                        Outcome
                      </div>
                      <div className="font-display font-medium text-[20px] text-navy-900 num-tabular">
                        {cs.metric}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
