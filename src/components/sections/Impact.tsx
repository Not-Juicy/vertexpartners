'use client';

import { motion } from 'framer-motion';
import { impact } from '@/lib/content';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { AnimatedNumber } from '@/components/ui/AnimatedNumber';
import { staggerContainer, staggerItem } from '@/components/motion/Reveal';

export function Impact() {
  return (
    <section className="section bg-ivory">
      <div className="container-editorial">
        <SectionHeader
          eyebrow={impact.eyebrow}
          headline={
            <>
              {impact.headline.pre}{' '}
              <em className="italic font-medium text-gold-700 not-italic">
                {impact.headline.italic}
              </em>{' '}
              {impact.headline.post}
            </>
          }
          intro={impact.intro}
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {impact.stats.map((stat, i) => (
            <motion.div
              key={i}
              variants={staggerItem}
              className="group relative bg-white/70 backdrop-blur-md border border-gold-500/10 rounded-2xl p-8 lg:p-10 transition-all duration-300 ease-editorial hover:border-gold-500/25 hover:shadow-lg hover:-translate-y-1 overflow-hidden"
            >
              {/* Gold left bar reveal */}
              <span
                aria-hidden
                className="absolute top-0 left-0 w-[3px] h-0 bg-gradient-to-b from-gold-500 to-gold-300 group-hover:h-full transition-all duration-500 ease-editorial"
              />

              <div
                className="font-display font-medium text-navy-900 leading-[0.95] tracking-[-0.04em] num-tabular"
                style={{ fontSize: 'clamp(48px, 5vw, 64px)' }}
              >
                <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-5 w-7 h-[2px] bg-gradient-to-r from-gold-400 to-gold-600 rounded-full" />
              <p className="mt-5 text-[14px] leading-[1.6] text-slate-soft">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
