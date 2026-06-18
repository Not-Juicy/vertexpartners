'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { testimonials } from '@/lib/content';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { staggerContainer, staggerItem } from '@/components/motion/Reveal';

export function Testimonials() {
  return (
    <section className="section bg-white">
      <div className="container-editorial">
        <SectionHeader
          eyebrow={testimonials.eyebrow}
          headline={
            <>
              {testimonials.headline.pre}{' '}
              <em className="italic font-medium text-gold-700 not-italic">
                {testimonials.headline.italic}
              </em>{' '}
              {testimonials.headline.post}
            </>
          }
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {testimonials.items.map((t, i) => (
            <motion.figure
              key={i}
              variants={staggerItem}
              className="group relative bg-white border border-gold-500/10 rounded-2xl p-8 lg:p-10 transition-all duration-300 ease-editorial hover:border-gold-500/25 hover:shadow-md hover:-translate-y-1"
            >
              <div
                aria-hidden
                className="font-display text-[80px] leading-none text-gold-500/25 mb-2"
              >
                &ldquo;
              </div>

              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, j) => (
                  <Star
                    key={j}
                    size={14}
                    className="fill-gold-500 text-gold-500"
                  />
                ))}
              </div>

              <blockquote className="text-[15.5px] leading-[1.75] text-ink-soft italic mb-8">
                {t.quote}
              </blockquote>

              <figcaption className="flex items-center gap-4 pt-6 border-t border-gold-500/10">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-gold-500/15 transition-all duration-300 ease-editorial group-hover:border-gold-500/40">
                  <Image
                    src={t.image}
                    alt={t.author}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="font-sans font-semibold text-[14.5px] text-navy-900 leading-tight">
                    {t.author}
                  </div>
                  <div className="text-[12.5px] text-slate-soft mt-0.5">
                    {t.role}
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
