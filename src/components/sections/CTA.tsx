'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { cta } from '@/lib/content';
import { Button } from '@/components/ui/Button';
import { MagneticButton } from '@/components/motion/MagneticButton';

export function CTA() {
  return (
    <section className="relative bg-navy-900 text-white py-24 lg:py-30 overflow-hidden">
      {/* Gold gradient mesh background */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 20% 30%, rgba(201,168,106,0.18) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(22,59,103,0.4) 0%, transparent 50%)',
        }}
      />
      {/* Editorial grid */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(201,168,106,0.04) 1px, transparent 1px)',
          backgroundSize: 'calc(100% / 12) 100%',
        }}
      />

      <div className="container-editorial relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-3 mb-7">
            <span className="block w-[60px] h-px bg-gold-500" />
            <span className="text-[11px] font-semibold uppercase tracking-[2px] text-gold-400">
              {cta.eyebrow}
            </span>
          </div>

          <h2
            className="font-display font-medium text-white leading-[1.05] tracking-[-0.04em] text-balance"
            style={{ fontSize: 'clamp(36px, 4.5vw, 60px)' }}
          >
            {cta.headline.pre}{' '}
            <em className="font-display italic font-medium text-gold-gradient not-italic">
              {cta.headline.italic}
            </em>{' '}
            {cta.headline.post}
          </h2>

          <p className="mt-7 text-[17px] leading-[1.75] text-white/70 max-w-2xl text-pretty">
            {cta.intro}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <Button
                href={cta.ctaPrimary.href}
                variant="primary"
                size="lg"
                showArrow
              >
                {cta.ctaPrimary.label}
              </Button>
            </MagneticButton>
            <Button
              href={cta.ctaSecondary.href}
              variant="outline-light"
              size="lg"
            >
              <Download className="w-4 h-4" strokeWidth={2.5} />
              {cta.ctaSecondary.label}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
