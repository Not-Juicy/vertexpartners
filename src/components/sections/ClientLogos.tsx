import { clients } from '@/lib/content';
import { Reveal } from '@/components/motion/Reveal';

export function ClientLogos() {
  return (
    <section className="py-14 lg:py-16 bg-white border-y border-gold-500/8">
      <div className="container-editorial">
        <Reveal>
          <p className="text-center text-[11px] font-semibold uppercase tracking-[2.5px] text-slate mb-10">
            {clients.title}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 md:gap-x-16">
            {clients.logos.map((logo) => (
              <span
                key={logo}
                className="font-display font-semibold text-[20px] md:text-[22px] text-slate/70 hover:text-navy-900 transition-all duration-300 ease-editorial hover:scale-105 cursor-default"
              >
                {logo}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
