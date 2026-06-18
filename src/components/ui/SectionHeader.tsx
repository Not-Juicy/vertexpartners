import { cn } from '@/lib/utils';
import { EditorialRule } from './EditorialRule';
import { Reveal } from '@/components/motion/Reveal';

interface SectionHeaderProps {
  eyebrow?: string;
  eyebrowOnDark?: boolean;
  headline: React.ReactNode;
  intro?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeader({
  eyebrow,
  eyebrowOnDark = false,
  headline,
  intro,
  align = 'left',
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'mb-16 lg:mb-20',
        align === 'center' && 'text-center mx-auto max-w-3xl',
        align === 'left' && 'max-w-3xl',
        className,
      )}
    >
      {eyebrow && (
        <Reveal>
          <div
            className={cn(
              'flex items-center gap-3 mb-6',
              align === 'center' && 'justify-center',
            )}
          >
            <EditorialRule />
            <span
              className={cn(
                'eyebrow',
                eyebrowOnDark && 'on-dark',
                align === 'center' && 'center',
              )}
            >
              {eyebrow}
            </span>
          </div>
        </Reveal>
      )}
      <Reveal delay={0.1}>
        <h2 className="display-3 text-navy-900 text-balance">{headline}</h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.2}>
          <p
            className={cn(
              'mt-6 text-[17px] leading-[1.7] text-slate-soft max-w-2xl text-pretty',
              align === 'center' && 'mx-auto',
            )}
          >
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  );
}
