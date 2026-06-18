import type { Metadata } from 'next';
import { about, site } from '@/lib/content';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { EditorialRule } from '@/components/ui/EditorialRule';
import { Reveal, staggerContainer, staggerItem } from '@/components/motion/Reveal';
import { AnimatedNumber } from '@/components/ui/AnimatedNumber';
import { CTA } from '@/components/sections/CTA';
import { ClientLogos } from '@/components/sections/ClientLogos';

export const metadata: Metadata = {
  title: 'About',
  description: site.description,
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-ivory pt-32 pb-20 lg:pt-40 lg:pb-24">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow={about.eyebrow}
                headline={
                  <>
                    {about.headline.pre}{' '}
                    <em className="italic font-medium text-gold-700 not-italic">
                      {about.headline.italic}
                    </em>{' '}
                    {about.headline.post}
                  </>
                }
                intro={about.intro}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-3">
              <div className="lg:sticky lg:top-32">
                <div className="flex items-center gap-3 mb-5">
                  <EditorialRule />
                  <span className="eyebrow">{about.story.title}</span>
                </div>
                <h2 className="display-4 text-navy-900">
                  Fifteen years of practice.
                </h2>
              </div>
            </div>
            <div className="lg:col-span-8 lg:col-start-5 space-y-6">
              {about.story.body.map((paragraph, i) => (
                <Reveal key={i} delay={i * 0.1}>
                  <p className="text-[17px] leading-[1.8] text-ink-soft text-pretty">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-ivory">
        <div className="container-editorial">
          <SectionHeader
            eyebrow="What we hold"
            headline={
              <>
                The four <em className="italic font-medium text-gold-700 not-italic">principles</em> that shape the work.
              </>
            }
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {about.values.map((value, i) => (
              <Reveal
                key={value.title}
                delay={i * 0.1}
                className="group relative bg-white/70 backdrop-blur-md border border-gold-500/10 rounded-2xl p-9 transition-all duration-300 ease-editorial hover:border-gold-500/25 hover:shadow-md hover:-translate-y-1"
              >
                <span
                  aria-hidden
                  className="absolute top-0 left-0 w-[3px] h-0 bg-gradient-to-b from-gold-500 to-gold-300 group-hover:h-full transition-all duration-500 ease-editorial"
                />
                <h3 className="font-display font-medium text-[24px] text-navy-900 tracking-tight mb-4">
                  {value.title}
                </h3>
                <p className="text-[15px] leading-[1.7] text-slate-soft">
                  {value.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-editorial">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {about.numbers.map((n, i) => (
              <div key={i} className="text-center">
                <div
                  className="font-display font-medium text-gold-gradient leading-[0.95] tracking-[-0.04em] num-tabular"
                  style={{ fontSize: 'clamp(48px, 5vw, 64px)' }}
                >
                  <AnimatedNumber value={n.value} suffix={n.suffix} />
                </div>
                <div className="mt-4 mx-auto w-7 h-[2px] bg-gradient-to-r from-gold-400 to-gold-600 rounded-full" />
                <div className="mt-4 text-[13px] font-medium text-slate-soft tracking-wide leading-snug">
                  {n.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClientLogos />
      <CTA />
    </>
  );
}
