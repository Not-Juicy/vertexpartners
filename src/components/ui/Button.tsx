import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline-light';
type Size = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: Variant;
  size?: Size;
  showArrow?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = BaseProps &
  ComponentPropsWithoutRef<'button'> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps & {
  href: string;
  target?: string;
  rel?: string;
};

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-gold-600 text-white hover:bg-gold-700 shadow-gold hover:shadow-[0_14px_32px_rgba(201,168,106,0.35)]',
  secondary:
    'bg-navy-900 text-white hover:bg-navy-800 shadow-md hover:shadow-lg',
  ghost:
    'text-navy-900 hover:text-gold-700 hover:bg-navy-900/5',
  'outline-light':
    'bg-white/[0.06] text-white border border-white/20 hover:bg-white/[0.12] hover:border-white/35 backdrop-blur-md',
};

const sizeClasses: Record<Size, string> = {
  sm: 'px-5 py-2.5 text-[13px]',
  md: 'px-7 py-3.5 text-[14px]',
  lg: 'px-9 py-4 text-[15px]',
};

function classes(variant: Variant, size: Size, className?: string) {
  return cn(
    'inline-flex items-center justify-center gap-2.5 rounded-lg font-semibold transition-all duration-300 ease-editorial whitespace-nowrap',
    'focus-visible:outline-2 focus-visible:outline focus-visible:outline-gold-500',
    'disabled:opacity-50 disabled:pointer-events-none',
    variantClasses[variant],
    sizeClasses[size],
    className,
  );
}

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    showArrow = false,
    className,
    children,
  } = props;

  const content = (
    <>
      {children}
      {showArrow && (
        <ArrowRight
          className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
          strokeWidth={2.5}
        />
      )}
    </>
  );

  if ('href' in props && props.href) {
    const { href, target, rel, variant: _v, size: _s, showArrow: _a, className: _c, children: _ch, ...rest } = props;
    const isExternal = href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:');
    if (isExternal) {
      return (
        <a
          href={href}
          target={target}
          rel={rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)}
          className={cn('group', classes(variant, size, className))}
          {...(rest as ComponentPropsWithoutRef<'a'>)}
        >
          {content}
        </a>
      );
    }
    return (
      <Link
        href={href}
        className={cn('group', classes(variant, size, className))}
        {...(rest as Omit<ComponentPropsWithoutRef<typeof Link>, 'href' | 'className'>)}
      >
        {content}
      </Link>
    );
  }

  const { variant: _v, size: _s, showArrow: _a, className: _c, children: _ch, ...rest } = props as ButtonAsButton;
  return (
    <button className={cn('group', classes(variant, size, className))} {...rest}>
      {content}
    </button>
  );
}
