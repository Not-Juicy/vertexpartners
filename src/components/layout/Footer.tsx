import Link from 'next/link';
import Image from 'next/image';
import { site, footer } from '@/lib/content';
import { EditorialRule } from '@/components/ui/EditorialRule';

export function Footer() {
  return (
    <footer className="bg-navy-900 text-white pt-20 pb-10 border-t border-gold-500/10 relative overflow-hidden">
      {/* Subtle ambient gold glow */}
      <div
        aria-hidden
        className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full opacity-[0.06] blur-3xl"
        style={{ background: 'radial-gradient(circle, #C9A86A 0%, transparent 60%)' }}
      />

      <div className="container-editorial relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-5">
            <Link href="/" aria-label="Vertex Partners home" className="inline-block">
              <Image
                src="/Logo2.png"
                alt="Vertex Partners"
                width={220}
                height={56}
                className="h-14 w-auto mb-6"
                style={{ filter: 'brightness(0) invert(1)' }}
              />
            </Link>
            <div className="mb-6">
              <EditorialRule className="w-[60px] bg-gold-500" />
            </div>
            <p className="text-[14.5px] leading-[1.7] text-white/60 max-w-sm mb-6">
              {footer.description}
            </p>
            <div className="text-[14px] text-white/50 space-y-1">
              <p>{site.address.line1}</p>
              <p>{site.address.line2}</p>
              <p>
                {site.address.city} {site.address.postal}
              </p>
            </div>
          </div>

          {footer.columns.map((column) => (
            <div key={column.title} className="md:col-span-2">
              <h4 className="font-sans font-semibold text-[14px] tracking-wider uppercase text-gold-400 mb-5">
                {column.title}
              </h4>
              <ul className="space-y-3">
                {column.links.map((link) => {
                  const isExternal =
                    link.href.startsWith('http') ||
                    link.href.startsWith('mailto:') ||
                    link.href.startsWith('tel:');
                  return (
                    <li key={link.href}>
                      {isExternal ? (
                        <a
                          href={link.href}
                          className="text-[14px] text-white/60 hover:text-gold-400 transition-all duration-200 inline-block hover:translate-x-1"
                          target={link.href.startsWith('http') ? '_blank' : undefined}
                          rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-[14px] text-white/60 hover:text-gold-400 transition-all duration-200 inline-block hover:translate-x-1"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          <div className="md:col-span-1" />
        </div>

        <div className="pt-8 border-t border-white/8 flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-[13px] text-white/40">{footer.legal.copyright}</p>
          <div className="flex gap-6">
            {footer.legal.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[13px] text-white/40 hover:text-gold-400 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
