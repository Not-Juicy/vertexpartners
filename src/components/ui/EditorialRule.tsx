import { cn } from '@/lib/utils';

interface EditorialRuleProps {
  variant?: 'default' | 'center' | 'vertical' | 'long';
  className?: string;
}

export function EditorialRule({ variant = 'default', className }: EditorialRuleProps) {
  return (
    <span
      aria-hidden
      className={cn(
        'block bg-gold-500',
        variant === 'vertical'
          ? 'w-px h-[60px]'
          : variant === 'long'
            ? 'w-[120px] h-px'
            : 'w-[60px] h-px',
        variant === 'center' && 'mx-auto',
        className,
      )}
    />
  );
}
