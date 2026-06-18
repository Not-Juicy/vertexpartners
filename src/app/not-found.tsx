import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center bg-ivory">
      <div className="container-editorial text-center">
        <div className="text-[12px] font-semibold uppercase tracking-[3px] text-gold-700 mb-6 num-tabular">
          404
        </div>
        <h1
          className="font-display font-medium text-navy-900 leading-[1.05] tracking-[-0.04em] text-balance mx-auto max-w-2xl"
          style={{ fontSize: 'clamp(36px, 4.5vw, 60px)' }}
        >
          We couldn&apos;t find that page.
        </h1>
        <p className="mt-6 text-[17px] leading-[1.7] text-slate-soft max-w-md mx-auto">
          The link may be broken, or the page may have moved. Let&apos;s get you back to the work.
        </p>
        <div className="mt-10">
          <Button href="/" variant="primary" size="lg" showArrow>
            Back to home
          </Button>
        </div>
      </div>
    </section>
  );
}
