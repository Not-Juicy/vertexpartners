'use client';

import {
  Users,
  Workflow,
  Compass,
  Shield,
  Globe,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { services } from '@/lib/content';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal, staggerContainer, staggerItem } from '@/components/motion/Reveal';

const iconMap: Record<string, LucideIcon> = {
  users: Users,
  workflow: Workflow,
  compass: Compass,
  shield: Shield,
  globe: Globe,
  'trending-up': TrendingUp,
};

export function Services() {
  return (
    <section className="section bg-ivory">
      <div className="container-editorial">
        <SectionHeader
          eyebrow={services.eyebrow}
          headline={
            <>
              {services.headline.pre}{' '}
              <em className="italic font-medium text-gold-700 not-italic">
                {services.headline.italic}
              </em>{' '}
              {services.headline.post}
            </>
          }
          intro={services.intro}
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.items.map((service) => {
            const Icon = iconMap[service.icon] ?? Users;
            return (
              <motion.article
                key={service.number}
                variants={staggerItem}
                className="group relative bg-white/70 backdrop-blur-md border border-gold-500/10 rounded-2xl p-8 lg:p-9 transition-all duration-300 ease-editorial hover:-translate-y-2 hover:border-gold-500/25 hover:shadow-lg overflow-hidden"
              >
                {/* Gold top bar reveal */}
                <span
                  aria-hidden
                  className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-gold-600 to-gold-400 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-editorial"
                />

                <div className="flex items-center justify-between mb-7">
                  <span className="font-display font-semibold text-[13px] text-gold-700 tracking-wider">
                    {service.number} / Service
                  </span>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-500/10 to-gold-500/5 border border-gold-500/15 grid place-items-center text-gold-700 transition-all duration-300 ease-editorial group-hover:bg-navy-700 group-hover:text-gold-400 group-hover:border-navy-700 group-hover:scale-110 group-hover:shadow-[0_8px_24px_rgba(11,35,67,0.2)]">
                    <Icon size={22} strokeWidth={1.75} />
                  </div>
                </div>

                <h3 className="font-display font-medium text-[22px] lg:text-[24px] text-navy-900 leading-tight tracking-tight mb-4">
                  {service.title}
                </h3>
                <p className="text-[15px] leading-[1.7] text-slate-soft">
                  {service.description}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
