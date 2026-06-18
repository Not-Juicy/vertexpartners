'use client';

import { motion } from 'framer-motion';
import { process as processData } from '@/lib/content';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { EditorialRule } from '@/components/ui/EditorialRule';
import { staggerContainer, staggerItem } from '@/components/motion/Reveal';

export function Process() {
  return (
    <section className="section bg-white">
      <div className="container-editorial">
        <SectionHeader
          eyebrow={processData.eyebrow}
          headline={
            <>
              {processData.headline.pre}{' '}
              <em className="italic font-medium text-gold-700 not-italic">
                {processData.headline.italic}
              </em>{' '}
              {processData.headline.post}
            </>
          }
          intro={processData.intro}
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-gold-500/10 border border-gold-500/10 rounded-2xl overflow-hidden"
        >
          {processData.steps.map((step, i) => (
            <motion.div
              key={step.number}
              variants={staggerItem}
              className="group relative bg-white p-8 lg:p-10 transition-all duration-300 ease-editorial hover:bg-ivory"
            >
              <div className="flex items-baseline justify-between mb-6">
                <span className="font-display font-medium text-[42px] lg:text-[52px] text-navy-900 leading-none tracking-tight">
                  {step.number}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-gold-700">
                  {step.duration}
                </span>
              </div>

              <EditorialRule className="mb-6" />

              <h3 className="font-display font-medium text-[22px] text-navy-900 leading-tight tracking-tight mb-4">
                {step.title}
              </h3>
              <p className="text-[14.5px] leading-[1.7] text-slate-soft">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
