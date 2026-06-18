'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { hero } from '@/lib/content';
import { Button } from '@/components/ui/Button';
import { AnimatedNumber } from '@/components/ui/AnimatedNumber';
import { MagneticButton } from '@/components/motion/MagneticButton';

const heroVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero() {
  return (
    <section
      className="relative bg-navy-900 text-white overflow-hidden isolate min-h-[92vh] flex items-center pt-28 pb-20 lg:pt-32 lg:pb-24"
    >
      {/* Editorial grid hairlines */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(201,168,106,0.04) 1px, transparent 1px)',
          backgroundSize: 'calc(100% / 12) 100%',
        }}
      />

      {/* Ambient gold glow */}
      <div
        aria-hidden
        className="absolute -top-60 -right-40 w-[700px] h-[700px] pointer-events-none z-[1] opacity-60"
        style={{
          background:
            'radial-gradient(circle, rgba(201,168,106,0.10) 0%, transparent 60%)',
        }}
      />
      <div
        aria-hidden
        className="absolute bottom-0 left-0 w-[500px] h-[500px] pointer-events-none z-[1] opacity-50"
        style={{
          background:
            'radial-gradient(circle at 30% 80%, rgba(59,98,196,0.10) 0%, transparent 60%)',
        }}
      />

      {/* Hero image — diagonal split */}
      <div
        aria-hidden
        className="absolute top-0 right-0 w-full lg:w-1/2 h-full z-[2] hidden lg:block"
        style={{ clipPath: 'polygon(20% 0, 100% 0, 100% 100%, 0% 100%)' }}
      >
        <Image
          src="https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?w=1400&q=80"
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to right, #0B2343 0%, rgba(11,35,67,0.92) 30%, rgba(11,35,67,0.5) 60%, transparent 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(11,35,67,0.4) 0%, transparent 30%, transparent 70%, rgba(11,35,67,0.6) 100%)',
          }}
        />
      </div>

      <div className="container-editorial relative z-10">
        <motion.div
          className="max-w-[680px]"
          initial="hidden"
          animate="visible"
          variants={heroVariants}
        >
          <motion.div variants={item} className="mb-8">
            <span className="eyebrow on-dark">
              {hero.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display font-medium text-balance leading-[1.05] tracking-[-0.04em] text-white"
            style={{ fontSize: 'clamp(40px, 5.5vw, 76px)' }}
          >
            {hero.headline.line1}{' '}
            <em className="font-display italic font-medium text-gold-gradient not-italic gold-underline">
              {hero.headline.line2Italic}
            </em>{' '}
            {hero.headline.line3}{' '}
            <em className="font-display italic font-medium text-gold-gradient not-italic gold-underline">
              {hero.headline.line4Italic}
            </em>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-8 text-[17px] leading-[1.75] text-white/72 max-w-[540px] text-pretty"
          >
            {hero.lede}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton>
              <Button
                href={hero.ctaPrimary.href}
                variant="primary"
                size="lg"
                showArrow
              >
                {hero.ctaPrimary.label}
              </Button>
            </MagneticButton>
            <Button
              href={hero.ctaSecondary.href}
              variant="outline-light"
              size="lg"
            >
              {hero.ctaSecondary.label}
              <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
            </Button>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-16 lg:mt-20 max-w-2xl"
          >
            <div className="bg-white/[0.04] backdrop-blur-xl backdrop-saturate-[1.4] border border-gold-500/15 rounded-2xl p-7 lg:p-8 relative overflow-hidden">
              <div
                aria-hidden
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(120deg, transparent 30%, rgba(201,168,106,0.04) 50%, transparent 70%)',
                }}
              />
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 relative">
                {hero.stats.map((stat, i) => (
                  <div
                    key={i}
                    className={`text-center ${
                      i < hero.stats.length - 1
                        ? 'lg:border-r lg:border-gold-500/10'
                        : ''
                    }`}
                  >
                    <div
                      className="font-display font-medium text-gold-gradient leading-[0.95] tracking-[-0.04em] num-tabular"
                      style={{ fontSize: 'clamp(40px, 4vw, 56px)' }}
                    >
                      <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="mt-3 mx-auto w-6 h-[2px] bg-gradient-to-r from-gold-400 to-gold-600 rounded-full" />
                    <div className="mt-3 text-[12.5px] font-medium text-white/55 tracking-wide leading-snug">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
