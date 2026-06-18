'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { team } from '@/lib/content';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { staggerContainer, staggerItem } from '@/components/motion/Reveal';

export function Team() {
  return (
    <section className="section bg-navy-900 text-white relative overflow-hidden">
      <div
        aria-hidden
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] pointer-events-none opacity-50"
        style={{
          background:
            'radial-gradient(circle, rgba(201,168,106,0.08) 0%, transparent 60%)',
        }}
      />

      <div className="container-editorial relative">
        <SectionHeader
          eyebrowOnDark
          eyebrow={team.eyebrow}
          headline={
            <span className="text-white">
              {team.headline.pre}{' '}
              <em className="italic font-medium text-gold-400 not-italic">
                {team.headline.italic}
              </em>{' '}
              {team.headline.post}
            </span>
          }
          intro={team.intro}
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {team.members.map((member, i) => (
            <motion.article
              key={member.name}
              variants={staggerItem}
              className="group relative bg-white/[0.04] backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden transition-all duration-300 ease-editorial hover:border-gold-500/30 hover:-translate-y-2"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/30 to-transparent"
                  aria-hidden
                />
              </div>

              <div className="p-7">
                <h3 className="font-display font-medium text-[22px] text-white leading-tight tracking-tight">
                  {member.name}
                </h3>
                <div className="mt-1 text-[13px] text-gold-400 font-medium">
                  {member.role}
                </div>
                <div className="mt-4 w-7 h-px bg-gold-500/60" />
                <p className="mt-4 text-[14px] leading-[1.65] text-white/65">
                  {member.bio}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
