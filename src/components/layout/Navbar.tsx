'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { nav } from '@/lib/content';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (href: string) => pathname === href;

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300 ease-editorial',
        scrolled
          ? 'bg-white/85 backdrop-blur-xl backdrop-saturate-[1.3] border-b border-gold-500/10 shadow-[0_2px_20px_rgba(11,35,67,0.06)]'
          : 'bg-white/60 backdrop-blur-md border-b border-transparent',
      )}
    >
      <div className="container-editorial">
        <div className="flex items-center justify-between h-20">
          <Link
            href="/"
            className="flex items-center group"
            aria-label="Vertex Partners home"
          >
            <Image
              src="/Logo1.png"
              alt="Vertex Partners"
              width={180}
              height={44}
              priority
              className="h-11 w-auto transition-transform duration-300 ease-editorial group-hover:scale-[1.04]"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-9">
            {nav.primary.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative text-[14.5px] font-medium transition-colors duration-200 py-1',
                  isActive(item.href)
                    ? 'text-navy-900'
                    : 'text-slate hover:text-navy-900',
                )}
              >
                {item.label}
                <span
                  className={cn(
                    'absolute -bottom-0.5 left-0 h-[2px] bg-gold-500 transition-all duration-300 ease-editorial',
                    isActive(item.href) ? 'w-full' : 'w-0 group-hover:w-full',
                  )}
                />
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <Button href={nav.cta.href} variant="primary" size="sm" showArrow>
              {nav.cta.label}
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden p-2 -mr-2 text-navy-900"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-gold-500/10 bg-white"
          >
            <div className="container-editorial py-6 flex flex-col gap-1">
              {nav.primary.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'block py-3 text-[15px] font-medium border-b border-gold-500/5',
                    isActive(item.href) ? 'text-navy-900' : 'text-slate',
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-4">
                <Button href={nav.cta.href} variant="primary" size="md" className="w-full">
                  {nav.cta.label}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
